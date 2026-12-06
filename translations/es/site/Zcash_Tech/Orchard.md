<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Orchard

> Orchard es el protocolo de pagos blindados que NU5 introdujo en el bloque 1,687,104 (31 de mayo de 2022 UTC). El pool Orchard fue el principal pool blindado de Zcash hasta que NU6.3 (Ironwood) hizo que fuera solo de salida el 28 de julio de 2026.

Lo que aprenderás: cómo se compone una transacción Orchard, qué cambió respecto a Sapling y por qué «Orchard» ahora denomina tanto a un protocolo que sigue en uso como a un pool del que los fondos solo pueden salir.

Orchard es el tercer protocolo blindado de Zcash, después de [Sprout](../zcash-tech/sprout) y [Sapling](../zcash-tech/sapling). Está definido en [ZIP 224](https://zips.z.cash/zip-0224) y, con todo detalle, en la [Zcash Especificación del protocolo](https://zips.z.cash/protocol/protocol.pdf). Se activó con [NU5](../zcash-tech/nu5), junto con el formato de transacción versión 5 ([ZIP 225](https://zips.z.cash/zip-0225)) y las direcciones unificadas ([ZIP 316](https://zips.z.cash/zip-0316)). ZIP 224 atribuye a Ying Tong Lai su autoría original, con Daira-Emma Hopwood, Jack Grigg, Sean Bowe y Kris Nuttycombe como responsables. La implementación de referencia es el crate [`orchard`](https://github.com/zcash/orchard) Rust, y sus pruebas se generan con [Halo](../zcash-tech/halo) 2.

Por qué importa. ZIP 224 expone dos razones por las que Zcash necesitaba un nuevo protocolo blindado. Las pruebas de Sprout y Sapling dependen de parámetros de ceremonias de configuración confiable, y cualquiera que conociera el secreto tras esos parámetros podría crear pruebas falsas y falsificar ZEC. Ninguno de los dos protocolos funciona tampoco con las formas eficientes conocidas de crear pruebas recursivas, que Zcash quería para la escalabilidad futura. Orchard responde a ambos problemas: Halo 2 no necesita configuración confiable, y las curvas de Orchard se eligieron para que la recursión sea posible en una actualización futura. Además, una transacción Orchard revela menos sobre su propia estructura que una de Sapling. El pool Orchard ya no acepta nuevos depósitos, pero el protocolo continúa: el pool [Ironwood](../zcash-tech/ironwood) lo ejecuta con un circuito corregido.

## TL;DR

- Orchard se activó con NU5 en el bloque 1,687,104 (31 de mayo de 2022 UTC). ZIP 224 enumera lo que cambia respecto a Sapling.
- Una transacción Orchard contiene un conjunto de **acciones**. Cada acción gasta una nota y crea una nota, y cualquiera de los dos lados puede ser un relleno ficticio de valor cero. Una prueba Halo 2 cubre todo el conjunto.
- Sustituye las pruebas Groth16 y las curvas BLS12-381/Jubjub de Sapling por Halo 2 y el ciclo de curvas Pallas/Vesta, por lo que no hay configuración confiable.
- No existe una dirección Orchard independiente. Los receptores Orchard están dentro de direcciones unificadas (`u1…`).
- Desde NU6.3 (28 de julio de 2026), el pool Orchard es solo de salida. El protocolo Orchard continúa en el pool Ironwood, y una billetera actual que paga a un receptor Orchard envía los fondos a Ironwood.

## Analogía visual

Una transacción Sapling es como una oficina de correos con dos mostradores: uno para los paquetes que salen y otro para los que entran. Nadie puede mirar dentro de los paquetes, pero cualquiera en la fila puede contar cuántas personas usaron cada mostrador. Orchard sustituye los mostradores por una fila de cabinas idénticas. En cada cabina entregas un paquete sellado y recibes otro, y algunos paquetes están vacíos deliberadamente. Desde fuera puedes contar las cabinas, pero no distinguir cuántos paquetes eran reales.

## El protocolo y el pool

Desde NU6.3, los ZIP usan el nombre para dos cosas distintas ([ZIP 229](https://zips.z.cash/zip-0229)):

| Término | Qué significa |
|---|---|
| Orchard protocol | El diseño criptográfico: las curvas Pallas y Vesta, el hash Sinsemilla, el circuito Action y el funcionamiento de las notas, los compromisos de notas, los anuladores, las claves y el cifrado de notas |
| Orchard pool | El pool de valor que creó NU5, con su propio árbol de compromisos de notas, anclas y balance del pool de valor de la red. Solo de salida desde NU6.3 |
| Ironwood pool | Un segundo pool del protocolo Orchard, creado por NU6.3, con su propio árbol y balance |

Esta página trata del protocolo. Para conocer el estado del pool y el traslado a Ironwood, consulta [Ironwood](../zcash-tech/ironwood) y [Pools blindados](../using-zcash/shielded-pools).

## Cómo funciona Orchard

Las transacciones Orchard se construyen a partir de **descripciones de acciones**. Cada acción es un gasto emparejado con una salida: consume una nota y crea otra. Cualquiera de las dos mitades puede ser un relleno ficticio, una nota con valor cero que solo ocupa el espacio. Todas las acciones de una transacción forman su conjunto Orchard.

Sapling funciona de forma diferente. Tiene descripciones separadas de gasto y salida, por lo que cualquiera puede contar los gastos y las salidas de una transacción. Las notas de diseño de [Orchard](https://zcash.github.io/orchard/design/actions.html) explican la compensación. Los JoinSplits de Sprout ocultaban parte de la estructura de una transacción, pero eran voluminosos. La división de Sapling abarató mucho la creación de salidas, pero mostraba la estructura, por lo que su constructor de transacciones rellena las transacciones hasta alcanzar al menos un gasto y dos salidas. Las acciones vuelven a ocultar la estructura y, al mismo tiempo, equilibran el valor mediante compromisos de valor al estilo de Sapling. Una billetera rellena las mitades no utilizadas con elementos ficticios y puede añadir acciones ficticias completas, de modo que el número de acciones no revela cuántos gastos y salidas reales tiene una transacción.

Un conjunto Orchard contiene **una prueba Halo 2 que cubre todas las acciones del conjunto**, y los nodos la verifican con la clave de verificación Orchard. Entre otras cosas, la prueba demuestra que cada nota real que se gasta está en el árbol de compromisos de notas. La ruta Merkle que lo prueba es una entrada privada de la prueba y nunca se publica. Todas las acciones de un conjunto usan la misma **ancla**, una raíz del árbol de compromisos de notas Orchard de un bloque anterior.

Cada acción coloca estos campos on-chain ([ZIP 225](https://zips.z.cash/zip-0225)):

| Campo | Tamaño | Función |
|---|---|---|
| Value commitment (`cv`) | 32 bytes | Se compromete con el valor de la nota gastada menos el valor de la nueva nota, de modo que el conjunto pueda equilibrarse sin mostrar cantidades |
| Nullifier (`nf`) | 32 bytes | Marca la nota gastada como utilizada, sin mostrar qué nota era |
| Randomized verification key (`rk`) | 32 bytes | La clave con la que se verifica la firma de autorización de gasto de la acción |
| Note commitment (`cmx`) | 32 bytes | Compromiso con la nueva nota, añadido al árbol de compromisos de notas |
| Ephemeral key | 32 bytes | Una clave pública Pallas de un solo uso utilizada para cifrar la nueva nota |
| Note ciphertext (`encCiphertext`) | 580 bytes | La nueva nota y su campo memo, cifrados para el destinatario |
| Outgoing ciphertext (`outCiphertext`) | 80 bytes | Permite al remitente descifrar más tarde lo que envió, con su [clave de visualización saliente](../zcash-tech/outgoing-view-keys) |

Fuera de las acciones, el conjunto tiene un byte de indicadores que activa o desactiva gastos y salidas para todo el conjunto, el valor neto que entra o sale del pool (`valueBalanceOrchard`), el ancla, la prueba, una firma de autorización de gasto de 64 bytes por acción y una firma vinculante que enlaza los compromisos de valor con `valueBalanceOrchard`. Cada acción ocupa 820 bytes, y la prueba ocupa 2,720 bytes más 2,272 bytes por acción. ZIP 225 y la sección Descripciones de acciones de la especificación del protocolo contienen la estructura exacta.

## Qué cambió respecto a Sapling

ZIP 224 describe Orchard como un protocolo que sigue de cerca el diseño de Sapling, con estas diferencias:

| | Sapling | Orchard |
|---|---|---|
| Sistema de pruebas | Groth16, con parámetros de una ceremonia multipartita | Halo 2 con aritmetización PLONKish, sin configuración confiable |
| Curvas | BLS12-381, con Jubjub incrustada en ella | Pallas y Vesta, que forman un ciclo |
| Partes de la transacción | Descripciones separadas de gasto y salida | Acciones, cada una con un gasto más una salida |
| Pruebas | Una por gasto y una por salida | Una por conjunto |
| Hash para los compromisos de notas y el árbol | Hash Pedersen Bowe–Hopwood | Sinsemilla |
| Función de anulación | BLAKE2s | Poseidon, más un punto de curva |
| Firmas | RedJubjub | RedPallas |
| Diversificadores | Solo algunos diversificadores producen una dirección válida | Cada diversificador produce una dirección válida |
| Formato de dirección | Direcciones `zs…` Sapling | Sin cadena de dirección independiente; los receptores Orchard están dentro de direcciones unificadas (`u1…`) |
| Derivación de claves ZIP 32 | Reforzada y no reforzada | Solo reforzada |

Algunas de estas diferencias requieren una breve explicación:

- **Pallas y Vesta.** El número de puntos de cada curva equivale al tamaño del campo base de la otra curva, lo que convierte al par en un ciclo. Pallas es la «curva de aplicación» que usan las claves, notas y firmas de Orchard. Vesta es la «curva de circuito» sobre la que se calculan las pruebas Halo 2. ZIP 224 utiliza solo la mitad del ciclo. El ciclo completo, al igual que el soporte de Halo 2 para pruebas recursivas, se dejó para futuras actualizaciones, y las pruebas Orchard no son recursivas.
- **Sinsemilla.** Un hash diseñado para ser barato dentro de circuitos Halo 2. Orchard lo utiliza para los compromisos de notas, para la clave de visualización entrante y para el árbol de compromisos de notas.
- **Un hash de grupo infalible.** Sapling derivaba puntos de dirección con un hash que podía fallar, por lo que solo funcionaban algunos diversificadores. Orchard aplica hash sobre la curva con el método «SWU simplificado», que siempre tiene éxito, por lo que cada diversificador produce una dirección válida.

## Claves y direcciones

El árbol de claves de Orchard se parece mucho al de Sapling, con las simplificaciones enumeradas en ZIP 224 y en las [Orchard notas de diseño sobre claves](https://zcash.github.io/orchard/design/keys.html):

- Una clave de gasto proporciona una **clave de autorización de gasto** (para firmar), una **clave de derivación de anuladores** (`nk`) y un aleatorizador llamado `rivk`. La **clave de visualización completa** está formada por la clave de validación de gasto `ak`, `nk` y `rivk`.
- La **clave de visualización entrante** es un compromiso Sinsemilla con `ak` y `nk`, y la **clave de visualización saliente** se deriva de la clave de visualización completa en vez de estar junto a ella.
- El secreto adicional de anulación de Sapling, `nsk`, ha desaparecido. Era una salvaguarda por si el esquema de firmas se rompía alguna vez, pero los diseñadores señalan que las pruebas Sapling debían construirse en el mismo dispositivo que crea la transacción, no en algo pequeño como una hardware wallet, por lo que en la práctica `nsk` se mantenía con una seguridad similar a la de una clave de visualización completa.
- Cada diversificador produce una dirección válida, por lo que una cuenta puede distribuir tantas [direcciones diversificadas](../zcash-tech/detecting-shielded-payments) invinculables como desee.

ZIP 224 no define una codificación Bech32 para una sola dirección Orchard, una clave de visualización entrante o una clave de visualización completa. Solo aparecen dentro de las codificaciones unificadas de ZIP 316, donde el receptor Orchard tiene el código de tipo `0x03`. Las claves de gasto Orchard son la excepción y tienen su propia codificación Bech32m. Para ver cómo encajan las partes de una dirección unificada, consulta [Visualización de las direcciones Zcash](../guides/visualizing-zcash-addresses).

[ZIP 32](https://zips.z.cash/zip-0032) deriva claves Orchard de una semilla únicamente con pasos reforzados, a lo largo de la ruta `m_Orchard / 32' / coin_type' / account'`. El tipo de moneda es el registrado en SLIP 44, que es 133 para Zcash; todas las testnet utilizan 1. ZIP 32 también define una clave interna para cada cuenta, de modo que el cambio se dirige a una dirección que la billetera nunca distribuye.

## Notas, anuladores y el árbol de compromisos

Una nota Orchard registra la dirección del destinatario, el valor, un valor llamado rho, cierta aleatoriedad y la aleatoriedad de su compromiso. Al igual que las notas Sapling después de [ZIP 212](https://zips.z.cash/zip-0212), la aleatoriedad se deriva de una semilla aleatoria.

Rho se establece como el anulador de la nota gastada en la misma acción. Los anuladores nunca se repiten, por lo que cada nota nueva recibe un rho único. Esto funciona porque cada salida comparte su acción con un gasto, incluso cuando ese gasto es ficticio. Las [Orchard notas de diseño sobre anuladores](https://zcash.github.io/orchard/design/nullifiers.html) incluyen la resistencia a ataques que logran que se acepten notas imposibles de gastar entre las propiedades que persigue el diseño.

El anulador se calcula a partir de `nk`, rho, la aleatoriedad de la nota y su compromiso, mediante el hash Poseidon y un punto fijo de curva. Sin `nk`, nadie puede vincular un anulador con la nota que gasta. Puesto que `nk` forma parte de la clave de visualización completa, pero no de la clave de visualización entrante, una clave de visualización entrante puede ver que llegan pagos, pero no determinar cuándo se gastan.

Orchard conserva la estructura de árbol de Sapling: un árbol global de compromisos de notas de profundidad fija 32, con compromisos añadidos en orden de bloque. Un ancla válida es la raíz del árbol en el límite de un bloque. La diferencia es que el árbol se hashea con Sinsemilla ([Orchard notas de diseño sobre el árbol de compromisos](https://zcash.github.io/orchard/design/commitment-tree.html)).

## El turnstile en el borde del pool

El valor entra o sale del pool Orchard solo a través del campo `valueBalanceOrchard`. Junto con la regla de consenso de que el saldo de ningún pool puede ser negativo ([ZIP 209](https://zips.z.cash/zip-0209)), esto forma un turnstile. ZIP 224 explica el efecto: un error de falsificación en Orchard permanece dentro del pool Orchard, y un error de falsificación en un pool antiguo no puede inflar Orchard. El precio es que enviar valor desde Orchard a cualquier cosa que no sea Orchard muestra el importe en la cadena, y ZIP 224 pide a las billeteras que dejen esto claro a sus usuarios. Consulta [El turnstile](../zcash-tech/the-turnstile) para saber cómo se verifican los saldos de los pools.

## Orchard hoy

El circuito Orchard fue corregido por [NU6.2](../zcash-tech/nu6-2) en junio de 2026 ([ZIP 257](https://zips.z.cash/zip-0257)). En NU6.3, bloque 3.428.143 del 28 de julio de 2026, el pool Orchard pasó a ser solo de gasto ([ZIP 258](https://zips.z.cash/zip-0258), [ZIP 2006](https://zips.z.cash/zip-2006)):

- Ninguna transacción puede aumentar el saldo del pool Orchard.
- Cada acción del pool Orchard debe enviar su salida al mismo receptor que la nota que gasta. Puedes mover o reequilibrar tus propios fondos, pero no puedes pagar a otra persona dentro del pool.
- Las transacciones Coinbase no pueden contener acciones del pool Orchard.

El pool [Ironwood](../zcash-tech/ironwood) utiliza el protocolo Orchard con el circuito corregido, transacciones de versión 6 y notas recuperables ante computación cuántica ([ZIP 2005](https://zips.z.cash/zip-2005)). Las direcciones unificadas siguen funcionando: un receptor pertenece al protocolo Orchard, no a un pool, y la misma clave de visualización entrante encuentra notas en ambos pools. Una billetera compatible con NU6.3 envía cualquier pago destinado a un receptor Orchard al pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

No hay pruebas públicas de que el error del circuito se utilizara para crear ZEC, pero eso no puede demostrarse desde dentro del pool Orchard. Por eso, el valor Orchard ahora sale a través de [el turnstile](../zcash-tech/the-turnstile), donde se contabiliza su total.

## Lo que Orchard no hace

- **Recursión.** Halo 2 y el ciclo Pallas/Vesta admiten pruebas recursivas, pero Orchard no las utiliza. ZIP 224 dejó deliberadamente la recursión para más adelante, en lugar de implementar un diseño completo de escalabilidad en una sola actualización.
- **Otros activos.** Los [Zcash activos blindados](../zcash-tech/zcash-shielded-assets) se especifican como OrchardZSA, una extensión del protocolo Orchard ([ZIP 226](https://zips.z.cash/zip-0226) y ZIP 227) cuyas notas también almacenan una base de activos. Ambos ZIP siguen siendo borradores, y las notas Orchard normales solo contienen ZEC.
- **Ocultar los cruces entre pools.** Mover valor de Orchard a Ironwood, Sapling o una dirección transparente muestra el importe, como se describió antes.

## Errores comunes

- **«Orchard ha desaparecido».** El pool Orchard es solo de gasto, pero el protocolo Orchard sigue funcionando en el pool Ironwood.
- **«Cada acción tiene su propia prueba».** Una prueba Halo 2 cubre todo el bundle.
- **«Cuatro acciones significan cuatro pagos».** Los bundles se rellenan con gastos y salidas ficticios, por lo que el número no indica cuántos son reales.
- **«Orchard tiene su propio formato de dirección».** No lo tiene. Los receptores Orchard solo aparecen dentro de direcciones unificadas.
- **«No tener configuración confiable significa no tener errores».** Halo 2 elimina la ceremonia, pero una prueba solo es tan sólida como el circuito que tiene detrás. La vulnerabilidad de 2026 estaba en la implementación del circuito Orchard.
- **«Pagar a mi antigua dirección unificada deposita fondos en el pool cerrado».** Una billetera actual envía un pago destinado a un receptor Orchard al pool Ironwood.

## Glosario

| Término | Significado en lenguaje sencillo |
|---|---|
| Action | Un gasto y una salida tratados como una sola unidad; cualquiera de los dos puede ser ficticio |
| Bundle | Todas las acciones Orchard de una transacción, con una prueba y una firma de vinculación |
| Dummy note | Una nota de valor cero que llena una mitad de una acción para que la forma real de la transacción permanezca oculta |
| Nullifier | Una etiqueta única publicada cuando se gasta una nota, para que no pueda gastarse dos veces |
| Anchor | Una raíz del árbol de compromisos de notas a la que se refiere la prueba de un bundle |
| Pallas and Vesta | El par de curvas detrás de Orchard: Pallas para claves y notas, Vesta para pruebas |
| Sinsemilla | Una función hash barata de calcular dentro de circuitos Halo 2 |
| Spend-only | Un pool del que pueden salir fondos, pero al que no pueden entrar |

## Preguntas frecuentes

¿Aún pueden pagar a mi dirección unificada? Sí. Los receptores pertenecen al protocolo Orchard, por lo que una billetera compatible con NU6.3 envía un pago destinado a tu receptor Orchard al pool Ironwood, y tu billetera lo encuentra con la misma clave de visualización entrante. Mantén tu billetera actualizada.

¿Se ve afectada la privacidad cuando los fondos salen de Orchard? Cada salida de Orchard muestra su importe en la cadena, independientemente de adónde vayan los fondos. Ese importe público es lo que contabiliza el turnstile. Las billeteras que siguen [ZIP 318](https://zips.z.cash/zip-0318) dividen una migración en notas de denominaciones fijas y las envían en transacciones separadas a lo largo del tiempo, lo que dificulta identificar un saldo completo. El remitente y el destinatario permanecen ocultos. Consulta [El turnstile](../zcash-tech/the-turnstile) y [Claves de visualización](../zcash-tech/viewing-keys).

¿Por qué Orchard no necesita una configuración confiable? Groth16, que utiliza Sapling, necesita una cadena de referencia estructurada: un conjunto de parámetros con un secreto oculto, que una ceremonia debe destruir. Halo 2 no utiliza una, por lo que no existe tal secreto.

¿Es Orchard lo mismo que Halo 2? No. Orchard es el protocolo blindado: notas, claves, direcciones y las reglas para gastarlas. Halo 2 es el sistema de pruebas que Orchard utiliza para demostrar que una transacción sigue esas reglas.

¿Orchard sustituyó a Sapling? No por completo. Sapling es un pool separado que sigue funcionando y aceptando fondos. ZIP 224 pidió a las billeteras trasladar los fondos de sus usuarios a Orchard; desde NU6.3, esa función corresponde a Ironwood.

## Pon a prueba tu comprensión

Un explorador de bloques muestra una transacción cuyo bundle Orchard tiene cuatro acciones. ¿El remitente pagó a cuatro personas?

<details>
<summary>Respuesta</summary>

No necesariamente. Cada acción empareja un gasto posiblemente ficticio con una salida posiblemente ficticia, y las billeteras rellenan los bundles con notas ficticias. Cuatro acciones podrían ser un único pago más cambio, y el resto relleno. Una prueba Halo 2 cubre las cuatro acciones, y los importes y destinatarios permanecen cifrados.
</details>

### Recursos

- [ZIP 224: Protocolo blindado Orchard](https://zips.z.cash/zip-0224)
- [ZIP 225: Formato de transacción de versión 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Direcciones unificadas y claves de visualización unificadas](https://zips.z.cash/zip-0316)
- [ZIP 32: Billeteras jerárquicas deterministas blindadas](https://zips.z.cash/zip-0032)
- [ZIP 229: Formato de transacción de versión 6](https://zips.z.cash/zip-0229), que define «protocolo Orchard», «pool Orchard» y «pool Ironwood»
- [ZIP 2006: Restricción de transferencias al pool Orchard](https://zips.z.cash/zip-2006)
- [ZIP 326: Consecuencias de NU6.3 para las billeteras](https://zips.z.cash/zip-0326)
- [Zcash Especificación del protocolo](https://zips.z.cash/protocol/protocol.pdf)
- [El libro de Orchard (notas de diseño)](https://zcash.github.io/orchard/)
- [El libro de Halo 2](https://zcash.github.io/halo2/)

### Véase también

- [Pools blindados](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [El turnstile](../zcash-tech/the-turnstile)
- [Claves de visualización](../zcash-tech/viewing-keys)
- [Visualización de direcciones Zcash](../guides/visualizing-zcash-addresses)

---

## Páginas relacionadas

- [Sapling](./Sapling.md) — el protocolo blindado en el que se basó Orchard
- [NU5](./NU5.md) — la actualización que activó Orchard
- [Halo](./Halo.md) — el sistema de pruebas detrás de las pruebas Orchard
- [Ironwood](./Ironwood.md) — el pool que ahora ejecuta el protocolo Orchard
- [Detección de pagos blindados](./Detecting_Shielded_Payments.md) — descifrado de prueba y direcciones diversificadas en la práctica
