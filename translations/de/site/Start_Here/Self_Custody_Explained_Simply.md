<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Self_Custody_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Self-Custody einfach erklärt

## Kurzfassung

- **Self-Custody** bedeutet, dass du die Schlüssel zu deinem ZEC selbst verwahrst, ohne dass eine Börse oder ein Unternehmen dazwischengeschaltet ist.
- Deine **Seed Phrase**, meist 24 Wörter, *ist* deine Wallet. Dein Telefon ist nur ein Fenster dazu.
- Schreib zwei Dinge auf: die **Seed Phrase** und die **Geburtstags-Blockhöhe** der Wallet. Bewahre beides offline auf.
- Niemand kann deine Seed Phrase zurücksetzen. Wenn du sie und auch das Gerät verlierst, sind die Mittel verloren. Wenn jemand anderes sie bekommt, gehören ihm die Mittel.
- Self-Custody allein macht ZEC nicht privat. Wähle eine Wallet, die **geschützte ZEC unterstützt**.

---

## Für wen ist das gedacht?

- Für alle, die ZEC zum ersten Mal von einer Börse abziehen
- Für neue Wallet-Nutzer, denen gerade 24 Wörter angezeigt wurden mit der Aufforderung, „sie zu sichern“
- Für alle, die zwischen einer Telefon-Wallet, einer Hardware-Wallet und dem Belassen ihrer Mittel auf einer Börse wählen

<br/>

## Wessen Schlüssel?

Anfang 2019 stellten 115.000 Menschen fest, dass ihre Kryptowährungen ihnen gar nicht wirklich gehörten.

Gerald Cotten, der Gründer von QuadrigaCX, war in Indien gestorben. Berichten zufolge war er die einzige Person mit Zugriff auf die Cold Wallets der Börse. Als Kunden versuchten, ihr Geld abzuheben, gab es ein Problem: Niemand sonst kam hinein.

Es waren etwa 250 Millionen kanadische Dollar geschuldet. Schließlich stellte sich heraus, dass die Wallets leer waren und die Mittel schon Monate vor seinem Tod abgezogen worden waren.

Das Beunruhigende daran war nicht nur, dass eine Börse zusammengebrochen war. Tausende Menschen hatten jemand anderem die Schlüssel zu ihrem Geld anvertraut.

Zcash hat zehn Jahre daran gearbeitet, sicherzustellen, dass niemand dein Geld sehen kann. Das alles spielt keine Rolle, wenn jemand anderes darüber verfügt.

<br/>

## Was Self-Custody bedeutet

Wenn dein ZEC auf einer Börse liegt, verwahrt die Börse die Schlüssel. Du hast einen Kontostand und ein Versprechen. Wenn die Börse Auszahlungen einfriert, gehackt wird oder den Betrieb einstellt, hängt dein Zugriff von ihr ab.

Bei Self-Custody liegen die Schlüssel in einer Wallet, die du selbst kontrollierst. Niemand kann deine Mittel einfrieren oder eine Zahlung blockieren.

Das ist auch für den Datenschutz wichtig. Börsenkontostände sind in der Regel transparent und mit deiner Identität verknüpft. Geschützte Privatsphäre beginnt daher erst, wenn dein ZEC in einer geschützten Wallet liegt, die du selbst kontrollierst. Siehe [Geschützte Zcash einfach erklärt](/start-here/shielded-zcash-explained-simply).

Der Nachteil ist die Verantwortung. Wenn kein Unternehmen dazwischengeschaltet ist, gibt es auch keine Schaltfläche „Passwort vergessen“.

<br/>

## Wähle deinen Kompromiss

Jede Art, ZEC aufzubewahren, kann scheitern. Informiere dich vor deiner Entscheidung, woran es jeweils scheitern kann.

| Option | Vorteile | Nachteile |
|---|---|---|
| **Exchange** (custodial) | Einfaches Kaufen und Verkaufen. Passwort zurücksetzen und Support erhalten | Keine Self-Custody. Die Börse kann Mittel einfrieren, verlieren oder missbrauchen. In der Regel transparent und mit deiner Identität verknüpft |
| **Hot wallet** (phone or computer app) | Kostenlos und schnell eingerichtet. Gut für geschützte Zahlungen im Alltag | Nur so sicher wie das Gerät. Malware, Diebstahl oder ein verlorenes Telefon ohne Sicherung können dich alles kosten |
| **Hardware wallet** (cold) | Die Schlüssel kommen nie mit einem internetverbundenen Gerät in Kontakt. Gut für größere Ersparnisse | Kostet Geld. Erfordert zusätzliche Einrichtungsschritte. Viele Modelle unterstützen nur transparente ZEC |

Bei Self-Custody sind die häufigsten Probleme eine verlorene Seed Phrase, eine gestohlene Seed Phrase und eine Phishing-Seite, die dich auffordert, deine Wörter zu „bestätigen“. Im Folgenden geht es darum, diese drei Situationen zu vermeiden.

<br/>

## Deine Seed Phrase ist deine Wallet

Wenn du eine Wallet erstellst, wird dir eine **Seed Phrase** angezeigt, auch Wiederherstellungsphrase genannt. Bei den meisten Zcash-Wallets sind es 24 Wörter, manche verwenden 12. Jeder Schlüssel und jede Adresse in deiner Wallet wird aus diesen Wörtern abgeleitet.

Deshalb ist dein Telefon nicht wirklich die Wallet. Wenn das Telefon kaputtgeht, installierst du eine Wallet auf einem neuen Gerät, gibst dieselben Wörter ein und deine Mittel sind wieder verfügbar. Gibt jemand anderes deine Wörter ein, bekommt diese Person stattdessen deine Mittel.

Wie aus den Wörtern Schlüssel werden, erfährst du unter [Mnemonic Seed Phrases](/zero-to-zero-knowledge/mnemonic-seed-phrases).

<br/>

## Was du notieren solltest

| Notieren | Warum |
|---|---|
| **Seed Phrase**, in der richtigen Reihenfolge und exakt geschrieben | Stellt deine Mittel in jeder kompatiblen Wallet wieder her |
| **Geburtstags-Blockhöhe**, die Blockhöhe, zu der die Wallet erstellt wurde | Zeigt einer wiederhergestellten Wallet, ab wo sie mit dem Scannen beginnen soll. Ohne diese Angabe kann die Wiederherstellung deutlich länger dauern |
| **Welche Wallet-App du verwendet hast** | Hilft, wenn du die Wiederherstellung in derselben App durchführen musst oder die Wallet einen speziellen Wiederherstellungsweg benötigt |

Zcash-Wallets müssen die Blockchain scannen, um deine geschützten Zahlungen zu finden. Deshalb ist die Geburtstags-Blockhöhe wichtig. Viele Wallets zeigen sie neben der Seed Phrase an. Wenn du sie nicht hast, ist eine frühere Schätzung langsamer, aber sicherer, als zu spät anzusetzen.

<br/>

## So erstellst du eine Sicherung

**Tu Folgendes:**

- Schreib die Wörter von Hand auf Papier oder präge sie in Metall.
- Bewahre Kopien an **zwei getrennten sicheren Orten** auf, damit ein Feuer, eine Überschwemmung oder ein Umzug nicht beide vernichten kann.
- Überprüfe jedes Wort, wenn die Wallet dich zur Bestätigung auffordert.
- Wenn du deine Sicherung testen möchtest, stelle sie auf einem Gerät wieder her, dem du bereits vertraust, und nur dann, wenn sich auf der Wallet ein kleiner Betrag befindet.

**Tu Folgendes nicht:**

- Mach kein Foto und keinen Screenshot davon.
- Speichere sie nicht in Cloud-Notizen, E-Mails, Chat-Apps oder einem Dokument auf deinem Computer.
- Gib sie auf keiner Website, in keinem Formular und in keinem „Wallet-Prüfer“ ein.
- Teile sie mit niemandem. Echte Support-Mitarbeiter, Moderatoren und Entwickler werden dich **niemals** danach fragen. Jede Nachfrage nach deiner Seed Phrase ist Betrug.
- Lass die Geburtstags-Blockhöhe nicht aus. Die Wiederherstellung funktioniert trotzdem, kann aber deutlich länger dauern.

<br/>

## Welche geschützten Wallets funktionieren mit Hardware-Wallets?

Nicht jede Wallet kann geschützte ZEC verwahren, und bei Hardware-Wallets ist das besonders wichtig. Stand Dezember 2026 unterstützt die ZecHub [Wallet-Liste](/using-zcash/wallets) Trezor und SafePal sowie Multi-Coin-Apps wie Trust Wallet, Exodus und Coinomi nur für transparente ZEC. Keystone unterstützt geschützte ZEC in Verbindung mit einer geschützten Wallet wie Zodl, und Ledger unterstützt sie über Ledger Wallet Desktop. Die Unterstützung kann sich ändern. Prüfe daher vor der Wahl die Zeile **Pools** in der Wallet-Liste und achte auf **Ironwood**.

Informationen zur Einrichtung mit einer Hardware-Wallet findest du unter [Keystone mit Zodl](/guides/keystone-zashi), [Ledger für geschützte ZEC](/guides/ledger-shielded-zec) und [Geschütztes Cold Signing](/zcash-tech/shielded-cold-signing).

<br/>

## Was eine Sicherung nicht abdeckt

- **Ein Viewing Key ist keine Sicherung.** Er kann deinen Kontostand und Verlauf anzeigen, aber nichts ausgeben. Siehe [Viewing Keys](/zcash-tech/viewing-keys).
- **Ältere Wallets benötigen womöglich einen speziellen Wiederherstellungsweg.** Dazu gehören `wallet.dat`-Dateien und alte Sprout- oder Sapling-Einrichtungen. Siehe [Mittel wiederherstellen](/using-zcash/recovering-funds).

<br/>

## Wenn etwas schiefgeht

- **Telefon verloren oder kaputt:** Installiere eine Wallet auf einem neuen Gerät, stelle sie mithilfe deiner Seed Phrase wieder her und gib die Geburtstags-Blockhöhe ein. Wenn jemand Zugriff auf das alte Telefon haben könnte, verschiebe deine Mittel auf eine ganz neue Wallet mit einer neuen Seed Phrase.
- **Seed Phrase wurde möglicherweise gesehen oder kopiert:** Behandle sie als gestohlen. Erstelle sofort eine neue Wallet mit einer neuen Seed Phrase und verschiebe alles dorthin.
- **Seed Phrase verloren, Telefon noch vorhanden:** Öffne die Wallet und schreib die Seed Phrase jetzt noch einmal auf, solange du es kannst. Wenn die App sie nicht anzeigt, erstelle eine neue Wallet, sichere sie ordnungsgemäß und verschiebe deine Mittel dorthin.
- **Beides verloren:** Niemand kann die Mittel wiederherstellen.

<br/>

## In die Praxis umsetzen

1. Wähle eine selbstverwahrte Wallet aus der [Wallet-Liste](/using-zcash/wallets), die Ironwood unterstützt.
2. Schreib die Seed Phrase und die Geburtstags-Blockhöhe von Hand auf und bewahre zwei Kopien an getrennten Orten auf.
3. Sende zuerst einen kleinen Betrag und verschiebe dann den Rest deiner ZEC von der Börse an deine geschützte Adresse.

<br/>

## Ressourcen

- [NPR: Kryptorätsel: Quadrigas Wallets sind leer – das Schicksal von 137 Millionen Dollar ist ungewiss (März 2019)](https://www.npr.org/2019/03/06/700651500/crypto-mystery-quadrigas-wallets-are-empty-putting-fate-of-137-million-in-doubt)
- [CBC News: Tod des Gründers von QuadrigaCX und die verschwundenen Mittel (Februar 2019)](https://www.cbc.ca/1.5002955)
- [Wikipedia: QuadrigaCX](https://en.wikipedia.org/wiki/QuadrigaCX)

<br/>

## Verwandte Seiten

- [Geschützte Zcash einfach erklärt](/start-here/shielded-zcash-explained-simply)
- [Wallets](/using-zcash/wallets)
- [Mnemonic Seed Phrases](/zero-to-zero-knowledge/mnemonic-seed-phrases)
- [Mittel wiederherstellen](/using-zcash/recovering-funds)
- [Viewing Keys](/zcash-tech/viewing-keys)
- [Geschütztes Cold Signing](/zcash-tech/shielded-cold-signing)
