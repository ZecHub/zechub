[![Editar página](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/2FA_Hardware_Devices.md)

# Dispositivos de hardware para 2FA

La seguridad y la privacidad de los datos son preocupaciones fundamentales tanto para las personas como para las empresas. Los ciberataques y las filtraciones de datos son cada vez más comunes, y es esencial tomar medidas proactivas para proteger los datos confidenciales y mantener la privacidad. Una de esas medidas es usar llaves de seguridad de hardware, que proporcionan una capa adicional de protección para resguardar tus dispositivos y datos.

## Qué es una llave de hardware

Una llave de seguridad de hardware es un dispositivo físico que se usa para la autenticación de dos factores (2FA) y proteger tus cuentas y dispositivos. Funciona junto con tu nombre de usuario y contraseña para garantizar que solo los usuarios autorizados puedan acceder a tus cuentas y datos.

Se presentan en distintos formatos, como memorias USB, tarjetas NFC o dispositivos Bluetooth.

![Ejemplo de clave de seguridad de hardware](/content-images/1dff66a4-d8e6-483f-9a1e-065d3974d665-a4c6c73e00.webp)

## Cómo funciona

Debes habilitar la 2FA mediante llaves de seguridad de hardware en el sitio web o la plataforma que admita esta tecnología, por ejemplo, los exchanges Binance y Coinbase.

Con llaves de seguridad de hardware como la YubiKey, solo tienes que conectar la llave al puerto USB o Type-C de tu computadora de escritorio/portátil o teléfono inteligente, y la llave completa la verificación por ti.

## Por qué usar una

Cuando se usa con FIDO U2F o FIDO2/WebAuthn, una llave de seguridad de hardware autentica firmando un desafío nuevo, en vez de generar un código que tengas que escribir. El servicio conserva una clave pública, mientras que la clave privada permanece en el autenticador. Las credenciales están vinculadas al servicio, y el navegador comprueba la identidad de la parte que confía para resistir el phishing. Estas ventajas describen la autenticación FIDO, no todos los métodos que puede admitir una llave multiprotocolo. Comprueba que el servicio, el navegador, el dispositivo y el tipo de conexión admitan el método que quieres usar. Consulta [Introducción de Yubico a WebAuthn](https://developers.yubico.com/WebAuthn/) y [Guía para desarrolladores de FIDO2/WebAuthn](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/).

## Antes de comprar

### Compatibilidad

No, las llaves de seguridad de hardware se presentan en muchos formatos y podrían no ser compatibles con todos los dispositivos y sistemas operativos. Antes de comprar una llave, asegúrate de que sea compatible con tu dispositivo y sistema operativo.

![Factores de forma de las llaves de seguridad de hardware](/content-images/a830c435-ad20-4183-b381-475afe1089b3-5537cd7388.webp)

### Una llave, muchas cuentas

Sí, puedes usar una sola llave de seguridad de hardware para proteger varias cuentas en distintos sitios web y servicios.

### Si pierdes la llave

Si pierdes la llave de seguridad de hardware, corres el riesgo de que bloqueen tus cuentas. Se recomienda tener una llave de respaldo o un método de autenticación alternativo para evitar esta situación.

## Comparación de tres llaves

Aquí tienes algunos ejemplos de hardware para 2FA disponibles en el mercado.

| Llave | Conexión | Estándares | Conviene saber |
| --- | --- | --- | --- |
| Yubico YubiKey 5 NFC | USB-A (USB-C con adaptador) o NFC | FIDO U2F y muchos servicios | Compacta, resistente e impermeable |
| Thetis Fido U2F | USB, diseño plegable | FIDO Solo U2F | La mejor relación calidad-precio; no admite Bluetooth, UAF ni OTP |
| CryptoTrust OnlyKey | USB con teclado integrado | FIDO2 U2F, Yubico OTP, TOTP | Almacena 24 cuentas OTP, contraseñas y nombres de usuario; la interfaz es poco práctica |

### Yubico YubiKey 5 NFC

![Yubico YubiKey 5 NFC](/content-images/bf1ac95e-7277-4559-b5ef-63117b66971b-3aa542aba7.webp)

Fabricada por Yubico, codesarrolladora del estándar abierto de autenticación FIDO U2F que utilizan muchas llaves de seguridad, la YubiKey 5 NFC está en buenas manos para proteger tus dispositivos. Como su nombre indica, funciona mediante USB A (o USB C con un adaptador) o NFC.

Ofrece compatibilidad inmediata con muchos servicios, entre ellos Google Chrome, Facebook, Dropbox, LastPass, 1Password y otros. La YubiKey 5 es compacta, resistente y ligera, e incluso es impermeable.

Puedes configurar la YubiKey como segundo factor U2F sin problemas siguiendo las instrucciones del servicio e insertando la llave en la ranura USB cuando se te solicite. Al tocar o presionar el círculo dorado de la llave, esta quedará registrada. Así, la próxima vez que inicies sesión, solo tienes que introducir la contraseña, conectar la llave y tocarla.

### Llave de seguridad Thetis Fido U2F

![Llave de seguridad U2F FIDO de Thetis](/content-images/b83e42e5-bba6-4175-ad6c-d64972ef54ef-a2ef17a10d.webp)

Si buscas una llave de seguridad con la mejor relación calidad-precio, deberías considerar este modelo de Thetis. No tiene Bluetooth integrado (está disponible en un modelo más caro) y solo admite el estándar FIDO U2F, por lo que no es compatible con UAF ni OTP. Sin embargo, te permitirá acceder de forma segura a sitios web si usas Chrome u Opera como navegador en Windows, macOS o Linux.

Esta asequible llave de seguridad cuenta con un práctico diseño plegable y una carcasa de aluminio giratoria que evita que el conector quede expuesto a posibles daños durante el transporte. Está disponible en tres atractivos colores: negro, dorado y plateado.

La carcasa de plástico parece sólida y relativamente resistente, pero conviene evitar guardarla junto a objetos pesados en el bolso. El orificio de la llave no es lo bastante grande, así que tendrás pocas opciones para engancharle llaveros o cordones.

### CryptoTrust OnlyKey

![CryptoTrust OnlyKey](/content-images/13be6ecc-227e-498c-8a36-6d52c023cd78-06e3e924dc.webp)

Como su nombre indica, OnlyKey tiene algunas funciones útiles de las que carecen sus competidoras. Gracias a un teclado integrado que puede eludir los registradores de pulsaciones que logran instalarse en las computadoras, puede mantener seguras las cuentas en línea si una computadora o un sitio web se ven comprometidos. Admite varios métodos de 2FA, entre ellos FIDO 2 U2F, Yubico OTP y TOTP.

Aunque no es el mejor gestor de contraseñas para usos generales, OnlyKey puede almacenar 24 cuentas OTP, 24 contraseñas y 24 nombres de usuario/URL en una sola llave. Esta función es muy práctica si no te interesa memorizar varias contraseñas y quieres que la llave se encargue de ello.

Ofrece funciones como copias de seguridad cifradas, autodestrucción (que borra el dispositivo tras cierto número de intentos incorrectos) y la posibilidad de actualizar el firmware para acceder a nuevas funciones. Por otro lado, su interfaz de usuario dista mucho de ser ideal.

## Añadir una llave a tu cuenta de Google

Ahora que sabes qué son las llaves de hardware para 2FA y cómo funcionan, aquí tienes los pasos para conectar tu llave a tu cuenta de Google.

<PointList>

<PointItem n="1" title="Log into your Gmail account and click on Manage Your Google Account">

![Cuenta de Google - Administrar cuenta](/content-images/995fc955-791a-4456-9218-7e5964da48b5-31c64640b2.webp)

</PointItem>

<PointItem n="2" title="Click on Security">

![Configuración de seguridad de Google](/content-images/246db235-6596-41ff-bd7a-f8ee4f80962b-340193c2c3.webp)

</PointItem>

<PointItem n="3" title="Click on 2-Step Verification">

![Pantalla de verificación en dos pasos](/content-images/19cd202a-1a70-47e6-a02a-aa24f6e199fa-a9fcb911ce.webp)

</PointItem>

<PointItem n="4" title="Select Show More Options">

![Mostrar más opciones](/content-images/2ade9531-1cf6-48e8-b9a8-178d41a4cd30-b1e9ea1400.webp)

</PointItem>

<PointItem n="5" title="Now select Security Key and then click on Advance">



</PointItem>

<PointItem n="6" title="Connect your 2FA security key">



</PointItem>

<PointItem n="7" title="Write the name you want for the device and click Done">



</PointItem>

</PointList>