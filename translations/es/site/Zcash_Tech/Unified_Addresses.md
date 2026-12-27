# Direcciones unificadas

> Una dirección que ofrece varias formas de pagarte. Tu cartera y la cartera del remitente eligen automáticamente la mejor opción.

## En resumen

- Una dirección unificada (UA) agrupa varios receptores, como receptores protegidos y transparentes, en una sola cadena.
- La cartera del remitente elige el receptor más privado que admite. El orden es Orchard, luego Sapling y, después, el transparente.
- Una UA debe contener al menos un receptor protegido (ZIP 316, revisión 0).
- Las UA de la red principal empiezan por `u1`. Una revisión preliminar de ZIP cambiaría esto, así que consulta ZIP si dependes de los prefijos.

## Por qué existe

Antes de las UA, había que elegir entre direcciones transparentes, Sapling y Orchard, y los remitentes necesitaban saber qué pool usaba el destinatario. Una UA elimina esa elección: compartes una sola dirección, y más adelante se pueden añadir nuevos tipos de receptores sin tener que distribuir un nuevo formato de dirección.

## Estado de ZIP 316

| Revisión | Estado | Prefijo de dirección de la red principal |
|---|---|---|
| Revisión 0 | Activa | `u1` (HRP `u`) |
| Revisión 1 | Retirada | No se usa |
| Revisión 2 | Borrador | `zu` para direcciones solo protegidas, `tu` para direcciones con un receptor transparente |

La revisión 2 no se ha adoptado. En el borrador, una dirección `zu` no puede contener receptores transparentes, lo que permite saber a simple vista si una dirección podría filtrar información en la cadena. También cambia los prefijos de las claves de visualización a `uvf` y `uvi`. Hasta que se adopte, todo lo que sigue describe la revisión 0.

## ¿Y qué pasa con Ironwood?

ZIP 316 no define un receptor Ironwood independiente. Según [Guía de ZODL sobre Ironwood](https://support.zodl.com/article/56-what-is-the-ironwood-shielded-pool), tus fondos protegidos existentes permanecen en Orchard hasta que los muevas, sin que cambien tus direcciones. Consulta [Ironwood](/zcash-tech/ironwood).

## Para desarrolladores: estructura de una UA
*Esta es una guía didáctica, no un decodificador empaquetado ni una biblioteca de pagos lista para copiar y pegar. Explica la estructura de una dirección unificada para que entiendas qué hacen internamente las bibliotecas mantenidas. Para cualquier operación que gestione fondos reales, sigue [Especificación de ZIP-316](https://zips.z.cash/zip-0316) y las implementaciones oficiales enlazadas más abajo.*

### Visión general

Una dirección unificada (UA) es una sola cadena de dirección que contiene uno o más receptores: **Transparentes**, **Sapling** o **Orchard**. La cartera que paga selecciona la mejor opción que admite.

Piensa en una UA como un sobre sellado que contiene varias tarjetas etiquetadas. Cada tarjeta representa una forma distinta de llegar a ti. Para comprobar una dirección, una aplicación debe:

1. **Abrir el sobre:** Decodificar la cadena de texto.
2. **Desordenar el contenido:** Deshacer la permutación protectora (**F4Jumble**).
3. **Leer cada tarjeta:** Extraer los receptores individuales.
4. **Aplicar las reglas del protocolo:** Ignorar o rechazar entradas según su rango de códigos de tipo.

---

### Por qué «simplemente decodificar Bech32m» no basta

Una UA usa la codificación de texto Bech32m, pero decodificar Bech32m por sí solo no revela los receptores utilizables.

ZIP-316 desordena deliberadamente la carga útil mediante **F4Jumble** antes de codificarla. ZIP establece dos objetivos para F4Jumble: resistencia casi total a segundas preimágenes y no maleabilidad. En la práctica, esto hace que resulte inviable alterar parte de una dirección y que el prefijo y el sufijo sigan pareciendo válidos.

> **Regla clave:** La protección contra la maleabilidad solo funciona si tu aplicación ejecuta todo el proceso de decodificación y validación. La decodificación parcial elimina la seguridad y conserva todos los riesgos.

---

### El proceso de decodificación, paso a paso

### Paso 1: Decodifica Bech32m y comprueba la red
- **Parte legible por humanos (HRP):** `u` identifica la red principal; `utest` identifica la red de prueba. *(Las UA de la red principal empiezan por `u1`, donde `1` es el separador de Bech32. Esta es la revisión 0 de ZIP; la revisión 2 del borrador usa prefijos distintos.)*
- **Límite de longitud:** Bech32m estándar impone un límite de 90 caracteres. Las UA suelen superar este límite, así que hay que desactivar las comprobaciones de longitud estándar en el decodificador.
- Convierte las palabras Bech32m de 5 bits de nuevo a bytes estándar de 8 bits.

### Paso 2: Invierte F4Jumble
F4Jumble es una red de Feistel de 4 rondas basada en BLAKE2b:
- **Longitud de la mitad izquierda:** `min(64, floor(length / 2))` bytes. El límite de 64 bytes corresponde al tamaño máximo de salida de BLAKE2b. La mitad derecha contiene la carga útil restante.
- **Funciones hash:** Alterna G y H usando etiquetas de personalización fijas (`UA_F4Jumble_G` y `UA_F4Jumble_H`).
- **Orden de las rondas:** La codificación directa ejecuta G(0) → H(0) → G(1) → H(1). La inversión (deshacer la permutación) ejecuta H(1) → G(1) → H(0) → G(0).
- **Comprobación de rango:** Rechaza las entradas que estén fuera de los límites de tamaño de carga útil de ZIP-316.

### Paso 3: Elimina el relleno y verifica el HRP
Antes de desordenar la carga útil, el codificador añade 16 bytes que contienen el HRP, rellenado con ceros.
- Elimina los últimos 16 bytes después de deshacer la permutación.
- Confirma que el HRP integrado coincide con la red esperada (`u` o `utest`). Esto evita que las direcciones de la red de prueba se acepten accidentalmente en la red principal.

### Paso 4: Extrae los receptores
La carga útil restante consta de entradas `(typecode, length, content)`, donde el código de tipo y la longitud se almacenan como enteros compact-size (un solo byte para valores pequeños). Códigos de tipo de receptor conocidos:

| Código de tipo | Tipo de receptor       | Longitud del contenido |
| :------- | :------------------ | :------------- |
| `0x00`   | Transparente (P2PKH) | 20 bytes       |
| `0x01`   | Transparente (P2SH)  | 20 bytes       |
| `0x02`   | Sapling             | 43 bytes       |
| `0x03`   | Orchard             | 43 bytes       |

Además de estos, ZIP-316 reserva dos rangos adicionales para la compatibilidad futura:

- **`0xC0`–`0xDF` (metadatos de comprensión no obligatoria):** los consumidores deben ignorar los elementos de metadatos que no reconozcan en este rango.
- **`0xE0` y `0xE1` (metadatos de expiración asignados, de comprensión obligatoria):** el registro actual de ZIP-316 los asigna a la altura y la hora de expiración de la dirección. Los consumidores deben entender estos elementos o rechazar la dirección.
- **`0xE2`–`0xFC` (metadatos de comprensión obligatoria no asignados):** los consumidores deben rechazar la dirección si encuentran un elemento no reconocido en este rango.

Para los tipos de receptor conocidos, verifica que la longitud codificada coincida con la longitud del contenido especificada para ese tipo. Para los elementos de metadatos, usa la longitud compact-size codificada para determinar la longitud del contenido. Rechaza las entradas truncadas o cualquier byte sobrante.
**Orden preferido de receptores.** Una vez que una dirección se analiza correctamente, una billetera o herramienta de pago debe elegir el mejor receptor en este orden: Orchard, luego Sapling y, por último, el transparente.

---

### Reglas obligatorias de rechazo de ZIP-316

**Que la decodificación se realice correctamente no hace que una dirección sea válida.** Las billeteras oficiales de Zcash rechazan estrictamente las direcciones que infringen las siguientes reglas. Las herramientas web también deben rechazarlas para evitar fallos en los pagos:

- **Faltan receptores protegidos:** La dirección **debe** contener al menos un receptor Sapling o Orchard. Una UA que solo tenga receptores transparentes no es válida según ZIP-316.
- **Códigos de tipo duplicados:** Cada tipo de receptor puede aparecer como máximo una vez.
- **Códigos de tipo sin ordenar:** Los receptores deben aparecer en orden estrictamente ascendente de código de tipo.
- **Receptores transparentes incompatibles:** Una UA puede contener P2PKH o P2SH, pero **nunca ambos**.
- **Entradas o relleno mal formados:** Los prefijos de red que no coincidan, las cargas útiles truncadas o las discrepancias de longitud deben provocar el rechazo inmediato.
- **Códigos de tipo no reconocidos:** Los consumidores deben ignorar los elementos no reconocidos, excepto los elementos del rango de metadatos de comprensión obligatoria (`0xE0`–`0xFC`), que deben rechazar si no los reconocen. En el registro actual, `0xE0` y `0xE1` están asignados a tipos de expiración, mientras que `0xE2`–`0xFC` no están asignados. Independientemente de lo anterior, rechaza cualquier dirección que no cumpla las reglas obligatorias de validez anteriores, incluido el requisito de un receptor Sapling o Orchard.

---

### Prácticas recomendadas para desarrolladores

- **Compara los receptores analizados, no las cadenas sin procesar.** Decodifica primero las direcciones antes de comprobar si son iguales.
- **Usa bibliotecas mantenidas para cualquier aplicación que gestione fondos.** Compila crates oficiales de Rust (como `zcash_address`) a WebAssembly en lugar de implementar decodificadores JavaScript personalizados.
- **Ten cuidado con los analizadores escritos a mano.** Si escribes uno para aprender, considéralo un proyecto de estudio y pruébalo con los vectores oficiales que aparecen a continuación antes de confiarle cualquier tarea.

---

### Especificaciones oficiales e implementaciones de referencia

- **[ZIP-316: Direcciones unificadas y claves de visualización](https://zips.z.cash/zip-0316)**
- **[paquete zcash_address (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/zcash_address)**
- **[paquete f4jumble (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/f4jumble)**
- **Vectores de prueba oficiales:**
  - [Vectores de prueba de F4Jumble](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
  - [Vectores de prueba de direcciones unificadas](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)

---
## Preguntas frecuentes

<FaqItem q="Do I need a new address after Ironwood?">

No. ZODL establece que las direcciones existentes no cambian.

</FaqItem>

<FaqItem q="Can a UA contain only a transparent receiver?">

No con la revisión 0. Debe contener al menos un receptor Sapling o Orchard, y una UA que solo tenga receptores transparentes no es válida.

</FaqItem>

<FaqItem q="Will my u1 address stop working if revision 2 is adopted?">

ZIP no lo especifica. La revisión 2 es un borrador, así que todavía no ha cambiado nada. Sigue ZIP y consulta las notas de la versión de tu billetera.

</FaqItem>

<FaqItem q="Can I decode a UA with a plain Bech32m decoder?">

No. El contenido se ofusca con F4Jumble antes de codificarlo, así que necesitas la canalización completa de ZIP 316. Usa una biblioteca mantenida para cualquier operación que gestione fondos.

</FaqItem>

---

## Glosario

| Término | Significado |
| :----------------------- | :-------------------------------------------------------------------- |
| **Dirección unificada (UA)** | Cadena de dirección única que agrupa varios pools de receptores. |
| **Receptor** | Tipo específico de destino de pago (transparente, Sapling o Orchard). |
| **Bech32m** | Esquema de codificación de texto utilizado para las cadenas UA. |
| **HRP** | Parte legible por humanos o prefijo de red (`u` o `utest`). |
| **F4Jumble** | Algoritmo de ofuscación reversible que garantiza la integridad de la dirección. |
| **Código de tipo** | Número en cada entrada que define el tipo de receptor en el contenido. |
| **Maleabilidad** | Modificación no autorizada de los bytes de una dirección sin que se detecte. |

Véase también: [Claves de visualización](/zcash-tech/viewing-keys) · [Ironwood](/zcash-tech/ironwood) · [Lo que puede ver un explorador de bloques en Zcash](/zcash-tech/what-a-block-explorer-can-see)