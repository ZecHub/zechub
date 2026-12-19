# Zero to Zero Knowledge: Funciones hash

**Serie:** [De cero a conocimiento cero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Esta serie abarca los componentes básicos de los protocolos que preservan la privacidad. La parte 1 trata sobre la función hash, una herramienta básica de la criptografía que las cadenas de bloques usan para vincular bloques, comprometer datos y derivar claves. Las páginas posteriores de la serie se basan en las propiedades que se describen aquí.

## Qué hace una función hash

Una función hash toma una entrada de cualquier longitud y produce una salida de longitud fija.

| Término | Significado |
|---|---|
| Mensaje | La entrada que se va a procesar con la función hash |
| Función hash | El algoritmo que procesa la entrada |
| Valor hash (resumen) | La salida de longitud fija |

Cambia un carácter de la entrada y la salida cambia por completo. Puedes probarlo con un [herramienta de hash en línea](https://cryptii.com/pipes/hash-function): introduce cualquier texto y compara la salida de distintos algoritmos.

## Propiedades de una función hash criptográfica

| Propiedad | Significado |
|---|---|
| Determinista | La misma entrada siempre produce la misma salida |
| Resistente a la preimagen (unidireccional) | Dado un valor hash, es inviable encontrar una entrada que lo produzca |
| Resistente a la segunda preimagen | Dada una entrada, es inviable encontrar una entrada distinta con el mismo hash |
| Resistente a colisiones | Es inviable encontrar dos entradas distintas cualesquiera con el mismo hash |

Las funciones hash reales se evalúan según estas propiedades. Si una función deja de cumplir alguna de ellas en la práctica, no debe usarse con fines de seguridad.

## Funciones hash comunes

| Función | Notas |
|---|---|
| SHA-256 (familia SHA-2) | La usa Bitcoin; ampliamente implementada |
| SHA-3 (Keccak) | El estándar más reciente del NIST, con un diseño distinto al de SHA-2 |
| BLAKE2b | Rápida y segura. Zcash la usa, por ejemplo, en la derivación de claves [ZIP 32](https://zips.z.cash/zip-0032) y en los identificadores de transacción [ZIP 244](https://zips.z.cash/zip-0244). Consulta [blake2.net](https://www.blake2.net) |
| MD5 | **Obsoleta.** Existen colisiones prácticas, así que no debe usarse con fines de seguridad. Solo sigue usándose como suma de verificación rápida sin fines de seguridad |

## Dónde se usan las funciones hash

### Comprobaciones de integridad

Una suma de verificación permite confirmar que un archivo no se ha modificado ni dañado. Cuando descargas software de billetera, comparar el hash publicado con el hash de tu archivo permite comprobar si coinciden.

### Árboles Merkle

Un árbol Merkle (de hash) asigna a cada hoja el hash de un bloque de datos y a cada rama el hash de sus hijos. La raíz es un compromiso breve con todos los datos: se puede demostrar que cualquier hoja pertenece al árbol mediante una ruta corta de hashes. Los árboles Merkle permiten que los pares de una red comprueben que los datos que reciben no se han alterado.

### El árbol de compromisos de notas de Zcash

Los grupos protegidos guardan los compromisos de sus notas en un árbol Merkle. Quien gasta demuestra, mediante una prueba de conocimiento cero, que su nota es una hoja del árbol sin revelar cuál. El árbol se construye con hashes diseñados para que su verificación dentro de las pruebas sea poco costosa: hashes Pedersen en Sapling y Sinsemilla en Orchard. La privacidad proviene de los compromisos y de la prueba; el árbol es aquello con lo que se verifica la prueba.

### Hashes de bloques

En las cadenas al estilo de Bitcoin, cada encabezado de bloque contiene el hash del bloque anterior, la raíz Merkle de las transacciones del bloque, una marca de tiempo, el objetivo de dificultad y un nonce. El encabezado se procesa con doble SHA-256. Modificar cualquier bloque anterior cambiaría todos los hashes posteriores, y eso es lo que hace que la cadena sea inmutable en la práctica.

### Proof de trabajo: Equihash

La minería de Zcash usa Equihash, un algoritmo de prueba de trabajo que requiere mucha memoria y se basa en el problema generalizado del cumpleaños. Consulta [Equihash: Prueba de trabajo asimétrica basada en el problema generalizado del cumpleaños](https://eprint.iacr.org/2015/946).

## Lecturas adicionales

- [Función hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [De cero al conocimiento cero](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa