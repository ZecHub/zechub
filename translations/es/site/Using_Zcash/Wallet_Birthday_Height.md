<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Wallet_Birthday_Height.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Altura de cumpleaños de la billetera

> El bloque desde el que la billetera empieza a buscar cuando reconstruye tu saldo. Anótalo junto a tu frase de recuperación.

Qué aprenderás: qué es la altura de cumpleaños, por qué las billeteras blindadas necesitan una, qué puede salir mal si es demasiado alta o demasiado baja, y cómo encontrarla, estimarla o corregirla en ZODL, Zkool, zingo-cli y Zallet.

La altura de cumpleaños de una billetera es un número de bloque: el punto de la cadena desde el que la billetera busca sus propias transacciones. [ZIP 326](https://zips.z.cash/zip-0326) la define como un límite inferior, conocido por la billetera, del primer bloque en el que la cuenta podría haber recibido fondos. Al crear una billetera, la aplicación registra la altura de cumpleaños por ti. Al restaurarla con una frase de recuperación o una clave de visualización, normalmente tienes que volver a introducirla, porque la frase no la contiene.

Por qué es importante. Si la altura de cumpleaños es demasiado alta, una billetera restaurada muestra un saldo inferior al real o de cero, aunque los fondos sigan seguros en la red. Si es muy baja, una restauración que podría tomar minutos puede tardar horas. Anotar el número al hacer una copia de seguridad de tu frase toma unos segundos y evita ambos problemas.

## En resumen

- La altura de cumpleaños es el bloque desde el que la billetera empieza a escanear. Debe ser igual o inferior al bloque de la primera transacción de la billetera.
- Si es demasiado alta, no se encuentran los pagos recibidos antes de esa altura y el saldo parece incorrecto. Los fondos siguen ahí; restaura o vuelve a escanear desde una altura anterior.
- Si es demasiado baja, no se pierde nada, pero la primera sincronización tarda más.
- Tu frase de recuperación no la incluye. ZODL la muestra en la pantalla de la frase de recuperación, Zkool la llama «Birth Height», zingo-cli requiere `--birthday` y Zallet necesita un `birthday_height` para recuperar cuentas.
- Si no la sabes, elige una altura que tengas la certeza de que es anterior: la estimación por mes de ZODL, la herramienta [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) de la wiki o la altura de una actualización de red anterior al momento en que empezaste a usarla.

## Analogía visual

Imagina que le pides a un servicio de correo que encuentre todas las cartas que te han enviado. Los sobres no llevan nombres por fuera, así que el empleado tiene que probar tu llave en cada sobre del registro. Si dices «empieza desde el día en que me mudé», la búsqueda será rápida y completa. Si dices «empieza desde el mes pasado», nunca revisarán las cartas anteriores. Si dices «empieza desde el día en que abrió el edificio», no se perderá nada, pero la búsqueda tardará mucho más.

## Por qué las billeteras blindadas necesitan un punto de partida

Los pagos blindados están cifrados para el destinatario, y nada en la cadena indica a quién pertenece cada salida. Una billetera encuentra sus propios fondos mediante el descifrado de prueba: intenta descifrar cada salida blindada con sus claves de visualización y conserva las que puede descifrar ([ZIP 307](https://zips.z.cash/zip-0307)). Además, una billetera ligera tiene que descargar esos datos de un servidor de billetera ligera por cada bloque que escanea, por lo que el escaneo consume ancho de banda y tiempo.

La altura de cumpleaños indica a la billetera desde dónde puede empezar con seguridad. La documentación de Zkool explica que omite los bloques anteriores a la altura de cumpleaños, porque antes de ella podría haber millones de transacciones que revisar. La billetera también conserva el estado del árbol de compromisos de notas correspondiente al bloque justo anterior a la altura de cumpleaños, para poder construir las rutas de Merkle que necesita para gastar las notas que encuentre después. En las bibliotecas de billetera Zcash, el estado de ese árbol forma parte del registro de cumpleaños ([`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html)).

Una frase de recuperación no puede incluir la altura de cumpleaños. Una frase [BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) codifica únicamente entropía aleatoria y una suma de comprobación, así que la altura de cumpleaños debe registrarse por separado. ZODL describe la copia de seguridad como las 24 palabras junto con una altura de bloque opcional: el cumpleaños de la billetera ([ZODL soporte](https://support.zodl.com/article/12-backing-up-zodl)).

## Demasiado alta o demasiado baja

| Altura de cumpleaños que introduces | Qué ocurre | Qué hacer |
|---|---|---|
| Igual o un poco anterior a la primera transacción | Se encuentra todo y la sincronización es lo más breve posible | Nada |
| Muy anterior a la primera transacción | Se encuentra todo, pero la primera sincronización tarda más y usa más datos | Nada o esperar |
| Posterior a la primera transacción | No se encuentran los fondos recibidos antes de esa altura, así que el saldo y el historial son incorrectos | Restaurar o volver a escanear desde una altura anterior (ver abajo) |

ZIP 326 señala que tradicionalmente ha sido seguro que una billetera use una altura de cumpleaños conservadoramente baja. La guía de Zkool dice lo mismo desde la perspectiva del usuario: el valor no tiene que ser exacto, pero debe ser inferior a la altura de cumpleaños real.

Los fondos que una altura de cumpleaños demasiado alta oculta no se pierden. Siguen en la cadena y bajo el control de tus claves; sencillamente, la billetera nunca revisó esos bloques.

Las billeteras también usan la altura de cumpleaños para decidir qué pools escanear. ZIP 326, que todavía es un borrador, indica que las billeteras no deben escanear el pool Orchard para una cuenta cuya altura de cumpleaños sea posterior a la actualización Ironwood (NU6.3, bloque 3,428,143), porque una cuenta creada después de esa actualización no puede recibir fondos en el pool Orchard.

## Cómo encontrar tu altura de cumpleaños

- **ZODL.** La altura de cumpleaños aparece en la pantalla de copia de seguridad de la frase de recuperación ([ZODL soporte](https://support.zodl.com/article/13-recovering-your-zodl-wallet)). Puedes abrir esa pantalla en cualquier momento desde el menú «...»: Más > Configuración avanzada > Zodl Frase de recuperación ([ZODL soporte](https://support.zodl.com/article/12-backing-up-zodl)).
- **Zkool.** Cada cuenta tiene una altura de cumpleaños, que puedes consultar y cambiar en la página de edición de la cuenta ([Zkool documentación](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** El comando `birthday` la muestra, y `recovery_info` muestra la frase semilla junto con la altura de cumpleaños y la cantidad de cuentas ([zingo-cli comandos](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/src/commands.rs)).
- **Zallet.** La guía de copias de seguridad te pide que registres, para cada cuenta, la huella de la semilla, el índice de cuenta ZIP 32, el nombre de la cuenta y la altura de cumpleaños ([Zallet libro](https://zcash.github.io/zallet/guide/backup.html)).
- **Otras billeteras.** Busca «birthday», «birth height» o una altura de bloque en las pantallas de copia de seguridad o configuración. Si tu billetera no muestra ninguna, anota la fecha en que la creaste.
- **Herramienta de la wiki.** La herramienta [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) estima una altura a partir de la fecha que introduzcas.

## Si no la sabes

1. Busca la fecha más temprana en que la billetera podría haber recibido ZEC: tu primer retiro de un exchange, un pago antiguo o el día en que instalaste la aplicación.
2. Usa la herramienta [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) de la wiki: introduce una fecha aproximada y te devolverá una altura de bloque.
3. En ZODL, selecciona **Estimate block height** durante la restauración e indica el año y el mes en que empezaste a usar la billetera ([ZODL soporte](https://support.zodl.com/article/13-recovering-your-zodl-wallet)).
4. Si no, usa la altura de una actualización de red anterior a esa fecha. Cualquier bloque anterior a tu primera transacción sirve y estas alturas son fáciles de consultar:

| Actualización | Altura del bloque | Fecha (UTC) |
|---|---|---|
| Sapling | 419,200 | 29 de octubre de 2018 |
| Canopy | 1,046,400 | 18 de noviembre de 2020 |
| NU5 | 1,687,104 | 31 de mayo de 2022 |
| NU6 | 2,726,400 | 23 de noviembre de 2024 |
| NU6.1 | 3,146,400 | 24 de noviembre de 2025 |
| Ironwood (NU6.3) | 3,428,143 | 28 de julio de 2026 |
| NU7 | 3,543,405 | 6 de noviembre de 2026 |

Las alturas provienen de la ZIP de cada actualización, y la página de [Network Upgrades](../start-here/network-upgrades) las enumera todas. Para calcular una altura más aproximada, cuenta hacia atrás desde una altura conocida: desde Blossom, en diciembre de 2019, el intervalo objetivo ha sido de 75 segundos por bloque, unos 1,152 bloques al día ([ZIP 208](https://zips.z.cash/zip-0208)); desde NU7, unos 3,456 al día, porque el intervalo es de 25 segundos ([ZIP 218](https://zips.z.cash/zip-0218)). Los tiempos reales de los bloques varían, así que redondea holgadamente hacia bloques anteriores.

5. Si no tienes ninguna idea, la altura de activación de Sapling, 419,200, es lo bastante temprana para abarcar los fondos blindados de cualquier billetera restaurada con una frase de recuperación. Las claves blindadas derivadas de una semilla ([ZIP 32](https://zips.z.cash/zip-0032)) empiezan con Sapling, porque la derivación de semillas especificada en su momento para Sprout nunca se llegó a usar. Sin embargo, escanear desde ahí tarda mucho en un teléfono. zingo-cli también acepta `--birthday 0` para escanear desde el inicio de la cadena, pero su README advierte que es lento. Las direcciones transparentes existen desde el lanzamiento, y una billetera zcashd también puede ser anterior a Sapling; el libro de Zallet lo señala al explicar cómo su migración zcashd elige una altura de cumpleaños.

## Cómo corregir una altura de cumpleaños demasiado alta

- **ZODL.** Vuelve a restaurar con una altura de cumpleaños anterior. Asegúrate de tener una copia de seguridad de tu frase de recuperación, restablece la aplicación desde el menú «...» (Más > Configuración avanzada > Restablecer Zodl) y luego restaura con la altura anterior. El artículo de soporte de ZODL sobre volver a escanear una cuenta Keystone sigue estos pasos ([ZODL soporte](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)).
- **Keystone con ZODL.** Si conectas una Keystone que ya tiene ZEC a una nueva instalación de ZODL, ZODL solo muestra los fondos de Keystone desde el momento de la conexión. El mismo artículo recomienda esta solución: restablece, restaura con una altura de cumpleaños lo bastante baja para la fecha en que empezaste a depositar en Keystone, activa el modo avión del teléfono inmediatamente, conecta la Keystone, luego desactiva el modo avión y deja que se sincronice.
- **Zkool.** Cambia la altura de cumpleaños en la página de edición de la cuenta. Zkool entonces borra los datos de sincronización de la cuenta y vuelve a sincronizar desde la nueva altura, sin que pierdas tus fondos ([Zkool documentación](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `rescan` borra los datos de la cadena y vuelve a sincronizar desde la altura de cumpleaños guardada. Para usar una altura anterior, restaura en un `--data-dir` nuevo con un `--birthday` inferior, ya que la restauración falla si el directorio ya contiene una billetera ([zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)).

## Cómo migrar una billetera zcashd a Zallet

Cuando Zallet migra una billetera zcashd, estima la altura de cumpleaños a partir de las propias transacciones de la billetera. El libro de Zallet advierte que, si zebrad no se ha sincronizado más allá de los bloques que contienen esas transacciones, en algunos casos la migración puede elegir una altura de cumpleaños posterior al historial de la billetera sin mostrar ningún error; por ejemplo, cuando la actividad más antigua es anterior a Overwinter. Deja que zebrad llegue a la punta de la cadena antes de migrar ([Zallet libro](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)). La [guía de migración](../guides/migration-guide-zcashd-to-zebrad-zallet) explica el resto del proceso.

## Cómo guardar la altura junto con tu copia de seguridad

- Anota la altura de cumpleaños junto a tu frase de recuperación y el nombre de la aplicación de billetera. ZODL trata las 24 palabras y la altura del bloque como una sola copia de seguridad.
- Si añades cuentas más adelante, anota la altura de cumpleaños de cada una. Zallet registra una por cuenta y Zkool conserva una por cuenta.
- La altura de cumpleaños es solo un número de bloque. No permite gastar ni revelar nada; como mucho, indica cuándo se creó la billetera. Sin embargo, se necesita para restaurarla, así que guárdala junto con la frase.

## Errores comunes

- Restaurar una billetera antigua sin introducir una altura de cumpleaños. Por ejemplo, Zkool usa la altura actual si restauras y dejas el campo vacío (primero te pide que lo confirmes), por lo que se omitiría todo lo anterior.
- Estimar la altura de cumpleaños a partir de una fecha y redondear en la dirección equivocada. Redondea siempre hacia un bloque anterior, nunca hacia uno posterior.
- Suponer que un saldo de cero después de restaurar significa que los fondos han desaparecido. Comprueba primero la altura de cumpleaños.
- Empezar desde el bloque 0 o desde Sapling en un teléfono cuando sabes aproximadamente cuándo empezaste. Funciona, pero la sincronización puede tardar mucho más de lo necesario.
- Anotar la frase de recuperación, pero no la altura de cumpleaños.

## Glosario

| Término | Significado sencillo |
|---|---|
| Birthday height | Bloque desde el que una billetera empieza a escanear; debe ser igual o inferior al de la primera transacción de la billetera |
| Block height | Número de un bloque de la cadena, contado desde el bloque génesis, que es el bloque 0 |
| Trial decryption | Intentar descifrar cada salida blindada con tus claves para ver cuáles son tuyas |
| Rescan | Borrar los datos sincronizados de una billetera y volver a escanear la cadena desde una altura elegida |
| Note commitment tree | Registro on-chain de las notas blindadas; la billetera necesita su estado para demostrar, al gastar, que existe una nota |

## Preguntas frecuentes

¿La altura de cumpleaños forma parte de mi frase de recuperación? No. Una frase BIP 39 codifica solo datos aleatorios y una suma de comprobación. Anota la altura de cumpleaños por separado.

Restauré mi billetera y el saldo es cero. ¿He perdido los fondos? No necesariamente. Si la altura de cumpleaños que introdujiste es posterior a los pagos que recibiste, la billetera nunca escaneó esos bloques. Restaura o vuelve a escanear desde una altura anterior, tal como se describe arriba.

¿Una billetera de solo consulta también necesita una altura de cumpleaños? Sí. Zkool pide una altura de cumpleaños al restaurar una cuenta desde una clave, y zingo-cli necesita `--birthday` con `--viewkey`. Consulta [Claves de visualización](../zcash-tech/viewing-keys).

¿Hay algún problema si mi altura de cumpleaños es demasiado baja? Solo afecta al tiempo y al uso de datos. No se pierde nada.

¿Alguien puede usar mi altura de cumpleaños en mi contra? Por sí sola, es solo un número de bloque. No da acceso a los fondos ni a las transacciones; como mucho, indica cuándo empezaste a usar la billetera.

## Comprueba lo que has aprendido

Restauras una billetera que empezaste a usar en marzo de 2024 e introduces la altura NU6, 2,726,400, como altura de cumpleaños. ¿Qué verás?

<details>
<summary>Respuesta</summary>

NU6 se activó en noviembre de 2024, después de tus primeros pagos, así que no aparecerá en el saldo ni en el historial nada de lo recibido antes del bloque 2,726,400. La altura NU5, 1,687,104 (mayo de 2022), habría sido una opción segura. Vuelve a restaurar con esa altura u otra anterior a marzo de 2024.
</details>

### Recursos

- [ZIP 326: NU6.3 Consequences for Wallets](https://zips.z.cash/zip-0326), la definición de altura de cumpleaños y las reglas de escaneo de los pools Orchard y Ironwood (borrador)
- [ZIP 307: Light Client Protocol for Payment Detection](https://zips.z.cash/zip-0307)
- [ZIP 32: Shielded Hierarchical Deterministic Wallets](https://zips.z.cash/zip-0032)
- [BIP 39: Mnemonic code for generating deterministic keys](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [ZODL soporte: Cómo hacer una copia de seguridad de tu frase de recuperación de Zodl](https://support.zodl.com/article/12-backing-up-zodl)
- [ZODL soporte: Cómo recuperar tu billetera Zodl](https://support.zodl.com/article/13-recovering-your-zodl-wallet)
- [ZODL soporte: Cómo volver a escanear una billetera Keystone existente](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)
- [Zkool documentación: Account Manager](https://hhanh00.github.io/zkool2/guide/accounts.html) y [Editar una cuenta](https://hhanh00.github.io/zkool2/recipe/account.html)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)
- [Zallet libro: Copia de seguridad](https://zcash.github.io/zallet/guide/backup.html) y [Migración de una billetera zcashd](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)
- [`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html) en zcash_client_backend
- Alturas de activación: [ZIP 205](https://zips.z.cash/zip-0205), [ZIP 251](https://zips.z.cash/zip-0251), [ZIP 252](https://zips.z.cash/zip-0252), [ZIP 253](https://zips.z.cash/zip-0253), [ZIP 255](https://zips.z.cash/zip-0255), [ZIP 258](https://zips.z.cash/zip-0258), [ZIP 259](https://zips.z.cash/zip-0259)
- [Wallet Birthday tool](https://zechub.wiki/tools?tool=wallet-birthday) en la wiki de ZecHub

### Ver también

[Zcash Sincronización de la billetera](../zcash-tech/zcash-wallet-syncing)

[Recuperación de fondos](../using-zcash/recovering-funds)

[Frases semilla mnemotécnicas](../zero-to-zero-knowledge/mnemonic-seed-phrases)

[Claves de visualización](../zcash-tech/viewing-keys)

[Actualizaciones de red](../start-here/network-upgrades)

[Billeteras](../using-zcash/wallets)

[Herramienta Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday)
