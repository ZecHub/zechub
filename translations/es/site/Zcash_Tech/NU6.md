<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU6.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU6

NU6 se activó en la red principal de Zcash en el bloque 2,726,400 (23 de noviembre de 2024 UTC).

> **Registro histórico.** Esta página describe NU6 tal como era cuando se activó el 23 de noviembre de 2024. Las actualizaciones posteriores de la red pueden haber cambiado estas reglas. Para consultar el estado actual, véase [Actualizaciones de la red](/start-here/network-upgrades).

NU6 es una Zcash [actualización de la red](../start-here/network-upgrades), desplegada por [ZIP 253](https://zips.z.cash/zip-0253), que se activó en la red principal en noviembre de 2024 en el bloque 2,726,400. Es una actualización monetaria y de [financiación del desarrollo](../start-here/development-fund): mantuvo una parte del subsidio por bloque destinada al desarrollo después del halving de noviembre de 2024, estableció una reserva dentro del protocolo para usos futuros decididos por la comunidad y endureció la forma de contabilizar el nuevo ZEC. Tanto Electric Coin Company como Zcash Foundation respaldaron NU6.

## En resumen

| | |
|---|---|
| **Activación** | Bloque 2,726,400 de la red principal, 23 de noviembre de 2024 (UTC) |
| **Desplegada por** | [ZIP 253](https://zips.z.cash/zip-0253) |
| **ID de la rama de consenso** | c8e71055 |
| **Financiamiento del desarrollo** | 20% del subsidio por bloque, dividido en 8% para Zcash Community Grants y 12% para la caja de resguardo del Fondo de Desarrollo Diferido ([ZIP 1015](https://zips.z.cash/zip-1015), [ZIP 2001](https://zips.z.cash/zip-2001)) |
| **Contabilidad de la oferta** | Coinbase debe cuadrar exactamente, por lo que no se puede quemar ningún ZEC por reclamar menos de lo debido ([ZIP 236](https://zips.z.cash/zip-0236)) |
| **Respaldada por** | Electric Coin Company y Zcash Foundation |
| **Reemplazada por** | El modelo de NU6.1 (ZIP 1016), el 24 de noviembre de 2025 |

## Por qué es importante

Se había programado que el [Fondo de Desarrollo](../zcash-tech/canopy) de Zcash terminara alrededor del halving de noviembre de 2024, el segundo de su historia. NU6 mantuvo ese financiamiento, pero en lugar de entregar todas las monedas a destinatarios fijos, reservó una parte dentro del protocolo para que la comunidad pudiera decidir más adelante qué hacer con ella. También cerró una brecha contable que había pasado inadvertida, de modo que ahora se puede predecir con exactitud la cantidad total de ZEC que existirá.

## Analogía visual

Imagina NU6 como un hogar que ha estado pagando una asignación fija a sus constructores y sabe que el último pago está programado para una fecha determinada. En lugar de dejar de pagar, NU6 divide la asignación: una parte sigue yendo al comité de subvenciones comunitarias, y otra va a una caja fuerte familiar para la que todavía no se ha anunciado ninguna combinación. La caja fuerte mantiene el dinero reservado hasta que, más adelante, el hogar acuerde las reglas para abrirla: ese acuerdo es NU6.1.
## Qué cambió NU6

NU6 siguió destinando el 20% del subsidio de bloque a la financiación del desarrollo después de la reducción a la mitad de noviembre de 2024, una regla definida en [ZIP 1015](https://zips.z.cash/zip-1015). Dividió ese 20% de dos maneras.

1. El 8% del subsidio de bloque se destina a Zcash Community Grants (ZCG), que financia el trabajo de la comunidad y para ella.
2. El 12% se deposita en una nueva caja de bloqueo en el protocolo, reservada para un uso futuro que decidirá la comunidad.

El resto del subsidio de bloque, más las comisiones por transacción, se destina a los mineros que protegen la red. NU6 también actualizó las reglas existentes sobre los flujos de financiación y el fondo de desarrollo (ZIP 207 y ZIP 214) para adaptarlas a esta nueva estructura.

![Reparto del fondo de desarrollo de NU6: el 20 por ciento del subsidio por bloque se destina al desarrollo, con un 8 por ciento para Zcash Community Grants y un 12 por ciento a la bóveda del fondo de desarrollo diferido](/content-images/nu6-dev-fund-split-08bc73e317.webp)

## La caja de bloqueo diferida

La participación del 12% es la nueva idea de NU6. En lugar de pagarse a una dirección receptora, ese valor se deposita directamente en un fondo del protocolo llamado Caja de bloqueo del fondo de desarrollo diferido, definida en [ZIP 2001](https://zips.z.cash/zip-2001).

1. La caja de bloqueo es un nuevo tipo de flujo de financiación (DEFERRED_POOL), en el que el valor de la recompensa de bloque entra en el propio protocolo, no se destina a una persona u organización.
2. La red lo registra como su propio saldo de un pool de valor de la cadena, de la misma manera que registra los saldos de los pools protegidos.
3. NU6 creó la caja de bloqueo deliberadamente, pero dejó abierta la pregunta difícil: ¿quién controla esos fondos y cómo se liberan?

Esa pregunta se respondió más adelante con [NU6.1](../zcash-tech/nu6-1), que estableció la gobernanza: mantuvo el flujo del 8% del subsidio de bloque a Zcash Community Grants y dirigió un flujo del 12% a un fondo controlado por los titulares de monedas y financiado inicialmente por la caja de bloqueo.

## Cuadrar las cuentas

NU6 también cerró una brecha contable en la forma de crear nuevo ZEC, definida en [ZIP 236](https://zips.z.cash/zip-0236). Las transacciones Coinbase son las transacciones especiales que pagan el nuevo ZEC y las comisiones de cada bloque.

1. Antes de NU6, una transacción coinbase solo tenía que no reclamar más de lo que le correspondía. Un minero podía reclamar menos que el subsidio completo, lo que quemaba silenciosamente ese ZEC.
2. Después de NU6, una transacción coinbase debe cuadrar exactamente: el valor total de salida debe ser igual al subsidio del minero más las comisiones, ni más ni menos.
3. Como los mineros ya no pueden reclamar menos de lo que les corresponde y quemar accidentalmente ZEC, ahora se puede predecir con exactitud la cantidad total de ZEC que existirá.

![La transacción coinbase antes y después de NU6: antes, podía reclamar una cantidad inferior y quemar ZEC, por lo que la oferta no era exactamente predecible. Después, debe cuadrar exactamente, de modo que la emisión sea exactamente predecible.](/content-images/nu6-coinbase-balance-0fa2394799.webp)
## Cómo evolucionó el financiamiento

NU6 es un capítulo de una historia más larga sobre cómo Zcash se financia a sí mismo.

1. Canopy (2020) puso fin a la recompensa original para los fundadores y creó el [fondo de desarrollo](../start-here/development-fund).
2. NU6 (noviembre de 2024) reestructuró ese financiamiento después de la segunda reducción a la mitad y creó la Bóveda del Fondo de Desarrollo Diferido, reservando una parte de la emisión para subvenciones futuras decididas por la comunidad.
3. NU6.1 (2025) respondió la pregunta que NU6 dejó sin resolver —quién controla los fondos reservados— al mantener un 8% del subsidio por bloque para Zcash Community Grants y destinar un 12% a un fondo controlado por los tenedores de monedas y financiado inicialmente por la bóveda.

![Cómo evolucionó la financiación de Zcash: Canopy creó el fondo de desarrollo, NU6 estableció la bóveda y NU6.1 estableció las reglas sobre quién la controla](/content-images/nu6-funding-timeline-2427db58c0.webp)

## Errores comunes

- **Pensar que NU6 cambió la política monetaria.** El calendario de emisión y el momento de las reducciones a la mitad no se modificaron; NU6 cambió quién recibe una parte del subsidio, no cuánto ZEC nuevo se emite.
- **Confundir la bóveda con una billetera de una fundación.** La Bóveda del Fondo de Desarrollo Diferido es un fondo de valor en la cadena que se rastrea por consenso, no una dirección desde la que alguien pueda gastar.
- **Suponer que NU6.1 y NU6 son la misma actualización.** NU6 creó la reserva; NU6.1 decidió quién la controla: un 8% para ZCG y un 12% para un fondo controlado por los tenedores de monedas.
- **Creer que la regla del saldo exacto (ZIP 236) cambia las monedas de los usuarios.** Esta limita las transacciones coinbase —los pagos de emisión por bloque—, no los saldos existentes ni las transacciones ordinarias.
- **Interpretar que la participación del 20% para desarrollo es nueva.** El financiamiento del desarrollo del 20% existe desde Canopy; NU6 lo mantuvo después de la reducción a la mitad y lo dividió en un 8% para ZCG y un 12% para la bóveda.


## Situación actual del financiamiento

La distribución de NU6 fue reemplazada por el modelo [NU6.1](/zcash-tech/nu6-1) ([ZIP 1016](https://zips.z.cash/zip-1016)): un 8% del subsidio por bloque para Zcash Community Grants y un 12% para un fondo controlado por los tenedores de monedas y financiado inicialmente por la bóveda. Según la página de NU6.1, esas reglas se mantendrán hasta la tercera reducción a la mitad de Zcash.

El modelo sigue siendo objeto de debate. En octubre de 2026, un borrador de ZIP propuso redirigir el flujo del 8% de Zcash Community Grants al Mecanismo de Sostenibilidad de la Red (ZIP 237). Al 27 de octubre de 2026, seguía en discusión y no se había tomado ninguna decisión ([Unchained](https://unchainedcrypto.com/zcash-developers-split-over-where-grants-programs-8-block-share-should-go/)).

## Glosario

| Término | Significado en lenguaje sencillo |
|---|---|
| Subsidio por bloque | El nuevo ZEC que se crea con cada bloque minado |
| Transacción Coinbase | La transacción especial que paga el subsidio y las comisiones de un bloque |
| Bóveda del Fondo de Desarrollo Diferido | Una reserva en el protocolo que guarda una parte de la emisión para usos futuros decididos por la comunidad |
| Zcash Community Grants (ZCG) | Un comité que financia trabajos realizados por y para la comunidad Zcash |
| ID de rama de consenso | El identificador que usan los nodos para determinar qué reglas de actualización sigue un bloque |
| Actualización de red (NU) | Un cambio coordinado a las reglas de consenso de Zcash, activado a una altura de bloque determinada |
## Preguntas frecuentes

<FaqItem q="Does NU6 change my ZEC or my privacy?">

No. NU6 trata sobre cómo se financia el desarrollo y cómo se contabiliza la emisión, no sobre tus transacciones ni tu privacidad. Tus fondos y tus transacciones protegidas no se ven afectados.

</FaqItem>

<FaqItem q="Where does the funding come from?">

Del subsidio de bloque se emite la nueva ZEC a medida que se minan bloques. Una parte del 20% se destina al desarrollo, en lugar de entregarse íntegramente a los mineros.

</FaqItem>

<FaqItem q="What is the lockbox for?">

Reserva una parte de la emisión dentro del protocolo para que la comunidad pueda decidir más adelante cómo utilizarla. NU6 apartó la reserva, y NU6.1 estableció las reglas sobre quién la controla.

</FaqItem>

<FaqItem q="Does the exact-balance rule change my coins?">

No. Solo exige que la transacción coinbase de cada bloque pague exactamente lo que le corresponde. Afecta a la contabilidad de la nueva emisión, no a los saldos existentes.

</FaqItem>

<FaqItem q="What technically defines NU6?">

NU6 se implementa mediante ZIP 253, que establece su activación en la red principal en el bloque 2,726,400 y su ID de rama de consenso. Los cambios de consenso propiamente dichos proceden de ZIP 236, ZIP 1015 y ZIP 2001, con ZIP 207 y ZIP 214 actualizados para adaptarse.

</FaqItem>

<FaqItem q="How is NU6 different from NU6.1?">

NU6 reestructuró la financiación y creó la caja de bloqueo. NU6.1 decidió quién controla los fondos de la caja de bloqueo y cómo se divide la parte reservada.

</FaqItem>

## Comprueba lo que has aprendido

**NU6 creó la caja de bloqueo del Fondo de Desarrollo Diferido, pero no especificó quién la controla. ¿Por qué una actualización crearía una reserva y dejaría deliberadamente su gobernanza para más adelante?**

Crear la reserva garantizó que una parte de la emisión se apartaría dentro del protocolo, en lugar de pagarse a destinatarios fijos. Decidir quién controla esos fondos y cómo se liberan es una cuestión de gobernanza más difícil. NU6 dejó deliberadamente esa cuestión abierta, y NU6.1 la resolvió: el 8% del subsidio de bloque sigue destinándose a Zcash Community Grants, y el 12% va a un fondo controlado por los titulares de monedas, financiado inicialmente por la caja de bloqueo.

## Recursos

- [ZIP 253: Despliegue de la actualización de red NU6](https://zips.z.cash/zip-0253)
- [ZIP 236: Los bloques deben estar equilibrados exactamente](https://zips.z.cash/zip-0236)
- [ZIP 1015: Asignación del subsidio por bloque para la financiación no directa del desarrollo](https://zips.z.cash/zip-1015)
- [ZIP 2001: Flujos de financiación de Lockbox](https://zips.z.cash/zip-2001)
- [Actualización de red 6 (NU6)](https://z.cash/upgrade/nu6/)

## Véase también

- [Actualizaciones de la red Zcash](../start-here/network-upgrades)
- [Fondo de desarrollo](../start-here/development-fund)
- [Política monetaria de Zcash](../start-here/zcash-monetary-policy)
- [NU6.1](../zcash-tech/nu6-1)
- [NU6.2](../zcash-tech/nu6-2)
- [¿Qué son ZEC y Zcash?](../start-here/what-is-zec-and-zcash)

## Páginas relacionadas

| Página | Motivo de la relación |
|---|---|
| [Canopy](./Canopy.md) | creó el fondo de desarrollo que NU6 reestructuró |
| [NU6.1](./NU6_1.md) | decidió quién controla los fondos de la caja de bloqueo |
| [NU6.2](./NU6_2.md) | la actualización de reparación de emergencia Orchard de la misma serie |
| [Fondo de Desarrollo](../start-here/development-fund) | la historia de la financiación detrás de la parte del 20% |

---

Serie: [Índice de actualizaciones de la red](../start-here/network-upgrades) · Anterior: [NU5](../zcash-tech/nu5) · Siguiente: [NU6.1](../zcash-tech/nu6-1)