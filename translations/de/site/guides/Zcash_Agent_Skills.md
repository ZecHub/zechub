<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Zcash Agent Skills: Aktuelles Zcash Wissen für KI-Programmieragenten

[zcash-skills](https://github.com/zcashlabs/zcash-skills) ist eine Open-Source-Sammlung von Agent Skills, veröffentlicht von [Zcash Labs](/zcash-organizations/zcash-labs). Ein Skill ist eine `SKILL.md`-Datei, die ein KI-Programmieragent liest, bevor er eine Aufgabe bearbeitet, ergänzt durch ausführlichere Referenznotizen. Diese Sammlung gibt es, weil die meisten Modelle eine ältere Zcash gelernt haben: In ihren eigenen Worten: „`zcashd` ist veraltet, der Orchard-Pool wurde bei NU6.3 zugunsten von Ironwood geschlossen, und der Entwickler-Stack besteht aus Zakura + lightwalletd/Zaino + den `librustzcash`/`zakura-*`-Crates.“

Diese Seite fasst zusammen, welche Themen die Skills abdecken, wie man sie installiert und wie weit man ihnen vertrauen kann. Sie orientiert sich am Stand des Repositorys von Ende November 2026 (Skills zuletzt am 26. November 2026 überprüft). Das [README](https://github.com/zcashlabs/zcash-skills#readme) des Projekts ist die maßgebliche Referenz.

## Kurzfassung

- **14 Skills in zwei Gruppen.** Acht allgemeine Skills (Wallets, Zahlungen, Light Clients, Protokollregeln, der Zakura-Knoten, das zcash.js-SDK, die Migration von Sprout und ein Router, der den passenden Skill auswählt) sowie sechs für die Arbeit innerhalb des Regtest-Stacks von [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura).
- **Den gesamten Ordner installieren.** Die Skills verweisen aufeinander. Wenn man nur einige davon kopiert, funktioniert das Routing nicht mehr.
- **Fakten werden in einer Tabelle nachverfolgt.** Versions- und datumsabhängige Angaben stehen in [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md); ein Prüfer und ein nächtlicher Job markieren Skill-Texte, die davon abweichen.
- **Vor der Verwendung die Daten prüfen.** Das Skills-Repository hat seine Fakten zuletzt am 26. November 2026 überprüft und hält nun korrekt fest, dass NU7 live ist. NU7 wurde am 6. November 2026 bei Block 3,543,405 auf Mainnet aktiviert (siehe [NU7](/zcash-tech/nu7)). Image-Tags und Paketversionen können sich weiterhin ändern. Alles, was von einer Blockhöhe oder Version abhängt, sollte erneut geprüft werden.
- **MIT-lizenziert.** Der Standardbranch ist `add-initial-skills`, nicht `main`.

## Die Skills

| Skill | Abdeckung |
|:--|:--|
| `zcash` | Der Ausgangspunkt, wenn eine Aufgabe die Grenzen zwischen Wallet, Zahlung, Light Client, Knoten oder Protokoll überschreitet oder unklar ist, welche Schicht dafür zuständig ist |
| `zcash-wallet` | Konten, Seeds, Schlüssel, Viewing Keys, Unified Addresses, Empfängerauswahl und Zahlungsanforderungen nach ZIP 321 |
| `zcash-payments` | Zahlungen erstellen, signieren, senden, erneut versuchen und nachverfolgen: Eingabeauswahl, Gebühren nach ZIP 317, Memos, Ablauf und Bestätigung |
| `zcash-light-client` | Synchronisierung mit kompakten Blöcken, Geburtstage, Erkennung von Notes, Commitment-Bäume, Reorgs und Wiederherstellung von Wallets anhand von lightwalletd oder Zaino |
| `zcash-protocol` | Konsensregeln, Aktivierung von Netzwerk-Upgrades, Transaktionsformate (v5/v6), Verifikation von Beweisen und Validierung durch Knoten |
| `zcashjs` | Das [`@zcashlabs/zcash.js`](/guides/zcash-js)-SDK auf Node.js und in Browsern: Chain-Abfragen, lokale Wallets, Senden, Shielding und Signieren mit PCZT |
| `zakura` | Den [Zakura](/zcash-tech/zakura-node)-Full-Node betreiben oder integrieren: zcashd-Kompatibilitätsmodus, Pruning und Snapshots, Regtest sowie der experimentelle P2P-v2-Stack |
| `sprout-rescue` | Alte Sprout-Guthaben mit dem Migrationstool von zcashd verschieben (`z_setmigration`, `z_getmigrationstatus`) und die Abwägung durch die Offenlegung transparenter Daten (siehe [Sprout](/zcash-tech/sprout)) |
| `ths` und fünf `ths-*`-Skills | Änderungen innerhalb des Thus Spoke Zakura-Repositorys: der `ths`-Launcher, der Wallet-Server, das Dashboard, die Live-Docker-Verifikation und Releases |

Die `zcash-*`-Skills sind so geschrieben, dass sie mit dem Knoten oder der Bibliothek funktionieren, die ein Projekt verwendet. Die `ths-*`-Skills beschreiben ein einzelnes Repository. Das Projekt weist Agenten an, ihr Verhalten anhand der dortigen `AGENTS.md` und des Quellcodes zu überprüfen.

Jeder Skill nennt Regeln, bei denen Agenten häufig Fehler machen. Einige Beispiele aus den allgemeinen Skills: Beträge als ganzzahlige Zatoshis speichern und ZEC nur für die Anzeige formatieren; einen Sendevorgang mit Zeitüberschreitung als unbekanntes Ergebnis behandeln, das abgeglichen werden muss, statt blind erneut zu senden; eine Zahlungsanforderung nach ZIP 321 mit einem unbekannten Parameter `req-` als ungültig behandeln; die übliche Gebühr nach ZIP 317 ist Wallet-Richtlinie und keine Konsensregel.

## Installation

Das Repository klonen und den gesamten Ordner `skills/` in das Skills-Verzeichnis des Agenten kopieren. Das README nennt zwei Zielverzeichnisse:

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

Wenn ein Agent stattdessen eine URL einliest, verweise ihn auf [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md). Diese Stammdatei verweist auf die einzelnen Skills; sie dient als Einstiegspunkt und ist selbst kein Skill. Dieselbe Skill-Sammlung kann unter [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/) durchsucht werden.

Um die Skills mit einem echten Stack auszuprobieren, starte [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura), die temporäre Regtest-Umgebung mit Knoten, Light-Wallet-Server, Dashboard, Faucet und Entwicklungs-Wallet, auf die mehrere Skills ausgerichtet sind. Der ZecHub-Leitfaden zu [Thus Spoke Zakura auf Akash](/guides/thus-spoke-zakura-akash) zeigt eine Möglichkeit, die Umgebung zu hosten.

## Wie die Fakten aktuell gehalten werden

Angaben, die veralten können, etwa Upgrade-Höhen, Branch-IDs, Image-Tags und Paketversionen, werden in einer einzigen Tabelle, `docs/versioned-facts.md`, festgehalten. Jede Angabe hat einen Wert, ein „verified“-Datum und eine Quelle. `python3 docs/check-facts.py` meldet alle Skill-Texte, die der Tabelle widersprechen, und `--upstream` vergleicht die Tabelle außerdem mit den darin genannten Upstream-Quellen. Ein nächtlicher Drift-Workflow schlägt bei beiden Arten von Abweichungen fehl. Seit dem 5. November 2026 akzeptiert der Prüfer GitHub-Quellen nur von offiziellen Zcash-Organisationen.

Damit lassen sich Skill-Texte erkennen, die der Tabelle widersprechen, nicht aber eine Tabelle, die gegenüber dem Netzwerk veraltet ist. Das Skills-Repository hat seine Fakten zuletzt am 26. November 2026 überprüft und hält nun fest, dass NU7 auf Mainnet live ist. Frühere Versionen der Tabelle bezeichneten NU7 noch als Entwurf und fixierten das Thus Spoke-Zakura-Knoten-Image auf `zakuracore/zakura:1.7.0` (Zakura hat seitdem Version 1.8.x veröffentlicht). Prüfe alle Angaben zu Höhen, Versionen oder Upgrades anhand der Seiten [NU7](/zcash-tech/nu7), [Zakura Node](/zcash-tech/zakura-node) und [Netzwerk-Upgrades](/start-here/network-upgrades) oder anhand der ZIPs, bevor du danach handelst.

## Evaluierungen

Das Repository enthält [Agenten-Evaluierungen](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md), die vom Faktenprüfer unabhängig sind. Es gibt drei Aufgaben zur Untersuchung des Quellcodes von Thus Spoke Zakura, jeweils mit vier Prüfkriterien, sowie siebzehn Routing-Anfragen (zehn, bei denen ein bestimmter Skill ausgewählt werden sollte, und sieben ähnliche Fälle, bei denen dies nicht der Fall sein sollte). Jede Aufgabe wird zweimal mit demselben fixierten Quellstand ausgeführt: einmal mit den infrage kommenden Skills und einmal ohne. Dafür werden frische, schreibgeschützte `codex exec`-Sitzungen mit identischen Modelleinstellungen verwendet. Das README bezeichnet dies als „explizite Ablation mit Skill-Ladung, keinen nativen Test automatischer Aufrufe“: Gemessen wird, ob die Skills nach dem Laden helfen, nicht ob ein Agent sie selbst findet.

## Grenzen

- **Sie dienen als Leitfaden, nicht als Spezifikation.** Die [Protokollspezifikation](https://zips.z.cash/protocol/protocol.pdf) und die [ZIPs](https://zips.z.cash) bleiben maßgeblich. Die Stamm-`SKILL.md` warnt Agenten ausdrücklich, dass ein ZIP-Entwurf, eine Wallet-Konvention und eine Konsensregel unterschiedliches Gewicht haben.
- **Eine Momentaufnahme.** Lies die „verified“-Daten in der Faktentabelle. Ein Skill, der für eine Version stimmt, kann nach dem nächsten Netzwerk-Upgrade falsch sein.
- **Absichtlich eng gefasst.** Sechs der vierzehn Skills sind spezifisch für Thus Spoke Zakura. Projekte auf Basis von Zebra, Zallet oder den mobilen SDKs erhalten nur die allgemeinen Skills.

## Verlauf

Die Skills `zcash-*` und `ths-*` basieren auf [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills) und wurden anhand des aktuellen Thus Spoke-Quellcodes Zakura aktualisiert. Zcash Labs erstellte das Repository am 30. September 2026, fügte im Oktober die Skills `zcashjs` und `sprout-rescue` hinzu und hat einen offenen Pull Request für einen ShieldedScan-Explorer-Skill.

## Verwandte Seiten

- [Zcash Labs](/zcash-organizations/zcash-labs): die Organisation hinter den Skills, zcash.js und Thus Spoke Zakura.
- [Zcash JS-Entwicklerleitfaden](/guides/zcash-js): das SDK, das der Skill `zcashjs` abdeckt.
- [Thus Spoke Zakura auf Akash](/guides/thus-spoke-zakura-akash): Hosting des Regtest-Stacks, den die Skills `ths-*` beschreiben.
- [Zakura Node](/zcash-tech/zakura-node): der Full Node, den der Skill `zakura` abdeckt.
- [Entwicklerressourcen](/start-here/developer-resources): die umfassendere Übersicht über Zcash-Entwicklerwerkzeuge.

## Ressourcen

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (Repository)
- [Skill-Indexseite](https://zcashlabs.github.io/zcash-skills/)
- [Versionierte Faktentabelle](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [Agenten-Evaluierungen](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**Zuletzt aktualisiert:** November 2026
