# Zcash Recuperación de fondos de billeteras

> **NU7 se activó en Mainnet el 6 de noviembre de 2026 (UTC), en el bloque 3,543,405.** Impide las transacciones de la versión 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), y los fondos de Sprout solo se pueden gastar en transacciones de la versión 4, por lo que la ruta de migración desde el pool heredado de Sprout ya no funciona.
>
> **Sprout está ahora congelado.** Las herramientas existentes ya no pueden mover fondos de Sprout a Sapling, direcciones transparentes ni ningún otro destino. ZIP 2003 no destruye los fondos de Sprout y deja abierta la posibilidad de un método de recuperación futuro, pero no hay ninguno previsto actualmente. Si tienes claves de Sprout, guárdalas en un lugar seguro.

La ruta de recuperación adecuada depende de lo que aún tengas y de dónde se encuentren los fondos. Las frases semilla, las claves de gasto, las claves de visualización y los archivos de billetera no son intercambiables. Una frase semilla puede derivar claves de billetera para muchas billeteras, pero no sustituye todas las claves heredadas ni todos los archivos de billetera. Una clave de visualización puede revelar actividad blindada, pero no autoriza gastos.

## Seguridad y responsabilidad

Es fundamental que los usuarios entiendan los riesgos que implica manejar claves privadas y las protejan del acceso no autorizado. La seguridad de los fondos depende de que cada usuario proteja sus claves privadas. La recuperación requiere contar con la autoridad de gasto adecuada y una ruta compatible actualmente para el pool donde se encuentran los fondos. Mantén privado el material de recuperación y nunca compartas frases semilla, claves de gasto ni archivos de billetera con alguien en quien no confíes.

## Empieza por lo que tienes

> **Antes de empezar:** primero determina **qué estás recuperando y qué material de recuperación conservas**. Puede que una semilla de billetera actual o una clave de gasto compatible que no sea de Sprout solo requieran una restauración normal. El material antiguo —como una semilla de Zecwallet Lite, un `wallet.dat` heredado o una clave de gasto independiente de Sapling o Sprout— puede necesitar una ruta de recuperación específica.
>
> Si crees que los fondos están en **Sprout**, confirma que aún tienes autoridad de gasto antes de dedicar tiempo a la recuperación. Una dirección de `zc...` o el material de visualización por sí solos no bastan para mover los fondos.
>
> **YWallet ya no admite Zcash desde Ironwood.** Usa **Zkool** para restauraciones normales de fondos que no sean de Sprout, a partir de semillas y claves compatibles. Usa **Argos** 2.0.0 o posterior para recuperar Zecwallet Lite, archivos de billetera heredados y claves de gasto independientes de Sapling. Los fondos de Sprout no se pueden mover desde NU7 (consulta la nota anterior); Argos sigue identificando registros de Sprout en un archivo de billetera, pero ya no los busca ni permite gastarlos.
>
> Usa la tabla siguiente según **lo que realmente tengas**, no según la herramienta de recuperación que recuerdes haber usado.

| Tienes | Empieza aquí |
| --- | --- |
| Una frase semilla o una **clave de gasto compatible que no sea de Sprout** de una billetera actual o mantenida hasta hace poco, incluido material antiguo de YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Solo una clave de visualización** | Zkool puede importar claves de visualización compatibles para acceder en modo de solo lectura, pero una clave de visualización no autoriza gastos de recuperación. Busca la frase semilla o la clave de gasto correspondiente. |
| Una semilla de 24 palabras de **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite o zcashd `wallet.dat`, o una clave de gasto independiente de Sapling | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Usa [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 de noviembre de 2026) o posterior: es la versión NU7, y el equipo de Argos pide a quienes usan la versión 1.6.1 o anterior que actualicen antes de hacer un nuevo barrido. |
| Material de Sprout (un saldo de `zc...` en un `wallet.dat` o una clave de gasto de Sprout) | Ninguna herramienta puede moverlo desde NU7; consulta la nota al principio de esta página. Guárdalo en un lugar seguro. La ruta heredada con sidecar de la [guía completa](/research/zec-pool-migration/view) ya no funciona en Mainnet. |
| No tienes una frase semilla ni una clave de gasto funcionales, pero sí un dispositivo bloqueado, una contraseña olvidada o un disco averiado | [Recuperación profesional](#professional-recovery-when-you-do-not-have-the-seed). Nunca envíes una frase semilla o una clave de gasto funcional a alguien que se ponga en contacto contigo sin que se lo hayas pedido. |

## Fondos blindados heredados: Sprout, Sapling y Orchard

Puede que haya que migrar los ZEC blindados antiguos como parte de la recuperación. La ruta depende del pool blindado donde se encuentren actualmente los fondos.

### Qué ruta corresponde a cada pool

| Tus fondos están en | Ruta de migración | Qué hacer |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (ya no es posible) | Desde que se activó NU7 (bloque 3,543,405), no se pueden mover fondos de Sprout en Mainnet; consulta la nota anterior. Guarda en un lugar seguro tu `wallet.dat` o la clave de gasto de Sprout. Argos 2.0.0 eliminó la búsqueda y el gasto de Sprout, y la ruta heredada con sidecar depende de las transacciones de la versión 4 que NU7 impide. |
| **Sapling** | **Sapling → Ironwood** | No se necesita ningún entorno de recuperación de Sprout. Usa una billetera actual que pueda recuperar o gastar en tu cuenta específica de Sapling y crear transacciones de Ironwood. La compatibilidad con Ironwood por sí sola no demuestra que se puedan recuperar fondos heredados de Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard solo permite salir. Usa el flujo de migración integrado de Orchard a Ironwood de una billetera actual compatible. Consulta [Fondos recuperados y el pool de Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Flujo de decisión de cinco preguntas

1. **¿Son de Sprout?** Una frase semilla por sí sola apunta a una ruta de recuperación de la época de Sapling/Orchard o posterior, no a Sprout. Una dirección de `zc...`, o una billetera restaurada que muestre un saldo de Sprout, apunta a Sprout.
2. **¿Qué material de recuperación tienes?** Busca `wallet.dat`, la computadora o el directorio de datos antiguos, una copia de seguridad de `z_exportwallet` o una clave de gasto de Sprout exportada. Una dirección de `zc...` por sí sola no basta.
3. **¿Argos o el sidecar heredado?** Para Sprout, ninguno funciona desde NU7: conserva las claves y detente aquí. Para fondos transparentes, Sapling o Orchard en un `wallet.dat`, una semilla o un archivo de Zecwallet Lite, o una clave de gasto independiente de Sapling, usa [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 o posterior.
4. **¿Ya tienes un directorio de datos de zcashd sincronizado y sin poda?** Esto solo importa para la ruta heredada con sidecar. Copia los datos existentes del nodo únicamente después de apagarlo correctamente; de lo contrario, la guía completa explica las opciones con snapshot o desde cero.
5. **¿Dónde acabarán los fondos?** **Ironwood.** Sprout pasa primero por Sapling porque no existe una transacción directa única de Sprout a Ironwood. No te detengas en Sapling.

### Guía completa de migración del pool de ZEC

Para consultar la referencia completa de migración, incluidas las rutas de recuperación detalladas, los comandos, las comisiones, los requisitos de hardware, las consideraciones de privacidad, la resolución de problemas y las notas sobre las fuentes, lee la guía completa.

**Versión 1.1 · Actualizada el 18 de septiembre de 2026**

[Lee la guía completa de migración del pool de ZEC en ZecHub](/research/zec-pool-migration/view)

## Recuperación de fondos con Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) es el sucesor de YWallet mantenido por el mismo desarrollador para Zcash. Admite rutas de recuperación transparentes y blindadas modernas, incluidas las claves Sapling heredadas, pero **no Sprout**.

Aquí se cubren dos situaciones:

1. **Restaurar una cuenta** a partir de una frase semilla, una clave privada o una clave de visualización
2. **Barrer los fondos** de una billetera que solo admitía direcciones transparentes

### 1) Restaurar una cuenta

1. Instala Zkool desde la [página de versiones](https://github.com/hhanh00/zkool2/releases) y ábrelo
2. En **Account Manager** (la página principal), pulsa el botón **+** para ir a la pantalla **New Account**
3. Introduce un **Account Name** para identificar esta cuenta
4. Activa **Restore Account?**. Aparecerán los campos para la clave y la altura de nacimiento
5. Pega la clave en **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool acepta frases semilla, claves secretas de Sapling, claves extendidas transparentes y claves de visualización compatibles. Una clave de visualización solo permite acceder en modo de lectura y no autoriza gastos.
6. Introduce una **Birth Height** para una cuenta antigua. Zkool no busca bloques anteriores a esta altura, así que, si no estás seguro, elige una anterior a la primera actividad de la billetera. Si la altura de nacimiento es demasiado reciente, puede parecer que faltan transacciones reales.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Guarda la cuenta y sincronízala

### Restaurar una semilla de otra billetera

Si la semilla procede de una billetera que sigue ZIP 316 —incluidas ZODL (antes Zashi), Zingo o zcashd—, activa **Advanced Options** y habilita **Use Internal Change** antes de guardar.

ZIP 316 usa una dirección interna independiente para el cambio. Si restauras una de estas cuentas sin activar **Use Internal Change**, puede parecer que faltan los fondos de cambio aunque sigan ahí.

En **Advanced Options** hay otros dos campos:

- **Extra Passphrase (optional)**, solo si la billetera original usaba una
- **Account Index**, si la billetera original tenía varias cuentas con una misma semilla. Los fondos pueden estar bajo otro índice

> **Estos dos campos solo aparecen cuando hay una frase semilla válida en el campo Key.** Si el campo está vacío o contiene una clave privada o de visualización, Zkool solo muestra **Use Internal Change** y **H/W Ledger**. Primero pega la semilla y luego abre Advanced Options.

### 2) Barrer fondos de una billetera que solo admite direcciones transparentes

Si la billetera o cuenta antigua solo tenía **ZEC transparentes**, restaura primero la cuenta, encuentra todas las direcciones transparentes utilizadas y luego mueve los fondos a un destino blindado actual que controles. No des por sentado que una marca de billetera antigua siempre admitió únicamente direcciones transparentes; algunos productos añadieron compatibilidad con direcciones blindadas en versiones posteriores.

1. Restaura la cuenta con los pasos anteriores
2. Abre la cuenta y ve a la página **Receive Funds**
3. Pulsa la lupa en la barra superior (**Find other transparent addresses**). Las billeteras que rotan direcciones, como Ledger y Exodus, generan muchas direcciones transparentes a partir de una sola semilla. Esta opción encuentra las que tienen fondos
4. **Restablece la cuenta y vuelve a sincronizarla después.** Las direcciones encontradas solo mostrarán sus saldos en el siguiente escaneo, así que, si te saltas este paso, parecerá que el barrido no encontró nada
5. Ve a la página **Send**. Junto al saldo encontrarás tres botones con iconos. No tienen etiquetas de texto; pasa el cursor por encima o mantenlos pulsados para ver sus nombres:
   - **Shield One** (escudo delineado) mueve una dirección transparente a la vez
   - **Shield All** (escudo sólido) mueve todos los fondos de todas las direcciones transparentes a la vez
   - **Unshield All** (candado abierto) hace lo contrario: los envía a una dirección transparente

> **Shield One ofrece más privacidad.** Blindar varias direcciones en una sola transacción las vincula públicamente como pertenecientes a la misma persona. Zkool lo advierte antes de ejecutar Shield All.

6. Revisa la transacción y envíala

Unshield All es útil al retirar fondos a un exchange que solo acepta direcciones transparentes. Los botones para blindar solo aparecen si la cuenta tiene una dirección blindada, y Unshield All solo aparece si tiene una dirección transparente.

## Zecwallet Lite y recuperación de billeteras heredadas con Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) ya no recibe mantenimiento y su repositorio está archivado. Su método para derivar semillas difiere del que usan las billeteras actuales, así que importar la misma frase en una billetera moderna puede pasar por alto fondos guardados en direcciones derivadas adicionales de Zecwallet Lite. [Argos](https://argos.sovright.com), de Sovright, es un entorno de escritorio para recuperar fondos de este tipo y de otros casos heredados.

Argos lee semillas y archivos de billetera de Zecwallet Lite, zcashd `wallet.dat` y claves de gasto extendidas independientes de Sapling, y recupera fondos transparentes, de Sapling y de Orchard. Desde la versión 2.0.0, ya no busca ni permite gastar Sprout: si un archivo de billetera contiene registros de Sprout, Argos los identifica, explica la restricción de NU7 y recupera las demás claves. Argos es una herramienta de recuperación, no una billetera para el uso diario: examina el material de origen localmente, realiza el escaneo y luego barre los fondos a una billetera mantenida que controles.

Least Authority [auditó](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) la herramienta. La recuperación es gratuita. Durante el barrido puede aparecer una opción para donar a Sovright.

> **Nunca introduzcas una frase semilla en un sitio web.** El sitio de Argos solo sirve para descargar la aplicación y consultar la [guía de usuario](https://argos.sovright.com/guide.html). Las claves permanecen en la aplicación de escritorio firmada. La validación se hace localmente con la suma de comprobación BIP-39. El campo de la semilla se borra al comenzar el escaneo. Quien te escriba para pedirte esa semilla «y ayudarte a recuperar tus fondos» está intentando estafarte.

### Antes de abrir Argos

1. Descarga la aplicación de escritorio desde el [sitio oficial de Argos](https://argos.sovright.com) o desde la página de versiones de [GitHub](https://github.com/sovright/argos/releases). Verifica las sumas de comprobación o las firmas cuando estén publicadas.
2. Usa **Argos 2.0.0 o posterior**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 de noviembre de 2026) actualiza el calendario de consenso de NU7, incluida la selección de la rama de transacción, el vencimiento y los límites de acciones blindadas, y divide los barridos grandes en lotes. Quienes usen la versión 1.6.1 o anterior deben actualizar antes de hacer un nuevo barrido. Si una recuperación se interrumpió en una versión anterior, conserva la billetera original y los datos de recuperación antiguos: actualizar no hace válidas las transacciones antiguas firmadas. Comprueba el estado de las transacciones guardadas y luego haz un nuevo escaneo y revisa la propuesta antes de volver a barrer los fondos.
3. Trabaja en una computadora de confianza. Se recomienda cifrar todo el disco. No compartas la pantalla mientras se vea una frase semilla, una contraseña o una clave de gasto.
4. Ten lista una dirección unificada de destino de una billetera mantenida que controles, como [ZODL](https://zodl.com/). Confirma la dirección en esa billetera antes de pegarla en Argos.

### Recuperación con frase semilla

1. Abre Argos y elige **I have my 24-word seed phrase**. Para recuperar la semilla no hace falta un archivo de billetera.
2. Pega la frase y haz clic en **Validate seed**. Si indica que la semilla es válida, continúa.
3. Introduce la [**altura del bloque de nacimiento**](../using-zcash/wallet-birthday-height) o la estimación más cercana de cuándo se creó la billetera. Una altura anterior hace que el proceso sea más lento, pero es más seguro que elegir una demasiado reciente.
4. En los controles del servidor, usa la configuración del servidor actual o introduce direcciones URL de lightwalletd. Las direcciones separadas por comas se prueban en orden. Algunos ejemplos públicos:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Pega la dirección unificada de destino.
6. Haz clic en **start scan**. El proceso puede tardar minutos o días, según la altura de nacimiento. Puedes salir y volver a abrir el mismo entorno; el escaneo se reanudará.
7. Cuando termine el escaneo, revisa los saldos, la comisión estimada y el destino; luego haz clic en **sweep**.

La difusión de un barrido es irreversible. Conserva el archivo de billetera original hasta que se hayan barrido todos los pools pertinentes y la billetera de destino muestre los fondos esperados. Cuando termine la recuperación, deja de usar los secretos heredados para nuevas operaciones.

### Archivos de billetera y claves independientes

En la pantalla de bienvenida, **I have a wallet file** sirve para un archivo Zecwallet Lite, un zcashd `wallet.dat` o claves de gasto extendidas independientes de Sapling. Ya no se pueden barrer claves de gasto independientes de Sprout (consulta las [notasSprout](#sprout-notes)).

Argos lee los archivos de billetera sin modificarlos. Si la billetera está cifrada, introduce la contraseña cuando te la pida; se usa en memoria y no se guarda en el disco. Revisa la cantidad de claves transparentes, de Sapling y de Sprout antes de iniciar el escaneo.

No se aceptan claves de visualización para hacer un barrido porque no autorizan gastos.

### Notas de Sprout

Argos 1.x podía buscar notas de Sprout y barrerlas a Sapling. NU7 impide las transacciones de la versión 4, el único formato que permite gastar fondos de Sprout, así que [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) eliminó la búsqueda y el gasto de Sprout. Al importar la billetera todavía se identifican los registros de Sprout y se explica la restricción mientras se recuperan las claves compatibles.

Si tienes fondos de Sprout, conserva el `wallet.dat`, la clave de gasto de Sprout y cualquier punto de control que permita gastar y que haya guardado una versión anterior de Argos. ZIP 2003 no destruye los fondos de Sprout y deja abierta la posibilidad de un método de recuperación futuro, aunque no hay ninguno previsto.

## Fondos recuperados y el pool Ironwood

Desde que se activó la actualización Ironwood (NU6.3) el 28 de julio de 2026, el pool Orchard solo permite gastar fondos. No puede entrar nuevo valor y el valor existente sale a través del turnstile hacia Ironwood.

Si tus fondos recuperados están en Orchard, muévelos a Ironwood usando el **flujo de migración integrado en una billetera actual**. Orchard solo permite salir desde NU6.3.

Zkool 6.37.0 es la versión actual al 12 de noviembre de 2026 y es compatible con Ironwood. Usa la versión 6.35.0 o posterior: las versiones anteriores no conocen la altura de activación de Mainnet de NU7 (bloque 3,543,405), así que crean transacciones según las reglas anteriores a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Su diseño de migración prioriza la privacidad, pero no equivale a cumplir con ZIP 318. Otras billeteras actuales pueden usar una migración por etapas al estilo de ZIP 318. Sigue las instrucciones de migración que muestra la billetera instalada y consulta las notas de la versión; no inventes una cantidad ni un cronograma manual.

Una migración por etapas puede requerir varias transacciones, por lo que la comisión total puede ser mayor que la de una transferencia en una sola operación.

> **Los montos de migración son públicos.** Cuando el valor cruza el turnstile, el monto y la altura del bloque quedan visibles on-chain, aunque el remitente y el destinatario sigan blindados. Si la privacidad es importante, usa la política de migración privada por etapas integrada en la billetera y, cuando corresponda, una capa de privacidad de red como Tor u otra de confianza. La privacidad de red puede ocultar la asociación con tu IP, pero no oculta el monto público que cruza.

## Recuperación avanzada con ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) es un proyecto de recuperación de Zingo Labs **en desarrollo**, centrado actualmente en los archivos de billetera de Zecwallet Lite y en la migración entre formatos de billetera. Su README indica actualmente a quienes necesitan recuperar fondos que usen la opción de exportación **Zingolib**, mientras sigue desarrollándose una compatibilidad más completa con ZeWIF.

Considérala una herramienta avanzada para casos especiales, no la opción predeterminada de recuperación. Para semillas Zecwallet Lite comunes, archivos de billetera, zcashd `wallet.dat` y claves de gasto independientes compatibles, prueba primero Argos. Antes de confiar en lo que recuperes con ZExCavator, verifícalo en una billetera mantenida.

## Recuperación profesional si no tienes la semilla

Si perdiste la semilla o la clave, no puedes iniciar una restauración autogestionada. Algunas personas en esa situación recurren a una empresa profesional de recuperación por contraseñas olvidadas, fallos de hardware o discos ilegibles.

Este proceso no es lo mismo que restaurar una semilla que aún tienes. No entregues una semilla funcional a quien se ofrezca a «recuperarla» por ti. Las estafas que usan este servicio como pretexto son frecuentes.

[Unciphered](https://unciphered.com) es una empresa que realiza este trabajo internamente y ha aparecido en medios como Wired. Ofrece servicios generales de recuperación de criptomonedas, no una herramienta específica para Zcash, y cobra por su trabajo. ZecHub no respalda a ninguna empresa de recuperación. Si recurres a este servicio, verifica por tu cuenta el dominio oficial y considera estafador a cualquiera que te escriba primero por mensaje directo.

Si aún tienes una semilla o una clave de gasto funcional, empieza con una opción de recuperación autogestionada, como Zkool o Argos, en tu propio equipo.

## YWallet ya no se mantiene

YWallet fue durante mucho tiempo la herramienta de recuperación recomendada en esta página y todavía aparece en muchas guías antiguas.

Su desarrollador afirma ahora que YWallet ya no es compatible con Zcash desde la actualización Ironwood y dirige a quienes usan Zcash a **Zkool**, su sucesora mantenida. Conserva el material antiguo de semilla o clave de YWallet, pero no inicies una nueva migración de Zcash en YWallet.

Si ya tienes material de recuperación de Zcash procedente de YWallet, restáuralo en Zkool mediante la ruta compatible de semilla o clave indicada arriba.

## Páginas relacionadas

- [Billeteras](/using-zcash/wallets) - qué billeteras se mantienen y su Ironwood nivel de preparación, incluido Argos
- [Ironwood](/zcash-tech/ironwood) - qué cambió con la actualización y por qué migran los fondos
- [Memos](/using-zcash/memos) - cómo funcionan los memos cifrados
- [Claves de visualización](/zcash-tech/viewing-keys) - acceso de solo lectura sin capacidad para gastar
- [Nodos lightwallet](/zcash-tech/lightwallet-nodes) - endpoints lightwalletd públicos que puede usar Argos
- [Argos guía del usuario](https://argos.sovright.com/guide.html) - guía oficial de Sovright
- [Naomi Brockwell sobre herramientas de recuperación](https://x.com/naomibrockwell/status/2079146521405333526) - guía paso a paso de Argos y una nota sobre la recuperación profesional
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - rastrea una transacción ZEC a través de un swap THORChain o del puente Omni NEAR (gratis, sin claves, de solo lectura)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - los propios pasos de reembolso del puente Omni NEAR para un depósito ZEC que nunca acreditó (gratis, sin claves, de solo lectura)
