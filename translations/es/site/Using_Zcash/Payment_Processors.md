<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Payment procesadores

Ocho formas de aceptar ZEC como comerciante, comparadas lado a lado. Cada una se verificó en el sitio web y la API del proveedor el **29 de julio de 2026**. La compatibilidad con monedas de privacidad cambia a menudo, así que confírmala en el sitio del proveedor antes de integrar el servicio.

## Cuál elegir

Para obtener la mayor privacidad y control, usa **BTCPay Server**, un **CipherPay** autohospedado o **Zcash Payment Service** si puedes añadir un poco de código a tu sitio. Los tres admiten pagos blindados, son de código abierto y no retienen tus fondos.

Para aceptar pagos en una tienda física en vez de en línea, usa **Flexa**.

Para usar una pasarela alojada que acepte pagos transparentes, usa **NOWPayments**. **Plisio** ha suspendido los pagos (consulta el aviso fechado en su sección más abajo), así que por ahora no lo elijas.

Conviene repetir una advertencia: un procesador que solo admite pagos transparentes publica en la blockchain el importe y la dirección de cada pago. Además, con cualquier procesador alojado y no custodial, compartes tus claves de visualización, así que la empresa puede ver tus pagos aunque no pueda gastarlos. El autohospedaje es la única forma de evitarlo.

**Aviso sobre el servicio de ZGo, 29 de julio de 2026.** El backend de ZGo en api.zgo.cash devolvió HTTP 503 en todos los endpoints durante la revisión de esta página. El proyecto no está abandonado y su responsable participó activamente en la comunidad este mes, pero confirma que el servicio está en funcionamiento antes de depender de él.

## Comparación de las opciones

[[procesadores:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Cómo leer las tarjetas

- **Custodia** indica si el procesador retiene tus ZEC. Si no es custodial, los fondos van a una billetera que controlas.
- **ZEC blindado** indica si pueden pagarte en el pool blindado. «Solo transparente» significa que el importe y las direcciones son públicos en la blockchain.
- **Autohospedaje** indica si puedes ejecutar el software por tu cuenta, sin intermediarios.
- **Comisión del comerciante** no incluye las Zcash de red de Zcash, que alguien paga en todos los casos.

Cuando un proveedor no publica algún dato, la entrada dice «no especificado» o «no documentado» en vez de hacer suposiciones. Eso no significa lo mismo que «no».

## [CipherPay](https://www.cipherpay.app)

*Acepta Zcash en minutos, sin custodia, sin datos del comprador y sin intermediarios.*

Le das a CipherPay una clave de solo lectura, así que los pagos llegan directamente a tu billetera y el servicio nunca retiene fondos. Usa una dirección nueva para cada factura.

Solo Orchard. No admite Sapling ni pagos transparentes, aunque el README del repositorio menciona Sapling.

Cuesta un 1 % por pago y es completamente gratis si lo ejecutas por tu cuenta. Es de código abierto y está disponible como binario de Rust con SQLite o como imagen de Docker. No requiere KYC y los compradores no necesitan una cuenta.

Las integraciones incluyen Shopify, WooCommerce, una API REST, checkout alojado, enlaces de pago y códigos QR para pagos en persona.

Hay dos aspectos que conviene tener en cuenta. Se lanzó en febrero de 2026 y no tiene ninguna auditoría de seguridad publicada. Además, en el plan alojado el operador tiene tus claves de visualización, así que puede ver tus pagos. El autohospedaje elimina ese problema. Los pagos blindados también son definitivos, así que para hacer un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server es un procesador de pagos en criptomonedas de código abierto y autohospedado.*

Es la opción con mayor protección de la custodia. El backend de su billetera es de solo lectura y no guarda semillas ni claves secretas, así que, aunque se comprometa el servidor, no pueden gastar tu dinero.

Solo admite pagos blindados: Sapling, Orchard y direcciones unificadas. No tiene una alternativa transparente, así que no cuentes con ella.

Para instalarlo necesitas la bifurcación btcpay-zcash Docker en la rama feat/zec, además de una clave de visualización exportada de una billetera como Zkool o Zingo. De forma predeterminada, se conecta a un lightwalletd remoto, aunque también puedes ejecutar Zebra y lightwalletd por tu cuenta.

Hay una limitación que debes conocer: el plugin utiliza una sola billetera Zcash para todas las tiendas de una instancia, así que no lo ejecutes en un servidor compartido. Se está trabajando para que cada tienda tenga su propia billetera.

El software no cobra ninguna tarifa. Pagas las Zcash de red y los costos de alojamiento.

**Última verificación:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Un procesador Zcash payment gratuito y autohospedado para comerciantes en línea, que funciona como contenedor Docker o se integra como crate Rust.*

Un procesador gratuito y de código abierto (MIT), creado por Andrew Arnott, que ya lo utiliza para aceptar pagos reales en su propia aplicación.

Solo guarda una clave de visualización entrante (una UIVK). Puede ver cuándo llegan los pagos, pero no gastarlos; así que, aunque se comprometa el servidor, no podrán mover tus fondos. La clave permanece en tu propio servidor, por lo que ninguna empresa puede ver tus pagos.

Cada checkout genera una dirección unificada nueva, con receptores Sapling y Orchard, pero sin receptor transparente. Los pagos llegan directamente a tu billetera.

No hay comisiones, cuentas ni límites de uso. Pagas las Zcash de red y el alojamiento.

Solo se puede autohospedar: como contenedor Docker o como crate Rust dentro de una aplicación que ya ejecutes. Lee la red desde un servidor lightwalletd que elijas, así que no necesitas un nodo completo.

Para configurarlo necesitas escribir código, no instalar un plugin. Durante el checkout, tu sitio solicita al servicio una dirección de pago y un código QR, y el servicio avisa a tu sitio cuando llega el dinero mediante webhooks firmados. Hay un cliente npm para backends JavaScript y TypeScript, además de una [tienda de demostración](https://github.com/nerdcash/zcash-payment-demo-store) de código abierto que puedes tomar como ejemplo. No hay un plugin para Shopify ni para WooCommerce, así que necesitas controlar el código de tu sitio o contar con un desarrollador que lo haga.

Hay algunos aspectos que conviene tener en cuenta. Es un proyecto nuevo: el repositorio comenzó en junio de 2026, el cliente npm está en la versión 0.1, todavía no hay versiones etiquetadas y no se ha publicado ninguna auditoría de seguridad. Su API no tiene inicio de sesión propio, así que mantenla en una red privada y nunca la expongas a internet. Además, como ocurre con cualquier pago blindado, para hacer un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo es una plataforma de pagos electrónicos que conecta directamente a tus clientes contigo, sin intermediarios.*

Es una caja registradora que ejecutas en el navegador: una laptop, una tablet o un teléfono se convierte en el punto de pago. También hay un plugin de WooCommerce y una API REST. Vergara Technologies la desarrolló y Zcash Community Grants la financió, incluido el cambio de zcashd a Zebra.

Los fondos pasan directamente del cliente a tu billetera, sin intermediarios.

Admite pagos blindados mediante Sapling y Orchard a través de direcciones unificadas, y sigue la propuesta ZIP 321. Ninguna fuente actual indica que gestione direcciones transparentes, así que esta página ya no afirma que lo haga.

En la práctica, no puedes autohospedarlo. ZGo ejecuta la infraestructura Zcash por ti y no publica ninguna guía de implementación. El código fuente está disponible públicamente en el propio servidor Git del responsable, aunque la copia de GitLab que suele encontrar la gente es un espejo desactualizado de 2022.

Tampoco es gratis. ZGo vende sesiones prepagadas y necesitas una sesión Pro para WooCommerce, pero ahora mismo no se puede acceder a la página de precios, así que no se indica ninguna cifra.

**Última verificación:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa es una red de pagos que permite a los clientes gastar activos digitales, incluido Zcash, en comercios minoristas desde una billetera de autocustodia.*

Flexa no es una pasarela de checkout, así que no sustituye a las demás opciones de esta página. El cliente abre una billetera compatible con Flexa, como Zodl, muestra un código de un solo uso y la tienda lo escanea. No hay ninguna factura de ZEC ni plugin de comercio electrónico.

El cliente conserva sus monedas hasta el momento de pagar. Como comerciante, nunca recibes ZEC. Flexa te paga en la moneda que elijas, así que ellos se encargan de la parte de las criptomonedas.

El anuncio oficial de Flexa describe la integración con Zcash como una forma de pagar con ZEC blindado. No se ha publicado qué tipo de dirección recibe Flexa.

La comisión es del 1 % por pago e incluye conversión y custodia sin costo adicional.

Está disponible en Estados Unidos y, desde julio de 2026, en 37 países y territorios de SEPA. No se especifica si se puede gastar ZEC en particular en Europa.

**Última verificación:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments es una pasarela de pagos en criptomonedas que permite a los comerciantes aceptar Zcash payments y donaciones fácilmente.*

No admite pagos blindados. Su documentación indica que se debe configurar una dirección transparente para Zcash, y ZEC es la única moneda que destaca de ese modo. Todos los pagos que recibes son públicos en la blockchain.

De forma predeterminada, no es custodial. Según sus preguntas frecuentes, no guarda fondos ni retiene claves privadas. Existe un saldo de custodia opcional, así que revisa la configuración de tu cuenta si necesitas asegurarte.

Las comisiones son del 0,5 % para un pago directo o del 1 % para pagos multidivisa, con tasa fija o con la opción de que «el usuario pague la comisión», más las comisiones de red.

Está disponible en todo el mundo, salvo donde la ley lo prohíba. No necesitas KYC para empezar a aceptar criptomonedas; solo para retirar moneda fiduciaria.

**Última verificación:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio es una pasarela de pagos en criptomonedas que ha incluido compatibilidad con Zcash. El procesamiento de pagos está suspendido actualmente; consulta el aviso fechado más arriba.*

> **Pagos suspendidos — verificado el 12 de noviembre de 2026.** La Plisio de [homepage](https://plisio.net/) indica que los pagos entrantes y salientes están suspendidos temporalmente mientras se llevan a cabo las tareas de restauración. Consulta con el proveedor antes de enviar fondos. Su página específica para Zcash devuelve actualmente un error 404; esto no demuestra que ZEC haya sido retirada de la lista. Los detalles sobre comisiones, custodia y compatibilidad con direcciones que aparecen a continuación se revisaron por última vez el 29 de julio de 2026 y no se han vuelto a verificar.

Considéralo custodial. El material promocional de Plisio lo describe como no custodial, pero sus propias páginas de ayuda hablan de saldos guardados en la plataforma, almacenamiento en frío y un proceso de retiro. No se pudo confirmar que sea no custodial.

Plisio no especifica qué tipos de direcciones Zcash utiliza, así que asume que son transparentes hasta que alguien confirme lo contrario.

La billetera es gratuita; la pasarela y la API cuestan un 0,5 %, y White Label cuesta un 1,5 %. White Label consiste en cambiar la marca de su servicio alojado, no en autohospedarlo.

No necesitas KYC para recibir pagos y no se publica una lista de países restringidos.

**Última verificación:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay es una plataforma de pagos en criptomonedas compatible con Zcash payments.*

Binance rechaza ZEC que se envía desde direcciones blindadas. Ese rechazo fue el motivo por el que se crearon las direcciones TEX.

Es completamente custodial. Los pagos se mueven off-chain entre billeteras de Binance Pay y necesitas una cuenta verificada de Binance.

Las transferencias entre billeteras son gratuitas; los pagos a comerciantes cuestan un 0,8 %, con un máximo de 5 USD, y los comerciantes de Mini Program pagan un 1 %.

Comprueba la disponibilidad en tu zona antes de depender del servicio. Binance Pay no está disponible en algunos países y sectores; ZEC se retiró de la lista para usuarios de Francia, España, Italia y Polonia en 2023, y el servicio en el EEE se ha visto afectado por MiCA.

**Última verificación:** 2026-07-29

## Ya no acepta ZEC

Ambos aparecían antes en esta página. Las listas de monedas vigentes de cada proveedor se revisaron el 29 de julio de 2026 y Zcash ya no aparece en ninguna de las dos.

**CoinPayments** no incluye ZEC en su lista de monedas v2, en su lista anterior ni en su API de monedas vigentes; además, su artículo sobre Zcash ahora redirige a la página principal.

**CoinGate** no incluye ZEC en su página de monedas compatibles ni en su API pública. No se anunció que lo retiraran, así que se desconocen el motivo y la fecha.

Si alguno vuelve a aceptar Zcash, añádelo de nuevo e indica una fecha de verificación actualizada.

## Cómo mantener esta página al día

La compatibilidad con monedas de privacidad cambia con frecuencia, así que esta página depende de la fecha de su última verificación. Cuando la revises:

1. Consulta la lista de monedas o la API del propio proveedor. Las listas de terceros estaban desactualizadas para ambos procesadores que se quitaron más arriba.
2. Comprueba qué tipos de direcciones de Zcash admite. «Admite Zcash» suele significar que solo acepta direcciones transparentes.
3. Actualiza la fecha de verificación en la tabla y en la sección del proveedor.
