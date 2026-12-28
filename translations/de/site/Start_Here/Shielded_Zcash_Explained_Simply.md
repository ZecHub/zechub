<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Shielded_Zcash_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Shielded Zcash einfach erklärt

## Kurzfassung

- Auf einer transparenten Blockchain kann jeder eine Adresse nachschlagen, ihr Guthaben sehen und den Geldflüssen folgen. Shielded Zcash verbirgt **Sender, Empfänger und Betrag**, während das Netzwerk weiterhin prüfen kann, ob jede Zahlung gültig ist.
- An deiner Adresse erkennst du, zu welcher Seite du gehörst: `t` ist öffentlich, `u1` und `zs` sind abgeschirmt.
- Shielded ZEC befindet sich in **Pools**. Derzeit ist **Ironwood** der wichtigste. Orchard ist nur noch zum Ausgeben da, und die darin enthaltenen Guthaben werden nach Ironwood verschoben.
- Du musst keinen Pool auswählen. Teile eine Unified Address (`u1...`), und deine Wallet kümmert sich um den Rest.
- ZEC von einer Börse kommt oft transparent an. **Schirme es ab, bevor du es ausgibst.**
- Gebühren sind niedrig, werden pro Aktion berechnet und sind für alle sichtbar, auch bei vollständig abgeschirmten Zahlungen.

---

## Für wen ist das gedacht?

- Neue ZEC-Besitzer, die wissen möchten, ob ihre Guthaben privat sind
- Alle, die ZEC von einer Börse abgehoben haben und sich nicht sicher sind, was mit ihrer Privatsphäre passiert ist
- Autoren und Moderatoren, die eine Seite brauchen, auf die sie verweisen können, bevor sie Interessierte zu weiterführenden Seiten schicken

<br/>

## Was „shielded“ bedeutet

Jede Transaktion auf einer transparenten Blockchain hinterlässt einen öffentlichen Datensatz. Jeder kann eine Adresse nachschlagen, sehen, wie viel sie enthält, und nachvollziehen, woher ihre Guthaben stammen und wohin sie als Nächstes fließen. Dieser Datensatz bleibt lange nach Abschluss der Zahlung öffentlich.

Zcash gibt dir die Wahl. **Transparente** ZEC funktioniert wie Bitcoin und lässt sich von jedem mit einem Block-Explorer nachverfolgen. **Shielded** ZEC verbirgt Sender, Empfänger und Betrag vor der Öffentlichkeit.

Das Netzwerk muss weiterhin zwei Dinge wissen: Der Sender verfügt tatsächlich über die Guthaben, und diese werden nicht doppelt ausgegeben. Zcash prüft dies mit [Zero-Knowledge-Beweisen](/zcash-tech/zk-snarks). Jede abgeschirmte Zahlung enthält einen Beweis, dass sie den Regeln entspricht. Das Netzwerk überprüft diesen Beweis, ohne den Inhalt der Zahlung zu sehen. Dieser Datenschutz beruht weder auf einem Mixer noch auf einem Drittanbieterdienst. Er ist im Protokoll verankert.

<br/>

## An deiner Adresse erkennst du, zu welcher Seite du gehörst

| Adresse beginnt mit | Bedeutung | Privat? |
|---|---|---|
| `u1` | Unified Address. Eine Adresse, die mehrere Empfänger enthalten kann, darunter abgeschirmte | Ja, wenn die Zahlung von einem abgeschirmten Guthaben erfolgt |
| `zs` | Abgeschirmte Sapling-Adresse | Ja |
| `t` | Transparente Adresse | Nein. Funktioniert wie Bitcoin |
| `tex1` | Transparente Börsenadresse (TEX), die einige Börsen für Einzahlungen verwenden | Nein. Zahlungen an sie sind öffentlich |

Teile deine Unified Address, wann immer es möglich ist. Eine Wallet, die an sie zahlt, wählt den besten unterstützten Empfänger aus. So musst du dir keine Gedanken über Pools machen.

Weitere Informationen findest du unter [Unified Addresses](/using-zcash/unified-addresses), [TEX-Adressen](/using-zcash/transparent-exchange-addresses) und [Wer kann deine Zcash payment sehen?](/start-here/who-can-see-your-zcash-payment).

<br/>

## Wo sich Shielded ZEC befindet: die Pools

Zcash verwaltet Guthaben in getrennten **Wertpools**. Jeder Pool verwendet eigene Kryptografie, und das Netzwerk erfasst, wie viel Wert sich in jedem Pool befindet.

| Pool | Status | Bedeutung für dich |
|---|---|---|
| **Ironwood** | Derzeit wichtigster abgeschirmter Pool, seit dem 28. Juli 2026 aktiv (NU6.3) | Hierhin fließt neues abgeschirmtes ZEC. Aktuelle Wallets verwenden ihn automatisch |
| **Orchard** | Seit Ironwood nur noch zum Ausgeben | Guthaben kann den Pool verlassen, aber es kann nichts Neues mehr hineingelangen. Verschiebe es mit dem Migrationsablauf deiner Wallet nach Ironwood |
| **Sapling** | Weiterhin aktiv | `zs`-Adressen funktionieren nach wie vor, und viele Wallets unterstützen sie weiterhin |
| **Sprout** | Stillgelegt | Der ursprüngliche Pool von 2016. Seit NU7 können Sprout-Guthaben nicht mehr im Mainnet verschoben werden |
| **Transparent** | Aktiv | Öffentlich, wie bei Bitcoin |

Warum ein neuer Pool? Im Mai 2026 entdeckte ein Forscher eine Schwachstelle im Beweissystem von Orchard. Es gibt keine Hinweise darauf, dass sie jemals ausgenutzt wurde. Trotzdem richtete das Netzwerk Ironwood auf Grundlage einer korrigierten Schaltung ein. Jede Münze, die nach Ironwood verschoben wird, passiert einen öffentlichen Kontrollpunkt namens Turnstile. So kann jeder bestätigen, dass keine ZEC gefälscht wurde.

Einen vollständigen Überblick findest du unter [Zcash Wertpools](/using-zcash/shielded-pools) und [Ironwood](/zcash-tech/ironwood).

<br/>

## So schirmst du deine ZEC ab

**Wenn deine Börse abgeschirmte Auszahlungen unterstützt:** Hebe das Geld direkt an die `u1`-Adresse in deiner Wallet ab. Deine ZEC kommt abgeschirmt an.

**Wenn deine Börse nur Auszahlungen an transparente Adressen unterstützt:** Hebe das Geld an die transparente Adresse deiner Wallet ab und schirme es anschließend ab. Wallets wie [ZODL](https://zodl.com) und [Zingo!](https://www.zingolabs.org/) können eingehende transparente Guthaben abschirmen, manche davon automatisch. Tu das, bevor du etwas ausgibst.

**Wenn du noch Guthaben in Orchard hast:** Nutze die integrierte Migration deiner Wallet, um es nach Ironwood zu verschieben.

Welche Börsen welche Adresstypen unterstützen, erfährst du unter [Verwahrende Börsen](/using-zcash/custodial-exchanges). Schritt-für-Schritt-Videos findest du unter [ZEC privat verwenden](/guides/using-zec-privately). Wenn du eine alte Wallet wiederherstellst, lies [Guthaben wiederherstellen](/using-zcash/recovering-funds).

<br/>

## Gebühren einfach erklärt

Zcash-Gebühren hängen nicht davon ab, wie viel du sendest. Sie richten sich nach der Anzahl der Bestandteile einer Transaktion, den sogenannten **logischen Aktionen**. Die Regel stammt aus [ZIP 317](https://zips.z.cash/zip-0317).

Seit Block 3.590.000 (19. November 2026) beträgt die Gebühr unter [ZIP 2009](https://zips.z.cash/zip-2009) **1.000 Zatoshis pro Aktion**. Eine einfache Zahlung kostet 2.000 Zatoshis oder 0,00002 ZEC. Eine Transaktion mit mehr Bestandteilen kostet mehr. Eine Wallet, die viele kleine eingehende Zahlungen zusammenführt, zahlt beispielsweise für jede einzelne.

Lass deine Wallet die Gebühr festlegen und halte sie auf dem neuesten Stand. Eine manuell festgelegte Gebühr kann einen Hinweis darauf geben, welche Wallet-Software du verwendest. Einzelheiten findest du unter [Zcash Gebühren](/using-zcash/transactions#zcash-fees).

<br/>

## Häufige Fehler, die die Privatsphäre gefährden

- **Direkt von einem transparenten Guthaben ausgeben.** Auszahlungen von Börsen landen oft auf einer `t`-Adresse. Alles, was du von dort ausgibst, ist öffentlich. Schirme es zuerst ab.
- **Annehmen, dass jede Zahlung an deine Unified Address privat ist.** Kann der Sender nur transparente ZEC senden, landet die Zahlung bei deinem transparenten Empfänger und ist öffentlich. Schirme sie anschließend ab.
- **Denselben Betrag abschirmen und danach wieder freigeben.** Wenn ZEC in einen abgeschirmten Pool hinein- oder aus ihm herausgeschoben wird, ist der Betrag sichtbar. Fließen 3,17 ZEC hinein und eine Stunde später 3,17 ZEC wieder heraus, kann ein Beobachter beides miteinander verknüpfen.
- **Orchard-Guthaben in einem auffälligen Schritt verschieben.** Bei jeder Verschiebung aus Orchard wird der Betrag sichtbar. Lass deine Wallet die Migration aufteilen und zeitlich staffeln.
- **Allen dieselbe Adresse geben.** Zwei Personen, die dich bezahlt haben, können ihre Informationen vergleichen. Gib jedem Sender eine neue Unified Address aus deiner Wallet.
- **Einen Viewing Key beiläufig weitergeben.** Ein Viewing Key lässt sich nicht zurücknehmen. Jeder, der ihn besitzt, kann diese Adresse so lange einsehen, wie sie besteht.
- **Screenshots veröffentlichen.** Guthaben, vollständige Adressen, Memos und QR-Codes in einem Screenshot machen den Schutz durch Abschirmung zunichte.
- **Vergessen, dass öffentliche Daten dauerhaft sind.** Eine Zahlung lässt sich nicht nachträglich privat machen.

<br/>

## In der Praxis

1. Wähle eine Wallet aus der [Wallet-Liste](/using-zcash/wallets), die Ironwood unterstützt und standardmäßig Guthaben abschirmt.
2. Empfange ZEC an einer Unified-Adresse (`u1`).
3. Wenn ZEC auf einer transparenten Adresse eingeht, schirme es ab, bevor du es ausgibst.
4. Zahle anderen Personen nach Möglichkeit an ihre abgeschirmten oder Unified-Adressen.
5. Verschiebe jedes Orchard-Guthaben mit dem Migrationsablauf deiner Wallet nach Ironwood.

<br/>

## Verwandte Seiten

- [Wer kann deine Zcash payment sehen?](/start-here/who-can-see-your-zcash-payment)
- [Zcash Wertpools](/using-zcash/shielded-pools)
- [Ironwood](/zcash-tech/ironwood)
- [Unified Addresses](/using-zcash/unified-addresses)
- [Transaktionen und Gebühren](/using-zcash/transactions)
- [ZEC privat verwenden](/guides/using-zec-privately)
- [Fungibilität einfach erklärt](/start-here/fungibility-explained-simply)
- [Wallets](/using-zcash/wallets)
