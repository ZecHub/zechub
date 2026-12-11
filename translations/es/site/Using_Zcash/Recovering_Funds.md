# Zcash Recuperación de fondos de billeteras

> **NU7 se activó en Mainnet el 6 de noviembre de 2026 (UTC), en el bloque 3,543,405.** Impide las transacciones de la versión 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), y los fondos de Sprout solo se pueden gastar en transacciones de la versión 4, por lo que la vía de migración para salir del pool Sprout heredado ya no funciona.
>
> **Sprout ahora está congelado.** Las herramientas existentes ya no pueden mover fondos de Sprout a Sapling, direcciones transparentes ni ningún otro destino. ZIP 2003 no quema los fondos de Sprout y deja abierta la posibilidad de un método de recuperación futuro, pero actualmente no hay ninguno previsto. Si tienes claves de Sprout, guárdalas bien.

La vía de recuperación adecuada depende de lo que aún tengas y de dónde estén los fondos. Las frases semilla, las claves de gasto, las claves de visualización y los archivos de billetera no son intercambiables. Una frase semilla puede derivar claves de billetera para muchas billeteras, pero no sustituye todas las claves heredadas ni los archivos de billetera. Una clave de visualización permite ver la actividad blindada, pero no autoriza a gastar.

## Seguridad y responsabilidad

Es fundamental que los usuarios comprendan los riesgos de manejar claves privadas y las protejan contra el acceso no autorizado. La seguridad de los fondos depende de que el usuario resguarde sus claves privadas. La recuperación requiere la autoridad de gasto adecuada y una vía compatible actualmente con el pool donde están los fondos. Mantén en privado el material de recuperación y nunca compartas frases semilla, claves de gasto ni archivos de billetera con nadie en quien no confíes.

## Empieza por lo que tienes

> **Antes de empezar:** determina primero **qué estás recuperando y qué material de recuperación conservas**. Para una frase semilla de billetera actual o una clave de gasto compatible que no sea de Sprout, quizá baste con una restauración normal. El material más antiguo —como una frase semilla de Zecwallet Lite, un `wallet.dat` heredado o una clave de gasto independiente de Sapling o Sprout— puede requerir una vía de recuperación específica.
>
> Si crees que los fondos están en **Sprout**, confirma que aún tienes autoridad de gasto antes de dedicar tiempo a recuperarlos. Una dirección de `zc...` o el material de visualización, por sí solos, no bastan para mover los fondos.
>
> **YWallet ya no admite Zcash desde Ironwood.** Usa **Zkool** para restauraciones normales de pools que no sean de Sprout, a partir de frases semilla y claves compatibles. Usa **Argos** para la recuperación de Zecwallet Lite, los archivos de billetera heredados y las claves de gasto independientes de Sapling/Sprout. Para Sprout, prueba primero con Argos; la guía de campo completa explica la alternativa del sidecar heredado.
>
> Usa la tabla siguiente según **lo que realmente tienes**, no según la herramienta de recuperación que recuerdes haber usado.

| Tienes | Empieza aquí |
| --- | --- |
| Una frase semilla o una **clave de gasto compatible que no sea de Sprout** de una billetera actual o con mantenimiento reciente, incluido material antiguo de YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Solo una clave de visualización** | Zkool puede importar claves de visualización compatibles para acceso de solo lectura, pero una clave de visualización no autoriza gastos para la recuperación. Busca la frase semilla o la clave de gasto correspondiente. |
| Una frase semilla de 24 palabras de **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite o un zcashd de `wallet.dat`, o una clave de gasto independiente de Sapling / Sprout | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Al 18 de septiembre de 2026, la versión actual y recomendada es la v1.3.0; usa la v1.2.0 o una posterior para recuperar `wallet.dat` y Sprout. |
| Material de Sprout que Argos no puede manejar, o una recuperación en la que quieras controlar los componentes heredados | Usa la vía del sidecar heredado que se describe en la [guía de campo completa](/research/zec-pool-migration/view). |
| No tienes una frase semilla ni una clave de gasto funcionales, pero sí un dispositivo bloqueado, una contraseña olvidada o un disco averiado | [Recuperación profesional](#professional-recovery-when-you-do-not-have-the-seed). Nunca envíes una frase semilla o una clave de gasto funcional a alguien que se ponga en contacto contigo sin que se lo hayas pedido. |

## Fondos blindados heredados: Sprout, Sapling y Orchard

Puede que haya que migrar los fondos blindados antiguos de ZEC como parte de la recuperación. La vía depende del pool blindado donde estén actualmente los fondos.

### Qué vía corresponde a cada pool

| Tus fondos están en | Vía de migración | Qué hacer |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Si tienes `wallet.dat` o una clave de gasto independiente de Sprout, prueba primero la vía de recuperación actual de Argos. Si Argos no es adecuado, usa la vía del sidecar heredado que se explica en la guía de campo completa. Los fondos de Sprout primero deben llegar a Sapling y luego pasar a Ironwood. Desde la activación de NU7 (bloque 3,543,405), los fondos de Sprout no se pueden mover en Mainnet; consulta la nota anterior. |
| **Sapling** | **Sapling → Ironwood** | No se necesita un entorno de recuperación de Sprout. Usa una billetera actual que pueda recuperar o gastar en tu cuenta específica de Sapling y crear transacciones de Ironwood. La compatibilidad con Ironwood por sí sola no demuestra que sea compatible con la recuperación heredada de Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard solo permite salir. Usa el flujo de migración integrado de Orchard a Ironwood de una billetera actual compatible. Consulta [Fondos recuperados y el pool de Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Flujo de decisión en cinco preguntas

1. **¿Son fondos de Sprout?** Una frase semilla por sí sola apunta a una vía de recuperación de la era Sapling/Orchard, no a Sprout. Una dirección de `zc...` o una billetera restaurada que muestre un saldo de Sprout apunta a Sprout.
2. **¿Qué material de recuperación tienes?** Busca `wallet.dat`, la computadora antigua o el datadir, una copia de seguridad de `z_exportwallet` o una clave de gasto exportada de Sprout. Una dirección de `zc...` por sí sola no basta.
3. **¿Argos o el sidecar heredado?** Si tienes `wallet.dat` o una clave de gasto independiente de Sprout y simplemente quieres sacar los fondos, prueba primero con [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Usa la vía del sidecar heredado que se explica en la guía de campo completa si Argos no puede manejar el material o si quieres controlar toda la pila de recuperación.
4. **¿Ya tienes un datadir de zcashd sincronizado y sin podar?** Esto solo importa para la vía del sidecar heredado. Copia los datos existentes del nodo únicamente después de apagarlo correctamente; la guía de campo explica las opciones con snapshot o desde cero.
5. **¿Adónde acabarán los fondos?** **Ironwood.** Sprout pasa primero por Sapling porque no existe una transacción directa única de Sprout a Ironwood. No te detengas en Sapling.

### Guía de campo completa para migrar el pool ZEC

Para consultar la referencia completa de migración, incluidas las vías de recuperación detalladas, los comandos, las comisiones, los requisitos de hardware, las consideraciones de privacidad, la resolución de problemas y las notas sobre las fuentes, lee la guía completa.

**Versión 1.1 · Actualizada el 18 de septiembre de 2026**

[Lee la ZECguía de campo completa para migrar el pool en ZecHub](/research/zec-pool-migration/view)

## Recuperación de fondos con Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) es el sucesor de YWallet para Zcash que recibe mantenimiento del mismo desarrollador. Admite métodos de recuperación transparentes y blindados modernos, incluidas las claves Sapling heredadas, pero **no Sprout**.

Aquí se explican dos situaciones:

1. **Restaurar una cuenta** a partir de una frase semilla, una clave privada o una clave de visualización
2. **Retirar los fondos** de una billetera que solo admitía direcciones transparentes

### 1) Restaurar una cuenta

1. Instala Zkool desde la [página de lanzamientos](https://github.com/hhanh00/zkool2/releases) y ábrela
2. En **Account Manager** (la página principal), toca el botón **+** para abrir la pantalla **New Account**
3. Escribe un **Account Name** para identificar esta cuenta
4. Activa **Restore Account?**. Aparecerán los campos de clave y altura de nacimiento
5. Pega tu clave en **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool admite frases semilla, claves secretas de Sapling, claves extendidas transparentes y claves de visualización compatibles. Una clave de visualización es de solo lectura y no autoriza gastos.
6. Escribe la **Birth Height** de una cuenta antigua. Zkool no analiza bloques anteriores a esa altura, así que, si tienes dudas, elige una anterior a la primera actividad de la billetera. Si indicas una altura de nacimiento demasiado reciente, puede parecer que faltan transacciones reales.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Guarda la cuenta y sincronízala

### Restaurar una frase semilla de otra billetera

Si la frase semilla proviene de una billetera que sigue ZIP 316 —incluidas ZODL (antes Zashi), Zingo o zcashd—, activa **Advanced Options** y habilita **Use Internal Change** antes de guardar.

ZIP 316 usa una dirección interna/de cambio independiente. Si restauras una de estas cuentas sin activar **Use Internal Change**, puede parecer que faltan los outputs de cambio aunque los fondos sigan existiendo.

En **Advanced Options** hay otros dos campos:

- **Extra Passphrase (optional)**, solo si la billetera original usaba una
- **Account Index**, si la billetera original tenía varias cuentas derivadas de una misma frase semilla. Los fondos podrían estar bajo otro índice

> **Estos dos campos solo aparecen cuando hay una frase semilla válida en el campo Key.** Si el campo está vacío o contiene una clave privada o de visualización, Zkool solo muestra **Use Internal Change** y **H/W Ledger**. Pega primero la frase semilla y luego abre Advanced Options.

### 2) Retirar fondos de una billetera solo transparente

Si la billetera o cuenta antigua solo tenía **ZEC transparentes**, restaura primero la cuenta, busca todas las direcciones transparentes que se hayan usado y luego mueve los fondos a una dirección blindada actual que controles. No des por sentado que una marca de billetera antigua siempre fue solo transparente; algunos productos incorporaron compatibilidad con direcciones blindadas en versiones posteriores.

1. Restaura la cuenta siguiendo los pasos anteriores
2. Abre la cuenta y ve a la página **Receive Funds**
3. Toca la lupa de la barra superior (**Find other transparent addresses**). Las billeteras que rotan direcciones, como Ledger y Exodus, generan muchas direcciones transparentes a partir de una frase semilla; esta función encuentra las que tienen fondos
4. **Restablece y sincroniza la cuenta después.** Los saldos de las direcciones recién encontradas solo aparecerán en el siguiente análisis. Si te saltas este paso, parecerá que la retirada no encontró nada
5. Ve a la página **Send**. Junto al saldo hay tres botones con iconos. No tienen etiquetas de texto, así que pasa el cursor sobre ellos o mantenlos pulsados para ver sus nombres:
   - **Shield One** (escudo delineado) mueve una dirección transparente cada vez
   - **Shield All** (escudo relleno) mueve de una vez todo lo que haya en todas las direcciones transparentes
   - **Unshield All** (candado abierto) hace lo contrario: envía los fondos a una dirección transparente

> **Shield One es la opción más privada.** Blindar varias direcciones en una sola transacción las vincula públicamente como pertenecientes a la misma persona. Zkool advierte de ello antes de ejecutar Shield All.

6. Revisa la transacción y envíala

Unshield All resulta útil para retirar fondos a un exchange que solo acepta direcciones transparentes. Los botones de blindaje aparecen únicamente si la cuenta tiene una dirección blindada, y Unshield All aparece únicamente si tiene una dirección transparente.

## Zecwallet Lite y recuperación de billeteras heredadas con Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) ya no recibe mantenimiento y su repositorio está archivado. Su derivación de frases semilla es distinta de la estructura que usan las billeteras actuales, así que importar la misma frase en una billetera moderna puede dejar fuera fondos almacenados en direcciones adicionales derivadas por Zecwallet Lite. [Argos](https://argos.sovright.com), de Sovright, es un espacio de trabajo de recuperación para escritorio creado para este y otros casos de recuperación heredada.

Argos lee frases semilla y archivos de billetera de Zecwallet Lite, zcashd `wallet.dat`, claves de gasto extendidas independientes de Sapling y material de gasto de Sprout. Para Sprout, no basta con una frase semilla de Zecwallet Lite porque esas claves se generaron por separado. Argos es una herramienta de recuperación, no una billetera para el uso diario: examina localmente el material de origen, analiza la red y luego retira los fondos a una billetera con mantenimiento que controles.

Least Authority [auditó](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) la herramienta. La recuperación es gratuita. Durante la retirada puede aparecer la opción de donar a Sovright.

> **Nunca escribas una frase semilla en un sitio web.** El sitio de Argos solo sirve para descargar la aplicación y consultar la [guía de usuario](https://argos.sovright.com/guide.html). Las claves permanecen en la aplicación de escritorio firmada. La validación se realiza localmente, mediante la suma de verificación BIP-39. El campo de la frase semilla se borra cuando empieza el análisis. Cualquiera que te escriba para pedirte esa frase «para ayudarte a recuperar tus fondos» está intentando estafarte.

### Antes de abrir Argos

1. Descarga la aplicación de escritorio desde el [sitio Argosoficial](https://argos.sovright.com) o desde la [página de lanzamientos de GitHub](https://github.com/sovright/argos/releases). Verifica las sumas de verificación o las firmas cuando se publiquen.
2. Usa la versión actual de Argos. Al 18 de septiembre de 2026, la versión actual y recomendada es la **v1.3.0**. Usa la **v1.2.0 o una posterior para recuperar `wallet.dat` y Sprout**. Las versiones anteriores a la 1.1.0 todavía pueden analizar la red, pero crean retiradas anteriores a Ironwood que la red rechaza; actualiza la aplicación e inténtalo de nuevo.
3. Trabaja en una computadora de confianza. Se recomienda el cifrado de disco completo. No compartas tu pantalla mientras se vean una frase semilla, una frase de contraseña o una clave de gasto.
4. Ten preparada una dirección unificada de destino de una billetera con mantenimiento que controles, como [ZODL](https://zodl.com/). Confirma la dirección en esa billetera antes de pegarla en Argos.

### Recuperación mediante frase semilla

1. Abre Argos y elige **I have my 24-word seed phrase**. Para recuperar a partir de una frase semilla no hace falta un archivo de billetera.
2. Pega la frase y haz clic en **Validate seed**. Si indica que la frase semilla es válida, continúa.
3. Escribe la **altura del bloque de nacimiento** o la estimación más cercana a la fecha de creación de la billetera. Elegir una altura anterior es más lento, pero más seguro que adivinar una demasiado reciente.
4. En los controles del servidor, usa la opción preconfigurada del servidor actual o escribe las URL de lightwalletd. Las URL separadas por comas se prueban en orden. Ejemplos públicos:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Pega la dirección unificada de destino.
6. Haz clic en **start scan**. Según la altura de nacimiento, el análisis puede tardar minutos o días. Puedes cerrar y volver a abrir el mismo espacio de trabajo; el análisis se reanuda.
7. Cuando termine el análisis, revisa los saldos, la comisión estimada y el destino; luego haz clic en **sweep**.

Publicar una retirada es irreversible. Conserva el archivo de billetera original hasta que hayas retirado los fondos de todos los pools pertinentes y la billetera de destino muestre los fondos esperados. Cuando termine la recuperación, deja de usar los secretos heredados para nuevas operaciones.

### Archivos de billetera y claves independientes

En la pantalla de bienvenida, **I have a wallet file** sirve para un archivo de Zecwallet Lite, un zcashd `wallet.dat` o claves de gasto extendidas independientes de Sapling. La recuperación a partir de claves de gasto independientes de Sprout se realiza mediante la vía/CLI de recuperación de Argos Sprout.

Argos lee los archivos de billetera sin modificarlos. Si la billetera está cifrada, escribe la frase de contraseña cuando se te solicite; se usa en memoria y no se guarda en el disco. Revisa el número de claves transparentes, de Sapling y de Sprout antes de empezar el análisis.

Las claves de visualización no se aceptan para retirar fondos, porque no autorizan gastos.

### Notas sobre Sprout

Una frase semilla de Zecwallet Lite no deriva claves de Sprout. Esas claves se generaron por separado. Recupera Sprout a partir de un zcashd `wallet.dat` o de una clave de gasto independiente en la CLI.

Si el archivo ya contiene datos de notas que permiten gastar y un witness en caché, Argos puede ofrecer **Retirar fondos de Sprout** sin analizar la red. De lo contrario, puede realizar un análisis reanudable de todos los bloques a través de la red P2P. Ese análisis es grande y lento. El checkpoint que genera permite gastar, así que protégelo como al archivo de billetera original.

Los fondos de Sprout solo pueden llegar a Sapling. Cuando se confirmen y se puedan gastar los fondos de Sapling, envíalos a **Ironwood** con una billetera actual compatible con la cuenta de Sapling recuperada. No te detengas en Sapling.

## Fondos recuperados y el pool de Ironwood

Desde que se activó la actualización Ironwood (NU6.3) el 28 de julio de 2026, el pool de Orchard solo permite gastar. No pueden entrar nuevos fondos y los existentes salen por el turnstile hacia Ironwood.

Si los fondos recuperados están en Orchard, muévelos a Ironwood mediante **el flujo de migración integrado de una billetera actual**. Orchard solo permite salir desde NU6.3.

La versión 6.37.0 de Zkool es la actual al 12 de noviembre de 2026 y es compatible con Ironwood. Usa la versión 6.35.0 o una posterior: las versiones anteriores no conocen la altura de activación de NU7 en Mainnet (bloque 3,543,405) y, por tanto, crean transacciones según las reglas anteriores a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Su diseño de migración prioriza la privacidad, pero no equivale a afirmar que cumple con ZIP 318. Otras billeteras actuales pueden usar una migración por etapas al estilo de ZIP 318. Sigue la pantalla de migración y las notas de lanzamiento actuales de la billetera instalada, en lugar de inventar una cantidad o un calendario manuales.

Una migración por etapas puede usar varias transacciones, así que la comisión total puede ser más alta que la de una transferencia de una sola vez.

> **Las cantidades migradas son públicas.** Cuando los fondos cruzan el turnstile, el importe y la altura del bloque quedan visibles en la red, aunque el emisor y el receptor sigan blindados. Si te importa la privacidad, usa la política de migración privada o por etapas integrada en la billetera y, cuando corresponda, medidas de privacidad a nivel de red, como Tor u otra capa de privacidad de confianza. La privacidad de red puede ocultar la asociación con tu dirección IP; no oculta el importe público que cruza el turnstile.

## Recuperación avanzada con ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) es un proyecto de recuperación de Zingo Labs que aún está en desarrollo y que actualmente se centra en los archivos de billetera de Zecwallet Lite y en la migración entre formatos de billetera. Su archivo README recomienda actualmente a quienes recuperan fondos que usen la opción de exportación **Zingolib**, mientras se desarrolla una compatibilidad más completa con ZeWIF.

Considérala una herramienta avanzada para casos especiales, no la vía de recuperación predeterminada. Para frases semilla normales de Zecwallet Lite, archivos de billetera, zcashd `wallet.dat` y claves de gasto independientes compatibles, prueba primero con Argos. Verifica en una billetera con mantenimiento todo lo que recuperes con ZExCavator antes de confiar en ello.

## Recuperación profesional si no tienes la frase semilla

Si has perdido la frase semilla o la clave, no puedes iniciar una restauración autogestionada. Algunas personas en esa situación recurren a empresas profesionales de recuperación por contraseñas olvidadas, fallos de hardware o discos ilegibles.

Esta vía no equivale a restaurar una frase semilla que aún conservas. No entregues una frase semilla funcional a nadie que se ofrezca a «recuperarla» por ti. Las estafas relacionadas con este servicio son comunes.

[Unciphered](https://unciphered.com) es una empresa que realiza este trabajo internamente y ha aparecido en medios como Wired. Ofrece un servicio general de recuperación de criptomonedas, no una herramienta específica para Zcash, y cobra por su trabajo. ZecHub no recomienda ninguna empresa de recuperación. Si optas por esta vía, confirma por tu cuenta el dominio oficial y considera estafador a cualquiera que te envíe un mensaje directo primero.

Si todavía tienes una frase semilla o una clave de gasto funcional, empieza por una vía de recuperación autogestionada, como Zkool o Argos, en tu propia computadora.

## YWallet ya no recibe mantenimiento

Durante mucho tiempo, YWallet fue la herramienta de recuperación recomendada en esta página, y muchas guías antiguas todavía la mencionan.

Su desarrollador afirma ahora que YWallet ya no es compatible con Zcash desde la actualización Ironwood y dirige a los usuarios de Zcash a **Zkool**, el sucesor con mantenimiento. Conserva el material antiguo de claves o frases semilla de YWallet, pero no inicies una nueva migración de Zcash en YWallet.

Si ya tienes material de recuperación de Zcash procedente de YWallet, restáuralo en Zkool mediante la vía compatible para frases semilla o claves descrita arriba.

## Páginas relacionadas

- [Billeteras](/using-zcash/wallets) - cuáles se mantienen y su preparación para Ironwood, incluida Argos
- [Ironwood](/zcash-tech/ironwood) - qué cambió con la actualización y por qué migran los fondos
- [Memos](/using-zcash/memos) - cómo funcionan los memos cifrados
- [Claves de visualización](/zcash-tech/viewing-keys) - acceso de solo lectura sin capacidad de gasto
- [Nodos lightwallet](/zcash-tech/lightwallet-nodes) - endpoints públicos que lightwalletd puede usar Argos
- [Argos guía de usuario](https://argos.sovright.com/guide.html) - tutorial oficial de Sovright
- [Naomi Brockwell sobre herramientas de recuperación](https://x.com/naomibrockwell/status/2079146521405333526) - tutorial de Argos y una nota sobre la recuperación profesional
