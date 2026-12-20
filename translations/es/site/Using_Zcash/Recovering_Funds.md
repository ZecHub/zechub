# Zcash Recuperación de fondos de billeteras

> **NU7 se activó en Mainnet el 6 de noviembre de 2026 (UTC), en el bloque 3,543,405.** Prohíbe las transacciones de versión 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), y los fondos de Sprout solo se pueden gastar en transacciones de versión 4, por lo que la ruta de migración para salir del pool Sprout heredado ya no funciona.
>
> **Sprout está ahora congelado.** Las herramientas existentes ya no pueden mover fondos de Sprout a Sapling, direcciones transparentes ni ningún otro destino. ZIP 2003 no destruye los fondos de Sprout y deja abierta la posibilidad de un método de recuperación futuro, pero actualmente no hay ninguno previsto. Si tienes claves de Sprout, guárdalas en un lugar seguro.

La ruta de recuperación adecuada depende de qué conserves y dónde estén los fondos. Las frases semilla, las claves de gasto, las claves de visualización y los archivos de billetera no son intercambiables. Una frase semilla puede derivar claves de billetera para muchas billeteras, pero no sustituye todas las claves heredadas ni todos los archivos de billetera. Una clave de visualización puede revelar actividad blindada, pero no autorizar un gasto.

## Seguridad y responsabilidad

Es fundamental que los usuarios comprendan los riesgos de manejar claves privadas y las protejan del acceso no autorizado. La seguridad de los fondos depende de que cada usuario resguarde sus claves privadas. Para recuperarlos, se necesita la autoridad de gasto correcta y una ruta compatible actualmente con el pool que los contiene. Mantén en privado el material de recuperación y nunca compartas frases semilla, claves de gasto ni archivos de billetera con alguien en quien no confíes.

## Empieza por lo que tienes

> **Antes de empezar:** determina primero **qué estás recuperando y qué material de recuperación conservas**. Puede que una frase semilla de una billetera actual o una clave de gasto compatible que no sea de Sprout solo necesite una restauración normal. El material antiguo —como una frase semilla de Zecwallet Lite, una `wallet.dat` heredada o una clave de gasto Sapling o Sprout independiente— puede requerir una ruta de recuperación específica.
>
> Si crees que los fondos están en **Sprout**, confirma que aún tienes autoridad de gasto antes de dedicar tiempo a recuperarlos. Una dirección de `zc...` o el material de visualización por sí solos no bastan para moverlos.
>
> **YWallet ya no admite Zcash desde Ironwood.** Usa **Zkool** para las restauraciones normales que no sean de Sprout a partir de frases semilla y claves compatibles. Usa **Argos 2.0.0 o posterior** para recuperar Zecwallet Lite, archivos de billetera heredados y claves de gasto Sapling independientes. Los fondos de Sprout no se pueden mover desde NU7 (consulta la nota anterior); Argos todavía identifica registros de Sprout en un archivo de billetera, pero ya no los busca ni los gasta.
>
> Usa la tabla siguiente según **lo que realmente tienes**, no según la herramienta de recuperación que recuerdes haber usado.

| Tienes | Empieza aquí |
| --- | --- |
| Una frase semilla o una **clave de gasto compatible que no sea de Sprout** de una billetera actual o con mantenimiento reciente, incluido material antiguo de YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Solo una clave de visualización** | Zkool puede importar claves de visualización compatibles para acceder en modo de solo lectura, pero una clave de visualización no puede autorizar gastos de recuperación. Busca la frase semilla o la clave de gasto correspondiente. |
| Una frase semilla de 24 palabras de **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Una Zecwallet Lite o zcashd `wallet.dat`, o una clave de gasto Sapling independiente | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Usa [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 de noviembre de 2026) o posterior: es la versión NU7, y el equipo de Argos pide a quienes usan la versión 1.6.1 o anterior que actualicen antes de hacer un nuevo barrido. |
| Material de Sprout (un saldo de `zc...` en una `wallet.dat` o una clave de gasto de Sprout) | Ninguna herramienta puede moverlo desde NU7; consulta la nota al principio de esta página. Guárdalo en un lugar seguro. La ruta heredada del sidecar descrita en la [guía completa](/research/zec-pool-migration/view) ya no funciona en Mainnet. |
| No tienes una frase semilla ni una clave de gasto funcionales, pero sí un dispositivo bloqueado, una contraseña olvidada o un disco averiado | [Recuperación profesional](#professional-recovery-when-you-do-not-have-the-seed). Nunca envíes una frase semilla o una clave de gasto funcional a alguien que se ponga en contacto contigo sin que lo hayas solicitado. |

## Fondos blindados heredados: Sprout, Sapling y Orchard

Puede que sea necesario migrar los fondos blindados antiguos de ZEC durante la recuperación. La ruta depende del pool blindado que contenga los fondos actualmente.

### Qué ruta corresponde a cada pool

| Tus fondos están en | Ruta de migración | Qué hacer |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (ya no es posible) | Desde la activación de NU7 (bloque 3,543,405), los fondos de Sprout no se pueden mover en Mainnet; consulta la nota anterior. Guarda en un lugar seguro tu `wallet.dat` o tu clave de gasto de Sprout. Argos 2.0.0 eliminó la búsqueda y el gasto de Sprout, y la ruta heredada del sidecar depende de las transacciones de versión 4 que NU7 prohíbe. |
| **Sapling** | **Sapling → Ironwood** | No se necesita un entorno de recuperación de Sprout. Usa una billetera actual que pueda recuperar o gastar la cuenta específica de Sapling y construir transacciones de Ironwood. La compatibilidad con Ironwood por sí sola no demuestra que se puedan recuperar fondos heredados de Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard solo permite salir. Usa el flujo de migración integrado de Orchard a Ironwood de una billetera actual compatible. Consulta [Fondos recuperados y el pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Guía de decisión en cinco preguntas

1. **¿Son de Sprout?** Una frase semilla por sí sola apunta a una ruta de recuperación de la era de Sapling/Orchard, no de Sprout. Una dirección de `zc...` o una billetera restaurada que muestra un saldo de Sprout apunta a Sprout.
2. **¿Qué material de recuperación tienes?** Busca `wallet.dat`, el ordenador o directorio de datos antiguo, una copia de seguridad de `z_exportwallet` o una clave de gasto de Sprout exportada. Una dirección de `zc...` por sí sola no basta.
3. **¿Argos o el sidecar heredado?** Para Sprout, ninguna de las dos opciones funciona desde NU7: conserva las claves y detente aquí. Para fondos transparentes, Sapling o Orchard en una `wallet.dat`, una frase semilla o un archivo de Zecwallet Lite, o una clave de gasto Sapling independiente, usa [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 o posterior.
4. **¿Ya tienes un directorio de datos de zcashd sincronizado y sin podar?** Esto solo importa para la ruta heredada del sidecar. Copia los datos del nodo existentes únicamente después de cerrarlo correctamente; de lo contrario, la guía completa explica las opciones de instantánea o de empezar desde cero.
5. **¿A dónde van los fondos?** **Ironwood.** Sprout pasa primero por Sapling, ya que no hay una transacción única y directa de Sprout a Ironwood. No te detengas en Sapling.

### Guía completa de migración del pool ZEC

Para consultar la referencia completa de migración, incluidas las rutas detalladas de recuperación, los comandos, las comisiones, los requisitos de hardware, las consideraciones de privacidad, la resolución de problemas y las notas sobre las fuentes, lee la guía completa.

**Versión 1.1 · Actualizada el 18 de septiembre de 2026**

[Lee la guía completa de migración del pool ZEC en ZecHub](/research/zec-pool-migration/view)

## Recuperación de fondos con Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) es el sucesor de YWallet mantenido por el mismo desarrollador: Zcash. Admite métodos de recuperación transparentes y blindados modernos, incluidas las claves Sapling heredadas, pero **no Sprout**.

Aquí se describen dos situaciones:

1. **Restaurar una cuenta** a partir de una frase semilla, una clave privada o una clave de visualización
2. **Barrer los fondos** de una billetera que solo admitía direcciones transparentes

### 1) Restaurar una cuenta

1. Instala Zkool desde la [página de versiones](https://github.com/hhanh00/zkool2/releases) y ábrela
2. En **Account Manager** (la página principal), pulsa el botón **+** para ir a la pantalla **New Account**
3. Introduce un **Account Name** para identificar esta cuenta
4. Activa **Restore Account?**. Aparecerán los campos de clave y altura de nacimiento
5. Pega tu clave en **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool acepta frases semilla, claves secretas de Sapling, claves extendidas transparentes y claves de visualización compatibles. Una clave de visualización es de solo lectura y no puede autorizar un gasto.
6. Introduce la **Birth Height** de una cuenta antigua. Zkool no busca en bloques anteriores a esa altura, así que, si no estás seguro, elige una altura anterior a la primera actividad de la billetera. Si estableces una altura de nacimiento demasiado reciente, podrías pensar que faltan transacciones reales.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Guarda la cuenta y sincronízala

### Restaurar una frase semilla de otra billetera

Si la frase semilla proviene de una billetera que sigue ZIP 316 —incluidas ZODL (antes Zashi), Zingo o zcashd—, activa **Advanced Options** y habilita **Use Internal Change** antes de guardar.

ZIP 316 usa una dirección interna/de cambio independiente. Si restauras una de estas cuentas sin **Use Internal Change**, puede parecer que faltan fondos de cambio aunque sigan existiendo.

En **Advanced Options** hay otros dos campos:

- **Extra Passphrase (optional)**, solo si la billetera original usaba una
- **Account Index**, si la billetera original tenía varias cuentas con una misma frase semilla. Puede que los fondos estén bajo otro índice

> **Estos dos campos solo aparecen cuando hay una frase semilla válida en el campo Key.** Si el campo está vacío o contiene una clave privada o de visualización, Zkool solo muestra **Use Internal Change** y **H/W Ledger**. Pega primero la frase semilla y luego abre Advanced Options.

### 2) Barrer fondos de una billetera solo transparente

Si la billetera o cuenta antigua solo tenía **ZEC transparente**, restaura primero la cuenta, busca todas las direcciones transparentes que se hayan usado y luego mueve los fondos a un destino blindado actual que controles. No supongas que una marca de billetera antigua siempre ofrecía solo direcciones transparentes; algunos productos añadieron compatibilidad con direcciones blindadas en versiones posteriores.

1. Restaura la cuenta siguiendo los pasos anteriores
2. Abre la cuenta y ve a la página **Receive Funds**
3. Pulsa la lupa en la barra superior (**Find other transparent addresses**). Las billeteras que rotan direcciones, como Ledger y Exodus, generan muchas direcciones transparentes a partir de una misma frase semilla; esta función encuentra las que tienen fondos
4. **Restablece la cuenta y vuelve a sincronizarla después.** Las direcciones recién encontradas solo mostrarán sus saldos en el siguiente análisis. Si omites este paso, parecerá que el barrido no encontró nada
5. Ve a la página **Send**. Junto al saldo verás tres botones con iconos. No tienen etiquetas de texto, así que pasa el cursor sobre ellos o mantenlos pulsados para ver sus nombres:
   - **Shield One** (escudo delineado) mueve una dirección transparente a la vez
   - **Shield All** (escudo sólido) mueve de una vez todo lo que hay en todas las direcciones transparentes
   - **Unshield All** (candado abierto) hace lo contrario: mueve los fondos a una dirección transparente

> **Shield One ofrece más privacidad.** Si proteges varias direcciones en una sola transacción, las vinculas públicamente como pertenecientes a la misma persona. Zkool lo advierte antes de ejecutar Shield All.

6. Revisa la transacción y envíala

Unshield All es útil cuando retiras fondos a un exchange que solo acepta direcciones transparentes. Los botones para blindar fondos solo aparecen si la cuenta tiene una dirección blindada, y Unshield All solo aparece si tiene una dirección transparente.

## Zecwallet Lite y recuperación de billeteras heredadas con Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) ya no recibe mantenimiento y su repositorio está archivado. La derivación de sus frases semilla difiere de la estructura que usan las billeteras actuales, por lo que importar la misma frase en una billetera moderna puede dejar fuera fondos almacenados en direcciones derivadas adicionales de Zecwallet Lite. [Argos](https://argos.sovright.com), de Sovright, es un entorno de recuperación de escritorio diseñado para este y otros casos de recuperación heredada.

Argos lee frases semilla y archivos de billetera de Zecwallet Lite, zcashd `wallet.dat` y claves de gasto extendidas Sapling independientes; con ellos recupera fondos transparentes, de Sapling y de Orchard. Desde la versión 2.0.0 ya no busca ni gasta fondos de Sprout: si un archivo de billetera contiene registros de Sprout, Argos los identifica, explica la restricción de NU7 y recupera las demás claves. Argos es una herramienta de recuperación, no una billetera para el uso diario: examina el material de origen localmente, busca los fondos y luego los barre a una billetera con mantenimiento activo que controles.

Least Authority [auditó](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) la herramienta. La recuperación es gratuita. Durante el barrido puede aparecer la opción de donar a Sovright.

> **Nunca introduzcas una frase semilla en un sitio web.** El sitio de Argos solo sirve para descargar la aplicación y consultar la [guía del usuario](https://argos.sovright.com/guide.html). Las claves permanecen en la aplicación de escritorio firmada. La validación se realiza localmente mediante la suma de verificación de BIP-39. El campo de la frase semilla se vacía cuando comienza el análisis. Si alguien te escribe para pedirte la frase semilla «para ayudarte a recuperar tus fondos», te está estafando.

### Antes de abrir Argos

1. Descarga la aplicación de escritorio desde el [sitio oficial de Argos](https://argos.sovright.com) o desde la [página de versiones de GitHub](https://github.com/sovright/argos/releases). Verifica las sumas de verificación o las firmas cuando se publiquen.
2. Usa **Argos 2.0.0 o posterior**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 de noviembre de 2026) actualiza el calendario de consenso para NU7, incluida la selección de la rama de transacción, el vencimiento y los límites de acciones blindadas, y divide los barridos grandes en lotes. Quienes usan la versión 1.6.1 o anterior deberían actualizar antes de hacer un nuevo barrido. Si una recuperación se interrumpió con una versión anterior, conserva la billetera original y los datos de recuperación antiguos: actualizar no hace válidas las transacciones antiguas firmadas. Comprueba el estado de las transacciones guardadas y luego ejecuta un análisis nuevo y revisa la propuesta antes de volver a hacer el barrido.
3. Trabaja en un equipo de confianza. Es preferible que tenga el disco cifrado por completo. No compartas la pantalla si se ve una frase semilla, una frase de contraseña o una clave de gasto.
4. Ten lista una dirección unificada de destino de una billetera con mantenimiento activo que controles, como [ZODL](https://zodl.com/). Confirma la dirección en esa billetera antes de pegarla en Argos.

### Recuperación de una frase semilla

1. Abre Argos y elige **I have my 24-word seed phrase**. Para recuperar una frase semilla no hace falta un archivo de billetera.
2. Pega la frase y haz clic en **Validate seed**. Si indica que la frase es válida, continúa.
3. Introduce la **altura del bloque de nacimiento** o la estimación más cercana a la fecha de creación de la billetera. Una altura anterior tarda más, pero es más segura que calcular una demasiado reciente.
4. En los controles del servidor, usa el ajuste preestablecido del servidor actual o introduce URL de lightwalletd. Se probarán en orden y separadas por comas. Algunos ejemplos públicos:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Pega la dirección unificada de destino.
6. Haz clic en **start scan**. El proceso puede tardar desde unos minutos hasta varios días, según la altura de nacimiento. Puedes cerrar la aplicación y volver a abrir el mismo entorno de trabajo; el análisis se reanudará.
7. Cuando termine el análisis, revisa los saldos, la comisión estimada y el destino; luego haz clic en **sweep**.

Transmitir un barrido es irreversible. Conserva el archivo de billetera original hasta haber barrido todos los pools pertinentes y hasta que la billetera de destino muestre los fondos esperados. Cuando termines la recuperación, deja de usar los secretos heredados en lugar de seguir utilizándolos para nuevas operaciones.

### Archivos de billetera y claves independientes

En la pantalla de bienvenida, **I have a wallet file** sirve para un archivo de Zecwallet Lite, un `wallet.dat` de zcashd o claves de gasto extendidas Sapling independientes. Las claves de gasto Sprout independientes ya no se pueden barrer (consulta las [notasSprout](#sprout-notes)).

Argos lee archivos de billetera sin modificarlos. Si la billetera está cifrada, introduce la frase de contraseña cuando se te solicite; se usa en la memoria y no se escribe en el disco. Antes de iniciar el análisis, revisa los recuentos de claves transparentes, de Sapling y de Sprout.

No se aceptan claves de visualización para hacer un barrido porque no pueden autorizar gastos.

### Notas de Sprout

Argos 1.x podía buscar notas de Sprout y barrerlas a Sapling. NU7 prohíbe las transacciones de versión 4, el único formato que puede gastar fondos de Sprout, por lo que [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) eliminó la búsqueda y el gasto de Sprout. La importación de billeteras aún identifica registros de Sprout y explica la restricción mientras recupera las claves compatibles.

Si tienes fondos de Sprout, conserva la `wallet.dat`, la clave de gasto de Sprout y cualquier punto de control con capacidad de gasto que haya escrito una versión anterior de Argos. ZIP 2003 no destruye los fondos de Sprout y deja abierta la posibilidad de un método de recuperación futuro, aunque no hay ninguno previsto.

## Fondos recuperados y el pool Ironwood

Desde que la actualización Ironwood (NU6.3) se activó el 28 de julio de 2026, el pool Orchard solo permite gastar. No puede entrar nuevo valor y el valor existente sale a través del turnstile hacia Ironwood.

Si tus fondos recuperados están en Orchard, muévelos a Ironwood mediante el **proceso de migración integrado en una billetera actual**. Orchard solo permite retirar fondos desde NU6.3.

Zkool 6.37.0 es la versión actual al 12 de noviembre de 2026 y es compatible con Ironwood. Usa la versión 6.35.0 o posterior: las versiones anteriores no conocen la altura de activación de NU7 en Mainnet (bloque 3 543 405), así que crean transacciones según las reglas anteriores a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Su diseño de migración prioriza la privacidad, pero no equivale a cumplir con ZIP 318. Otras billeteras actuales pueden usar una migración por etapas al estilo de ZIP 318. Sigue las instrucciones de migración que aparecen en la pantalla de la billetera instalada y consulta sus notas de la versión; no inventes un importe ni un calendario manuales.

Una migración por etapas puede requerir varias transacciones, por lo que la comisión total puede ser mayor que la de una transferencia en una sola operación.

> **Los importes de la migración son públicos.** Cuando el valor cruza el turnstile, el importe y la altura del bloque quedan visibles en la red, aunque el remitente y el destinatario sigan blindados. Si la privacidad es importante, usa la política de migración privada y por etapas integrada en la billetera, y añade privacidad a nivel de red, como Tor u otra capa de privacidad de confianza, cuando corresponda. La privacidad de red puede ocultar el vínculo con tu IP, pero no oculta el importe público que cruza.

## Recuperación avanzada con ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) es un proyecto de recuperación **en desarrollo** de Zingo Labs, centrado actualmente en archivos de billetera Zecwallet Lite y en la migración de formatos de billetera. Su README dirige actualmente a quienes buscan recuperar fondos a la opción de exportación **Zingolib**, mientras continúa el desarrollo de una compatibilidad más completa con ZeWIF.

Considérala una herramienta avanzada para casos poco comunes, no la opción predeterminada para recuperar fondos. Para semillas Zecwallet Lite comunes, archivos de billetera, zcashd `wallet.dat` y claves de gasto independientes compatibles, prueba primero Argos. Antes de confiar en lo que recuperes con ZExCavator, verifícalo en una billetera mantenida.

## Recuperación profesional si no tienes la frase semilla

Si perdiste la frase semilla o la clave, no puedes iniciar una restauración autogestionada. Algunas personas en esa situación recurren a una empresa de recuperación profesional si olvidaron una contraseña, sufrieron una falla de hardware o tienen discos ilegibles.

Esto no equivale a restaurar una frase semilla que todavía tienes. No entregues una frase semilla funcional a nadie que se ofrezca a «recuperarla» por ti. Las estafas que usan este servicio como pretexto son comunes.

[Unciphered](https://unciphered.com) es una empresa que realiza este trabajo internamente y ha aparecido en medios como Wired. Ofrece servicios generales de recuperación de criptomonedas; no es una herramienta específica de Zcash y cobra por su trabajo. ZecHub no respalda a ninguna empresa de recuperación. Si eliges esta opción, comprueba por tu cuenta cuál es el dominio oficial y desconfía de cualquiera que te contacte primero por mensaje directo: probablemente sea un estafador.

Si todavía tienes una frase semilla o una clave de gasto funcional, empieza por una opción de recuperación autogestionada, como Zkool o Argos, en tu propio equipo.

## YWallet ya no recibe mantenimiento

YWallet fue la herramienta de recuperación recomendada en esta página durante mucho tiempo, y muchas guías antiguas todavía la mencionan.

Su desarrollador ahora indica que YWallet ya no es compatible con Zcash desde la actualización Ironwood y recomienda a los usuarios de Zcash usar **Zkool**, su sucesora con mantenimiento. Conserva el material antiguo de YWallet, como la frase semilla o las claves, pero no inicies una nueva migración de Zcash en YWallet.

Si ya tienes material de recuperación de Zcash procedente de YWallet, restáuralo en Zkool mediante el proceso compatible con semillas y claves descrito arriba.

## Páginas relacionadas

- [Billeteras](/using-zcash/wallets) - qué billeteras se mantienen y su nivel de Ironwood preparación, incluido Argos
- [Ironwood](/zcash-tech/ironwood) - qué cambió con la actualización y por qué migran los fondos
- [Memos](/using-zcash/memos) - cómo funcionan los memos cifrados
- [Claves de visualización](/zcash-tech/viewing-keys) - acceso de solo lectura sin capacidad para gastar
- [Nodos lightwallet](/zcash-tech/lightwallet-nodes) - endpoints públicos que lightwalletd Argos puede usar
- [Argos guía de usuario](https://argos.sovright.com/guide.html) - guía oficial paso a paso de Sovright
- [Naomi Brockwell sobre herramientas de recuperación](https://x.com/naomibrockwell/status/2079146521405333526) - guía paso a paso de Argos y una nota sobre la recuperación profesional
