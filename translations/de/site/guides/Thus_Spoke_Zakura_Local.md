<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Thus Spoke Zakura (THS) — Lokale Regtest-Entwicklung

Thus Spoke Zakura (`ths`) ist eine kurzlebige Zcash **Regtest**-Umgebung, in der Zakura, lightwalletd und ein Dashboard mit Wallet-Anbindung laufen. Damit lassen sich Wallets, Anwendungen und das Protokollverhalten (einschließlich NU7) am schnellsten auf dem eigenen Rechner testen.

**v0.5.0** (25. November 2026) macht die native Laufzeitumgebung zum Standard und ergänzt flexible Steuerungsmöglichkeiten für das Mining, eine konfigurierbare Aktivierungshöhe für NU7, neue CLI-Tools und die Testintegration für Node.js.

> **Warnung**: Nur für Regtest. Test-Coins haben keinen Wert und die Entwicklungsschlüssel sind öffentlich. Sende niemals echtes Guthaben an eine Adresse, die von dieser Umgebung erzeugt wurde.

---

## Schnellstart

Unter macOS 12+ oder Linux mit glibc 2.35+ (Intel oder ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

Der Start kann einige Minuten dauern. Wenn `ths` meldet, dass die Instanz bereit ist, wird das Dashboard geöffnet. Lass das Terminal geöffnet, solange du die Umgebung verwendest.

Konto 1 beginnt mit 5 Ironwood ZEC. Über das Dashboard oder die CLI kannst du andere Konten mit Guthaben versorgen und Zahlungen senden.

---

## Mining-Steuerung

v0.5.0 bietet mehrere Möglichkeiten, die Blockproduktion zu steuern:

| Modus | Befehl | Anwendungsfall |
|------|---------|----------|
| Manuell | Standard oder `--no-auto-mine` | Genau festlegen, wann Blöcke erzeugt werden |
| Festes Intervall | `ths start --block-time <SECONDS>` | Gleichmäßige Blockzeiten simulieren |
| Durch Mempool ausgelöst | `ths start --mine-on-mempool` | Sofort minen, sobald eine Transaktion erscheint |
| Automatisches Mining deaktivieren | `--no-auto-mine` | Vollständige manuelle Steuerung |

Beispiel für ein Blockintervall von 10 Sekunden:

```bash
ths start --block-time 10
```

---

## Konfigurierbare NU7-Aktivierung

Du kannst die Blockhöhe festlegen, bei der NU7 aktiviert wird:

```bash
ths start --nu7-height 100
```

Die gewählte Höhe wird auf der Netzwerkseite des Dashboards angezeigt. Das ist nützlich, um das Wallet- und Protokollverhalten sowohl vor als auch nach der Aktivierung von NU7 auf einer privaten Chain zu testen.

---

## RPC-Abfragen

Frage den Zakura-Knoten direkt ab:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (oder `--env`) gibt die lokale API-, Zakura-RPC- und lightwalletd-Adressen für die laufende Instanz aus.

---

## Weitere nützliche CLI-Befehle

- `ths completions` — Shell-Vervollständigungen erzeugen
- `ths wallet send --to-address <ADDRESS>` — an eine externe Adresse senden
- `ths wallet quote` — ein Zahlungsangebot einholen
- `ths reorg --depth 3` / `ths rollback --depth 3` — Reorganisationen der Chain testen

---

## Node.js-Tests

Mit dem Paket `@zcashlabs/thsjs` (aus dem Quellcode verfügbar) kannst du isolierte THS-Netzwerke aus Node.js-Tests starten und stoppen. Das ist nützlich für automatisierte Integrationstests, die eine saubere Regtest-Chain benötigen.

Einzelheiten zur Verwendung findest du im Repository: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Docker-Alternative

In v0.5.0 ist die native Laufzeitumgebung der Standard. So verwendest du stattdessen Docker:

```bash
ths start --docker
```

---

## Verwandte Themen

- [Zakura-Knoten](/zcash-tech/zakura-node)
- [Thus Spoke Zakura auf Akash](/guides/thus-spoke-zakura-akash) (Cloud-Bereitstellung)
- [Zcash-Knoten: RPC und Indexierung](/guides/zcash-node-rpc-and-indexing)
- Offizielles Buch und Dokumentation: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Website: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
