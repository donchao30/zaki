import Foundation
import StoreKit
import WebKit

/// StoreKit 2 : 7 produits consommables. La transaction n'est terminée qu'après confirmation JS (crédit en jeu).
@MainActor
final class IOSBilling {
    static let shared = IOSBilling()
    static let productIds: [String] = [
        "gems_250", "gems_800", "gems_1600", "gems_3500", "gems_7500", "gems_16000", "pass_premium"
    ]

    weak var webView: WKWebView?
    private var products: [String: Product] = [:]
    private var pending: [String: Transaction] = [:]
    private var updatesTask: Task<Void, Never>?
    private var started = false

    func start() {
        guard !started else { return }
        started = true
        updatesTask = Task { [weak self] in
            for await update in Transaction.updates {
                await self?.handle(verification: update)
            }
        }
        Task {
            await loadProducts()
            await deliverUnfinished()
        }
    }

    func purchase(sku: String) {
        Task { await buy(sku) }
    }

    func restore() {
        Task {
            try? await AppStore.sync()
            let count = await deliverUnfinished()
            eval("window.onZakiRestoreDone({count:\(count)})")
        }
    }

    func confirm(transactionId: String) {
        Task { await finish(transactionId: transactionId) }
    }

    @discardableResult
    func deliverUnfinished() async -> Int {
        var count = 0
        for await verification in Transaction.unfinished {
            if await handle(verification: verification) { count += 1 }
        }
        return count
    }

    private func loadProducts() async {
        do {
            let list = try await Product.products(for: Self.productIds)
            products = Dictionary(uniqueKeysWithValues: list.map { ($0.id, $0) })
        } catch {
            products = [:]
        }
    }

    private func buy(_ sku: String) async {
        if products[sku] == nil { await loadProducts() }
        guard let product = products[sku] else {
            fail(sku: sku, message: "produit-indisponible")
            return
        }
        do {
            let result = try await product.purchase()
            switch result {
            case .success(let verification):
                _ = await handle(verification: verification)
            case .userCancelled:
                fail(sku: sku, message: "annulé")
            case .pending:
                fail(sku: sku, message: "en-attente")
            @unknown default:
                fail(sku: sku, message: "erreur")
            }
        } catch {
            fail(sku: sku, message: "erreur")
        }
    }

    @discardableResult
    private func handle(verification: VerificationResult<Transaction>) async -> Bool {
        guard case .verified(let transaction) = verification else { return false }
        guard Self.productIds.contains(transaction.productID) else { return false }
        let tid = String(transaction.id)
        pending[tid] = transaction
        notifyPurchase(sku: transaction.productID, transactionId: tid, jws: verification.jwsRepresentation)
        return true
    }

    private func finish(transactionId: String) async {
        if transactionId.isEmpty {
            // confirmation sans id : terminer la plus ancienne transaction en attente du même flux
            if let first = pending.first {
                await first.value.finish()
                pending.removeValue(forKey: first.key)
            }
            return
        }
        if let tx = pending[transactionId] {
            await tx.finish()
            pending.removeValue(forKey: transactionId)
            return
        }
        for await verification in Transaction.unfinished {
            if case .verified(let tx) = verification, String(tx.id) == transactionId {
                await tx.finish()
                pending.removeValue(forKey: transactionId)
                return
            }
        }
    }

    private func notifyPurchase(sku: String, transactionId: String, jws: String) {
        // signedTransaction : preuve signée par Apple (JWS StoreKit 2), vérifiée par le serveur zaki-api.
        let payload: [String: Any] = ["sku": sku, "ok": true, "transactionId": transactionId, "platform": "ios", "signedTransaction": jws]
        eval("window.onZakiPurchase(\(json(payload)))")
    }

    private func fail(sku: String, message: String) {
        let payload: [String: Any] = ["sku": sku, "message": message]
        eval("window.onZakiPurchaseError(\(json(payload)))")
    }

    private func eval(_ js: String) {
        webView?.evaluateJavaScript(js, completionHandler: nil)
    }

    private func json(_ obj: [String: Any]) -> String {
        guard let data = try? JSONSerialization.data(withJSONObject: obj), let s = String(data: data, encoding: .utf8) else { return "{}" }
        return s
    }
}
