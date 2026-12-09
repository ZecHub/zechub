<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# BTCPay Server mit Zcash-Unterstützung: Vollständige Installations- und Integrationsanleitung

BTCPay Server ermöglicht es einem Händler, Rechnungen zu erstellen und ZEC direkt in eine Wallet zu akzeptieren, die er selbst kontrolliert. Das Zcash-Plugin verbindet jeden Shop über einen Viewing Key mit einem separaten Empfangskonto, sodass der Zahlungsserver Zahlungen erkennen kann, ohne die zum Ausgeben erforderlichen Schlüssel zu verwahren.

Dieser Leitfaden behandelt **Zcash-Plugin 2.0.0**, veröffentlicht am **30. November 2026**, sowie die offizielle Docker-Bereitstellung. Version 2.0 ergänzt mehrere Shop-Wallets, ein Zkool-GraphQL-Backend und Mempool-Benachrichtigungen. Die angegebene Mindestversion von BTCPay Server ist **2.3.7**. Siehe die [Versionshinweise](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) und [Plugin-Anforderungen](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> Akzeptieren Sie bereits ZEC mit einem älteren Plugin? Lesen Sie [Einen bestehenden Shop aktualisieren](#upgrading-an-existing-store), bevor Sie das Plugin oder den Wallet-Dienst ändern. Die alte globale Wallet wird nicht automatisch in eigenständige Shop-Wallets umgewandelt.

<a id="table-of-contents"></a>

## Inhalt

- [Datenschutz und Kontrolle über Guthaben](#privacy-and-control-of-funds)
- [Installation von BTCPay Server mit Zcash](#installing-btcpay-server-with-zcash)
- [Auswahl einer lightwalletd-Verbindung](#choosing-a-lightwalletd-connection)
- [Eine Shop-Wallet verbinden](#connecting-a-store-wallet)
- [Einen bestehenden Shop aktualisieren](#upgrading-an-existing-store)
- [Eine Zahlung testen](#testing-a-payment)
- [Ihre Website verbinden](#connecting-your-website)
- [Hosting zu Hause](#hosting-at-home)
- [Dokumentation](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## Datenschutz und Kontrolle über Guthaben (Zcash payment)

Eine vollständig abgeschirmte Zcash-Zahlung (Zcash payment) verbirgt Sender, Empfänger und übertragenen Betrag vor öffentlichen Blockchain-Beobachtern. Die Transaktion existiert weiterhin auf der Blockchain, und Informationen wie ihre Gebühr bleiben öffentlich. Eine Zahlung mit einer transparenten Adresse legt Informationen auf dieser transparenten Seite offen. Siehe [Anatomie einer Zcash-Transaktion](https://zodl.com/anatomy-of-zcash/).

Shielding entfernt nicht die Informationen, die ein Kunde einem Shop gibt. Der Händler kennt weiterhin die Bestell- und Zahlungsdetails; der Checkout-Server und alle Dienste, die seinen Webverkehr verarbeiten, haben ebenfalls eigene Einblicke. Schützen Sie Kundenunterlagen ebenso wie Zahlungsdaten.

<a id="how-btcpay-server-works"></a>

In Plugin 2.0 ist der Zahlungsweg:

1. Ihre Website bittet BTCPay Server, eine Rechnung zu erstellen.
2. Das Plugin fordert eine Empfangsadresse vom Watch-only-Zkool-Konto des Shops an.
3. Zkool scannt Zcash-Daten, die von einem öffentlichen oder selbst gehosteten `lightwalletd`-Dienst bereitgestellt werden.
4. BTCPay verfolgt die Zahlung und aktualisiert die Rechnung gemäß seinen Bestätigungseinstellungen.
5. Ihre Website erhält eine Benachrichtigung oder prüft die Rechnung über die API.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

Halten Sie die Wallet zum Ausgeben und ihre Seed-Phrase vom Server getrennt. Importieren Sie nur den **Unified Full Viewing Key (UFVK)** in BTCPay. Ein Viewing Key legt Wallet-Informationen offen, kann jedoch keine Ausgaben autorisieren. Er ist weiterhin sensibel: Wer ihn erhält, kann die von ihm abgedeckten Aktivitäten einsehen.

Jeder Shop benötigt ein eigenes, separates Zcash-Konto. Mehrere Shops können den Zkool-Dienst des Hosts gemeinsam nutzen, doch der Host-Administrator kann ihre Zahlungsinformationen sehen. Dies ist eine Trennung zwischen Shop-Konten innerhalb eines gemeinsam genutzten Dienstes, keine Geheimhaltung vor dem Serverbetreiber. Die [Plugin-README](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) beschreibt diese Anordnung.

Das Fernhalten der Ausgabeschlüssel vom Server schützt bestehende Guthaben davor, mit einem gestohlenen Viewing Key ausgegeben zu werden. Es macht einen kompromittierten Checkout jedoch nicht harmlos: Ein Angreifer, der die Website kontrolliert, könnte die zukünftigen Kunden angezeigte Adresse ersetzen.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## Installation von BTCPay Server mit Zcash

### Den Host vorbereiten

Verwenden Sie einen unterstützten Linux-Host, administrativen Shell-Zugriff, eine Domain und persistenten Speicher für die BTCPay-Datenbank und Wallet-Daten. Verwenden Sie eine aktuelle, mit dem Plugin kompatible BTCPay-Version. Für die unten beschriebene öffentliche HTTPS-Einrichtung richten Sie die Domain auf den Host und befolgen Sie die Anforderungen von BTCPay zu Ports und Firewall. Befolgen Sie die [offiziellen Anweisungen zur Docker-Bereitstellung](https://docs.btcpayserver.org/Docker/installation/) für Betriebssystemvoraussetzungen und die Installation von Docker.

Die Standardkonfiguration von Zcash verwendet einen öffentlichen `lightwalletd`-Dienst und lädt keinen vollständigen Zcash-Knoten herunter. Der Betrieb eines eigenen Zebra-Knotens benötigt deutlich mehr Arbeitsspeicher und Speicherplatz; verwenden Sie bei der Dimensionierung dieses Hosts die aktuellen [Zebra-Anforderungen](https://zebra.zfnd.org/user/requirements.html).

### Einen neuen Server installieren

Führen Sie Folgendes in der administrativen Shell aus, die in den Docker-Anweisungen von BTCPay beschrieben ist. Ersetzen Sie `btcpay.example.com` durch Ihre Domain:

```bash
mkdir -p ~/BTCPayServer
cd ~/BTCPayServer
git clone https://github.com/btcpayserver/btcpayserver-docker
cd btcpayserver-docker

export BTCPAY_HOST="btcpay.example.com"
export NBITCOIN_NETWORK="mainnet"
export BTCPAYGEN_CRYPTO1="zec"
export BTCPAYGEN_LIGHTNING="none"
export BTCPAYGEN_REVERSEPROXY="nginx"

. ./btcpay-setup.sh -i
```

Dieses Beispiel aktiviert ZEC. Um auch Bitcoin zu akzeptieren, führen Sie `export BTCPAYGEN_CRYPTO2="btc"` vor dem Setup aus und planen Sie den zusätzlichen Knoten ein. Behalten Sie bei einer bestehenden Installation die aktivierten Währungen und andere Einstellungen bei; fügen Sie ZEC in einem ungenutzten `BTCPAYGEN_CRYPTO`-Slot hinzu.

Verwenden Sie das **offizielle `btcpayserver/btcpayserver-docker`-Repository**. Sein aktuelles [Zcash-Fragment](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) führt Zkool GraphQL aus. Ältere Anweisungen, die den `btcpay-zcash`-Branch des Forks `feat/zec` verwenden, beschreiben das vorherige Wallet-Backend.

Öffnen Sie Ihre HTTPS-Adresse und registrieren Sie das erste Konto zeitnah; es wird zum Serveradministrator. Erstellen Sie einen Shop, öffnen Sie dann **Plugins → Plugin Directory** und installieren Sie **Zcash**. Bestätigen Sie, dass das ausgewählte Paket **2.0.0** ist, wie im [Plugin-Verzeichniseintrag](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin) aufgeführt, und starten Sie BTCPay bei Aufforderung neu. Prüfen Sie das Ergebnis unter **Plugins → Installed Plugins**.

### Den Wallet-Dienst prüfen

Das aktuelle Docker-Fragment stellt diese BTCPay-Einstellungen bereit:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

Der GraphQL-Endpunkt ist ein Dienst zur Wallet-Verwaltung, kein öffentlicher Checkout-Endpunkt. Das Standardfragment erlaubt nicht authentifizierten Zugriff innerhalb des Docker-Netzwerks und veröffentlicht Port 8000 nicht für den Host. Beschränken Sie den Zugriff auf vertrauenswürdige Dienste. Verwenden Sie eine dedizierte Empfangsdatenbank; verbinden Sie keinen Dienst einer Wallet zum Ausgeben.

Für einen separat verwalteten, JWT-authentifizierten Zkool-Dienst unterstützt das Plugin `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. Schützen Sie die Verbindung und verwalten Sie den Ablauf des Tokens wie in der [Konfigurationsreferenz](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) beschrieben.

## Auswahl einer lightwalletd-Verbindung

### Den standardmäßigen öffentlichen Dienst verwenden

Das Standardfragment `zcash` startet Zkool mit `--lwd-url https://zec.rocks:443`. Es ist kein zusätzliches Fragment erforderlich. Verfügbarkeit und Synchronisierung hängen sowohl von diesem Dienst als auch von Ihrem eigenen Host ab.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### Verbindung mit einem anderen Dienst herstellen

Kopieren Sie das aktuelle Zcash-Fragment, bevor Sie es anpassen:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

Ändern Sie in `zcash-external.custom.yml` die URL direkt nach `--lwd-url` in Ihren gewählten `lightwalletd`-Endpunkt. Behalten Sie den Zkool-Dienst, Volumes und BTCPay-GraphQL-Einstellungen in der Datei. Verwenden Sie TLS für eine Verbindung über ein öffentliches Netzwerk.

Wählen Sie es für eine ansonsten nicht angepasste Bereitstellung aus mit:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

Wenn Sie bereits andere optionale Fragmente verwenden, behalten Sie diese in den durch Semikolon getrennten Listen bei und entfernen Sie widersprüchliche Zcash-Auswahlen. Ein `.env`-Eintrag mit dem Namen `ZCASH_LIGHTWALLETD` ändert den Endpunkt im aktuellen Fragment nicht.

<a id="running-your-own-zcash-full-node"></a>

### Einen eigenen Knoten betreiben

Die offizielle Bereitstellung enthält außerdem ein [Zcash-Full-Node-Fragment](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) mit Zebra, `lightwalletd` und Zkool. Prüfen Sie dessen aktuelle Images, Ressourcenanforderungen und Konfiguration, bevor Sie es aktivieren. Wählen Sie es in einer Konfiguration ohne weitere optionale Fragmente aus mit:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

Behalten Sie auf einem bestehenden Host unabhängige Fragmentauswahlen bei. Warten Sie, bis sowohl der Knoten als auch die Empfangswallet synchronisiert sind, bevor Sie Zahlungen akzeptieren. Halten Sie die Knoten-RPC, `lightwalletd` und Wallet-Verwaltungsschnittstellen privat; die gebündelte lokale Verbindung ist unverschlüsselt. Wenn Sie `lightwalletd` über das vertrauenswürdige Host-Netzwerk hinaus verfügbar machen, befolgen Sie dessen [Produktionshinweise](https://github.com/zcash/lightwalletd#production-usage).

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## Eine Shop-Wallet verbinden

1. Erstellen Sie in Ihrer Wallet zum Ausgeben ein separates Empfangskonto für diesen Shop und sichern Sie dessen Wiederherstellungsinformationen. Verwenden Sie eine Wallet, die einen **UFVK** für dieses Konto exportieren kann.
2. Wählen Sie in BTCPay den richtigen Shop aus und öffnen Sie anschließend **Wallets → ZEC**. Das Importieren des Schlüssels erfordert die Berechtigung, den Shop zu ändern.
3. Fügen Sie den UFVK ein. Ein Mainnet-UFVK beginnt mit `uview1`. Geben Sie keine Seed-Phrase, keinen Ausgabeschlüssel, keine gewöhnliche Zahlungsadresse und keinen älteren eigenständigen Sapling-Viewing Key ein.
4. Wenn Sie **Birth Height** angeben, verwenden Sie eine Blockhöhe bei oder vor der ersten Aktivität des Kontos. Notieren Sie bei einem neu erstellten Konto die Chain-Höhe vor dem Empfang seiner ersten Zahlung. Verwenden Sie bei einem bestehenden Konto dessen ursprünglichen Geburtstag oder eine frühere Höhe, damit frühere Zahlungen in den Scan einbezogen werden.
5. Klicken Sie auf **Add account**, um den Schlüssel zu importieren. Sobald das Empfangskonto angezeigt wird, wählen Sie **Enabled**, legen die Bestätigungsrichtlinie fest und klicken auf **Save**. Warten Sie vor dem Ausstellen von Kundenrechnungen auf die Synchronisierung.

Öffnen Sie beispielsweise in Zkool das Konto des Shops, wählen Sie im Kontomenü **Backup** und auf der Seite **Viewing Keys** die Option **Full**. Kopieren Sie den Unified Full Viewing Key, nicht den nur eingehenden Schlüssel. Siehe die [Anweisungen zum Schlüsselexport von Zkool](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

Das Plugin prüft, ob das Empfangskonto zu diesem Shop gehört, und weist überlappende Empfangsschlüssel zurück, die bereits anderswo zugewiesen sind. Verwenden Sie für unabhängige Shops unterschiedliche Konten. Siehe die [Implementierung der Wallet-Einrichtung](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

Version 2.0 kann Zahlungen erkennen, bevor sie gemined werden. Die Einstellungen von ZEC umfassen eine Option **Zero Confirmation**, Optionen für bestätigte Zahlungen und einen benutzerdefinierten Bestätigungsschwellenwert. Wählen Sie für eine Einrichtung, die auf das Mining wartet, **At Least One** oder einen höheren Schwellenwert. Eine Zero-Confirmation-Abwicklung bedeutet, eine Zahlung vor ihrer Aufnahme in einen Block zu akzeptieren; aktivieren Sie sie nur, wenn dies Ihrer Erfüllungsrichtlinie entspricht.

## Einen bestehenden Shop aktualisieren

Die [Versionshinweise zu 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) weisen bestehende Betreiber an, ZEC-Zahlungen zu deaktivieren, bestehende Rechnungen ablaufen zu lassen und auf eine neue Wallet sowie einen neuen Viewing Key umzusteigen. Die [Migrationsdokumentation](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) unterscheidet ältere `walletd`-Installationen von Shops, die bereits Zkool verwenden.

Für eine ältere Installation:

1. Erstellen Sie keine neuen ZEC-Rechnungen mehr. Lassen Sie ausstehende Rechnungen abschließen oder ablaufen und gleichen Sie ihre Zahlungen ab.
2. Sichern Sie die BTCPay-PostgreSQL-Datenbank und die zugehörigen Wallet-Daten gemeinsam. Halten Sie die alte Wallet und ihre Sicherung des Ausgabeschlüssels für verspätete Zahlungen verfügbar. Testen Sie das Upgrade auf einer wiederhergestellten Kopie.
3. Aktualisieren Sie das Plugin auf **2.0.0** und führen Sie `btcpay-update.sh` in der offiziellen Docker-Bereitstellung aus, um das neue Wallet-Fragment zu erhalten. Wenn Sie ein benutzerdefiniertes Fragment verwenden, aktualisieren Sie auch diese Konfiguration.
4. Erstellen Sie ein neues Empfangskonto. Wenn Sie einen bestehenden BTCPay-Shop wiederverwenden, löschen Sie dessen alte ZEC-Konfiguration wie unten beschrieben, bevor Sie den neuen UFVK unter **Wallets → ZEC** importieren.
5. Testen Sie eine neue Rechnung, stellen Sie dann Ersatzrechnungen für unbezahlte Bestellungen aus und öffnen Sie den ZEC-Checkout erneut.

Um einen Shop wiederzuverwenden, der noch die alte ZEC-Konfiguration hat, ist die dokumentierte Greenfield-Operation `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. Verwenden Sie sie nach Abschluss der Vorbereitungen für die Umstellung und importieren Sie anschließend den neuen Schlüssel. Sie entfernt die Zahlungsmethodeneinstellung des Shops, während der Rechnungsverlauf erhalten bleibt. Dies ist eine Migrationsmaßnahme, kein normaler Installationsschritt.

Eine an eine alte Adresse gesendete Zahlung erreicht weiterhin die vorherige Wallet. Gleichen Sie sie dort ab; ein Plugin-Upgrade leitet alte Adressen nicht um und überträgt keine Guthaben.

Für Shops, die bereits ein Vorab-Release-Zkool-Backend verwenden, befolgen Sie die separaten Anweisungen der README: Bewahren Sie die Empfangsdatenbank und die Shop-/Kontoidentität. Verifizierte Importe können ihre Adressen behalten, während eine alte Kontonummer und Bezeichnung allein nicht ausreichen, um nachzuweisen, dass das Konto als Watch-only importiert wurde. Stellen Sie die passende Datenbank, Wallet-Daten und das Plugin gemeinsam wieder her, wenn Sie ein Rollback durchführen.

<a id="test-your-zec-payment-flow"></a>

## Eine Zahlung testen

Erstellen Sie eine kleine Rechnung in **ZEC** und bezahlen Sie sie aus einer anderen Wallet. Prüfen Sie Betrag und Adresse, die in der Empfangswallet angezeigte Zahlung sowie den endgültigen Status der BTCPay-Rechnung.

Bei einer Richtlinie für bestätigte Zahlungen wechselt eine Rechnung normalerweise von **New** zu **Processing**, wenn die Zahlung erkannt wird, und anschließend zu **Settled**, wenn der erforderliche Bestätigungsschwellenwert erreicht ist. Eine visuelle Checkout-Animation ersetzt nicht die Prüfung des Rechnungsstatus. Wenn die Zero-Confirmation-Abwicklung aktiviert ist, beweist **Settled** für sich genommen nicht die Aufnahme in einen Block.

Prüfen Sie vor dem Verbinden von Kundenbestellungen auch, wie Ihre Integration eine abgelaufene Rechnung, eine Teilzahlung und doppelte Benachrichtigungen verarbeitet. Ordnen Sie die Bestellung ihrer Rechnung zu und prüfen Sie Zahlungsausnahmen vor der Erfüllung. Siehe die [BTCPay-Rechnungsdokumentation](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## Ihre Website verbinden

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

Erstellen Sie einen auf den Shop beschränkten API-Schlüssel, der Rechnungen erstellen und anzeigen kann. Bewahren Sie ihn in Ihrem Backend auf. Legen Sie ihn nicht in Browser-JavaScript oder auf einer öffentlichen Seite ab. Fügen Sie weitere Berechtigungen nur hinzu, wenn die Integration sie benötigt.

<a id="example-creating-an-invoice-via-api"></a>

Senden Sie eine Rechnungsanfrage an:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

Zum Beispiel:

```json
{
  "amount": "0.01",
  "currency": "ZEC",
  "metadata": {
    "orderId": "order-123"
  },
  "checkout": {
    "paymentMethods": ["ZEC-CHAIN"]
  }
}
```

`ZEC-CHAIN` ist die Kennung der Zahlungsmethode des Plugins. Die Antwort enthält **`id`** und **`checkoutLink`**. Speichern Sie die Rechnungs-ID zusammen mit der Bestellung und leiten Sie den Kunden zu diesem Checkout-Link. Erstellen Sie für jede neue Bestellung eine neue Rechnung; verwenden Sie keine abgeschlossene oder abgelaufene Rechnung als dauerhaften Zahlungsbutton. Siehe die [Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### Zahlungsbenachrichtigungen

Fügen Sie in den Shop-Einstellungen einen Webhook hinzu, damit Ihr Backend Rechnungsereignisse erhält. Eine zuverlässige Polling-Integration kann den Rechnungsstatus auch über die API lesen.

Für eine Webhook-Integration:

- Prüfen Sie den `BTCPay-Sig`-Header mit dem Webhook-Secret und `HMAC-SHA256` des ursprünglichen Request-Body.
- Verarbeiten Sie wiederholte Zustellungen, ohne eine Bestellung zweimal zu erfüllen.
- Verwenden Sie `InvoiceSettled` und prüfen Sie vor der Erfüllung die Rechnung, die erwartete Bestellung, Betrag, Währung und Zahlungsausnahmen. Ein Erkennungsereignis allein reicht nicht aus.
- Halten Sie die Zahlungsverarbeitung vom Browser-Redirect unabhängig; der Kunde kann die Checkout-Seite schließen.

Der [Greenfield-Integrationsleitfaden](https://docs.btcpayserver.org/Developers/api/) behandelt Rechnungsereignisse und die Verarbeitung von Webhooks.

<a id="cms-integration"></a>

### WooCommerce

Verwenden Sie die gepflegte Integration **BTCPay Server für WooCommerce V2**. Öffnen Sie in WordPress **WooCommerce → Settings → BTCPay Settings** und folgen Sie dem Verbindungsassistenten. Der Autorisierungsablauf erstellt den für die Integration erforderlichen API-Schlüssel und Webhook. Aktivieren Sie anschließend das Gateway unter **WooCommerce → Settings → Payments**.

Aktivieren Sie ZEC im verbundenen BTCPay-Shop, geben Sie dann eine Testbestellung auf und prüfen Sie, ob die Zahlung den WooCommerce-Bestellstatus wie vorgesehen ändert. Folgen Sie dem [offiziellen Leitfaden zu WooCommerce V2](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### Buttons und einfache Shops

Verwenden Sie für eine statische Website oder Spendenseite den von BTCPay erzeugten **Pay Button** oder eine **Point of Sale**-App. Diese erstellen Rechnungen für Zahlungen. Öffnen Sie für einen Button **Plugins → Pay Button**, aktivieren Sie wie angewiesen die öffentliche Rechnungserstellung für den Shop und kopieren Sie das erzeugte Formular. Testen Sie den Button oder App-Link mit im Shop aktiviertem ZEC.

Ein gewöhnlicher `/i/{invoiceId}`-Link gehört zu einer Rechnung. Er kann diesem Kunden für diese Zahlung gesendet werden, ist jedoch kein wiederverwendbarer Checkout für jeden Besucher. Siehe [Payment Button](https://docs.btcpayserver.org/Apps/#payment-button) und [Point of Sale](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## Hosting zu Hause

BTCPay kann auf einem Heimserver laufen, wenn dieser verfügbar bleibt, während Kunden zahlen. Ein Cloudflare Tunnel kann die Weboberfläche ohne eingehende Portweiterleitung erreichbar machen. Folgen Sie den [BTCPay-Anweisungen für Cloudflare Tunnel](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) für eine Bereitstellung, die zum Docker-Stack passt.

Für einen manuell verwalteten Tunnel erstellt `cloudflared tunnel login` ein Kontozertifikat; `cloudflared tunnel create` erstellt die `<UUID>.json`-Anmeldedatei des Tunnels. Verwenden Sie in der Konfiguration den tatsächlichen Pfad dieser Datei und erstellen Sie die DNS-Route ausdrücklich. Dies sind unterschiedliche Zugangsdaten und Schritte; siehe den CloudflareLeitfaden für lokale Tunnel von [](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

Cloudflare wird zum Vermittler für den HTTPS-Verkehr der Website. Ein Tunnel kann die Ursprungsadresse vor gewöhnlichen Besuchern verbergen, macht den Checkout jedoch nicht gegenüber Cloudflare anonym. Stellen Sie die BTCPay-Weboberfläche über den Tunnel bereit, nicht den Zkool-GraphQL-Endpunkt oder die Knoten-RPC.

<a id="conclusion"></a>
<a id="resources"></a>

## Dokumentation

- [Zcash-Plugin-2.0.0-Release](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [Plugin-Konfiguration und Migration](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [Offizielle BTCPay-Docker-Bereitstellung](https://github.com/btcpayserver/btcpayserver-docker)
- [Aktuelles Zcash-Docker-Fragment](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Greenfield-API-Referenz](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [BTCPay-Sicherung und -Wiederherstellung](https://docs.btcpayserver.org/Docker/backup-restore/)
