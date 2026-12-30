<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Overwinter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Overwinter

> Overwinter entró en funcionamiento en la red principal de Zcash en el bloque [block] 347,500 (26 de junio de 2018 UTC).

## En resumen

* Overwinter fue la primera actualización de red de Zcash, activada en el bloque 347500 el 26 de junio de 2018 (UTC).
* No añadió funciones blindadas. Su objetivo era garantizar que todas las actualizaciones posteriores pudieran implementarse de forma segura.
* El mecanismo de actualización de red (ZIP 200) asigna a cada actualización un identificador de rama de consenso y una altura de activación.
* La protección bidireccional contra repeticiones (ZIP 143) vincula cada firma a una rama, de modo que una transacción no pueda reutilizarse en otra.
* La caducidad de las transacciones (ZIP 203) elimina una transacción del mempool si no se mina antes de una altura determinada.

## Explicación fundamental

Lo que aprenderás: cómo Zcash aprendió a cambiar sus propias reglas de forma segura y por qué esa base hizo posible cada actualización posterior, empezando por Sapling.

Overwinter es una Zcash[actualización de red](../start-here/network-upgrades), la primera desde el lanzamiento de la red. Se define en varias Propuestas de Mejora de Zcash: [ZIP 200](https://zips.z.cash/zip-0200), [ZIP 201](https://zips.z.cash/zip-0201), [ZIP 202](https://zips.z.cash/zip-0202), [ZIP 203](https://zips.z.cash/zip-0203) y [ZIP 143](https://zips.z.cash/zip-0143). Overwinter no añadió ninguna funcionalidad blindada nueva. En su lugar, reforzó el protocolo para que las futuras actualizaciones pudieran implementarse de forma segura. La actualización está documentada por el [Electric Coin Company](../zcash-organizations/electric-coin-company) en la página oficial de actualización de Zcash.

Por qué importa. Cambiar las reglas de una blockchain activa es peligroso. Si se hace mal, dos versiones de la red pueden discrepar, o una transacción destinada a una cadena puede copiarse en otra. Antes de Overwinter, Zcash no contaba con una forma estándar y segura contra repeticiones de coordinar un cambio de reglas. Overwinter resolvió ese problema. Proporcionó a Zcash un proceso formal para las actualizaciones y, lo que es igual de importante, protección bidireccional contra repeticiones, de modo que una transacción válida bajo un conjunto de reglas no puede repetirse bajo otro. Esa base hizo posible activar correctamente Sapling y todas las actualizaciones posteriores.

![Before and after Overwinter: before, no standard upgrade path and no replay protection. After, a network upgrade mechanism with two-way replay protection and safe future upgrades](/content-images/overwinter-before-after-acf4f5d283.webp)

### El mecanismo de actualización

Overwinter introdujo el mecanismo de actualización de red, definido en [ZIP 200](https://zips.z.cash/zip-0200). Ahora, cada actualización define dos elementos: un identificador de rama de consenso que nombra el conjunto actual de reglas y una altura de activación, el bloque en el que entran en vigor las nuevas reglas. Esto ofrece a todas las personas que ejecutan software Zcash un plazo claro para actualizarse antes del cambio.

Overwinter se activó en la red principal en el bloque 347,500.

[ZIP 201](https://zips.z.cash/zip-0201) establece cómo se tratan entre sí los nodos durante una actualización. Antes de la activación, los nodos prefieren conectarse a pares que ejecutan la misma versión. En la activación, un nodo se desconecta de los pares que están en una rama de consenso diferente, de modo que la red se divide limpiamente según las nuevas reglas en lugar de confundirse.

### Protección contra repetición

Una repetición ocurre cuando alguien toma una transacción válida en una cadena y la retransmite en otra. Overwinter cierra esa puerta con un nuevo esquema de firma, definido en [ZIP 143](https://zips.z.cash/zip-0143). Cuando una billetera firma una transacción, la firma ahora se vincula al ID de rama de consenso de la red actual. Una transacción firmada para una rama simplemente no es válida en ninguna otra rama, en ninguna dirección. Eso es lo que significa la protección bidireccional contra repeticiones.

Esto funciona en conjunto con el nuevo formato de transacción de versión 3 de [ZIP 202](https://zips.z.cash/zip-0202), a veces denominado formato Overwintered. Añade una marca fOverwintered y un ID de grupo de versión que dejan claro a qué conjunto de reglas de consenso pertenece una transacción. Como beneficio adicional, el nuevo esquema de firma también mejoró la rapidez con la que se validan las transacciones transparentes.

![How replay protection works: a wallet signs a transaction that commits to the current consensus branch id, so the transaction cannot be replayed on any other branch](/content-images/overwinter-replay-flow-754ec8578a.webp)

### Expiración de transacciones

[ZIP 203](https://zips.z.cash/zip-0203) añadió la caducidad de transacciones. Ahora una transacción puede establecer una altura de bloque de vencimiento. Si no ha sido minada [mined] para esa altura, los nodos la eliminan del mempool, la sala de espera de las transacciones sin confirmar. Antes de esto, una transacción podía permanecer sin confirmar durante mucho tiempo. La caducidad significa que una transacción atascada finalmente se elimina por sí sola, lo que reduce tu incertidumbre y evita que el mempool se llene de transacciones antiguas sin minar.

### Dónde encaja

Overwinter fue la primera actualización de red de Zcash después del lanzamiento de la red principal en octubre de 2016, y se implementó deliberadamente antes de Sapling. Su función era infraestructura, no funciones. Al instalar primero el mecanismo de actualización y la maquinaria de protección contra repetición, proporcionó a cada actualización posterior (Sapling, Blossom, Heartwood, Canopy, NU5 y las siguientes) una vía segura para activarse.

![Timeline from the October 2016 Sprout launch, through the 2016 to 2018 stretch with no upgrade framework, to Overwinter in June 2018](/content-images/overwinter-timeline-689d9bcf20.webp)

## Analogía / Cómo se ve

Overwinter funciona como un ferrocarril que cambia a un nuevo horario. Todos conocen de antemano la fecha del cambio (la altura de activación) y el nombre del nuevo horario (el ID de rama de consenso).

Cada billete lleva impreso el horario para el que se compró. Un billete para el horario antiguo no sirve en el nuevo, y uno para el nuevo no sirve en el antiguo (protección contra repetición en ambos sentidos). Cada billete también incluye un último día de validez, de modo que un billete sin usar no permanece vigente para siempre (caducidad de la transacción).

## Errores comunes

- **Pensar que Overwinter añadió Sapling o direcciones blindadas.** No añadió ninguna función blindada. Sapling llegó cuatro meses después sobre esta base.
- **Pensar que la protección contra repeticiones funciona en una sola dirección.** Una firma se vincula al ID de rama de consenso actual, por lo que no es válida en ninguna otra rama, en ambas direcciones.
- **Tratar el 25 y el 26 de junio como dos eventos diferentes.** La activación ocurrió a las 01:37 UTC del 26 de junio de 2018, que era el 25 de junio según la hora local en muchas zonas horarias occidentales.
- **Esperar que una transacción atascada permanezca en el mempool para siempre.** Tras su altura de vencimiento, los nodos la eliminan.
- **Pensar que hoy necesitas hacer algo respecto a Overwinter.** Toda billetera y nodo Zcash actuales ya siguen sus reglas.

## Glosario

| Término | Significado en lenguaje sencillo |
|---|---|
| Network upgrade (NU) | Un cambio coordinado en las reglas de consenso de Zcash, activado a una altura de bloque establecida |
| Consensus branch id | Un identificador corto que nombra el conjunto actual de reglas de consenso |
| Activation height | El bloque en el que entran en vigor las nuevas reglas de una actualización de red |
| Replay protection | Una regla que impide que una transacción válida en una red se reutilice en otra |
| Mempool | El pool [pool] de transacciones que se han transmitido, pero que aún no se han minado en un bloque |
| Transaction expiry | Una altura de bloque de vencimiento después de la cual se elimina una transacción sin minar |

## Preguntas frecuentes

¿Overwinter cambió mi ZEC o mi privacidad [privacy]? No. Overwinter no añadió funciones nuevas ni modificó las transacciones blindadas. Fue infraestructura para futuras actualizaciones seguras. Tus fondos y tu privacidad no se vieron afectados.

¿Overwinter añadió Sapling o direcciones blindadas? No. Overwinter no añadió funciones blindadas. Preparó el terreno para que Sapling pudiera activarse de forma segura más adelante.

¿Qué es un ID de rama de consenso? Es una etiqueta corta que nombra el conjunto actual de reglas. Las transacciones se vinculan a él cuando se firman, lo que otorga a Zcash su protección contra repeticiones.

¿Por qué algunas fuentes dicen 25 de junio y otras 26 de junio? Overwinter se activó a las 01:37 UTC del 26 de junio de 2018. Eso fue apenas después de la medianoche UTC, por lo que en muchas zonas horarias occidentales el reloj local todavía marcaba el 25 de junio. Es el mismo bloque y el mismo momento.

¿Para qué sirve la caducidad de transacciones? Significa que una transacción que nunca llega a minarse no permanecerá indefinidamente. Después de su altura de vencimiento, los nodos la eliminan, para que no te quedes preguntándote qué ocurre con un pago [payment] atascado.

¿Necesito hacer algo? No. Overwinter se activó en 2018. Cualquier billetera o nodo actual de Zcash ya sigue estas reglas.

## Pon a prueba tu comprensión

Overwinter no añadió funciones blindadas nuevas. Entonces, ¿por qué se considera una de las actualizaciones más importantes de la historia de Zcash?

<details>
<summary>Respuesta</summary>

Porque construyó la maquinaria de la que depende cada actualización posterior. Overwinter introdujo el Mecanismo de Actualización de Red y la protección contra repetición bidireccional, dando a Zcash una forma estándar y segura de cambiar sus reglas de consenso. Sin esa base, Sapling y las actualizaciones posteriores no habrían podido activarse limpiamente.
</details>

### Recursos

[ZIP 200: Mecanismo de Actualización de Red](https://zips.z.cash/zip-0200)

[ZIP 201: Gestión de Pares de Red para Overwinter](https://zips.z.cash/zip-0201)

[ZIP 202: Formato de Transacción de Versión 3 para Overwinter](https://zips.z.cash/zip-0202)

[ZIP 203: Caducidad de Transacciones](https://zips.z.cash/zip-0203)

[ZIP 143: Validación de Firmas de Transacciones para Overwinter](https://zips.z.cash/zip-0143)

[Overwinter Actualización de Red](https://z.cash/upgrade/overwinter/)

### Véase también

[Zcash Actualizaciones de Red](../start-here/network-upgrades)

[Pools Blindados](../using-zcash/shielded-pools)

[Nodos Completos](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[Qué es ZEC y Zcash](../start-here/what-is-zec-and-zcash)

## Páginas relacionadas

- [Sprout](/zcash-tech/sprout): el lanzamiento original sobre el que Overwinter se basó.
- [Sapling](/zcash-tech/sapling): la primera actualización que utilizó el camino que Overwinter abrió.
- [ZcashActualizaciones de red](/start-here/network-upgrades): la lista completa de actualizaciones en orden.
- [Transacciones](/using-zcash/transactions): cómo funcionan las transacciones de Zcash para los usuarios.
- [Nodos completos](/zcash-tech/full-nodes): el software que aplica las reglas de actualización.

---

Serie: [Índice de Actualizaciones de Red](../start-here/network-upgrades) · Anterior: [Sprout](../zcash-tech/sprout) · Siguiente: [Sapling](../zcash-tech/sapling)
