<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash se lanzó el 28 de octubre de 2016, con el pool blindado de Sprout.

> **Advertencia:** NU7 se activó en la red principal a la altura 3,543,405 el 6 de noviembre de 2026 (UTC; consulta [ZIP 259](https://zips.z.cash/zip-0259)). Desde entonces, ZEC que queda en el pool Sprout no se puede gastar porque las transacciones de la versión 4 ya no son válidas (ZIP 2003). Para conocer los antecedentes sobre las opciones de recuperación, lee [Recuperación de fondos](/using-zcash/recovering-funds).

## En resumen

* Sprout se lanzó Zcash y está activa desde el bloque génesis, el 28 de octubre de 2016.
* Incluyó las primeras transacciones blindadas prácticas de zk-SNARK: el remitente, el destinatario y el importe permanecen ocultos, y la red puede verificar la transacción.
* Sus parámetros públicos procedían de la Ceremonia, una configuración de seis personas que sigue siendo segura si cualquiera de los participantes destruye su pieza secreta.
* Sprout es la base de todas las actualizaciones posteriores. ZIP 200 identifica sus reglas como el ID de rama de consenso 0.
* Desde NU7, no se puede gastar ZEC que queda en el pool Sprout. Las monedas no se quemaron. Consulta [Recuperar fondos](/using-zcash/recovering-funds).

## Explicación principal

Lo que aprenderás: Sprout es donde comenzó Zcash, la primera vez que dinero privado y verificable funcionó en una cadena de bloques activa.

Sprout es el lanzamiento original de la red Zcash, no una [actualización de la red](/start-here/network-upgrades) posterior. Entró en funcionamiento en el bloque génesis, el 28 de octubre de 2016. Ningún ZIP numerado define Sprout: el proceso de ZIP comenzó después con Overwinter, así que Sprout se describe mediante la Zcash Protocol Specification original y la construcción Zerocash sobre la que se desarrolló. El [Electric Coin Company](/zcash-organizations/electric-coin-company) (entonces el Electric Coin Company de Zerocoin), dirigido por Zooko Wilcox, lo desarrolló y lanzó. Sprout introdujo las primeras transacciones blindadas prácticas de zk-SNARK y el pool blindado original, para que la gente pudiera enviar ZEC con el remitente, el destinatario y el importe ocultos, mientras la red seguía comprobando que los saldos cuadraran. El nombre aludía a una cadena joven y en ciernes que el equipo esperaba que creciera.

Por qué importa. Antes de Sprout, todas las cadenas de bloques públicas exponían tus pagos: cualquiera podía ver quién pagaba a quién y cuánto. Sprout fue la primera red activa y sin permisos que ocultó esos detalles y, aun así, demostró que nadie hacía trampa. Esto importa para la privacidad financiera cotidiana, la que esperas del efectivo o de un extracto bancario que nadie más puede leer. También demostró que una sólida privacidad en cadena podía funcionar en la práctica, más allá de un diseño teórico. La Ceremonia de configuración de confianza que lo hizo posible se convirtió en un referente para el trabajo criptográfico posterior, y el sistema de generación de pruebas lento y con gran consumo de memoria que se lanzó con Sprout es precisamente lo que llevó al equipo a desarrollar Sapling dos años después.

### Primer pool blindado

Sprout creó dos tipos de direcciones. Las direcciones transparentes (direcciones t) funcionan como las de Bitcoin, con los detalles visibles en el libro mayor público. Las direcciones blindadas (direcciones z) envían fondos al Sprout [pool protegido](/using-zcash/shielded-pools), donde el remitente, el destinatario y el importe permanecen ocultos. El truco es [zk-SNARKs](/zcash-tech/zk-snarks), pruebas de conocimiento cero que permiten demostrar que una transacción es válida, que no hay doble gasto y que los saldos cuadran, sin revelar ninguno de esos detalles. Sprout fue la primera vez que esto se ejecutó en producción en una criptomoneda activa.

![Las transacciones transparentes revelan al remitente, al destinatario y el monto, mientras que las transacciones protegidas de Sprout ocultan los tres, pero siguen siendo verificables](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### La Ceremonia

El zk-SNARKs de Sprout necesitaba un conjunto de parámetros públicos, y generarlos de forma segura requería una configuración única llamada la Ceremonia. Seis participantes en lugares separados y distantes generaron cada uno una pieza secreta, llamada residuo tóxico. Si alguien lograra reunir alguna vez todas las piezas, podría falsificar ZEC de la nada. El diseño convirtió ese riesgo en una regla sencilla: mientras al menos un participante destruyera su pieza, el secreto completo nunca podría reconstruirse, por lo que la falsificación seguiría siendo imposible. Entre los participantes cuyos nombres se han hecho públicos están Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd y Derek Hinch, de NCC Group. Un participante decidió permanecer en el anonimato.

![La Ceremonia: seis participantes generan fragmentos privados y luego destruyen los residuos tóxicos, dejando únicamente los parámetros públicos de Sprout](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### El origen

Sprout es la base sobre la que se construyen todos los cambios posteriores. Cuando el mecanismo de actualización de la red llegó con Overwinter, etiquetó las reglas originales como ID de rama de consenso 0, lo que simplemente significa que todavía no se ha aplicado ninguna actualización. Todo lo que vino después (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6 y lo que siguió) se apoya en la cadena que inició Sprout. El lanzamiento se anunció en agosto de 2016 para un bloque génesis el 28 de octubre; la Ceremonia se llevó a cabo durante las semanas anteriores, y la marca de tiempo codificada en el bloque génesis indica el 28 de octubre de 2016, a las 07:56 UTC.

![Cronología desde el anuncio de agosto de 2016 hasta la Ceremonia de Parámetros y el lanzamiento de Sprout el 28 de octubre de 2016](/content-images/sprout-timeline-348766352a.webp)
## Visual / Analogía

Sprout funciona como la primera oficina postal con paredes de cristal. Todos pueden ver cómo entran y salen las cartas, y todos pueden comprobar que se pagó cada sello. Nadie puede leer los nombres de los sobres ni ver qué hay dentro.

La Ceremonia funciona como un molde maestro para sellos, cortado en seis piezas y entregado a seis personas en distintas ciudades. Cada persona funde su pieza cuando termina el trabajo. Si falta siquiera una pieza, nadie puede reconstruir el molde e imprimir sellos falsos.

## Errores comunes

- **Llamar a Sprout una actualización de la red.** Sprout es el lanzamiento en sí. Ha estado activo desde el bloque 0, así que no tiene altura de activación.
- **Buscar un Sprout ZIP.** El proceso ZIP empezó más adelante con Overwinter. Sprout se describe en la Zcash Protocolo Especificación y en la construcción Zerocash.
- **Pensar que había que confiar en los seis participantes de la Ceremonia.** Basta con que un participante honesto destruya su pieza para descartar la falsificación de ZEC.
- **Suponer que tu cartera usa hoy el pool Sprout.** La mayoría de las carteras usan pools protegidos más recientes, desde Sapling en adelante.
- **Esperar poder mover ZEC fuera de Sprout después de NU7.** Las transacciones de versión 4 ya no son válidas, por lo que los fondos Sprout no se pueden gastar en la red actual.

## Qué pasó con Sprout en 2026

Sprout dejó de aceptar nuevo valor cuando se activó [Canopy](/zcash-tech/canopy) en 2020. Luego, NU7 cerró la última forma de gastar lo que quedaba.

1. **Septiembre de 2026:** en la consulta a los titulares de monedas NU7, los votantes apoyaron deshabilitar las transacciones Sprout. Consulta [Votación de poseedores de monedas protegidas](/zcash-tech/shielded-coinholder-voting).
2. **6 de noviembre de 2026:** NU7 se activó en el bloque 3,543,405. Rechaza las transacciones de versión 4, el único formato de transacción que puede gastar fondos Sprout ([ZIP 2003](https://zips.z.cash/zip-2003)).
3. **Después:** quedaban alrededor de 12,224 ZEC en el pool, según ZecStats, citado por [CoinCentral](https://coincentral.com/zcash-nu7-mainnet-activation-sprout-freeze). Una semana antes eran alrededor de 22,263 ZEC, según [CoinDesk](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool).

Esas monedas no se pueden gastar con las reglas actuales, ni siquiera para quien tenga las claves correctas. No se han quemado y siguen formando parte de la oferta emitida. ZIP 2003 deja abierta la posibilidad de restaurar el acceso en una actualización futura, pero advierte que quizá nunca se vuelva a habilitar el gasto. Sean Bowe ha propuesto un sistema de recuperación en el que los propietarios demuestran la propiedad y trasladan los fondos a un pool compatible, y no se ha aprobado ningún mecanismo de recuperación. Las direcciones Sprout empiezan por "zc", lo que ayuda al revisar registros de carteras antiguas.
## Glosario

| Término | Significado en lenguaje sencillo |
|---|---|
| zk-SNARK | Una prueba de conocimiento cero que demuestra que una transacción es válida sin revelar quién la envía, quién la recibe ni el monto |
| Pool blindado | El lado privado de Zcash, donde los montos y las partes quedan ocultos. El pool Sprout fue el primero |
| Dirección z y dirección t | Una dirección z está blindada y mantiene los detalles privados. Una dirección t es transparente y muestra los detalles en el libro mayor público |
| La Ceremonia | La configuración multipartita de 2016 que generó los parámetros públicos de Sprout y luego descartó los residuos tóxicos |
| Residuos tóxicos | Los fragmentos de clave secreta de la Ceremonia que debían destruirse para que no se pudiera falsificar ZEC |
| Identificador de rama de consenso 0 | La etiqueta de las reglas de Sprout, que representa la base anterior a cualquier actualización de la red |

## Preguntas frecuentes

¿Sprout cambia mi ZEC o mi privacidad hoy? Solo si todavía tienes ZEC en el pool Sprout. NU7 hizo que ese ZEC no se pudiera gastar el 6 de noviembre de 2026. ZEC en pools más recientes no se ve afectado, y tu privacidad allí depende de la billetera y el pool que uses ahora.

¿Todavía puedo recuperar ZEC que quedó en Sprout? No por ahora. No se ha aprobado ningún mecanismo de recuperación. ZIP 2003 deja abierta la posibilidad de restaurar el acceso en una actualización futura, pero advierte que quizá nunca ocurra, y Sean Bowe ha propuesto un sistema de recuperación. Las monedas no se han quemado.

¿Por qué no hay un número de ZIP para Sprout? El proceso de ZIP comenzó más tarde, con la actualización Overwinter. Sprout es el lanzamiento original, descrito por la especificación de protocolo de Zcash y la construcción Protocolo en la que se basó. ZIP 200 solo menciona Sprout retrospectivamente, como identificador de rama de consenso 0, la base anterior a cualquier actualización.

¿Tenía que confiar en las seis personas de la Ceremonia? La configuración se diseñó de modo que solo hacía falta que una de ellas fuera honesta. Cada persona tenía un fragmento secreto y, mientras un solo participante destruyera el suyo, el secreto completo nunca podría reconstruirse y nadie podría falsificar ZEC. Cinco participantes han sido identificados públicamente y uno mantuvo el anonimato.

¿Es el pool Sprout el que usa mi billetera ahora? Probablemente no. Sprout fue el primer pool blindado, pero actualizaciones posteriores, como Sapling, introdujeron un diseño blindado más rápido, y hoy la mayoría de las billeteras usan pools más recientes. Sprout sigue siendo importante como el trabajo que demostró que podían ejecutarse transacciones privadas y verificables en una red activa.

¿Qué diferenciaba a Sprout de Bitcoin? Bitcoin registra todos los pagos en un libro mayor público, donde los montos y las direcciones son visibles. Sprout añadió transacciones blindadas que ocultan quién envía, quién recibe y el monto, y aun así permiten que la red confirme que la transacción es válida. También conservó las direcciones transparentes, de modo que ambos tipos coexisten en la misma cadena.
## Comprueba tu comprensión

Sprout suele llamarse una actualización de red con una altura de activación. ¿Por qué no es del todo correcto?

<details>
<summary>Respuesta</summary>

Sprout es el lanzamiento original de Zcash, no una actualización posterior. Ha estado activo desde el bloque génesis (bloque 0), el 28 de octubre de 2016, así que no hay una altura de activación que señalar. El mecanismo de actualización de red llegó después y etiquetó las reglas de Sprout como el ID de rama de consenso 0, la base anterior a cualquier actualización.
</details>

### Recursos

[ZIP 200: Mecanismo de actualización de la red](https://zips.z.cash/zip-0200)

[Actualizaciones de la red Zcash](https://z.cash/upgrade/)

[Electric Coin Company: lanzamiento de Zcash Sprout](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: El diseño de la ceremonia](https://electriccoin.co/blog/the-design-of-the-ceremony/)

[ZIP 2003](https://zips.z.cash/zip-2003)

[CoinDesk: Zcash está a punto de congelar 16 millones de dólares en su pool de privacidad más antiguo](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)

### Véase también

[Pools protegidos](/using-zcash/shielded-pools)

[zk-SNARKs](/zcash-tech/zk-snarks)

[Actualizaciones de la red Zcash](/start-here/network-upgrades)

[Qué son ZEC y Zcash](/start-here/what-is-zec-and-zcash)

[Electric Coin Company](/zcash-organizations/electric-coin-company)

## Páginas relacionadas

- [Overwinter](/zcash-tech/overwinter): la primera actualización de red después de Sprout.
- [Sapling](/zcash-tech/sapling): el diseño blindado más rápido que siguió a Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): las pruebas que hacen que las transacciones de Sprout sean privadas y verificables.
- [Pools protegidos](/using-zcash/shielded-pools): cómo se compara el pool de Sprout con los pools que se usan hoy.
- [NU7](/zcash-tech/nu7): la actualización que puso fin al gasto desde el pool de Sprout.
- [Recuperación de fondos](/using-zcash/recovering-funds): contexto sobre las opciones para los saldos antiguos.

---

Serie: [Índice de actualizaciones de la red](/start-here/network-upgrades) · Siguiente: [Overwinter](/zcash-tech/overwinter)