# Zahlungen als Händler mit Zcash annehmen

<span>Anfänger – 5 Min.</span>

Nimm ZEC in deinem Geschäft an, ohne deine Einnahmen, die Käufe deiner Kunden oder deinen Bestellverlauf offenzulegen. Auf einer transparenten Blockchain kann jeder diese drei Dinge einsehen. Eine shielded Zcash payment verrät nicht, wer gezahlt oder empfangen hat und wie viel gezahlt wurde. So bleiben deine Geschäftsbücher privat.

Dieser Leitfaden richtet sich an Onlineshops, Dienstleister und kleine Unternehmen, die Kryptowährungen annehmen möchten, ohne ihre Geschäftsdaten öffentlich zu machen.

## Warum shielded Zahlungen für Händler geeignet sind

Öffentliche Blockchains machen jeden Verkauf zu einer öffentlichen Information. Jeder, der deine Zahlungsadresse kennt, kann deine Einnahmen, deine geschäftigsten Tage und deine Stammkunden nachverfolgen und den Kauf eines Kunden mit dem restlichen Verlauf seiner Wallet verknüpfen.

Shielded Zcash payments verschlüsseln Sender, Empfänger und Betrag. Kunden halten ihre Käufe privat, und Wettbewerber können deine Einnahmen nicht aus der Chain ablesen.

## Was du brauchst

- Eine Wallet, die shielded Zcash und Unified Addresses unterstützt. Siehe das [Wallet-Verzeichnis](/wallets).
- Eine Möglichkeit, Zahlungsdetails anzuzeigen: ein manueller Ablauf für wenige Bestellungen oder ein Zahlungsdienstleister für einen gut ausgelasteten Shop.
- Eine einfache Möglichkeit, jede Zahlung einer Bestellung zuzuordnen.

## Zahlungen annehmen

### Schritt 1: Wähle deinen Zahlungsablauf

Bei wenigen Bestellungen pro Woche reicht eine Wallet. Für einen Onlineshop solltest du einen Zahlungsdienstleister verwenden, der die Rechnung erstellt und die Zahlung für dich prüft. Das [BTCPay Server Zcash-Plugin](/guides/btcpayserver-zcash-plugin) und die im Wiki aufgeführten [Zahlungsdienstleister](/payment-processors) unterstützen shielded Zahlungen.

### Schritt 2: Erstelle eine shielded Empfangsadresse

Erstelle eine Unified Address mit einem shielded Receiver und halte sie von transparenten Adressen getrennt. Wenn deine Wallet für jede Bestellung eine neue Adresse erstellen kann, nutze diese Funktion. Dann hat jede Bestellung eine eigene Adresse, und du kannst Zahlungen ohne zusätzliche Tools unterscheiden.

### Schritt 3: Gib klare Zahlungsanweisungen

Gib dem Kunden für jede Bestellung Folgendes an:

- Die Adresse als Text und als QR-Code
- Den genauen Betrag in ZEC sowie einen Hinweis zur Gültigkeitsdauer des angegebenen Preises
- Eine Bestellreferenz, falls der Kunde eine Memo hinzufügen soll

### Schritt 4: Ordne Zahlungen den Bestellungen zu

Verwende eine dieser Methoden, geordnet nach Zuverlässigkeit:

- Eine separate Adresse für jede Bestellung
- Einen eindeutigen Betrag für jede Bestellung
- Eine Memo mit der Bestellnummer, zum Beispiel Bestellung Nr. 4821

Sender müssen keine Memo hinzufügen. Verlasse dich daher nicht allein auf Memos.

### Schritt 5: Bestätige die Zahlung

Behalte deine Wallet oder deinen Zahlungsdienstleister im Blick, um eingehende shielded Zahlungen zu erkennen und der Bestellung zuzuordnen. Zcash erzeugt etwa alle 25 Sekunden einen Block. Lege fest, wie viele Bestätigungen du vor dem Versand benötigst, und verlange bei Bestellungen mit höherem Wert mehr.

### Schritt 6: Führe deine Geschäftsbücher

Du musst dein Hauptbuch nicht offenlegen, um deine Konten zu führen. Ein Viewing Key gewährt einem Buchhalter Lesezugriff auf eingehende Zahlungen und ermöglicht nicht, deine Guthaben auszugeben. Im [Leitfaden zur Buchführung](/zcash-use-cases/keeping-records-with-shielded-zec) wird erklärt, wie du das einrichtest.

## Häufige Fehler, die du vermeiden solltest

- **Zahlungen an einer transparenten Adresse annehmen.** Beträge und Verlauf werden öffentlich.
- **Transaktions-IDs oder Zahlungsnachweise öffentlich teilen.** Ein geteilter Nachweis kann einen Kunden mit einer bestimmten Zahlung verknüpfen.
- **Die Identität eines Kunden mit On-Chain-Daten verknüpfen.** Bewahre Bestelldetails in deinem eigenen System auf und veröffentliche sie nicht.
- **Dich allein auf Memos verlassen.** Kunden können sie vergessen. Verwende daher zusätzlich Adressen oder Beträge pro Bestellung.
- **Shielded Einnahmen an transparente Adressen senden.** Dadurch wird der Betrag sichtbar, wenn die Guthaben übertragen werden.

## Verwandte Themen

- [Wallets](/wallets)
- [Zahlungsdienstleister](/payment-processors)
- [Wer kann deine Zcash payment](/start-here/who-can-see-your-zcash-payment) sehen?

## Fortschritt

**Schritt 4 von 8**

Du kannst jetzt private Zahlungsabläufe für dein Unternehmen einrichten.

## Nächster Schritt

- [Eine private Community-Kasse führen](/zcash-use-cases/private-community-treasury)
