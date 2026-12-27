<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>



# VPN & dVPN

Ein VPN verbirgt deinen Datenverkehr vor deinem Internetanbieter und deinem Netzwerk, indem es ihn über einen Server leitet, der von jemand anderem betrieben wird. Ein dezentrales VPN (dVPN) verteilt diese Aufgabe auf viele unabhängige Knoten. Auf dieser Seite erfährst du mehr über die Unterschiede, worauf du bei der Auswahl achten solltest und für welche Dienste du mit Zcash bezahlen kannst.

> **Vor der Zahlung prüfen.** Mehrere Dienste, die hier früher als Anbieter von Zahlungen mit Zcash aufgeführt waren, akzeptieren es heute nicht mehr. Zahlungsoptionen ändern sich. Prüfe daher vor dem Senden von Guthaben die Checkout-Seite des Anbieters.

## VPN oder dVPN?

| | Traditionelles VPN | Dezentrales VPN (dVPN) |
| --- | --- | --- |
| Funktionsweise | Ein verschlüsselter Tunnel von deinem Gerät zu einem einzelnen Server, der vom Anbieter betrieben wird | Der Datenverkehr wird über ein Netzwerk unabhängiger Knoten geleitet, oft mit blockchainbasierten Anreizen |
| Was es verbirgt | Deine Aktivitäten vor Hackern, deinem Internetanbieter und lokalen Netzwerken | Dasselbe, und es ist für eine einzelne Instanz schwieriger, den gesamten Weg zu überwachen |
| Hauptrisiko beim Vertrauen | Du musst darauf vertrauen, dass der Anbieter deinen Datenverkehr weder protokolliert noch weitergibt | Das Vertrauen ist verteilt, aber die Qualität der Knoten und die Anreize variieren |
| Zensur | Server können gesperrt oder zur Einhaltung von Vorgaben gezwungen werden | Widerstandsfähiger, da keine zentrale Instanz das Netzwerk kontrolliert |
| Häufige Verwendungszwecke | Privates Surfen, geografisch beschränkte Inhalte, Schutz in öffentlichen WLANs | Dasselbe, zusätzlich Widerstand gegen Zensur |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Worauf du bei einem VPN achten solltest

1. **Starke Verschlüsselung.** Verwende moderne Protokolle wie WireGuard oder OpenVPN.
2. **Eine Richtlinie ohne Protokollierung,** idealerweise unabhängig geprüft.
3. **Gerichtsstand.** Prüfe, wo der Anbieter seinen Sitz hat und welche Gesetze zur Vorratsdatenspeicherung gelten.
4. **Ein Notausschalter,** der deine Verbindung trennt, wenn das VPN ausfällt, damit keine Daten nach außen gelangen.
5. **Schutz vor Datenlecks** bei DNS- und WebRTC-Lecks.
6. **Serverstandorte,** um auf Inhalte in anderen Regionen zuzugreifen und eine geringere Latenz zu erreichen.
7. **Preis und Funktionen,** damit der Tarif zu deiner Nutzung passt.

## Mit Zcash bezahlen

### NymVPN

[NymVPN](https://nym.com/) ist ein dezentrales VPN, das den Datenverkehr über ein Mixnet leiten kann. Es fragt keine persönlichen Daten ab und akzeptiert beim Bezahlvorgang geschützte ZEC über BTCPay ([so kannst du bezahlen](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Sende von einer **geschützten Adresse.** Das Senden von einer transparenten Adresse kann zwar funktionieren, aber dann sind die Adresse und der Betrag öffentlich auf der Blockchain. Zum Zeitpunkt des Leitfadens von Nym wurden Unified Addresses nicht unterstützt.
- Sende genau den angezeigten Betrag und warte dann auf eine Bestätigung, in der Regel nur wenige Minuten. Dein Abonnement wird gutgeschrieben und du kannst deinen Zugangscode erstellen.
- Jeder kann einen Knoten betreiben und Belohnungen verdienen, wodurch das Netzwerk dezentral bleibt.

Um den Datenverkehr einer Zcash-Wallet über Nym zu leiten, siehe [Route Zcash-Wallet-Datenverkehr über das Nym-Mixnet](/guides/nym-mixnet-wallet-setup). Informationen zur Einrichtung finden Sie unter [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) kündigte 2018 die Unterstützung geschützter Zahlungen mit Zcash an ([Ankündigung](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Wir konnten nicht bestätigen, ob diese Option weiterhin verfügbar ist. Prüfe daher die Checkout-Seite.

## VPNs mit Fokus auf Datenschutz, die ZEC nicht akzeptieren

Diese Dienste werden oft wegen ihres Datenschutzes empfohlen, aber auf ihren Zahlungsseiten wird Zcash nicht aufgeführt.

| Dienst | Akzeptierte Zahlungsmittel |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning und Bargeld. Konten bestehen aus einer zufälligen Nummer, ohne persönliche Angaben. |
| [NordVPN](https://nordvpn.com/) | Kryptowährungen über CoinGate: Bitcoin, Ethereum, Litecoin, Stablecoins und Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin über BitPay. |

Wenn du einen dieser Dienste nutzt, kannst du die akzeptierte Kryptowährung zuerst über einen Tauschdienst mit ZEC kaufen. Siehe [Zentralisierte Tauschdienste](/using-zcash/centralized-swaps). Beachte dabei, dass sich die Zahlung so mit dir verknüpfen lässt.
