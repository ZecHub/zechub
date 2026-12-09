<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Equihash

> Equihash es el acertijo de prueba de trabajo que Zcash resuelven los mineros para producir bloques. Zcash lo utiliza con los parámetros n = 200 y k = 9 desde el lanzamiento de la red en octubre de 2016.

Lo que aprenderás: qué acertijo resuelve realmente un minero de Equihash, por qué resolverlo requiere mucha memoria mientras que comprobarlo apenas requiere nada, dónde se encuentra la solución en un bloque, cómo la dificultad mantiene la llegada de bloques cada 25 segundos y cómo terminó el debate de 2018 sobre el hardware de minado.

Equihash es una prueba de trabajo que requiere mucha memoria, diseñada por Alex Biryukov y Dmitry Khovratovich, de la Universidad de Luxemburgo, y presentada en el simposio NDSS en febrero de 2016. Se basa en el problema del cumpleaños generalizado: a partir de una lista larga de cadenas seudaleatorias, hay que encontrar un grupo pequeño cuyos elementos tengan un XOR igual a cero. Los desarrolladores de Zcash la añadieron a la versión alfa de Testnet en abril de 2016, en sustitución de la prueba de trabajo SHA-256d que usaba Bitcoin. La [especificación del protocolo](https://zips.z.cash/protocol/protocol.pdf) resume el objetivo: Zcash «intentaba abordar el problema de la centralización del minado mediante el uso del algoritmo de prueba de trabajo Equihash, que requiere mucha memoria».

Por qué importa. La prueba de trabajo es lo que hace costoso reescribir el historial de Zcash. Cada bloque debe incluir una solución Equihash válida, y los nodos siguen la cadena válida con más trabajo acumulado. La elección del acertijo también determina qué hardware puede minar, por lo que Equihash estuvo en el centro de uno de los mayores debates de la comunidad.

## En resumen

- **Qué es:** una prueba de trabajo que requiere mucha memoria y se basa en el problema del cumpleaños generalizado ([Biryukov y Khovratovich, 2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)).
- **Versión de Zcash:** n = 200 y k = 9 en Mainnet y Testnet. Una solución consta de 512 posiciones en una lista de 2.097.152 cadenas de 200 bits cada una, generadas con BLAKE2b a partir de la cabecera del bloque.
- **Diseño asimétrico:** los solucionadores del desafío de minado de Zcash de 2016 necesitaban al menos 144 MiB de RAM para encontrar casi todas las soluciones; cada ejecución encuentra un promedio de unas 1,88 soluciones. Un nodo comprueba una solución recalculando solo 512 cadenas.
- **Comprobación del bloque:** la solución de 1.344 bytes se incluye en la cabecera del bloque, y el hash SHA-256d de toda la cabecera debe ser igual o inferior al objetivo codificado en `nBits`.
- **Dificultad:** se recalcula después de cada bloque. Desde [NU7](./NU7.md), el objetivo es producir un bloque cada 25 segundos y se calcula el promedio de los últimos 102 bloques.
- **ASIC:** el hardware de minado Equihash llegó en 2018. Después, un panel comunitario organizado por Zcash Foundation votó en contra de dar prioridad a la resistencia a los ASIC, y Zcash nunca cambió su prueba de trabajo.
- **De cara al futuro:** [Crosslink](./Crosslink_Protocol.md), una propuesta de Shielded Labs, añadiría finalización mediante prueba de participación, pero mantendría el minado mediante prueba de trabajo. No está activa en Mainnet.

## Analogía visual

Imagina que te reparten unos dos millones de cartas, cada una impresa con un patrón aleatorio de 200 símbolos que depende del bloque que quieres minar. Tu tarea consiste en encontrar 512 cartas cuyos patrones se cancelen por completo al apilarlas. La forma práctica de hacerlo es trabajar por rondas: emparejas las cartas cuyos primeros 20 símbolos coinciden, luego emparejas esas parejas según los siguientes 20 símbolos, y así sucesivamente, hasta completar nueve rondas. Necesitas una mesa muy grande para extender las cartas: esa mesa representa la memoria. Quien comprueba tu respuesta no necesita ninguna mesa: le entregas los números de las 512 cartas, vuelve a imprimir solo esas cartas y comprueba que los patrones se cancelen y que las parejas se hayan formado en el orden correcto.

## Cómo encuentra una solución un minero

Las reglas se encuentran en las secciones 7.7.1 y 5.4.1.11 de la [especificación del protocolo](https://zips.z.cash/protocol/protocol.pdf).

1. **Toma la cabecera sin la solución.** La entrada consta de la versión del bloque, el hash del bloque anterior, la raíz Merkle, el hash de compromisos del bloque, la hora, `nBits` y un nonce de 32 bytes.
2. **Genera la lista.** Se aplica BLAKE2b, personalizado con `ZcashPoW` y los valores de n y k, a esa entrada más un contador. Cada llamada produce 50 bytes, es decir, dos cadenas de 200 bits; por tanto, se necesitan 1.048.576 llamadas para generar la lista completa de 2.097.152 cadenas.
3. **Busca en ella.** Encuentra 512 posiciones distintas de la lista cuyas cadenas tengan un XOR igual a cero. Equihash añade reglas llamadas vinculación al algoritmo: dentro de la solución, cada grupo alineado de 2, 4, 8 y así sucesivamente hasta 256 cadenas debe tener ya un XOR igual a un valor que empiece con 20, 40, 60 y así sucesivamente hasta 160 bits cero; además, las dos mitades de cada grupo deben estar en un orden fijo. Los diseñadores añadieron estas reglas para impedir que otros métodos generen fácilmente muchas soluciones adicionales a partir de la misma lista y para que no se pueda volver a presentar un conjunto de posiciones en un orden distinto.
4. **Codifícala.** Cada posición se escribe como un número de 21 bits. 512 veces 21 bits equivalen a 1.344 bytes.
5. **Comprueba la dificultad.** Incluye la solución en la cabecera y calcula el hash de toda la cabecera con SHA-256d. Si el resultado es igual o inferior al objetivo, el bloque supera la comprobación de prueba de trabajo. Si no, cambia el nonce y vuelve a empezar. Cada ejecución encuentra un promedio de unas 1,88 soluciones válidas ([Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)), y cada una se prueba por separado frente al objetivo.

## Dónde se encuentra la solución en un bloque

La cabecera de un bloque Zcash sigue el formato de Bitcoin, con un campo de compromiso adicional, un nonce más grande y la solución Equihash (especificación del protocolo, sección 7.6).

| Campo | Bytes | Contenido |
|---|---|---|
| `nVersion` | 4 | Versión del bloque, actualmente 4 |
| `hashPrevBlock` | 32 | Hash SHA-256d de la cabecera del bloque anterior |
| `hashMerkleRoot` | 32 | Raíz Merkle de las transacciones del bloque |
| `hashBlockCommitments` | 32 | Desde NU5, hash de la raíz del historial de la cadena y de la raíz de los datos de autorización de las transacciones ([ZIP 244](https://zips.z.cash/zip-0244)); las actualizaciones anteriores usaban el campo para otras raíces |
| `nTime` | 4 | Marca de tiempo en formato Unix |
| `nBits` | 4 | Objetivo en formato compacto, igual que en Bitcoin |
| `nNonce` | 32 | Campo libre que el minero cambia entre intentos (4 bytes en Bitcoin) |
| `solutionSize` | 3 | Siempre 1.344 |
| `solution` | 1.344 | La solución Equihash |

La cabecera tiene 1.487 bytes. El campo de tamaño debe usar la codificación más corta posible. La especificación explica por qué: de lo contrario, un minero podría probar varias codificaciones de la misma solución frente al objetivo, en vez de una sola.

## Por qué resolver requiere memoria y comprobar no

- **Resolución.** El método ronda por ronda (el algoritmo de Wagner) mantiene en memoria la lista completa y las combinaciones que genera, y las ordena en cada ronda. Un [análisis publicado por Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) en noviembre de 2016, financiado por la empresa Zcash, determinó que los solucionadores presentados al [desafío de minero de código abierto](https://zodl.com/open-source-miner-winners/) de Zcash necesitaban al menos 144 MiB para encontrar casi todas las soluciones de forma eficiente, y que una versión limitada a 128 MiB aún podía encontrar el 97 %.
- **Comprobación.** Un nodo vuelve a calcular solo las 512 cadenas indicadas en la solución y comprueba las reglas del XOR y del orden. El artículo Equihash califica la verificación de «instantánea», ya que solo requiere un hash por cada cadena de la solución: 512 en el caso de Zcash.
- **Más memoria no significa más velocidad.** Por encima del mínimo, la memoria adicional ayuda poco; sobre todo, permite que una máquina ejecute varias instancias del solucionador al mismo tiempo (Openwall).
- **Una heurística, no una prueba.** Los diseñadores de Equihash argumentaron que reducir la memoria requiere mucha más computación. Una [nota de 2017](https://doi.org/10.1145/3140649.3140652) de Leo Alcock y Ling Ren señaló que no se conoce ningún límite para esta compensación, dijo que sus hallazgos no revelan ninguna amenaza inmediata y concluyó que Equihash debe tratarse como un esquema heurístico sin garantías de seguridad demostradas formalmente.

## Dificultad y tiempo entre bloques

A diferencia de Bitcoin, Zcash recalcula el objetivo y, por tanto, la dificultad después de cada bloque. La regla se basa en DigiShield v3/v4, con algunas simplificaciones (especificación del protocolo, sección 7.7.3):

1. Calcula el objetivo promedio de los últimos 102 bloques (17 antes de NU7).
2. Mide cuánto tardaron esos bloques, usando la mediana de las marcas de tiempo de 11 bloques en cada extremo del intervalo, en lugar de marcas de tiempo individuales.
3. Atenúa la diferencia respecto al tiempo previsto: solo cuenta una cuarta parte.
4. Limita el resultado a un valor entre el 84 % y el 132 % del tiempo previsto. Por tanto, el nuevo objetivo puede estar como máximo un 16 % por debajo o un 32 % por encima del objetivo promedio.
5. Escala el objetivo promedio según la proporción entre el tiempo medido y el tiempo previsto, sin superar nunca el objetivo más fácil permitido por las reglas.

El tiempo previsto entre bloques ha cambiado dos veces:

| Desde | Intervalo objetivo | Ventana de promedio |
|---|---|---|
| Lanzamiento, octubre de 2016 | 150 segundos | 17 bloques (2.550 segundos) |
| [Blossom](./Blossom.md), bloque 653.600, diciembre de 2019 ([ZIP 208](https://zips.z.cash/zip-0208)) | 75 segundos | 17 bloques (1.275 segundos) |
| [NU7](./NU7.md), bloque 3.543.405, noviembre de 2026 ([ZIP 218](https://zips.z.cash/zip-0218)) | 25 segundos | 102 bloques (2.550 segundos) |

[ZIP 218](https://zips.z.cash/zip-0218) aumentó la ventana a 102 bloques para volver a suavizar la dificultad durante 2.550 segundos de tiempo real, como en el lanzamiento. Da dos motivos: no facilitar los ataques de manipulación de la dificultad y reducir las fluctuaciones a corto plazo en los tiempos entre bloques.

Otras reglas importantes para los mineros:

- **Marcas de tiempo:** la hora de un bloque debe ser posterior a la hora mediana de los 11 bloques anteriores y no puede ser más de 90 minutos posterior. Los nodos también rechazan los bloques con una hora que se adelante más de dos horas a su propio reloj.
- **Solo en Testnet:** un bloque de Testnet cuya hora sea más de 450 segundos posterior a la del bloque anterior puede minarse con la dificultad mínima. Mainnet no tiene esta regla.
- **La mejor cadena:** cada bloque cuenta como trabajo en proporción inversa a su objetivo, y los nodos siguen la cadena válida con más trabajo total.

## El minado en la práctica

- **Los pools** se comunican con los mineros mediante la versión Zcash del protocolo Stratum, [ZIP 301](https://zips.z.cash/zip-0301). El pool fija la primera parte del nonce de 32 bytes para cada conexión, de modo que los mineros no repitan el trabajo de los demás, y el minero modifica el resto. El pool envía un objetivo con `mining.set_target`, y el minero presenta cada solución que lo cumple mediante `mining.submit`. Estas presentaciones son las shares que el pool contabiliza al pagar a los mineros.
- **La tasa de hash** se cuenta en soluciones por segundo (Sol/s) y sus múltiplos, como kSol/s. No se puede comparar con los hashes por segundo que se usan para las monedas basadas en SHA-256.
- **Hardware:** las GPU y las CPU aún pueden ejecutar solucionadores Equihash, pero compiten con los ASIC Equihash en la misma red. La [Zcash guía de minado](/using-zcash/zcash-mining-guide) cubre el hardware, los pools y la rentabilidad.

## Los ASIC y el debate de 2018

- **Abril de 2016:** la publicación de Zcash Company, [¿Por qué Equihash?](https://zodl.com/why-equihash/), decía que consideraba improbable que aparecieran ASIC rentables «en un futuro previsible» y que podría volver a cambiar la prueba de trabajo si encontraba un fallo en Equihash.
- **Noviembre de 2016:** el análisis [Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) observó que Equihash requiere mucha memoria, pero no la requiere de forma secuencial, y previó que aparecería hardware de minado personalizado «si/cuando hubiera suficientes incentivos percibidos».
- **Mayo de 2018:** Bitmain [anunció](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash) el Antminer Z9 mini, un ASIC para Equihash, cuya entrega estaba prevista para junio. [Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/) dijo que investigaría la resistencia a los ASIC y prepararía una ZIP si consideraba necesario hacerlo. Zcash Company [dijo](https://zodl.com/zcash-company-statement-on-asics/) que no adoptaba una postura técnica mientras enviaba Overwinter y Sapling, pero que consideraría una actualización que siguiera el proceso de ZIP.
- **Junio de 2018:** en Zcon0, Montreal, un panel de gobernanza comunitaria organizado por Zcash Foundation votó 45 a 19 en contra de dar prioridad a la resistencia a los ASIC y 38 a 26 a favor de investigar opciones a más largo plazo ([CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)).
- **El resultado:** no hubo cambios. La especificación actual del protocolo sigue fijando n = 200 y k = 9. Otras monedas que habían reutilizado los parámetros de Zcash tomaron sus propias decisiones: Bitcoin Gold, por ejemplo, [anunció en junio de 2018](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/) que pasaría a Equihash con n = 144 y k = 5.

## Equihash y el futuro de Zcash

- **NU7 no cambió el acertijo.** Para los mineros, cambió el intervalo entre bloques, la ventana de promedio, el subsidio por bloque y la distribución de las comisiones. Los parámetros de Equihash siguieron iguales.
- **Crosslink mantiene el minado.** Las preguntas frecuentes [Crosslink de Shielded Labs](https://shieldedlabs.net/crosslink-faq/) dicen que Zcash «sigue siendo una blockchain de prueba de trabajo» según su diseño: los mineros siguen produciendo bloques, y los finalizadores respaldados por ZEC en staking añaden una capa de finalidad junto a ellos. Crosslink sigue siendo una propuesta. Necesitaría una ZIP y un fuerte respaldo de la comunidad y de los titulares de monedas para formar parte de una actualización de red.

## Errores comunes

- **«Equihash es una función hash».** Es un acertijo de prueba de trabajo. Usa BLAKE2b para crear su lista, y la comprobación final de la dificultad usa SHA-256d.
- **«Equihash no se puede minar con ASIC».** Sí se puede. Desde 2018 se venden ASIC Equihash.
- **«Más RAM significa más tasa de hash».** Solo hasta alcanzar la cantidad que necesita el solucionador. Después, la memoria adicional permite principalmente ejecutar más instancias del solucionador.
- **«Sol/s equivale a H/s».** No. Sol/s cuenta las soluciones de Equihash, y una ejecución del solucionador encuentra unas dos.
- **«NU7 cambió el algoritmo de minado».** No. El ajuste de dificultad redujo el trabajo por bloque para alcanzar intervalos de 25 segundos, pero los mineros resuelven el mismo acertijo.
- **«Crosslink reemplazará a los mineros».** Según sus diseñadores, no. Añade finalidad sobre la prueba de trabajo.

## Glosario

| Término | Significado en palabras sencillas |
|---|---|
| Proof of work (PoW) | Un acertijo costoso de resolver y barato de comprobar, que se usa para decidir quién añade el siguiente bloque |
| Equihash | La prueba de trabajo que requiere mucha memoria y que usa Zcash, con n = 200 y k = 9 |
| Generalized birthday problem | Encontrar varias cadenas en una lista cuyo XOR sea cero; el problema matemático en el que se basa Equihash |
| Wagner's algorithm | El método por rondas para resolver el problema del cumpleaños generalizado |
| Algorithm binding | Reglas adicionales de Equihash que solo aceptan soluciones con la forma de la salida del método por rondas |
| Nonce | Un campo de 32 bytes de la cabecera que el minero cambia entre intentos |
| Target | El número que el hash de la cabecera no debe superar; un objetivo menor implica mayor dificultad |
| `nBits` | La codificación compacta del objetivo que se almacena en cada cabecera de bloque |
| Block target spacing | El tiempo promedio entre bloques al que apunta el ajuste de dificultad: 25 segundos desde NU7 |
| Sol/s | Soluciones por segundo, la unidad de la tasa de hash de Equihash |
| Stratum | El protocolo que usan los pools y los mineros para compartir trabajo ([ZIP 301](https://zips.z.cash/zip-0301)) |
| ASIC | Un chip diseñado para una sola tarea; en este caso, resolver Equihash |

## Preguntas frecuentes

**¿Zcash ha cambiado alguna vez su prueba de trabajo?** No. Los parámetros son n = 200 y k = 9 desde el lanzamiento. Blossom y NU7 cambiaron la frecuencia con la que llegan los bloques, no el acertijo.

**¿Por qué la cabecera de un bloque Zcash es mucho más grande que la de Bitcoin?** Sobre todo por la solución Equihash de 1.344 bytes y por el nonce de 32 bytes, en lugar de uno de 4.

**¿Por qué a veces se encuentran bloques de Testnet con muy poco trabajo?** Testnet acepta un bloque con dificultad mínima cuando su hora es más de 450 segundos posterior a la del bloque anterior. Mainnet no lo hace.

**¿Puedo minar Zcash con una tarjeta gráfica?** Puedes ejecutar un solucionador en GPU, pero competirás con los ASIC en la misma red. Lee primero la [Zcash guía de minado](/using-zcash/zcash-mining-guide) y comprueba la rentabilidad.

**¿Equihash afecta a mi privacidad?** No. La prueba de trabajo protege la producción de bloques. Lo que revela una transacción depende de los pools blindados y los tipos de dirección que utilice; consulta [Quién puede ver tu pago Zcash (Zcash payment)](/start-here/who-can-see-your-zcash-payment).

## Pon a prueba tus conocimientos

1. ¿Cuántas posiciones de la lista tiene una solución Zcash Equihash y por qué ocupa 1.344 bytes?
2. ¿Qué dos comprobaciones debe superar la prueba de trabajo de un bloque?
3. ¿Por qué NU7 aumentó la ventana de promedio de 17 a 102 bloques?
4. ¿Qué decidió el panel comunitario de junio de 2018 sobre la resistencia a los ASIC?

Respuestas: (1) 512 posiciones de 21 bits cada una, y 512 × 21 bits = 1.344 bytes; (2) la solución debe ser una solución Equihash válida, y el hash SHA-256d de toda la cabecera debe ser igual o inferior al objetivo; (3) para suavizar la dificultad durante 2.550 segundos de tiempo real con intervalos de 25 segundos, de modo que no resulte más fácil manipularla y haya menos fluctuaciones en los tiempos entre bloques; (4) votó 45 a 19 en contra de dar prioridad a la resistencia a los ASIC, y Zcash mantuvo Equihash.

### Recursos

[Equihash: Prueba de trabajo asimétrica basada en el problema del cumpleaños generalizado (NDSS 2016)](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf), versión completa en el [Archivo ePrint de criptología](https://eprint.iacr.org/2015/946)

[Zcash Especificación del protocolo, secciones 7.6 y 7.7](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301: Protocolo Stratum Zcash](https://zips.z.cash/zip-0301)

[ZIP 208: Intervalo objetivo entre bloques más corto](https://zips.z.cash/zip-0208)

[ZIP 218: Intervalo objetivo de 25 segundos entre bloques](https://zips.z.cash/zip-0218)

[Nuevo lanzamiento alfa: Equihash y recompensa para los fundadores (abril de 2016)](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[¿Por qué Equihash? (abril de 2016)](https://zodl.com/why-equihash/)

[Un análisis del uso de Zcash del esquema de prueba de trabajo Equihash (Openwall, noviembre de 2016)](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[Anuncio de los ganadores del desafío de minero de código abierto (diciembre de 2016)](https://zodl.com/open-source-miner-winners/)

[Una nota sobre la seguridad de Equihash (2017)](https://doi.org/10.1145/3140649.3140652)

[Bitmain presenta su último ASIC de criptomonedas, capaz de minar Zcash (CoinDesk, mayo de 2018)](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[El papel de Zcash Foundation en el debate sobre la resistencia de Zcash a los ASIC (mayo de 2018, archivado)](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Zcash Declaración de la empresa sobre los ASIC (mayo de 2018)](https://zodl.com/zcash-company-statement-on-asics/)

[Zcash vota contra la resistencia a los ASIC, lo que beneficia a los grandes mineros (CoinDesk, junio de 2018)](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[Crosslink Preguntas frecuentes (Shielded Labs)](https://shieldedlabs.net/crosslink-faq/)

## Páginas relacionadas

| Página | Motivo de la relación |
|---|---|
| [Zcash Guía de minado](/using-zcash/zcash-mining-guide) | cómo conectar hardware de minado a un pool |
| [Zcash Pools de minado](/using-zcash/zcash-mining-pools) | pools que aceptan mineros de Equihash |
| [NU7](./NU7.md) | la actualización que redujo los bloques a 25 segundos |
| [Blossom](./Blossom.md) | la actualización que redujo los bloques de 150 a 75 segundos |
| [Qué cambia realmente con los bloques de 25 segundos](/research/what-25-second-blocks-actually-change) | la ventana de dificultad y los bloques obsoletos después de NU7 |
| [Crosslink Protocolo](./Crosslink_Protocol.md) | la capa de finalidad propuesta que se añadiría junto a la prueba de trabajo |
| [Funciones hash](/zero-to-zero-knowledge/hash-functions) | BLAKE2b, SHA-256 y las demás funciones hash que hay detrás de Zcash |

---
