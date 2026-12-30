<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>


# Webbrowser

## Kurzfassung

* Brave, Mullvad Browser und Tor Browser sind die datenschutzorientierten Browser, die auf dieser Seite vorgestellt werden.
* Achte bei der Wahl eines Browsers auf Schutz vor Fingerprinting, HTTPS, Schutz vor Tracking-Cookies und Link-Tracking.
* Chrome, Firefox, Edge und Brave schützen HTTPS-Verbindungen standardmäßig mit einem hybriden Post-Quanten-Schlüsselaustausch (ML-KEM).
* Brave Wallet unterstützt seit Version 1.77 (April 2025) abgeschirmte ZEC-Transaktionen auf dem Desktop.

## Erklärung

### Datenschutzorientierte Browser

1. **Brave:** Einer der bekanntesten und sichersten Browser auf dem heutigen Markt. Er blockiert datenschutzverletzende Werbung und Tracker. Außerdem verhindert er die Datenspeicherung durch Dritte. 

2. **Mullvad:** Ein datenschutzorientierter Webbrowser, der in Zusammenarbeit zwischen Mullvad VPN und dem Tor Project entwickelt wurde. Er wurde mit dem Ziel entwickelt, Tracking und Fingerprinting zu minimieren.

3. **Tor:** Dieser Browser blockiert Plugins wie Flash, RealPlayer, QuickTime und andere, da sie manipuliert werden können, um deine IP-Adresse preiszugeben. Wir empfehlen nicht, zusätzliche Erweiterungen oder Plugins im Tor Browser zu installieren.


### Welche Sicherheitsaspekte sind bei der Auswahl eines Webbrowsers zu beachten?

Bei der Auswahl eines Webbrowsers solltest du einige Punkte beachten: Sicherheitslücken und Exploits werden regelmäßig entdeckt. Manche Browser lassen sich auf gewisse Weise zurückverfolgen, doch es gibt Browser, mit denen Nutzer anonym surfen können – zum Beispiel der [Tor-Browser](https://download.torproject.org/).

**Fingerprinting:** Wenn du Informationen wie die auf deinem Gerät installierte Software, die Hardwarekonfiguration und Ähnliches privat halten möchtest, solltest du nach einem Webbrowser mit einer Funktion zum Schutz vor Fingerprinting suchen.

**HTTPS-Test:** Ein weiterer Sicherheitsaspekt bei der Auswahl eines Webbrowsers ist das HTTPS-Testprotokoll. Es hilft, Website-Verbindungen zu verschlüsseln und Cookies, URLs sowie andere Arten sensibler Metadaten zu verbergen. Bei HTTPS ist die Verbindung verschlüsselt, und Dritte im Netzwerk können die zwischen dem Server und deinem Browser übertragenen Inhalte nicht lesen.

**Schutz vor Tracking-Cookies:** Ein großer Teil der Webseiten im World Wide Web enthält versteckte Tracker von Drittanbietern. Diese Tracker lesen und schreiben Cookies in deinem Browser. Die Cookies können eine Gefahr darstellen, weil sie dazu verwendet werden können, dein Surfverhalten auf verschiedenen Websites nachzuverfolgen. Um dies zu verhindern, wähle einen Webbrowser, der unbekannte Tracking-Cookies blockiert.

**Navigationstest:** Wenn du von einer Webseite zur nächsten navigierst, stößt du auf viele Links. Manche davon sind interne Links, andere führen zu einer weiteren Website. Beim Anklicken bestimmter Links können Browser-APIs der ersten Website erlauben, mit der zweiten zu kommunizieren. Um das zu verhindern, wähle einen Webbrowser, der Websites daran hindert, beim Anklicken eines Links Tracking-Daten auszutauschen. Wenn du einen Browser auswählst, der deinen Anforderungen entspricht, achte darauf, dass er zuverlässige Datenschutzfunktionen und wichtige Funktionen wie integrierte Werbeblocker bietet. Außerdem unterstützen viele dieser Webbrowser Erweiterungen und Add-ons, die manchmal Sicherheitsrisiken bergen können. Installiere sie daher immer aus einem sicheren Ökosystem oder von vertrauenswürdigen Quellen.

### Post-Quanten-Verschlüsselung in Browsern

Jede HTTPS-Verbindung beginnt mit einem Schlüsselaustausch. Ein ausreichend leistungsfähiger Quantencomputer könnte den klassischen Schlüsselaustausch knacken. Heute aufgezeichneter Datenverkehr könnte dann später entschlüsselt werden.

Große Browser verwenden inzwischen für diesen Schritt einen Post-Quanten-Algorithmus namens ML-KEM. Sie kombinieren ihn mit dem klassischen X25519-Austausch, sodass ein Angreifer beide Verfahren knacken müsste. Chrome aktivierte den hybriden ML-KEM-Austausch standardmäßig in Version 131 in 2024. Firefox, Edge und Brave verwenden ihn in aktuellen Versionen ebenfalls standardmäßig.

Unter [Cloudflare Radar](https://radar.cloudflare.com/post-quantum) kannst du deinen eigenen Browser überprüfen. Die Seite zeigt, welchen Schlüsselaustausch deine Verbindung verwendet hat.

Dieser Schutz gilt für die Verbindung zwischen deinem Browser und der Website. Website-Zertifikate verwenden heute klassische Signaturen. Post-Quanten-Zertifikate werden derzeit getestet; Chrome und Cloudflare arbeiten an Merkle Tree Certificates.
 
### Brave Browser Zcash Wallet-Integration

> **Update:** Brave Wallet hat in Version 1.77, veröffentlicht am 2. April 2025, abgeschirmte ZEC-Transaktionen auf dem Desktop eingeführt (Ankündigung von [Brave](https://brave.com/blog/shielded-zcash/)). Die aktuelle Funktionsübersicht findest du unter [Wallets](/using-zcash/wallets).

Der Brave Browser ebnet den Weg für das Web3-Ökosystem. Wie? Mehr als 2 Millionen nicht zensierbare Domains können jetzt zur Anzeige dezentraler Websites genutzt werden. Dank der robusten Sicherheitsfunktionen des Brave Browsers können Menschen das Internet erkunden, ohne getrackt zu werden. Brave und Zcash bündeln ihre Kräfte, um neue Datenschutztools in das Web3-Ökosystem zu bringen. Für noch mehr Vorteile würde sich Brave nahtlos über die integrierte Krypto-Wallet von Brave in das Zcash-Protokoll integrieren und so Krypto-Transaktionen revolutionieren. Diese Integration würde es Nutzern ermöglichen, ZEC ganz einfach sicher aufzubewahren, zu senden und zu empfangen – ebenso wie andere Kryptowährungen. Die Zusammenarbeit zwischen dem Brave-Webbrowser und Zcash würde alles grundlegend verändern, da Nutzer mehr Kontrolle über ihre Web3-Aktivitäten hätten.

Eine weitere interessante Besonderheit der Integration von Brave Browser und Zcash ist die Funktion für private und dezentrale Nachrichten. Brave, ECC und das Team der Filecoin Foundation ebnen den Weg für eine datenschutzorientierte Funktion im Brave Browser. Ziel dieser Zusammenarbeit ist es, private Nachrichten und Medienübertragungen über das Zcash-Protokoll zu ermöglichen. Dabei spielt das InterPlanetary File System (IPFS) eine wichtige Rolle, denn es bietet sichere Speicherfunktionen für verschlüsselte Inhalte.

## Visuelles Beispiel / Analogie

Im Internet zu surfen ist wie ein Spaziergang durch ein Einkaufszentrum. Tracker sind Angestellte in den Geschäften, die dir von Laden zu Laden folgen und alles notieren, was du dir ansiehst. Ein datenschutzorientierter Browser ist wie eine Kapuze, mit der du dich in einer Menschenmenge bewegst. Das Personal sieht, dass jemand hereingekommen ist, kann aber nicht erkennen, dass du es warst.

HTTPS ist wie eine versiegelte Röhre zwischen dir und jedem Geschäft. Post-Quanten-HTTPS fügt ein zweites Siegel neuer Art hinzu, sodass ein zukünftiger Quantencomputer beide knacken müsste.

## Häufige Fehler

- **Privaten oder Inkognito-Modus mit Anonymität gleichzusetzen.** Der private Modus löscht den lokalen Verlauf. Deine IP-Adresse bleibt für Websites und dein Netzwerk sichtbar. Der Tor Browser verbirgt sie.
- **Erweiterungen zum Tor Browser hinzuzufügen.** Zusätzliche Add-ons und Plugins können deine IP-Adresse preisgeben und deinen Browser leichter fingerprintbar machen.
- **Erweiterungen aus unbekannten Quellen zu installieren.** Nutze offizielle Stores und vertrauenswürdige Entwickler.
- **Zu glauben, HTTPS verberge alles.** HTTPS verschlüsselt den Inhalt einer Seite. Cookies und Fingerprinting funktionieren auch über HTTPS.
- **Zu erwarten, dass Post-Quanten-HTTPS deine ZEC schützt.** Es schützt die Browser-Verbindung. Zcash-Transaktionen beruhen auf der Kryptografie von Zcash selbst. Siehe [Ist Zcash Post-Quanten?](/zcash-tech/is-zcash-post-quantum).
- **Den Abschnitt Brave und Zcash als Zukunftsplan zu verstehen.** Abgeschirmte ZEC in Brave Wallet wurden in 2025 veröffentlicht. Die aktuellen Funktionen findest du unter [Wallets](/using-zcash/wallets).

## Verwandte Seiten

- [Tor und I2P](/privacy-tools/tor-and-i2p): Verbergen deine IP-Adresse und Netzwerkmetadaten.
- [VPN und dVPN](/privacy-tools/vpn-and-dvpn): Verschlüsseln den Datenverkehr zwischen deinem Gerät und dem Netzwerk.
- [Sichere Messenger](/privacy-tools/secure-messengers): Ende-zu-Ende-verschlüsselte Chats und Zcash-Memos.
- [Wallets](/using-zcash/wallets): Brave Wallet und andere Wallets, die ZEC unterstützen.
- [Ist Zcash Post-Quanten?](/zcash-tech/is-zcash-post-quantum): Was Zcash heute vor Quantenangriffen schützt.
