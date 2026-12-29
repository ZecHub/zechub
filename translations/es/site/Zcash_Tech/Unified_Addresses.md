[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# Validación de direcciones unificadas (ZIP 316)

## Resumen

- Una dirección unificada (UA) es una cadena que contiene uno o más receptores: transparentes, Sapling o Orchard.
- La decodificación consta de cuatro pasos: Bech32m, inversión de F4Jumble, comprobación del relleno y análisis de los receptores.
- Una cadena que se decodifica aún puede ser inválida. ZIP 316 enumera las reglas que debe aplicar todo programa que la procese.
- Las direcciones que empiezan con `u1` siguen Revision 0 de ZIP 316, que está Activo. Revision 2 añade los prefijos `zu` y `tu` y sigue siendo un Borrador a diciembre de 2026.
- No existe un tipo de receptor Ironwood. Desde NU6.3, las billeteras envían los pagos destinados a un receptor Orchard al pool Ironwood.

## Explicación principal

Esta es una guía educativa. No incluye un decodificador ni una biblioteca de pagos. Para cualquier sistema que gestione fondos reales, sigue [ZIP 316](https://zips.z.cash/zip-0316) y usa las implementaciones mantenidas que se enlazan a continuación.

### Por qué decodificar Bech32m no basta

Una UA se escribe en Bech32m, pero los bytes que contiene están desordenados. Antes de codificarlos, ZIP 316 aplica a toda la carga útil una transformación reversible llamada **F4Jumble**. Cualquier cambio en la carga útil afecta a todos sus datos.

Esto protege contra dos ataques. En uno, un atacante crea una dirección que coincide con la tuya en los primeros y los últimos caracteres. En el otro, un atacante modifica tu dirección para que siga decodificándose, pero pierda su receptor blindado. F4Jumble hace que ambos ataques resulten mucho más costosos.

La protección solo funciona si el software ejecuta todos los pasos de decodificación y comprobación.

### Paso 1: Decodificar Bech32m y comprobar la red

- Lee la parte legible por humanos (HRP), el texto anterior al último `1`. Para Revision 0, es `u` en Mainnet y `utest` en Testnet. Las direcciones de Mainnet empiezan con `u1`.
- Verifica la suma de comprobación de Bech32m. Rechaza las cadenas cuya suma de comprobación sea válida solo como Bech32.
- Rechaza las cadenas que mezclen letras mayúsculas y minúsculas.
- Desactiva el límite de 90 caracteres del estándar Bech32 original, ya que las UA suelen ser más largas.
- Convierte los valores de 5 bits en bytes de 8 bits. Los bits sobrantes deben ser cero y no puede haber más de cuatro.

### Paso 2: Invertir F4Jumble

F4Jumble es una construcción Feistel de 4 rondas basada en la función hash BLAKE2b.

- **Longitud de entrada:** ZIP 316 acepta entre 38 y 4.194.368 bytes. Revision 0 estableció originalmente un mínimo de 48 bytes; ambos mínimos son válidos para una dirección Revision 0.
- **División:** la parte izquierda tiene `min(64, floor(length / 2))` bytes; la parte derecha contiene el resto.
- **Funciones hash:** G y H usan los prefijos de personalización `UA_F4Jumble_G` y `UA_F4Jumble_H`, seguidos del número de ronda y, para G, de un contador de bloques.
- **Orden:** la codificación ejecuta G(0), H(0), G(1), H(1). La decodificación ejecuta H(1), G(1), H(0), G(0).

### Paso 3: Comprobar y quitar el relleno

Antes de desordenar los datos, el codificador añade 16 bytes al final: la HRP en ASCII en minúsculas, completada con bytes cero.

- Compara los últimos 16 bytes con el relleno esperado para la HRP del paso 1.
- Si no coinciden, rechaza la dirección; si coinciden, elimínalos.

### Paso 4: Analizar los elementos

Los bytes restantes son una lista de elementos `(typecode, length, content)`. El código de tipo y la longitud son enteros compactSize que ocupan un byte si sus valores son pequeños. Ambos deben ser como máximo `0x2000000`. Rechaza los valores mayores.

| Código de tipo | Receptor | Longitud del contenido |
|---|---|---|
| `0x00` | Transparente (P2PKH) | 20 bytes |
| `0x01` | Transparente (P2SH) | 20 bytes |
| `0x02` | Sapling | 43 bytes |
| `0x03` | Orchard | 43 bytes |

Comprueba que la longitud de cada receptor conocido coincida con la tabla. Rechaza los elementos truncados y los bytes adicionales al final.

### A qué receptor enviar el pago

El remitente debe usar el tipo de receptor de mayor preferencia que admita: Orchard, luego Sapling y, por último, el transparente. ZIP 316 no permite que los usuarios cambien este orden, excepto en experimentos en los que hayan decidido participar.

Dos actualizaciones de red afectan lo que ocurre a continuación:

- **NU6.3 (28 de julio de 2026).** Un pago a un receptor Orchard externo debe enviarse al pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)). El formato de dirección no cambió.
- **NU8 (17 de diciembre de 2026).** Ya no puede entrar valor nuevo al pool Sapling, así que las billeteras solo pueden financiar una salida Sapling con notas Sapling. Las billeteras también deberían dejar de incluir receptores Sapling en las UA nuevas ([ZIP 219](https://zips.z.cash/zip-0219)).

### Reglas para rechazar direcciones `u1`

Rechaza la dirección completa si se cumple alguna de estas condiciones:

- **No tiene receptor blindado.** Una dirección Revision 0 necesita al menos un receptor Sapling o Orchard. Un elemento no reconocido no cuenta.
- **Códigos de tipo duplicados.** Cada código de tipo puede aparecer una sola vez.
- **Orden incorrecto.** Los elementos deben estar en orden ascendente según el código de tipo.
- **Dos receptores transparentes.** Una dirección puede contener P2PKH o P2SH, pero no ambos.
- **Contenido inválido.** Cada receptor reconocido debe ser válido según sus propias reglas de codificación.
- **Estructura incorrecta.** Esto incluye relleno incorrecto, longitud incorrecta, elementos truncados y bytes sobrantes al final.
- **Un código de tipo de comprensión obligatoria.** No se permiten elementos de `0xE0` a `0xFC` en una dirección Revision 0, aunque tu software sepa qué significan.

Ignora los demás elementos que no reconozcas. Esta regla permite que las billeteras antiguas lean direcciones que contienen tipos de receptor más recientes.

### Elementos de metadatos

Los códigos de tipo de `0xC0` a `0xFC` están reservados para metadatos, es decir, información que no es un receptor. El remitente nunca debe elegir un elemento de metadatos como destino del pago.

| Código de tipo | Significado | Qué hacer con él en una dirección |
|---|---|---|
| `0xC0` | Altura de nacimiento, solo para claves de visualización | Ignorar |
| `0xC1`, `0xC2` | Datos de derivación de claves, solo para claves de visualización completas | Ignorar |
| `0xC3` a `0xDF` | Sin asignar | Ignorar |
| `0xE0` | Altura de vencimiento de la dirección | Solo para Revision 2: aplicar o rechazar la dirección |
| `0xE1` | Hora de vencimiento de la dirección | Solo para Revision 2: aplicar o rechazar la dirección |
| `0xE2` | Asignación de índices poscuánticos, solo para claves de visualización | No permitido en direcciones |
| `0xE3` a `0xFC` | Sin asignar | Rechazar la dirección |

### Qué cambia Revision 2

Revision 2 de ZIP 316 es un Borrador, por lo que los detalles pueden cambiar. Revision 1 se retiró.

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| Prefijo de Mainnet | `u1` | `zu1` | `tu1` |
| Receptores transparentes | Opcionales | No permitidos | Permitidos |
| Se requiere un receptor blindado | Sí | En la práctica, sí | No |
| Metadatos de vencimiento | No permitidos | Permitidos | Permitidos |

Los nuevos prefijos permiten saber, a partir de las primeras letras, si una dirección puede recibir fondos transparentes.

NU8 también introdujo salidas transparentes protegidas por firmas poscuánticas (PQ). [ZIP 273](https://zips.z.cash/zip-0273), también un Borrador, les asigna provisionalmente el código de tipo de receptor `0x04`, con 33 bytes de contenido. Los emisores solo pueden incluirlo en una dirección `tu`, ya sea por sí solo o junto con un receptor Orchard. En las direcciones de umbral (multifirma) ZIP 48, el receptor PQ debe ser el único receptor.

### Recomendaciones para desarrolladores

- **Usa bibliotecas mantenidas para gestionar fondos reales.** Para una aplicación web, considera compilar el crate Rust `zcash_address` a WebAssembly en lugar de escribir un decodificador en JavaScript.
- **Compara los receptores decodificados.** Dos cadenas UA diferentes pueden compartir un receptor, por lo que comparar solo las cadenas puede hacer que no detectes una coincidencia.
- **Muestra suficiente información de la dirección.** Si acortas una UA en pantalla, ZIP 316 exige mostrar al menos los primeros 20 caracteres.
- **Prueba con los vectores oficiales.** Considera el analizador que escribiste como un proyecto de aprendizaje hasta que los supere.

### Glosario

| Término | Significado |
|---|---|
| Unified address (UA) | Una cadena de dirección que contiene uno o más receptores |
| Receiver | Los datos necesarios para pagar a alguien con un protocolo específico |
| Item | Una entrada de una UA: un receptor o un dato de metadatos |
| Typecode | El número que identifica el tipo de un elemento |
| Consumer | Software que lee una dirección, como una billetera desde la que se envían pagos |
| Producer | Software que crea una dirección |
| HRP | Parte legible por humanos: el prefijo que identifica el tipo de dirección y la red |
| Bech32m | La codificación de texto usada para las cadenas UA |
| F4Jumble | El paso reversible de desordenamiento que protege una UA contra manipulaciones |
| Malleability | La posibilidad de modificar una dirección para convertirla en otra válida sin las claves de su propietario |

## Analogía / Cómo se ve

Imagina una UA como un sobre sellado que contiene varias tarjetas etiquetadas. Cada tarjeta es una forma distinta de pagar a la misma persona.

Para usarla, abres el sobre (Bech32m), vuelves a ordenar su contenido (F4Jumble), compruebas el sello (el relleno) y lees las tarjetas (los receptores). Si el sello está roto o una tarjeta aparece dos veces, rechaza todo el sobre.

## Errores comunes

- **Detenerse después de Bech32m.** Una suma de comprobación válida no dice nada sobre los receptores que contiene la dirección.
- **Confundir el orden de los códigos de tipo con el orden de pago.** Los elementos se almacenan del código de tipo más bajo al más alto. La preferencia de pago es una lista aparte que empieza con Orchard.
- **Buscar un receptor Ironwood.** El receptor Orchard (`0x03`) cubre ambos pools, porque un receptor pertenece al protocolo.
- **Aplicar las reglas de Revision 2 a una dirección `u1`.** Los metadatos de vencimiento solo son válidos con los prefijos `zu` y `tu`.

## Recursos

- [ZIP 316: Direcciones unificadas y claves de visualización unificadas](https://zips.z.cash/zip-0316)
- El crate [`zcash_address`](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) y sus [vectores de prueba de direcciones unificadas](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)
- El crate [`f4jumble`](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) y sus [vectores de prueba](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
- [ZIP 326: Consecuencias de NU6.3 para las billeteras](https://zips.z.cash/zip-0326) (Borrador)
- [ZIP 219: Deshabilitar la adición de valor nuevo al pool de valor de la cadena Sapling](https://zips.z.cash/zip-0219) (Borrador; activo en Mainnet desde NU8)
- [ZIP 273: Protocolo transparente poscuántico](https://zips.z.cash/zip-0273) (Borrador; activo en Mainnet desde NU8)

## Páginas relacionadas

- [Direcciones unificadas](/using-zcash/unified-addresses): la guía para usuarios, sin los detalles de codificación.
- [ZcashDirecciones](/zero-to-zero-knowledge/zcash-addresses): una introducción a los tipos de dirección para principiantes.
- [Visualización de direcciones Zcash](/guides/visualizing-zcash-addresses): ejemplos de UA con distintos receptores.
- [Claves de visualización](/zcash-tech/viewing-keys): las claves que comparten la codificación ZIP 316.
- [Orchard](/zcash-tech/orchard): el protocolo detrás del receptor `0x03`.
- [Ironwood](/zcash-tech/ironwood): el pool que ahora recibe esos pagos.
- [NU8](/zcash-tech/nu8): la actualización que cerró Sapling al valor nuevo.
