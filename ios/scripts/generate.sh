#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if ! command -v xcodegen >/dev/null 2>&1; then
  echo "XcodeGen est requis : brew install xcodegen" >&2
  exit 1
fi
xcodegen generate
python3 - <<'PY'
import plistlib
from pathlib import Path

path = Path("Zaki/Zaki.entitlements")
data = plistlib.loads(path.read_bytes())
signin = data.get("com.apple.developer.applesignin")
aps = data.get("aps-environment")
if signin != ["Default"]:
    raise SystemExit(
        "Zaki.entitlements a perdu com.apple.developer.applesignin après xcodegen. "
        "Déclare les properties dans ios/project.yml."
    )
if aps not in ("production", "development"):
    raise SystemExit(
        f"Zaki.entitlements a un aps-environment invalide après xcodegen : {aps!r}"
    )
print("Entitlements OK après xcodegen :", data)
PY
echo "Projet généré : ios/Zaki.xcodeproj"
