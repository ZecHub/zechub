# Zcash Recuperación de fondos de billeteras

> **NU7 se activó en Mainnet el 6 de noviembre de 2026 (UTC), en el bloque 3,543,405.** Prohíbe las transacciones de versión 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), y los fondos de Sprout solo se pueden gastar en transacciones de versión 4, por lo que la vía de migración desde el pool heredado de Sprout ya no funciona.
>
> **Sprout está congelado.** Las herramientas existentes ya no pueden mover fondos de Sprout a Sapling, direcciones transparentes ni ningún otro destino. ZIP 2003 no destruye los fondos de Sprout y deja abierta la posibilidad de un método de recuperación futuro, pero por ahora no hay ninguno previsto. Si tienes claves de Sprout, guárdalas en un lugar seguro.

La vía de recuperación adecuada depende de lo que aún conserves y de dónde estén los fondos. Las frases semilla, las claves de gasto, las claves de visualización y los archivos de billetera no son intercambiables. Una frase semilla puede derivar claves de billetera para muchas billeteras, pero no sustituye todas las claves heredadas ni todos los archivos de billetera. Una clave de visualización puede revelar actividad blindada, pero no autorizar un gasto.

## Seguridad y responsabilidad

Es fundamental que los usuarios comprendan los riesgos de manejar claves privadas y las protejan del acceso no autorizado. La seguridad de los fondos depende de que cada usuario proteja sus claves privadas. La recuperación requiere tener la autoridad de gasto correcta y una vía compatible actualmente para el pool donde se encuentran los fondos. Mantén en privado el material de recuperación y nunca compartas frases semilla, claves de gasto ni archivos de billetera con alguien en quien no confíes.

## Empieza por lo que tienes

> **Antes de empezar:** primero determina **qué estás recuperando y qué material de recuperación conservas**. Para restaurar una frase semilla actual o una clave de gasto compatible que no sea de Sprout, quizá solo necesites realizar una restauración normal. El material antiguo —como una frase semilla de Zecwallet Lite, un `wallet.dat` heredado o una clave de gasto Sapling o Sprout independiente— puede requerir una vía de recuperación específica.
>
> Si crees que los fondos están en **Sprout**, confirma que aún tienes autoridad de gasto antes de dedicar tiempo a recuperarlos. Una dirección de `zc...` o material de visualización por sí solos no bastan para mover los fondos.
>
> **YWallet ya no admite Zcash desde Ironwood.** Usa **Zkool** para restaurar normalmente fondos que no sean de Sprout a partir de frases semilla y claves compatibles. Usa **Argos** 2.0.0 o posterior para recuperar Zecwallet Lite, archivos de billetera heredados y claves de gasto Sapling independientes. Los fondos de Sprout ya no se pueden mover desde NU7 (consulta la nota anterior); Argos aún identifica registros de Sprout en un archivo de billetera, pero ya no los busca ni los gasta.
>
> Usa la tabla siguiente según **lo que realmente tienes**, no según la herramienta de recuperación que recuerdes haber usado.

| Tienes | Empieza aquí |
| --- | --- |
| Una frase semilla o una **clave de gasto que no sea de Sprout** compatible, de una billetera actual o mantenida recientemente, incluido material antiguo de YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Solo una clave de visualización** | Zkool puede importar claves de visualización compatibles para acceder en modo de solo lectura, pero una clave de visualización no autoriza gastos de recuperación. Busca la frase semilla o la clave de gasto correspondiente. |
| Una frase semilla de 24 palabras de **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite o zcashd `wallet.dat`, o una clave de gasto Sapling independiente | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Usa [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 de noviembre de 2026) o una versión posterior: es la versión NU7, y el equipo de Argos pide a los usuarios de la versión 1.6.1 o anterior que actualicen antes de hacer cualquier nuevo barrido. |
| Material de Sprout (un saldo de `zc...` en un `wallet.dat`, o una clave de gasto de Sprout) | Ninguna herramienta puede moverlo desde NU7; consulta la nota al inicio de esta página. Guárdalo en un lugar seguro. La vía heredada del sidecar descrita en la [guía de campo completa](/research/zec-pool-migration/view) ya no funciona en Mainnet. |
| No tienes una frase semilla ni una clave de gasto funcionales, pero sí un dispositivo bloqueado, una contraseña olvidada o un disco averiado | [Recuperación profesional](#professional-recovery-when-you-do-not-have-the-seed). Nunca envíes una frase semilla o una clave de gasto funcional a alguien que se comunique contigo sin que lo hayas solicitado. |

## Fondos blindados heredados: Sprout, Sapling y Orchard

Puede que haya que migrar fondos blindados antiguos de ZEC como parte de la recuperación. La vía depende del pool blindado donde estén ahora los fondos.

### Qué vía corresponde a cada pool

| Tus fondos están en | Vía de migración | Qué hacer |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (ya no es posible) | Desde la activación de NU7 (bloque 3,543,405), los fondos de Sprout ya no se pueden mover en Mainnet; consulta la nota anterior. Guarda en un lugar seguro tu `wallet.dat` o clave de gasto de Sprout. Argos 2.0.0 eliminó la búsqueda y el gasto de Sprout, y la vía heredada del sidecar depende de las transacciones de versión 4 que NU7 prohíbe. |
| **Sapling** | **Sapling → Ironwood** | No hace falta un entorno de recuperación de Sprout. Usa una billetera actual que pueda recuperar o gastar tu cuenta específica de Sapling y crear transacciones de Ironwood. La compatibilidad con Ironwood por sí sola no demuestra que admita la recuperación heredada de Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard solo permite salir. Usa el flujo de migración de Orchard a Ironwood integrado en una billetera actual compatible. Consulta [Fondos recuperados y el pool de Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Proceso de decisión en cinco preguntas

1. **¿Es Sprout?** Una frase semilla por sí sola apunta a una vía de recuperación posterior de la época de Sapling/Orchard, no a Sprout. Una dirección de `zc...` o una billetera restaurada que muestre un saldo de Sprout apuntan a Sprout.
2. **¿Qué material de recuperación tienes?** Busca `wallet.dat`, el ordenador antiguo o el directorio de datos, una copia de seguridad de `z_exportwallet` o una clave de gasto de Sprout exportada. Una dirección de `zc...` por sí sola no basta.
3. **¿Argos o el sidecar heredado?** Para Sprout, ninguna de las dos vías funciona desde NU7: conserva las claves y detente aquí. Para fondos transparentes, de Sapling o Orchard en un `wallet.dat`, una frase semilla o archivo de Zecwallet Lite, o una clave de gasto Sapling independiente, usa [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 o posterior.
4. **¿Ya tienes un directorio de datos de zcashd sincronizado y sin podar?** Esto solo importa para la vía heredada del sidecar. Copia los datos existentes del nodo únicamente después de cerrarlo correctamente; en caso contrario, la guía de campo explica las opciones de usar una instantánea o empezar desde cero.
5. **¿A dónde irán los fondos?** **Ironwood.** Sprout pasa primero por Sapling, ya que no existe una transacción directa única de Sprout a Ironwood. No te detengas en Sapling.

### Guía de campo completa para migrar el pool de ZEC

Para consultar la referencia completa de migración, que incluye vías de recuperación detalladas, comandos, comisiones, requisitos de hardware, consideraciones de privacidad, solución de problemas y notas sobre las fuentes, lee la guía completa.

**Versión 1.1 · Actualizada el 18 de septiembre de 2026**

[Lee la guía de campo completa para migrar el pool de ZEC en ZecHub](/research/zec-pool-migration/view)

## Recuperación de fondos con Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) es el sucesor de YWallet del mismo desarrollador y recibe mantenimiento como Zcash. Admite vías de recuperación transparentes y blindadas modernas, incluidas las claves Sapling heredadas, pero **no Sprout**.

Aquí se describen dos situaciones:

1. **Restaurar una cuenta** a partir de una frase semilla, una clave privada o una clave de visualización
2. **Barrer fondos** de una billetera que solo admitía direcciones transparentes

### 1) Restaurar una cuenta

1. Instala Zkool desde la [página de versiones](https://github.com/hhanh00/zkool2/releases) y ábrela
2. En **Account Manager** (la página principal), pulsa el botón **+** para ir a la pantalla **New Account**
3. Escribe un **Account Name** para identificar esta cuenta
4. Activa **Restore Account?**. Aparecerán los campos de clave y altura de nacimiento
5. Pega tu clave en **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool acepta frases semilla, claves secretas de Sapling, claves extendidas transparentes y claves de visualización compatibles. Una clave de visualización es de solo lectura y no autoriza gastos.
6. Para una cuenta antigua, introduce una **Birth Height**. Zkool no busca bloques anteriores a esa altura, así que, si no estás seguro, elige una altura anterior a la primera actividad de la billetera. Si indicas una altura de nacimiento demasiado reciente, puede parecer que faltan transacciones reales.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Guarda la cuenta y sincronízala

### Restaurar una frase semilla de otra billetera

Si la frase semilla proviene de una billetera que sigue ZIP 316 —incluidas ZODL (antes Zashi), Zingo o zcashd—, activa **Advanced Options** y habilita **Use Internal Change** antes de guardar.

ZIP 316 usa una dirección interna/de cambio independiente. Si restauras una de estas cuentas sin activar **Use Internal Change**, puede parecer que faltan salidas de cambio, aunque los fondos sigan ahí.

Hay otros dos campos en **Advanced Options**:

- **Extra Passphrase (optional)**, solo si la billetera original utilizaba una
- **Account Index**, si la billetera original tenía varias cuentas con una misma frase semilla. Puede que los fondos estén en otro índice

> **Estos dos campos solo aparecen cuando hay una frase semilla válida en el campo Key.** Si el campo está vacío o contiene una clave privada o de visualización, Zkool solo muestra **Use Internal Change** y **H/W Ledger**. Primero pega la frase semilla y luego abre Advanced Options.

### 2) Barrer fondos de una billetera solo transparente

Si la billetera o cuenta antigua solo tenía **fondos transparentes de ZEC**, primero restaura la cuenta, busca todas las direcciones transparentes utilizadas y luego mueve los fondos a un destino blindado actual que controles. No des por hecho que una marca de billetera antigua siempre admitió solo direcciones transparentes; algunos productos incorporaron compatibilidad con direcciones blindadas en versiones posteriores.

1. Restaura la cuenta con los pasos anteriores
2. Abre la cuenta y ve a la página **Receive Funds**
3. Pulsa la lupa de la barra superior (**Find other transparent addresses**). Las billeteras que rotan direcciones, como Ledger y Exodus, generan muchas direcciones transparentes a partir de una misma frase semilla; esta función encuentra las que tienen fondos
4. **Restablece y sincroniza la cuenta después.** Las direcciones recién encontradas solo muestran sus saldos en el siguiente escaneo; si omites este paso, parecerá que el barrido no encontró nada
5. Ve a la página **Send**. Junto al saldo verás tres botones con iconos. No tienen etiquetas, así que pasa el cursor por encima o mantenlos pulsados para ver sus nombres:
   - **Shield One** (escudo delineado) mueve una dirección transparente cada vez
   - **Shield All** (escudo sólido) mueve de una vez todo lo que hay en cada dirección transparente
   - **Unshield All** (candado abierto) hace lo contrario: mueve los fondos a una dirección transparente

> **Shield One es la opción más privada.** Agrupar varias direcciones en una sola transacción las vincula públicamente como pertenecientes a la misma persona. Zkool también lo advierte antes de ejecutar Shield All.

6. Revisa la transacción y envíala

Unshield All resulta útil para retirar fondos a un exchange que solo acepta direcciones transparentes. Los botones para blindar solo aparecen si la cuenta tiene una dirección blindada, y Unshield All solo aparece si tiene una dirección transparente.

## Zecwallet Lite y recuperación de billeteras heredadas con Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) ya no se mantiene y su repositorio está archivado. La derivación de frases semilla que utiliza difiere de la estructura de las billeteras actuales, por lo que importar la misma frase en una billetera moderna puede dejar fuera fondos que estén en las direcciones derivadas adicionales de Zecwallet Lite. [Argos](https://argos.sovright.com), de Sovright, es un entorno de recuperación de escritorio diseñado para este y otros casos de recuperación heredada.

Argos lee frases semilla de Zecwallet Lite y archivos de billetera, zcashd `wallet.dat` y claves de gasto extendidas Sapling independientes; con ellos recupera fondos transparentes, de Sapling y de Orchard. Desde la versión 2.0.0, ya no busca ni gasta fondos de Sprout: si un archivo de billetera contiene registros de Sprout, Argos los identifica, explica la restricción de NU7 y recupera las demás claves. Argos es una herramienta de recuperación, no una billetera de uso diario: examina el material de origen localmente, realiza el escaneo y luego barre los fondos a una billetera mantenida que controles.

Least Authority [auditó](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) la herramienta. La recuperación es gratuita. Durante el barrido puede aparecer una opción para donar a Sovright.

> **Nunca escribas una frase semilla en un sitio web.** El sitio de Argos solo ofrece la descarga y la [guía de usuario](https://argos.sovright.com/guide.html). Las claves permanecen en la aplicación de escritorio firmada. La validación local comprueba la suma de verificación BIP-39. El campo de la frase semilla se borra al comenzar el escaneo. Quien te escriba para pedirte esa frase «para ayudarte a recuperar tus fondos» está intentando estafarte.

### Antes de abrir Argos

1. Descarga la aplicación de escritorio desde el [sitio oficial de Argos](https://argos.sovright.com) o desde la [página de versiones de GitHub](https://github.com/sovright/argos/releases). Verifica las sumas de verificación o las firmas cuando estén disponibles.
2. Usa **Argos 2.0.0 o posterior**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 de noviembre de 2026) actualiza el calendario de consenso de NU7, incluida la selección de la rama de transacción, el vencimiento y los límites de acciones blindadas, y divide los barridos grandes en lotes. Los usuarios de la versión 1.6.1 o anterior deben actualizar antes de hacer cualquier nuevo barrido. Si una recuperación se interrumpió en una versión anterior, conserva la billetera original y los datos de recuperación antiguos: actualizar no hace válidas las transacciones firmadas antiguas. Comprueba el estado de la transacción guardada, ejecuta un nuevo escaneo y revisa la propuesta antes de volver a barrer los fondos.
3. Trabaja en un equipo de confianza. Es preferible que el disco esté cifrado por completo. No compartas la pantalla mientras se muestre una frase semilla, una frase de contraseña o una clave de gasto.
4. Ten preparada una dirección unificada de destino de una billetera mantenida que controles, como [ZODL](https://zodl.com/). Confirma la dirección en esa billetera antes de pegarla en Argos.

### Recuperar una frase semilla

1. Abre Argos y selecciona **I have my 24-word seed phrase**. Para recuperar una frase semilla no hace falta un archivo de billetera.
2. Pega la frase y haz clic en **Validate seed**. Si indica que la frase es válida, continúa.
3. Introduce la **altura del bloque de cumpleaños** o la estimación más cercana de cuándo se creó la billetera. Elegir una altura anterior es más lento, pero más seguro que calcular una demasiado reciente.
4. En los controles del servidor, usa la configuración del servidor actual o introduce URL de lightwalletd. Se prueban las URL separadas por comas en el orden indicado. Ejemplos públicos:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Pega la dirección unificada de destino.
6. Haz clic en **start scan**. El proceso puede durar minutos o días, según la altura de cumpleaños. Puedes cerrar y volver a abrir el mismo entorno de trabajo; el escaneo se reanudará.
7. Cuando termine el escaneo, revisa los saldos, la comisión estimada y el destino; luego haz clic en **sweep**.

Enviar un barrido a la red es irreversible. Conserva el archivo de billetera original hasta que se hayan barrido todos los pools pertinentes y la billetera de destino muestre los fondos esperados. Al completar la recuperación, deja de usar los secretos heredados en lugar de seguir utilizándolos para nuevas operaciones.

### Archivos de billetera y claves independientes

En la pantalla de bienvenida, **I have a wallet file** sirve para un archivo de Zecwallet Lite, un zcashd `wallet.dat` o claves de gasto extendidas Sapling independientes. Ya no es posible barrer claves de gasto Sprout independientes (consulta las [notasSprout](#sprout-notes)).

Argos lee archivos de billetera sin modificarlos. Si la billetera está cifrada, introduce la frase de contraseña cuando se solicite; se utiliza en la memoria y no se escribe en el disco. Revisa el número de claves transparentes, de Sapling y de Sprout antes de iniciar el escaneo.

No se aceptan claves de visualización para hacer un barrido, ya que no pueden autorizar gastos.

### Notas de Sprout

Argos 1.x podía buscar notas de Sprout y barrerlas a Sapling. NU7 prohíbe las transacciones de versión 4, el único formato que puede gastar fondos de Sprout, por lo que [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) eliminó la búsqueda y el gasto de Sprout. Al importar una billetera, todavía se identifican los registros de Sprout y se explica la restricción mientras se recuperan las claves compatibles.

Si tienes fondos de Sprout, conserva el `wallet.dat`, la clave de gasto de Sprout y cualquier punto de control con capacidad de gasto que haya escrito una versión antigua de Argos. ZIP 2003 no destruye los fondos de Sprout y deja abierta la posibilidad de un método de recuperación futuro, aunque no hay ninguno previsto.

## Fondos recuperados y el pool Ironwood

Desde que se activó la actualización Ironwood (NU6.3) el 28 de julio de 2026, el pool Orchard solo permite gastar fondos. No puede recibir valor nuevo y el valor existente sale a través del turnstile hacia Ironwood.

Si tus fondos recuperados están en Orchard, muévelos a Ironwood mediante el **proceso de migración integrado en la billetera actual**. Después de NU6.3, Orchard solo permite retirar fondos.

Zkool 6.37.0 es la versión actual al 12 de noviembre de 2026 y es compatible con Ironwood. Usa la versión 6.35.0 o posterior: las versiones anteriores desconocen la altura de activación de NU7 en Mainnet (bloque 3,543,405), así que crean transacciones conforme a las reglas anteriores a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Su diseño de migración prioriza la privacidad, pero no equivale a afirmar que cumple con ZIP 318. Otras billeteras actuales pueden usar una migración por etapas al estilo de ZIP 318. Sigue las instrucciones de migración y las notas de la versión de la billetera instalada; no improvises un monto ni un calendario manuales.

Una migración por etapas puede requerir varias transacciones, por lo que la comisión total puede ser más alta que la de una transferencia de una sola vez.

> **Los montos de la migración son públicos.** Cuando el valor cruza el turnstile, el monto y la altura del bloque quedan visibles on-chain, aunque el remitente y el destinatario sigan blindados. Si la privacidad es importante, usa la política de migración privada y por etapas integrada en la billetera, junto con privacidad a nivel de red, como Tor u otra capa de privacidad de confianza, cuando corresponda. La privacidad de red puede ocultar la relación con tu dirección IP, pero no oculta el monto público que cruza el turnstile.

## Recuperación avanzada con ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) es un proyecto de recuperación **en desarrollo** Zingo Labs que actualmente se centra en archivos de billetera Zecwallet Lite y en la migración entre formatos de billetera. Por ahora, su README recomienda a quienes necesitan recuperar fondos que usen la opción de exportación **Zingolib**, mientras sigue desarrollándose la compatibilidad completa con ZeWIF.

Considéralo una herramienta avanzada para casos excepcionales, no la opción predeterminada para recuperar fondos. Para semillas Zecwallet Lite comunes, archivos de billetera, zcashd `wallet.dat` y claves de gasto independientes compatibles, prueba primero Argos. Antes de confiar en cualquier dato recuperado con ZExCavator, verifícalo en una billetera mantenida.

## Recuperación profesional si no tienes la semilla

Si has perdido la semilla o la clave, no puedes iniciar una restauración autogestionada. Algunas personas en esa situación recurren a una empresa profesional de recuperación por contraseñas olvidadas, fallos de hardware o discos ilegibles.

Ese proceso no equivale a restaurar una semilla que aún tienes. No le entregues una semilla válida a nadie que se ofrezca a «recuperarla» por ti. Las estafas relacionadas con este servicio son comunes.

[Unciphered](https://unciphered.com) es una empresa que realiza este trabajo internamente y ha aparecido en publicaciones como Wired. Es un servicio general de recuperación de criptomonedas, no una herramienta específica para Zcash, y cobra por su trabajo. ZecHub no recomienda ninguna empresa de recuperación. Si recurres a una, comprueba por tu cuenta que el dominio sea el oficial y considera estafador a cualquiera que te escriba primero por mensaje directo.

Si aún tienes una semilla válida o una clave de gasto, empieza en tu propio equipo con una opción de recuperación autogestionada, como Zkool o Argos.

## YWallet ya no recibe mantenimiento

YWallet fue durante mucho tiempo la herramienta de recuperación recomendada en esta página, y muchas guías antiguas todavía la mencionan.

Su desarrollador afirma ahora que YWallet ya no es compatible con Zcash desde la actualización Ironwood y recomienda a quienes usan Zcash que recurran a **Zkool**, su sucesor mantenido. Conserva las semillas y claves antiguas de YWallet, pero no inicies una nueva migración de Zcash en YWallet.

Si ya tienes datos de recuperación de Zcash procedentes de YWallet, restáuralos en Zkool mediante el método compatible con semillas y claves indicado arriba.

## Páginas relacionadas

- [Billeteras](/using-zcash/wallets) - cuáles billeteras se mantienen y su nivel de Ironwood preparación, incluida Argos
- [Ironwood](/zcash-tech/ironwood) - qué cambió con la actualización y por qué se migran los fondos
- [Memos](/using-zcash/memos) - cómo funcionan los memos cifrados
- [Claves de visualización](/zcash-tech/viewing-keys) - acceso de solo lectura sin capacidad para gastar
- [Nodos lightwallet](/zcash-tech/lightwallet-nodes) - endpoints públicos que lightwalletd pueden usarArgos
- [Argos guía de usuario](https://argos.sovright.com/guide.html) - tutorial oficial de Sovright
- [Naomi Brockwell sobre herramientas de recuperación](https://x.com/naomibrockwell/status/2079146521405333526) - tutorial de Argos y una nota sobre la recuperación profesional
