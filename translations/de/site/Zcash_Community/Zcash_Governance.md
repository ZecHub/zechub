# Zcash Finanzierung & Governance im Überblick

Das On-Chain-Finanzierungsmodell von Zcash, die Mechanismen der Blockbelohnung und die Aufgaben der wichtigsten Organisationen

## 1. So funktionieren die Zcash-Blockbelohnungen

Zcash ist eine Kryptowährung mit Proof of Work. Bei jedem geschürften Block werden gemäß einem festen, durch Netzwerk-Upgrades festgelegten Protokollregelsatz die **Blocksubvention** (die neu geschaffenen ZEC) sowie Transaktionsgebühren ausgeschüttet.

### Aktuelles Modell (seit NU8, 17. Dezember 2026, Block 3.685.000)

Die neuen ZEC jedes Blocks werden wie folgt aufgeteilt:

| Empfänger | Anteil | Verwendungszweck |
|--|--|--|
| Miner | 80 % | Direkte Blockbelohnung für Miner |
| Sperrtopf für künftige Entwicklungsarbeit und Rechtsverteidigung | 8 % | Wird für künftige Entwicklungsarbeit und Rechtsverteidigung angesammelt. Ein Auszahlungsmechanismus ist noch nicht festgelegt ([ZIP 1018](https://zips.z.cash/zip-1018)). |
| Von Coinholdern kontrollierter Fonds | 12 % | Ökosystem-Zuschüsse gemäß den Regeln von ZIP 1016. Läuft bis zur dritten Halbierung weiter. |

**Vor NU6 (2020 bis November 2024):** 20 % jeder Blocksubvention gingen an Entwicklungsorganisationen.

- 7 % → Electric Coin Company (ECC) / Bootstrap Project
- 5 % → Zcash Foundation (ZF)
- 8 % → Major Grants (jetzt Zcash Community Grants)

### Entwicklung des Finanzierungsmodells

- **NU6 (November 2024, [ZIP 1015](https://zips.z.cash/zip-1015)):** Beendete den ursprünglichen Fonds und schuf den 8-prozentigen ZCG-Finanzierungsstrom sowie den zurückgestellten Finanzierungsstrom von 12 % für den Sperrtopf.
- **NU6.1 (November 2025, [ZIP 1016](https://zips.z.cash/zip-1016)):** Wandelt den 12-prozentigen Finanzierungsstrom in den von Coinholdern kontrollierten Fonds um, der mit dem Inhalt des Sperrtopfs ausgestattet wurde.
- **NU7 (November 2026, [ZIP 214](https://zips.z.cash/zip-0214) rev 3):** Verschob beide Endhöhen auf Block 6.132.390, um die 25-Sekunden-Blöcke zu berücksichtigen, und aktualisierte die ZCG-Adressliste ([ZIP 2008](https://zips.z.cash/zip-2008)).
- **NU8 (17. Dezember 2026, Block 3.685.000, [ZIP 1018](https://zips.z.cash/zip-1018)):** Beendete den 8-prozentigen ZCG-Finanzierungsstrom. Ab dieser Höhe bis zur dritten Halbierung werden dieselben 8 % im Sperrtopf für künftige Entwicklungsarbeit und Rechtsverteidigung angesammelt. Veranlasst außerdem eine einmalige Entfernung von 50.000 ZEC aus ZCG zugunsten des Network Sustainability Mechanism.

Der von Coinholdern kontrollierte Fonds mit 12 % wird gemäß ZIP 1016 bis Block 6.132.390 fortgeführt. Wie der neue Sperrtopf ausgezahlt wird, ist noch nicht festgelegt; den aktuellen Stand von ZIP 1018 findest du auf [zips.z.cash](https://zips.z.cash).

## 2. Die wichtigsten Organisationen und ihre Finanzierungsquellen

**Electric Coin Company (ECC) / Bootstrap Project**  
![ECC](/content-images/image-2024-02-03-164918723-f59419848a.webp)  
- Ursprüngliche Schöpfer von Zcash (2016).  
- Erhielt bis November 2024 historisch etwa 7 % des Entwicklungsfonds.  
- Im Januar 2026 trat das Kernteam zurück und gründete ZODL. ECC/Bootstrap erhält keine Protokollfinanzierung mehr und beschäftigt nicht länger das Hauptentwicklungsteam.  
-> [Electric Coin Company](https://zechub.wiki/zcash-organizations/electric-coin-company)

**Zcash Open Development Lab (ZODL)**  
![ZODL](/content-images/198608b2-9059-4cb7-aeb8-9354971376fd-d67c2d46f5.webp)  
- Im Januar 2026 vom ehemaligen Engineering- und Produktteam von ECC gegründet.  
- Hat über 25 Millionen US-Dollar von Investoren eingeworben, darunter a16z Crypto und Coinbase Ventures.  
- Setzt die Entwicklung des Kernprotokolls fort und betreut die Wallet Zodl (ehemals Zashi). Erhält keine direkte On-Chain-Protokollfinanzierung.  
-> [ZODL](https://zechub.wiki/zcash-organizations/zodl) · [zodl.com](https://zodl.com/)

**Zcash Foundation (ZF)**  
![ZF](/content-images/image-2024-02-03-165803028-2532c6c3ac.webp)  
- Unabhängige gemeinnützige Organisation nach § 501(c)(3). Betreut Zebra und führt ZCAP durch.  
- Erhielt historisch 5 % des Entwicklungsfonds. Seit NU6 erhält sie keine direkte Protokollfinanzierung mehr.  
- Fungiert gemäß ZIP 1016 als Schlüsselhalterorganisation.  
-> [Zcash Foundation](https://zechub.wiki/zcash-organizations/zcash-foundation) · [zfnd.org](https://zfnd.org/)

**Zcash Community Grants (ZCG)**  
- Vom Community gewähltes Gremium, das unabhängige Teams und Projekte finanziert.  
- Erhielt den 8%igen Blocksubventionsanteil bis NU8 (17. Dezember 2026). Danach endet dieser Anteil mit NU8; dieselben 8% fließen gemäß ZIP 1018 in die Lockbox des Future Dev and Legal Defense Fund.  
-> [Zcash Community Grants](https://zechub.wiki/zcash-organizations/zcash-community-grants)

**Financial Privacy Foundation (FPF)**  
- Gemeinnützige Organisation auf den Caymaninseln, die den 8-prozentigen ZCG-Finanzierungsstrom verwaltete.  
- Seit NU8 erhält sie diese Protokollzuweisung nicht mehr.  
-> [Financial Privacy Foundation](https://zechub.wiki/zcash-organizations/financial-privacy-foundation)

**Shielded Labs**  
- Unabhängige, spendenfinanzierte Organisation in der Schweiz. Hat nie Mittel aus dem Entwicklungsfonds oder der Blockbelohnung erhalten.  
- Fungiert gemäß ZIP 1016 als Schlüsselhalterorganisation.  
-> [Shielded Labs](https://zechub.wiki/zcash-organizations/shielded-labs) · [shieldedlabs.net](https://shieldedlabs.net/)

**Valar Group**  
![Valar Group](/content-images/valar-group.webp)  
- Unabhängige Engineering-Gruppe unter der Leitung von Dev Ojha.  
- Schwerpunkt: private Governance durch Coinholder (Shielded Vote), Software für vollständige Knoten (Zakura, gemeinsam mit Project Tachyon geleitet), PIR und Protokollskalierung.  
- Bedeutender Mitwirkender an der Ironwood-Architektur und formalen Verifikation. Erhält keine direkte Finanzierung aus dem Entwicklungsfonds.  
-> [Valar Group](https://zechub.wiki/zcash-organizations/valar-group)

**Project Tachyon**  
![Project Tachyon](/content-images/project-tachyon.webp)  
- Skalierungs- und Kryptografieprojekt unter der Leitung von Sean Bowe.  
- Schlägt eine unbeobachtbare Synchronisierung und ein neu gestaltetes abgeschirmtes Protokoll für hohen Durchsatz sowie einen Weg zu quantenresistenter Privatsphäre vor. Leitet Zakura gemeinsam mit Valar Group.  
- Noch keine veröffentlichte Funktion; nicht Teil von NU7. Erhält keine direkte Finanzierung aus dem Entwicklungsfonds.  
-> [Project Tachyon](https://zechub.wiki/zcash-tech/project-tachyon) · [tachyon.z.cash](https://tachyon.z.cash/)

## 3. Governance – Wie Entscheidungen getroffen werden

Die Governance von Zcash ist eine Mischung aus „On-Chain-Protokollregeln“ und „sozialem Konsens außerhalb der Blockchain“:

1. **ZIP-Prozess (Verbesserungsvorschläge für Zcash)**  
   - Jeder kann einen ZIP einreichen.  
   - Öffentliche Debatte in Foren, auf Discord und GitHub.  
   - Die aktuellen ZIP-Editoren sind Jack Grigg, Daira-Emma Hopwood und Kris Nuttycombe (in persönlicher Eigenschaft); Arya und Marek (Zcash Foundation); Mark Henderson und Sam H. Smith (Shielded Labs); Sean Bowe und Tal Derei (Project Tachyon); sowie Dev Ojha (Valar Group).  
   - Die Genehmigung eines ZIP sieht die Aufnahme in das nächste Netzwerk-Upgrade nicht automatisch vor. Konsens-ZIPs erfordern einen Bereitstellungsplan und eine Implementierung; ihre Regeln werden bei der festgelegten Höhe des Netzwerk-Upgrades aktiviert.

2. **Markenvereinbarung (2019–2024)**  
   - ECC übertrug die Marke Zcash 2019 an ZF.  
   - Die Vereinbarung verlangte ursprünglich die gegenseitige Zustimmung von ECC und ZF für jedes Netzwerk-Upgrade, das ein neues Konsensprotokoll einführte.  
   - Im April 2024 kündigte ECC die Absicht zur Beendigung an; die formelle Kündigung erfolgte im August 2024.  
   - Seit 2025 ist ZF alleinige Verwalterin der Marke Zcash und hat eine neue, freizügigere Markenrichtlinie verabschiedet, die der Dezentralisierung des Ökosystems Rechnung trägt. Die Marke dient nicht länger als Governance-Vetomechanismus.

3. **Community-Beratungsgremium von Zcash (ZCAP)**  
   - Freiwilligengruppe aus Ökosystemexpertinnen und -experten.  
   - Wird für unverbindliche Community-Abstimmungen über wichtige Entscheidungen eingesetzt.

4. **On-Chain-Ratifizierung**  
   - Netzwerk-Upgrades werden bei einer vorab festgelegten Blockhöhe aktiviert. Knoten mit kompatibler Software setzen die neuen Konsensregeln ab dieser Höhe durch. Knoten, die kein Upgrade durchführen, können weiterhin einem Konsenszweig vor dem Upgrade folgen, was möglicherweise zu einer Aufspaltung der Blockchain führt.

### Der von Coinholdern kontrollierte Fonds und der neue Sperrtopf

- 12 % der neuen ZEC jedes Blocks fließen weiterhin gemäß [ZIP 1016](https://zips.z.cash/zip-1016) in den von Coinholdern kontrollierten Fonds. Er wurde mit dem zuvor zurückgestellten Sperrtopf ausgestattet und läuft bis zur dritten Halbierung (Block 6.132.390).
- Ab NU8 (Block 3.685.000) fließt der bisherige 8-prozentige ZCG-Finanzierungsstrom in den Sperrtopf für künftige Entwicklungsarbeit und Rechtsverteidigung ([ZIP 1018](https://zips.z.cash/zip-1018)). Für diesen Sperrtopf ist noch kein Auszahlungsmechanismus festgelegt.
- Maßgeblich für die aktuellen Regeln ist der Text von ZIP auf zips.z.cash.

### Kurzübersicht – Entwicklung der Finanzierung

| Zeitraum | Miner | ECC/Bootstrap | ZF | ZCG / Sperrtopf | Coinholder-Fonds | Hinweise |
|--|--|--|--|--|--|--|
| 2020 – Nov. 2024 | 80 % | 7 % | 5 % | 8 % (Major Grants) | – | Ursprünglicher Entwicklungsfonds (ZIP 1014) |
| Nov. 2024 – Nov. 2025 | 80 % | 0 % | 0 % | 8 % (ZCG) | 12 % (zurückgestellter Sperrtopf) | NU6, ZIP 1015 |
| Nov. 2025 – 17. Dez. 2026 | 80 % | 0 % | 0 % | 8 % (ZCG) | 12 % (von Coinholdern kontrollierter Fonds) | NU6.1, ZIP 1016. Die Endhöhe wurde durch NU7 auf 6.132.390 verschoben. |
| 17. Dez. 2026 – dritte Halbierung | 80 % | 0 % | 0 % | 8 % (Sperrtopf für künftige Entwicklungsarbeit und Rechtsverteidigung) | 12 % (von Coinholdern kontrollierter Fonds) | NU8, ZIP 1018. Der ZCG-Finanzierungsstrom endet; 8 % fließen in den neuen Sperrtopf. |

## 5. Weiterführende Ressourcen

- Offizielle Erläuterung zur Finanzierung -> [Zcash NU6.1 Finanzierungsmodell](https://z.cash/upgrade/nu6-1/)
- ZIP 1015 (Änderung des NU6-Finanzierungsmodells) -> [zips.z.cash/zip-1015](https://zips.z.cash/zip-1015)
- ZIP 1016 (Coinholder-Modell, aktiv seit NU6.1) -> [zips.z.cash/zip-1016](https://zips.z.cash/zip-1016)
- ZIP 1018 (Änderung des NU8-Finanzierungsmodells) -> [zips.z.cash/zip-1018](https://zips.z.cash/zip-1018)
- Verbesserungsvorschläge für Zcash -> [zips.z.cash](https://zips.z.cash)
- Zcash Community Grants-Portal -> [zcashcommunitygrants.org](https://zcashcommunitygrants.org)

## 6. Sperrtopf-Dashboard

Das ZecHub-Dashboard zeigt den aktuellen Betrag an ZEC im Sperrtopf und im Coinholder-Fonds [hier](https://zechub.wiki/dashboard?tab=lockbox).
