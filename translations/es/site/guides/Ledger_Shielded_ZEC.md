<a href="https://github.com/zechub/zechub/edit/main/site/guides/Ledger_Shielded_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Guía del usuario de Ledger ZEC blindado [Shielded]

> Conserva, recibe y envía ZEC privado (blindado) con tu billetera de hardware Ledger en Ledger Wallet Desktop.

## Resumen [TL;DR]

* Desde el 23 de septiembre de 2026, Ledger Wallet Desktop admite ZEC blindado. Una cuenta de Zcash tiene un saldo transparente y un saldo privado en el pool Ironwood.
* Solo para escritorio por ahora. El soporte móvil se anuncia como «próximamente».
* Necesitas un Nano S Plus, Nano X, Stax o Flex (no el Nano S original), la versión más reciente de Ledger Wallet Desktop (al menos 4.25.0) y la aplicación Zcash 3.12.0 o posterior. Las versiones anteriores no pueden firmar transacciones Zcash desde NU7 (6 de noviembre de 2026), y las versiones de la aplicación anteriores a la 3.12.0 no aceptan el ID de rama NU8 (NU8 se activa en el bloque 3,685,000, el 17 de diciembre de 2026).
* Haz clic una vez en **Activar blindado**: tu Ledger exporta una clave de visualización para que la aplicación de escritorio pueda encontrar tus fondos privados. Las claves de gasto nunca salen del dispositivo.
* Recibe en la dirección privada (u1...) cuando puedas. Mover ZEC de tu saldo transparente al privado funciona, pero vincula ambos.
* Cada envío se revisa y firma en la pantalla de Ledger. Verifica las direcciones allí, carácter por carácter.

## Explicación fundamental [Core Explanation]

Zcash tiene dos tipos de saldo. El saldo ZEC transparente (direcciones t1) funciona como Bitcoin: los importes y las direcciones son públicos. El saldo ZEC blindado se encuentra en un pool blindado, donde el remitente, el destinatario y el importe están cifrados on-chain.

Ledger mantiene tus claves de gasto [spending keys] en el dispositivo de hardware. Para mostrar un saldo privado [private balance], Ledger Wallet Desktop necesita una Full Viewing Key unificada (UFVK). El dispositivo la exporta una vez y la aplicación de escritorio la utiliza para escanear la blockchain en busca de tus notas blindadas [shielded notes]. Una clave de visualización [viewing key] puede ver tu historial blindado, pero no puede gastar, así que trátala como información privada.

Los pasos siguientes abarcan instalar la aplicación [app] Zcash, añadir una cuenta, habilitar el saldo privado [private balance], recibir, blindar [shielding] ZEC transparentes y enviar desde el saldo privado.

## Descripción general

El 23 de septiembre de 2026, Ledger añadió ZEC blindado nativo a Ledger Wallet Desktop. Una cuenta de Zcash ahora contiene un saldo transparente [transparent] y un saldo privado en el pool [pool] de Zcash de Ironwood. Tus claves privadas permanecen en tu Ledger, y cada transacción [transaction] se revisa y firma en el dispositivo.

**Solo para escritorio.** El anuncio de Ledger indica que ZEC blindado está «disponible solo en Ledger Wallet Desktop. La compatibilidad móvil no está disponible actualmente, pero llegará pronto». La aplicación de escritorio muestra el mismo aviso. Verificado el 15 de octubre de 2026.

## Preparación

- Un dispositivo Ledger que ejecute la aplicación Zcash: Nano S Plus, Nano X, Stax o Flex. La aplicación actual de Zcash no está diseñada para el Nano S original.
- La versión más reciente de Ledger Wallet Desktop, como mínimo la 4.25.0, descargada únicamente desde [ledger.com](https://www.ledger.com). ZEC blindado llegó en la versión 4.21, pero la 4.25.0 es la primera que firma usando el ID de rama de consenso de NU7 ([ledger-live#23671](https://github.com/LedgerHQ/ledger-live/pull/23671)). NU7 se activó en el bloque 3.543.405 el 6 de noviembre de 2026. La versión 4.33.0 es la primera cuyo firmante Zcash ([device-signer-kit-zcash 0.12.0](https://github.com/LedgerHQ/device-sdk-ts/blob/main/packages/signer/signer-zcash/CHANGELOG.md)) admite el ID de rama de NU8. Ledger no ha publicado una versión mínima de Desktop para NU8, así que actualiza a la versión más reciente. Las capturas de pantalla de esta guía se hicieron con la versión 4.24.0.
- La aplicación Zcash 3.12.0 o posterior en tu Ledger. La versión 3.10.0 fue la primera que aceptó el ID de rama de consenso de NU7, y la 3.12.0 es la primera que acepta el de NU8 ([app changelog](https://github.com/LedgerHQ/app-zcash/blob/main/CHANGELOG.md)). Esta guía se escribió con la versión 3.9.4.
- Una pequeña cantidad de ZEC para hacer pruebas. Todos los pasos siguientes se realizaron en mainnet con 0,001 ZEC. Cada transacción cuesta una pequeña tarifa de red (0,00015 ZEC en nuestra prueba).
- Tu frase de recuperación de 24 palabras debe permanecer en papel. Nunca la escribas en una computadora ni la compartas.

## Guía paso a paso (Ledger Wallet Desktop)

**1. Instala o actualiza la aplicación Zcash**
- Abre Ledger Wallet, conecta y desbloquea tu Ledger, y abre **Mis Ledger**. Autoriza la conexión en el dispositivo.
- Busca **Zcash** en el catálogo de aplicaciones y, a continuación, haz clic en **Instalar** o en **Actualizar** si ya está instalada.
- Abre la aplicación Zcash en tu Ledger. La pantalla muestra «La aplicación Zcash está lista». Desplázate a la derecha hasta **Información de la aplicación** para comprobar la versión.

**2. Añade una cuenta de Zcash**
- En Ledger Wallet, elige **Añadir cuenta**. En **Seleccionar activo**, busca Zcash y elige **Zcash (ZEC)**, no un token [token] envuelto como Binance-Peg Zcash Token.
- Con la aplicación Zcash abierta en tu Ledger, Ledger Wallet encuentra tu cuenta. Márcala en **Selecciona las cuentas que quieres añadir** y haz clic en **Confirmar**.
- La página de la cuenta muestra **Saldo disponible**, **Saldo transparente** y **Saldo privado**, además de un botón **Activar blindado**.

![Cuenta de Zcash en Ledger Wallet Desktop mostrando el aviso de solo escritorio, los saldos transparente y privado, y el botón Enable shielded](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-01-account-desktop-only.png)

**3. Activa el saldo privado**
- Haz clic en **Activar blindado**. La ventana **Activar saldo privado de Zcash** tiene cuatro pasos: Fecha de inicio, UFVK, Dispositivo y Confirmación.
- **Fecha de inicio:** para una cuenta nueva, mantén la altura de inicio en la fecha de hoy. Marca «Esta cuenta recibió ZEC blindado en el pasado» solo si sabes que fue así, porque escanear desde el bloque [block] 0 puede tardar mucho tiempo.
- **UFVK y dispositivo:** Ledger Wallet solicita a tu Ledger que exporte tu Full Viewing Key unificado completo (UFVK). Lee las pantallas del dispositivo y aprueba. Si ves «Se perdió la conexión con el dispositivo», asegúrate de que la aplicación Zcash esté abierta, aprueba de inmediato y haz clic en **Reintentar**.
- Cuando veas **UFVK importado correctamente**, haz clic en **Iniciar sincronización**. Cuando termine la sincronización, el botón cambia a **Actualizar saldo** con una hora de «Última sincronización».
- La clave de visualización [viewing key] permanece en tu computadora. Puede encontrar tus fondos blindados, pero no puede gastarlos.

![Ventana Enable Zcash private balance mostrando la UFVK importada correctamente y el botón Start sync](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-02-ufvk-imported.png)

**4. Recibe ZEC y verifica ambas direcciones [addresses] en tu Ledger**
- Haz clic en **Recibir** y elige tu cuenta Zcash. Ledger Wallet muestra una **Dirección para Zcash 1** (transparente, comienza con t1) y una **Dirección privada para Zcash 1** (comienza con u1). Las direcciones anteriores siguen siendo válidas.
- Tu Ledger muestra «Verificar direcciones de Zcash», la **Dirección privada** en dos páginas y luego la **Dirección pública**. Compara cada carácter con la pantalla antes de compartir cualquiera de las direcciones y, a continuación, confirma en el dispositivo.
- Prefiere la dirección privada; usa la transparente solo cuando el remitente no admita otra alternativa.

![Ventana de recepción de Ledger Wallet mostrando la dirección transparente y la dirección privada de Zcash 1](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-03-receive-addresses.png)

![Pantallas del dispositivo Ledger: Verify Zcash addresses, dirección privada en dos páginas y luego Public Address](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-04-device-verify-addresses.png)

**5. Mueve ZEC transparente a tu saldo privado**
- Haz clic en **Enviar**. En **Transferencia propia**, elige **Enviar al saldo privado**.
- Introduce una cantidad o usa 25 %, 50 %, 75 % o **Máx.**. Comprueba la tarifa de red y, a continuación, haz clic en **Revisar**.
- En tu Ledger, avanza por: «Revisar transacción para enviar ZEC», «Transferir de dirección pública a privada», la cantidad, la dirección de salida en dos páginas, la tarifa y la altura de expiración. Comprueba que la dirección de salida coincida con tu dirección privada del paso 4 y, a continuación, pulsa ambos botones en **Firmar transacción**.
- Ledger Wallet muestra **Transacción enviada**. En los detalles de la transacción, el tipo indica **Privada (Ironwood)**.
- Ledger Wallet señala que una transferencia propia vincula tus fondos blindados con tu dirección pública. Recibir directamente en tu dirección privada evita esa vinculación.

![Ventana Send ZEC en Ledger Wallet con la opción Self transfer: Send to private balance](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-05-send-to-private-balance.png)

![Pantallas de revisión del dispositivo Ledger para mover ZEC del saldo transparente a la dirección privada, terminando con Sign transaction y Transaction signed](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-06-device-review-shielding.png)

- Después de que se confirme la transacción, el saldo transparente disminuye y el saldo privado aumenta. Los nuevos fondos blindados aparecen como «en maduración» hasta que tengan suficientes confirmaciones para gastarse.

![Cuenta de Zcash tras blindar: saldo transparente reducido, saldo privado aumentado y mostrado como en maduración](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-07-balances-after-shielding.png)

**6. Envía ZEC desde tu saldo privado**
- Una vez que el saldo privado pueda gastarse, haz clic en **Enviar** y configura **Transferir desde** como **Saldo privado**.
- Pega la dirección del destinatario e introduce la cantidad. Puedes añadir un **Memo (opcional)** cifrado [encrypted] de hasta 512 bytes, que solo el destinatario puede leer.
- Revisa el destinatario, la cantidad y la tarifa en tu Ledger y, a continuación, pulsa ambos botones en **Firmar transacción**.

![Transacción enviada desde el saldo privado en los detalles de transacción de Ledger Wallet](https://raw.githubusercontent.com/ZecHub/zechub/main/site/guides/assets/ledger-zec-08-private-send.png)

## Información útil

- ZEC blindado en Ledger solo está disponible para escritorio por ahora (verificado el 15 de octubre de 2026).
- El saldo privado de Ledger Wallet utiliza el pool de Ironwood.
- Ledger indica que puedes compartir acceso de solo lectura a tu historial de transacciones con un asesor fiscal. Cualquier persona con tus claves de visualización puede ver tu historial blindado, así que compártelo solo de forma intencionada.
- Las pantallas del dispositivo de esta guía se capturaron con el emulador Speculos de Ledger (Nano S Plus), ejecutando la aplicación Zcash 3.9.4, conectada a Ledger Wallet Desktop 4.24.0 en la mainnet de Zcash. Un Ledger físico ejecuta la misma aplicación y muestra las mismas pantallas. Ambas versiones son anteriores a NU7, así que instala las versiones indicadas en «Preparación».

## Ayuda adicional

- [Novedades en Ledger Wallet: Compatibilidad nativa con Zcash blindado](https://www.ledger.com/blog-native-shielded-zcash-support) (anuncio de Ledger)
- [Ledger Centro de ayuda](https://support.ledger.com)
- [Página de billeteras [wallets] de ZecHub](/using-zcash/wallets)
- [Pools blindados](/using-zcash/shielded-pools) y [Claves de visualización](/zcash-tech/viewing-keys) en ZecHub
- Otra opción de hardware wallet: la [Keystone Guía del usuario de Zashi](/guides/keystone-zashi)
