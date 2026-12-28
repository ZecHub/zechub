# Shielded Labs

**Shielded Labs** es una organización independiente financiada mediante donaciones y con sede en Suiza que aporta capacidad de ingeniería e investigación a Zcash. Su misión declarada es crear dinero privado imparable que fomente la libertad humana y la soberanía individual, centrándose en la sostenibilidad, la seguridad y la escalabilidad de la red.

<OrgLinks items='[{"label": "Website", "href": "https://shieldedlabs.net/"}, {"label": "Projects", "href": "https://shieldedlabs.net/projects/"}, {"label": "Team", "href": "https://shieldedlabs.net/team/"}, {"label": "GitHub", "href": "https://github.com/ShieldedLabs"}]' />

## En resumen

| | |
|---|---|
| **Con sede en** | Suiza, fundada como asociación suiza |
| **Financiación** | Donaciones de titulares y simpatizantes de Zcash |
| **Fondo de desarrollo** | Opera de forma independiente del Fondo de Desarrollo y de las recompensas por bloque |
| **Relación con otras entidades** | No forma parte de Electric Coin Company, Zcash Foundation ni Zcash Community Grants |
| **Enfoque** | Investigación e ingeniería del proPro, en lugar de productos para consumidores |

## Proyectos

| Proyecto | Qué es |
|---|---|
| [Mecanismo de sostenibilidad de la red](https://shieldedlabs.net/nsm/) | Cambios proPro para respaldar la sostenibilidad a largo plazo del límite de suministro de 21 millones de ZEC de Zcash, incluidos los quemados voluntarios, una curva de emisión más gradual y la quema de comisiones, descritos en los ZIPZIP 233, 234 y 235 |
| [Enlace cruzado](https://shieldedlabs.net/crosslink-faq/) | Una actualización de consenso híbrida propuesta que añade finalidad mediante prueba de participación a la producción de bloques de Zcash con prueba de trabajo. Véase [Protocolo Crosslink](/zcash-tech/crosslink-protocol) |
| [Tarifas dinámicas](https://shieldedlabs.net/fees/) | Trabajo sobre comisiones de transacción determinadas por el mercado y basadas en transacciones comparables |
| [Cero](https://shieldedlabs.net/zero/) | Un conjunto de software de infraestructura de código abierto Zcash para exchanges, pools de minería, proveedores de billeteras y otras organizaciones |
| [Ironwood](https://shieldedlabs.net/ironwood/) | La actualización de la red y el nuevo pool blindado que restauraron la solidez verificable del suministro circulante tras la vulnerabilidad Orchard |
| [Época](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) | Investigación e ingeniería para desarrollar criptografía poscuántica de alta garantía para Zcash |

Shielded Labs también brinda apoyo a operadores de nodos mediante infraestructura de larga duración y asistencia de nivel empresarial.

## Epoch

Epoch se anunció el 1 de octubre de 2026. Su objetivo es desarrollar criptografía de alta garantía lista para producción que siga siendo segura a medida que cambien las capacidades de los atacantes, incluidos los ordenadores cuánticos, los ataques asistidos por IA y los adversarios estatales. Utiliza verificación formal para demostrar que las implementaciones coinciden con el diseño criptográfico.

Está dirigido por tres criptógrafos:

- **Ulrich Haböck**, criptógrafo jefe. Anteriormente fue criptógrafo en StarkWare y criptógrafo aplicado en Polygon Labs (Polygon Zero).
- **Luke Edwards**, ingeniero de criptografía. Anteriormente formó parte del equipo de ingeniería de criptografía de Aztec desde 2022, más recientemente como responsable técnico.
- **Suyash Bagad**, ingeniero de criptografía. Anteriormente trabajó en Aztec, donde colaboró en la biblioteca criptográfica Barretenberg y en la familia de sistemas de prueba PLONK.

La fase 1 consiste en investigación y diseño: examinar la investigación existente, evaluar construcciones candidatas frente a los requisitos de seguridad y rendimiento de Zcash y redactar una propuesta concreta de diseño poscuántico, en coordinación con [Proyecto Tachyon](/zcash-tech/project-tachyon) y otras iniciativas. El objetivo es tener una implementación lista para producción para finales de 2027 que pueda servir de base para una futura actualización de la red. Shielded Labs afirma que debería ofrecer al menos 128 bits de seguridad, basarse en supuestos mínimos y bien comprendidos, y contar con verificación formal.

## Ironwood

En 2026, el investigador de seguridad Taylor Hornby, de Shielded Labs, descubrió una vulnerabilidad crítica de falsificación en el pool blindado Orchard. Se corrigió mediante una actualización de emergencia de la red dirigida por ZODL.

[Ironwood](/zcash-tech/ironwood) restauró entonces la confianza independiente en el suministro circulante. Crea un nuevo pool blindado que utiliza el circuito Orchard corregido y sella el pool Orchard original, de modo que los fondos solo puedan salir de él a través del mecanismo de control de flujo existente de Zcash. Tachyon, de Valar Group, y ZODL ayudaron a definir la arquitectura, redactaron las reglas de consenso y realizaron la verificación formal del proyecto Pro. Zcash Foundation implementó Ironwood en Zebra. Shielded Labs participó en el descubrimiento y la corrección de la vulnerabilidad, en el diseño y la revisión de la solución y en la preparación del ecosistema para la activación.

## Información de gobernanza

Shielded Labs publica un [página de gobernanza](https://shieldedlabs.net/governance/) que registra las consultas sobre el protocolo, la participación de ZCAP, la financiación dirigida por los titulares de monedas y las billeteras que permiten votar.

Zcash no utiliza gobernanza automática en cadena para los cambios del protocolo. Las consultas y las aportaciones de la comunidad son señales consultivas que alimentan un proceso de consenso aproximado, y la página de Shielded Labs busca facilitar el seguimiento y la verificación de esas señales. Véanse [Votación de los tenedores de monedas protegidas](/zcash-tech/shielded-coinholder-voting) y [Descripción general de financiación y gobernanza](/zcash-community/zcash-governance).

## Financiación

Shielded Labs se financia mediante donaciones. Se han hecho públicas dos donaciones:

- El 20 de enero de 2026, Tyler y Cameron Winklevoss donaron 3,221 ZEC, aproximadamente USD 1.2 millones en ese momento, para apoyar el Mecanismo de Sostenibilidad de la Red, Crosslink y las Comisiones Dinámicas. Fue su segunda donación; la primera, en 2023, ayudó a formar el equipo de Crosslink ([The Block](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492)).
- El 6 de febrero de 2026, Vitalik Buterin hizo una segunda donación a Crosslink para ayudar a que pasara de prototipo a una red de pruebas persistente con incentivos y, después, avanzar hacia la preparación para producción.

## Cómo trabaja con otras entidades

Shielded Labs establece sus propias prioridades, sigue el proceso de ZIP y afirma que trabaja estrechamente con ZODL y Zcash Foundation.

## Páginas relacionadas

- [Protocolo Crosslink](/zcash-tech/crosslink-protocol): el diseño de finalidad mediante prueba de participación en el que trabaja Shielded Labs
- [Ironwood](/zcash-tech/ironwood): la actualización que restauró el suministro circulante
- [Proyecto Tachyon](/zcash-tech/project-tachyon): la iniciativa de escalabilidad que coordina Epoch
- [ZODL](/zcash-organizations/zodl) y [Fundación Zcash](/zcash-organizations/zcash-foundation): organizaciones con las que trabaja Shielded Labs
- [Obscura Labs](/zcash-organizations/obscura-labs): una organización independiente de Nigeria cuyo anuncio agradece el apoyo de Shielded Labs

## Fuentes

- [Shielded Labs: proyectos](https://shieldedlabs.net/projects/), [Época](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) y [Madera de hierro](https://shieldedlabs.net/ironwood/)
- [Shielded Labs: una organización independiente no estadounidense](https://forum.zcashcommunity.com/t/shielded-labs-an-independent-non-us-organization/43855), Foro de la comunidad Zcash
- [Los gemelos Winklevoss donan 1,2 millones de dólares en ZEC para apoyar el desarrollo independiente de Zcash](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492), The Block