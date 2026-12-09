[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Mensajeros seguros

Un mensajero seguro mantiene el contenido de una conversación legible únicamente para las personas que participan en ella. Esta página explica qué te ofrece el cifrado de extremo a extremo (E2EE), dónde termina su protección y cuatro formas de enviar mensajes de manera privada, incluido el envío de mensajes cifrados con el propio Zcash.

## Qué hace el cifrado de extremo a extremo

Con E2EE, los mensajes se cifran en el dispositivo del remitente y solo se descifran en el del destinatario. El proveedor de la aplicación y cualquiera que observe la red pueden transportar el mensaje, pero no pueden leerlo.

- **Privacidad.** Solo el destinatario previsto puede leer el contenido; ni siquiera puede hacerlo la empresa que administra el servicio.
- **Seguridad.** Los datos interceptados siguen siendo ilegibles durante el tránsito y en los servidores del proveedor, a menos que alguien tenga las claves.
- **Control.** Tú decides quién conserva tus mensajes, archivos y claves.

> **Conoce los límites.** El E2EE protege el contenido, no todo lo que lo rodea. El proveedor aún puede ver quién habla con quién, cuándo y desde dónde, según la aplicación. Tampoco protege un teléfono que ya esté comprometido ni los mensajes guardados en una copia de seguridad sin protección. Elige una aplicación por lo que oculta, no solo por la palabra «cifrado».

## Comparación de opciones

| Opción | Cuenta necesaria | Para qué sirve | Lo que conviene saber |
| --- | --- | --- | --- |
| Zcash memos cifrados | Una billetera de Zcash | Notas privadas breves enviadas con un pago blindado | 512 bytes por transacción, una tarifa pequeña y la entrega tarda al menos un bloque |
| Signal | Número de teléfono para registrarse | Chat y llamadas privadas cotidianas | Gratis; los nombres de usuario te permiten evitar compartir tu número con tus contactos |
| Bison Relay | Ninguna | Mensajería sin cuentas y con metadatos mínimos | Cada mensaje se paga individualmente a través de Decred Lightning Network |
| Session | Ninguna (sin teléfono ni correo electrónico) | Chat con metadatos mínimos y enrutamiento onion | Problemas de financiación en 2026; consulta la nota de abajo |

## Zcash memos cifrados

Las billeteras de escritorio y móviles Zcash pueden enviar un mensaje cifrado junto con una transacción blindada. El memo puede tener hasta 512 bytes y la tarifa es inferior a un centavo estadounidense. Debido a la forma en que se detectan las transacciones blindadas y a la frecuencia con que se producen los bloques, un mensaje puede tardar un minuto o más en llegar.

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

Obtén una billetera en [z.cash/wallets](https://z.cash/wallets).

## Signal

Signal es un mensajero gratuito y fácil de usar con cifrado de extremo a extremo. No requiere experiencia previa y es una buena opción predeterminada para la mayoría de las personas que buscan chat y llamadas privadas.

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Descarga Signal](https://signal.org/download/)

## Bison Relay

Bison Relay se lanzó en 2022 y no requiere cuentas. Cada mensaje enviado y recibido se paga individualmente a través de Decred Lightning Network. El objetivo es eliminar las cuentas, mantener los metadatos al mínimo y dificultar la censura.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Descarga Bison Relay](https://bisonrelay.org/download)

## Session

Session es un mensajero con cifrado de extremo a extremo diseñado para minimizar los metadatos sensibles. Creas una cuenta sin número de teléfono ni dirección de correo electrónico, y los mensajes viajan a través de una red con enrutamiento onion, de modo que ningún servidor central ve tu dirección IP junto con tus mensajes.

![Session App](/content-images/logo-black-9e799f2b06.webp)

> **Estado.** En abril de 2026, Session Technology Foundation dijo que su personal remunerado había dejado de trabajar y que las donaciones solo cubrían los servicios críticos hasta el 8 de julio de 2026, por lo que los voluntarios quedaron a cargo del mantenimiento de la aplicación ([Es FOSS](https://itsfoss.com/news/session-call-for-donations/)). En octubre de 2026 publicó la especificación Protocol v2, que añade secreto directo y cifrado poscuántico, pero v2 aún no se había implementado por completo ([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). Comprueba el estado actual del proyecto antes de depender de él.

[Obtén Session](https://getsession.org)
