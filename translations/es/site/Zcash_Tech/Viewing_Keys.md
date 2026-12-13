<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Viewing Keys

Las direcciones protegidas te permiten realizar transacciones revelando lo menos posible en la cadena de bloques de Zcash. Entonces, ¿qué ocurre cuando *sí* necesitas mostrarle a una parte específica lo que tienes o lo que enviaste? Una clave de visualización concede acceso de lectura sin conceder la capacidad de gastar. Las claves de visualización ya existían para Sprout; Sapling añadió capacidades como detectar cuándo se gasta una nota recibida. [ZIP 310](https://zips.z.cash/zip-0310) es un borrador informativo que documenta las propiedades de seguridad de las claves de visualización de Sapling, no la actualización que introdujo las claves de visualización.

Una clave de visualización es la herramienta para la divulgación selectiva: tú eliges quién ve qué, y nunca cedes la autoridad para gastar.

## En resumen

- Una clave de visualización da acceso **de solo lectura** a una cuenta protegida. Quien la tiene puede ver la actividad, pero nunca gastar.
- Una clave completa (UFVK) muestra las transacciones entrantes y salientes. Una clave entrante (UIVK) solo muestra las entrantes.
- Una clave que hayas compartido no se puede revocar. Comparte la clave más limitada que responda a la pregunta.
- Puedes exportar e importar claves con [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2 o posterior) y usar cuentas de solo lectura en billeteras como Zkool. Consulta [Carteras](/using-zcash/wallets) para conocer la compatibilidad actual.

---

## ¿Por qué usar una clave de visualización?

El texto de Electric Coin Company sobre el tema describe las situaciones más habituales, que siguen siendo las comunes hoy en día:

- **Un exchange que busca depósitos.** El exchange carga una clave de visualización entrante en un nodo de detección conectado a Internet para que pueda detectar los depósitos de clientes en una dirección protegida, mientras la clave de gasto permanece en un dispositivo físico que nunca se conecta a la red.
- **Un custodio que demuestra sus fondos.** El custodio entrega a un auditor una clave de visualización completa por cada dirección protegida. El auditor puede comprobar esos saldos y revisar la actividad pasada desde y hacia esas direcciones, y no puede hacer nada más.
- **Debida diligencia sobre una contraparte.** Si un exchange necesita revisar el historial protegido de un cliente como parte de una debida diligencia reforzada, puede pedir la clave de visualización en lugar de los fondos.

## Qué revela y qué no revela una clave de visualización

Hay más de un tipo de clave, y la diferencia determina cuánto revelas.

| Clave | Prefijo | Permite |
|---|---|---|
| Clave de visualización completa unificada (UFVK) | `uview…` | Ver las transacciones entrantes **y** salientes de cada pool de la cuenta |
| Clave de visualización entrante unificada (UIVK) | `uivk…` | Ver solo las transacciones entrantes de cada pool de la cuenta |
| Clave de visualización completa extendida de Sapling | `zxviews…` | Ver la actividad entrante y saliente de Sapling para las direcciones de la clave |

Ninguna de estas claves permite gastar. Todas son permanentes en el sentido importante: una clave que hayas compartido no se puede revocar; solo puedes dejarla atrás trasladando los fondos a una cuenta cuyas claves la otra parte no tenga.

Conviene conocer un riesgo de divulgación antes de compartir nada.

**Entrante no significa limitado.** Una clave de visualización entrante unificada abarca toda la cuenta, no solo la dirección por la que te preguntaron. Exportar una UIVK para una sola dirección de Sapling sigue dando visibilidad de las transacciones entrantes en cada pool de esa cuenta, por lo que revela más que la dirección que identifica. [Libro de Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html) lo indica explícitamente.
## Claves de visualización después de Ironwood

NU6.3 introdujo el pool blindado Ironwood y convirtió el pool Orchard en un pool solo para gasto, por lo que los fondos migran de uno al otro con el tiempo. Consulta [Ironwood](/zcash-tech/ironwood) y [El torniquete](/zcash-tech/the-turnstile) para conocer la actualización en sí.

**Una clave de visualización emitida antes de Ironwood sigue funcionando después de la migración.** ZIP 326 especifica que un receptor, y su correspondiente clave de visualización entrante, están asociados al *protocolo* Orchard y no a un pool: la misma clave de visualización entrante intenta descifrar los textos cifrados de notas de los pools Orchard y Ironwood. Zallet lo implementa de ese modo, describiendo las notas Ironwood como con formato Orchard y descifradas mediante intentos con las claves de visualización Orchard de la cuenta en el dominio de cifrado de notas Ironwood.

Tres consecuencias para cualquiera que tenga o emita una clave:

1. **Los saldos se mueven entre pools, y quien los observa ve cómo sucede.** [ZIP 318](https://zips.z.cash/zip-0318) especifica la migración como una serie de pequeñas transacciones uniformes de forma deliberada, de Orchard a Ironwood, difundidas según un calendario aleatorio; cada una gasta una nota Orchard y produce una salida Ironwood de una denominación canónica. Un auditor que observa con una clave de visualización ve cómo las tenencias pasan de un pool al otro en etapas a lo largo del tiempo, no de una sola vez. Una cartera puede reconstruir el progreso de su propia migración a partir de los datos de la cadena mediante sus claves de visualización.
2. **Cada etapa de la migración revela el valor que mueve.** Eso es inherente a cruzar un torniquete, y es lo que hace que la migración sea auditable. Dividir el saldo en denominaciones canónicas significa que ninguna transacción individual revela el saldo completo del pool Orchard.
3. **Las cuentas creadas después de Ironwood pueden derivar sus claves de forma distinta.** [ZIP 2005](https://zips.z.cash/zip-2005) (Recuperabilidad cuántica Ironwood) añade una marca `use_qsk` que cambia cómo se derivan las claves entrantes, salientes y de diversificación, por lo que las claves `use_qsk = true` son realmente distintas. La marca no determina si una nota es recuperable cuánticamente: todas las notas del pool Ironwood lo son, y las notas del pool Orchard no. Una cartera que restaura desde una semilla no conoce el valor y tiene que probar ambas opciones. ZIP 326 exige que la marca sea uniforme en toda una cuenta y prohíbe generar claves `use_qsk = true` antes de que NU6.3 se activara en Mainnet. Por tanto, una clave exportada de una cuenta que ya existía antes de Ironwood es una clave `use_qsk = false` y sigue siendo correcta para esa cuenta. No des por sentado que una clave exportada de una cuenta corresponde a otra.
## Claves de visualización y carteras de hardware

La firma en frío se basa en la misma separación. Una cartera de hardware exporta una clave de visualización (una UFVK, o una Orchard FVK en Ledger) a una aplicación complementaria, que la usa para supervisar la cuenta y preparar transacciones. La clave de gasto permanece en el dispositivo. La aplicación complementaria puede ver toda tu actividad protegida, así que trátala como tratarías a cualquier otro titular de una clave. Consulta [Firma en frío blindada](/zcash-tech/shielded-cold-signing).

## Exportar una clave de visualización

### Zallet

[Zallet](https://github.com/zcash/zallet) es la cartera de nodo completo que reemplazó a la cartera integrada en zcashd. La exportación e importación de claves de visualización llegaron en **v0.1.0-beta.2 (28 July 2026)**, así que comprueba primero tu versión; las compilaciones anteriores no tienen estos métodos. Todos los argumentos después del nombre del método deben ser JSON válido, lo que significa que los valores de cadena conservan sus propias comillas dobles. [Guía de referencia rápida de Zallet](/using-zcash/zallet-quick-reference-guide) describe el estilo general de los comandos.

Enumera lo que contiene la cartera:

```bash
zallet rpc listaddresses
```

Exporta la clave unificada completa de visualización de la cuenta pasando una dirección unificada:

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

En su lugar, exporta la clave unificada entrante de visualización de la cuenta usando el argumento opcional `ivk`:

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Al pasar una dirección Sapling, se devuelve la clave completa de visualización extendida (`zxviews…`) de esa cuenta, lo que coincide con el comportamiento anterior de zcashd. Hay dos limitaciones documentadas: se rechazan las direcciones Sprout, y no se puede exportar una clave completa de visualización extendida Sapling desde una cuenta que se haya importado como cuenta de solo visualización, porque la cartera no puede reconstruirla. El formato `ivk` sí funciona con cuentas importadas de solo visualización.

### Carteras que exportan claves de visualización desde su propia interfaz

La página [Monederos](/using-zcash/wallets) registra la compatibilidad con claves de visualización y el estado de preparación Ironwood de cada cartera. Al momento de escribir esto, las carteras que indican compatibilidad con claves de visualización y **Ironwood: Ready** incluyen ZODL, Zingo!, Zkool, Cake, Zallet, zecd y Nozy. Consulta esa página, en lugar de esta, antes de confiar en una cartera concreta, porque el estado de preparación cambia.

## Importar una clave de visualización como cuenta de solo lectura

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) es la opción más flexible en este caso, porque acepta tanto claves unificadas como heredadas. Su README documenta cuentas de solo visualización creadas a partir de una **clave unificada de visualización** o una **clave de visualización extendida Sapling**, además de claves extendidas protegidas heredadas exportadas desde zcashd. Añade una cuenta nueva, elige la opción de solo visualización y pega la clave `uview…` o `zxviews…`; la cuenta se sincronizará y mostrará saldos e historial, sin autoridad para gastar.

La compatibilidad con el protocolo Ironwood y la migración de Orchard a Ironwood llegaron en Zkool 6.24.0 (20 July 2026), y la versión 6.26.1 (2 August 2026) corrigió la detección de transacciones Ironwood en la mempool. Como NU7 se activó en Mainnet (bloque 3,543,405), ejecuta [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 October 2026) o una versión posterior: es la primera versión Zkool compilada con la altura de activación de NU7 en Mainnet ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)).

La versión 6.35.0 también acepta **claves unificadas entrantes de visualización**. Pega una clave `uivk…` donde se pueda introducir cualquier clave y Zkool creará una cuenta de solo entrada: muestra lo que recibe la cuenta original, incluidos los mensajes, y nada de lo que envía ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Una clave entrante no puede ver los gastos, por lo que el saldo de la cuenta es el total recibido, no lo que queda, y la cuenta no puede gastar. Zkool también puede exportar la UIVK de una cuenta ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

El segundo argumento es la política de nuevo escaneo: `"whenkeyisnew"` (la predeterminada), `"yes"` o `"no"`. El tercero es la altura del bloque desde la que se vuelve a escanear. Zallet importa la clave como una cuenta de solo visualización y registra las transacciones entrantes y salientes de sus direcciones, sin autoridad para gastar.

**Zallet solo importa claves completas de visualización extendidas Sapling.** No importará una clave unificada completa de visualización `uview…`, aunque sí puede exportarla. Para conceder acceso de lectura a una cuenta unificada completa, exporta la UFVK desde Zallet e impórtala en una cartera que acepte claves unificadas, como Zkool.

Para convertir una clave importada en un archivo con el historial completo de transacciones, incluidos los txid, las comisiones y los mensajes, consulta [Exportar el historial de transacciones desde una clave de visualización](/guides/viewing-key-transaction-export).
## Qué cambió y qué ya no debes buscar

Si seguiste una versión anterior de esta página, o una traducción de ella, hay tres rutas que ya no funcionan.

- **`zcash-cli z_exportviewingkey` y `z_importviewingkey`.** zcashd se detuvo al llegar al fin de su soporte el 18 de julio de 2026 y ya no se ejecuta. Los métodos homónimos de Zallet son el reemplazo; consulta [guía de migración](/guides/migration-guide-zcashd-to-zebrad-zallet).
- **El tutorial de Ywallet.** Ywallet ha dejado de recibir actualizaciones y fue reemplazado por Zkool, que acepta el mismo rango de claves. La página Carteras marca Ywallet **Ironwood: No está listo**, así que dirige a la gente a Zkool en su lugar.
- **zcashblockexplorer.com/vk.** El servicio devuelve HTTP 503 con un certificado no válido, y se ha retirado en lugar de ser reemplazado. Pegar una clave de visualización en un sitio web entrega todo tu historial de transacciones a quienquiera que opere ese sitio web, lo que siempre fue la opción más débil de las tres en la página anterior. Importa la clave en una cartera que tú operes.

## Visual / Analogía

### La ventana del auditor

Piensa en una cuenta blindada como en una cámara de cajas de seguridad de un banco:

- La **clave de gasto** es la llave de la cámara. Quien la tenga puede abrir cajas y sacar su contenido.
- Una **clave de visualización** es la ventana del auditor hacia esa cámara. El auditor puede observar cada caja que entra y sale, leer las etiquetas y llevar un registro, pero la ventana no tiene manija. La persona que mira por ella no puede mover nada dentro de la cámara.

### Lo que la ventana no puede mostrar

La ventana da a la cámara, no al mundo exterior. Muestra la actividad blindada de la cuenta observada; no convierte a quien observa en un observador de toda la cadena de bloques, ni le permite correlacionar la actividad de la cuenta con el historial no blindado de nadie más. Y como la ventana está instalada en el nivel de la cuenta, darle a alguien una mirilla para una caja de seguridad (una sola dirección) sigue dándole acceso a la vista de todos los ingresos de la cámara; precisamente por eso existe la regla de usar la clave más restringida.

## Análisis en profundidad

### Descifrado de prueba: cómo funciona realmente la visualización

Cada transacción blindada cifra los textos en claro de sus notas para el destinatario previsto. Una cartera que tiene una clave de visualización realiza **descifrado de prueba**: para cada transacción que encuentra en la cadena, intenta descifrar los textos cifrados de las notas con la clave. Los aciertos revelan el valor de la nota, el diversificador del destinatario y el memo. Un intento fallido cuesta aproximadamente lo mismo que uno acertado, porque el paso costoso —un acuerdo de claves— ocurre antes de que la cartera pueda determinar si la nota es suya; por eso, el costo del escaneo crece con cada clave que observa una cartera (consulta [Detección de pagos protegidos](Detecting_Shielded_Payments.md)). Esto explica por qué la misma clave de visualización entrante sigue funcionando en los pools Orchard y Ironwood: [ZIP 326](https://zips.z.cash/zip-0326) limita un receptor al *protocolo* Orchard, así que los textos cifrados de notas Ironwood tienen el formato de Orchard y se descifran de prueba con las claves de visualización Orchard de la cuenta, dentro del dominio de cifrado de notas Ironwood.

### Completa frente a entrante: qué determina la derivación

Una clave de visualización **completa** puede derivar la capacidad de visualización saliente, que es lo que permite a un auditor reconstruir el lado del *remitente* de una transferencia una vez descifrada la transacción. Una clave de visualización **entrante** se detiene deliberadamente antes: detecta y descifra las notas entrantes, pero no puede reconstruir la vinculación saliente. La derivación entre estas capacidades es unidireccional: la clave entrante se deriva *de* la clave completa, nunca al revés; eso es lo que hace que «solo entrante» sea una verdadera reducción de privilegios y no una promesa. La marca `use_qsk` de [ZIP 2005](https://zips.z.cash/zip-2005) cambia la derivación misma, así que las claves `use_qsk = true` pertenecen a una familia de claves distinta, no son una variante de la anterior.
## Implicaciones prácticas

- **Para exchanges y procesadores de pagos:** carga la clave de visualización entrante de la cuenta (o la UFVK para una cobertura completa) en un nodo de detección y concilia automáticamente los depósitos de los clientes, exactamente como lo harías con una dirección transparente, pero la clave de gasto del cliente nunca sale del almacenamiento en frío.
- **Para auditores y pruebas de reservas:** una clave de visualización completa convierte «confía en nosotros» en «verifícalo»: saldos e historial completo de transacciones de las cuentas supervisadas, sin ninguna capacidad para tocarlas. Combínala con [Divulgaciones de pagos](/zcash-tech/payment-disclosures) para obtener pruebas puntuales sobre un único pago.
- **Para la diligencia debida:** entrega a una contraparte la clave de la cuenta pertinente para la relación, no la de toda tu cartera. Si la relación termina, rota la cuenta.
- **Para elegir herramientas:** Zallet exporta UFVK e importa claves de visualización completa extendidas Sapling; Zkool acepta claves unificadas y heredadas como cuentas de solo lectura. Consulta la página [Monederos](/using-zcash/wallets) para ver la matriz actual de preparación de Ironwood antes de estandarizar el uso de una cartera.
- **El costo de la divulgación es permanente:** cada titular adicional de una clave representa una línea de crédito de privacidad permanente que no puedes cerrar. Emite claves por relación, limítalas a una sola cuenta y documenta quién tiene qué.

## Errores comunes

| Creencia común | Lo que ocurre en realidad |
| --- | --- |
| «Una clave de visualización puede gastar los fondos si se filtra». | No puede. Las claves de visualización no permiten gastar; lo peor que puede hacer una filtración es revelar el historial. |
| «Puedo revocar una clave de visualización más adelante». | No puedes. Una clave entregada funciona hasta que los fondos se mueven a una cuenta cuyas claves la otra parte no tenga. |
| «Exportar una UIVK para una sola dirección solo muestra esa dirección». | Las claves de visualización están asociadas a una cuenta. Una UIVK muestra la actividad entrante de todos los pools de la cuenta. |
| «`zcash-cli z_exportviewingkey` todavía funciona». | No. zcashd llegó al fin de su soporte y dejó de funcionar el 18 de julio de 2026; usa en su lugar `z_exportviewingkey` / `z_importviewingkey` de Zallet. |
| «Pegar una clave de visualización en una herramienta web es seguro porque es de solo lectura». | Que sea de solo lectura significa igualmente que entregas todo el historial de transacciones de esa cuenta a quien gestione el sitio. Importa la clave en una cartera que tú gestiones. |
| «Zallet puede importar cualquier clave de visualización que Zallet pueda exportar». | No. Zallet solo importa claves de visualización completa extendidas Sapling; las claves `uview…` unificadas deben ir en carteras que acepten claves unificadas, como Zkool. |
## Páginas relacionadas

- [Divulgaciones de pagos](/zcash-tech/payment-disclosures) — demostrar detalles seleccionados de un pago sin conceder acceso continuo a una cuenta
- [Direcciones unificadas](/zcash-tech/unified-addresses) — la capa de direcciones que transporta receptores de claves de visualización
- [Ironwood](/zcash-tech/ironwood) — el pool blindado NU6.3 al que migra Orchard
- [El torniquete](/zcash-tech/the-turnstile) — el mecanismo de migración de Orchard a Ironwood que los observadores pueden vigilar
- [Firma en frío protegida](/zcash-tech/shielded-cold-signing) — cómo las billeteras de hardware comparten una clave de visualización y conservan la clave de gasto
- [Billeteras](/using-zcash/wallets) — el directorio completo de billeteras, la compatibilidad con claves de visualización y la preparación para Ironwood
- [Exportar el historial de transacciones desde una clave de visualización](/guides/viewing-key-transaction-export) — convertir una clave importada en un archivo completo del historial de txid/comisiones/memo

## Recursos

Usa las claves de visualización solo cuando las necesites y prefiere la clave más restringida que responda a la pregunta planteada.

- [Divulgaciones de pagos](/zcash-tech/payment-disclosures) - demostrar detalles seleccionados de un pago sin conceder acceso continuo a una cuenta
- [ZIP 326: Consecuencias de NU6.3 para las billeteras](https://zips.z.cash/zip-0326) — cómo se comportan las claves de visualización en los pools Orchard y Ironwood
- [ZIP 318: Migración de Orchard a Ironwood](https://zips.z.cash/zip-0318) — cómo una billetera migra sus propios fondos Orchard y qué puede reconocer una clave de visualización
- [ZIP 310](https://zips.z.cash/zip-0310) — especificación de claves de visualización
- [Registro de cambios de Zallet](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — qué versión añadió cada método RPC
- [README de Zkool](https://github.com/hhanh00/zkool2/blob/main/README.md) — tipos de cuenta y clave compatibles
- [ECC, explicando las claves de visualización](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, divulgación selectiva y claves de visualización](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, presentación en video de la clave de visualización de Zcash](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)