<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Guía de usuario de Keystone Zodl (antes Zashi)

> Mantén ZEC blindado en almacenamiento en frío: empareja una hardware wallet Keystone con la aplicación Zodl (antes Zashi, cambió de marca en febrero de 2026) y firma transacciones mediante códigos QR.

## Resumen

* Keystone 3 Pro (o Keystone 3) con el firmware Cypherpunk funciona como dispositivo de firma aislado de la red para Zodl, por lo que ZEC blindado puede permanecer en almacenamiento en frío.
* Desde la actualización NU7 (5 de noviembre de 2026), Keystone necesita el firmware **3.2.2 o posterior** para firmar transacciones Zcash. Si lo configuraste antes de esa fecha, actualiza el dispositivo antes de tu próximo envío.
* Antes de empezar: batería por encima del 20 %, el cable USB (o una tarjeta MicroSD FAT32) para las actualizaciones del firmware y la aplicación Zodl en tu teléfono.
* Verifica primero el dispositivo en el sitio web de Keystone. Así comprobarás que no haya sido manipulado durante el transporte.
* Crea la billetera en Keystone y anota la frase semilla de 24 palabras sin conexión. Nunca se introduce en Zodl.
* Conéctala: en Keystone, toca «...» > Connect Software Wallet > Zodl; luego, en Zodl, toca Connect Hardware Wallet y escanea el código QR.
* Zodl prepara cada transacción; tú la apruebas y firmas en la pantalla de Keystone escaneando códigos QR de un dispositivo al otro.

## Explicación general

Una hardware wallet guarda tus claves de gasto en un dispositivo separado que nunca se conecta a Internet. Keystone está aislado de la red: se comunica con tu teléfono únicamente mediante códigos QR, no por Bluetooth ni USB.

En esta configuración, Zodl es el lado de «consulta». Se sincroniza con la red Zcash, muestra tu saldo blindado y prepara las transacciones. Keystone guarda la frase semilla y firma. Un teléfono comprometido puede ver tu saldo, pero no puede mover fondos sin que lo apruebes en Keystone.

Actualizar la aplicación del teléfono no basta después de una actualización de red: Keystone también firma para una actualización específica. Tras la activación de NU7 el 5 de noviembre de 2026, algunos usuarios informaron que Keystone ya no podía firmar transacciones Zcash ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). El firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 de noviembre de 2026, Web3 y Cypherpunk) solucionó el problema al trasladar el código Zcash del dispositivo a las bibliotecas de la versión NU7. Desde la versión 3.1.4 (octubre de 2026), el firmware Cypherpunk también ofrece verificación de direcciones blindadas Zcash: el dispositivo comprueba si una dirección unificada pertenece a su propia billetera.

Los pasos siguientes explican cómo preparar y verificar el dispositivo, actualizar el firmware, crear la billetera y conectarla a Zodl.

## Descripción general

Twitter Guía:  => [Zodl (anteriormente Zashi) x Keystone Integración de hardware wallet Twitter Guía](https://x.com/zashi_app/status/1869793574880973144)

Esta integración supone un gran avance en la facilidad de uso de Zcash, ya que permite mantener ZEC blindado en almacenamiento en frío. En el pasado, la comunidad Zcash sufrió contratiempos con otras plataformas de hardware wallet, pero Keystone se convirtió en un colaborador dispuesto a ampliar los límites e innovar junto con Electric Coin Company. El equipo Keystone recibió una subvención ZCG para financiar su parte del trabajo.

## Tutorial de Keystone X Zodl

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="Keystone X Zodl Tutorial"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## Preparación
[Pide y recibe tu Keystone 3 Pro o Keystone 3](https://keyst.one) 

Nivel de batería: Asegúrate de que la batería de tu dispositivo keystone tenga más del 20 % de carga.

Cable USB o tarjeta SD:

- Cable USB para actualizar el firmware (incluido).
- Tarjeta MicroSD (de menos de 1 TB) para las actualizaciones (se compra por separado).

Acceso al sitio web oficial de Keystone para verificar y actualizar el firmware.

Configura la aplicación Zodl en tu dispositivo móvil.

## [Guía paso a paso (dispositivo Keystone)](https://keyst.one/get-started) 


**Elige tu idioma**

- **Verificación del dispositivo (mediante QR):** Verificar el dispositivo es fundamental para detectar una posible manipulación durante el transporte, prevenir ataques a la cadena de suministro y garantizar la seguridad del firmware instalado.
  - Visita la página de verificación del dispositivo en el sitio web de Keystone.
  - Haz clic en Scan QR Code en el sitio web oficial.
  - Usa la cámara de Keystone para escanear el código QR que aparece en el sitio web.
  - Aparecerá un código de verificación en la pantalla de Keystone.
  - Introduce ese código en el sitio web para completar el proceso de verificación.

- **Actualización del firmware:**
  - Para Zcash, instala la versión 3.2.2 o posterior. Las versiones anteriores del firmware no pueden firmar transacciones desde NU7 (consulta la información anterior).
  - Actualización mediante tarjeta MicroSD
    - Asegúrate de que la billetera Keystone tenga al menos un 20 % de batería.
    - Inserta la tarjeta SD en tu computadora y formatéala como FAT32.
    - Descarga la versión más reciente del firmware de Cypherpunk desde la página de actualización del firmware de [Keystone](https://keyst.one/firmware) y guarda el archivo keystone3.bin en la raíz de la tarjeta MicroSD.
    - Inserta en la billetera Keystone la tarjeta SD que contiene el firmware.
    - Abre la opción «Upgrade» en la billetera Keystone y sigue las instrucciones en pantalla para iniciar el proceso de actualización.
  - **Actualización mediante cable USB**
    - Si tu versión del firmware es anterior a la 1.0.4, primero tendrás que realizar la actualización inicial con una tarjeta MicroSD para poder continuar con las actualizaciones por USB.
    - Asegúrate de que la billetera Keystone tenga al menos un 20 % de batería.
    - Toca via USB y conecta la billetera Keystone a tu computadora con el cable USB. Toca [Approve] para permitir el acceso USB a tu billetera Keystone; de lo contrario, quizá solo permita cargarla.
    - Abre el navegador de tu computadora y ve a la página de actualización del firmware de [Keystone](https://keyst.one/firmware)
    - En la página de actualización, haz clic en el botón Install Update y sigue las instrucciones para instalar el firmware más reciente.
- **Crea una billetera:**
    - Contraseña segura: Elige un PIN o una contraseña segura para proteger tu billetera.
    - Ponle un nombre a tu billetera (opcional): Puedes asignarle un nombre para identificarla fácilmente o saltarte este paso.
    - Selecciona Create New Wallet si estás configurando una billetera por primera vez.
    - Tu dispositivo generará una frase semilla de 24 palabras.
    - Anota la frase semilla y guárdala en un lugar seguro.
    - Confirma la frase semilla verificando que las palabras estén en el orden correcto, tal como aparecen en la pantalla.
- **Conecta las billeteras Zodl + Keystone:**
    - En el dispositivo Keystone: Toca … en la página principal.
    - Toca Connect Software Wallet y elige Zodl. Aparecerá el código QR para conectarse a Zodl.
    - En la aplicación de Zodl: Toca el menú desplegable Zodl (en la esquina superior izquierda de la pantalla).
    - Toca Connect Hardware Wallet.
    - Toca Ready to Scan.
    - Escanea el código QR que aparece en el dispositivo Keystone.
    - En la aplicación de Zodl: Confirma la cuenta de la billetera Keystone tocando la cuenta que aparece.
    - Toca Connect en la parte inferior de la pantalla.


## Ayuda adicional

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="Connect Keystone Hardware Wallet to Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="Sign an Outgoing Transaction with Keystone"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
