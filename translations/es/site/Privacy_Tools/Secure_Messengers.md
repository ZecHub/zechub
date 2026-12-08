[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Mensajería segura

## En resumen

* El cifrado de extremo a extremo (E2EE) significa que solo quien envía el mensaje y quien lo recibe pueden leerlo. El proveedor de la aplicación no puede leerlo.
* El E2EE protege la privacidad, mantiene los datos seguros durante la transmisión y cuando están almacenados, y permite que las personas controlen su propia información.
* Esta página trata los memos cifrados de Zcash, Signal, BisonRelay y Session. Cada uno oculta una cantidad distinta de metadatos.
* Signal y iMessage han incorporado un intercambio de claves poscuántico para defenderse de los ataques de «recopilar ahora, descifrar después».
* Un memo de Zcash viaja dentro de un pago blindado: hasta 512 bytes por salida blindada. Se entrega cuando se confirma la transacción y la billetera de quien lo recibe se sincroniza.

## Explicación principal

### Cifrado de extremo a extremo

En la mensajería segura, el cifrado de extremo a extremo es un método de seguridad que protege las conversaciones. Mientras los mensajes viajan de un dispositivo a otro, nadie puede leerlos, ni siquiera el proveedor de la aplicación de mensajería desde la que los envías. Tampoco pueden leerlos terceros. Además, muchos proveedores de servicios de mensajería destacados e innovadores, como Facebook, WhatsApp y Zoom, ya utilizan esta tecnología.

### ¿Por qué es necesario el E2EE?

El cifrado de extremo a extremo ofrece grandes beneficios en situaciones que requieren seguridad de los datos, como las industrias financiera, de las comunicaciones y de la salud, entre otras. Permite que las organizaciones cumplan fácilmente las leyes y normativas de privacidad y seguridad de los datos.

**Privacidad de los datos**: Con el cifrado de extremo a extremo, solo quien recibe el mensaje o los datos previstos puede acceder a ellos y descifrarlos. Esto significa que ni siquiera el proveedor del servicio de mensajería, como Facebook y WhatsApp, puede leer el contenido. Este alto nivel de privacidad de los datos es importante para quienes usan estos servicios y para las organizaciones que no quieren que se revele información confidencial, como transacciones financieras, comunicaciones empresariales o conversaciones privadas que no deberían quedar al alcance de personas no autorizadas.

**Seguridad de los datos**: Esta sólida tecnología permite proteger los datos de posibles filtraciones, tanto mientras se transmiten como cuando están almacenados.
Al viajar por servidores o internet, los datos quedan expuestos a diversos factores que los hacen vulnerables a la interceptación por parte de usuarios no autorizados, como los hackers. Con el cifrado de extremo a extremo, los datos transmitidos pueden ser interceptados, pero siguen siendo ilegibles mientras quien los envía o recibe no tenga la clave de cifrado. Esto podría reducir las filtraciones de datos y, a la vez, mantener seguras las comunicaciones personales y de las organizaciones.

**Confianza y control de las personas usuarias**: El cifrado de extremo a extremo permite que las personas y las organizaciones se comuniquen libremente, porque saben que sus mensajes, archivos y demás información confidencial están protegidos frente al acceso no autorizado. Asimismo, esta tecnología ayuda a proteger a personas y organizaciones de la intervención y la vigilancia gubernamentales.

### Protección poscuántica

Un ordenador cuántico suficientemente potente podría romper el intercambio de claves que usan hoy la mayoría de las aplicaciones de mensajería. Los atacantes pueden guardar ahora los mensajes cifrados y esperar a que llegue ese día. Este riesgo se conoce como «recopilar ahora, descifrar después».

Los equipos de mensajería han empezado a añadir criptografía poscuántica a los métodos clásicos. Signal incorporó el protocolo de enlace [PQXDH](https://signal.org/blog/pqxdh/) en 2023. En octubre de 2025 añadió [Sparse Post Quantum Ratchet (SPQR)](https://signal.org/blog/spqr/), que funciona junto con el Double Ratchet existente. Juntos forman el Triple Ratchet, de modo que los mensajes siguen protegidos aunque se rompa una de las dos capas. Apple incorporó [PQ3](https://security.apple.com/blog/imessage-pq3/) a iMessage en iOS 17.4.

Los memos de Zcash plantean la misma cuestión. Los textos cifrados de las notas blindadas son públicos en la red. Quien también conozca la dirección receptora podría guardarlos ahora e intentar descifrarlos más adelante. [¿Zcash es poscuántico?](/zcash-tech/is-zcash-post-quantum) explica qué está protegido hoy y qué sigue en desarrollo.

### Algunas aplicaciones de mensajería segura populares

**Memos cifrados de Zcash**

Las billeteras de Zcash que admiten memos blindados permiten adjuntar mensajes cifrados a los pagos blindados. Cada salida blindada tiene su propio campo de memo de 512 bytes; no se trata de un único límite de 512 bytes para toda la transacción. Consulta [Memos](/using-zcash/memos) para conocer el formato de texto y la compatibilidad con billeteras. Las comisiones de transacción se pagan en ZEC, y [ZIP 317](https://zips.z.cash/zip-0317) define una comisión convencional que depende de la complejidad de la transacción. El costo en dólares estadounidenses también varía según el tipo de cambio de ZEC, por lo que no se garantiza que una comisión sea inferior a 1 centavo de dólar. Antes de enviar, comprueba la comisión que indica la billetera. La entrega del mensaje depende de la propagación de la transacción, de la política de confirmación y de que se sincronice la billetera de quien lo recibe; no es un chat instantáneo.

Pruébalo: https://z.cash/wallets 

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

**Aplicación Signal**

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

Signal es una aplicación de mensajería privada que ofrece un alto nivel de privacidad de los datos. Es gratuita y fácil de usar; no hace falta tener experiencia previa. La aplicación Signal utiliza cifrado de extremo a extremo para garantizar que tus comunicaciones sean completamente privadas. Quienes quieran enviar mensajes privados de forma segura deberían considerar Signal, ya que reducirá considerablemente sus vulnerabilidades de ciberseguridad y su huella de datos.

Pruébala: [https://signal.org/download/](https://signal.org/download/)

**BisonRelay**

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

La aplicación Bison Relay debutó en 2022. Bison Relay no depende de que las personas usuarias tengan cuentas: ¡cuesta creerlo! Cada mensaje enviado o recibido se paga individualmente a través de la Lightning Network de Decred. El único propósito de esta aplicación es eliminar por completo la necesidad de tener cuentas y reducir al mínimo los metadatos. Además, Bison Relay puso fin a las formas habituales de censura.

Pruébala: [https://bisonrelay.org/download](https://bisonrelay.org/download)

**Aplicación Session**

![Session App](/content-images/logo-black-9e799f2b06.webp)

Si todavía no sabes qué es Session, no te preocupes. Aquí tienes un resumen: Session es una de las aplicaciones de mensajería cifrada de extremo a extremo disponibles. Se diseñó para reducir los metadatos confidenciales. Está pensada para quienes buscan privacidad absoluta y libertad frente a cualquier forma de vigilancia. En Session, se puede crear una cuenta sin número de teléfono ni dirección de correo electrónico, lo que permite mantener el anonimato. Las personas usuarias pueden enviar mensajes de forma segura a través de su red sin dejar rastro, así que no hay nada que pueda filtrarse.

Pruébala: [https://getsession.org](https://getsession.org)

### Resumen

El cifrado de extremo a extremo es importante porque fortalece la protección de la privacidad, refuerza la seguridad de los datos y permite que las personas conserven el control total de su información mientras esta circula por redes y dispositivos. Así responde a preocupaciones fundamentales de la era digital.

## Analogía / Cómo se ve

Una aplicación de mensajería común funciona como una postal: todas las oficinas de correos por las que pasa pueden leerla. Una aplicación de mensajería cifrada de extremo a extremo funciona como una caja cerrada con llave; solo quien la recibe tiene la llave. La oficina de correos transporta la caja, pero no puede abrirla.

La protección poscuántica añade un segundo candado de un tipo nuevo. Para abrir la caja, un ladrón tendría que forzar los dos candados.

Un memo de Zcash es una nota dentro de la caja cerrada de un pago blindado.

## Errores comunes

- **Confundir el E2EE con el anonimato total.** El E2EE oculta el contenido de los mensajes. Según la aplicación, algunos metadatos, como quién habla con quién y cuándo, pueden seguir visibles. Session y BisonRelay están diseñados para reducirlos.
- **Usar los memos de Zcash como chat instantáneo.** Un memo llega después de que la transacción se propaga y se confirma, y de que se sincroniza la billetera de quien lo recibe.
- **Contar un memo por transacción.** Cada salida blindada tiene su propio campo de memo de 512 bytes.
- **Esperar un memo en un pago transparente.** Los memos viajan con las salidas blindadas. Envía los fondos a una dirección blindada o unificada.
- **Interpretar «poscuántico» como «terminado».** Las capas poscuánticas de Signal protegen las claves de los mensajes. Los textos cifrados blindados de Zcash en la red aún no son poscuánticos. Consulta [¿Zcash es poscuántico?](/zcash-tech/is-zcash-post-quantum).

## Páginas relacionadas

- [Memos](/using-zcash/memos): formato de texto y compatibilidad con billeteras para los memos de Zcash.
- [¿Zcash es poscuántico?](/zcash-tech/is-zcash-post-quantum): qué protege hoy Zcash contra los ataques cuánticos.
- [Seguridad poscuántica](/zcash-tech/post-quantum-security): cómo funciona el riesgo cuántico y cómo se prepara Zcash.
- [Cifrado PGP](/privacy-tools/pgp-encryption): correo electrónico cifrado con tus propias claves.
- [Tor e I2P](/privacy-tools/tor-and-i2p): ocultan tu dirección IP y los metadatos de red.
- [Navegadores web](/privacy-tools/web-browsers): navegadores centrados en la privacidad y HTTPS poscuántico.
