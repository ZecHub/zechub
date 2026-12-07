<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sapling

Sapling se activó en la red principal de Zcash en el bloque 419,200 (29 de octubre de 2018, 02:15 UTC).

> **Registro histórico.** Esta página describe Sapling tal como era cuando se activó el 29 de octubre de 2018. Las actualizaciones posteriores de la red pueden haber cambiado estas reglas. Para conocer el estado actual, consulta [Actualizaciones de la red](/start-here/network-upgrades).

Sapling fue la segunda gran actualización de la red Zcash y se activó en el segundo aniversario de Zcash. Fue una bifurcación dura de consenso que reconstruyó la manera en que se crean las transacciones protegidas (privadas). El despliegue está definido por ZIP 205; las nuevas reglas de firma de transacciones, por ZIP 243; y ambas se basan en ZIP 200, el mecanismo de actualización de la red. Todos los detalles se encuentran en la Zcash Protocol Especificación. Electric Coin Company desarrolló la actualización y lanzó la primera versión compatible con ella, zcashd 2.0.0, en agosto de 2018. En la cadena, la red identifica las reglas de Sapling mediante su id de rama de consenso.

## De un vistazo

| | |
|---|---|
| **Activación** | Bloque 419,200 de la red principal, 29 de octubre de 2018, 02:15 UTC |
| **También llamada** | Actualización de red 2, segunda actualización de red de Zcash |
| **Implementada por** | [ZIP 205](https://zips.z.cash/zip-0205), con [ZIP 243](https://zips.z.cash/zip-0243) para las firmas de transacciones; incluida en zcashd 2.0.0 (agosto de 2018) |
| **Id de rama de consenso** | 76b809bb |
| **Cambios principales** | Circuitos de gasto y salida, direcciones diversificadas, claves de visualización, generación de pruebas separada de la firma |
| **Coste por transacción protegida** | Unos segundos y alrededor de 40 MB de memoria, según Electric Coin Company |
| **Configuración de confianza** | Ceremonia multipartita de dos fases (Powers of Tau y, después, MPC de Sapling) |

## Por qué es importante

Antes de Sapling, hacer un pago realmente privado implicaba esperar minutos mientras la computadora procesaba gigabytes de memoria para generar la prueba. Era demasiado lento y requería demasiados recursos para la mayoría de las personas, así que muchos usuarios, exchanges y tiendas evitaban las transacciones protegidas y enviaban ZEC sin protección. Sapling redujo el trabajo a unos segundos y alrededor de 40 megabytes de memoria. Ese único cambio hizo que usar ZEC de forma protegida fuera práctico en la vida diaria, tanto en teléfonos comunes como en monederos de hardware.

## Analogía visual

Sprout era un mensajero privado que cruzaba el país a pie, llevando cada carta en la mano: privacidad absoluta, pero lento y agotador. Sapling convirtió al mismo mensajero en un ciclista con una mochila ligera: seguía siendo privado, pero lo bastante rápido para las entregas cotidianas. Y las nuevas claves de visualización son como darle a un auditor una ventana transparente al libro de registro del mensajero, sin entregarle nunca las llaves de la carga.
## Qué cambió

El núcleo de Sapling es una forma más rápida de construir la prueba de conocimiento cero que mantiene privada una transacción protegida. El diseño original de Sprout usaba un único circuito de prueba (el circuito JoinSplit), que era lento y consumía mucha memoria. Sapling lo reemplazó por dos circuitos diseñados específicamente para este fin: un circuito de gasto y un circuito de salida, descritos en la Zcash Protocolo Especificación. El resultado es una gran reducción de los costos. Según Electric Coin Company, una transacción protegida puede construirse en tan solo unos segundos usando alrededor de 40 megabytes de memoria. La referencia anterior a Sapling Sprout era mucho más exigente: del orden de minutos y varios gigabytes de memoria (las cifras del lado de Sprout son aproximadas y esta página no proporciona una fuente exacta para ellas).

![Costo de las transacciones protegidas de Sprout frente a Sapling](/content-images/sapling-before-after-a045b0b48f.webp)

## Nuevas claves

Sapling también introdujo un nuevo conjunto de direcciones y claves protegidas. Una clave puede derivar muchas direcciones diversificadas, que son direcciones de pago independientes que un observador externo no puede vincular entre sí. Sapling también añadió claves de visualización: una clave de visualización completa o entrante permite compartir la capacidad de ver los detalles de las transacciones de una billetera sin ceder la capacidad de gastar sus fondos. Esto es útil para auditorías, contabilidad o, simplemente, para demostrar que se realizó un pago.

Un cambio relacionado es que Sapling separó la tarea de construir la prueba de la tarea de firmar la transacción. El dispositivo que construye la prueba de conocimiento cero ya no tiene que ser el dispositivo que posee la autoridad para gastar. Esta separación permite que una billetera de hardware mantenga aislada tu clave de gasto mientras otro dispositivo realiza el trabajo de prueba, que requiere más recursos.

![El dispositivo que genera la prueba la entrega a un dispositivo de firma independiente](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## La configuración de confianza

Los circuitos de Sapling dependen de un conjunto de parámetros públicos que debían generarse cuidadosamente. Si una sola parte los hubiera generado y se hubiera quedado con los datos secretos sobrantes (los «residuos tóxicos»), podría haber falsificado pruebas. Para evitarlo, los parámetros se obtuvieron mediante una ceremonia multipartita en dos fases. La fase 1, llamada Powers of Tau, era independiente del circuito, es decir, no estaba vinculada a los circuitos específicos de Sapling. La fase 2, el MPC de Sapling, era específica del circuito. Cada fase sigue siendo segura siempre que al menos un participante haya actuado honestamente y haya destruido sus residuos tóxicos; por lo tanto, la ceremonia solo falla si todos y cada uno de los participantes conspiran.
## Cómo se activó

Sapling siguió a Overwinter, la actualización de junio de 2018 que preparó el mecanismo de actualización de la red. Electric Coin Company estableció la altura de activación de la mainnet en zcashd 2.0.0, publicada en agosto de 2018, y la red pasó a aplicar las reglas de Sapling cuando se minó el bloque 419,200. En la cadena, ese momento queda marcado por el id de rama de consenso Sapling.

![Cronología desde el lanzamiento de Zcash hasta la activación de Sapling](/content-images/sapling-timeline-6cad184c30.webp)

## Errores comunes

- **Suponer que los pagos blindados siempre se podían usar.** Antes de Sapling, generar pruebas llevaba minutos y requería gigabytes de memoria, así que la mayoría de los usuarios, exchanges y comercios omitían por completo las transacciones blindadas.
- **Considerar que las direcciones de Sapling eran iguales que las de Sprout.** Sapling introdujo sus propios tipos de direcciones y claves (además de direcciones diversificadas y claves de visualización); las claves de Sprout no son interoperables con las direcciones de Sapling.
- **Creer que la configuración confiable era «el secreto de una empresa».** Fue una ceremonia multipartita: solo si todos los participantes conspiraban se podían falsificar pruebas.
- **Pensar que Sapling cambió la emisión o los saldos.** Cambió la forma de construir las transacciones blindadas; no se vieron afectados los montos de ZEC.
- **Suponer que la generación de pruebas y la firma deben hacerse en el mismo dispositivo.** La separación de Sapling es precisamente lo que permite que las billeteras de hardware mantengan aisladas las claves de gasto mientras otro dispositivo genera las pruebas.


## Qué vino después

Dos actualizaciones posteriores modificaron los pools blindados alrededor de Sapling:

- **Canopy (18 de noviembre de 2020)** impidió que entrara nuevo valor al pool Sprout, más antiguo. Consulta [Canopy](/zcash-tech/canopy).
- **NU5 (31 de mayo de 2022)** añadió el pool Orchard, que no requiere una configuración confiable, y las direcciones unificadas, que pueden contener juntos receptores de Sapling y Orchard. Consulta [NU5](/zcash-tech/nu5).

La página [Halo](/zcash-tech/halo) explica el sistema de pruebas detrás de Orchard.

## Glosario

| Término | Significado en lenguaje sencillo |
|---|---|
| Transacción blindada | Una transacción privada de Zcash que oculta al remitente, al receptor y el monto. |
| Sprout | El protocolo blindado original con el que se lanzó Zcash, más lento y pesado que Sapling. |
| Circuitos Spend y Output | Los dos nuevos circuitos de generación de pruebas de Sapling que reemplazaron el único circuito JoinSplit de Sprout. |
| Dirección diversificada | Una de muchas direcciones de pago no vinculables que se pueden derivar de una sola clave. |
| Viewing Key | Una clave que permite ver las transacciones de una billetera sin poder gastar sus fondos. |
| Id de rama de consenso | Un código breve que indica a la red qué reglas de actualización sigue una transacción. |
## Preguntas frecuentes

<FaqItem q="Did Sapling change how much ZEC I own?">

No. Sapling cambió la forma en que se construyen las transacciones protegidas, no la cantidad de ZEC que posee nadie ni la oferta total. Tu saldo no se vio afectado.

</FaqItem>

<FaqItem q="Is my ZEC still private after Sapling?">

Sí, y son más prácticas. Sapling mantuvo la sólida privacidad de las transacciones protegidas y las hizo lo bastante rápidas y baratas como para que realmente se puedan usar. Los fondos protegidos siguen ocultos de la misma manera.

</FaqItem>

<FaqItem q="Do I have to do anything?">

Como titular, no tienes que hacer nada. Sapling fue una actualización de la red que adoptaron el software de las billeteras y los nodos. Las billeteras modernas ya admiten direcciones Sapling.

</FaqItem>

<FaqItem q="What is the difference between Sprout and Sapling?">

Sprout fue el primer protocolo protegido y utilizaba un único circuito de pruebas lento y que consumía mucha memoria. Sapling lo reemplazó por circuitos Spend y Output más rápidos, añadió claves de visualización y direcciones diversificadas, e hizo que las transacciones protegidas fueran lo bastante ligeras para teléfonos y billeteras de hardware.

</FaqItem>

<FaqItem q="Why do some sources say October 28 and others October 29?">

La altura de activación se fijó por adelantado para que coincidiera con el 28 de octubre de 2018. El bloque que activó el cambio, el bloque 419,200, se minó en las primeras horas del 29 de octubre UTC. En muchas zonas horarias locales, todavía era el 28 de octubre. En cualquier caso, se trata del mismo bloque y del mismo momento.

</FaqItem>

<FaqItem q="What is a viewing key?">

Una clave de visualización te permite compartir acceso de solo lectura a una billetera protegida. Quien tenga una clave de visualización completa o entrante puede ver los detalles de las transacciones de la billetera, pero no puede gastar sus fondos. Consulta [Claves de visualización](/zcash-tech/viewing-keys) para obtener más información.

</FaqItem>

## Comprueba lo que has aprendido

**Con Sprout, ¿por qué tanta gente evitaba las transacciones protegidas y cómo lo solucionó Sapling?**

Con Sprout, crear una transacción protegida llevaba minutos y consumía gigabytes de memoria, por lo que era demasiado lento y exigente para la mayoría de los usuarios, los exchanges y las tiendas. Sapling introdujo circuitos Spend y Output más rápidos que redujeron el trabajo a unos pocos segundos y unos 40 megabytes, haciendo que las transacciones protegidas fueran prácticas en teléfonos de uso diario y billeteras de hardware.

## Recursos

- - [ZIP 205: Despliegue de la actualización de la red Sapling](https://zips.z.cash/zip-0205)
- - [ZIP 243: Validación de firmas de transacción para Sapling](https://zips.z.cash/zip-0243)
- - [Página de actualización de Sapling de Zcash](https://z.cash/upgrade/sapling/)
- - [Electric Coin Company: anuncio de Sapling](https://electriccoin.co/blog/sapling/)
- - [Electric Coin Company: Anuncio de la MPC de Sapling](https://electriccoin.co/blog/sapling-mpc/)

## Véase también

- - [Pools blindados](/using-zcash/shielded-pools)
- - [Claves de visualización](/zcash-tech/viewing-keys)
- - [zk-SNARKs](/zcash-tech/zk-snarks)
- - [Actualizaciones de la red Zcash](/start-here/network-upgrades)
- - [Billeteras](/using-zcash/wallets)
- - [Electric Coin Company](/zcash-organizations/electric-coin-company)

## Páginas relacionadas

- [Claves de visualización](./Viewing_Keys.md) — la función para compartir auditorías que introdujo Sapling
- [Sprout](./Sprout.md) — el protocolo protegido original que reemplazó Sapling
- [Blossom](./Blossom.md) — la siguiente actualización de la serie (momento del bloque, no criptografía)
- [zk_SNARKS](./zk_SNARKS.md) — la tecnología de conocimiento cero que sustenta los circuitos

---

Serie: [Índice de actualizaciones de la red](/start-here/network-upgrades) · Anterior: [Overwinter](/zcash-tech/overwinter) · Siguiente: [Blossom](/zcash-tech/blossom)