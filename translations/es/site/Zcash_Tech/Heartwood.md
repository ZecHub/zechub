<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Heartwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Heartwood

Heartwood se activó en la red principal de Zcash en el bloque 903,000 (16 de julio de 2020 UTC).

> **Registro histórico.** Esta página describe Heartwood tal como era cuando se activó el 16 de julio de 2020. Las actualizaciones posteriores de la red pueden haber cambiado estas reglas. Para consultar el estado actual, véase [Actualizaciones de la red](/start-here/network-upgrades).

Heartwood es una Zcash [actualización de la red](../start-here/network-upgrades), una bifurcación dura de las reglas de consenso cuyo despliegue se define en [ZIP 250](https://zips.z.cash/zip-0250). Incluyó dos cambios de funcionalidad: [ZIP 213](https://zips.z.cash/zip-0213) (Coinbase blindado) y [ZIP 221](https://zips.z.cash/zip-0221) (FlyClient). Heartwood fue la cuarta actualización importante de la red de Zcash y contó con el apoyo conjunto de [Electric Coin Company](../zcash-organizations/electric-coin-company) y [Fundación Zcash](../zcash-organizations/zcash-foundation). Como todas las actualizaciones de Zcash, estableció un nuevo ID de rama de consenso, una etiqueta que proporciona protección contra repetición bidireccional para impedir que una transacción creada según las nuevas reglas se vuelva a reproducir en la cadena antigua, y viceversa.

Heartwood se activó al alcanzarse una altura de bloque determinada (903,000), no a una hora fija del reloj.

## De un vistazo

| | |
|---|---|
| **Activación** | Bloque 903,000 de la red principal, 16 de julio de 2020 (UTC) |
| **Desplegada mediante** | [ZIP 250](https://zips.z.cash/zip-0250) |
| **ID de rama de consenso** | f5b9230b |
| **Coinbase blindada** | [ZIP 213](https://zips.z.cash/zip-0213): los mineros pueden recibir pagos en salidas de Sapling. La dirección y el valor son públicos. |
| **FlyClient** | [ZIP 221](https://zips.z.cash/zip-0221): los encabezados de bloque incluyen un compromiso con una Mountain Range de Merkle para generar pruebas más pequeñas para clientes ligeros |
| **Respaldada por** | Electric Coin Company y Zcash Foundation |
| **Coinbase transparente** | Sigue permitida, por lo que el pago blindado es opcional |

## Por qué es importante

Los mineros ganan ZEC recién acuñados cada vez que minan un bloque. Antes de Heartwood, esos ingresos debían llegar a una dirección transparente, que es pública. Cualquiera podía observar cuánto ganaba un minero y adónde iban luego las monedas. Heartwood permitió que esa recompensa se enviara a una dirección blindada de Sapling. La recompensa en sí no está oculta: ZIP 213 exige que su dirección y su valor sean públicos. Lo que cambia el blindaje es que, cuando se gasta más adelante, no se revela cuándo se mueve. Heartwood también modificó los encabezados de bloque para admitir FlyClient, que permite a los clientes ligeros verificar la prueba de trabajo con pruebas mucho más pequeñas.

## Coinbase blindada

La transacción coinbase es la transacción especial que paga la recompensa de un bloque. Antes de Heartwood, sus salidas debían ser transparentes, por lo que los ZEC recién acuñados de un minero siempre empezaban en una dirección pública. Heartwood modificó las reglas de consenso para que, en palabras de ZIP 213, las transacciones coinbase puedan contener salidas de Sapling. En términos sencillos, ahora los mineros pueden recibir recompensas directamente en direcciones blindadas de Sapling. Las salidas coinbase transparentes siguen estando permitidas, así que esta es una opción nueva, no un cambio obligatorio. Sin embargo, las nuevas salidas no están ocultas: ZIP 213 exige que se puedan recuperar con una clave de visualización saliente fija, de modo que sus direcciones de destino y sus valores son públicos, y los mineros pueden incluir texto identificativo en el campo de memo. Solo el gasto posterior de la recompensa queda desvinculado. Después de NU5, las direcciones de Orchard también pudieron usarse para coinbase.

![Antes de Heartwood, la recompensa por bloque de un minero debía enviarse a una dirección pública transparente. Después de Heartwood, las transacciones coinbase pueden contener salidas Sapling, por lo que la recompensa puede ir directamente a una dirección protegida.](/content-images/heartwood-shielded-coinbase-3bf38ae60d.webp)
## Por qué Sapling primero

La coinbase blindada tiene como objetivo específico las salidas Sapling, y hay una razón para ello. ZIP 213 explica que la actualización Sapling incorporó cambios arquitectónicos y mejoras de rendimiento que hicieron viable blindar fondos directamente en la transacción coinbase. El blindaje de la coinbase se había bloqueado en parte para mantener simples las implementaciones y porque las transacciones blindadas consumían muchos recursos. Las mejoras de rendimiento de Sapling lo hicieron viable. Sapling había ampliado la regla anterior que prohibía las salidas coinbase blindadas para que también cubriera las salidas Sapling, y Heartwood flexibiliza esa regla para permitirlas. Es un buen ejemplo de cómo las actualizaciones de Zcash se apoyan unas en otras: la infraestructura de una actualización se convierte en la base de la siguiente.

## FlyClient

Heartwood también cambió aquello a lo que se compromete una cabecera de bloque. El campo de la cabecera que antes se llamaba hashFinalSaplingRoot se reutilizó y pasó a llamarse hashLightClientRoot. Ahora se compromete a la raíz de una Mountain Range (MMR) de Merkle, una estructura acumulativa construida sobre los datos y metadatos de las cabeceras de los bloques desde que se activó la actualización de red anterior, como marcas de tiempo, objetivos de dificultad, raíces Sapling, trabajo acumulado y recuentos de transacciones. ZIP 221 señala que esto reduce la cantidad de cabeceras que necesita un cliente ligero: pasa de ser lineal a ser logarítmica con respecto a la longitud de la cadena, y la verificación es correcta con alta probabilidad. También indica que las pruebas más pequeñas podrían permitir pruebas SPV de Zcash en otras cadenas. Más adelante, NU5 volvió a cambiar el nombre del campo a hashBlockCommitments (ZIP 244).

![Flujo de FlyClient: los datos de encabezado de cada bloque quedan comprometidos en una raíz de Merkle Mountain Range (hashLightClientRoot), lo que permite a un cliente ligero verificar la prueba de trabajo con una prueba pequeña de tamaño logarítmico.](/content-images/heartwood-flyclient-0c6b5bda0d.webp)

## Dónde encaja Heartwood

Heartwood es un paso dentro de una serie de actualizaciones de Zcash, cada una de las cuales añade una pieza de la que depende la siguiente. Overwinter y Sapling llegaron en 2018, Blossom en 2019 y Heartwood en 2020, en el bloque 903,000. Canopy llegó más tarde, en 2020, en el bloque 1,046,400. Sapling es el eslabón clave de esta cadena para Heartwood: sus mejoras de rendimiento son lo que ZIP 213 cita como factor que hizo viable la coinbase blindada.

![Cronología de las actualizaciones de Zcash: Overwinter y Sapling en 2018, Blossom en 2019 y Heartwood en 2020](/content-images/heartwood-timeline-99bc79b6e9.webp)

## Explicación principal

Antes de Heartwood, los ZEC recién acuñados de un minero tenían que empezar su vida en una dirección transparente, de modo que cualquiera podía observar los ingresos del minero y rastrear adónde iban. ZIP 213 flexibilizó la regla de consenso para que la transacción coinbase pudiera pagar salidas Sapling, manteniendo privados los pagos a los mineros desde el primer momento de su existencia. Se dirige específicamente a Sapling porque las pruebas eficientes de Sapling hicieron práctico el blindaje dentro de la coinbase; las pruebas pesadas de Sprout no eran viables allí.

ZIP 221 reutilizó el campo de la cabecera hashFinalSaplingRoot como hashLightClientRoot. Ahora se compromete a una Mountain Range de Merkle construida sobre los datos de las cabeceras de los bloques anteriores: marcas de tiempo, objetivos de dificultad, raíces Sapling, trabajo acumulado y recuentos de transacciones. Así, un cliente ligero u otra cadena puede verificar la prueba de trabajo de Zcash con una prueba pequeña, en lugar de descargar todos los bloques.
## Analogía visual

Antes: el día de pago de cada minero se publicaba en un tablón de anuncios público: cualquiera podía leer el monto y el recorrido. Después: el día de pago puede llegar en un sobre sellado. Y cada bloque nuevo ahora lleva un sello de cera compacto que resume todos los bloques anteriores, para que un desconocido pueda confirmar de un vistazo toda la cadena de trabajo, en vez de leer cada página.

## Análisis a fondo

El cambio de reglas tenía antecedentes: Sapling había ampliado la prohibición original de usar coinbase protegida para cubrir también las salidas de Sapling, y Heartwood levantó esa restricción para permitirlas: un claro ejemplo de cómo la infraestructura de una actualización se convierte en la base de la siguiente. El compromiso MMR resulta útil en las billeteras ligeras y la integración entre cadenas, donde verificar el trabajo de Zcash antes requería descargar la cadena completa. El identificador de rama de consenso añadido en la activación ofrece protección bidireccional contra la repetición: una transacción creada según las nuevas reglas no puede repetirse en la cadena antigua, ni viceversa.

## Errores comunes

- **Pensar que la coinbase protegida se volvió obligatoria.** Las salidas transparentes de coinbase siguen siendo válidas; los mineros eligen.
- **Suponer que Sprout puede recibir coinbase protegida.** Solo se permiten las salidas de Sapling; la generación de pruebas de Sprout consumía demasiados recursos.
- **Creer que FlyClient elimina la necesidad de nodos completos.** Está al servicio de los clientes ligeros y los verificadores entre cadenas; los nodos completos siguen siendo el ancla de la red.
- **Buscar una hora fija de activación.** La activación se definió en el bloque 903,000, por lo que el minuto exacto varía según la hora del reloj.
- **Confundir hashLightClientRoot con el antiguo hashFinalSaplingRoot.** Se reutilizó y se renombró el mismo campo.


## Glosario

| Término | Significado en lenguaje sencillo |
|---|---|
| Actualización de red (NU) | Un cambio coordinado en las reglas de consenso de Zcash, que se activa a una altura de bloque determinada |
| Transacción Coinbase | La transacción especial de cada bloque que paga la recompensa del bloque |
| Dirección protegida de Sapling | Un tipo de dirección privada de Zcash introducido por la actualización Sapling |
| Coinbase protegida | El cambio de Heartwood que permite pagar las recompensas de bloque en direcciones protegidas de Sapling |
| FlyClient | Un método que permite a los clientes ligeros verificar la prueba de trabajo con pruebas pequeñas |
| Árbol de montaña de Merkle (MMR) | Un resumen acumulativo de los bloques anteriores al que se compromete la cabecera del bloque |
| Identificador de rama de consenso | Una etiqueta que identifica las reglas de qué actualización sigue una transacción, utilizada para proteger contra la repetición |
## Preguntas frecuentes

<FaqItem q="Does Heartwood change my ZEC or my privacy?">

No. Heartwood no afectó a tus fondos existentes. Añadió la opción de que los mineros reciban recompensas en direcciones protegidas y mejoró la compatibilidad con los clientes ligeros. Tus saldos y transacciones protegidas no se ven afectados.

</FaqItem>

<FaqItem q="What is shielded coinbase?">

La coinbase es la transacción que paga una recompensa por bloque. Heartwood permite que esa recompensa vaya a una dirección protegida Sapling en lugar de a una transparente. La dirección y el valor de la salida son públicos.

</FaqItem>

<FaqItem q="Do miners have to receive rewards shielded now?">

No. La coinbase protegida es opcional. Las salidas transparentes de coinbase siguen siendo compatibles, así que los mineros pueden elegir cualquiera de las dos.

</FaqItem>

<FaqItem q="Why does shielded coinbase use Sapling and not the older Sprout pool?">

Porque las mejoras de rendimiento de Sapling lo hicieron viable. La prohibición anterior de la coinbase protegida también se había extendido a las salidas Sapling, para mantener sencilla la actualización anterior, y Heartwood la levantó.

</FaqItem>

<FaqItem q="What changed for light clients?">

El encabezado del bloque ahora incluye un compromiso con una estructura Mountain Range sobre los bloques anteriores mediante el campo hashLightClientRoot. Esto permite que los clientes ligeros y otras cadenas verifiquen la prueba de trabajo de Zcash con pruebas de tamaño logarítmico en lugar de tener que verificar todos los encabezados.

</FaqItem>

## Comprueba lo que has aprendido

**Antes de Heartwood, ¿por qué la recompensa por bloque pagada a un minero aparecía públicamente y qué cambió Heartwood?**

Las salidas de Coinbase tenían que ser transparentes, así que la recompensa recién acuñada de un minero siempre llegaba a una dirección pública transparente que cualquiera podía inspeccionar. Heartwood cambió las reglas de consenso (ZIP 213) para que las transacciones coinbase puedan contener salidas Sapling, lo que permite a los mineros recibir sus recompensas directamente en direcciones protegidas.

## Recursos

- [ZIP 250: Implementación de la actualización de la red Heartwood](https://zips.z.cash/zip-0250)
- [ZIP 213: Coinbase blindada](https://zips.z.cash/zip-0213)
- [ZIP 221: FlyClient - Cambios en la capa de consenso](https://zips.z.cash/zip-0221)
- [Actualización de la red Heartwood](https://z.cash/upgrade/heartwood/)

## Véase también

- [Actualizaciones de la red de Zcash](../start-here/network-upgrades)
- [Pools protegidos](../using-zcash/shielded-pools)
- [Carteras](../using-zcash/wallets)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Electric Coin Company](../zcash-organizations/electric-coin-company)
- [Fundación Zcash](../zcash-organizations/zcash-foundation)

## Páginas relacionadas

- [Sapling](./Sapling.md) — la maquinaria eficiente que hizo viable la coinbase protegida
- [Canopy](./Canopy.md) — la siguiente actualización de la serie
- [Nodos completos](./Full_Nodes.md) — lo que sigue ofreciendo la verificación completa
- [Lo que puede ver un explorador de bloques](./What_a_Block_Explorer_Can_See.md) — lo que revela una coinbase transparente frente a una protegida

---

Serie: [Índice de actualizaciones de la red](../start-here/network-upgrades) · Anterior: [Blossom](../zcash-tech/blossom) · Siguiente: [Canopy](../zcash-tech/canopy)