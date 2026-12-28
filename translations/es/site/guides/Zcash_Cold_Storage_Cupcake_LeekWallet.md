# Zcash almacenamiento en frío con Cupcake y LeekWallet

## En resumen

- Usa un teléfono dedicado sin conexión con Cupcake y un segundo dispositivo con Cake Wallet para una configuración que solo use códigos QR.
- Configura LeekWallet Zcash como proyecto de testnet. La aplicación complementaria Android se empareja por USB o Bluetooth y ofrece firma experimental mediante QR.
- Guarda las palabras de recuperación sin conexión y practica restaurar la billetera antes de confiar en cualquiera de las dos configuraciones.

El almacenamiento en frío mantiene en un dispositivo separado las claves que permiten gastar tus ZEC. Una billetera en línea consulta tu saldo y prepara las transacciones. Revisas y apruebas cada gasto en el firmante antes de que la billetera en línea pueda transmitirlo.

| Firmante | Aplicación complementaria en línea | Qué configuración usar |
| --- | --- | --- |
| Cupcake en un teléfono Android dedicado o un iPhone | Cake Wallet en Android, iPhone o iPad | Una configuración que solo use códigos QR, con un teléfono adicional. Requiere Cupcake 1.2.0 y Cake Wallet 6.5.4 o versiones posteriores. [Versiones compatibles](https://docs.cakewallet.com/cupcake/zcash) |
| LeekWallet Zcash en una placa CAM ESP32-S3 | La bifurcación de Android del proyecto, LeekWallet Zcash | Una versión experimental para aprender y usar en testnet. La configuración documentada se empareja por USB o Bluetooth antes de probar la firma mediante QR. |

La aplicación complementaria recibe una clave de visualización para encontrar tus transacciones y generar direcciones de recepción. Cualquiera que obtenga esa clave puede conocer la actividad de tu billetera. Comparte una dirección de recepción con quien te pague. Mantén en privado el código QR de emparejamiento y la clave de visualización. [Zcash claves de visualización unificadas](https://zips.z.cash/zip-0316)

## Configurar Cupcake

### Crear la billetera en el teléfono sin conexión

1. Instala Cupcake desde el sitio oficial en un teléfono dedicado que tenga una cámara funcional y un sistema operativo compatible. Instala Cake Wallet en otro dispositivo. Cuando Cupcake esté instalado, quita la SIM del firmante si tiene una, activa el modo avión y comprueba que el wifi y Bluetooth estén desactivados. A partir de este momento, mantén el teléfono sin conexión. [Cupcake descargas](https://cupcakewallet.com/) · [Cake Wallet versiones](https://github.com/cake-tech/cake_wallet/releases)
2. En Cupcake, selecciona **Zcash (ZEC)** y elige **Crear billetera nueva**. Configura un PIN o una contraseña y anota en orden las palabras de recuperación 12 que aparecen en pantalla. Completa la verificación de la copia de seguridad de la aplicación. Guarda las palabras sin conexión en un lugar seguro. Una foto, una nota en la nube o una copia en un chat pondrían tus claves de gasto en un sistema en línea. [Cupcake configuración](https://docs.cakewallet.com/cupcake/getting-started)
3. Deja desactivada la opción de frase de contraseña de la semilla, salvo que tengas un plan para respaldarla y recuperarla. Si la activas, necesitarás la frase de contraseña exacta, incluidas las mayúsculas y minúsculas, además de las palabras, para recuperar la billetera. El PIN del dispositivo desbloquea la aplicación. Anota junto con la información de recuperación la fecha aproximada de creación para poder indicar más adelante una fecha de escaneo adecuada. [Cupcake opciones de Zcash](https://docs.cakewallet.com/cupcake/zcash)

### Vincular Cake Wallet y recibir ZEC

1. En el menú de Cupcake, abre **Vincular con Cake Wallet**. En el dispositivo en línea, ve a **Billeteras → Restaurar billetera → Aplicación Cupcake** y escanea directamente desde el teléfono sin conexión el código QR de emparejamiento. Esto importa la clave de visualización. Introduce las palabras de recuperación únicamente en el firmante sin conexión. [Cupcake pasos de emparejamiento](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
2. Configura la fecha de restauración unos días antes de crear la billetera. Si restauraste una billetera existente en Cupcake, elige una fecha anterior a su primera transacción. Si la fecha es demasiado reciente, se podrían omitir fondos más antiguos. Dejar la altura en cero hará que el proceso tarde mucho más. Deja que Cake Wallet se sincronice. [Cupcake fecha de escaneo](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
3. Abre **Recibir** en la cuenta emparejada de Cupcake en Cake Wallet. Usa **Blindada** si quien envía puede operar con direcciones Ironwood. Usa **Unificada** si quien envía necesita la opción blindada compatible y confirma que su billetera puede enviar fondos a esa dirección. **Pública** es una dirección transparente. Antes de enviar, compara en la aplicación de envío la dirección de destino completa con la dirección de la cuenta emparejada. Empieza con un depósito pequeño que puedas permitirte gastar en una prueba y espera la confirmación. [Cupcake tipos de dirección](https://docs.cakewallet.com/cupcake/zcash#receive-zec)

### Enviar una cantidad de prueba

1. Cuando Cake Wallet termine de sincronizarse, prepara un envío pequeño a una dirección que controles. Comprueba la dirección, el monto y la tarifa de red. La confirmación del envío en Cake Wallet abre un código QR animado para que Cupcake lo escanee.
2. Usa el escáner de Cupcake para leer la animación completa. En la pantalla de confirmación de Cupcake, compara el destino con la dirección a la que querías pagar. Revisa el monto y la tarifa antes de firmar. Cancela si algo no coincide.
3. En Cake Wallet, usa **Escanear código QR** para leer la animación firmada de Cupcake. Cake Wallet la transmite al terminar de escanearla. Comprueba la confirmación en Cake Wallet y verifica que los fondos hayan llegado a la billetera receptora. [Cupcake guía para enviar](https://docs.cakewallet.com/cupcake/zcash#send-zec)

Si recibes fondos en una dirección pública, Cake Wallet los muestra por separado. Abre el aviso de fondos no blindados e inicia el proceso para blindarlos. Revisa la transferencia a ti mismo y la tarifa en Cupcake, fírmala y luego escanea la respuesta en Cake Wallet. Espera la confirmación antes de gastar desde el saldo blindado. [Cupcake guía para blindar fondos](https://docs.cakewallet.com/cupcake/zcash#shield-zec-that-arrives-at-a-public-address)

## Configurar un LeekWallet para testnet

LeekWallet es un firmante casero que no ha sido auditado de forma independiente. El firmware `v0.1.0` deja desactivados el cifrado de la memoria flash y el arranque seguro. El acceso físico a la placa puede exponer su memoria flash, y en ese caso el PIN ofrece una protección limitada. Usa una semilla nueva para las pruebas y no guardes tus ahorros en esta versión. Las versiones de octubre de la aplicación complementaria son anteriores a la actualización de red NU7. Antes de probar una transacción on-chain, consulta las notas de compatibilidad para encontrar una aplicación complementaria actualizada. Si solo tienes la versión de octubre, empieza con el simulador. [Estado del proyecto](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#status) · [NU7 notas de compatibilidad](https://github.com/0xOucan/leekwallet-zcash/blob/zecathon/docs/zcash/MAINNET.md#nu7)

### Montar, verificar e inicializar el firmante

1. Para la versión original OLED, usa la placa CAM ESP32-S3-N16R8 con su cámara OV5640 y una pantalla SH1107 de 1.5 pulgadas, 128 × 128 I²C OLED, un codificador rotatorio EC11 y un botón de cancelar. Sigue la tabla de pines correspondiente a la placa exacta y alimenta sus módulos con 3.3 V. Desconecta la placa antes de cambiar el cableado. [OLED cableado de la placa](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/firmware/docs/WIRING-S3CAM.md)
2. Verifica el firmware para esa placa y pantalla. Comprueba la firma en la lista de sumas de verificación de versiones y compara la descarga con su hash firmado. Conecta por USB la placa vacía y sigue las instrucciones de la herramienta de flasheo del proyecto. La imagen de aprovisionamiento borra las billeteras guardadas. Si ya tienes una placa, confirma que tengas una copia de seguridad de recuperación y sigue las instrucciones de actualización para ese modelo exacto. [Guía para verificar versiones](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#verifying-a-download) · [Imágenes de aprovisionamiento y actualización](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#what-a-release-contains)
3. Después de flashear la placa, desconéctala del ordenador. Al usar QR, aliméntala con una fuente independiente. Selecciona **Billetera nueva** en la placa, genera una semilla nueva y anótala sin conexión. Configura un PIN si usas la opción de billetera guardada. Mantén la placa y la aplicación complementaria en testnet durante todo el ejercicio. [Descripción general del firmware](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#what-works)

### Emparejar la aplicación complementaria de testnet y revisar un envío

1. Usa la aplicación Android de 64 bits **LeekWallet Zcash (testnet)** de la bifurcación del proyecto ZODL. La versión preliminar `3.17.0-leek.2` corrige un problema de emparejamiento en `leek.1`. Verifica la aplicación con la información de la versión firmada de la aplicación complementaria. [Android versiones](https://github.com/0xOucan/leekwallet-zcash-android/releases) · [Guía para verificar la aplicación](https://github.com/0xOucan/leekwallet-zcash-android/blob/v3.17.0-leek.2/LEEKWALLET-RELEASE.md)
2. Añade **LeekWallet** como hardware wallet en la aplicación complementaria. Para la configuración, elige un cable USB On-The-Go o Bluetooth; comprueba que los seis dígitos coincidan en ambas pantallas y aprueba el emparejamiento en la placa. La aplicación complementaria importa una cuenta de solo consulta con la altura inicial del escaneo. [Android instrucciones de emparejamiento](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#using-it-with-the-board)
3. En la pantalla Recibir de la billetera vinculada, selecciona **Verificar en el dispositivo** mientras está conectado y compara la dirección que aparece en la placa con la del teléfono. Para probar con una versión compatible con la red, usa monedas de testnet (TAZ). Espera a que la aplicación complementaria termine de sincronizarse. [LeekWallet verificación de recepción](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)
4. Para probar la firma experimental mediante QR, desconecta los datos USB y deja Bluetooth apagado. Desde la cuenta LeekWallet emparejada, prepara un envío de prueba y elige QR en la pantalla de firma. Mantén el teléfono quieto para que la cámara de la placa lea la transacción sin firmar animada. Revisa cada salida en la placa antes de aceptarla. Escanea el código QR de respuesta de la placa con el teléfono. La aplicación complementaria aplica las firmas, demuestra la validez de la transacción y la transmite. Comprueba la billetera receptora de testnet antes de probar otro envío. [LeekWallet flujo de firma](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#how-it-works) · [Android compatibilidad con QR](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)

Si las versiones disponibles no permiten enviar en testnet, explora el flujo con la placa simulada del proyecto y sus claves públicas de prueba. No introduzcas palabras de recuperación reales en simuladores, aplicaciones complementarias ni navegadores. [LeekWallet simulador](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon/firmware/sim)

## Comprobar la recuperación antes de confiar en el almacenamiento en frío

Anota qué firmante y qué red usaste, la fecha o altura del bloque en que se creó la billetera y la cuenta, si el firmante usa varias. En un firmante de repuesto sin conexión, practica la restauración a partir de las palabras y la frase de contraseña opcional. Confirma que restaura la misma cuenta antes de guardar más fondos. Si solo pierdes el dispositivo en línea, vuelve a crear la aplicación complementaria emparejándola de nuevo con el firmante y escaneando desde la fecha original de la billetera. No borres el único firmante que funciona para probar la recuperación.

*Los procedimientos de esta guía se basan en notas de versiones, documentación del proyecto y una revisión del código fuente.*

## Páginas relacionadas

- [Zcash billeteras](/using-zcash/wallets)
- [Firma blindada sin conexión](/zcash-tech/shielded-cold-signing)
