<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Designs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Seite bearbeiten"/>
</a>

# Post-Quantum-Designs

## Kurzfassung

- Die Website [Post-Quantum Zcash](https://zcash.github.io/pqzcash/) ist eine öffentliche Forschungsplattform für Kandidatendesigns, die Zcash Shielded-Protokolle quantensicher machen würden.
- Sie dokumentiert und vergleicht Beweissysteme und Commitment-Schemata (einschließlich Arbeiten zu Ragu und Projekt Tachyon).
- Zu den führenden Kandidaten gehören das gitterbasierte **Kishu** und die hashbasierten **Hinoki** und **Tanuki**. Für Hinoki gibt es einen Prototyp; die anderen sind derzeit Leistungsmodelle.
- Es wurde noch keine Entscheidung über eine Einführung getroffen. Jede Änderung würde einen Konsens der Community, ein ZIP und ein Netzwerk-Upgrade erfordern.
- Diese Arbeit ergänzt bereits laufende Schritte: quantenwiederherstellbare Notes in Ironwood (ZIP 2005) und quantensichere transparente Signaturen über Bonsai (NU8).

## Was es ist

[Post-Quantum Zcash](https://zcash.github.io/pqzcash/) begann als Dokumentation eines Vorschlags von Daira-Emma Hopwood und hat sich zu einer organisationsübergreifenden Forschungsplattform entwickelt. Das Hauptdokument ist das aus dem Repository veröffentlichte Buch. Unterstützende Modelle, Daten und Notizen befinden sich ebenfalls dort.

Die Website stellt klar, dass es sich um Forschung und Analyse handelt. Nicht jeder Kandidat lässt sich praktisch einsetzen, und die Abwägungen können sich mit wachsendem Wissen über Schwachstellen diskreter Logarithmen verschieben. Eine formale Verifizierung der Aussagen zu den Designs ist für eine künftige Aufnahme vorgesehen.

Quell-Repository: [github.com/zcash/pqzcash](https://github.com/zcash/pqzcash)

## Führende Kandidaten

Drei Varianten des Beweissystems werden derzeit hervorgehoben:

- **Kishu** — gitterbasiert
- **Hinoki** — hashbasiert (es gibt eine Prototypimplementierung)
- **Tanuki** — hashbasiert (nur Leistungsmodelle)

Das Buch untersucht außerdem Commitment-Schemata, die sich für Konstruktionen wie Ragu eignen (das mit Projekt Tachyon verbundene Proof-Carrying-Data-Schema), und vergleicht gitterbasierte und hashbasierte Optionen mit der aktuellen präquanten Baseline.

## Einordnung in die Roadmap

Der Übergang von Zcash zu quantensicherer Kryptografie erfolgt schrittweise:

1. **Bereits aktiv** — Ironwood (NU6.3) führte quantenwiederherstellbare Notes ein (ZIP 2005). Dadurch erhalten Inhaber von Notes im Ironwood-Pool einen Wiederherstellungspfad, falls die Annahmen zu elliptischen Kurven unsicher werden. Das ermöglicht Wiederherstellbarkeit, aber keine vollständige quantensichere Sicherheit.
2. **Demnächst** — Bonsai stellt quantensichere (hashbasierte) Signaturen für transparente Adressen bereit; die Einführung ist für NU8 geplant.
3. **Längerfristig** — Vollständig quantensichere Shielded-Konstruktionen (Beweise, Signaturen und Commitments, die Quantenangriffen widerstehen). Die unter Post-Quantum Zcash dokumentierten Designs betreffen diese Phase.

Zu den verwandten Vorhaben gehören Projekt Tachyon (Skalierung mit quantensicherer Privatsphäre als Nebeneffekt) und Epoch (Forschung zu quantensicherer Kryptografie mit hohen Sicherheitsanforderungen bei Shielded Labs).

## Verwandte Seiten

- [Quantensicherheit in Zcash](/zcash-tech/post-quantum-security)
- [Ist Zcash quantensicher?](/zcash-tech/is-zcash-post-quantum)
- [Bonsai](/zcash-tech/bonsai)
- [Projekt Tachyon](/zcash-tech/project-tachyon)
- [Ironwood](/zcash-tech/ironwood)
- [Halo](/zcash-tech/halo)

## Externe Links

- [Das Post-Quantum-Zcash-Buch](https://zcash.github.io/pqzcash/)
- [pqzcash-Repository](https://github.com/zcash/pqzcash)
- [ZIP 2005](https://zips.z.cash/zip-2005) (Quantenwiederherstellbarkeit)
- [Bonsai](https://bonsai.zakura.com/)
- [Projekt Tachyon](https://tachyon.z.cash/)
