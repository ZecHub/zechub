<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Guía del usuario de Keystone Zodl (antes Zashi)

> Mantén ZEC blindados en almacenamiento en frío: empareja un hardware wallet Keystone con la aplicación Zodl (antes Zashi, con nueva marca desde febrero de 2026) y firma las transacciones mediante códigos QR.

## En resumen

* Keystone 3 Pro (o Keystone 3) con el firmware Cypherpunk funciona como dispositivo de firma aislado de la red para Zodl, de modo que ZEC blindados pueden permanecer en almacenamiento en frío.
* Desde la actualización NU7 (5 de noviembre de 2026), Keystone necesita el firmware **3.2.2 o posterior** para firmar transacciones Zcash. Si lo configuraste antes de esa fecha, actualiza el dispositivo antes de tu próximo envío.
* Antes de empezar: batería por encima del 20 %, el cable USB (o una tarjeta MicroSD FAT32) para actualizar el firmware y la aplicación Zodl en tu teléfono.
* Verifica primero el dispositivo en el sitio web de Keystone. Así comprobarás que no fue manipulado durante el transporte.
* Crea la billetera en el dispositivo Keystone y anota fuera de línea la frase semilla de 24 palabras. Nunca se introduce en Zodl.
* Conéctala: en Keystone, toca «...» > Conectar billetera de software > Zodl; luego, en Zodl, toca Conectar hardware wallet y escanea el código QR.
* Zodl prepara cada transacción; apruébala y fírmala en la pantalla de Keystone, escaneando códigos QR en ambos sentidos.

## Explicación principal

Una hardware wallet mantiene tus claves de gasto en un dispositivo separado que nunca se conecta a internet. Keystone está aislado de la red: se comunica con tu teléfono solo mediante códigos QR, no por Bluetooth ni USB.

En esta configuración, Zodl es el lado de «observación». Se sincroniza con la red Zcash, muestra tu saldo blindado y prepara transacciones. Keystone guarda la frase semilla y firma. Un teléfono comprometido puede ver tu saldo, pero no puede mover fondos sin aprobación en Keystone.

Actualizar la aplicación del teléfono no basta después de una actualización de red: Keystone también firma para una actualización específica. Tras la activación de NU7 el 5 de noviembre de 2026, los usuarios informaron de que sus Keystone ya no podían firmar transacciones Zcash ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). El firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 de noviembre de 2026, Web3 y Cypherpunk) solucionó este problema trasladando el código Zcash del dispositivo a las bibliotecas de la versión NU7. El firmware Cypherpunk también cuenta con verificación de direcciones blindadas de Zcash desde la versión 3.1.4 (octubre de 2026): el dispositivo comprueba si una dirección unificada pertenece a su propia billetera.

Los pasos siguientes explican cómo preparar el dispositivo, verificarlo, actualizar el firmware, crear la billetera y conectarla a Zodl.

## Descripción general

Guía de Twitter:  => Guía de integración de hardware wallet [Zodl (antes Zashi) x Keystone Twitter](https://x.com/zashi_app/status/1869793574880973144) 

Esta integración representa una evolución importante en la facilidad de uso de Zcash, ya que permite el almacenamiento en frío de ZEC blindados. La comunidad de Zcash ha sufrido contratiempos con otras plataformas de hardware wallet en el pasado, pero Keystone se convirtió en un colaborador dispuesto a superar los límites e innovar junto con Electric Coin Company. El equipo de Keystone recibió una subvención ZCG para financiar su parte del trabajo.

## Tutorial de Keystone X Zodl

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="Tutorial de Keystone X Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## Preparación
[Pide y recibe tu Keystone 3 Pro o Keystone 3](https://keyst.one) 

Nivel de batería: Asegúrate de que tu dispositivo Keystone tenga más del 20 % de batería.

Cable USB o tarjeta SD:

- Cable USB para actualizar el firmware (incluido).
- Tarjeta Micro SD (de menos de 1 TB) para actualizaciones (se compra por separado).

Acceso al sitio web oficial de Keystone para la verificación y la actualización del firmware.

Configura la aplicación Zodl en tu dispositivo móvil.

## Guía paso a paso de [(dispositivo Keystone)](https://keyst.one/get-started) 


**Elige tu idioma**

- **Verificación del dispositivo (mediante QR):** La verificación del dispositivo es fundamental para detectar posibles manipulaciones durante el transporte, prevenir ataques a la cadena de suministro y garantizar la seguridad del firmware instalado.
  - Visita la página de verificación del dispositivo en el sitio web de Keystone.
  - Haz clic en «Escanear código QR» en el sitio web oficial.
  - Usa la cámara de tu Keystone para escanear el código QR que aparece en el sitio web.
  - Aparecerá un código de verificación en la pantalla de tu Keystone.
  - Introduce este código en el sitio web para completar el proceso de verificación.

- **Actualización de firmware:**
  - Para Zcash, instala la versión 3.2.2 o posterior. Las versiones anteriores de firmware no pueden firmar transacciones desde NU7 (consulta arriba).
  - Actualización mediante tarjeta MicroSD
    - Asegúrate de que tu billetera Keystone tenga al menos un 20% de batería.
    - Inserta la tarjeta SD en tu ordenador y formatéala como FAT32.
    - Descarga la versión más reciente del firmware Cypherpunk desde la página de actualización de firmware de [Keystone](https://keyst.one/firmware) y guarda el archivo keystone3.bin en la raíz de tu tarjeta MicroSD.
    - Coloca la tarjeta SD con el firmware en tu billetera Keystone.
    - Accede a la opción «Upgrade» en tu billetera Keystone y sigue las instrucciones en pantalla para iniciar el proceso de actualización.
  - **Actualización mediante cable USB**
    - Si tu versión de firmware es anterior a la 1.0.4, deberás realizar la actualización inicial mediante una tarjeta MicroSD antes de poder continuar con las actualizaciones por USB.
    - Asegúrate de que tu billetera Keystone tenga al menos un 20% de batería.
    - Pulsa «via USB» y utiliza el cable USB para conectar tu billetera Keystone a tu ordenador. Pulsa [Aprobar] para conceder acceso USB a tu billetera Keystone, ya que de lo contrario podría permitir únicamente la carga.
    - Abre el navegador web de tu ordenador y ve a la página de actualización de firmware de [Keystone](https://keyst.one/firmware)
    - En la página de actualización, haz clic en el botón «Install Update» y sigue las instrucciones proporcionadas para instalar el firmware más reciente.
- **Crear billetera:**
    - Contraseña segura: Elige un PIN o contraseña sólidos para proteger tu billetera.
    - Nombra tu billetera (opcional): Si lo deseas, asigna un nombre a tu billetera para identificarla fácilmente u omite este paso.
    - Selecciona «Create New Wallet» si estás configurando una billetera por primera vez.
    - Tu dispositivo generará una frase semilla de 24 palabras.
    - Anota esta frase semilla y guárdala de forma segura.
    - Confirma la frase semilla verificando las palabras en el orden correcto que se muestra en pantalla.
- **Conectar la billetera Zodl + Keystone:**
    - En el dispositivo Keystone: Pulsa … en la página principal.
    - Pulsa «Connect Software Wallet» y elige Zodl. Aparecerá el código QR para conectarte a Zodl.
    - En la aplicación Zodl: Pulsa el menú desplegable Zodl (en la parte superior izquierda de la pantalla).
    - Pulsa «Connect Hardware Wallet».
    - Pulsa «Ready to Scan».
    - Escanea el código QR mostrado en el dispositivo Keystone.
    - En la aplicación Zodl: Confirma la cuenta de la billetera Keystone pulsando la cuenta mostrada.
    - Pulsa «Connect» en la parte inferior de la pantalla.

## Ayuda adicional

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="Conecta hardware wallet Keystone a Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="Firma una transacción saliente con Keystone"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
