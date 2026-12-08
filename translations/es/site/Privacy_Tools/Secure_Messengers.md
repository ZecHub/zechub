[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Mensajería segura

Un servicio de mensajería segura mantiene el contenido de una conversación legible únicamente para las personas que participan en ella. Esta página explica qué ofrece el cifrado de extremo a extremo (E2EE), cuáles son sus límites y cuatro formas de enviar mensajes de manera privada, incluido el envío de mensajes cifrados con Zcash.

## Qué hace el cifrado de extremo a extremo

Con E2EE, los mensajes se cifran en el dispositivo del remitente y solo se descifran en el del destinatario. El proveedor de la aplicación y cualquiera que vigile la red pueden transmitir el mensaje, pero no leerlo.

- **Privacidad.** Solo el destinatario previsto puede leer el contenido; ni siquiera la empresa que presta el servicio puede hacerlo.
- **Seguridad.** Los datos interceptados permanecen ilegibles mientras se transmiten y en los servidores del proveedor, a menos que alguien tenga las claves.
- **Control.** Tú decides quién tiene tus mensajes, archivos y claves.

> **Conoce los límites.** E2EE protege el contenido, pero no todo lo que lo rodea. Según la aplicación, el proveedor aún podría ver quién se comunica con quién, cuándo y desde dónde. Tampoco protege un teléfono que ya está comprometido ni los mensajes guardados en una copia de seguridad sin protección. Elige una aplicación según lo que oculta, no solo porque se anuncie como «cifrada».

## Comparación de opciones

| Opción | ¿Se necesita una cuenta? | Para qué sirve | Conviene saber |
| --- | --- | --- | --- |
| Zcash memos cifrados | Una billetera de Zcash | Notas privadas breves enviadas con un pago blindado | 512 bytes por transacción, una tarifa pequeña y la entrega tarda al menos un bloque |
| Signal | Número de teléfono para registrarse | Chats y llamadas privadas de todos los días | Gratis; los nombres de usuario te permiten evitar compartir tu número con tus contactos |
| Bison Relay | No | Mensajes sin cuentas y con metadatos mínimos | Cada mensaje enviado y recibido se paga por separado a través de Decred Lightning Network |
| Session | No (sin teléfono ni correo electrónico) | Chats con metadatos mínimos y onion routing | Problemas de financiación en 2026; consulta la nota siguiente |

## Memos cifrados de Zcash

Las billeteras de escritorio y móviles de Zcash pueden enviar un mensaje cifrado junto con una transacción blindada. El memo puede tener hasta 512 bytes y la tarifa es inferior a 1 centavo estadounidense. Debido a cómo se detectan las transacciones blindadas y a la frecuencia con que se producen bloques, un mensaje puede tardar un minuto o más en llegar.

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

Consigue una billetera en [z.cash/wallets](https://z.cash/wallets).

## Signal

Signal es un servicio de mensajería gratuito y fácil de usar, con cifrado de extremo a extremo. No requiere experiencia previa y es una buena opción predeterminada para la mayoría de las personas que buscan chats y llamadas privadas.

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Descargar Signal](https://signal.org/download/)

## Bison Relay

Bison Relay se lanzó en 2022 y no requiere cuentas. Cada mensaje enviado y recibido se paga por separado a través de Decred Lightning Network. Su objetivo es eliminar las cuentas, reducir al mínimo los metadatos y dificultar la censura.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Descargar Bison Relay](https://bisonrelay.org/download)

## Session

Session es un servicio de mensajería con cifrado de extremo a extremo, diseñado para reducir al mínimo los metadatos sensibles. Puedes crear una cuenta sin número de teléfono ni correo electrónico, y los mensajes viajan a través de una red con onion routing, por lo que ningún servidor central ve tu dirección IP junto con tus mensajes.

![Session App](/content-images/logo-black-9e799f2b06.webp)

> **Estado.** En abril de 2026, Session Technology Foundation informó que su personal remunerado había dejado de trabajar y que las donaciones solo cubrían los servicios esenciales hasta el 8 de julio de 2026, por lo que los voluntarios quedaron a cargo del mantenimiento de la aplicación ([It's FOSS](https://itsfoss.com/news/session-call-for-donations/)). En octubre de 2026 publicó la especificación Protocol v2, que incorpora secreto hacia adelante y cifrado poscuántico, pero la versión 2 aún no se había implementado por completo ([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). Consulta el estado actual del proyecto antes de confiar en él.

[Obtener Session](https://getsession.org)
