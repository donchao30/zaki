/* Zaki — traduction des textes encore écrits en français dans le code (menus, bannières, messages). */
(() => {
  const RAW = window.__ZAKI_PHRASES || {};
  const LANGS = ['en', 'es', 'pt', 'de', 'ar', 'it', 'nl'];
  const TIERS = {
    Bronze: { en: 'Bronze', es: 'Bronce', pt: 'Bronze', de: 'Bronze', ar: 'برونزي', it: 'Bronzo', nl: 'Brons' },
    Argent: { en: 'Silver', es: 'Plata', pt: 'Prata', de: 'Silber', ar: 'فضي', it: 'Argento', nl: 'Zilver' },
    Or: { en: 'Gold', es: 'Oro', pt: 'Ouro', de: 'Gold', ar: 'ذهبي', it: 'Oro', nl: 'Goud' },
    Platine: { en: 'Platinum', es: 'Platino', pt: 'Platina', de: 'Platin', ar: 'بلاتيني', it: 'Platino', nl: 'Platina' },
    Diamant: { en: 'Diamond', es: 'Diamante', pt: 'Diamante', de: 'Diamant', ar: 'ماسي', it: 'Diamante', nl: 'Diamant' },
    Champion: { en: 'Champion', es: 'Campeón', pt: 'Campeão', de: 'Champion', ar: 'بطل', it: 'Campione', nl: 'Kampioen' }
  };
  const tier = (name, L) => (TIERS[name] && TIERS[name][L]) || name;
  const day = { en: 'd', es: 'd', pt: 'd', de: 'T', ar: 'ي', it: 'g', nl: 'd' };

  function i18nPattern(key) {
    const m = {};
    LANGS.forEach(l => { const v = window.__zakiI18n && window.__zakiI18n.patternText(key, l); if (v != null) m[l] = v; });
    return m;
  }

  const PATTERNS = [
    [/^PARTY · (\d+)$/, i18nPattern('txp_party_count')],
    [/^(.+) dans l'appli$/, i18nPattern('txp_in_app')],
    [/^\+(\d+(?:[ \u00a0\u202f.,]\d+)*) gemmes !$/, i18nPattern('txp_plus_gems')],
    [/^\+(\d+) gemmes$/, i18nPattern('txp_add_gems')],
    [/^\+(\d+(?:[ \u00a0\u202f.,]\d+)*) pièces$/, i18nPattern('txp_add_coins')],
    [/^Il te manque (\d+) pièces$/, i18nPattern('txp_miss_coins')],
    [/^Il te manque (\d+) gemmes$/, i18nPattern('txp_miss_gems')],
    [/^(\d+) pièces · (.+)$/, i18nPattern('txp_coins_desc')],
    [/^(\d+) pièces$/, i18nPattern('txp_coins')],
    [/^(\d+) gemmes$/, i18nPattern('txp_gems')],
    [/^Emote (.+) achetée !$/, i18nPattern('txp_emote_bought')],
    [/^Emote (.+) !$/, i18nPattern('txp_emote')],
    [/^Skin (.+) !$/, i18nPattern('txp_skin')],
    [/^Palier (\d+) : encore (\d+) XP$/, i18nPattern('txp_tier_left')],
    [/^(.+) · Verrouillé$/, i18nPattern('txp_locked')],
    [/^(.+) \(Toi\)$/, i18nPattern('txp_you')],
    [/^Niv\. (\d+) · (\d+) pièces · (\d+) gemmes$/, i18nPattern('txp_lvl_all')],
    [/^Niv\. (\d+) · (\d+) XP$/, i18nPattern('txp_lvl_xp')],
    [/^En ligne : (.+)$/, i18nPattern('txp_online_save')],
    [/^Manche (\d+) · Qualifié · (\d+)(?:er|e)$/, i18nPattern('txp_round_qual')],
    [/^Manche (\d+) · Participation$/, i18nPattern('txp_round_part')],
    [/^(\d+) pts · Max$/, i18nPattern('txp_rank_max')],
    [/^(\d+) pts · (\d+) → (.+)$/, i18nPattern('txp_rank_next')],
    [/^Salon ([A-Z0-9]+)$/, i18nPattern('txp_room')],
    [/^Relié à (.+)$/, i18nPattern('txp_linked')],
    [/^Joueur (\d+) \((.+)\)$/, i18nPattern('txp_player_n')],
    [/^Hôte \((.+)\)$/, i18nPattern('txp_host')],
    [/^Compte Zaki \((.+)\)$/, i18nPattern('txp_account')],
    [/^Code : (.+)$/, i18nPattern('txp_code')],
    [/^Code (.+) copié !$/, i18nPattern('txp_code_copied')],
    [/^Serveur : (.+)$/, i18nPattern('txp_server')],
    [/^🔒 Code (.+) · Vocal & Chat chiffrés$/, i18nPattern('txp_invite_code')],
    [/^🔒 Connexion chiffrée à la Party (.+)…$/, i18nPattern('txp_party_join')],
    [/^PARTY DU SALON \((.+)\)$/, i18nPattern('txp_party_room')],
    [/^En Party · (.+)$/, i18nPattern('txp_in_party')],
    [/^Retirer (.+)$/, i18nPattern('txp_remove')],
    [/^Rétablir le son de (.+)$/, i18nPattern('txp_unmute')],
    [/^Couper le son de (.+)$/, i18nPattern('txp_mute')],
    [/^Envoyé : (.+)$/, i18nPattern('txp_sent')],
    [/^Ami (.+) ajouté !$/, i18nPattern('txp_friend_added')],
    [/^Époque #(\d+) · Clé #(\d+)$/, i18nPattern('txp_epoch')],
    [/^Jour (\d+)$/, { en: 'Day {1}', es: 'Día {1}', pt: 'Dia {1}', de: 'Tag {1}', ar: 'اليوم {1}', it: 'Giorno {1}', nl: 'Dag {1}' }],
    [/^Série : jour (\d+) sur 7$/, { en: 'Streak: day {1} of 7', es: 'Racha: día {1} de 7', pt: 'Série: dia {1} de 7', de: 'Serie: Tag {1} von 7', ar: 'السلسلة: اليوم {1} من 7', it: 'Serie: giorno {1} di 7', nl: 'Reeks: dag {1} van 7' }],
    [/^Reviens demain pour le jour (\d+)$/, { en: 'Come back tomorrow for day {1}', es: 'Vuelve mañana para el día {1}', pt: 'Volta amanhã para o dia {1}', de: 'Komm morgen für Tag {1} wieder', ar: 'عد غدًا لليوم {1}', it: 'Torna domani per il giorno {1}', nl: 'Kom morgen terug voor dag {1}' }],
    [/^MANCHE (\d+)$/, { en: 'ROUND {1}', es: 'RONDA {1}', pt: 'RONDA {1}', de: 'RUNDE {1}', ar: 'الجولة {1}', it: 'ROUND {1}', nl: 'RONDE {1}' }],
    [/^Manche (\d+) sur (\d+)$/, { en: 'Round {1} of {2}', es: 'Ronda {1} de {2}', pt: 'Ronda {1} de {2}', de: 'Runde {1} von {2}', ar: 'الجولة {1} من {2}', it: 'Round {1} di {2}', nl: 'Ronde {1} van {2}' }],
    [/^Manche (\d+) · Qualifié$/, { en: 'Round {1} · Qualified', es: 'Ronda {1} · Clasificado', pt: 'Ronda {1} · Qualificado', de: 'Runde {1} · Qualifiziert', ar: 'الجولة {1} · متأهل', it: 'Round {1} · Qualificato', nl: 'Ronde {1} · Gekwalificeerd' }],
    [/^(\d+)(er|e) · tu regardes les autres$/, { en: '{1} · you are watching the others', es: '{1} · estás mirando a los demás', pt: '{1} · estás a ver os outros', de: '{1} · du schaust den anderen zu', ar: '{1} · أنت تشاهد الآخرين', it: '{1} · stai guardando gli altri', nl: '{1} · je kijkt naar de anderen' }],
    [/^(\d+) pts to (Bronze|Argent|Or|Platine|Diamant|Champion)$/, { en: '{1} pts to {T2}', es: '{1} pts para {T2}', pt: '{1} pts para {T2}', de: '{1} Pkt. bis {T2}', ar: '{1} نقطة حتى {T2}', it: '{1} pt per {T2}', nl: '{1} ptn tot {T2}' }],
    [/^(\d+) pts · (\d+) → (Bronze|Argent|Or|Platine|Diamant|Champion)$/, { en: '{1} pts · {2} → {T3}', es: '{1} pts · {2} → {T3}', pt: '{1} pts · {2} → {T3}', de: '{1} Pkt. · {2} → {T3}', ar: '{1} نقطة · {2} → {T3}', it: '{1} pt · {2} → {T3}', nl: '{1} ptn · {2} → {T3}' }],
    [/^(\d+) pts · (\d+) j (\d+) h (\d+) m$/, { en: '{1} pts · {2} {D} {3} h {4} m', es: '{1} pts · {2} {D} {3} h {4} m', pt: '{1} pts · {2} {D} {3} h {4} m', de: '{1} Pkt. · {2} {D} {3} h {4} m', ar: '{1} نقطة · {2} {D} {3} س {4} د', it: '{1} pt · {2} {D} {3} h {4} m', nl: '{1} ptn · {2} {D} {3} u {4} m' }],
    [/^(\d+) j (\d+) h (\d+) m$/, { en: '{1} {D} {2} h {3} m', es: '{1} {D} {2} h {3} m', pt: '{1} {D} {2} h {3} m', de: '{1} {D} {2} Std. {3} Min.', ar: '{1} {D} {2} س {3} د', it: '{1} {D} {2} h {3} m', nl: '{1} {D} {2} u {3} m' }],
    [/^Chargement des persos… (\d+)\/(\d+)$/, { en: 'Loading characters… {1}/{2}', es: 'Cargando personajes… {1}/{2}', pt: 'A carregar personagens… {1}/{2}', de: 'Charaktere werden geladen… {1}/{2}', ar: 'جارٍ تحميل الشخصيات… {1}/{2}', it: 'Caricamento personaggi… {1}/{2}', nl: 'Personages laden… {1}/{2}' }],
    [/^Chargement des persos…$/, { en: 'Loading characters…', es: 'Cargando personajes…', pt: 'A carregar personagens…', de: 'Charaktere werden geladen…', ar: 'جارٍ تحميل الشخصيات…', it: 'Caricamento personaggi…', nl: 'Personages laden…' }],
    [/^(.+) a la couronne$/, { en: '{1} has the crown', es: '{1} tiene la corona', pt: '{1} tem a coroa', de: '{1} hat die Krone', ar: '{1} لديه التاج', it: '{1} ha la corona', nl: '{1} heeft de kroon' }],
    [/^(.+) a attrapé la couronne\.$/, { en: '{1} grabbed the crown.', es: '{1} atrapó la corona.', pt: '{1} apanhou a coroa.', de: '{1} hat die Krone geschnappt.', ar: '{1} التقط التاج.', it: '{1} ha preso la corona.', nl: '{1} heeft de kroon gepakt.' }],
    [/^Tu as attrapé la couronne\. \+(\d+) pièces\.$/, { en: 'You grabbed the crown. +{1} coins.', es: 'Atrapaste la corona. +{1} monedas.', pt: 'Apanhaste a coroa. +{1} moedas.', de: 'Du hast die Krone geschnappt. +{1} Münzen.', ar: 'التقطت التاج. +{1} عملة.', it: 'Hai preso la corona. +{1} monete.', nl: 'Je hebt de kroon gepakt. +{1} munten.' }],
    [/^\+(\d+) pièces\. Prochaine manche dans un instant…$/, { en: '+{1} coins. Next round in a moment…', es: '+{1} monedas. Siguiente ronda en un momento…', pt: '+{1} moedas. Próxima ronda dentro de instantes…', de: '+{1} Münzen. Nächste Runde gleich…', ar: '+{1} عملة. الجولة التالية بعد لحظات…', it: '+{1} monete. Prossimo round tra un attimo…', nl: '+{1} munten. Volgende ronde zo meteen…' }],
    [/^Bravo ! \+(\d+) pièces\.$/, { en: 'Well done! +{1} coins.', es: '¡Bien hecho! +{1} monedas.', pt: 'Muito bem! +{1} moedas.', de: 'Gut gemacht! +{1} Münzen.', ar: 'أحسنت! +{1} عملة.', it: 'Bravo! +{1} monete.', nl: 'Goed gedaan! +{1} munten.' }],
    [/^(.+) gagne !$/, { en: '{1} wins!', es: '¡{1} gana!', pt: '{1} ganha!', de: '{1} gewinnt!', ar: '{1} يفوز!', it: '{1} vince!', nl: '{1} wint!' }],
    [/^Palier (\d+) du Passe atteint !$/, { en: 'Pass tier {1} reached!', es: '¡Nivel {1} del Pase alcanzado!', pt: 'Nível {1} do Passe alcançado!', de: 'Pass-Stufe {1} erreicht!', ar: 'تم بلوغ المستوى {1} من التذكرة!', it: 'Livello {1} del Pass raggiunto!', nl: 'Pasniveau {1} bereikt!' }],
    [/^ACTIVER\s+(\S.*)$/, { en: 'ACTIVATE {1}', es: 'ACTIVAR {1}', pt: 'ATIVAR {1}', de: 'AKTIVIEREN {1}', ar: 'تفعيل {1}', it: 'ATTIVA {1}', nl: 'ACTIVEREN {1}' }],
    [/^Activer le Passe Premium, (.+)$/, { en: 'Activate the Premium Pass, {1}', es: 'Activar el Pase Premium, {1}', pt: 'Ativar o Passe Premium, {1}', de: 'Premium-Pass aktivieren, {1}', ar: 'تفعيل التذكرة المميزة، {1}', it: 'Attiva il Pass Premium, {1}', nl: 'Premium-pas activeren, {1}' }],
    [/^Traînée (.+) !$/, { en: 'Trail {X1}!', es: '¡Estela {X1}!', pt: 'Rasto {X1}!', de: 'Spur {X1}!', ar: 'أثر {X1}!', it: 'Scia {X1}!', nl: 'Spoor {X1}!' }],
    [/^Traînée (.+) achetée !$/, { en: 'Trail {X1} purchased!', es: '¡Estela {X1} comprada!', pt: 'Rasto {X1} comprado!', de: 'Spur {X1} gekauft!', ar: 'تم شراء الأثر {X1}!', it: 'Scia {X1} acquistata!', nl: 'Spoor {X1} gekocht!' }],
    [/^(.+) achetée !$/, { en: '{1} purchased!', es: '¡{1} comprado!', pt: '{1} comprado!', de: '{1} gekauft!', ar: 'تم شراء {1}!', it: '{1} acquistato!', nl: '{1} gekocht!' }],
    [/^(.+) débloqué et équipé !$/, { en: '{X1} unlocked and equipped!', es: '¡{X1} desbloqueado y equipado!', pt: '{X1} desbloqueado e equipado!', de: '{X1} freigeschaltet und ausgerüstet!', ar: 'تم فتح {X1} وتجهيزه!', it: '{X1} sbloccato ed equipaggiato!', nl: '{X1} ontgrendeld en uitgerust!' }],
    [/^(.+) débloqué !$/, { en: '{1} unlocked!', es: '¡{1} desbloqueado!', pt: '{1} desbloqueado!', de: '{1} freigeschaltet!', ar: 'تم فتح {1}!', it: '{1} sbloccato!', nl: '{1} ontgrendeld!' }],
    [/^(.+) équipée !$/, { en: '{X1} equipped!', es: '¡{X1} equipada!', pt: '{X1} equipada!', de: '{X1} ausgerüstet!', ar: 'تم تجهيز {X1}!', it: '{X1} equipaggiata!', nl: '{X1} uitgerust!' }],
    [/^(.+) équipé !$/, { en: '{X1} equipped!', es: '¡{X1} equipado!', pt: '{X1} equipado!', de: '{X1} ausgerüstet!', ar: 'تم تجهيز {X1}!', it: '{X1} equipaggiato!', nl: '{X1} uitgerust!' }],
    [/^(.+) retirée$/, { en: '{X1} removed', es: '{X1} quitada', pt: '{X1} removida', de: '{X1} entfernt', ar: 'تمت إزالة {X1}', it: '{X1} rimossa', nl: '{X1} verwijderd' }],
    [/^(.+) copié !$/, { en: '{1} copied!', es: '¡{1} copiado!', pt: '{1} copiado!', de: '{1} kopiert!', ar: 'تم نسخ {1}!', it: '{1} copiato!', nl: '{1} gekopieerd!' }],
    [/^(.+) est là !$/, { en: '{1} is here!', es: '¡{1} está aquí!', pt: '{1} está aqui!', de: '{1} ist da!', ar: '{1} هنا!', it: '{1} è qui!', nl: '{1} is er!' }],
    [/^(\d+) joueurs dans le salon ✔$/, { en: '{1} players in the room ✔', es: '{1} jugadores en la sala ✔', pt: '{1} jogadores na sala ✔', de: '{1} Spieler im Raum ✔', ar: '{1} لاعبين في الغرفة ✔', it: '{1} giocatori nella stanza ✔', nl: '{1} spelers in de kamer ✔' }],
    [/^Tu regardes : (.+)$/, { en: 'You are watching: {1}', es: 'Estás mirando: {1}', pt: 'Estás a ver: {1}', de: 'Du schaust zu: {1}', ar: 'أنت تشاهد: {1}', it: 'Stai guardando: {1}', nl: 'Je kijkt naar: {1}' }],
    [/^Ce téléphone : (.+)$/, { en: 'This phone: {X1}', es: 'Este teléfono: {X1}', pt: 'Este telemóvel: {X1}', de: 'Dieses Telefon: {X1}', ar: 'هذا الهاتف: {X1}', it: 'Questo telefono: {X1}', nl: 'Deze telefoon: {X1}' }],
    [/^✓ Relié à (.+)$/, { en: '✓ Linked to {1}', es: '✓ Vinculado a {1}', pt: '✓ Associado a {1}', de: '✓ Verknüpft mit {1}', ar: '✓ مرتبط بـ {1}', it: '✓ Collegato a {1}', nl: '✓ Gekoppeld aan {1}' }],
    [/^(.+) t’invite dans sa Party$/, { en: '{1} invites you to their Party', es: '{1} te invita a su Party', pt: '{1} convida-te para a sua Party', de: '{1} lädt dich in seine Party ein', ar: '{1} يدعوك إلى حفلته', it: '{1} ti invita nella sua Party', nl: '{1} nodigt je uit voor zijn Party' }],
    [/^(.+) ajouté !$/, { en: '{1} added!', es: '¡{1} añadido!', pt: '{1} adicionado!', de: '{1} hinzugefügt!', ar: 'تمت إضافة {1}!', it: '{1} aggiunto!', nl: '{1} toegevoegd!' }],
    [/^(.+) retiré des amis$/, { en: '{1} removed from friends', es: '{1} eliminado de amigos', pt: '{1} removido dos amigos', de: '{1} aus Freunden entfernt', ar: 'تمت إزالة {1} من الأصدقاء', it: '{1} rimosso dagli amici', nl: '{1} verwijderd uit vrienden' }],
    [/^Invitation envoyée à (.+)$/, { en: 'Invitation sent to {1}', es: 'Invitación enviada a {1}', pt: 'Convite enviado a {1}', de: 'Einladung gesendet an {1}', ar: 'تم إرسال الدعوة إلى {1}', it: 'Invito inviato a {1}', nl: 'Uitnodiging verzonden naar {1}' }],
    [/^(.+) a quitté la Party$/, { en: '{1} left the Party', es: '{1} salió de la Party', pt: '{1} saiu da Party', de: '{1} hat die Party verlassen', ar: '{1} غادر الحفلة', it: '{1} ha lasciato la Party', nl: '{1} heeft de Party verlaten' }],
    [/^(.+) a rejoint la Party$/, { en: '{1} joined the Party', es: '{1} se unió a la Party', pt: '{1} entrou na Party', de: '{1} ist der Party beigetreten', ar: '{1} انضم إلى الحفلة', it: '{1} si è unito alla Party', nl: '{1} is bij de Party gekomen' }],
    [/^(.+) a quitté$/, { en: '{1} left', es: '{1} se ha ido', pt: '{1} saiu', de: '{1} ist gegangen', ar: '{1} غادر', it: '{1} ha lasciato', nl: '{1} is vertrokken' }],
    [/^🔒 Party chiffrée créée · Code (.+)$/, { en: '🔒 Encrypted Party created · Code {1}', es: '🔒 Party cifrada creada · Código {1}', pt: '🔒 Party encriptada criada · Código {1}', de: '🔒 Verschlüsselte Party erstellt · Code {1}', ar: '🔒 تم إنشاء حفلة مشفّرة · الرمز {1}', it: '🔒 Party cifrata creata · Codice {1}', nl: '🔒 Versleutelde Party gemaakt · Code {1}' }],
    [/^🔒 Connexion chiffrée à la Party (.+)$/, { en: '🔒 Encrypted connection to Party {1}', es: '🔒 Conexión cifrada a la Party {1}', pt: '🔒 Ligação encriptada à Party {1}', de: '🔒 Verschlüsselte Verbindung zur Party {1}', ar: '🔒 اتصال مشفّر بالحفلة {1}', it: '🔒 Connessione cifrata alla Party {1}', nl: '🔒 Versleutelde verbinding met Party {1}' }],
    [/^Qualifiés (\d+)\/(\d+)$/, { en: 'Qualified {1}/{2}', es: 'Clasificados {1}/{2}', pt: 'Qualificados {1}/{2}', de: 'Qualifiziert {1}/{2}', ar: 'المتأهلون {1}/{2}', it: 'Qualificati {1}/{2}', nl: 'Gekwalificeerd {1}/{2}' }],
    [/^Joueurs prêts (\d+)\/(\d+)$/, { en: 'Players ready {1}/{2}', es: 'Jugadores listos {1}/{2}', pt: 'Jogadores prontos {1}/{2}', de: 'Spieler bereit {1}/{2}', ar: 'اللاعبون الجاهزون {1}/{2}', it: 'Giocatori pronti {1}/{2}', nl: 'Spelers klaar {1}/{2}' }],
    [/^(\d+) en ligne$/, { en: '{1} online', es: '{1} en línea', pt: '{1} online', de: '{1} online', ar: '{1} متصل', it: '{1} online', nl: '{1} online' }],
    [/^Version : (.+)$/, { en: 'Version: {1}', es: 'Versión: {1}', pt: 'Versão: {1}', de: 'Version: {1}', ar: 'الإصدار: {1}', it: 'Versione: {1}', nl: 'Versie: {1}' }],
    [/^Niv\. (\d+)$/, { en: 'Lv. {1}', es: 'Niv. {1}', pt: 'Nív. {1}', de: 'St. {1}', ar: 'مستوى {1}', it: 'Liv. {1}', nl: 'Niv. {1}' }],
    [/^Joueur (\d+)$/, { en: 'Player {1}', es: 'Jugador {1}', pt: 'Jogador {1}', de: 'Spieler {1}', ar: 'لاعب {1}', it: 'Giocatore {1}', nl: 'Speler {1}' }],
    [/^\+(\d+) pièces$/, { en: '+{1} coins', es: '+{1} monedas', pt: '+{1} moedas', de: '+{1} Münzen', ar: '+{1} عملة', it: '+{1} monete', nl: '+{1} munten' }],
    [/^Couronnes : (\d+)$/, { en: 'Crowns: {1}', es: 'Coronas: {1}', pt: 'Coroas: {1}', de: 'Kronen: {1}', ar: 'التيجان: {1}', it: 'Corone: {1}', nl: 'Kronen: {1}' }],
    [/^En attente de l'hôte…$/, { en: 'Waiting for the host…', es: 'Esperando al anfitrión…', pt: 'À espera do anfitrião…', de: 'Warten auf den Gastgeber…', ar: 'في انتظار المضيف…', it: "In attesa dell'host…", nl: 'Wachten op de host…' }]
  ];

  const textOrig = new WeakMap();
  const attrOrig = new WeakMap();
  const ATTRS = ['aria-label', 'placeholder', 'title'];

  function lang() {
    return window.__zakiI18n ? window.__zakiI18n.getLang() : 'fr';
  }

  function fill(tpl, m, L) {
    return tpl.replace(/\{X(\d+)\}/g, (_, i) => {
      const v = m[Number(i)] == null ? '' : m[Number(i)];
      return translateInner(v, L);
    }).replace(/\{D\}/g, day[L] || 'd').replace(/\{T(\d)\}/g, (_, i) => tier(m[Number(i)], L)).replace(/\{(\d)\}/g, (_, i) => m[Number(i)] == null ? '' : m[Number(i)]);
  }

  let depth = 0;
  function translateInner(v, L) {
    if (depth >= 3) return v;
    depth++;
    try { return translate(v, L); } finally { depth--; }
  }
  function translate(src, L) {
    if (!src || L === 'fr' || !LANGS.includes(L)) return src;
    const lead = src.match(/^\s*/)[0];
    const tail = src.match(/\s*$/)[0];
    const key = src.replace(/\s+/g, ' ').trim();
    if (!key) return src;
    const row = RAW[key];
    if (row && row[L]) return lead + localizeDays(row[L], L) + tail;
    const I = window.__zakiI18n;
    const fromI18n = I && I.fromFrench ? I.fromFrench(key, L) : null;
    if (fromI18n != null) return lead + localizeDays(fromI18n, L) + tail;
    for (const [re, map] of PATTERNS) {
      const m = key.match(re);
      if (m && map[L]) return lead + localizeDays(fill(map[L], m, L), L) + tail;
    }
    // Texte précédé d'un emoji ou d'un symbole (ex. « 😂 Rire »)
    const pre = key.match(/^([^\p{L}\p{N}]+?)([\p{L}].*)$/u);
    if (pre) {
      const inner = translateInner(pre[2], L);
      if (inner !== pre[2]) return lead + pre[1] + inner + tail;
    }
    return localizeDays(src, L);
  }

  function localizeDays(src, L) {
    const d = day[L] || 'd';
    return src.replace(/(\d+) j (\d+) h (\d+) m/g, '$1 ' + d + ' $2 h $3 m');
  }

  function applyText(node, L) {
    if (!textOrig.has(node)) textOrig.set(node, node.nodeValue);
    const orig = textOrig.get(node);
    const next = translate(orig, L);
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function applyAttrs(el, L) {
    let bag = attrOrig.get(el);
    for (const a of ATTRS) {
      if (!el.hasAttribute || !el.hasAttribute(a)) continue;
      if (!bag) { bag = {}; attrOrig.set(el, bag); }
      if (!(a in bag)) bag[a] = el.getAttribute(a);
      const next = translate(bag[a], L);
      if (el.getAttribute(a) !== next) el.setAttribute(a, next);
    }
  }

  function walk(root, L) {
    if (!root) return;
    if (root.nodeType === 3) { applyText(root, L); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) {
      const tag = root.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE') return;
      applyAttrs(root, L);
    }
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) {
      const p = n.parentElement;
      if (p && (p.tagName === 'SCRIPT' || p.tagName === 'STYLE')) continue;
      applyText(n, L);
    }
    if (root.querySelectorAll) root.querySelectorAll('[aria-label],[placeholder],[title]').forEach(el => applyAttrs(el, L));
  }

  let scheduled = false;
  function refresh() {
    scheduled = false;
    walk(document.body, lang());
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(refresh);
  }

  const obs = new MutationObserver(muts => {
    const L = lang();
    for (const m of muts) {
      if (m.type === 'characterData') {
        const node = m.target;
        const prev = textOrig.get(node);
        // Si le jeu a réécrit le texte, c'est la nouvelle source française.
        if (prev !== undefined && node.nodeValue !== prev && node.nodeValue !== translate(prev, L)) textOrig.set(node, node.nodeValue);
        applyText(node, L);
      } else if (m.type === 'attributes') {
        const el = m.target;
        const a = m.attributeName;
        const bag = attrOrig.get(el) || {};
        const cur = el.getAttribute(a);
        if (bag[a] !== undefined && cur !== bag[a] && cur !== translate(bag[a], L)) bag[a] = cur;
        attrOrig.set(el, bag);
        applyAttrs(el, L);
      } else {
        m.addedNodes.forEach(n => walk(n, L));
      }
    }
  });

  function start() {
    if (!document.body) return;
    refresh();
    obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  if (window.__zakiI18n) window.__zakiI18n.onChange(() => schedule());
  window.__zakiTranslate = text => translate(text, lang());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
