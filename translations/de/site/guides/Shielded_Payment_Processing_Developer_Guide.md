<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zuverlässige Verarbeitung abgeschirmter Zcash payment-Zahlungen: ein Implementierungsleitfaden für Entwickler

## Kurzfassung

- Gib jeder Rechnung eine eigene Adresse, die nur Orchard unterstützt, und ordne Zahlungen anhand dieser Adresse zu. Verwende dafür keine Memos.
- Speichere Beträge als ganzzahlige Zatoshis. Berechne den Status einer Rechnung bei jeder Synchronisierung aus ihren Zahlungen, statt ihn manuell festzulegen.
- Frage `z_listtransactions` von Zallet ab, nicht `z_listunspent`, und reagiere nur auf dessen Angaben, solange die Wallet meldet, dass sie synchronisiert ist.
- Warte bei gewöhnlichen Bestellungen etwa 30 Bestätigungen (12,5 Minuten) ab – genauso lange, wie Wallets gewartet haben, bevor die Blöcke schneller wurden. Prüfe die Block-Hashes neuer Zahlungen anhand deines eigenen Knotens, damit eine Reorganisation keine Zahlung als verbucht stehen lässt, die nicht mehr auf der Chain ist.
- Rechne mit Teilzahlungen, doppelten und verspäteten Zahlungen sowie ausbleibenden Zahlungen. Eine abgeschirmte Zahlung enthält keine Absenderadresse; für eine Rückerstattung brauchst du daher eine Adresse vom Kunden.
- Zallet kann noch keinen Orchard-Viewing-Key importieren. [Empfangskonto einrichten](#set-up-a-receiving-account) erklärt, was du stattdessen tun kannst.

Dieser Leitfaden behandelt den Teil eines Shops oder einer App, der aus „Ein Kunde hat ZEC gesendet“ ein „Diese Bestellung ist bezahlt“ macht: Rechnungen, Zahlungserkennung, Bestätigungen, Reorganisationen und die kniffligen Fälle, die im Umgang mit echten Kunden auftreten. Er richtet sich an Entwickler, die einen eigenen [Zebra](/zcash-tech/zebra-full-node)-Knoten und eine [Zallet](/zcash-tech/zallet)-Wallet betreiben. Wenn du das nicht selbst betreiben möchtest, übernehmen das das Zcash-Plugin von [BTCPay Server](/guides/btcpayserver-zcash-plugin) oder einer der [Zahlungsdienstleister](/using-zcash/payment-processors) für dich.

Zu jeder der folgenden Regeln gibt es funktionsfähigen Code aus einer kleinen Node.js-Zahlungsengine. Sie hat keine Abhängigkeiten und enthält eine Testsuite, die jedes Szenario auf dieser Seite durchspielt: [Begleitcode und Tests](https://github.com/pearl-max468/zec-shielded-payments-example).

[Abgeschirmte Zahlungen erkennen](/zcash-tech/detecting-shielded-payments) erklärt, wie eine Wallet Zahlungen auf einer Chain findet, auf der sich nichts nach Adressen indexieren lässt, und welchen Aufwand das verursacht. Diese Seite setzt dort an, wo die andere aufhört.

## Was du entwickelst

```text
customer wallet ──pays──▶ Zcash network
                               │
                        zebrad (node)   ◀── tip and block hashes, for reorg checks
                               │
                        zallet (wallet) ◀── invoice addresses, received payments
                               │  JSON-RPC over localhost
                        payment service ──  database: invoices, payments, events
                               │  signed webhooks
                           your shop
```

Drei Regeln bilden die Grundlage des Konzepts:

1. **Eine Adresse pro Rechnung.** Eine Zahlung an die Adresse einer Rechnung gehört zu dieser Rechnung. Kein Auswerten von Memos, keine Zuordnung anhand von Beträgen.
2. **Der Status wird berechnet, nie zugewiesen.** Bei jeder Synchronisierung wird jede offene Rechnung aus den ihr zugeordneten Zahlungen neu berechnet. Ob du dieselbe Synchronisierung zweimal ausführst oder sie nach einem Absturz wiederholst: Du erhältst dasselbe Ergebnis.
3. **Dein Knoten entscheidet, was auf der Chain ist.** Die Wallet teilt dir mit, welche Zahlungen sie gefunden hat. Dein eigener Zebra-Knoten teilt dir mit, ob die Blöcke, in denen sie liegen, noch Teil der Chain sind.

## Bevor du beginnst

- **Versionen.** Alle Angaben hier wurden mit Zallet v0.1.0-beta.5 (17. Dezember 2026) und Zebra v8.0.1 überprüft. Zallet beta.5 benötigt `zebrad` 8.0.0 oder neuer, nicht die Release Candidates von 8.0.0, die NU8 auf Mainnet nicht aktivieren. Baue `zebrad` mit dem Feature `indexer`, setze `indexer_listen_addr` und betreibe es auf demselben Rechner wie Zallet, wie im [Zallet-Handbuch](https://zcash.github.io/zallet/) beschrieben. Das Zallet-Chain-Backend läuft nur auf Linux.
- **Zallet ist eine Beta-Version.** RPC-Namen und -Felder ändern sich zwischen Releases. Bevor du dich auf einen Feldnamen auf dieser Seite verlässt, führe `zallet rpc help` mit deiner eigenen Binärdatei aus, wie in der [Zallet-Kurzübersicht](/using-zcash/zallet-quick-reference-guide) empfohlen.
- **Halte Zebra aktuell.** Zebra-Releases stoppen sich bei einer festgelegten Blockhöhe selbst, damit niemand veraltete Konsensregeln verwendet. Laut den Release Notes zu v8.0.1 gibt 8.0.x nach Block 3.752.931 eine Warnung aus und stoppt nach Block 3.777.123, etwa am 12. Januar 2027. Ein Zahlungsserver mit einem gestoppten Knoten sieht keine Zahlungen mehr; richte deshalb eine Warnung für die Blockhöhe des Knotens ein.
- **Halte alle Ports privat.** Die JSON-RPC-Schnittstellen von Zallet und Zebra verwenden unverschlüsseltes HTTP mit Basic Auth. Der Indexer-Port von Zebra (`indexer_listen_addr`), über den Zallet den Chain-Zustand abruft, hat überhaupt keine Authentifizierung. Binde sie alle an `127.0.0.1`. Zallet lehnt einen `bind`-Wert außerhalb der Loopback-Adresse ab, sofern du nicht `allow_insecure_remote_bind` setzt. Erstelle Zallet-Zugangsdaten mit `zallet add-rpc-user <name>`.
- **Aktiviere die JSON-RPC-Schnittstelle von Zebra.** Sie ist deaktiviert, bis du `listen_addr` setzt; für Mainnet wird der Wert `127.0.0.1:8232` empfohlen. Standardmäßig schreibt Zebra zur Authentifizierung eine Cookie-Datei; alternativ kannst du `rpc_user` und `rpc_password` setzen. Zallet nutzt die Schnittstelle für den Mempool und zum Senden von Transaktionen, dein Dienst für Block-Hashes.

## Empfangskonto einrichten

Der Zahlungsserver muss eingehende Zahlungen sehen und Adressen ausgeben können. Er sollte keine Mittel ausgeben können. Wie du das erreichst, hängt von einer derzeitigen Lücke in Zallet ab.

**Zallet kann noch keinen Orchard-Viewing-Key importieren.** In v0.1.0-beta.5 akzeptiert `z_importviewingkey` nur erweiterte Sapling Full Viewing Keys (`zxviews…`). Ein Unified Full Viewing Key oder Incoming Viewing Key scheitert mit „Invalid viewing key“. Ein Konto mit ausschließlich Sapling-Lesezugriff kann Zahlungen an Orchard oder Ironwood nicht sehen. Seit NU8 kann kein neuer Wert mehr in den Sapling-Pool gelangen; daher könnten nur Kunden, die noch Sapling-Guthaben besitzen, an eine Sapling-Adresse zahlen. Ein Konto, das nur Sapling unterstützt, würde fast jede Zahlung übersehen. Auf der [Zallet-Seite](/zcash-tech/zallet) steht, dass sich Unified Viewing Keys importieren lassen, doch der Quellcode von beta.5 unterstützt das nicht.

Damit bleiben zwei funktionierende Möglichkeiten.

### Option 1: ein gesperrtes Zallet mit eigenem Empfangskonto

Zallet verschlüsselt Mnemonics und Spending Keys immer mit einer [`age`](https://age-encryption.org)-Identität; diese Identität kann mit einer Passphrase geschützt werden. Ein Zallet, dessen Identität nie entsperrt wird, startet trotzdem, scannt Blöcke und den Mempool und beantwortet alle in diesem Leitfaden verwendeten Aufrufe: `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers` und `getwalletstatus`. Zum Scannen werden nur die Viewing Keys benötigt, die Zallet unverschlüsselt in `wallet.db` speichert. Jeder Aufruf, der Mittel ausgeben würde, etwa `z_sendmany` oder `z_sendfromaccount`, scheitert mit Fehler -13, „Wallet is locked“.

Schließe die Einrichtung ab, bevor der Server Anfragen entgegennimmt:

1. Erstelle bei gestopptem Zallet eine passphrasegeschützte Identität und ein Mnemonic. Wähle eine lange Passphrase und speichere sie nicht auf dem Server.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. Sichere das Mnemonic. Zallet zeigt es nie an; exportiere es daher, entschlüssele den Export mit dem `age`-Tool, schreibe die Wörter offline auf und bewahre keine entschlüsselte Kopie auf. Bestätige anschließend das Backup, während Zallet weiterhin gestoppt ist. Bis dahin verweigern sowohl `z_getnewaccount` als auch `z_getaddressforaccount` den Dienst mit Fehler -18.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Starte Zallet und warte, bis es synchronisiert ist. Entsperre es für eine Minute, erstelle ein Empfangskonto ausschließlich für Kundenzahlungen und sperre es wieder. Mit `@-` fordert `zallet rpc` die Passphrase an, ohne sie bei der Eingabe anzuzeigen. So landet sie nicht in deinem Shell-Verlauf.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

Entsperre diese Wallet danach nie wieder auf dem Zahlungsserver. Nach einem Neustart ist sie wieder gesperrt, weil Zallet beim Start nie nach der Passphrase fragt.

Um die Mittel zu übertragen, signiere an einem anderen Ort:

- Stelle das Mnemonic in einer Wallet auf einem anderen Rechner wieder her und übertrage das gesamte Guthaben in Cold Storage, oder
- Erstelle die Transaktion auf dem Server mit `pczt_create` und `pczt_prove`; dafür sind keine Schlüssel nötig. Signiere sie mit `pczt_sign` in einer Wallet, die den Seed enthält. Führe `pczt_extract` wieder auf dem Server aus, damit dessen Wallet die Ausgabe erfasst, und sende die Transaktion über `sendrawtransaction` von Zebra.

Übertrage die Mittel regelmäßig, damit nur wenig Guthaben im Empfangskonto liegt. Dabei gehen keine Informationen verloren, auf die du angewiesen bist: `z_listtransactions` listet auch ausgegebene Zahlungen weiterhin auf.

Sei dir bewusst, was ein gestohlener Server bei dieser Einrichtung preisgibt:

- Jede Zahlung, die das Konto erhalten hat oder künftig erhalten wird, weil Viewing Keys und Transaktionsverlauf unverschlüsselt in `wallet.db` liegen.
- Das verschlüsselte Mnemonic. Die Mittel bleiben nur sicher, solange die Passphrase geheim bleibt.

### Option 2: ein Scanner, der einen Unified Viewing Key akzeptiert

Wenn keinerlei Material zum Ausgeben von Mitteln auf den Server gelangen darf, auch nicht verschlüsselt, verwende einen Scanner, der einen Unified Viewing Key akzeptiert. Das [BTCPay Server-Zcash-Plugin](/guides/btcpayserver-zcash-plugin) nutzt dafür ein Zkool-Backend und einen UFVK. Die Engine in diesem Leitfaden benötigt nur drei Wallet-Aufrufe: `addressForIndex`, `status` und `listReceived`. Du kannst also den Zallet-Adapter durch einen anderen Scanner ersetzen und alles Übrige beibehalten. Sobald Zallet Unified Viewing Keys importieren kann, ist ein aus einem Incoming Viewing Key erstelltes Konto die einfachste Lösung.

Was auch immer für dich scannt, muss Ironwood verstehen. Ironwood-Notes verwenden ein anderes führendes Klartext-Byte als Orchard-Notes ([ZIP 2005](https://zips.z.cash/zip-2005)); der Scanner muss also Ironwood kennen, um sie lesen zu können. Prüfe das, bevor du dich auf einen Scanner verlässt. [Viewing Keys](/zcash-tech/viewing-keys) weist darauf hin, dass Zkool die Unterstützung für Ironwood in Version 6.24.0 hinzugefügt hat. Der Schlüssel selbst ist kein Problem: Ein vor NU6.3 erstellter Viewing Key findet auch Ironwood-Zahlungen ([ZIP 326](https://zips.z.cash/zip-0326)).

## Eine Rechnung erstellen

### Den Betrag in Zatoshis festschreiben

Rechne den Preis einmalig bei der Erstellung der Rechnung in ZEC um und speichere ihn als ganzzahlige Anzahl von Zatoshis (1 ZEC = 100.000.000 Zatoshis). Addiere oder vergleiche ZEC niemals als Gleitkommazahlen: in JavaScript `0.1 + 0.2 !== 0.3`.

Gib der Rechnung eine kurze Gültigkeitsdauer, standardmäßig 15 Minuten, damit der angegebene Wechselkurs nicht zu stark abweicht. Eine Wallet, die eine ZIP-321-Zahlungsanforderung erfüllt, schlägt die Netzwerkgebühr auf den Betrag auf, sodass der volle Betrag ankommt. Eine Börse, die ihre Auszahlungsgebühr vom Betrag abzieht, zahlt zu wenig; die Rechnung wird dann als `underpaid` angezeigt.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### Eine neue Adresse ausgeben

Ein Konto kann praktisch unbegrenzt viele diversifizierte Adressen erzeugen. Ohne den Viewing Key kann niemand erkennen, dass sie zur selben Wallet gehören, und das Scannen nach allen kostet genauso viel wie das Scannen nach einer einzigen. Verwende den Slot der Rechnungsnummer, einen Diversifier-Index, um für jede Rechnung eine neue Adresse abzuleiten:

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

Fordere `["orchard"]` an und sonst nichts:

- **Ironwood-Zahlungen gehen bei Orchard-Empfängern ein.** Es gibt keinen eigenen Ironwood-Empfängertyp. Ein Empfänger gehört zum Orchard-Protokoll, nicht zu einem Pool, und seit NU6.3 muss eine sendende Wallet an den Ironwood-Pool zahlen ([ZIP 326](https://zips.z.cash/zip-0326)).
- **Sapling nimmt keine neuen Mittel mehr auf.** Seit der Aktivierung von [NU8](/zcash-tech/nu8) im Dezember 2026 akzeptiert der Sapling-Pool keinen neuen Wert mehr, und Wallets sollten keine Unified Addresses mit einem Sapling-Empfänger erstellen ([ZIP 219](https://zips.z.cash/zip-0219)).
- **Ein transparenter Empfänger würde die Zahlung öffentlich machen.** Wenn du `receiver_types` leer lässt, wird ebenfalls einer hinzugefügt. Dadurch unterliegt Zallet einem transparenten Gap-Limit und verweigert irgendwann neue Adressen.

Wenn du denselben Index zweimal mit denselben Empfängertypen anforderst, erhältst du dieselbe Adresse. Der Aufruf kann daher gefahrlos wiederholt werden. Speichere den Index zusammen mit der Rechnung und vergib denselben Index niemals an zwei Rechnungen.

Ordne Zahlungen nicht anhand der exakten Zeichenfolge zu, die du angezeigt hast. `z_listtransactions` meldet die Adresse, die die Wallet für jede Note gespeichert hat, und nichts garantiert, dass es dieselbe Zeichenfolge ist. Ordne sie stattdessen anhand des `orchard`-Werts zu, den `z_listunifiedreceivers` für die Adresse zurückgibt: einer Unified Address, die nur diesen einen Empfänger enthält:

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

Wenn jemand doppelt auf die Schaltfläche „Bezahlen“ klickt, dürfen nicht zwei Rechnungen entstehen. Sorge dafür, dass die Bestell-ID in der Datenbank eindeutig ist, und gib die bestehende Rechnung zurück, wenn bereits eine vorhanden ist.

### Ein Ablaufdatum nach Zeit und Blöcken festlegen

Speichere zwei Ablaufwerte:

- `expires_at`: die Uhrzeit, für deine Checkout-Seite.
- `expiry_height`: die aktuelle Blockhöhe plus die Gültigkeitsdauer geteilt durch 25 Sekunden. So erhältst du eine auf der Chain basierende Frist für den Fall, dass dein Backend nicht erreichbar war, als der Kunde bezahlt hat.

Eine Zahlung wird auf die Rechnung angerechnet, wenn du sie vor `expires_at` gesehen hast oder wenn sie bei oder vor `expiry_height` in einen Block aufgenommen wurde. Der Abschnitt [Grenzfälle](#edge-cases) zeigt, warum beides nötig ist.

### Eine Zahlungsanforderung anzeigen

Füge Adresse und Betrag in eine [ZIP-321-URI](https://zips.z.cash/zip-0321) ein und zeige sie als QR-Code und Link an. So trägt die Wallet des Kunden alles ein und der Kunde muss nur noch bestätigen. [Zahlungsanforderungs-URIs](/using-zcash/payment-request-uris) erläutert das Format für Nutzer.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

Schreibe den Betrag als einfache Dezimalzahl in ZEC mit höchstens 8 Nachkommastellen. Wenn du ein Memo hinzufügst, muss es base64url-kodiert sein, ohne Padding, und darf höchstens 512 Byte umfassen. Ein Memo bei einer transparenten Adresse macht die gesamte URI ungültig. Der Begleitcode erstellt URIs auf diese Weise und prüft sie anhand der Beispiele in ZIP 321 selbst.

Du brauchst kein Memo. Die Adresse identifiziert die Rechnung bereits, und die Wallet des Kunden bestimmt den Inhalt des Memos; du kannst ihm also nicht vertrauen. Wenn du eines für die Unterlagen des Kunden verwenden möchtest, beschränke es auf eine Bestellreferenz und schreibe niemals personenbezogene Daten hinein.

## Zahlungen erkennen

### In kurzen Abständen abfragen

Zallet hat eine Einstellung `external.notify`, das Gegenstück zu `walletnotify`, aber sie ist noch nicht implementiert: Zallet protokolliert eine Warnung, dass die Option nicht verwendet wird. Es gibt auch keine API für Abonnements, also frag regelmäßig ab. Zallet selbst prüft den Mempool des Knotens jede Sekunde; eine Abfrage alle 5 bis 10 Sekunden reicht daher völlig aus. Achte darauf, dass sich zwei Abfragen innerhalb eines Prozesses nie überschneiden.

### `z_listtransactions` statt `z_listunspent` auslesen

`z_listunspent` wirkt wie der naheliegende Aufruf, ist in beta.5 für die Erkennung aber der falsche:

- Er listet Zahlungen im Mempool nie auf, selbst wenn `minconf` auf 0 gesetzt ist.
- Er blendet Notes von 1.000 Zatoshis oder weniger aus, der marginalen Gebühr nach ZIP 317, seit ZIP 2009 sie von 5.000 gesenkt hat.
- Eine Zahlung verschwindet daraus, sobald du eine Transaktion erstellst, die sie ausgibt. Wenn du deine Guthaben auf eine andere Adresse überträgst, löschst du damit also deinen Zahlungsverlauf.
- Sein Filter `addresses` findet nichts mehr, sobald du mehr als eine Adresse übergibst.

`z_listtransactions` (im Quellcode als experimentell gekennzeichnet) listet geminte und ungeminte Transaktionen auf, jeweils mit der Adresse und dem Wert jedes Outputs in Zatoshis. Lass `end_height` weg, denn Zallet berücksichtigt ungeminte Transaktionen nur dann, wenn es nicht angegeben ist. Behalte anschließend nur Outputs, die tatsächlich Kundenzahlungen sind:

```js
for (const tx of page) {
  for (const o of tx.outputs) {
    if (o.to_account !== accountUuid) continue;    // outputs are listed per transaction, not per account
    if (o.is_change || !o.to_address) continue;     // change and internal outputs
    if (o.from_account === accountUuid) continue;   // your own transfers
    rows.push({
      txid: tx.txid, pool: o.pool, outputIndex: o.output_index,
      receiver: await orchardReceiver(o.to_address),
      valueZats: BigInt(o.value),                   // zatoshis (z_listunspent's `value` is ZEC)
      minedHeight: tx.mined_height,                 // null while unmined
      expired: tx.expired_unmined,
    });
  }
}
```

Die Prüfungen `from_account` und `is_change` halten auch deine eigenen Verwaltungsbewegungen aus der Buchhaltung heraus. Wenn ein Konto noch Guthaben in Orchard aus der Zeit vor NU6.3 hält, kann dessen Übertragung durch [das Turnstile](/zcash-tech/the-turnstile) Transaktionen erzeugen, die wie eine Kundenzahlung aus Guthaben in Orchard aussehen ([ZIP 318](https://zips.z.cash/zip-0318)). Entscheidend ist, wohin das Geld geht: Outputs einer Migration gehen an deine internen Wechselgeld-Empfangsadressen, die du niemals herausgibst. Ordne Zahlungen deshalb danach zu, welche Empfangsadresse sie erreicht haben, und niemals danach, wie die Transaktion aussieht. Ein Empfangskonto, das nach NU6.3 erstellt wurde, hält nie Guthaben in Orchard und sieht solche Transaktionen daher nicht.

Speichere jede Zahlung unter dem Schlüssel `(txid, pool, output_index)`. Dieser Schlüssel macht den Abgleich idempotent: Erneute Scans, doppelte Einträge und wiederholte Synchronisierungen können denselben Output niemals zweimal zählen. Wenn eine Transaktion dieselbe Rechnung mit zwei Outputs bezahlt, sind das zwei Einträge, und beide zählen.

### Nur mit einer synchronisierten Wallet abgleichen

Während Zallet aufholt oder sich von einer Reorg erholt, hält es eine Synchronisierungssperre. `getwalletstatus` meldet sie:

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

`locked` bedeutet hier „nicht synchronisiert“, nicht Wallet-Verschlüsselung. Überspringe den gesamten Synchronisierungslauf, wenn:

- `locked` wahr ist oder `wallet_tip` oder `fully_synced_height` fehlt.
- `fully_synced_height` mehr als ein paar Blöcke hinter deinem Knoten liegt.
- dein Knoten an dieser Höhe nicht `wallet_tip.blockhash` hat, die Wallet sich also auf einem Zweig befindet, den der Knoten verworfen hat.

Lass eine Rechnung niemals während eines übersprungenen Synchronisierungslaufs ablaufen. Eine Zahlung, die du noch nicht gescannt hast, könnte in einem Block liegen, den die Wallet noch nicht erreicht hat.

## Anzahl der Bestätigungen festlegen

[ZIP 218](https://zips.z.cash/zip-0218) verkürzte den Blockabstand auf 25 Sekunden, als NU7 im November 2026 aktiviert wurde. Bei schnelleren Blöcken werden mehr davon verworfen. ZIP 218 beziffert die theoretische Rate verworfener Blöcke auf etwa 3,3 %, gegenüber beobachteten 0,4 % vor NU7; ein Test auf einem Devnet mit 99 Knoten ergab 4,9 %. Eine Zahlung mit einer Bestätigung wird daher mit höherer Wahrscheinlichkeit rückgängig gemacht als früher.

Für Händler gibt es keine offiziell vorgegebene Anzahl von Bestätigungen. Die nächstliegenden Empfehlungen sind:

- [ZIP 315](https://zips.z.cash/zip-0315) empfiehlt 10 Bestätigungen, bevor eine Wallet Guthaben von jemand anderem als ausgebbar behandelt. Dieser Wert stammt aus der Zeit vor den 25-Sekunden-Blöcken, als 10 Blöcke 12,5 Minuten dauerten.
- ZIP 218 erklärt, wie sich das übertragen lässt. In Modellen, die auf Hash-Leistung beruhen, braucht derselbe Schutz vor einer Rückabwicklung jetzt etwas mehr als ein Drittel der Zeit. In ökonomischen Modellen dauert es ungefähr gleich lang. Die früheren 12,5 Minuten Wartezeit entsprechen etwa 30 Blöcken.
- [ZIP 203](https://zips.z.cash/zip-0203): „Benutzeroberflächen und Dienste dürfen sich in Zcash niemals auf Transaktionen ohne Bestätigung verlassen.“

| Bestätigungen | Dauer bei 25 Sekunden | Sinnvoller Einsatz |
|:--|:--|:--|
| 0 (gesehen, nicht gemint) | Sekunden | „Zahlung eingegangen, Bestätigung läuft“ anzeigen. Daraufhin niemals ausliefern |
| 10 | etwa 4 Minuten | Kleine Beträge, bei denen eine seltene Rückabwicklung als Verlust hinnehmbar ist |
| 30 | 12,5 Minuten | Gewöhnliche Bestellungen: dieselbe Wartezeit wie für 10 Blöcke vor NU7 |
| 60 oder mehr | 25 Minuten oder mehr | Hochwertige oder unwiderrufliche Lieferungen |

Die [NU7 Seite](/zcash-tech/nu7) bringt es ebenfalls auf den Punkt: Wähle die Anzahl nach der benötigten Wartezeit und Sicherheit, nicht aus Gewohnheit. Welche Anzahl du auch wählst: Zähle Bestätigungen nur bis `fully_synced_height`, nicht bis zur Spitze der Chain deines Knotens. So schreibst du niemals Blöcke gut, die die Wallet noch nicht gescannt hat.

## Reorgs behandeln

Eine Reorg ersetzt die jüngsten Blöcke durch andere. Eine Zahlung in einem ersetzten Block erscheint entweder erneut in einem neuen Block, was häufig vorkommt, oder verschwindet, weil sich eine widersprüchliche Transaktion durchgesetzt hat, was selten ist.

Zallet übernimmt die Wallet-Seite. Bei jeder Änderung der Chain-Spitze findet es den Verzweigungspunkt, setzt den Stand zurück und scannt erneut. Transaktionen oberhalb des Rücksetzpunkts werden als ungemint markiert statt gelöscht und bleiben unter `mined_height: null` gelistet, bis sie erneut gemint werden oder ablaufen.

Wie tief eine Reorg reichen kann, bestimmt, wie lange du Zahlungen weiter beobachten musst. Zebra hält gemäß einer lokalen Knotenrichtlinie bis zu 1.000 Blöcke vor, um sie zurücksetzen zu können – etwa 7 Stunden. Unter hoher Last können es nur 100 sein. Laut ZIP 218 sollten Implementierungen das Zurücksetzen von mindestens 600 Blöcken unterstützen. Im Mainnet bietet bislang nichts Finalität: Crosslink läuft nur auf Shielded Labs' Feature Net.

Dein Dienst sollte trotzdem selbst prüfen, denn er speichert, was ihm die Wallet gemeldet hat. Die Engine speichert den Block-Hash jeder geminten Zahlung und führt bei jedem Synchronisierungslauf zwei einfache Prüfungen durch:

1. Befindet sich die Chain-Spitze des letzten Synchronisierungslaufs noch auf derselben Höhe in der Chain? Falls ja, hat sich darunter nichts geändert und keine gespeicherte Zahlung kann durch eine Reorg herausgefallen sein. Das kostet einen RPC-Aufruf.
2. Falls nicht, vergleiche für jede jüngere Zahlung den gespeicherten Block-Hash mit dem Hash deines Knotens auf dieser Höhe. Jede Zahlung, deren Block verschwunden ist, gilt wieder als ungemint, und ihre Bestätigungen werden erneut gezählt.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` liefert keine Block-Hashes; hole sie deshalb mit `getblockhash <height>` aus Zebra.

Wenn eine Reorg eine Zahlung aus einer Rechnung entfernt, die du bereits als bezahlt markiert hast, löse einen Alarm aus, statt den Status stillschweigend zu ändern. Bei 30 Bestätigungen sollte das praktisch nie vorkommen. Wenn die Ware aber bereits verschickt wurde, muss jemand davon erfahren.

## Fälle mit Edge

| Was passiert | Was die Engine tut | Was du tust |
|:--|:--|:--|
| Der Kunde zahlt den richtigen Betrag | `confirming`, dann `paid` nach den erforderlichen Bestätigungen | Ausliefern |
| Der Kunde zahlt einen Teilbetrag | `underpaid` und wartet bis zum Ablauf auf den Rest | Den offenen Betrag anzeigen und dieselbe Adresse beibehalten |
| Teilzahlung, danach läuft die Rechnung ab | `expired`, mit dem Teilbetrag als `refund_due` | Erstatten oder um die Bezahlung einer neuen Rechnung bitten |
| Der Kunde zahlt zweimal oder zu viel | `paid`, mit dem Mehrbetrag als `refund_due` | Die Differenz erstatten |
| Die Zahlung geht nach Ablauf ein | Wird nicht gutgeschrieben. Wird als `refund_due` erfasst | Erstatten oder manuell anerkennen |
| Die Zahlung wird vor Ablauf gesehen, aber erst danach gemint | Zählt: Sie wurde rechtzeitig gesehen | Nichts |
| Dein Backend war außer Betrieb, als der Kunde zahlte | Zählt, wenn die Zahlung bis `expiry_height` gemint wurde | Nichts |
| Die Transaktion wird nie gemint (sie ist abgelaufen oder eine widersprüchliche hat sich durchgesetzt) | Zählt nicht mehr, sobald Zallet `expired_unmined` meldet, oder nach 240 ungeminten Blöcken; dazu gibt es ein `payment.stuck`-Ereignis | Prüfen. Wird sie später gemint, zählt sie wieder |
| Mehrere Outputs für eine Rechnung in einer Transaktion | Werden addiert | Nichts |
| Wechselgeld- oder Turnstile-Migrations-Outputs | Werden ignoriert | Nichts |
| Eine Reorg macht eine bereits abgeschlossene Zahlung rückgängig | Zurück zu `confirming` oder `awaiting_payment`, dazu ein `payment_reversed`-Ereignis | Untersuchen, bevor du weitere Bestellungen auslieferst |

Etwas Hintergrund zu den weniger offensichtlichen Zeilen:

- **Transaktionen, die nie gemint werden.** Eine ungeminte Transaktion wird auf ihrer Ablaufhöhe ungültig. Mit NU7 empfiehlt ZIP 218, dass Wallets den standardmäßigen Ablaufabstand von 40 auf 120 Blöcke erhöhen – weiterhin etwa 50 Minuten ([ZIP 203](https://zips.z.cash/zip-0203)). Zallet listet eine ungeminte Transaktion weiter auf, bis diese Höhe überschritten ist, und setzt dann `expired_unmined`. Eine Ablaufhöhe von 0 bedeutet, dass die Transaktion nie abläuft; Zallet kennzeichnet sie daher nie entsprechend. Lege für ungeminte Zahlungen eine eigene Frist fest: Die Engine zählt eine solche Zahlung nach 240 Blöcken nicht mehr und gibt `payment.stuck` aus, damit jemand sie prüft.
- **Fehlende Einträge.** Zallet löscht ungeminte Transaktionen nicht. Wenn eine Zahlung in einer Auflistung fehlt, ist das also eine Unregelmäßigkeit – meist ein Eintrag, der zwischen Seiten verrutscht ist, während neue Transaktionen hinzukamen. Die Engine wartet, bis die Zahlung ein zweites Mal fehlt, bevor sie sie nicht mehr zählt. Das eignet sich auch für Scanner, die Einträge tatsächlich entfernen.
- **Zeitbasierte Fristen.** Ob eine Zahlung früh oder spät ist, wird anhand deiner Uhr und der Chain zusammen beurteilt, niemals allein anhand deiner Uhr. Ein Server, der ausgefallen war, darf einen Kunden nicht abweisen, der rechtzeitig bezahlt hat.

### Rückerstattungen

Eine abgeschirmte Zahlung verrät nicht, woher sie kam. Du kannst das Geld daher nicht an ihre Quelle zurücksenden. Bitte um eine Rückerstattungsadresse, wenn eine Erstattung ansteht, oder erfasse optional bereits beim Checkout eine. Manche Wallets tragen eine Antwortadresse ins Memo ein, aber kein Standard garantiert das, und der Absender bestimmt den Inhalt. Bestätige eine Rückerstattungsadresse über dein eigenes Kontosystem mit dem Kunden, bevor du Geld dorthin sendest.

## Deinen Shop benachrichtigen

Rufe die API deines Shops nicht innerhalb des Synchronisierungslaufs auf. Schreibe Ereignisse in derselben Transaktion wie die Statusänderung in eine Outbox-Tabelle und stelle sie anschließend separat zu:

- **Zustellung mindestens einmal.** Wenn dein Prozess nach erfolgreichem Senden abstürzt, bevor er das Ereignis als zugestellt markiert, wird es erneut gesendet. Empfänger müssen eine Ereignis-ID ignorieren, die sie bereits verarbeitet haben.
- **Wiederholungsversuche mit zunehmenden Abständen.** Ein Shop, der eine Stunde lang nicht erreichbar ist, sollte dadurch keine Zahlungen verlieren.
- **Jede Anfrage signieren.** Berechne einen HMAC über den Zeitstempel und den exakten Inhalt und lass den Empfänger alte Zeitstempel ablehnen. Das verhindert gefälschte und wiederholte Webhooks.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

Die Engine gibt `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed` und `payment.stuck` aus. Jedes Ereignis enthält die Beträge der Rechnung als Zatoshis-Zeichenketten.

## Viewing Keys und Wallet-Dateien schützen

Ein Viewing Key kann kein Geld bewegen, zeigt aber dauerhaft alles, was auf einem Konto eingeht. Behandle ihn wie Kundendaten.

- **Verwende den am stärksten eingeschränkten Schlüssel.** Ein Incoming Viewing Key (UIVK) sieht Zahlungen, die an deinen Adressen eingehen. Ein Full Viewing Key (UFVK) zeigt auch dein Wechselgeld und alles, was du sendest ([ZIP 316](https://zips.z.cash/zip-0316)). Für die Erkennung sind nur eingehende Zahlungen nötig. [Viewing Keys](/zcash-tech/viewing-keys) erläutert, was die einzelnen Schlüssel offenlegen.
- **Schütze `wallet.db`.** Zallet speichert darin Viewing Keys, Adressen und den Transaktionsverlauf unverschlüsselt. Beschränke die Dateiberechtigungen, verschlüssele den Datenträger und sichere die Datei mit `zallet backup`, statt sie zu kopieren, während Zallet läuft. Verschlüssele auch die Backups.
- **Halte Schlüssel aus allem anderen heraus.** Sende niemals einen Viewing Key an den Browser und halte ihn aus Logs, Fehlertrackern, Analysen und Support-Tickets heraus. Zahlungsdaten verdienen dieselbe Sorgfalt: Eine Adresse neben einer Bestell-ID verrät genau, wer was bezahlt hat.
- **Lege Kontogrenzen bewusst fest.** Wer den Viewing Key eines Kontos besitzt, sieht jede Zahlung an jede Adresse dieses Kontos. Wenn ein Prüfer oder Partner nur einen Shop sehen soll, gib diesem Shop ein eigenes Konto. [Abgeschirmte Zahlungen erkennen](/zcash-tech/detecting-shielded-payments) erläutert die Kosten der jeweiligen Gestaltung.
- **Plane für den Fall eines Lecks.** Ein Viewing Key kann nicht widerrufen werden. Wenn einer bekannt wird, erstelle ein neues Konto, stelle darüber neue Rechnungen aus und übertrage das Guthaben vom alten Konto. Alles, was auf dem alten Konto eingegangen ist, bleibt für jeden sichtbar, der den Schlüssel besitzt.
- **Wisse, wer ihn sonst noch besitzt.** Ein gehosteter Zahlungsdienstleister, der deinen Viewing Key besitzt, sieht ebenfalls deine Zahlungen. Das ist der Preis dafür, keinen eigenen Knoten zu betreiben.

## Checkliste für den Produktivbetrieb

- [ ] Zebra und Zallet auf unterstützten Versionen, mit einer Warnung vor der Blockhöhe, bei der Zebra wegen des Support-Endes den Betrieb einstellt
- [ ] RPC nur an localhost oder ein privates Netzwerk gebunden, mit Zugangsdaten aus `zallet add-rpc-user`
- [ ] Eine reine Orchard-Adresse pro Rechnung, der Index gespeichert und Bestell-IDs eindeutig
- [ ] Beträge überall als ganzzahlige Zatoshis gespeichert, auch in Webhooks
- [ ] Erkennung über `z_listtransactions`, erst nach `getwalletstatus`
- [ ] Anzahl der Bestätigungen je nach Bestellwert festgelegt. Ohne Bestätigung wird nichts versendet
- [ ] Block-Hashes gespeichert und anhand des eigenen Knotens überprüft
- [ ] Ablauf für Rückerstattungen bei Teilzahlungen, doppelten, verspäteten und nach Fristablauf eingegangenen Zahlungen
- [ ] Webhooks signiert, bei Fehlschlag erneut zugestellt und anhand der Ereignis-ID dedupliziert
- [ ] Ausgabeschlüssel vom Zahlungsserver ferngehalten sowie Wallet-Datenbank und Backups geschützt
- [ ] Eine Frist für Zahlungen, die nicht in einen Block aufgenommen werden
- [ ] Warnmeldungen, wenn: die Synchronisierung länger als ein paar Minuten aussetzt, der Knoten angehalten wurde oder zurückliegt, `payment_reversed`, `payment.stuck`, Rückerstattungen fällig sind
- [ ] Vor der Annahme echter Bestellungen eine Testzahlung im Testnet und eine kleine Zahlung im Mainnet

## Tests durchführen

Der zugehörige Code läuft unter Node.js 24 ohne Abhängigkeiten: `npm test`. Die Testsuite verwendet eine simulierte Chain, die Blöcke erzeugen und Reorgs durchlaufen kann, sowie eine simulierte Wallet, die Daten daraus so liest, wie Zallet es tun würde. Sie spielt jeden Eintrag der Tabelle mit Grenzfällen durch, außerdem flache und tiefe Reorgs, eine Wallet, die hinterherhinkt oder sich auf einem anderen Zweig befindet, unzuverlässige Auflistungen, Zahlungen, die nicht in einen Block aufgenommen werden, doppelte RPC-Einträge, gleichzeitige Checkouts und erneute Webhook-Zustellversuche. Um die Tests selbst zu überprüfen, wurde jede Schutzmaßnahme der Engine einzeln deaktiviert; jede dieser Änderungen ließ mindestens einen Test fehlschlagen.

Der Zallet-Adapter wird gegen einen lokalen HTTP-Server getestet, der mit den Antwortformaten aus dem Quellcode von Zallet v0.1.0-beta.5 antwortet. Das prüft das Parsen und Filtern, nicht eine echte Wallet. Bevor der Dienst live geht, betreibe ihn mit Zallet im Testnet und sende echte Zahlungen: eine vollständige, eine teilweise, eine doppelte und eine verspätete.

## Verwandte Seiten

- [Erkennung abgeschirmter Zahlungen](/zcash-tech/detecting-shielded-payments): wie die versuchsweise Entschlüsselung funktioniert, welchen Aufwand das Scannen verursacht und wie du ein Kontomodell auswählst
- [Zallet](/zcash-tech/zallet) und die [ZalletKurzübersicht](/using-zcash/zallet-quick-reference-guide)
- [Migrationsleitfaden: von zcashd zu Zebrad und Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Viewing Keys](/zcash-tech/viewing-keys)
- [URIs für Zahlungsanforderungen](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [die Drehscheibe](/zcash-tech/the-turnstile) und [NU8](/zcash-tech/nu8)
- [BTCPay Server-Zcash-Plugin](/guides/btcpayserver-zcash-plugin) und [Zahlungsdienstleister](/using-zcash/payment-processors), falls du das nicht selbst entwickeln möchtest

## Quellen

- [ZIP 203: Ablauf der Gültigkeit von Transaktionen](https://zips.z.cash/zip-0203)
- [ZIP 218: angestrebter Blockabstand von 25 Sekunden](https://zips.z.cash/zip-0218)
- [ZIP 219: Unterbindung der Zuführung neuer Werte zum Wertpool der Sapling-Chain](https://zips.z.cash/zip-0219)
- [ZIP 315: Best Practices für Wallet-Implementierungen](https://zips.z.cash/zip-0315)
- [ZIP 302: standardisiertes Format des Memo-Felds](https://zips.z.cash/zip-0302)
- [ZIP 316: einheitliche Adressen und einheitliche Viewing Keys](https://zips.z.cash/zip-0316)
- [ZIP 317: Mechanismus für proportionale Übertragungsgebühren](https://zips.z.cash/zip-0317)
- [ZIP 318: Migration von Orchard zu Ironwood](https://zips.z.cash/zip-0318)
- [ZIP 321: URIs für Zahlungsanforderungen](https://zips.z.cash/zip-0321)
- [ZIP 326: Folgen von NU6.3 für Wallets](https://zips.z.cash/zip-0326)
- [ZIP 2005: Quanten-Wiederherstellbarkeit von Ironwood](https://zips.z.cash/zip-2005)
- [Zallet-Quellcode](https://github.com/zcash/zallet) und das [Zallet-Buch](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
