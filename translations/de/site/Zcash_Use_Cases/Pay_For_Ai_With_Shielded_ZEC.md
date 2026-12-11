# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> Für KI-Dienste privat mit Shielded ZEC bezahlen

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Anfänger - 10 Min.
</span>


NanoGPT akzeptiert Shielded ZEC direkt, ohne Konto und ohne E-Mail-Adresse, und CrossPay ermöglicht Ihnen, Dienste zu bezahlen, die ZEC überhaupt nicht akzeptieren. Dieser Leitfaden beschreibt beide Möglichkeiten und was dabei jeweils auf der Blockchain sichtbar wird.

Wenn Sie KI mit einer Karte bezahlen, wird jede Eingabe, die Sie schreiben, mit Ihrer amtlichen Identität verknüpft, und der Zahlungsdienstleister sieht sie ebenfalls. Wenn Sie mit Shielded ZEC bezahlen, lässt sich das vermeiden. Das ist für alle gedacht, die kein KI-Abo auf ihren Namen abschließen möchten, für Entwickler, die Inferenz ohne Firmenkreditkarte bezahlen, und für Menschen in Ländern, in denen Kartenzahlungen an KI-Dienste scheitern.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> Warum Zcash?

Eine Shielded-Zahlung verbirgt Absender, Empfänger und Betrag. Der Dienst wird bezahlt, aber niemand, der die Blockchain beobachtet, erfährt, wer bezahlt hat oder wie viel.

Das gilt nur, wenn Sie **aus** Shielded-Guthaben bezahlen. Auf dieser Seite wird genau erklärt, wann das zutrifft und wann nicht.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Was Sie brauchen

- ZEC in einem **Shielded**-Guthaben
- Eine Wallet, die an eine Unified Address senden kann. In dieser Anleitung verwenden wir **Noir Wallet**, eine Browser-Erweiterung, damit der gesamte Ablauf in einem Fenster bleibt. Zkool und Zodl funktionieren genauso
- Etwa 1 $, um die Anleitung durchzugehen

> **Von einer Börse ausgehend?** Die meisten Börsen, darunter Binance, zahlen ZEC nur an **transparente** Adressen aus und akzeptieren keine `u1...`-Adresse als Ziel. Zahlen Sie zuerst an Ihre eigene transparente Adresse aus, schirmen Sie den Betrag in Ihrer Wallet ab und bezahlen Sie dann aus dem Shielded-Guthaben.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Möglichkeit 1: Direkt mit NanoGPT bezahlen

[NanoGPT](https://nano-gpt.com/) bietet mehr als 200 Modelle, darunter GPT, Claude, Gemini und Bildmodelle, und akzeptiert ZEC direkt.

### Schritt 1: Öffnen Sie den Dienst. Eine Anmeldung ist nicht nötig

Rufen Sie nano-gpt.com auf und legen Sie direkt los. Jede Sitzung ist standardmäßig anonym, und die App sagt es selbst: *„Sie nutzen NanoGPT bereits privat.“* Sie müssen kein Konto erstellen und keine E-Mail-Adresse angeben.

### Schritt 2: Speichern Sie zuerst ein Anmeldetoken

Öffnen Sie **Settings**, bevor Sie Guthaben einzahlen, erstellen Sie ein Anmeldetoken und bewahren Sie es sicher auf.

> **Dieser Schritt schützt Ihr Geld.** Ein anonymes Guthaben wird lokal in Ihrem Browser gespeichert. Wenn Sie Ihre Cookies löschen, ohne ein Token gespeichert zu haben, ist das Guthaben verloren und kann über kein Konto wiederhergestellt werden. Erledigen Sie das, bevor Sie einzahlen, nicht danach.

### Schritt 3: Guthaben hinzufügen

Öffnen Sie **Balance**, wählen Sie **Custom** und geben Sie einen Betrag ein. Der Mindestbetrag beträgt **0,10 $**, der Höchstbetrag 5.000 $. NanoGPT zeigt Ihnen, was Sie dafür bekommen: Für 1 $ etwa 12 GPT-5.5-Eingaben oder 18 Bilder.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### Schritt 4: Zcash auswählen

Wählen Sie **Digital currencies** und dann **Zcash** aus der Liste.

Sie erhalten einen QR-Code, eine Zahlungsadresse und einen **Mindestbetrag für die Überweisung** in ZEC für den gewählten Betrag. Dieser Wert wird zum Zeitpunkt berechnet, an dem die Seite geladen wird.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### Schritt 5: Aus Ihrer Wallet senden

Kopieren Sie die Adresse in Ihre Wallet, geben Sie den Betrag ein und senden Sie ihn. Die Netzwerkgebühr betrug beim Test **0,00015 ZEC** (3 logische Aktionen zu je 5.000 Zatoshis nach dem alten Satz). Eine Wallet, die [ZIP 2009](https://zips.z.cash/zip-2009) befolgt, gültig seit Block 3.590.000, berechnet für dieselbe Zahlung 0,00003 ZEC.

> **Senden Sie etwas mehr als den Mindestbetrag.** Der Wechselkurs wird beim Laden der Seite berechnet, und ZEC kann sich ändern, bevor Ihre Transaktion bestätigt wird. Beim Senden genau des Mindestbetrags kamen beim Test **0,99 $** statt 1,00 $ an. Bei einer kleinen Erhöhung kamen für denselben nominalen Betrag von 1 $ 1,17 $ an, weil NanoGPT den tatsächlich gesendeten Betrag gutschreibt.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### Schritt 6: Warten Sie etwa 30 Sekunden

Ihre Wallet zeigt die Transaktion zunächst als ausstehend und dann als bestätigt an. NanoGPT schreibt das Guthaben bereits nach der **ersten Bestätigung** gut, Sie müssen also nicht auf alle drei warten.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

Das Guthaben wird angezeigt und Sie können es sofort ausgeben.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> Möglichkeit 2: Dienste, die ZEC nicht akzeptieren

Die meisten KI-Dienste akzeptieren ZEC nicht. **Venice.ai** und **OpenRouter** akzeptieren stattdessen beide USDC, und bei OpenRouter können Sie auswählen, auf welcher Blockchain der Kauf abgewickelt wird.

Verwenden Sie dafür **CrossPay** in [Zodl](/zcash-organizations/zodl). Sie geben Shielded ZEC aus, und der Empfänger erhält den gewünschten Vermögenswert. Die Zahlung wird über NEAR Intents abgewickelt, ohne zentralisierte Börse und ohne KYC.

1. Besorgen Sie sich die Zahlungsadresse des Dienstes sowie den erwarteten Vermögenswert und die Blockchain, zum Beispiel USDC auf Base
2. Öffnen Sie Zodl und wählen Sie **CrossPay**
3. Geben Sie die Adresse ein, wählen Sie den gewünschten Vermögenswert und geben Sie den Betrag ein
4. Senden Sie den Betrag aus Ihrem Shielded-Guthaben

Ihre ZEC verlässt den Shielded-Bereich. Der Dienst sieht eine gewöhnliche USDC-Zahlung eingehen und erfährt nie, dass sie ursprünglich aus ZEC kam.

> Der Tauschvorgang ist auf der Ziel-Blockchain sichtbar. Daher ist die USDC-Zahlung selbst so öffentlich wie jede andere USDC-Zahlung. Privat bleiben die Zcash-Seite und die Verbindung zwischen beiden.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Was bei den einzelnen Schritten sichtbar wird

Diesen Teil lassen die meisten Anleitungen aus.

| Was passiert | Was der Dienst erfährt | Was auf der Blockchain landet |
|---|---|---|
| Surfen und Eingaben machen | Nichts. Kein Konto, keine E-Mail-Adresse | Nichts |
| Eine Einzahlungsadresse wird erstellt | Nichts | Nichts |
| Sie bezahlen **aus Sapling** | Die von Ihnen verwendete Einzahlungsadresse | Nichts. Shielded zu Shielded |
| Sie bezahlen **aus Ironwood** | Dasselbe | **Der Betrag und die Blockhöhe** |
| Sie bezahlen **von einer transparenten Adresse** | Dasselbe | Der Betrag und Ihre t-Adresse |
| Alles oben Genannte | Ihre IP-Adresse, sofern Sie nicht Tor oder ein VPN verwenden | Nicht zutreffend |

### Warum der Pool wichtig ist

Die Einzahlungsadresse von NanoGPT ist eine Unified Address. Eine im August 2026 ausgegebene Adresse enthält laut Dekodierung genau zwei Empfänger: **Sapling** und **Orchard**.

Seit der Aktivierung des [Ironwood](/zcash-tech/ironwood)-Upgrades am 28. Juli 2026 ist Orchard nur noch zum Ausgeben da und kann keine neuen Werte mehr aufnehmen. Damit bleibt **Sapling als einziger Empfänger, bei dem eine Zahlung tatsächlich ankommen kann**.

Wenn sich Ihr ZEC also bereits in Sapling befindet, wird die Zahlung von Sapling an Sapling gesendet, und nichts davon ist öffentlich. Wenn Sie jedoch zu Ironwood migriert sind, bewegt die Zahlung Werte über eine Poolgrenze hinweg, und [der Drehkreuz](/zcash-tech/the-turnstile) veröffentlicht Betrag und Blockhöhe, obwohl Absender und Empfänger verborgen bleiben.

Die Bildschirme sehen in beiden Fällen gleich aus. Ein kleines Sapling-Guthaben für Zahlungen zu behalten, ist die einfachste Lösung.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Häufige Fehler, die Sie vermeiden sollten

- Einzahlen, bevor Sie ein Anmeldetoken gespeichert haben, und danach die Cookies löschen
- Genau den Mindestbetrag überweisen und dadurch einen Cent zu wenig erhalten
- Versuchen, direkt von einer Börse an eine `u1...`-Adresse auszuzahlen
- Annehmen, dass die Zahlung privat ist, ohne zu prüfen, aus welchem Pool Sie bezahlt haben
- Über eine normale Verbindung bezahlen, obwohl Sie gerade nicht identifiziert werden wollten

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> Verwandte Themen

- [Ironwood](/zcash-tech/ironwood) – warum sich der Pool geändert hat, in dem Ihre Guthaben liegen
- [Der Drehkreuz](/zcash-tech/the-turnstile) – was öffentlich wird, wenn Werte zwischen Pools wechseln
- [Wallets](/using-zcash/wallets) – welche Wallets gepflegt werden
- [ZODL](/zcash-organizations/zodl) – die Wallet hinter CrossPay

<br/>

## Nächster Schritt

- [Geld senden, ohne die Identität preiszugeben](/zcash-use-cases/send-money-without-linking-identity)

<br/>
