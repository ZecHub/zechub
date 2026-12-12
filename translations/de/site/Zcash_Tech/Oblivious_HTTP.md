# Oblivious HTTP (OHTTP) in Zcash Wallets

Oblivious HTTP (OHTTP) ist ein IETF-Standard ([RFC 9458](https://www.rfc-editor.org/rfc/rfc9458.html)), um eine Anfrage über ein Relay zu senden, sodass keine einzelne Partei sowohl weiß, wer du bist, als auch, wonach du gefragt hast. ZODL verwendet ihn, um deine IP-Adresse vor den Servern zu verbergen, mit denen deine Wallet synchronisiert. Auf Android ist dies seit ZODL 3.20.0 (November 2026) die Standardverbindung.

## Kurzfassung

* Ein Light-Wallet-Server kann deine abgeschirmten Transaktionen nicht lesen, sieht aber deine IP-Adresse und wann du aktiv bist (siehe [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes)). OHTTP entfernt die IP-Adresse aus diesem Bild.
* Deine Wallet verschlüsselt jede Anfrage für das **Gateway** und sendet sie über ein **Relay**. Das Relay sieht deine IP-Adresse, kann die Anfrage aber nicht lesen. Das Gateway liest die Anfrage, sieht jedoch nur die Adresse des Relays.
* Deine Privatsphäre hängt davon ab, dass Relay- und Gateway-Betreiber ihre Aufzeichnungen nicht zusammenführen. Das Design von ZODL sieht vor, dass unabhängige Betreiber die Relays betreiben. Seit Version 3.22.0 zeigt die App „Privat“ nur dann als aktiv an, wenn jedes Relay, das sie verwenden kann, auf ihrer Liste unabhängiger Relays steht.
* In ZODL für Android ist **Privat** (OHTTP) der Standardverbindungsmodus. **Öffentlich** und **Manuell** sind die Alternativen, und Tor ist weiterhin verfügbar.
* Die Verbindung deckt die eigenen Serveranfragen der Wallet, Wechselkurse, Swaps und API-Aufrufe von Flexa ab. Sie deckt keine benutzerdefinierten Server, Webseiten und Bilder von Flexa oder von dir geöffnete Links ab.

## Warum eine Light-Wallet das braucht

Eine Light-Wallet fragt einen Server nach kompakten Blöcken, Baumzuständen und Gebühreninformationen und übergibt ihm fertige Transaktionen zum Senden. Deine Schlüssel bleiben auf deinem Gerät, und der Server kann abgeschirmte Beträge oder Memos nicht lesen. Was er gut erfahren kann, ist deine IP-Adresse und der Zeitpunkt deiner Aktivitäten. Im Bedrohungsmodell der [Zcash Wallet-App](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html) wird die IP-Adresse als Kennung aufgeführt, die „zur echten Identität des Nutzers führen könnte“.

Bisher war Tor der wichtigste Weg, sie zu verbergen. OHTTP ist ein zweiter Weg, der in die eigene Verbindung der Wallet integriert ist.

## So funktioniert es

Das ZODL-OHTTP-Setup hat drei Stationen:

```
Wallet  →  Relay (one of several independent operators)  →  OHTTP gateway (ZODL)  →  lightwalletd → Zebra
```

Seit ZODL für Android 3.22.0 (30. November) läuft jede Anfrage über eines von mehreren unabhängigen Relays. Die Auswahl erfolgt anhand von Relay-Gewichtungen, die ZODL signiert. Die Liste der als unabhängig geltenden Relays stammt aus der gemeinsamen App-Konfiguration von ZODL (app-config 1.2.0, dieselbe Liste wie in der iOS-App) und ist nicht in der App hinterlegt. Fehlt diese Liste oder ist sie fehlerhaft, behandelt die App kein Relay als unabhängig und bietet „Privat“ nicht an.

1. Die Wallet ruft die Konfiguration des öffentlichen Gateway-Schlüssels ab und prüft deren Signatur (eine mit Ed25519 signierte, in der App verankerte Hülle). Sie ruft sie über das Relay ab; als Rückfalloption dient eine DNS-over-HTTPS-Abfrage.
2. Sie codiert die Anfrage als Binary HTTP ([RFC 9292](https://www.rfc-editor.org/rfc/rfc9292.html)) und versiegelt sie mit HPKE ([RFC 9180](https://www.rfc-editor.org/rfc/rfc9180.html)) für den Schlüssel des Gateways.
3. Das Relay leitet die versiegelte Anfrage unverändert weiter und entfernt Header, die den Client identifizieren könnten.
4. Das Gateway öffnet die Anfrage, prüft sie anhand einer festen Liste zulässiger Ziele und leitet sie an lightwalletd oder eine zugelassene API weiter (Wechselkurse, Swaps, Flexa). Die Antwort wird erneut versiegelt und auf demselben Weg zurückgestreamt, sodass nur die Wallet sie lesen kann.

Was die einzelnen Parteien laut Architekturpapier von ZODL sehen:

| Partei | Sieht | Sieht nicht |
|:--|:--|:--|
| Relay | Deine IP-Adresse, Zeitpunkt und Größe der versiegelten Anfragen und Antworten | Wonach du gefragt hast oder welcher Server antwortet |
| Gateway | Inhalt der Anfrage und Antwort, Zeitpunkt, Größe und die Adresse des Relays | Deine IP-Adresse |
| lightwalletd oder die Drittanbieter-API | Die Anfrage, die das Gateway weiterleitet, und die Adresse des Gateways | Deine IP-Adresse, das Relay |

Anfragen werden auf feste Größenklassen aufgefüllt (in 4-KiB-Schritten; zum Senden einer Transaktion werden 16 oder 32 KiB verwendet). Auch Antworten werden aufgefüllt, sodass das Relay anhand der Größen weniger erfahren kann. Das Gateway protokolliert keine Client-Adresse. Die Anfrage-IDs des Relays protokolliert es nur in einer Form, die sich nach einem Neustart nicht mit den Protokollen des Relays abgleichen lässt.

Das Gateway, die Client-Bibliothek und ein Test-Relay sind in [zodl-inc/zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) quelloffen (Rust, AGPL-3.0).

## Verwendung in ZODL

ZODL für Android 3.20.0 änderte den Serverbildschirm (Zahnrad für Einstellungen, dann **Erweiterte Einstellungen**, dann die Serveroption) und führte drei Verbindungsmodi ein:

| Modus | Funktion |
|:--|:--|
| **Privat** | Server von ZODL über OHTTP. Standard für neue Wallets und für Wallets, die die automatische Serverauswahl verwendeten |
| **Öffentlich** | Der schnellste öffentliche Server; der Wechsel erfolgt automatisch. Öffentliche Server können deine IP-Adresse sehen, sofern du nicht Tor aktivierst oder ein VPN verwendest |
| **Manuell** | Ein von dir ausgewählter Server, auch ein benutzerdefinierter. Ein benutzerdefinierter Server, den du vor dem Update festgelegt hattest, bleibt unverändert |

Wenn das private Relay nicht erreichbar ist, wechselt ZODL nicht automatisch zu einer anderen Verbindung. Die App zeigt ein Fenster, in dem du warten oder zu öffentlichen Servern wechseln kannst; dort gibt es einen Tor-Schalter, mit dem du deine IP-Adresse verbergen kannst. Swaps und Wechselkurse bleiben angehalten, bis die private Verbindung wieder verfügbar ist. Wenn du über dieses Fenster gewechselt hast, kehrt die Wallet automatisch zu „Privat“ zurück, sobald das Relay wieder funktioniert. Eine bewusst gewählte Verbindung „Öffentlich“ oder „Manuell“ wird nie automatisch geändert.

Wallets mit der Einstellung „Öffentlich“ oder „Manuell“ zeigen auf dem Startbildschirm eine Nachricht an, die die private Verbindung anbietet. Mit „Jetzt nicht“ lässt sich die Nachricht dauerhaft ausblenden.

Die iOS-App von ZODL hatte die private Verbindung zum Zeitpunkt der Veröffentlichung von Version 3.17.1 (Oktober 2026) noch nicht eingeführt, obwohl das iOS-Wallet-SDK von ZODL bereits einen OHTTP-Client enthält. In den Versionshinweisen der App erfährst du, wann die Funktion verfügbar ist.

## OHTTP oder Tor?

Beide verbergen deine IP-Adresse vor dem Wallet-Server. Sie bringen unterschiedliche Kompromisse mit sich:

| | OHTTP (ZODL Privat) | Tor |
|:--|:--|:--|
| Stationen zwischen dir und dem Server | Ein Relay und das Gateway | Ein Verbindungspfad aus drei von Freiwilligen betriebenen Tor-Relays |
| Wer darf nicht zusammenarbeiten? | Der Relay-Betreiber und ZODL als Gateway-Betreiber | Das Einstiegs- und das Ausgangs-Relay deines Verbindungspfads |
| Geschwindigkeit | Ein zusätzlicher Verbindungsschritt | Langsamer: Onion-Routing erhöht die Latenz, daher dauert die Synchronisierung länger |
| Welche Server? | Nur die Server von ZODL | Jeder Server, einschließlich deines eigenen oder eines benutzerdefinierten |
| Was erfährt der Serverbetreiber weiterhin? | Deine Anfragen (über das Gateway), aber nicht deine IP-Adresse | Deine Anfragen, aber nicht deine IP-Adresse |

Keine der beiden Möglichkeiten verbirgt vor der Partei, die deine Anfrage beantwortet, wonach du gefragt hast. Daran forscht [Private Information Retrieval](/zcash-tech/private-information-retrieval). Wenn du ZODL nicht mit deinen Anfragen vertrauen möchtest, verwende den Modus „Manuell“ mit Tor oder [betreibe deinen eigenen Server](/zcash-tech/lightwallet-nodes).

## Häufige Missverständnisse

**Annehmen, dass OHTTP alles verbirgt.** Es verbirgt deine IP-Adresse vor den Servern. Das Gateway von ZODL sieht weiterhin, welche kompakten Blöcke und Transaktionen deine Wallet anfragt. Das Relay sieht weiterhin, dass deine IP-Adresse mit ihm kommuniziert, wann das geschieht und wie viele Daten übertragen werden.

**Annehmen, dass benutzerdefinierte Server abgedeckt sind.** Ein benutzerdefinierter Server im Modus „Manuell“ wird direkt erreicht, sofern du nicht Tor aktivierst. Auf dem Serverbildschirm ist er mit „Benutzerdefiniert · nicht privat“ gekennzeichnet.

**Annehmen, dass alles in der App abgedeckt ist.** Webseiten und Bilder von Flexa sowie von dir geöffnete Links werden direkt geladen. ZODL fragt, bevor Webseiten von Flexa über die private Verbindung geöffnet werden, und lädt die Bilder von Flexa dort nicht herunter.

**Annehmen, dass Relay und Gateway nicht miteinander in Verbindung gebracht werden können.** Die Garantie von OHTTP gilt nur, solange die beiden Betreiber ihre Aufzeichnungen nicht zusammenführen. Im Architekturpapier von ZODL steht ausdrücklich, dass OHTTP eine Korrelation von Zeitpunkt und Größe durch kollaborierende Betreiber nicht berücksichtigt.

## Verwandte Seiten

* [Lightwallet-Knoten](/zcash-tech/lightwallet-nodes): Was ein Light-Wallet-Server macht und sehen kann und wie du den Server wechselst
* [Wer kann deine Zcash Payment](/start-here/who-can-see-your-zcash-payment) sehen: ein Überblick über Netzwerkprivatsphäre für Einsteiger
* [Private Information Retrieval](/zcash-tech/private-information-retrieval): Forschung dazu, wie sich verbergen lässt, welche Daten eine Wallet abfragt
* [ZODL](/zcash-organizations/zodl): die Organisation hinter der Wallet

## Wo erfahre ich mehr?

* [RFC 9458: Oblivious HTTP](https://www.rfc-editor.org/rfc/rfc9458.html)
* [Repository zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) und das [Architekturpapier](https://github.com/zodl-inc/zodl-ohttp/blob/main/docs/architecture.md)
* [ZODL für das AndroidÄnderungsprotokoll](https://github.com/zodl-inc/zodl-android/blob/main/CHANGELOG.md) (3.20.0, 3.22.0)

**Zuletzt aktualisiert:** November 2026
