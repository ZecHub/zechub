[![Editar página](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Mensajería segura

Una aplicación de mensajería segura mantiene el contenido de una conversación legible únicamente para las personas que participan en ella. Esta página explica qué ofrece el cifrado de extremo a extremo (E2EE), cuáles son sus límites y cuatro formas de enviar mensajes de forma privada, incluido el envío de mensajes cifrados con Zcash.

## Qué hace el cifrado de extremo a extremo

Con E2EE, los mensajes se cifran en el dispositivo del remitente y solo se descifran en el del destinatario. El proveedor de la aplicación y cualquiera que vigile la red pueden transportar el mensaje, pero no leerlo.

- **Privacidad.** Solo el destinatario previsto puede leer el contenido; ni siquiera la empresa que gestiona el servicio puede hacerlo.
- **Seguridad.** Los datos interceptados permanecen ilegibles durante el tránsito y en los servidores del proveedor, a menos que alguien tenga las claves.
- **Control.** Tú decides quién tiene tus mensajes, archivos y claves.

> **Conoce los límites.** E2EE protege el contenido, no todo lo que lo rodea. Según la aplicación, el proveedor aún puede ver quién habla con quién, cuándo y desde dónde. Tampoco protege un teléfono que ya esté comprometido ni los mensajes guardados en una copia de seguridad sin protección. Elige una aplicación por lo que oculta, no solo porque se la describa como «cifrada».

## Comparación de opciones

| Opción | Se necesita una cuenta | Para qué sirve | Aspectos a tener en cuenta |
| --- | --- | --- | --- |
| Notas cifradas de Zcash | Una billetera Zcash | Notas privadas breves enviadas con un pago protegido | 512 bytes por transacción, una pequeña comisión y la entrega tarda al menos un bloque |
| Signal | Número de teléfono para registrarse | Chats y llamadas privados para el día a día | Gratis; los nombres de usuario te permiten evitar compartir tu número con tus contactos |
| Bison Relay | Ninguna | Mensajería sin cuentas y con metadatos mínimos | Cada mensaje se paga individualmente a través de Decred Lightning Network |
| Session | Ninguna (sin teléfono ni correo electrónico) | Chats con metadatos mínimos y enrutamiento cebolla | Problemas de financiación en 2026; consulta la nota de abajo |

## Notas cifradas de Zcash

Las billeteras de escritorio y móviles de Zcash pueden enviar un mensaje cifrado junto con una transacción protegida. La nota puede tener hasta 512 bytes y la comisión es inferior a un centavo de dólar estadounidense. Debido a cómo se detectan las transacciones protegidas y a la frecuencia con la que se producen bloques, un mensaje puede tardar un minuto o más en llegar.

![Notas cifradas de Zcash](/content-images/Zcash-1177103374-7bca37eb4d.webp)

Consigue una billetera en [z.cash/billeteras](https://z.cash/wallets).

## Signal

Signal es una aplicación de mensajería gratuita y fácil de usar con cifrado de extremo a extremo. No requiere experiencia previa y es una buena opción predeterminada para la mayoría de las personas que buscan chats y llamadas privados.

![Aplicación Signal](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Descargar Signal](https://signal.org/download/)

## Bison Relay

Bison Relay se lanzó en 2022 y no requiere cuentas. Cada mensaje enviado y recibido se paga individualmente a través de Decred Lightning Network. El objetivo es eliminar las cuentas, reducir al mínimo los metadatos y dificultar la censura.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Descargar Bison Relay](https://bisonrelay.org/download)

## Session

Session es una aplicación de mensajería con cifrado de extremo a extremo, diseñada para minimizar los metadatos sensibles. Se crea una cuenta sin número de teléfono ni dirección de correo electrónico, y los mensajes viajan a través de una red con enrutamiento cebolla, por lo que ningún servidor central ve tu dirección IP junto con tus mensajes.

![Aplicación Session](/content-images/logo-black-9e799f2b06.webp)

> **Estado.** En abril de 2026, Session Technology Foundation dijo que su personal remunerado había dejado de trabajar y que las donaciones solo cubrían los servicios esenciales hasta el 8 de julio de 2026, por lo que los voluntarios se encargarían de mantener la aplicación ([Es FOSS](https://itsfoss.com/news/session-call-for-donations/)). En octubre de 2026 publicó la especificación del Protocolo v2, que incorpora secreto hacia adelante y cifrado poscuántico, pero la v2 aún no se había implementado por completo ([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). Comprueba el estado actual del proyecto antes de confiar en él.

[Obtener Session](https://getsession.org)