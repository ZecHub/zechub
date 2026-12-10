# Recuperación de fondos de billeteras Zcash

> **NU7 se activó en la red principal el 6 de noviembre de 2026 (UTC), en el bloque 3,543,405.** No permite transacciones de versión 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), y los fondos de Sprout solo se pueden gastar en transacciones de versión 4, por lo que la ruta de migración fuera del pool heredado de Sprout ya no funciona.
>
> **Sprout ahora está congelado en hielo.** Las herramientas existentes ya no pueden mover fondos de Sprout a Sapling, direcciones transparentes ni ningún otro destino. ZIP 2003 no quema los fondos de Sprout y deja abierta la posibilidad de un método de recuperación futuro, pero actualmente no hay ninguno previsto. Si tienes claves de Sprout, guárdalas en un lugar seguro.

La ruta de recuperación que funciona depende de lo que aún tengas y de dónde estén los fondos. Las frases semilla, las claves de gasto, las claves de visualización y los archivos de billetera no son intercambiables. Una frase semilla puede derivar claves de billetera para muchas billeteras, pero no sustituye todas las claves heredadas ni todos los archivos de billetera. Una clave de visualización puede revelar actividad protegida, pero no autorizar un gasto.

## Seguridad y responsabilidad

Es fundamental que los usuarios comprendan los riesgos que implica manejar claves privadas y las protejan contra el acceso no autorizado. La seguridad de los fondos depende de que el usuario proteja sus claves privadas. La recuperación requiere tener la autoridad de gasto correcta y una ruta compatible actualmente para el pool que contiene los fondos. Mantén en privado el material de recuperación y nunca compartas frases semilla, claves de gasto ni archivos de billetera con alguien en quien no confíes.

## Empieza por lo que tienes

> **Antes de empezar:** primero determina **qué estás recuperando y qué material de recuperación aún tienes**. Una frase semilla de billetera actual o una clave de gasto compatible que no sea de Sprout quizá solo requiera una restauración normal. El material más antiguo —como una frase semilla de Zecwallet Lite, un `wallet.dat` heredado o una clave de gasto independiente de Sapling o Sprout— quizá requiera una ruta de recuperación específica.
>
> Si crees que los fondos están en **Sprout**, confirma que aún tienes autoridad de gasto antes de dedicar tiempo a la recuperación. Una dirección de `zc...` o material de visualización por sí solos no bastan para mover los fondos.
>
> **YWallet ya no es compatible con Zcash después de Ironwood.** Usa **Zkool** para las restauraciones habituales que no sean de Sprout, a partir de frases semilla y claves compatibles. Usa **Argos** para la recuperación de Zecwallet Lite, los archivos de billetera heredados y las claves de gasto independientes de Sapling/Sprout. Para Sprout, Argos es la primera ruta que debes probar; la guía de campo completa explica la alternativa del archivo sidecar heredado.
>
> Usa la tabla siguiente según **lo que realmente tienes**, no según la herramienta de recuperación que recuerdas haber usado.

| Tienes | Empieza aquí |
| --- | --- |
| Una frase semilla o una **clave de gasto compatible que no sea de Sprout** de una billetera actual o mantenida hasta hace poco, incluido material antiguo de YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Solo una clave de visualización** | Zkool puede importar claves de visualización compatibles para acceso de solo lectura, pero una clave de visualización no puede autorizar un gasto de recuperación. Busca la frase semilla o la clave de gasto correspondiente. |
| Una frase semilla de 24 palabras de **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Un Zecwallet Lite o zcashd `wallet.dat`, o una clave de gasto independiente de Sapling / Sprout | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). A fecha del 18 de septiembre de 2026, la versión v1.3.0 es la actual y recomendada; usa la v1.2.0 o una posterior para la recuperación de `wallet.dat` y Sprout. |
| Material de Sprout que Argos no puede gestionar, o una recuperación en la que quieres mantener bajo tu propio control los componentes heredados | Usa la ruta del sidecar heredado descrita en [guía de campo completa](/research/zec-pool-migration/view). |
| No tienes una frase semilla ni una clave de gasto funcionales, pero sí un dispositivo bloqueado, una contraseña olvidada o un disco averiado | [Recuperación profesional](#professional-recovery-when-you-do-not-have-the-seed). Nunca envíes una frase semilla ni una clave de gasto funcionales a alguien que se ponga en contacto contigo sin que se lo hayas solicitado. |
## Fondos protegidos heredados: Sprout, Sapling y Orchard

Es posible que haya que migrar los fondos protegidos antiguos como parte de la recuperación. La ruta depende del pool protegido en el que se encuentren actualmente los fondos.

### Qué ruta corresponde a cada pool

| Tus fondos están en | Ruta de migración | Qué hacer |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Si tienes `wallet.dat` o una clave de gasto Sprout independiente, prueba primero la ruta de recuperación actual de Argos. Si Argos no es adecuado, usa la ruta heredada del sidecar descrita en la guía de campo completa. Sprout primero debe llegar a Sapling y luego continuar a Ironwood. Desde que se activó NU7 (bloque 3,543,405), los fondos de Sprout no se pueden mover en Mainnet; consulta la nota anterior. |
| **Sapling** | **Sapling → Ironwood** | No se necesita ningún entorno de recuperación de Sprout. Usa una billetera actual que pueda recuperar o gastar tu cuenta específica de Sapling y crear transacciones de Ironwood. La compatibilidad con Ironwood por sí sola no demuestra que haya compatibilidad con la recuperación heredada de Sapling. |
| **Orchard** | **Orchard → Ironwood** | Orchard solo permite la salida. Usa el flujo de migración integrado de Orchard a Ironwood de una billetera actual compatible. Consulta [Fondos recuperados y el pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Flujo de decisión de cinco preguntas

1. **¿Es Sprout?** Una frase semilla por sí sola apunta a una ruta de recuperación de la era posterior de Sapling/Orchard, no de Sprout. Una dirección `zc...`, o una billetera restaurada que muestre un saldo de Sprout, apunta a Sprout.
2. **¿Qué material de recuperación tienes?** Busca `wallet.dat`, el ordenador antiguo o el directorio de datos, una copia de seguridad de `z_exportwallet` o una clave de gasto de Sprout exportada. Una dirección `zc...` por sí sola no basta.
3. **¿Argos o el sidecar heredado?** Si tienes `wallet.dat` o una clave de gasto Sprout independiente y simplemente quieres sacar los fondos, prueba primero [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Usa la ruta heredada del sidecar descrita en la guía de campo completa si Argos no puede manejar el material o si quieres controlar todo el conjunto de recuperación.
4. **¿Ya tienes un directorio de datos de zcashd sincronizado y sin podar?** Esto solo importa para la ruta heredada del sidecar. Copia los datos existentes del nodo solo después de apagarlo correctamente; de lo contrario, la guía de campo explica las opciones de instantánea o de inicio desde cero.
5. **¿Adónde van a parar los fondos?** **Ironwood.** Sprout pasa primero por Sapling porque no existe una única transacción directa de Sprout a Ironwood. No te detengas en Sapling.

### Guía completa de migración del pool de ZEC

Para consultar la referencia completa de migración, incluidas las rutas de recuperación detalladas, los comandos, las comisiones, los requisitos de hardware, las consideraciones de privacidad, la resolución de problemas y las notas sobre las fuentes, lee la guía completa.

**Versión 1.1 · Actualizada el 18 de septiembre de 2026**

[Lee la guía de campo completa sobre la migración de ZEC Pool en ZecHub](/research/zec-pool-migration/view)
## Recuperación de fondos con Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) es el sucesor mantenido de Zcash de YWallet, del mismo desarrollador. Admite vías de recuperación transparentes y blindadas modernas, incluidas las claves heredadas de Sapling, pero **no Sprout**.

Aquí se contemplan dos situaciones:

1. **Restaurar una cuenta** a partir de una frase semilla, una clave privada o una clave de visualización
2. **Barrer fondos** de una cartera que solo admitió direcciones transparentes

### 1) Restaurar una cuenta

1. Instala Zkool desde [página de versiones](https://github.com/hhanh00/zkool2/releases) y ábrela
2. En **Gestor de cuentas** (la página principal), toca el botón **+** para acceder a la pantalla **Nueva cuenta**
3. Introduce un **Nombre de cuenta** para identificar esta cuenta
4. Activa **¿Restaurar cuenta?**. Esto muestra los campos de clave y altura de nacimiento
5. Pega tu clave en **Clave (frase semilla, clave privada o Viewing Key)**. Zkool acepta frases semilla, claves secretas de Sapling, claves extendidas transparentes y claves de visualización compatibles. Una clave de visualización es de solo lectura y no puede autorizar un gasto.
6. Introduce una **Altura de nacimiento** para una cuenta antigua. Zkool no analiza los bloques anteriores a esta altura, así que, si no estás seguro, elige una altura anterior a la primera actividad de la cartera. Si estableces una altura de nacimiento demasiado tardía, puede parecer que faltan transacciones reales.

![Pantalla de nueva cuenta de Zkool con Restaurar cuenta y Opciones avanzadas activadas](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Guarda la cuenta y, después, sincronízala

### Restaurar una semilla de otra cartera

Si la semilla procede de una cartera que sigue ZIP 316 —incluidas ZODL (antes Zashi), Zingo o zcashd—, activa **Opciones avanzadas** y habilita **Usar cambio interno** antes de guardar.

ZIP 316 usa una dirección interna/de cambio separada. Restaurar una de estas cuentas sin **Usar cambio interno** puede hacer que parezca que faltan las salidas de cambio, aunque los fondos sigan existiendo.

Hay dos campos más en **Opciones avanzadas**:

- **Frase de contraseña adicional (opcional)**, solo si la cartera original usaba una
- **Índice de cuenta**, si la cartera original tenía varias cuentas en una semilla. Los fondos podrían estar bajo otro índice

> **Estos dos campos solo aparecen cuando hay una frase semilla válida en el campo Clave.** Si el campo está vacío o contiene una clave privada o de visualización, Zkool solo muestra **Usar cambio interno** y **H/W Ledger**. Pega primero la semilla y, después, abre Opciones avanzadas.

### 2) Barrer fondos de una cartera que solo admite direcciones transparentes

Si la cartera o cuenta antigua solo tenía **ZEC transparentes**, restaura primero la cuenta, encuentra todas las direcciones transparentes utilizadas y, después, mueve los fondos a un destino blindado actual que controles. No des por sentado que una marca de cartera antigua siempre admitió únicamente direcciones transparentes; algunos productos añadieron compatibilidad con direcciones blindadas en versiones posteriores.

1. Restaura la cuenta siguiendo los pasos anteriores
2. Abre la cuenta y ve a la página **Recibir fondos**
3. Toca la lupa en la barra superior (**Buscar otras direcciones transparentes**). Las carteras que rotan direcciones, como Ledger y Exodus, generan muchas direcciones transparentes a partir de una semilla, y esta opción encuentra las que tienen fondos
4. **Restablece y sincroniza la cuenta después.** Las direcciones recién encontradas solo muestran sus saldos en el siguiente escaneo, así que omitir este paso hace que parezca que el barrido no encontró nada
5. Ve a la página **Enviar**. Junto al saldo encontrarás tres botones con iconos. No tienen etiquetas de texto, así que pasa el cursor por encima o mantén pulsado para ver sus nombres:
   - **Blindar uno** (escudo delineado) mueve una dirección transparente cada vez
   - **Blindar todo** (escudo sólido) mueve todo desde todas las direcciones transparentes a la vez
   - **Desblindar todo** (candado abierto) hace lo contrario, hacia una dirección transparente

> **Blindar uno es la opción más privada.** Blindar varias direcciones en una transacción las vincula públicamente como pertenecientes a la misma persona. Zkool advierte sobre esto antes de ejecutar Blindar todo.

6. Revisa la transacción y envíala

Desblindar todo resulta útil al retirar fondos a un exchange que solo acepta direcciones transparentes. Los botones para blindar solo aparecen si la cuenta tiene una dirección blindada, y Desblindar todo solo si tiene una dirección transparente.
## Zecwallet Lite y recuperación de carteras heredadas con Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) ya no recibe mantenimiento y su repositorio está archivado. La derivación de su semilla difiere de la estructura que usan las carteras actuales, por lo que importar la misma frase en una cartera moderna puede hacer que no se encuentren fondos guardados en direcciones derivadas adicionales de Zecwallet Lite. [Argos](https://argos.sovright.com), de Sovright, es un entorno de trabajo de recuperación de escritorio diseñado para este y otros casos de recuperación de carteras heredadas.

Argos lee semillas y archivos de cartera de Zecwallet Lite, zcashd `wallet.dat`, claves de gasto extendidas Sapling independientes y material de gasto de Sprout. Para Sprout, una semilla de Zecwallet Lite por sí sola no basta, porque esas claves se generaron por separado. Argos es una herramienta de recuperación, no una cartera para el uso cotidiano: inspecciona el material de origen localmente, realiza el escaneo y luego barre los fondos hacia una cartera con mantenimiento activo que esté bajo tu control.

Least Authority [auditado](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) la herramienta. La recuperación en sí es gratuita. Durante el barrido puede aparecer la opción de hacer una donación a Sovright.

> **Nunca escribas una semilla en un sitio web.** El sitio de Argos solo sirve para la descarga y el [guía del usuario](https://argos.sovright.com/guide.html). Las claves permanecen en la aplicación de escritorio firmada. La validación se realiza localmente mediante la suma de verificación de BIP-39. El campo de la semilla se borra una vez que comienza el escaneo. Cualquiera que te envíe un mensaje pidiéndote esa semilla «para ayudarte a recuperar tus fondos» está intentando estafarte.

### Antes de abrir Argos

1. Descarga la aplicación de escritorio desde el [sitio oficial de Argos](https://argos.sovright.com) o el [Página de lanzamientos de GitHub](https://github.com/sovright/argos/releases). Verifica las sumas de verificación o las firmas cuando se publiquen.
2. Usa la versión actual de Argos. Al 18 de septiembre de 2026, **v1.3.0** es la versión actual y recomendada. Usa **v1.2.0 o posterior para la recuperación de `wallet.dat` y Sprout**. Las compilaciones anteriores a 1.1.0 todavía pueden escanear, pero generan barridos anteriores a Ironwood que la red rechaza; actualiza y vuelve a intentarlo.
3. Trabaja en una máquina de confianza. Es preferible que tenga cifrado de disco completo. No compartas la pantalla mientras una semilla, una frase de contraseña o una clave de gasto esté visible.
4. Ten lista una dirección unificada de destino de una cartera con mantenimiento activo que esté bajo tu control, como [ZODL](https://zodl.com/). Confirma la dirección en esa cartera antes de pegarla en Argos.

### Recuperación de semillas

1. Abre Argos y elige **Tengo mi frase semilla de 24 palabras**. Para recuperar una semilla no se necesita un archivo de cartera.
2. Pega la frase y haz clic en **Validar semilla**. Si indica que la semilla es válida, continúa.
3. Introduce una **altura del bloque de creación** o la estimación más cercana de cuándo se creó la cartera. Una altura anterior es más lenta, pero más segura que elegir una demasiado reciente.
4. En los controles del servidor, usa la configuración preestablecida del servidor actual o introduce URL de lightwalletd. Las URL separadas por comas se prueban en orden. Ejemplos públicos:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Pega la dirección unificada de destino.
6. Haz clic en **iniciar escaneo**. Esto puede tardar minutos o días, según la altura del bloque de creación. Puedes salir y volver a abrir el mismo entorno de trabajo; el escaneo se reanuda.
7. Cuando termine el escaneo, revisa los saldos, la estimación de la comisión y el destino; luego haz clic en **barrer**.

La difusión de un barrido es irreversible. Conserva el archivo de cartera original hasta que se hayan barrido todos los pools pertinentes y la cartera de destino muestre los fondos previstos. Una vez completada la recuperación, deja de usar los secretos heredados en lugar de seguir utilizándolos para nuevas operaciones.

### Archivos de cartera y claves independientes

En la pantalla de bienvenida, **Tengo un archivo de cartera** sirve para un archivo Zecwallet Lite, un `wallet.dat` de zcashd o claves de gasto extendidas independientes de Sapling. La recuperación con claves de gasto independientes de Sprout se realiza mediante la ruta/CLI de recuperación de Sprout de Argos.

Argos lee archivos de cartera sin modificarlos. Si la cartera está cifrada, introduce la frase de contraseña cuando se te solicite; se usa en memoria y no se escribe en el disco. Revisa el número de claves transparentes, de Sapling y de Sprout antes de iniciar un escaneo.

No se aceptan claves de visualización para realizar un barrido porque no pueden autorizar gastos.

### Notas de Sprout

Una semilla de Zecwallet Lite no deriva claves de Sprout. Esas claves se generaron por separado. Recupera Sprout a partir de un `wallet.dat` de zcashd o de una clave de gasto independiente en la CLI.

Si el archivo ya contiene datos de notas que se pueden gastar y un testigo almacenado en caché, Argos puede ofrecer **Barrer fondos de Sprout** sin escanear la cadena. De lo contrario, puede realizar un escaneo reanudable de bloques completos a través de la red P2P. Ese escaneo es grande y lento. El punto de control que escribe permite gastar, así que protégelo como protegerías la cartera original.

El valor de Sprout solo puede llegar a Sapling. Una vez confirmados y disponibles para gastar los fondos de Sapling, transfiérelos a **Ironwood** con una cartera actual que admita la cuenta de Sapling recuperada. No te detengas en Sapling.
## Fondos recuperados y el pool Ironwood

Desde que se activó la actualización Ironwood (NU6.3) el 28 de julio de 2026, el pool Orchard solo permite gastar. No puede entrar en él nuevo valor, y el valor existente sale a través del torniquete hacia Ironwood.

Si tus fondos recuperados están en Orchard, muévelos a Ironwood mediante el **flujo de migración integrado de una billetera actual**. Orchard solo permite salir después de NU6.3.

Zkool 6.37.0 es la versión actual al 12 de noviembre de 2026 y admite Ironwood. Usa la versión 6.35.0 o posterior: las versiones anteriores no conocen la altura de activación de NU7 en Mainnet (bloque 3,543,405), por lo que crean transacciones según las reglas anteriores a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Su diseño de migración prioriza la privacidad, pero no es lo mismo que afirmar conformidad con ZIP 318. Otras billeteras actuales pueden usar una migración por etapas al estilo de ZIP 318. Sigue las instrucciones de migración que aparecen en la billetera instalada y consulta sus notas de la versión actual, en lugar de inventar un importe o un calendario manual.

Una migración por etapas puede usar varias transacciones, por lo que la comisión total puede ser mayor que la de una transferencia única.

> **Los importes de migración son públicos.** Cuando el valor cruza el torniquete, el importe y la altura del bloque son visibles en la cadena, aunque el remitente y el destinatario sigan protegidos. Si la privacidad es importante, usa la política de migración privada o por etapas integrada en la billetera y, cuando corresponda, usa privacidad a nivel de red, como Tor u otra capa de privacidad de confianza. La privacidad de red puede ocultar el vínculo con tu IP; no oculta el importe público de lo que cruza.

## Recuperación profunda con ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) es un proyecto de recuperación Zingo Labs **en curso**, actualmente centrado en archivos de billetera Zecwallet Lite y en la migración de formatos de billetera. En este momento, su archivo README dirige a los usuarios que recuperan fondos a la opción de exportación **Zingolib**, mientras sigue desarrollándose la compatibilidad completa con ZeWIF.

Considéralo una herramienta avanzada para casos excepcionales, no la opción predeterminada de recuperación. Para semillas Zecwallet Lite comunes, archivos de billetera, zcashd `wallet.dat` y claves de gasto independientes compatibles, prueba primero con Argos. Verifica en una billetera mantenida todo lo que recuperes mediante ZExCavator antes de confiar en ello.

## Recuperación Profesional si no tienes la semilla

Si perdiste la semilla o la clave, no puedes iniciar una restauración autogestionada. Algunas personas en esa situación recurren a una empresa profesional de recuperación para contraseñas olvidadas, fallos de hardware o discos ilegibles.

Esa opción no es lo mismo que restaurar una semilla que aún tienes. No entregues una semilla funcional a nadie que se ofrezca a «recuperarla» por ti. La versión fraudulenta de este servicio es común.

[Unciphered](https://unciphered.com) es una empresa que realiza este trabajo internamente y ha aparecido en medios como Wired. Ofrece un servicio general de recuperación de criptomonedas, no una herramienta específica para Zcash, y cobra por el trabajo. ZecHub no respalda a ninguna empresa de recuperación. Si optas por esta vía, confirma por tu cuenta cuál es el dominio oficial y da por hecho que quien te escriba primero por mensaje directo es un estafador.

Si aún tienes una semilla o clave de gasto funcional, empieza por una opción de recuperación autogestionada, como Zkool o Argos, en tu propio equipo.
## YWallet ya no recibe mantenimiento

YWallet fue durante mucho tiempo la herramienta de recuperación recomendada en esta página, y muchas guías antiguas todavía remiten a ella.

Su desarrollador ahora indica que YWallet ya no es compatible con Zcash desde la actualización Ironwood y dirige a los usuarios de Zcash a **Zkool**, el sucesor que sí recibe mantenimiento. Conserva el material antiguo de semilla/clave de YWallet, pero no inicies una nueva migración de Zcash en YWallet.

Si ya tienes material de recuperación de Zcash de YWallet, restáuralo en Zkool mediante la ruta compatible de semilla/clave indicada arriba.

## Páginas relacionadas

- [Monederos](/using-zcash/wallets) - qué billeteras reciben mantenimiento y su disponibilidad para Ironwood, incluida Argos
- [Ironwood](/zcash-tech/ironwood) - qué cambió la actualización y por qué migran los fondos
- [Notas](/using-zcash/memos) - cómo funcionan las notas cifradas
- [Claves de visualización](/zcash-tech/viewing-keys) - acceso de solo lectura sin capacidad para gastar
- [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes) - endpoints públicos de lightwalletd que Argos puede usar
- [Guía del usuario de Argos](https://argos.sovright.com/guide.html) - guía oficial paso a paso de Sovright
- [Naomi Brockwell sobre herramientas de recuperación](https://x.com/naomibrockwell/status/2079146521405333526) - guía paso a paso de Argos y una nota sobre la recuperación profesional