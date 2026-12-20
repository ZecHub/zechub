<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Procesadores de Zcash Payment

Ocho formas de aceptar ZEC como comercio, comparadas lado a lado. Cada una se verificó consultando el sitio web y la API del proveedor el **29 de julio de 2026**. La compatibilidad con monedas de privacidad cambia a menudo, así que confírmala en el sitio del proveedor antes de integrarla.

## Cuál elegir

Para tener la mayor privacidad y control, usa **BTCPay Server**, un **CipherPay** autoalojado o **Zcash Payment Service** si puedes añadir algo de código a tu sitio. Los tres son blindados, de código abierto y no guardan tus fondos.

Para aceptar pagos en una tienda física en lugar de por Internet, usa **Flexa**.

Si buscas una pasarela alojada donde aceptes pagos transparentes, usa **NOWPayments**. **Plisio** ha suspendido los pagos (consulta el aviso fechado en su sección más abajo), así que por ahora no lo elijas.

Conviene repetir una advertencia: un procesador que solo admite pagos transparentes publica en la blockchain el importe y la dirección de cada pago. Además, con cualquier procesador alojado no custodio, compartes tu clave de visualización, así que la empresa puede ver tus pagos aunque no pueda gastarlos. El autoalojamiento es la única forma de evitarlo.

**Advertencia sobre el servicio ZGo, 29 de julio de 2026.** El backend de ZGo en api.zgo.cash devolvió HTTP 503 en todos los endpoints mientras se revisaba esta página. El proyecto no está abandonado y su responsable participó activamente en la comunidad este mes, pero confirma que el servicio funciona antes de depender de él.

## Comparación de opciones

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Cómo leer las fichas

- **Custodia** indica si el procesador guarda tus ZEC. Si no es custodio, los fondos van a una billetera que controlas.
- **ZEC blindado** indica si pueden pagarte en el pool blindado. «Solo transparente» significa que el importe y las direcciones son públicos en la blockchain.
- **Autoalojamiento** indica si puedes ejecutar el software por tu cuenta, sin ninguna empresa intermediaria.
- **Comisión para el comercio** excluye las comisiones de red de Zcash, que alguien paga en todos los casos.

Cuando un proveedor no publica algún dato, la ficha indica «no especificado» o «no documentado» en vez de hacer suposiciones. Eso no significa «ninguno».

## [CipherPay](https://www.cipherpay.app)

*Acepta Zcash en minutos, sin custodia, sin datos del comprador y sin intermediarios.*

Le das a CipherPay una clave de solo lectura, así que los pagos van directamente a tu propia billetera y nunca guarda fondos. Usa una dirección nueva para cada factura.

Solo Orchard. No admite Sapling ni pagos transparentes, aunque el archivo README del repositorio menciona Sapling.

Cuesta un 1 % por pago y es totalmente gratis si lo ejecutas por tu cuenta. Todo el sistema es de código abierto: se ofrece como binario Rust con SQLite o como imagen Docker. No hay KYC ni los compradores necesitan una cuenta.

Las integraciones incluyen Shopify, WooCommerce, una API REST, checkout alojado, enlaces de pago y códigos QR para pagos en persona.

Hay dos aspectos que conviene tener en cuenta. Se lanzó en febrero de 2026 y no tiene ninguna auditoría de seguridad publicada. Además, en el plan alojado, el operador guarda tu clave de visualización, así que puede ver tus pagos. El autoalojamiento evita eso. Los pagos blindados también son definitivos, así que para hacer un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server es un procesador de pagos con criptomonedas, de código abierto y autoalojado.*

Es la opción más sólida en cuanto a custodia. El backend de su billetera es de solo lectura y no guarda ninguna semilla ni clave secreta, así que ni siquiera un servidor comprometido puede gastar tu dinero.

Solo admite pagos blindados a través de Sapling, Orchard y direcciones unificadas. No ofrece ninguna alternativa transparente, así que no cuentes con ella.

Para instalarlo necesitas el fork btcpay-zcash de Docker en la rama feat/zec, además de una clave de visualización exportada desde una billetera como Zkool o Zingo. De forma predeterminada se conecta a un lightwalletd remoto, aunque también puedes ejecutar Zebra y lightwalletd por tu cuenta.

Hay una limitación que debes conocer: el plugin usa una sola billetera Zcash para todas las tiendas de una instancia, así que no lo ejecutes en un servidor compartido. Ya están trabajando para admitir billeteras por tienda.

El software no cobra ninguna tarifa. Pagas las comisiones de red de Zcash y el alojamiento que necesites.

**Última verificación:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Un procesador Zcash payment gratuito y autoalojado para comercios en línea, que se ejecuta en un contenedor Docker o se integra como un crate Rust.*

Un procesador gratuito y de código abierto (MIT) creado por Andrew Arnott, quien ya lo usa para aceptar pagos reales en su propia aplicación.

Solo guarda una clave de visualización entrante (una UIVK). Puede ver los pagos cuando llegan, pero no gastarlos; por tanto, ni siquiera un servidor comprometido puede mover tus fondos. La clave permanece en tu propio servidor, así que ninguna empresa ve tus pagos.

Cada checkout genera una dirección unificada nueva con receptores Sapling y Orchard, pero sin receptor transparente. Los pagos van directamente a tu propia billetera.

No hay comisiones, cuentas ni límites de uso. Pagas las comisiones de red de Zcash y el alojamiento.

Solo se puede autoalojar: como un contenedor Docker o un crate Rust dentro de una aplicación que ya ejecutes. Lee la red desde el servidor lightwalletd que elijas, así que no necesitas un nodo completo.

La configuración requiere código, no un plugin. Durante el checkout, tu sitio solicita al servicio una dirección de pago y un código QR, y el servicio avisa a tu sitio cuando llega el dinero mediante webhooks firmados. Hay un cliente npm para backends JavaScript y TypeScript, y una [tienda de demostración](https://github.com/nerdcash/zcash-payment-demo-store) de código abierto que puedes usar como modelo. No hay ningún plugin para Shopify ni WooCommerce, así que necesitas controlar el código de tu sitio o contar con un desarrollador que pueda hacerlo.

Hay varios aspectos que conviene tener en cuenta. Es nuevo: el repositorio se creó en junio de 2026, el cliente npm está en la versión 0.1, todavía no hay versiones etiquetadas y no se ha publicado ninguna auditoría de seguridad. Su API no tiene inicio de sesión propio, así que mantenla en una red privada y nunca la expongas a Internet. Y, como ocurre con cualquier pago blindado, para hacer un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo es una plataforma de pagos electrónicos que conecta directamente a tus clientes contigo, sin intermediarios.*

Es una caja registradora que se ejecuta en un navegador y convierte un portátil, una tableta o un teléfono en un terminal de pago. También tiene un plugin WooCommerce y una API REST. La creó Vergara Technologies y la financió Zcash Community Grants, incluida la transición de zcashd a Zebra.

Los fondos pasan directamente del cliente a tu billetera, sin intermediarios.

Admite pagos blindados mediante Sapling y Orchard a través de direcciones unificadas, y sigue ZIP 321. Ninguna fuente actual indica que admita direcciones transparentes, así que esta página ya no lo afirma.

En la práctica, no puedes autoalojarlo. ZGo ejecuta la infraestructura Zcash por ti y no publica ninguna guía de implementación. El código fuente está disponible en el servidor Git del propio responsable, aunque la copia de GitLab que suele encontrarse es un espejo desactualizado de 2022.

Tampoco es gratis. ZGo vende sesiones prepagadas y requiere una sesión Pro para WooCommerce, pero la página de precios no está disponible en este momento, así que aquí no se indica ningún importe.

**Última verificación:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa es una red de pagos que permite a los clientes gastar activos digitales, incluido Zcash, en establecimientos comerciales desde una billetera de autocustodia.*

Flexa no es una pasarela de checkout, así que no sustituye a las demás opciones de esta lista. El cliente abre una billetera compatible con Flexa, como Zodl, muestra un código de un solo uso y el comercio lo escanea. No hay ninguna factura ZEC ni plugin de comercio electrónico.

El cliente conserva sus monedas hasta el momento de pagar. Como comercio, nunca recibes ZEC. Flexa te paga en la moneda que elijas, así que ellos se encargan de la parte relacionada con las criptomonedas.

El anuncio de Flexa describe la integración con Zcash como una forma de pagar con ZEC blindado. No se ha publicado qué tipo de dirección usa Flexa para recibir los fondos.

La comisión es del 1 % por pago e incluye la conversión y la custodia, sin coste adicional.

Funciona en Estados Unidos y, desde julio de 2026, en 37 países y territorios de SEPA. No se especifica si se puede gastar ZEC en particular en Europa.

**Última verificación:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments es una pasarela de pagos con criptomonedas que permite a los comercios aceptar Zcash payments y donaciones fácilmente.*

No admite pagos blindados. Su documentación indica que hay que configurar una dirección transparente para Zcash, y ZEC es la única moneda que destaca de ese modo. Todos los pagos que recibes son públicos en la blockchain.

Por defecto, no tiene custodia. Sus preguntas frecuentes indican que no guarda fondos ni mantiene claves privadas. Hay un saldo opcional en custodia, así que revisa la configuración de tu cuenta si necesitas asegurarte.

Las comisiones son del 0,5 % para un pago directo o del 1 % para pagos multidivisa, con tipo de cambio fijo o con la opción «la comisión la paga el usuario», más las comisiones de red.

Está disponible en todo el mundo, salvo donde la ley lo prohíba. No necesitas KYC para empezar a aceptar criptomonedas; solo lo necesitas para retirar dinero fiduciario.

**Última verificación:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio es una pasarela de pagos con criptomonedas que ha incluido compatibilidad con Zcash. El procesamiento de pagos está suspendido actualmente; consulta el aviso fechado más arriba.*

> **Pagos suspendidos: verificado el 12 de noviembre de 2026.** La Plisio [página de inicio](https://plisio.net/) indica que los pagos entrantes y salientes están suspendidos temporalmente mientras se llevan a cabo las tareas de restauración. Consulta con el proveedor antes de enviar fondos. La página específica de Zcash devuelve actualmente un error 404; esto no demuestra que ZEC haya dejado de estar disponible. Los datos sobre comisiones, custodia y compatibilidad con direcciones que aparecen más abajo se revisaron por última vez el 29 de julio de 2026 y no se han vuelto a verificar.

Considera que tiene custodia. La publicidad de Plisio lo describe como no custodio, pero sus propias páginas de ayuda hablan de saldos guardados en la plataforma, almacenamiento en frío y un proceso de retiro. No se pudo confirmar que no tenga custodia.

Plisio nunca especifica qué tipos de direcciones Zcash utiliza, así que, hasta que alguien confirme lo contrario, asume que son transparentes.

La billetera es gratuita; la pasarela y la API cuestan un 0,5 %, y White Label cuesta un 1,5 %. White Label es una versión con marca propia de su servicio alojado, no una opción de autoalojamiento.

No necesitas KYC para recibir pagos y no se publica ninguna lista de países restringidos.

**Última verificación:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay es una plataforma de pagos con criptomonedas compatible con Zcash payments.*

Binance rechaza los ZEC enviados desde direcciones blindadas. Ese rechazo es la razón por la que se crearon las direcciones TEX.

Tiene custodia total. Los pagos se mueven off-chain entre billeteras de Binance Pay y necesitas una cuenta verificada de Binance.

Las transferencias entre billeteras son gratuitas; los pagos a comercios cuestan un 0,8 %, con un máximo de 5 USD, y los comercios que usan Mini Program pagan un 1 %.

Comprueba la disponibilidad en tu zona antes de depender de este servicio. Binance Pay no está disponible en algunos países y sectores, ZEC dejó de estar disponible para usuarios de Francia, España, Italia y Polonia en 2023, y el servicio en el EEE se ha visto afectado por MiCA.

**Última verificación:** 2026-07-29

## Ya no acepta ZEC

Ambos se incluían aquí anteriormente. Las listas de monedas vigentes de cada proveedor se comprobaron el 29 de julio de 2026 y Zcash ya no aparece en ninguna de las dos.

**CoinPayments** no incluye ZEC en su lista de monedas v2, en la lista heredada ni en su API de monedas activas, y su artículo sobre Zcash ahora redirige a la página de inicio.

**CoinGate** no incluye ZEC en su página de monedas compatibles ni en su API pública. No se anunció que dejara de aceptarla, así que se desconocen el motivo y la fecha.

Si cualquiera de los dos vuelve a aceptar Zcash, añádelo de nuevo e indica una fecha de verificación actualizada.

## Cómo mantener esta página al día

La compatibilidad con monedas de privacidad cambia constantemente, así que la información de esta página depende de cuándo se hizo la última comprobación. Cuando la revises:

1. Consulta la lista de monedas o la API del proveedor. Las listas de terceros estaban desactualizadas para los dos procesadores que se quitaron arriba.
2. Comprueba qué tipos de dirección de Zcash son compatibles. «Compatible con Zcash» suele referirse únicamente a direcciones transparentes.
3. Actualiza la fecha de verificación en la tabla y en la sección del proveedor.
