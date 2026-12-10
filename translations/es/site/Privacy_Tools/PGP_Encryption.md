<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) es un paquete de software criptográfico que proporciona comunicación segura a través de canales inseguros. PGP combina el cifrado y las firmas digitales para garantizar que solo el destinatario previsto pueda leer un mensaje y que quien lo envía sea quien dice ser.

> **Conoce sus límites.** PGP cifra el cuerpo de un mensaje y los archivos adjuntos. No oculta quién escribe a quién ni el asunto, y no proporciona secreto hacia adelante: cualquiera que obtenga tu clave privada más adelante podrá leer los mensajes antiguos guardados en disco. Para el chat en vivo, consulta [Mensajería segura](/privacy-tools/secure-messengers).

## Herramientas

| Herramienta | Plataforma | Notas |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | La implementación de referencia gratuita y de código abierto. En Windows viene con [Gpg4win](https://www.gpg4win.org/); en macOS, con [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | La compatibilidad con OpenPGP está integrada desde la versión 78, así que no se necesita software adicional. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Complemento de navegador gratuito y de código abierto que añade PGP al correo web, como Gmail. |

Puedes encontrar más opciones en [openpgp.org/software](https://www.openpgp.org/software/).

![Herramientas PGP](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Genera tus claves

PGP usa un par de claves: una **clave pública** que compartes y una **clave privada** que mantienes en secreto.

<PointList>

<PointItem n="1" title="Open your PGP software">

Usa una de las herramientas anteriores.

</PointItem>

<PointItem n="2" title="Create a new key">

Haz clic en **Generar clave** e introduce tu nombre y dirección de correo electrónico.

</PointItem>

<PointItem n="3" title="Choose the key type">

Acepta la opción moderna predeterminada (Curve25519) si tu software la ofrece. Si eliges RSA, usa al menos 3072 bits; 4096 es habitual. Una clave más larga es más segura, pero solo hasta cierto punto.

</PointItem>

<PointItem n="4" title="Protect it with a passphrase">

Haz clic en **Generar**. La frase de contraseña que establezcas cifra tu clave privada en el disco, así que elige una larga y única.

</PointItem>

</PointList>

![Generar claves](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Usa PGP para el correo electrónico

Para escribirle a alguien, necesitas su **clave pública**. Tu herramienta PGP la usa para cifrar el mensaje, cuyo resultado es ilegible para cualquiera que no tenga la **clave privada** del destinatario. El destinatario lo descifra con su propia clave privada.

![Correo electrónico PGP](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Cifrar un correo electrónico

1. Abre tu software PGP y el correo electrónico que quieres cifrar.
2. Selecciona la clave pública del destinatario.
3. Haz clic en **Cifrar**.

![Cifrar correo electrónico](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Flujo de cifrado](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Descifrar un correo electrónico

1. Abre tu software PGP y el correo electrónico cifrado.
2. Haz clic en **Descifrar**.
3. Introduce tu frase de contraseña. Tu clave privada permanece en tu llavero; no la pegues en ningún sitio.

![Descifrar correo electrónico](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Buenas prácticas

- **Mantén tu clave privada a salvo.** Es la parte más importante del par. Cualquiera que la obtenga podrá leer todos los mensajes cifrados con tu clave pública.
- **ProProtégela con una frase de contraseña segura.** La frase de contraseña impide que alguien que copie el archivo de tu clave pueda usarla.
- **Comparte tu clave pública con personas de confianza**, directamente o mediante un servidor de claves PGP, y verifica su huella digital con su propietario por otro canal antes de confiar en ella.
- **Crea un certificado de revocación** al generar la clave y guárdalo sin conexión, para que puedas retirar la clave si se pierde o te la roban.
- **Mantén tu software actualizado.** Las actualizaciones corrigen errores y problemas de seguridad.

![Mejores prácticas 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Buenas prácticas 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Dónde aparece PGP en Zcash

PGP también se usa para firmar algunas versiones de software de Zcash. [guía de verificación](/guides/verifying-zcash-releases) explica cómo comprobar la firma de GPG antes de ejecutar una descarga.