# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> KI-Dienste privat mit Shielded ZEC bezahlen

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Anfänger – 10 Min.
</span>


NanoGPT akzeptiert Shielded-ZEC direkt, ohne Konto und ohne E-Mail-Adresse, und mit CrossPay kannst du Dienste bezahlen, die ZEC überhaupt nicht akzeptieren. Diese Anleitung beschreibt beide Wege und was bei jedem davon auf der Blockchain sichtbar wird.

Wenn du KI mit Karte bezahlst, wird jede Eingabe, die du schreibst, mit deiner rechtlichen Identität verknüpft, und der Zahlungsdienstleister sieht sie ebenfalls. Wenn du mit Shielded-ZEC bezahlst, vermeidest du das. Das ist für alle, die kein KI-Abo mit ihrem Namen verknüpfen möchten, für Entwickler, die Inferenz ohne Firmenkreditkarte bezahlen, und für Menschen in Ländern, in denen Kartenzahlungen an KI-Dienste fehlschlagen.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> Warum Zcash?

Eine Shielded-Zahlung verbirgt Absender, Empfänger und Betrag. Der Dienst wird bezahlt, und niemand, der die Blockchain beobachtet, erfährt, wer bezahlt hat oder wie viel.

Das gilt nur, wenn du **aus** abgeschirmten Mitteln bezahlst. Auf dieser Seite wird genau erklärt, wann das zutrifft und wann nicht.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Was du brauchst

- ZEC in einem **Shielded**-Guthaben
- Eine Wallet, die an eine Unified Address senden kann. In dieser Anleitung verwenden wir die Browser-Erweiterung **Noir Wallet**, damit der gesamte Ablauf in einem Fenster bleibt. Zkool und Zodl funktionieren genauso
- Etwa 1 $, um die Schritte nachzuvollziehen

> **Du kommst von einer Börse?** Die meisten Börsen, darunter Binance, zahlen ZEC nur an **transparente** Adressen aus und akzeptieren keine `u1...`-Adresse als Ziel. Zahle zuerst an deine eigene transparente Adresse aus, schirme die Mittel in deiner Wallet ab und bezahle dann aus dem Shielded-Guthaben.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Weg 1: Direkt mit NanoGPT bezahlen

[NanoGPT](https://nano-gpt.com/) bietet mehr als 200 Modelle, darunter GPT, Claude, Gemini und Bildmodelle, und akzeptiert ZEC nativ.

### Schritt 1: Öffnen. Eine Anmeldung ist nicht nötig

Rufe nano-gpt.com auf und leg los. Jede Sitzung ist standardmäßig anonym, und die App sagt es selbst: *„Du verwendest NanoGPT bereits privat.“* Du musst kein Konto erstellen und keine E-Mail-Adresse angeben.

### Schritt 2: Zuerst ein Anmeldetoken speichern

Öffne **Settings**, bevor du Geld einzahlst, erstelle ein Anmeldetoken und bewahre es an einem sicheren Ort auf.

> **Dieser Schritt schützt dein Geld.** Ein anonymes Guthaben wird in den lokalen Daten deines Browsers gespeichert. Wenn du deine Cookies löschst, ohne das Token gespeichert zu haben, ist das Guthaben weg und kann über kein Konto wiederhergestellt werden. Erledige das vor der Einzahlung, nicht danach.

### Schritt 3: Guthaben hinzufügen

Öffne **Balance**, wähle **Custom** und gib einen Betrag ein. Der Mindestbetrag ist **0,10 $**, der Höchstbetrag 5.000 $. NanoGPT zeigt dir, was du dafür bekommst: für 1 $ etwa 12 GPT-5.5-Eingaben oder 18 Bilder.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### Schritt 4: Zcash auswählen

Wähle **Digital currencies** und dann **Zcash** aus dem Raster.

Du erhältst einen QR-Code, eine Zahlungsadresse und einen **Mindestüberweisungsbetrag** in ZEC für den gewählten Betrag. Dieser Wert wird zum Zeitpunkt berechnet, an dem die Seite geladen wird.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### Schritt 5: Aus deiner Wallet senden

Kopiere die Adresse in deine Wallet, gib den Betrag ein und sende. Die Netzwerkgebühr beträgt etwa **0,00015 ZEC**.

> **Sende etwas mehr als den Mindestbetrag.** Der Wechselkurs wird beim Laden der Seite berechnet, und ZEC kann sich ändern, bevor deine Transaktion bestätigt wird. Beim Senden genau des Mindestbetrags kamen im Test **0,99 $** statt 1,00 $ an. Bei einer geringfügig höheren Überweisung kamen für denselben nominellen Betrag von 1 $ 1,17 $ an, weil NanoGPT den tatsächlich gesendeten Betrag gutschreibt.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### Schritt 6: Etwa 30 Sekunden warten

Deine Wallet zeigt die Transaktion zunächst als ausstehend und dann als bestätigt an. NanoGPT schreibt das Guthaben bereits nach der **ersten Bestätigung** gut. Du musst also nicht alle drei abwarten.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

Das Guthaben erscheint und du kannst es sofort verwenden.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> Weg 2: Dienste, die ZEC nicht akzeptieren

Die meisten KI-Dienste akzeptieren ZEC nicht. **Venice.ai** und **OpenRouter** akzeptieren stattdessen USDC, und mit OpenRouter kannst du auswählen, auf welcher Chain die Zahlung abgewickelt wird.

Verwende dafür **CrossPay** in [Zodl](/zcash-organizations/zodl). Du gibst Shielded-ZEC aus und der Empfänger wird in dem gewünschten Asset bezahlt. Die Zahlung läuft über NEAR Intents, ohne zentralisierte Börse und ohne KYC.

1. Besorge dir die Zahlungsadresse des Dienstes sowie das erwartete Asset und die Chain, zum Beispiel USDC auf Base
2. Öffne Zodl und wähle **CrossPay**
3. Gib die Adresse ein, wähle das vom Dienst gewünschte Asset und gib den Betrag ein
4. Sende aus deinem Shielded-Guthaben

Deine ZEC verlässt den Shielded-Pool. Beim Dienst geht eine gewöhnliche USDC-Zahlung ein; er erfährt nie, dass sie ursprünglich aus ZEC kam.

> Der Tauschvorgang ist auf der Ziel-Chain sichtbar. Die USDC-Zahlung selbst ist also so öffentlich wie jede andere USDC-Zahlung. Privat bleiben die Zcash-Seite und die Verbindung zwischen den beiden.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Was bei jedem Schritt sichtbar wird

Diesen Teil lassen die meisten Anleitungen aus.

| Was passiert | Was der Dienst erfährt | Was auf der Blockchain erscheint |
|---|---|---|
| Stöbern und Eingaben machen | Nichts. Kein Konto, keine E-Mail-Adresse | Nichts |
| Eine Einzahlungsadresse wird erstellt | Nichts | Nichts |
| Du bezahlst **aus Sapling** | Die verwendete Einzahlungsadresse | Nichts. Shielded zu Shielded |
| Du bezahlst **aus Ironwood** | Dasselbe | **Betrag und Blockhöhe** |
| Du bezahlst **von einer transparenten Adresse** | Dasselbe | Betrag und deine t-Adresse |
| Einer der obigen Fälle | Deine IP-Adresse, sofern du nicht Tor oder ein VPN verwendest | Nicht zutreffend |

### Warum der Pool wichtig ist

Die Einzahlungsadresse von NanoGPT ist eine Unified Address. Die Auswertung einer im August 2026 ausgestellten Adresse zeigt genau zwei Empfänger: **Sapling** und **Orchard**.

Seit der Aktivierung des Upgrades [Ironwood](/zcash-tech/ironwood) am 28. Juli 2026 kann Orchard nur noch für Ausgaben verwendet werden; neue Werte können nicht mehr hineingelangen. Damit bleibt **Sapling als einziger Empfänger, bei dem eine Zahlung tatsächlich ankommen kann**.

Wenn dein ZEC also bereits in Sapling liegt, wird die Zahlung innerhalb von Sapling an Sapling geleistet und nichts davon ist öffentlich. Wenn du aber zu Ironwood migriert bist, wechselt bei der Zahlung der Wert die Poolgrenze, und [der Turnstile](/zcash-tech/the-turnstile) veröffentlicht Betrag und Blockhöhe, obwohl Absender und Empfänger verborgen bleiben.

Die Bildschirme sehen in beiden Fällen gleich aus. Ein kleines Sapling-Guthaben für Zahlungen zu behalten, ist die einfachste Lösung.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Häufige Fehler, die du vermeiden solltest

- Einzahlen, bevor du ein Anmeldetoken gespeichert hast, und anschließend die Cookies löschen
- Genau den Mindestüberweisungsbetrag senden und am Ende einen Cent zu wenig haben
- Versuchen, direkt von einer Börse an eine `u1...`-Adresse auszuzahlen
- Annehmen, die Zahlung sei privat, ohne zu prüfen, aus welchem Pool du bezahlt hast
- Über eine normale Verbindung bezahlen, obwohl du gerade verhindern möchtest, dass deine Identität offengelegt wird

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> Verwandte Themen

- [Ironwood](/zcash-tech/ironwood) – warum sich der Pool geändert hat, in dem deine Mittel liegen
- [Der Turnstile](/zcash-tech/the-turnstile) – was öffentlich wird, wenn Werte zwischen Pools wechseln
- [Wallets](/using-zcash/wallets) – welche Wallets gepflegt werden
- [ZODL](/zcash-organizations/zodl) – die Wallet hinter CrossPay

<br/>

## Nächster Schritt

- [Geld senden, ohne die Identität preiszugeben](/zcash-use-cases/send-money-without-linking-identity)

<br/>
