<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Procesadores de Zcash Payment

Ocho formas de aceptar ZEC como comerciante, comparadas lado a lado. Verificamos cada una en el sitio y la API de su proveedor el **29 de julio de 2026**. La compatibilidad con monedas de privacidad cambia a menudo, así que confírmala en el sitio del proveedor antes de integrarla.

## Cuál elegir

Para obtener la mayor privacidad y control, usa **BTCPay Server**, un **CipherPay** autohospedado o **Zcash Payment Service** si puedes añadir un poco de código a tu sitio. Los tres son blindados, de código abierto y no guardan fondos por ti.

Para aceptar pagos en una tienda física, en lugar de en línea, usa **Flexa**.

Para usar una pasarela alojada que acepte pagos transparentes, usa **NOWPayments**. **Plisio** ha suspendido los pagos (consulta el aviso fechado en su sección más abajo), así que por ahora no lo elijas.

Conviene repetir una advertencia: un procesador que solo admite pagos transparentes publica en la blockchain el importe de cada pago y su dirección. Además, con cualquier procesador alojado no custodio, le entregas tu clave de visualización al proveedor, por lo que la empresa puede ver tus pagos aunque no pueda gastarlos. El autohospedaje es la única forma de evitarlo.

**Aviso sobre el servicio de ZGo, 29 de julio de 2026.** El backend de ZGo en api.zgo.cash devolvió el error HTTP 503 en todos los endpoints mientras revisábamos esta página. El proyecto no está abandonado y su mantenedor estuvo activo en la comunidad este mes, pero confirma que el servicio esté funcionando antes de depender de él.

## Comparación de las opciones

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Cómo leer las fichas

- **Custodia** indica si el procesador guarda tus ZEC. Si no es custodio, los fondos van a una billetera que controlas.
- **ZEC blindado** indica si pueden pagarte en el pool blindado. «Solo transparente» significa que el importe y las direcciones son públicos en la blockchain.
- **Autohospedaje** indica si puedes ejecutar el software por tu cuenta, sin ninguna empresa intermediaria.
- **Comisión del comerciante** no incluye las comisiones de red de Zcash, que alguien paga en todos los casos.

Cuando un proveedor no publica algún dato, la ficha dice «no indicado» o «no documentado» en vez de hacer conjeturas. Eso no significa «no».

## [CipherPay](https://www.cipherpay.app)

*Acepta Zcash en minutos, sin custodia, sin datos del comprador y sin intermediarios.*

Le das a CipherPay una clave de visualización de solo lectura, así que los pagos llegan directamente a tu propia billetera y el servicio nunca guarda fondos. Usa una dirección nueva para cada factura.

Solo Orchard. No admite Sapling ni pagos transparentes, aunque el archivo README del repositorio menciona Sapling.

Cuesta un 1% por pago y es totalmente gratis si lo ejecutas por tu cuenta. Es de código abierto y está disponible como binario Rust con SQLite o como imagen Docker. No requiere KYC y los compradores no necesitan una cuenta.

Las integraciones incluyen Shopify, WooCommerce, una API REST, una página de pago alojada, enlaces de pago y códigos QR para pagos en persona.

Hay dos aspectos que conviene tener en cuenta. Se lanzó en febrero de 2026 y no tiene ninguna auditoría de seguridad publicada. En el nivel alojado, el operador guarda tu clave de visualización y puede ver tus pagos. El autohospedaje lo evita. Además, los pagos blindados son definitivos, así que para recibir un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server es un procesador de pagos de criptomonedas de código abierto y autohospedado.*

Es la opción que ofrece mayor control sobre la custodia. El backend de su billetera es de solo lectura y no guarda frases semilla ni claves secretas, así que ni siquiera si alguien compromete el servidor podrá gastar tus fondos.

Solo admite pagos blindados, mediante Sapling, Orchard y direcciones unificadas. No hay alternativa transparente, así que no cuentes con ella.

Para instalarlo necesitas la bifurcación btcpay-zcash de Docker en la rama feat/zec, además de una clave de visualización exportada desde una billetera como Zkool o Zingo. De forma predeterminada, se conecta a un lightwalletd remoto; también puedes ejecutar Zebra y lightwalletd por tu cuenta.

Ten en cuenta una limitación: el plugin usa una sola billetera Zcash para todas las tiendas de una instancia, así que no lo ejecutes en un servidor compartido. Están trabajando en permitir billeteras independientes por tienda.

El software no cobra ninguna tarifa. Tú pagas las comisiones de red de Zcash y los gastos de alojamiento.

**Última verificación:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Un procesador Zcash payment gratuito y autohospedado para comerciantes en línea, que se ejecuta como contenedor Docker o se integra como crate Rust.*

Un procesador gratuito y de código abierto (MIT) creado por Andrew Arnott, quien ya lo usa para aceptar pagos reales en su propia aplicación.

Solo guarda una clave de visualización entrante (una UIVK). Puede ver cuándo llegan los pagos, pero no gastarlos, así que ni siquiera si alguien compromete el servidor podrá mover tus fondos. La clave permanece en tu propio servidor, por lo que ninguna empresa puede ver tus pagos.

Cada pago se realiza en una dirección unificada nueva, con receptores Sapling y Orchard, pero sin receptor transparente. Los pagos van directamente a tu propia billetera.

No hay comisiones, cuentas ni límite de uso. Tú pagas las comisiones de red de Zcash y el alojamiento.

Solo se puede autohospedar: como un contenedor Docker o un crate Rust dentro de una aplicación que ya ejecutes. Lee la red desde el servidor lightwalletd que elijas, así que no necesitas un nodo completo.

La configuración requiere código, no un plugin. En el momento del pago, tu sitio solicita al servicio una dirección y un código QR, y el servicio avisa a tu sitio cuando llega el dinero mediante webhooks firmados. Hay un cliente npm para backends JavaScript y TypeScript, y una [tienda de demostración](https://github.com/nerdcash/zcash-payment-demo-store) de código abierto que puedes tomar como ejemplo. No hay plugins para Shopify ni WooCommerce, así que necesitas tener control del código de tu sitio o contar con un desarrollador que lo tenga.

Hay varios aspectos que conviene tener en cuenta. Es nuevo: el repositorio se creó en junio de 2026, el cliente npm está en la versión 0.1, todavía no hay versiones etiquetadas y no se ha publicado ninguna auditoría de seguridad. Su API no tiene inicio de sesión propio, así que mantenla en una red privada y nunca la expongas a internet. Además, como con cualquier pago blindado, para recibir un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo es una plataforma de pago electrónico que conecta directamente a tu cliente contigo, sin intermediarios.*

Es una caja registradora que ejecutas en un navegador, así que una computadora portátil, una tableta o un teléfono se convierten en el punto de pago. También cuenta con un plugin WooCommerce y una API REST. Vergara Technologies la creó y Zcash Community Grants la financió, incluido el traslado de zcashd a Zebra.

Los fondos van directamente de tu cliente a tu billetera, sin intermediarios.

Admite pagos blindados con Sapling y Orchard mediante direcciones unificadas, y sigue ZIP 321. Ninguna fuente actual indica que admita direcciones transparentes, así que esta página ya no lo afirma.

En la práctica, no puedes autohospedarla. ZGo ejecuta la infraestructura de Zcash por ti y no publica una guía de despliegue. El código está disponible públicamente en el servidor Git del mantenedor, aunque la copia de GitLab que suele encontrarse es una réplica obsoleta de 2022.

Tampoco es gratis. ZGo vende sesiones prepago y requiere una sesión Pro para WooCommerce, pero ahora mismo no se puede acceder a la página de precios, así que aquí no se indica ninguna cifra.

**Última verificación:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa es una red de pagos que permite a los clientes gastar activos digitales, incluido Zcash, en comercios minoristas desde una billetera de autocustodia.*

Flexa no es una pasarela de pago, así que no sustituye a las demás opciones de esta lista. El cliente abre una billetera compatible con Flexa, como Zodl, muestra un código de un solo uso y el comercio lo escanea. No hay factura ZEC ni plugin de comercio electrónico.

El cliente conserva sus propias monedas hasta el momento de pagar. Como comerciante, nunca recibes ZEC. Flexa te paga en la moneda que elijas, así que se encarga de la parte de las criptomonedas.

El anuncio de Flexa describe la integración con Zcash como una forma de pagar con ZEC blindado. No se ha publicado en ninguna parte qué tipo de dirección recibe Flexa.

La comisión es del 1% por pago, e incluye la conversión y la custodia sin costo adicional.

Funciona en Estados Unidos y, desde julio de 2026, en 37 países y territorios de SEPA. No se indica si se puede gastar ZEC en particular en Europa.

**Última verificación:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments es una pasarela de pagos con criptomonedas que permite a los comerciantes aceptar Zcash payments y donaciones fácilmente.*

No admite pagos blindados. Su documentación indica que debes configurar una dirección transparente para Zcash, y ZEC es la única moneda que destaca de esa forma. Todos los pagos que recibes son públicos en la blockchain.

Por defecto, no es custodio. En sus preguntas frecuentes dice que no guarda fondos ni tiene claves privadas. Ofrece un saldo de custodia opcional, así que revisa la configuración de tu cuenta si necesitas asegurarte.

Las comisiones son del 0,5% por un pago directo o del 1% para pagos con varias monedas, tipo de cambio fijo o «comisión pagada por el usuario», más las comisiones de red.

Está disponible en todo el mundo, excepto donde la ley lo prohíba. No necesitas KYC para empezar a aceptar criptomonedas; solo lo necesitas para retirar dinero fíat.

**Última verificación:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio es una pasarela de pagos con criptomonedas que ha anunciado compatibilidad con Zcash. El procesamiento de pagos está suspendido actualmente; consulta el aviso fechado más arriba.*

> **Pagos suspendidos — comprobado el 12 de noviembre de 2026.** Plisio indica en su [página de inicio](https://plisio.net/) que los pagos entrantes y salientes están suspendidos temporalmente mientras se realizan trabajos de restauración. Consulta con el proveedor antes de enviar fondos. Su página específica de Zcash devuelve actualmente un error 404; esto no demuestra que ZEC haya sido excluido del listado. Los detalles sobre comisiones, custodia y compatibilidad con direcciones que aparecen a continuación se revisaron por última vez el 29 de julio de 2026 y no se han vuelto a verificar.

Considéralo custodio. El material promocional de Plisio lo describe como no custodio, pero sus propias páginas de ayuda hablan de saldos guardados en la plataforma, almacenamiento en frío y un proceso de retiro. No se pudo confirmar que no sea custodio.

Plisio nunca especifica qué tipos de direcciones Zcash utiliza, así que asume que son transparentes hasta que alguien confirme lo contrario.

La billetera es gratis; la pasarela y la API cobran un 0,5%, y la opción White Label, un 1,5%. White Label es una versión con otra marca de su servicio alojado, no una opción de autohospedaje.

No necesitas KYC para recibir pagos y no se publica ninguna lista de países restringidos.

**Última verificación:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay es una plataforma de pago con criptomonedas compatible con Zcash payments.*

Binance rechaza ZEC enviados desde direcciones blindadas. Ese rechazo fue el motivo por el que se crearon las direcciones TEX.

Es completamente custodio. Los pagos se mueven off-chain entre billeteras de Binance Pay, y necesitas una cuenta verificada de Binance.

Las transferencias entre billeteras son gratis; los pagos a comerciantes cuestan un 0,8%, con un máximo de 5 USD, y los comerciantes de Mini Program pagan un 1%.

Comprueba la disponibilidad en tu región antes de depender del servicio. Binance Pay no está disponible en algunos países e industrias; ZEC está excluido para usuarios de Francia, España, Italia y Polonia desde 2023, y el servicio en el EEE se ha visto afectado por MiCA.

**Última verificación:** 2026-07-29

## Ya no acepta ZEC

Ambos aparecían antes en esta lista. Revisamos la lista de monedas vigente de cada proveedor el 29 de julio de 2026 y Zcash ya no figura en ninguno de los dos.

**CoinPayments** no incluye ZEC en su lista de monedas v2, en la lista heredada ni en su API de monedas vigente, y su artículo sobre Zcash ahora redirige a la página de inicio.

**CoinGate** no incluye ZEC en la página de monedas compatibles ni en su API pública. No anunció que dejara de aceptarla, así que se desconocen el motivo y la fecha.

Si alguno vuelve a aceptar Zcash, añádelo de nuevo con una fecha de verificación reciente.

## Cómo mantener esta página actualizada

La compatibilidad con monedas de privacidad cambia, así que la exactitud de esta página depende de cuándo se revisó por última vez. Al actualizarla:

1. Comprueba la lista de monedas o la API del propio proveedor. Las listas de terceros estaban desactualizadas para los dos procesadores que se eliminaron más arriba.
2. Comprueba qué tipos de direcciones Zcash se admiten. «Compatible con Zcash» suele significar que solo admite direcciones transparentes.
3. Actualiza la fecha de verificación en la tabla y en la sección de ese proveedor.
