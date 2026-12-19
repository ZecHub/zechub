<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Designs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Diseños poscuánticos

## En resumen

- El sitio [Post-Quantum Zcash](https://zcash.github.io/pqzcash/) es un centro público de investigación que recopila diseños candidatos para que los protocolos Zcash blindados sean seguros frente a la computación cuántica.
- Documenta y compara sistemas de pruebas y esquemas de compromisos (incluido el trabajo relacionado con Ragu y el Proyecto Tachyon).
- Entre los principales candidatos están **Kishu**, basado en retículas, y **Hinoki** y **Tanuki**, basados en hashes. Hinoki tiene un prototipo; los demás son actualmente modelos de rendimiento.
- Aún no se ha tomado ninguna decisión de adopción. Cualquier cambio requeriría consenso de la comunidad, una ZIP y una actualización de red.
- Este trabajo complementa las medidas que ya están en marcha: notas recuperables cuánticamente en Ironwood (ZIP 2005) y firmas transparentes poscuánticas mediante Bonsai (NU8).

## Qué es

[Post-Quantum Zcash](https://zcash.github.io/pqzcash/) comenzó como documentación de una propuesta de Daira-Emma Hopwood y se ha convertido en un centro de investigación que reúne a varias organizaciones. El documento principal es el libro publicado a partir del repositorio. Los modelos, datos y notas complementarios están junto a él.

El sitio deja claro que se trata de investigación y análisis. No todos los candidatos pueden implementarse en la práctica, y las ventajas y desventajas podrían cambiar a medida que evolucione el conocimiento sobre las vulnerabilidades del logaritmo discreto. Está previsto incluir en el futuro la verificación formal de las afirmaciones sobre estos diseños.

Repositorio de código fuente: [github.com/zcash/pqzcash](https://github.com/zcash/pqzcash)

## Principales candidatos

Actualmente se destacan tres variantes de sistemas de pruebas:

- **Kishu** — basado en retículas
- **Hinoki** — basado en hashes (existe una implementación prototipo)
- **Tanuki** — basado en hashes (solo hay modelos de rendimiento)

El libro también examina esquemas de compromisos adecuados para construcciones como Ragu (el esquema de datos con pruebas asociadas al Proyecto Tachyon) y compara opciones basadas en retículas y en hashes con la base pre cuántica actual.

## Cómo encaja en la hoja de ruta

La transición poscuántica de Zcash se llevará a cabo por etapas:

1. **Ya está activa** — Ironwood (NU6.3) introdujo notas recuperables cuánticamente (ZIP 2005). Estas ofrecen a quienes tienen notas en el pool Ironwood una vía de recuperación si las hipótesis sobre las curvas elípticas dejan de ser seguras. Esto ofrece recuperabilidad, no seguridad poscuántica completa.
2. **Próximamente** — Bonsai ofrece firmas poscuánticas (basadas en hashes) para direcciones transparentes, con lanzamiento previsto para NU8.
3. **A más largo plazo** — Construcciones blindadas totalmente poscuánticas (pruebas, firmas y compromisos resistentes a adversarios cuánticos). Los diseños documentados en Post-Quantum Zcash abordan esta etapa.

Entre los proyectos relacionados están el Proyecto Tachyon (escalabilidad con privacidad poscuántica como efecto secundario) y Epoch (investigación de criptografía poscuántica de alta seguridad en Shielded Labs).

## Páginas relacionadas

- [Seguridad poscuántica en Zcash](/zcash-tech/post-quantum-security)
- [¿Es Zcash poscuántico?](/zcash-tech/is-zcash-post-quantum)
- [Bonsai](/zcash-tech/bonsai)
- [Proyecto Tachyon](/zcash-tech/project-tachyon)
- [Ironwood](/zcash-tech/ironwood)
- [Halo](/zcash-tech/halo)

## Enlaces externos

- [Libro Post-Quantum Zcash](https://zcash.github.io/pqzcash/)
- [Repositorio pqzcash](https://github.com/zcash/pqzcash)
- [ZIP 2005](https://zips.z.cash/zip-2005) (recuperabilidad cuántica)
- [Bonsai](https://bonsai.zakura.com/)
- [Proyecto Tachyon](https://tachyon.z.cash/)
