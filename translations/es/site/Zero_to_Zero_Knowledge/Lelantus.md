# Zero to Zero Knowledge: Protocolo Lelantus

**Serie:** [De cero a conocimiento cero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Lelantus es un protocolo de privacidad introducido en 2019. Se basa en Zerocoin y fue utilizado por Firo (antes Zcoin) para realizar transacciones privadas en la cadena. Desde entonces, Firo retiró Lelantus V1.0 en favor de su sucesor, Spark. Esta página explica las ideas detrás de Lelantus, por qué Firo lo reemplazó y cómo se comparan ambos con Zcash.

## Estado

| Protocolo | Estado, según Firo |
|---|---|
| Lelantus V1.0 | Retirado. Ya no es posible acuñar nuevas monedas. El plazo para canjear las monedas que se poseían antes del 18 de enero de 2024 se cerró en el bloque 1,223,500, alrededor del 20 de diciembre de 2025. |
| Spark | Activo en la red principal desde el 18 de enero de 2024. Hoy es el protocolo de transacciones privadas de Firo. |

Los detalles y las fechas figuran en los anuncios de Firo: [Spark ya está activo](https://firo.org/2024/01/18/spark-is-live.html) y [Cierre del período de canje de Lelantus V1.0](https://firo.org/2025/11/28/lelantus-v1-closing.html).

## De dónde viene

Zcash y Firo partieron de fundamentos distintos. Zcash se basa en el protocolo **Zerocash** y zk-SNARKs. Firo se basa en **Zerocoin**, y sus protocolos de privacidad han evolucionado por etapas:

1. **Zerocoin**: el diseño original; posteriormente se demostró que no era sólido.
2. **Sigma**: eliminó la configuración de confianza, pero solo permitía acuñar denominaciones fijas.
3. **Lelantus**: eliminó las denominaciones fijas.
4. **Spark**: el sucesor de Lelantus, con direcciones propias y un diseño modular de pruebas.

## El problema de Sigma

Los usuarios de Sigma solo podían acuñar monedas de denominaciones fijas. Esto dividía el conjunto de anonimato por denominación, lo que hacía más pequeño cada conjunto. También abría la puerta al análisis temporal entre una acuñación y su posterior canje, y al problema del «cambio contaminado», en el que el cambio de un gasto puede vincularse con la entrada.

## Cómo Lelantus mejoró la privacidad

Lelantus permite a los usuarios acuñar monedas de cualquier valor en un único conjunto más grande, lo que:

- elimina los conjuntos de anonimato por denominación,
- reduce los ataques temporales entre la acuñación y el canje,
- elimina el problema del cambio contaminado, porque los canjes parciales conservan el remanente y ocultan los importes.

## Ideas clave

- **Compromisos de monedas.** Un compromiso de moneda es un compromiso con doble ocultamiento del número de serie y el valor de la moneda. Cumple una función similar a la de una nota en Zcash. Se publica en el libro mayor cuando se crea la moneda.
- **Basecoin a zerocoin.** Los usuarios pasan de un «basecoin» transparente a monedas privadas. Como en Zcash, las transacciones transparentes son una opción explícita.
- **Pruebas de uno entre muchos.** Permiten que quien gasta demuestre que uno de los compromisos de un conjunto grande le pertenece y recupere los valores necesarios para comprobar el saldo, sin revelar cuál es y sin una configuración de confianza. En la investigación de Monero aparece una técnica relacionada (véase [CryptoNote](/zero-to-zero-knowledge/cryptonote)).
- **Dandelion++.** Firo oculta la dirección IP del nodo que difunde una transacción. En la fase *stem*, la transacción se envía a un par aleatorio; en la fase *fluff*, pasa a la difusión normal, por lo que es difícil rastrear su origen.

## Spark: el sucesor

Spark está diseñado para ocultar al emisor, al receptor y el importe. Según Firo, utiliza un conjunto modular de pruebas de conocimiento cero, cada una de las cuales cubre una propiedad específica, en lugar de un único circuito complejo, y no requiere una configuración de confianza. Spark tiene su propio formato de direcciones, separado de las direcciones transparentes de Firo.

En agosto de 2026, Firo divulgó una vulnerabilidad que afectaba a los gastos de Spark con varias entradas y publicó una mitigación. Consulta [Informe de Firo](https://firo.org/2026/08/13/spark-vulnerability-mitigated.html) para conocer los detalles y el estado posterior, ya que el problema aún se estaba resolviendo cuando se publicó.

## Comparación con Zcash

| | Firo (Lelantus, ahora Spark) | Pools protegidos de Zcash |
|---|---|---|
| Fundamento | Linaje de Zerocoin | Linaje de Zerocash |
| Prode sistema | Pruebas de uno entre muchos y otras pruebas de conocimiento cero; sin configuración de confianza | zk-SNARKs (Orchard usa Halo 2, sin configuración de confianza) |
| Conjunto de anonimato | Conjunto grande de monedas | Cada nota del pool protegido |
| Transacciones transparentes | Opcionales, elegidas explícitamente | Opcionales, elegidas explícitamente |

## Lecturas adicionales

- [De cero a conocimiento cero](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa
- [Pools protegidos](/using-zcash/shielded-pools): cómo funcionan los pools de Zcash
- [Tecnología de Firo](https://firo.org/about/tech/): descripción de sus protocolos por parte de Firo