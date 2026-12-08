# Zero to Zero Knowledge: Frases semilla mnemotécnicas

**Serie:** [De cero a conocimiento cero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Una frase semilla mnemotécnica, también llamada frase de recuperación, es una lista de palabras que codifica el secreto del que una billetera deriva todas sus claves. Quien tenga la frase controla los fondos, por lo que es la base de la autocustodia. Esta página explica cómo se genera una frase, cómo se convierte en claves y direcciones, y cómo guardarla de forma segura.

## Qué es una frase semilla

La mayoría de las billeteras siguen el estándar **BIP-39**. Una frase se genera a partir de datos aleatorios, llamados entropía. Cuanta más entropía, más segura es la frase:

| Entropía | Suma de verificación | Palabras |
|---|---|---|
| 128 bits | 4 bits | 12 |
| 256 bits | 8 bits | 24 |

BIP-39 también define longitudes intermedias. Muchas billeteras Zcash usan 24 palabras; consulta tu billetera para saber qué longitud generó.

## Cómo se genera una frase de 12 palabras

1. **Generar entropía.** La billetera produce 128 bits a partir de una fuente aleatoria segura.
2. **Añadir una suma de verificación.** Calcula el hash de la entropía con SHA-256 y agrega los primeros 4 bits del hash. La suma de verificación permite que la billetera detecte la mayoría de los errores de escritura al restaurarla.
3. **Dividir en grupos de 11 bits.** Los 132 bits (128 + 4) se dividen en doce grupos de 11 bits.
4. **Asignar palabras.** Cada grupo es un número del 0 al 2047, que selecciona una palabra de la lista BIP-39, que contiene exactamente 2,048 palabras. Hay listas de palabras en varios idiomas.

El resultado es una frase legible que se puede anotar y volver a escribir.

## De la frase a la semilla y a las direcciones

1. **De la frase a la semilla.** BIP-39 transforma la frase en una semilla de 64 bytes (512 bits) con PBKDF2 (HMAC-SHA512, 2,048 rondas). Se puede mezclar una frase de contraseña opcional; una frase de contraseña diferente produce una billetera completamente distinta.
2. **De la semilla a la clave maestra.** Para Zcash, ZIP 32 deriva una clave maestra y un código de cadena a partir de la semilla mediante BLAKE2b. El código de cadena permite que la billetera derive claves secundarias de forma jerárquica.
3. **De las claves a las direcciones.** A partir de cada clave de gasto, una billetera deriva las claves de visualización correspondientes y tantas direcciones de pago como necesite.

La generación de claves es determinista: la misma frase siempre produce las mismas claves, en el mismo orden. Eso es lo que permite recuperar la billetera en cualquier billetera compatible.

## Características específicas de Zcash

ZIP 32 define la derivación jerárquica de claves para los pools protegidos de Zcash. Como las claves se derivan en forma de árbol, se pueden delegar por separado las facultades de **visualización** y **gasto** para una parte del árbol sin exponer la semilla maestra. A partir de una clave de gasto, la billetera deriva:

- una **clave de visualización completa**, que permite ver las transacciones entrantes y salientes,
- una **clave de visualización entrante**, que permite ver solo las transacciones entrantes,
- un conjunto de **direcciones de pago** para los pools Sapling y Orchard.

Las billeteras también derivan direcciones *internas* para sus propias operaciones, como recibir el cambio o proteger automáticamente fondos transparentes, separadas de las direcciones que das a quienes te envían fondos.

## Altura de creación de la billetera

Una billetera Zcash debe escanear la cadena de bloques para encontrar tus notas. La **altura de creación** es el bloque en el que se creó la billetera. Guárdala junto con la frase: restaurar con la altura de creación correcta evita escanear toda la cadena, y restaurar con una altura demasiado tardía puede hacer que se pierdan fondos.

## Cómo guardar de forma segura una frase semilla

- **Anótala en papel o metal** y guárdala sin conexión, en más de un lugar seguro.
- **Nunca la compartas**, la escribas en un sitio web ni la envíes en un mensaje. Ningún equipo de billetera ni agente de soporte la necesita.
- **Nunca la guardes** en una foto, una aplicación de notas ni en un servicio de almacenamiento en la nube.
- **Prueba la copia de seguridad** restaurándola en una billetera nueva con una pequeña cantidad antes de confiar en ella.
- **ProProtege la frase de contraseña** por separado si usas una; perderla significa perder los fondos.

## Lecturas adicionales

- [ZIP 32: Carteras deterministas jerárquicas protegidas](https://zips.z.cash/zip-0032)
- [Especificación del protocolo de Zcash](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Código mnemónico para generar claves deterministas](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Recuperación de fondos](/using-zcash/recovering-funds)
- [De cero a conocimiento cero](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa