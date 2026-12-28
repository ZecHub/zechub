# Zero to Zero Knowledge: CryptoNote Protocolo

**Serie:** [De cero a conocimiento cero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

CryptoNote es un protocolo de efectivo digital privado. Oculta quién envió un pago, quién lo recibió y, en versiones posteriores, cuánto se envió. Es el diseño detrás de Monero y de varias otras criptomonedas de privacidad, y adopta un enfoque de privacidad distinto al de Zcash. Esta página trata sus ideas principales y las compara.

## Antecedentes

El documento técnico de CryptoNote se publicó en 2013 bajo el seudónimo «Nicolas van Saberhagen». Bytecoin fue la primera criptomoneda lanzada con este protocolo. Monero (XMR) es el proyecto más conocido basado en él; Aeon y otros también lo han utilizado.

## Qué ofrece CryptoNote

| Característica | Qué hace |
|---|---|
| Transacciones imposibles de rastrear y vincular | Las firmas de anillo ocultan al remitente; las direcciones ocultas de un solo uso ocultan al destinatario |
| Prueba de trabajo igualitaria | Un algoritmo de minería intensivo en memoria, pensado para mantener a las CPU y GPU en condiciones competitivas frente a los ASIC |
| Emisión dinámica | La recompensa por bloque disminuye gradualmente en lugar de reducirse a la mitad en intervalos |

## Cómo se oculta al remitente: firmas de anillo

Una firma de anillo demuestra que una transacción fue firmada por un miembro de un grupo de claves, sin revelar cuál. Cuando gastas fondos, tu salida real se mezcla con varias salidas señuelo tomadas de la cadena de bloques. Un observador ve todo el anillo, pero no puede determinar qué miembro es el real.

Hay 2 detalles importantes:

- **Imágenes de clave.** Cada salida gastada genera una imagen de clave única. La red rechaza una imagen de clave repetida, lo que evita el doble gasto sin identificar a quien gasta.
- **Tamaño del anillo.** La cantidad de señuelos es un parámetro del protocolo. Un anillo más grande amplía el conjunto de posibles remitentes, pero hace que cada transacción sea mayor. Monero usa un anillo fijo de 16 miembros: la salida real y 15 señuelos.

## Cómo se oculta el importe: Ring CT

El protocolo original ocultaba al remitente, pero dejaba visibles los importes, por lo que los señuelos debían tener el mismo importe. Las transacciones confidenciales de anillo (Ring CT) resolvieron ese problema:

- Los importes se sustituyen por **compromisos de Pedersen**. Un compromiso oculta el valor, pero se puede sumar y comparar, por lo que la red puede comprobar que las entradas equivalen a las salidas.
- Una **prueba de rango** demuestra que cada importe comprometido está dentro de un rango válido, de modo que nadie pueda crear valor comprometiendo un número negativo. Monero usa pruebas de rango Bulletproofs+ para esto.
- Las **direcciones ocultas** dan al destinatario una dirección nueva de un solo uso para cada pago, de modo que las salidas no se puedan vincular a una dirección pública.

## Prueba de trabajo igualitaria

El algoritmo de minería original de CryptoNote, CryptoNight, es intensivo en memoria: llena una gran memoria temporal con datos seudoaleatorios, realiza muchas operaciones de lectura y escritura en ella y aplica un hash al resultado. El objetivo era reducir la ventaja del hardware ASIC especializado. En la práctica, aparecieron ASIC para CryptoNight, y desde entonces Monero ha migrado a otro algoritmo, RandomX (2019).

## Emisión dinámica

Bitcoin reduce a la mitad su recompensa por bloque en intervalos fijos. En cambio, CryptoNote reduce la recompensa gradualmente, lo que produce una curva de emisión continua en lugar de escalones. Más adelante, Monero añadió una **emisión de cola**, una pequeña recompensa constante por bloque que continúa indefinidamente, para que los mineros siempre reciban pagos. Zcash sigue un calendario distinto: un límite de suministro fijo de 21 millones de ZEC, con reducciones a la mitad.

## Hacia dónde se dirige Monero: FCMP++

Las firmas de anillo tienen una limitación conocida: el conjunto de ocultación se limita al anillo y depende de cómo se elijan los señuelos. La hoja de ruta de Monero incluye **FCMP++** (pruebas de pertenencia a la cadena completa, *Full-Chain Membership Prouebas*) como trabajo en curso. Sustituiría las firmas de anillo por una prueba de conocimiento cero que demuestra que una salida gastada es una de todas las salidas de la cadena, lo que acercaría el diseño de Monero al modelo de pool blindado que Zcash ya utiliza. Consulta el [Hoja de ruta de Monero](https://www.getmonero.org/resources/roadmap/) para conocer su estado; existen redes de prueba, pero no forma parte del protocolo descrito anteriormente hasta que se active en la red principal.

## Comparación con Zcash

| | CryptoNote (Monero) | Pools blindados de Zcash |
|---|---|---|
| Privacidad del remitente | Firma de anillo sobre un conjunto de señuelos | Prueba de conocimiento cero; sin señuelos |
| Tamaño del conjunto de ocultación | Anillo de tamaño fijo (16), elegido para cada transacción | Todas las notas del pool blindado |
| Importes | Ocultos con compromisos de Pedersen y pruebas de rango | Ocultos dentro de la nota blindada |
| Base criptográfica | Firmas de anillo, compromisos | zk-SNARKs (Orchard usa Halo 2, sin configuración de confianza) |
| La privacidad es | Predeterminada para todas las transacciones | Opcional: existen transacciones transparentes y blindadas |

La principal diferencia es el conjunto de ocultación. En un diseño basado en anillos, la privacidad depende de cómo se elijan los señuelos y del tamaño del anillo. En un diseño de conocimiento cero, un gasto blindado es indistinguible entre todas las notas del pool. Las desventajas son que zk-SNARKs constituyen una pila criptográfica más nueva y compleja, y que los usuarios de Zcash deben elegir usar direcciones blindadas.

## Lecturas adicionales

- [De cero a conocimiento cero](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa
- [Pools protegidos](/using-zcash/shielded-pools): cómo funcionan los pools de Zcash
- [Especificaciones técnicas de Monero](https://docs.getmonero.org/technical-specs/): el lado de Monero en esta comparación

*Basedo en el hilo de Zero to Zero Knowledge de ZecHub en X: https://x.com/ZecHub/status/1636473585781948416*