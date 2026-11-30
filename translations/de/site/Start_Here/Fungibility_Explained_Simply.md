<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Fungibility_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Fungibilität einfach erklärt

## Kurzfassung

- Geld ist **fungibel**, wenn jede Einheit genau so viel wert ist wie jede andere.
- Ein 10-Dollar-Schein ist 10 Dollar wert, egal, was mit ihm geschah, bevor er in deine Tasche gelangte.
- Auf einer vollständig öffentlichen Blockchain trägt jede Münze ihre gesamte Historie mit sich, und eine schwarze Liste kann dieser Spur folgen.
- **Abgeschirmtes ZEC** hält diese Historie verschlüsselt. Eine schwarze Liste hat keine Spur, der sie folgen kann, daher ist ein abgeschirmtes ZEC so viel wert wie jedes andere.
- Transparentes ZEC hinterlässt eine öffentliche Spur wie Bitcoin. Die Fungibilität entsteht durch den abgeschirmten Pool.

---

![Infographic: public coins leave a trail that leads to a blocked wallet; shielded ZEC coins sit inside a shield with no trail for a magnifying glass to follow; bottom line reads 1 ZEC = 1 ZEC, shield your ZEC](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Start_Here/assets/blacklist-needs-a-trail.png)

## Für wen ist diese Seite gedacht?

- Neulinge, die den Begriff „Privacy Coin“ hören und sich fragen, warum Privatsphäre im Alltag wichtig ist
- Alle, denen schon einmal der Ausdruck „belastete Münzen“ begegnet ist
- Autorinnen und Moderatoren, die eine kurze Seite zum Verlinken brauchen

<br/>

## Eine Idee aus dem Jahr 1758

Im Jahr 1758 nahm ein englischer Gastwirt namens Miller von einem Gast eine Banknote als Bezahlung an. Die Banknote war aus der Post gestohlen worden. Als Miller sie zur Bank of England brachte, verweigerte ein Angestellter namens Race die Auszahlung.

Der Fall kam vor Lord Mansfield am Court of King's Bench, und er entschied zugunsten von Miller. Wer Geld ehrlich und im Rahmen eines fairen Handels erhält, ist dessen Eigentümer. Der ursprüngliche Besitzer kann es ihm nicht wieder wegnehmen.

Mansfields Begründung war pragmatisch. Könnte jede Banknote wegen etwas aus ihrer Vergangenheit zurückgefordert werden, könnte niemand sie sicher annehmen und der Handel würde leiden. Geld funktioniert, weil man nie nachforschen muss, wo es gewesen ist. Das ist Fungibilität, und sie ist seit über 260 Jahren Teil des Rechts.

<br/>

## Eine schwarze Liste braucht eine Spur

Bitcoin und Ethereum zeichnen jede Überweisung in einem öffentlichen Register auf. Jeder kann eine Münze über alle Wallets zurückverfolgen, die sie je berührt hat. Börsen und Analyseunternehmen nutzen diese Spur, um Münzen anhand ihrer Vergangenheit zu bewerten. Eine Münze, die einmal in die Nähe einer markierten Adresse gelangt ist, kann eingefroren oder abgewiesen werden, obwohl ihr aktueller Besitzer nichts Falsches getan haben muss.

<br/>

## Fremde können deine Wallet belasten

Im August 2022 belegte das US-Finanzministerium Tornado Cash, ein Mixing-Tool auf Ethereum, mit Sanktionen. Am nächsten Tag schickte ein anonymer Nutzer 0,1 ETH von Tornado Cash an mehr als 600 öffentliche Wallets, darunter die von Jimmy Fallon, Coinbase-CEO Brian Armstrong und TRON-Gründer Justin Sun. Niemand hatte diese Münzen angefordert.

Die Kredit-App Aave führte auf ihrer Website Wallet-Prüfungen durch. Dabei wurden alle Wallets markiert, die Münzen von Tornado Cash erhalten hatten. Justin Sun stellte fest, dass seine Adresse dort gesperrt war. Aave korrigierte die Einstellungen innerhalb weniger Tage.

Das Finanzministerium hob die Sanktionen gegen Tornado Cash im März 2025 auf, nachdem ein US-Berufungsgericht festgestellt hatte, dass sie über seine Befugnisse hinausgingen. Die Lehre blieb: In einem öffentlichen Register kann ein Fremder deinem Geld ohne deine Zustimmung eine Historie anhängen.

<br/>

## Keine Spur, die markiert werden kann

Wenn du von einer abgeschirmten Adresse an eine andere zahlst, werden Absender, Empfänger und Betrag auf der Blockchain verschlüsselt. Das Netzwerk prüft jede Zahlung mit [zero-knowledge proofs](/zcash-tech/zk-snarks). Es bestätigt, dass die Zahlen aufgehen und keine Münzen aus dem Nichts erschienen sind. Außenstehende erfahren, dass eine gültige Zahlung stattgefunden hat. Sie sehen nie, woher die Münzen kamen.

Eine schwarze Liste funktioniert, indem sie der Vergangenheit einer Münze folgt. Abgeschirmtes ZEC hat keine öffentliche Vergangenheit, der man folgen könnte. Daher kann niemand eine Münze aufgrund ihrer Historie als „sauber“ oder „schmutzig“ einstufen. Ein Dusting-Angriff wie der von 2022 läuft ins Leere, da Außenstehende nicht sehen können, was in deiner Wallet angekommen ist. Jedes abgeschirmte ZEC sieht genauso aus wie jedes andere abgeschirmte ZEC. Es ist Mansfields Regel von 1758, mit Mathematik neu umgesetzt.

Das schützt die Münzen. Für Personen und Unternehmen gelten weiterhin dieselben Regeln, und Börsen prüfen nach wie vor, wer ihre Kunden sind.

Du kannst auch weiterhin deine eigene Historie offenlegen, wenn du möchtest. Mit einem [viewing key](/zcash-tech/viewing-keys) kann ein Buchhalter oder ein Finanzamt deine Zahlungen einsehen, ohne sie ausgeben zu können.

<br/>

## Was Anfänger oft übersehen

Zcash hat zwei Arten von Adressen. Transparente Adressen (`t`) funktionieren wie bei Bitcoin, daher hinterlässt jede dorthin gesendete Münze eine öffentliche Spur. Die Fungibilität steckt im [shielded pool](/using-zcash/shielded-pools).

ZEC, die auf einer Börse gekauft wurden, kommen oft an einer transparenten Adresse an. Schirme sie zuerst ab, dann reisen sie von da an ohne sichtbare Vergangenheit weiter.

<br/>

## So geht's

1. Wähle aus der [Wallet-Liste](/using-zcash/wallets) eine Wallet, die abgeschirmte Adressen unterstützt.
2. Empfange ZEC an eine abgeschirmte (`z`) oder Unified-Adresse (`u`).
3. Wenn ZEC an einer transparenten `t`-Adresse ankommt, schirme es ab, bevor du es ausgibst.
4. Zahle an die abgeschirmten Adressen anderer Personen, damit beide Seiten privat bleiben.

<br/>

## Ressourcen

- [Miller v Race (1758) 1 Burr 452, Zusammenfassung des Falls](https://swarb.co.uk/miller-v-race-1758/)
- [CoinDesk: Jemand schickt Prominenten aus Spaß ETH von Tornado Cash (Aug. 2022)](https://www.coindesk.com/policy/2022/08/09/someone-is-trolling-celebs-by-sending-eth-from-tornado-cash/)
- [The Block: Aave sagt, eine Zensur von Wallet-Adressen auf der Blockchain würde den Konsens der DAO erfordern (Aug. 2022)](https://www.theblock.co/post/163586/aave-says-on-chain-wallet-address-censorship-will-require-dao-consensus)
- [US-Finanzministerium: Tornado Cash von der Sanktionsliste gestrichen (März 2025)](https://content.govdelivery.com/accounts/USTREAS/bulletins/3d80cdc)

<br/>

## Verwandte Seiten

- [Wer kann deine Zcash-Zahlung sehen?](/start-here/who-can-see-your-zcash-payment)
- [Abgeschirmte Pools](/using-zcash/shielded-pools)
- [Viewing Keys](/zcash-tech/viewing-keys)
- [zk-SNARKs](/zcash-tech/zk-snarks)
- [Wallets](/using-zcash/wallets)
