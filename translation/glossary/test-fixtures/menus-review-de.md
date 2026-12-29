# ZecHub glossary review: German (`de`)

Glossary version 2. Kit: ui.

**So füllen Sie die Tabelle aus**
- **Spalte ✅:** Schreiben Sie `OK`, wenn die angezeigte Übersetzung stimmt, `keep English`, um das englische Wort beizubehalten, oder die Übersetzung, die Sie verwenden würden. Eine Übersetzung pro Zelle. Lassen Sie die Zelle leer, wenn Sie unsicher sind. Ändern Sie die Spalte ID nicht.
- **Spalte Notes (wichtig):** Schreiben Sie bei jeder Zeile, die Sie ändern oder mit `keep English` markieren, in eigenen Worten einen kurzen Satz dazu, warum, zum Beispiel „so heißt es bei deutschsprachigen Börsen und Wallets“ oder „dieses Wort bedeutet Postanschrift“. Nutzen Sie Notes auch, wenn das richtige Wort vom Kontext abhängt (Verb oder Substantiv, Menü oder Seite) oder wenn eine Zeile unklar ist. Änderungen ohne Notiz werden möglicherweise nicht übernommen.

**How to fill in**

- **✅ column:** write `OK` if the shown rendering is right, `keep English` to keep the English word, or the rendering you would use. One rendering per cell. Leave it empty if you are not sure. Do not edit the ID column.
- **Notes column (important):** for every row you change or mark `keep English`, write one short line in your own words saying why, for example "this is what local exchanges and wallets use" or "this word means a street address". Also use Notes when the right word depends on the context (verb or noun, menu or page), or when a row is unclear. Changes without a note may not be accepted.

Names that stay in English in every language (brands, products, programmes) are not in these tables; they are listed in `translation/protected-terms.json`.

**Draft refresh: 2026-11-21 — no native approval implied.** Website snapshot: `264384e3212a0cda9c0b9f773ea4d4193e03b9dd`. Original row numbers and IDs are retained for reviews already in progress. Added rows use a continuation of the numbering; reply by ID where possible. Newly added rows show the actual current display separately from the proposal. Prefilled context in Notes is steward guidance, not a reviewer answer. A reviewed proposal does not change hardcoded UI text automatically.

## Conflicts to decide first

No conflicts.

## Top menu (header) and its submenus
(`navigation`: 73 labels)

| # | ID | English | German | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | navigation.wallets | Wallets | Wallets | OK | Im Deutschen etabliertes Krypto-Lehnwort (konsistent mit Glossar #1). |
| 2 | navigation.guides | Guides | Leitfäden | OK |  |
| 3 | navigation.tutorials | Tutorials | Anleitungen | Tutorials | Einheitlich „Tutorials“ in allen Menüs, damit sich „Tutorials“ sauber von „Leitfäden“ (Guides) unterscheidet. |
| 4 | navigation.governance | Governance | Governance | OK | Im Krypto- und Protokollkontext im Deutschen etabliert (konsistent mit Glossar #36). |
| 5 | navigation.visualizer | Visualizer | Visualisierer | Visualizer | Einheitlich „Visualizer“ statt sperrigem „Visualisierer“ in allen Menüs (konsistent mit Glossar #62 und „Alle Visualizer“). |
| 6 | navigation.dao | DAO | DAO | OK | Etablierte Abkürzung im Deutschen. |
| 7 | navigation.newsletter | Newsletter | Newsletter | OK | Vollständig im Deutschen eingebürgert (konsistent mit Glossar #45). |
| 8 | navigation.donate | Donate | Spenden | OK |  |
| 9 | navigation.explore | Explore | Entdecken | OK |  |
| 10 | navigation.developers | Developers | Entwickler | OK |  |
| 11 | navigation.community | Community | Community | OK | Im Deutschen im Open-Source- und Krypto-Bereich etabliert. |
| 12 | navigation.contribute | Contribute | Beitragen | OK |  |
| 13 | navigation.dashboard | Dashboard | Dashboard | OK | Im Deutschen etabliert und kurz für Kopfzeile und mobiles Menü (konsistent mit Glossar #51). |
| 14 | navigation.more | More | Mehr | OK |  |
| 15 | navigation.usingZcash.label | Use Zcash | Zcash nutzen | OK |  |
| 16 | navigation.usingZcash.buyingZec | Buying ZEC | ZEC kaufen | OK |  |
| 17 | navigation.usingZcash.faucets | Faucets | Faucets | OK | Im Deutschen etablierter Begriff für Testnet-Faucets (konsistent mit Glossar #49). |
| 18 | navigation.usingZcash.wallets | Wallets | Wallets | OK | Im Deutschen etabliertes Krypto-Lehnwort (konsistent mit Glossar #1). |
| 19 | navigation.usingZcash.exchanges | Exchanges | Wechselstuben | Börsen | Einheitlich „Börsen“ statt „Wechselstuben“ (konsistent mit Glossar #16 und „Verwahrende Börsen“). |
| 20 | navigation.usingZcash.blockExplorers | Block Explorers | Block-Explorer | OK |  |
| 21 | navigation.usingZcash.shieldedPools | Shielded Pools | Shielded Pools | Abgeschirmte Pools | Einheitlich mit Glossar #2 („abgeschirmt“) und #6 („Pool“). |
| 22 | navigation.usingZcash.transparentExchangeAddresses | Transparent Exchange Addresses | Transparente Börsenadressen | OK |  |
| 23 | navigation.usingZcash.transactions | Transactions | Transaktionen | OK |  |
| 24 | navigation.usingZcash.memos | Memos | Memos | OK | Etablierter Zcash-Begriff (konsistent mit Glossar #19). |
| 25 | navigation.usingZcash.mobileTopUps | Mobile Top Ups | Mobile Aufladungen | OK |  |
| 26 | navigation.usingZcash.paymentRequestUris | Payment Request URIs | Payment-Request-URIs | Zahlungsanforderungs-URIs | Klarer auf Deutsch als „Payment-Request-URIs“ und konsistent mit Glossar #8 („Zahlung“) sowie dem deutschen Seitentitel. |
| 27 | navigation.usingZcash.paymentProcessors | Payment Processors | Zahlungsabwickler | OK |  |
| 28 | navigation.usingZcash.recoveringFunds | Recovering Funds | Wiederherstellung von Guthaben | Guthaben wiederherstellen | Einheitlich, kürzer als „Wiederherstellung von Guthaben“ und idiomatischer als „Gelder wiederherstellen“. |
| 29 | navigation.usingZcash.tools | Tools | Tools | OK | Im Deutschen gebräuchlich und kompakt (konsistent mit Glossar #25). |
| 30 | navigation.usingZcash.useCases | Use Cases | Anwendungsfälle | OK |  |
| 31 | navigation.usingZcash.useCasesSubmenu.startHere | Start Here | Hier starten | OK |  |
| 32 | navigation.usingZcash.useCasesSubmenu.acceptPayments | Accept Payments | Zahlungen akzeptieren | OK |  |
| 33 | navigation.usingZcash.useCasesSubmenu.freelancePrivacy | Freelance Privacy | Datenschutz für Freelancer | Privatsphäre für Freelancer | Einheitlich „Privatsphäre“ (Glossar #5) statt „Datenschutz“ und konsistent „Freelancer“ wie im Seitentitel. |
| 34 | navigation.usingZcash.useCasesSubmenu.journalistPrivacy | Journalist Privacy | Datenschutz für Journalisten | Privatsphäre für Journalisten | Einheitlich „Privatsphäre“ (Glossar #5) statt „Datenschutz“ für finanzielle Zcash-Privatsphäre. |
| 35 | navigation.usingZcash.useCasesSubmenu.keepingRecords | Keeping Records | Aufzeichnungen führen | OK |  |
| 36 | navigation.usingZcash.useCasesSubmenu.privateCommunityTreasury | Private Community Treasury | Private Community-Treasury | OK |  |
| 37 | navigation.usingZcash.useCasesSubmenu.donations | Donations | Spenden | OK |  |
| 38 | navigation.usingZcash.useCasesSubmenu.sendMoneyPrivately | Send Money Privately | Geld privat senden | OK |  |
| 39 | navigation.zcashCommunity.label | Ecosystem | Ökosystem | OK |  |
| 40 | navigation.zcashCommunity.communityBlogs | Community Blogs | Community-Blogs | OK |  |
| 41 | navigation.zcashCommunity.communityLinks | Community Links | Community-Links | OK |  |
| 42 | navigation.zcashCommunity.communityForum | Community Forum | Community-Forum | OK |  |
| 43 | navigation.zcashCommunity.communityProjects | Community Projects | Community-Projekte | OK |  |
| 44 | navigation.zcashCommunity.zcashMedia | Zcash Media | Zcash-Medien | OK |  |
| 45 | navigation.zcashCommunity.zcashPodcasts | Zcash Podcasts | Zcash-Podcasts | OK |  |
| 46 | navigation.zcashCommunity.ecosystemSecurity | Zcash Ecosystem Security | Sicherheit des Zcash-Ökosystems | OK |  |
| 47 | navigation.zcashCommunity.cypherpunkZeroNFT | Cypherpunk Zero NFT | Cypherpunk Zero NFT | OK | Geschützter Projektname bleibt englisch. |
| 48 | navigation.zcashCommunity.zconArchive | Zcon Archive | Zcon-Archiv | OK |  |
| 49 | navigation.organizations.label | Organizations | Organisationen | OK |  |
| 50 | navigation.organizations.brand | Brand | Marke | OK |  |
| 51 | navigation.organizations.coinholderDirectedRetroactiveGrants | CoinHolder Directed Retroactive Grants | CoinHolder-gerichtete rückwirkende Zuschüsse | CoinHolder-gesteuerte rückwirkende Förderungen | „gesteuert“ statt unnatürlichem „gerichtet“ und „Förderungen“ konsistent mit Glossar #24. |
| 52 | navigation.guidesSubmenu.zgoPaymentProcessor | Zgo Payment Processor | Zgo Payment Processor | ZGo-Zahlungsabwickler | Geschützte Produktschreibweise „ZGo“ und deutsche Übersetzung „Zahlungsabwickler“ (konsistent mit Glossar #8). |
| 53 | navigation.guidesSubmenu.free2zLive | Free2z Live | Free2z Live | Free2Z Live | Geschützte Produktschreibweise „Free2Z“ aus protected-terms.json übernommen; Produktname bleibt englisch. |
| 54 | navigation.guidesSubmenu.nymVpn | Nym VPN | Nym VPN | OK | Geschützter Produktname bleibt englisch. |
| 55 | navigation.guidesSubmenu.usingZecInDefi | Using ZEC in DeFi | ZEC in DeFi nutzen | OK |  |
| 56 | navigation.guidesSubmenu.usingZecPrivately | Using ZEC Privately | ZEC privat nutzen | OK |  |
| 57 | navigation.guidesSubmenu.raspberryPiZcashdNode | Raspberry Pi Zcashd Node | Raspberry Pi Zcashd Node | Raspberry Pi zcashd-Knoten | Geschützte Kleinschreibung „zcashd“ und einheitlich „Knoten“ (konsistent mit Glossar #9). |
| 58 | navigation.guidesSubmenu.raspberryPi5ZebraLightwalletdZingo | Raspberry pi5 Zebra Lightwalletd Zingo | Raspberry pi5 Zebra Lightwalletd Zingo | Raspberry Pi 5: Zebra, lightwalletd und Zingo | Korrekte Schreibweise „Raspberry Pi 5“ sowie geschützte Kleinschreibung „lightwalletd“. |
| 59 | navigation.guidesSubmenu.raspberryPiZebraNode | Raspberry Pi Zebra Node | Raspberry Pi Zebra Node | Raspberry Pi Zebra-Knoten | Einheitlich „Knoten“ in allen Menüs (konsistent mit Glossar #9). |
| 60 | navigation.guidesSubmenu.akashNetwork | Akash Network | Akash Network | OK | Geschützter Netzwerkname bleibt englisch. |
| 61 | navigation.guidesSubmenu.avalancheRedbridge | Avalanche RedBridge | Avalanche RedBridge | OK | Geschützter Produktname bleibt englisch. |
| 62 | navigation.guidesSubmenu.zkoolMultisig | Zkool Multisig | Zkool Multisig | OK | Geschützter Produktname mit etabliertem Fachbegriff „Multisig“. |
| 63 | navigation.guidesSubmenu.ywalletFrostDemo | Ywallet FROST Demo | Ywallet FROST Demo | Ywallet FROST-Demo | Deutsche Durchkopplung „FROST-Demo“ (entspricht dem deutschen Seitentitel), geschützte Namen bleiben unverändert. |
| 64 | navigation.guidesSubmenu.blockchainExplorers | Blockchain Explorers | Blockchain-Explorer | OK |  |
| 65 | navigation.guidesSubmenu.btcPayServerPlugin | BTCPayServer Plugin | BTCPayServer Plugin | BTCPay Server-Plugin | Geschützte Schreibweise „BTCPay Server“ mit deutschem Bindestrich zu „Plugin“. |
| 66 | navigation.guidesSubmenu.visualizingZcashNetwork | Visualizing the Zcash Network | Das Zcash-Netzwerk visualisieren | OK |  |
| 67 | navigation.guidesSubmenu.visualizingZcashAddresses | Visualizing Zcash Addresses | Zcash-Adressen visualisieren | OK |  |
| 68 | navigation.guidesSubmenu.zcashImprovementProposals | Zcash Improvement Proposals | Zcash Improvement Proposals | OK | Offizieller Name des Standardisierungsprozesses (ZIPs) bleibt englisch. |
| 69 | navigation.guidesSubmenu.zingolibAndZainoTutorial | Zingolib and Zaino Tutorial | Zingolib and Zaino Tutorial | Zingolib- und Zaino-Tutorial | Deutsche Konjunktion „und“ mit korrekter Bindestrich-Durchkopplung statt gemischtem „and“. |
| 70 | navigation.guidesSubmenu.zenithInstallation | Zenith Installation | Zenith-Installation | OK |  |
| 71 | navigation.guidesSubmenu.zeroKnowledgeVsDecoys | Zero Knowledge vs Decoy Systems | Zero Knowledge vs Decoy Systems | Zero-Knowledge vs. Decoy-Systeme | Einheitlich „Zero-Knowledge“ mit Bindestrich (Glossar #23) und konsistent mit „Zero-Knowledge vs. Decoys“. |
| 72 | navigation.overview | Overview | Überblick | OK |  |
| 73 | navigation.shop | Shop | Shop | OK | Im Deutschen vollständig etabliert und kompakt. |

## Submenu entries (page names in the menus)
(`menuLabels`: 81 labels)

| # | ID | English | German | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | menuLabels.Accept Payments | Accept Payments | Zahlungen akzeptieren | OK |  |
| 2 | menuLabels.Akash Network Zebra | Zebra on Akash | Akash Network Zebra | Zebra auf Akash | Übersetzt die englische Vorlage direkt und einheitlich mit „Zakura auf Akash“. |
| 3 | menuLabels.Avalanche RedBridge | Avalanche RedBridge | Avalanche RedBridge | OK | Geschützter Produktname bleibt englisch. |
| 4 | menuLabels.BTCPayServer Zcash Plugin | BTCPayServer Zcash Plugin | BTCPayServer Zcash Plugin | BTCPay Server Zcash-Plugin | Geschützte Schreibweise „BTCPay Server“ und deutsche Durchkopplung „Zcash-Plugin“. |
| 5 | menuLabels.Blockchain Explorers | Blockchain Explorers | Blockchain-Explorer | OK |  |
| 6 | menuLabels.Brand | Brand | Marke | OK |  |
| 7 | menuLabels.Buying ZEC | Buying ZEC | ZEC kaufen | OK |  |
| 8 | menuLabels.Community Blogs | Community Blogs | Community-Blogs | OK |  |
| 9 | menuLabels.Community Forum | Community Forum | Community-Forum | OK |  |
| 10 | menuLabels.Community Links | Community Links | Community-Links | OK |  |
| 11 | menuLabels.Community Projects | Community Projects | Community-Projekte | OK |  |
| 12 | menuLabels.Contribute | Contribute | Mitmachen | Beitragen | Einheitlich „Beitragen“ in allen Menüs statt wechselnd „Mitmachen“ / „Mitwirken“ (passt zu „Zu ZecHub beitragen“). |
| 13 | menuLabels.Cypherpunk Zero NFT | Cypherpunk Zero NFT | Cypherpunk Zero NFT | OK | Geschützter Projektname bleibt englisch. |
| 14 | menuLabels.DAO | DAO | DAO | OK | Etablierte Abkürzung im Deutschen. |
| 15 | menuLabels.Developers | Developers | Entwickler | OK |  |
| 16 | menuLabels.Donations | Donations | Spenden | OK |  |
| 17 | menuLabels.Exchanges | Exchanges | Börsen | OK |  |
| 18 | menuLabels.Extras | Extras | Extras | OK | Im Deutschen gebräuchlicher Menübegriff. |
| 19 | menuLabels.Faucets | Faucets | Faucets | OK | Im Deutschen etablierter Begriff für Testnet-Faucets (konsistent mit Glossar #49). |
| 20 | menuLabels.Free2z Live | Free2z Live | Free2z Live | Free2Z Live | Geschützte Produktschreibweise „Free2Z“ aus protected-terms.json übernommen; Produktname bleibt englisch. |
| 21 | menuLabels.Freelance Privacy | Freelance Privacy | Datenschutz für Freiberufler | Privatsphäre für Freelancer | Einheitlich „Privatsphäre“ (Glossar #5) statt „Datenschutz“ und konsistent „Freelancer“ wie im Seitentitel. |
| 22 | menuLabels.Governance | Governance | Governance | OK | Im Krypto- und Protokollkontext im Deutschen etabliert (konsistent mit Glossar #36). |
| 23 | menuLabels.Guides | Guides | Anleitungen | Leitfäden | Einheitlich „Leitfäden“ über alle Menüs (klar abgegrenzt von „Tutorials“ und konsistent mit „Alle Leitfäden“). |
| 24 | menuLabels.How to Participate | How to Participate | Wie man mitmacht | So machst du mit | Einladender und konsistent mit der informellen „du“-Anrede statt steifem „Wie man mitmacht“. |
| 25 | menuLabels.Journalist Privacy | Journalist Privacy | Datenschutz für Journalisten | Privatsphäre für Journalisten | Einheitlich „Privatsphäre“ (Glossar #5) statt „Datenschutz“ für finanzielle Zcash-Privatsphäre. |
| 26 | menuLabels.Keeping Records | Keeping Records | Aufzeichnungen führen | OK |  |
| 27 | menuLabels.Memos | Memos | Memos | OK | Etablierter Zcash-Begriff (konsistent mit Glossar #19). |
| 28 | menuLabels.Mobile Top Ups | Mobile Top Ups | Handy-Guthaben aufladen | Mobile Aufladungen | Einheitlich in allen Menüs (konsistent mit Glossar #58 „Aufladung“ und dem Seitentitel). |
| 29 | menuLabels.Newsletter | Newsletter | Newsletter | OK | Vollständig im Deutschen eingebürgert (konsistent mit Glossar #45). |
| 30 | menuLabels.Nym VPN | Nym VPN | Nym VPN | OK | Geschützter Produktname bleibt englisch. |
| 31 | menuLabels.Payment Processors | Payment Processors | Zahlungsabwickler | OK |  |
| 32 | menuLabels.Payment Request URIs | Payment Request URIs | Payment-Request-URIs | Zahlungsanforderungs-URIs | Klarer auf Deutsch als „Payment-Request-URIs“ und konsistent mit Glossar #8 („Zahlung“) sowie dem deutschen Seitentitel. |
| 33 | menuLabels.Podcast | Podcast | Podcast | OK | Im Deutschen vollständig eingebürgert. |
| 34 | menuLabels.Private Community Treasury | Private Community Treasury | Private Community Treasury | Private Community-Treasury | Einheitliche deutsche Durchkopplung mit Bindestrich (konsistent mit Glossar #57). |
| 35 | menuLabels.Raspberry Pi 4 Full Node | Zebra + Zallet on Raspberry Pi 4 | Raspberry Pi 4 Full Node | Zebra + Zallet auf dem Raspberry Pi 4 | Gibt die englische Beschriftung (Zebra + Zallet statt altem „Raspberry Pi 4 Full Node“) genau wieder. |
| 36 | menuLabels.Raspberry pi 4 Zebra Node | Zebra on Raspberry Pi 4 | Raspberry pi 4 Zebra Node | Zebra auf dem Raspberry Pi 4 | Übersetzt die englische Beschriftung direkt und verständlich. |
| 37 | menuLabels.Raspberry pi5 Zebra Lightwalletd Zingo | Zebra stack on Raspberry Pi 5 | Raspberry pi5 Zebra Lightwalletd Zingo | Zebra-Stack auf dem Raspberry Pi 5 | Übersetzt die englische Beschriftung direkt statt des veralteten Schlüssels. |
| 38 | menuLabels.Recovering Funds | Recovering Funds | Gelder wiederherstellen | Guthaben wiederherstellen | Einheitlich, kürzer als „Wiederherstellung von Guthaben“ und idiomatischer als „Gelder wiederherstellen“. |
| 39 | menuLabels.Research | Research | Forschung | OK |  |
| 40 | menuLabels.Send Money Privately | Send Money Privately | Geld privat senden | OK |  |
| 41 | menuLabels.Shielded Pools | Shielded Pools | Shielded Pools | Abgeschirmte Pools | Einheitlich mit Glossar #2 („abgeschirmt“) und #6 („Pool“). |
| 42 | menuLabels.Sitemap | Sitemap | Sitemap | OK | Im Deutschen etablierter Web-Begriff. |
| 43 | menuLabels.Start Here | Start Here | Hier starten | OK |  |
| 44 | menuLabels.Store | Store | Shop | OK |  |
| 45 | menuLabels.Tools | Tools | Tools | OK | Im Deutschen gebräuchlich und kompakt (konsistent mit Glossar #25). |
| 46 | menuLabels.Transactions | Transactions | Transaktionen | OK |  |
| 47 | menuLabels.Transparent Exchange Addresses | Transparent Exchange Addresses | Transparente Börsenadressen | OK |  |
| 48 | menuLabels.Tutorials | Tutorials | Tutorials | OK | Einheitlich „Tutorials“ in allen Menüs, damit sich „Tutorials“ sauber von „Leitfäden“ (Guides) unterscheidet. |
| 49 | menuLabels.Use Cases | Use Cases | Anwendungsfälle | OK |  |
| 50 | menuLabels.Using ZEC Privately | Using ZEC Privately | ZEC privat nutzen | OK |  |
| 51 | menuLabels.Using ZEC in DeFi | Using ZEC in DeFi | ZEC in DeFi nutzen | OK |  |
| 52 | menuLabels.Using Zcash | Using Zcash | Zcash ausnutzen | Zcash nutzen | Korrigiert die Fehlübersetzung „Zcash ausnutzen“ (= ausbeuten) und vereinheitlicht „Zcash verwenden“ zu „Zcash nutzen“. |
| 53 | menuLabels.Visual Identity | Visual Identity | Visuelle Identität | OK |  |
| 54 | menuLabels.Visualizer | Visualizer | Visualizer | OK | Einheitlich „Visualizer“ statt sperrigem „Visualisierer“ in allen Menüs (konsistent mit Glossar #62 und „Alle Visualizer“). |
| 55 | menuLabels.Visualizing Zcash Addresses | Visualizing Zcash Addresses | Zcash-Adressen visualisieren | OK |  |
| 56 | menuLabels.Visualizing the Zcash Network | Visualizing the Zcash Network | Das Zcash-Netzwerk visualisieren | OK |  |
| 57 | menuLabels.Wallets | Wallets | Wallets | OK | Im Deutschen etabliertes Krypto-Lehnwort (konsistent mit Glossar #1). |
| 58 | menuLabels.Ywallet FROST Demo | Ywallet FROST Demo | Ywallet FROST Demo | Ywallet FROST-Demo | Deutsche Durchkopplung „FROST-Demo“ (entspricht dem deutschen Seitentitel), geschützte Namen bleiben unverändert. |
| 59 | menuLabels.ZIPs & Grants | ZIPs & Grants | ZIPs & Zuschüsse | ZIPs & Förderungen | Einheitlich „Förderungen“ (konsistent mit Glossar #24 „Förderung“). |
| 60 | menuLabels.Zcash Community | Zcash Community | Zcash-Community | OK |  |
| 61 | menuLabels.Zcash Ecosystem Security | Zcash Ecosystem Security | Sicherheit des Zcash-Ökosystems | OK |  |
| 62 | menuLabels.Zcash Governance | Zcash Governance | Zcash-Governance | OK |  |
| 63 | menuLabels.Zcash Improvement Proposals | Zcash Improvement Proposals | Zcash Improvement Proposals | OK | Offizieller Name des Standardisierungsprozesses (ZIPs) bleibt englisch. |
| 64 | menuLabels.Zcash Media | Zcash Media | Zcash-Medien | OK |  |
| 65 | menuLabels.Zcash Organizations | Zcash Organizations | Zcash-Organisationen | OK |  |
| 66 | menuLabels.Zcash Podcasts | Zcash Podcasts | Zcash-Podcasts | OK |  |
| 67 | menuLabels.Zcon Archive | Zcon Archive | Zcon-Archiv | OK |  |
| 68 | menuLabels.Zcon Vozes Archive | Zcon Vozes Archive | Zcon Vozes Archiv | Zcon-Vozes-Archiv | Korrekte deutsche Durchkopplung (konsistent mit „Zcon-Archiv“). |
| 69 | menuLabels.Zenith Installation | Zenith Installation | Zenith-Installation | OK |  |
| 70 | menuLabels.Zero-Knowledge vs Decoys | Zero-Knowledge vs Decoys | Zero-Knowledge vs. Decoys | OK |  |
| 71 | menuLabels.Zgo Payment Processor | Zgo Payment Processor | Zgo Payment Processor | ZGo-Zahlungsabwickler | Geschützte Produktschreibweise „ZGo“ und deutsche Übersetzung „Zahlungsabwickler“ (konsistent mit Glossar #8). |
| 72 | menuLabels.Zingolib and Zaino Tutorial | Zingolib and Zaino Tutorial | Zingolib und Zaino Tutorial | Zingolib- und Zaino-Tutorial | Deutsche Konjunktion „und“ mit korrekter Bindestrich-Durchkopplung statt gemischtem „and“. |
| 73 | menuLabels.Zkool Multisig | Zkool Multisig | Zkool Multisig | OK | Geschützter Produktname mit etabliertem Fachbegriff „Multisig“. |
| 74 | menuLabels.Custodial Exchanges | Custodial Exchanges | Verwahrende Börsen | OK |  |
| 75 | menuLabels.Zcash Use Cases | Zcash Use Cases | Zcash-Anwendungsfälle | OK |  |
| 76 | menuLabels.Zcash Tech | Zcash Tech | Zcash-Technologie | OK |  |
| 77 | menuLabels.Privacy Tools | Privacy Tools | Datenschutz-Tools | Privatsphäre-Tools | Einheitlich „Privatsphäre“ (Glossar #5) und „Tools“ (Glossar #25) statt „Datenschutz-Tools“. |
| 78 | menuLabels.Glossary & FAQ's | Glossary & FAQ's | Glossar & FAQs | OK |  |
| 79 | menuLabels.Pay for AI | Pay for AI | KI bezahlen | Für KI bezahlen | „KI bezahlen“ klingt, als würde man eine KI entlohnen; gemeint ist das Bezahlen für KI-Dienste mit ZEC. |
| 80 | menuLabels.Community Building | Community Building | Community Building | Community-Aufbau | Natürlicher im Deutschen als unübersetztes „Community Building“. |
| 81 | menuLabels.Nym Mixnet Wallet Setup | Nym Mixnet Wallet Setup | Nym Mixnet Wallet Setup | Nym Mixnet Wallet-Einrichtung | Behält „Nym“ und „Wallet“ (Glossar #1) bei und übersetzt „Setup“ klar mit „Einrichtung“. |

## Yellow coin menu (bottom right)
(`exploreMenu`: 15 labels)

| # | ID | English | German | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | exploreMenu.Full Explore | Full Explore | Vollständig erkunden | Alles entdecken | Natürlicher im Deutschen als wörtliches „Vollständig erkunden“ und konsistent mit „Entdecken“. |
| 2 | exploreMenu.Start Here | Start Here | Hier starten | OK |  |
| 3 | exploreMenu.Tutorials | Tutorials | Anleitungen | Tutorials | Einheitlich „Tutorials“ in allen Menüs, damit sich „Tutorials“ sauber von „Leitfäden“ (Guides) unterscheidet. |
| 4 | exploreMenu.Using Zcash | Using Zcash | Zcash verwenden | Zcash nutzen | Korrigiert die Fehlübersetzung „Zcash ausnutzen“ (= ausbeuten) und vereinheitlicht „Zcash verwenden“ zu „Zcash nutzen“. |
| 5 | exploreMenu.Guides | Guides | Leitfäden | OK |  |
| 6 | exploreMenu.Zcash Tech | Zcash Tech | Zcash-Technologie | OK |  |
| 7 | exploreMenu.Zcash Organizations | Zcash Organizations | Zcash-Organisationen | OK |  |
| 8 | exploreMenu.Zcash Community | Zcash Community | Zcash-Community | OK |  |
| 9 | exploreMenu.Privacy Tools | Privacy Tools | Datenschutz-Tools | Privatsphäre-Tools | Einheitlich „Privatsphäre“ (Glossar #5) und „Tools“ (Glossar #25) statt „Datenschutz-Tools“. |
| 10 | exploreMenu.Research | Research | Forschung | OK |  |
| 11 | exploreMenu.Glossary & FAQs | Glossary & FAQs | Glossar & FAQs | OK |  |
| 12 | exploreMenu.Contribute | Contribute | Mitwirken | Beitragen | Einheitlich „Beitragen“ in allen Menüs statt wechselnd „Mitmachen“ / „Mitwirken“ (passt zu „Zu ZecHub beitragen“). |
| 13 | exploreMenu.For Forks & Maintainers | For Forks & Maintainers | Für Forks & Maintainer | OK |  |
| 14 | exploreMenu.Fork zechub-wiki | Fork zechub-wiki | zechub-wiki forken | OK |  |
| 15 | exploreMenu.Fork zechub | Fork zechub | zechub gabeln | zechub forken | Korrigiert die wörtliche Fehlübersetzung „gabeln“ und vereinheitlicht mit „zechub-wiki forken“. |

## Side menu on article pages
(`sideMenu`: 2 labels)

| # | ID | English | German | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | sideMenu.navigation | Navigation | Navigation | OK | Identisch im Deutschen. |
| 2 | sideMenu.explore | Explore | Entdecken | OK |  |

## New or previously missing dictionary menu rows
(`frontend`: 69 labels)

| # | ID | English | Displayed now | Proposed | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|---|
| 172 | menuLabels.Use Zcash | Use Zcash | Zcash verwenden | Zcash verwenden | Zcash nutzen | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). <br><br>Prüfnotiz: Einheitlich „Zcash nutzen“ — kürzer für die Kopfzeile und natürlicher als „Zcash verwenden“. |
| 173 | menuLabels.Block Explorers | Block Explorers | Block-Explorer | Block-Explorer | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 174 | menuLabels.Ecosystem | Ecosystem | Ökosystem | Ökosystem | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 175 | menuLabels.Raspberry Pi Zcashd Node | Raspberry Pi Zcashd Node | Raspberry Pi Zcashd-Knoten | Raspberry Pi Zcashd-Knoten | Raspberry Pi zcashd-Knoten | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). <br><br>Prüfnotiz: Geschützte Kleinschreibung „zcashd“ und einheitlich „Knoten“ (konsistent mit Glossar #9). |
| 176 | menuLabels.Raspberry Pi Zebra Node | Raspberry Pi Zebra Node | Raspberry Pi Zebra-Knoten | Raspberry Pi Zebra-Knoten | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 177 | menuLabels.Zero Knowledge vs Decoy Systems | Zero Knowledge vs Decoy Systems | Zero Knowledge vs. Täuschungssysteme | Zero Knowledge vs. Täuschungssysteme | Zero-Knowledge vs. Decoy-Systeme | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). <br><br>Prüfnotiz: Einheitlich „Zero-Knowledge“ mit Bindestrich (Glossar #23) und konsistent mit „Zero-Knowledge vs. Decoys“. |
| 178 | menuLabels.Organizations | Organizations | Organisationen | Organisationen | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 179 | menuLabels.Zallet Quick Reference Guide | Zallet Quick Reference Guide | Zallet Quick Reference Guide | Zallet Quick Reference Guide | Zallet-Schnellreferenz | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt den englischen Platzhalter; entspricht dem deutschen Seitentitel („Zallet Schnellreferenz“) mit korrektem Bindestrich. |
| 180 | menuLabels.Spend Zcash | Spend Zcash | Zcash ausgeben | Zcash ausgeben | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 181 | menuLabels.Places to Spend ZEC | Places to Spend ZEC | Orte, an denen man ZEC ausgeben kann | Orte, an denen man ZEC ausgeben kann | Wo du ZEC ausgeben kannst | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). <br><br>Prüfnotiz: Kürzer fürs Menü und konsistent mit der „du“-Anrede statt unpersönlichem „man“. |
| 182 | menuLabels.Free2Z Livestreaming | Free2Z Livestreaming | Free2Z-Livestreaming | Free2Z-Livestreaming | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 183 | menuLabels.Hardened Zebrad | Hardened Zebrad | Gehärtetes Zebrad | Gehärtetes Zebrad | Gehärtetes zebrad | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). <br><br>Prüfnotiz: Geschützte Kleinschreibung „zebrad“ für den Daemon-Namen. |
| 184 | menuLabels.Migration Guide Zcashd To Zebrad Zallet | Migration Guide Zcashd To Zebrad Zallet | Migrationsleitfaden Zcashd zu Zebrad Zallet | Migrationsleitfaden Zcashd zu Zebrad Zallet | Migrationsleitfaden: zcashd zu zebrad & Zallet | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). <br><br>Prüfnotiz: Korrigiert die geschützte Kleinschreibung „zcashd“ / „zebrad“ und verbessert die Lesbarkeit. |
| 185 | menuLabels.My First Zcash Workbook | My First Zcash Workbook | Mein erstes Zcash-Arbeitsbuch | Mein erstes Zcash-Arbeitsbuch | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 186 | menuLabels.Verifying Zcash Releases | Verifying Zcash Releases | Überprüfung von Zcash-Releases | Überprüfung von Zcash-Releases | Zcash-Releases verifizieren | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). <br><br>Prüfnotiz: Kürzer und aktiver als „Überprüfung von Zcash-Releases“. |
| 187 | menuLabels.Viewing Key Transaction Export | Viewing Key Transaction Export | Viewing Key-Transaktionsexport | Viewing Key-Transaktionsexport | Transaktionsexport mit Viewing Key | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). <br><br>Prüfnotiz: Vermeidet unhandliche Mehrfach-Bindestriche, behält geschütztes „Viewing Key“ bei und nutzt „Transaktion“ (Glossar #3). |
| 188 | menuLabels.Brave Wallet Guide | Brave Wallet Guide | Brave Wallet Anleitung | Brave Wallet Anleitung | Leitfaden für Brave Wallet | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). <br><br>Prüfnotiz: Vermeidet Leerzeichen-Kompositum („Brave Wallet Anleitung“), behält „Brave Wallet“ bei und passt zu „Leitfäden“. |
| 189 | menuLabels.Akash Network Zcashd | Akash Network Zcashd | Akash Network Zcashd | Akash Network Zcashd | zcashd auf Akash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter, korrigiert geschütztes „zcashd“ und vereinheitlicht mit „Zebra auf Akash“ / „Zakura auf Akash“. |
| 190 | menuLabels.CoinHolder Directed Retroactive Grants | CoinHolder Directed Retroactive Grants | CoinHolder-gerichtete rückwirkende Zuschüsse | CoinHolder-gerichtete rückwirkende Zuschüsse | CoinHolder-gesteuerte rückwirkende Förderungen | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). <br><br>Prüfnotiz: „gesteuert“ statt unnatürlichem „gerichtet“ und „Förderungen“ konsistent mit Glossar #24. |
| 191 | menuLabels.Browse all Use Zcash | Browse all Use Zcash | Browse all Use Zcash | Alles zur Zcash-Nutzung | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. <br><br>Prüfnotiz: Natürlicher und kompakter Übersichtslink. |
| 192 | menuLabels.More orgs | More orgs | More orgs | Weitere Organisationen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. <br><br>Prüfnotiz: Klar und idiomatisch. |
| 193 | menuLabels.Browse all Guides | Browse all Guides | Browse all Guides | Alle Anleitungen | Alle Leitfäden | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. <br><br>Prüfnotiz: Einheitlich „Leitfäden“ statt „Anleitungen“ (konsistent mit „Guides“). |
| 194 | menuLabels.Data | Data | Data | Data | Daten | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter durch das deutsche Standardwort. |
| 195 | menuLabels.Network | Network | Network | Netzwerk | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. <br><br>Prüfnotiz: Standardübersetzung. |
| 196 | menuLabels.Ecosystem Dashboard | Ecosystem Dashboard | Ecosystem Dashboard | Ecosystem Dashboard | Ökosystem-Dashboard | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; konsistent mit „Ökosystem“ und „Dashboard“ (Glossar #51). |
| 197 | menuLabels.Protocol Parameters | Protocol Parameters | Protocol Parameters | Protocol Parameters | Protokollparameter | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter durch das gängige deutsche Kompositum. |
| 198 | menuLabels.All Visualizers | All Visualizers | All Visualizers | All Visualizers | Alle Visualizer | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; konsistent mit Glossar #62 („Visualizer“). |
| 199 | menuLabels.Network & Infrastructure | Network & Infrastructure | Network & Infrastructure | Netzwerk und Infrastruktur | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. <br><br>Prüfnotiz: Klare und natürliche Übersetzung. |
| 200 | menuLabels.Value Pools | Value Pools | Value Pools | Value Pools | Wertpools | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; entspricht dem deutschen Seitentitel und Glossar #6 („Pool“). |
| 201 | menuLabels.zk-SNARK Proofs | zk-SNARK Proofs | zk-SNARK Proofs | zk-SNARK Proofs | zk-SNARK-Beweise | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; geschütztes „zk-SNARK“ mit „Beweise“ (Glossar #10). |
| 202 | menuLabels.Consensus | Consensus | Consensus | Konsens | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 203 | menuLabels.Hash Function | Hash Function | Hash Function | Hash Function | Hashfunktion | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter durch die etablierte deutsche Schreibweise. |
| 204 | menuLabels.Zcash Keys | Zcash Keys | Zcash Keys | Zcash-Schlüssel | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 205 | menuLabels.Learn Zcash | Learn Zcash | Learn Zcash | Zcash verstehen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. <br><br>Prüfnotiz: Natürlicher und klarer als wörtliches „Zcash lernen“. |
| 206 | menuLabels.Zcash Basics | Zcash Basics | Zcash Basics | Zcash Basics | Zcash-Grundlagen | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; entspricht dem deutschen Seitentitel. |
| 207 | menuLabels.Who Can See Your Payment? | Who Can See Your Payment? | Who Can See Your Payment? | Who Can See Your Payment? | Wer kann deine Zahlung sehen? | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; passt zur „du“-Anrede, zum Seitentitel und zu Glossar #8 („Zahlung“). |
| 208 | menuLabels.New User Guide | New User Guide | New User Guide | Leitfaden für neue Nutzer | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 209 | menuLabels.Monetary Policy | Monetary Policy | Monetary Policy | Monetary Policy | Geldpolitik | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter durch den deutschen Standardbegriff. |
| 210 | menuLabels.How Zcash Is Organized | How Zcash Is Organized | How Zcash Is Organized | How Zcash Is Organized | Wie Zcash organisiert ist | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; entspricht dem deutschen Seitentitel. |
| 211 | menuLabels.Zcash Evolution | Zcash Evolution | Zcash Evolution | Zcash Evolution | Entwicklung von Zcash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter durch idiomatisches Deutsch. |
| 212 | menuLabels.Crosslink Protocol | Crosslink Protocol | Crosslink Protocol | Crosslink Protocol | Crosslink-Protokoll | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; geschütztes „Crosslink“ mit deutschem Bindestrich. |
| 213 | menuLabels.Project Tachyon | Project Tachyon | Project Tachyon | Project Tachyon | Projekt Tachyon | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; entspricht dem deutschen Seitentitel („Projekt Tachyon“). |
| 214 | menuLabels.Zcash Library | Zcash Library | Zcash Library | Zcash Library | Zcash-Bibliothek | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; korrekte deutsche Durchkopplung. |
| 215 | menuLabels.FAQ | FAQ | FAQ | FAQ | keep English | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Im Deutschen universell gebräuchliche Abkürzung — englisch beibehalten. |
| 216 | menuLabels.Full Nodes | Full Nodes | Full Nodes | Full Nodes | Vollknoten | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; einheitlich mit Glossar #9 („Knoten“) und #34 („Vollknoten“). |
| 217 | menuLabels.Zebra + Zallet on Raspberry Pi 4 | Zebra + Zallet on Raspberry Pi 4 | Zebra + Zallet on Raspberry Pi 4 | Raspberry Pi 4 Full Node | Zebra + Zallet auf dem Raspberry Pi 4 | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). <br><br>Prüfnotiz: Gibt die englische Beschriftung (Zebra + Zallet statt altem „Raspberry Pi 4 Full Node“) genau wieder. |
| 218 | menuLabels.Zakura Node | Zakura Node | Zakura Node | Zakura Node | Zakura-Knoten | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; einheitlich mit Glossar #9 („Knoten“). |
| 219 | menuLabels.Zakura on Akash | Zakura on Akash | Zakura on Akash | Zakura on Akash | Zakura auf Akash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; konsistent mit „Zebra auf Akash“. |
| 220 | menuLabels.Chain State Explorer | Chain State Explorer | Chain State Explorer | Chain State Explorer | Chain-State-Explorer | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter mit korrekter deutscher Bindestrich-Durchkopplung (konsistent mit Glossar #11 „Chain“). |
| 221 | menuLabels.Network Upgrades | Network Upgrades | Network Upgrades | Netzwerk-Upgrades | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 222 | menuLabels.Unified Addresses | Unified Addresses | Unified Addresses | Unified Addresses | Einheitliche Adressen | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; konsistent mit Glossar #4 („Adresse“) und dem technischen Seitentitel. |
| 223 | menuLabels.Viewing Keys | Viewing Keys | Viewing Keys | Viewing Keys | keep English | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Etablierter Zcash-Fachbegriff bleibt englisch (konsistent mit Glossar #26). |
| 224 | menuLabels.FROST Threshold Signatures | FROST Threshold Signatures | FROST Threshold Signatures | FROST Threshold Signatures | FROST-Schwellenwertsignaturen | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; geschütztes „FROST“ mit „Signaturen“ (Glossar #17). |
| 225 | menuLabels.Shielded Assets (ZSAs) | Shielded Assets (ZSAs) | Shielded Assets (ZSAs) | Shielded Assets (ZSAs) | Abgeschirmte Assets (ZSAs) | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; konsistent mit Glossar #2 („abgeschirmt“). |
| 226 | menuLabels.Post-Quantum Security | Post-Quantum Security | Post-Quantum Security | Post-Quantum Security | Post-Quanten-Sicherheit | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; entspricht dem deutschen Seitentitel. |
| 227 | menuLabels.Browse all Learn Zcash | Browse all Learn Zcash | Browse all Learn Zcash | Alle Zcash-Lernthemen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. <br><br>Prüfnotiz: Klarer und natürlicher Übersichtslink. |
| 228 | menuLabels.Browse all Ecosystem | Browse all Ecosystem | Browse all Ecosystem | Gesamtes Ökosystem | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. <br><br>Prüfnotiz: Kurz und idiomatisch. |
| 229 | menuLabels.Browse all articles | Browse all articles | Browse all articles | Alle Artikel | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. <br><br>Prüfnotiz: Kurz und eindeutig. |
| 230 | sideMenu.continueReading.heading | Continue reading | Weiterlesen | Weiterlesen | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 231 | sideMenu.continueReading.previous | Previous | Zurück | Zurück | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 232 | sideMenu.continueReading.next | Next | Weiter | Weiter | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 233 | sideMenu.continueReading.nextStep | Next step | Nächster Schritt | Nächster Schritt | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 234 | common.language | Language | Sprache | Sprache | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 235 | common.search | Search | Suchen | Suchen | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 236 | common.close | Close | Schließen | Schließen | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 237 | common.languageSearch | Search languages | Sprachen suchen | Sprachen suchen | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 238 | common.languageSuggested | Suggested | Vorgeschlagen | Vorgeschlagen | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 239 | common.languageAll | All languages | Alle Sprachen | Alle Sprachen | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 240 | common.languageNone | No language found | Keine Sprache gefunden | Keine Sprache gefunden | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |

## Current header aliases, group headings and source-only menu labels
(`frontend`: 66 labels)

| # | ID | English | Displayed now | Proposed | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|---|
| 241 | menuLabels.Start here | Start here | Start here | Hier starten | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 242 | menuLabels.How Zcash works | How Zcash works | How Zcash works | So funktioniert Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Idiomatische deutsche Überschrift. |
| 243 | menuLabels.Go deeper | Go deeper | Go deeper | Tiefer einsteigen | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 244 | menuLabels.Visualize | Visualize | Visualize | Visualisieren | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Standardübersetzung für die Tätigkeit. |
| 245 | menuLabels.Reference | Reference | Reference | Nachschlagewerk | Referenz | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Kompakter, etablierter deutscher Gruppenname für Referenzseiten (konsistent mit „Zallet-Schnellreferenz“). |
| 246 | menuLabels.More | More | More | Mehr | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 247 | menuLabels.Get started | Get started | Get started | Loslegen | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 248 | menuLabels.Spend & pay | Spend & pay | Spend & pay | Ausgeben und bezahlen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Klar und idiomatisch. |
| 249 | menuLabels.Understand | Understand | Understand | Grundlagen verstehen | Verstehen | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Kompakte Gruppenüberschrift im Menü (konsistent mit „Zcash verstehen“). |
| 250 | menuLabels.Community | Community | Community | Community | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Im Deutschen im Open-Source- und Krypto-Bereich etabliert. |
| 251 | menuLabels.Media & events | Media & events | Media & events | Medien und Veranstaltungen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Natürliche deutsche Gruppierung. |
| 252 | menuLabels.Organizations & governance | Organizations & governance | Organizations & governance | Organisationen und Governance | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Konsistent mit „Organisationen“ und Glossar #36 („Governance“). |
| 253 | menuLabels.Live data | Live data | Live data | Live-Daten | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Standardbegriff im Deutschen. |
| 254 | menuLabels.Protocol | Protocol | Protocol | Protokoll | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Standardübersetzung. |
| 255 | menuLabels.Cryptography | Cryptography | Cryptography | Kryptografie | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Aktuelle deutsche Rechtschreibung (mit f). |
| 256 | menuLabels.Addresses & assets | Addresses & assets | Addresses & assets | Adressen und Vermögenswerte | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Klar und konsistent mit Glossar #4 („Adresse“). |
| 257 | menuLabels.Run a node | Run a node | Run a node | Node betreiben | Knoten betreiben | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Einheitlich „Knoten“ statt „Node“ (konsistent mit Glossar #9 und Ethereum.org DE). |
| 258 | menuLabels.Upgrade & verify | Upgrade & verify | Upgrade & verify | Aktualisieren und prüfen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Kurz und klar. |
| 259 | menuLabels.Wallets & signing | Wallets & signing | Wallets & signing | Wallets und Signieren | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Konsistent mit Glossar #1 („Wallet“). |
| 260 | menuLabels.Privacy & networks | Privacy & networks | Privacy & networks | Privatsphäre und Netzwerke | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Konsistent mit Glossar #5 („Privatsphäre“). |
| 261 | menuLabels.Payments & creators | Payments & creators | Payments & creators | Zahlungen und Kreative | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Konsistent mit Glossar #8 („Zahlung“). |
| 262 | menuLabels.DeFi & swaps | DeFi & swaps | DeFi & swaps | DeFi und Swaps | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Konsistent mit Glossar #27 („Swap“). |
| 263 | menuLabels.Developer tools | Developer tools | Developer tools | Entwicklerwerkzeuge | Entwickler-Tools | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. <br><br>Prüfnotiz: Einheitlich „Tools“ statt „Werkzeuge“ (konsistent mit Glossar #25, #33 und „Privatsphäre-Tools“). |
| 264 | menuLabels.Getting started | Getting started | Getting started | Erste Schritte | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Gängige deutsche Überschrift für Einstiegsinhalte. |
| 265 | frontend.readingNextGroup.Wallets and hardware | Wallets and hardware | Wallets and hardware | Wallets und Hardware | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Konsistent mit Glossar #1 („Wallet“). |
| 266 | menuLabels.Wallets and hardware | Wallets and hardware | Wallets and hardware | Wallets und Hardware | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Konsistent mit Glossar #1 („Wallet“). |
| 267 | frontend.readingNextGroup.Privacy | Privacy | Privacy | Privacy | Privatsphäre | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; konsistent mit Glossar #5. |
| 268 | menuLabels.Privacy | Privacy | Privacy | Privacy | Privatsphäre | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Ersetzt englischen Platzhalter; konsistent mit Glossar #5. |
| 269 | frontend.readingNextGroup.Payments and DeFi | Payments and DeFi | Payments and DeFi | Zahlungen und DeFi | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Konsistent mit Glossar #8 („Zahlung“). |
| 270 | menuLabels.Payments and DeFi | Payments and DeFi | Payments and DeFi | Zahlungen und DeFi | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Konsistent mit Glossar #8 („Zahlung“). |
| 271 | frontend.readingNextGroup.Run a node | Run a node | Run a node | Node betreiben | Knoten betreiben | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Einheitlich „Knoten“ statt „Node“ (konsistent mit Glossar #9 und Ethereum.org DE). |
| 272 | frontend.readingNextGroup.Deploy on Akash | Deploy on Akash | Deploy on Akash | Auf Akash bereitstellen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Klare deutsche Übersetzung für das Deployment auf Akash. |
| 273 | menuLabels.Deploy on Akash | Deploy on Akash | Deploy on Akash | Auf Akash bereitstellen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Klare deutsche Übersetzung für das Deployment auf Akash. |
| 274 | frontend.readingNextGroup.Developer tools | Developer tools | Developer tools | Entwicklerwerkzeuge | Entwickler-Tools | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Einheitlich „Tools“ statt „Werkzeuge“ (konsistent mit Glossar #25, #33 und „Privatsphäre-Tools“). |
| 275 | frontend.readingNextGroup.Explore the network | Explore the network | Explore the network | Netzwerk erkunden | Netzwerk entdecken | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Natürliche, kompakte Übersetzung und einheitlich mit „Explore → Entdecken“. |
| 276 | menuLabels.Explore the network | Explore the network | Explore the network | Netzwerk erkunden | Netzwerk entdecken | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Natürliche, kompakte Übersetzung und einheitlich mit „Explore → Entdecken“. |
| 277 | frontend.readingNextGroup.Media | Media | Media | Medien | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Standardübersetzung. |
| 278 | menuLabels.Media | Media | Media | Medien | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Standardübersetzung. |
| 279 | frontend.readingNextGroup.Understand Zcash | Understand Zcash | Understand Zcash | Zcash verstehen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Klar und idiomatisch. |
| 280 | menuLabels.Understand Zcash | Understand Zcash | Understand Zcash | Zcash verstehen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Klar und idiomatisch. |
| 281 | frontend.readingNextGroup.ZecHub and resources | ZecHub and resources | ZecHub and resources | ZecHub und Ressourcen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Geschützter Name mit klarer deutscher Übersetzung. |
| 282 | menuLabels.ZecHub and resources | ZecHub and resources | ZecHub and resources | ZecHub und Ressourcen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Geschützter Name mit klarer deutscher Übersetzung. |
| 283 | frontend.readingNextGroup.Swaps and exchanges | Swaps and exchanges | Swaps and exchanges | Swaps und Börsen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Konsistent mit Glossar #16 („Börse“) und #27 („Swap“). |
| 284 | menuLabels.Swaps and exchanges | Swaps and exchanges | Swaps and exchanges | Swaps und Börsen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Konsistent mit Glossar #16 („Börse“) und #27 („Swap“). |
| 285 | frontend.readingNextGroup.Pay and get paid | Pay and get paid | Pay and get paid | Bezahlen und Zahlungen erhalten | Bezahlen und bezahlt werden | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Kürzer und idiomatischer als „Bezahlen und Zahlungen erhalten“. |
| 286 | menuLabels.Pay and get paid | Pay and get paid | Pay and get paid | Bezahlen und Zahlungen erhalten | Bezahlen und bezahlt werden | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Kürzer und idiomatischer als „Bezahlen und Zahlungen erhalten“. |
| 287 | frontend.readingNextGroup.Understand | Understand | Understand | Grundlagen verstehen | Verstehen | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Kompakte Gruppenüberschrift im Menü (konsistent mit „Zcash verstehen“). |
| 288 | frontend.readingNextGroup.Mining | Mining | Mining | Mining | keep English | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Etablierter Fachbegriff im Deutschen (konsistent mit Glossar #20). |
| 289 | menuLabels.Mining | Mining | Mining | Mining | keep English | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Etablierter Fachbegriff im Deutschen (konsistent mit Glossar #20). |
| 290 | frontend.readingNextGroup.Tools | Tools | Tools | Tools | keep English | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Im Deutschen gebräuchlich und kompakt (konsistent mit Glossar #25). |
| 291 | frontend.readingNextGroup.Governance and security | Governance and security | Governance and security | Governance und Sicherheit | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Konsistent mit Glossar #36 („Governance“). |
| 292 | menuLabels.Governance and security | Governance and security | Governance and security | Governance und Sicherheit | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Konsistent mit Glossar #36 („Governance“). |
| 293 | frontend.readingNextGroup.Calls and events | Calls and events | Calls and events | Treffen und Veranstaltungen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Klare und verständliche deutsche Übersetzung. |
| 294 | menuLabels.Calls and events | Calls and events | Calls and events | Treffen und Veranstaltungen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. <br><br>Prüfnotiz: Klare und verständliche deutsche Übersetzung. |
| 295 | frontend.drawer.Dashboard | Dashboard | Dashboard | Dashboard | keep English | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Im Deutschen etabliert und kurz für Kopfzeile und mobiles Menü (konsistent mit Glossar #51). |
| 296 | frontend.drawer.Visualizer | Visualizer | Visualizer | Visualisierer | Visualizer | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Einheitlich „Visualizer“ statt sperrigem „Visualisierer“ in allen Menüs (konsistent mit Glossar #62 und „Alle Visualizer“). |
| 297 | frontend.drawer.Builders | Builders | Builders | Entwickler | Builder | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Im Zcash-Kontext umfasst „Builders“ nicht nur Programmierer (Entwickler), sondern alle Mitgestalter; vermeidet zugleich Überschneidung mit „Developers → Entwickler“. |
| 298 | frontend.drawer.Bounties | Bounties | Bounties | Prämien | Bounties | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Im deutschsprachigen Krypto- und ZecHub-Kontext gebräuchlicher und präziser als „Prämien“ (passt zu „ZEC Bounties“). |
| 299 | frontend.drawer.Explore | Explore | Explore | Entdecken | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 300 | frontend.drawer.Pages | Pages | Pages | Seiten | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 301 | navigation.preferences | Preferences | Preferences | Einstellungen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. <br><br>Prüfnotiz: Standardbegriff in deutschen Benutzeroberflächen. |
| 302 | frontend.accessible.Open menu | Open menu | Open menu | Menü öffnen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Klares Barrierefreiheits-Label. |
| 303 | frontend.accessible.Close menu | Close menu | Close menu | Menü schließen | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Klares Barrierefreiheits-Label (konsistent mit „Schließen“). |
| 304 | frontend.accessible.Toggle theme | Toggle theme | Toggle theme | Design wechseln | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Verständlich im Deutschen statt technischem „Theme umschalten“. |
| 305 | frontend.accessible.Sections | Sections | Sections | Bereiche | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. <br><br>Prüfnotiz: Klares Barrierefreiheits-Label. |
| 306 | frontend.series.Overview | Overview | Overview | Überblick | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/SideMenu/SideMenu.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |

## Historical row continuity

Existing name-only or removed-key rows are retained so older reviewer references are not lost. Full protected names remain English; retaining their historical rows does not add them to the review scope.
