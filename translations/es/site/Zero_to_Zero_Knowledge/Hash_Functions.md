# Zero to Zero Knowledge: Funciones hash

**Serie:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Esta serie trata sobre los componentes básicos de los protocolos que preservan la privacidad. La parte 1 aborda las funciones hash, una herramienta fundamental de la criptografía que las blockchains usan para enlazar bloques, comprometer datos y derivar claves. Las páginas posteriores de la serie se basan en las propiedades que se describen aquí.

## Qué hace una función hash

Una función hash recibe una entrada de cualquier longitud y produce una salida de longitud fija.

| Término | Significado |
|---|---|
| Mensaje | La entrada que se procesa |
| Función hash | El algoritmo que procesa la entrada |
| Valor hash (resumen) | La salida de longitud fija |

Si cambias un carácter de la entrada, la salida cambia por completo. Puedes probarlo con una [herramienta hash en línea](https://cryptii.com/pipes/hash-function): introduce cualquier texto y compara las salidas de distintos algoritmos.

## Propiedades de una función hash criptográfica

| Propiedad | Significado |
|---|---|
| Determinista | La misma entrada siempre produce la misma salida |
| Resistente a la preimagen (unidireccional) | Dado un valor hash, es inviable encontrar una entrada que lo produzca |
| Resistente a la segunda preimagen | Dada una entrada, es inviable encontrar otra distinta con el mismo hash |
| Resistente a colisiones | Es inviable encontrar dos entradas distintas con el mismo hash |

Las funciones hash reales se evalúan según estas propiedades. Cuando una función deja de cumplir alguna en la práctica, no debe usarse para fines de seguridad.

## Funciones hash comunes

| Función | Notas |
|---|---|
| SHA-256 (familia SHA-2) | La usa Bitcoin; está muy extendida |
| SHA-3 (Keccak) | El estándar más reciente del NIST, con un diseño distinto al de SHA-2 |
| BLAKE2b | Rápida y segura. Zcash la usa, por ejemplo, en la derivación de claves [ZIP 32](https://zips.z.cash/zip-0032) y en los identificadores de transacción [ZIP 244](https://zips.z.cash/zip-0244). Consulta [blake2.net](https://www.blake2.net) |
| MD5 | **Rota.** Existen colisiones prácticas, por lo que no debe usarse para fines de seguridad. Solo se conserva como suma de comprobación rápida sin fines de seguridad |

## Usos de las funciones hash

### Comprobaciones de integridad

Una suma de comprobación permite confirmar que un archivo no se ha alterado ni dañado. Al descargar software para una billetera, comparar el hash publicado con el hash de tu archivo permite comprobar si coinciden.

### Árboles Merkle

Un árbol Merkle (hash) asigna a cada hoja el hash de un bloque de datos y a cada rama el hash de sus nodos hijos. La raíz es un compromiso breve de todos los datos: se puede demostrar que cualquier hoja pertenece al árbol mediante una ruta corta de hashes. Los árboles Merkle permiten que los pares de una red comprueben que los datos que reciben no se han alterado.

### El árbol de compromisos de notas Zcash

Los pools blindados guardan los compromisos de sus notas en un árbol Merkle. Quien gasta demuestra, mediante una prueba zero-knowledge, que su nota es una hoja del árbol sin revelar cuál. El árbol se construye con hashes diseñados para que su comprobación sea poco costosa dentro de las pruebas: hashes Pedersen en Sapling y Sinsemilla en Orchard. La privacidad proviene de los compromisos y la prueba; el árbol es aquello contra lo que se verifica la prueba.

### Hashes de bloques

En las cadenas al estilo de Bitcoin, cada encabezado de bloque contiene el hash del bloque anterior, la raíz Merkle de las transacciones del bloque, una marca de tiempo, el objetivo de dificultad y un nonce. El encabezado se procesa con SHA-256 doble. Cambiar cualquier bloque anterior modificaría todos los hashes posteriores, lo que en la práctica hace que la cadena sea inmutable.

### Prueba de trabajo: Equihash

El minado de Zcash usa Equihash, un algoritmo de prueba de trabajo con uso intensivo de memoria basado en el problema generalizado del cumpleaños. Consulta [Equihash](/zcash-tech/equihash) para saber cómo funciona el acertijo y cómo lo usa Zcash. Consulta [Equihash: Prueba de trabajo asimétrica basada en el problema generalizado del cumpleaños](https://eprint.iacr.org/2015/946).

## Para leer más

- [Función hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa
