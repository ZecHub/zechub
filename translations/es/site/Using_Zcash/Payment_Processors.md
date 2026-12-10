<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Procesadores

Ocho formas de aceptar ZEC como comerciante, comparadas lado a lado. Cada una se verificó en el sitio web y la API del proveedor el **29 July 2026**. La compatibilidad con las monedas de privacidad cambia a menudo, así que confírmala en el sitio del proveedor antes de integrarla.

## Cuál elegir

Para obtener la máxima privacidad y control, usa **BTCPay Server**, un **CipherPay** autohospedado o **Zcash Payment Service** si puedes añadir un poco de código a tu sitio. Los tres están protegidos, son de código abierto y no custodian fondos por ti.

Para aceptar pagos en una tienda en vez de en línea, usa **Flexa**.

Para una pasarela alojada en la que se acepten pagos transparentes, usa **NOWPayments**. **Plisio** ha suspendido los pagos (consulta el aviso fechado en su entrada más abajo), así que por ahora no lo elijas.

Conviene repetir una advertencia: un procesador que solo admite pagos transparentes publica cada importe y dirección de pago en la cadena de bloques. Además, con cualquier procesador alojado y no custodial, entregas tu clave de visualización, por lo que la empresa puede ver tus pagos aunque no pueda gastarlos. El autoalojamiento es la única forma de evitarlo.

**Aviso sobre el servicio ZGo, 29 July 2026.** El backend de ZGo en api.zgo.cash devolvió HTTP 503 en todos los endpoints mientras se verificaba esta página. El proyecto no está abandonado y su responsable estuvo activo en la comunidad este mes, pero confirma que el servicio esté funcionando antes de depender de él.

## Comparación de las opciones

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvLXBheW1lbnRzLXN1c3BlbmRlZCIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]
### Cómo leer las tarjetas

- **Custodia** indica si el procesador retiene tus ZEC. Sin custodia significa que se envían a una billetera que controlas.
- **ZEC blindado** indica si pueden pagarte al pool blindado. Solo transparente significa que el monto y las direcciones son públicos en la cadena de bloques.
- **Alojamiento propio** indica si puedes ejecutar el software por tu cuenta, sin ninguna empresa intermediaria.
- **Comisión del comerciante** excluye las comisiones de red de Zcash, que alguien paga en todos los casos.

Cuando un proveedor no publica cierta información, la entrada dice «no especificado» o «no documentado», en lugar de hacer conjeturas. Eso no equivale a «no».

## [CipherPay](https://www.cipherpay.app)

*Acepta Zcash en minutos, sin custodia, cero datos del comprador, sin intermediarios.*

Le das a CipherPay una clave de solo lectura, así que los pagos van directamente a tu propia billetera y nunca retiene fondos. Usa una dirección nueva para cada factura.

Solo Orchard. No hay compatibilidad con Sapling ni con transparente, aunque el README del repositorio menciona Sapling.

Cuesta 1% por pago, y nada en absoluto si lo ejecutas por tu cuenta. Todo es de código abierto, como binario de Rust con SQLite o como imagen de Docker. No hay KYC y los compradores no necesitan una cuenta.

Las integraciones incluyen Shopify, WooCommerce, una API REST, pago alojado, enlaces de pago y códigos QR para pagos en persona.

Hay dos aspectos a sopesar. Se lanzó en febrero de 2026 y no tiene ninguna auditoría de seguridad publicada. Además, en el nivel alojado, el operador conserva tu clave de visualización, por lo que puede ver tus pagos. El alojamiento propio elimina ese riesgo. Los pagos blindados también son definitivos, así que para un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server es un procesador de pagos en criptomonedas de código abierto y autohospedado.*

Es la opción más sólida en cuanto a custodia. Su backend de billetera es de solo lectura y no guarda ninguna semilla ni clave secreta, así que, aunque se comprometa el servidor, no pueden gastar tu dinero.

Solo blindado, compatible con Sapling, Orchard y las direcciones unificadas. No hay alternativa transparente, así que no cuentes con ella.

Para instalarlo necesitas la bifurcación btcpay-zcash de Docker en la rama feat/zec, además de una clave de visualización exportada desde una billetera como Zkool o Zingo. De forma predeterminada, se conecta a un lightwalletd remoto, o puedes ejecutar Zebra y lightwalletd por tu cuenta.

Hay una limitación que debes conocer: el complemento usa una sola billetera de Zcash para todas las tiendas de una instancia, así que no lo ejecutes en un servidor compartido. Se está trabajando en billeteras por tienda.

El software en sí no tiene ninguna comisión. Pagas las comisiones de red de Zcash y lo que cueste tu alojamiento.

**Última verificación:** 2026-07-29
## [Servicio de pagos de Zcash](https://github.com/nerdcash/zcash-payment-service)

*Un procesador gratuito y autoalojado de Zcash payment para comercios en línea, ejecutado como contenedor Docker o integrado como crate Rust.*

Un procesador gratuito y de código abierto (MIT), creado por Andrew Arnott, que ya lo utiliza para aceptar pagos reales en su propia aplicación.

Solo conserva una clave de visualización entrante (una UIVK). Puede ver cómo llegan los pagos, pero no puede gastarlos, así que ni siquiera un servidor comprometido puede mover tus fondos. La clave permanece en tu propio servidor, por lo que ninguna empresa ve tus pagos tampoco.

Cada proceso de pago obtiene una dirección unificada nueva con receptores Sapling y Orchard, y sin uno transparente. Los pagos van directamente a tu propia cartera.

No hay comisiones, cuentas ni medidor de uso. Pagas las comisiones de red de Zcash y el alojamiento.

Solo se puede autoalojar: un contenedor Docker o un crate Rust dentro de una aplicación que ya ejecutes. Lee la cadena desde un servidor lightwalletd que tú elijas, así que no necesitas un nodo completo.

Para configurarlo hace falta escribir código, no instalar un plugin. En el momento del pago, tu sitio solicita al servicio una dirección de pago y un código QR, y el servicio avisa a tu sitio cuando llega el dinero mediante webhooks firmados. Hay un cliente npm para backends de JavaScript y TypeScript, y un [tienda de demostración](https://github.com/nerdcash/zcash-payment-demo-store) de código abierto que puedes copiar. No hay ningún plugin de Shopify ni de WooCommerce, así que necesitas controlar el código de tu sitio o contar con un desarrollador que lo controle.

Aspectos que debes sopesar. Es nuevo: el repositorio se creó en junio de 2026, el cliente npm está en la versión 0.1, todavía no hay versiones etiquetadas y no se ha publicado ninguna auditoría de seguridad. Su API no tiene sistema de inicio de sesión propio, así que mantenla en una red privada y nunca la expongas a internet. Y, como ocurre con cualquier pago protegido, para hacer un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo es una plataforma de pago electrónico que conecta directamente a tu cliente contigo, sin terceros.*

Un punto de venta que ejecutas en un navegador, para que un portátil, una tableta o un teléfono se conviertan en el terminal de pago. También hay un plugin de WooCommerce y una API REST. Vergara Technologies lo creó y Zcash Community Grants lo financió, incluido el cambio de zcashd a Zebra.

Los fondos van directamente del cliente a tu cartera, sin intermediarios.

Admite pagos protegidos, que cubren Sapling y Orchard mediante Direcciones Unificadas, y sigue ZIP 321. Ninguna fuente actual indica que gestione direcciones transparentes, así que esta página ya no afirma que lo haga.

En realidad, no puedes autoalojarlo. ZGo gestiona la infraestructura de Zcash por ti y no publica ninguna guía de implementación. El código fuente está disponible públicamente en el propio servidor Git del mantenedor, aunque la copia de GitLab que suele encontrarse es un espejo desactualizado de 2022.

Tampoco es gratuito. ZGo vende sesiones prepagadas y requiere una sesión de Pro para WooCommerce, pero la página de precios no está disponible actualmente, así que aquí no se indica ninguna cifra.

**Última verificación:** 2026-07-29
## [Flexa](https://flexa.co/)

*Flexa es una red de pagos que permite a los clientes gastar activos digitales, incluido Zcash, en establecimientos minoristas desde una billetera de autocustodia.*

Flexa no es una pasarela de pago para el checkout, así que no es un sustituto de las demás opciones de aquí. El cliente abre una billetera compatible con Flexa, como Zodl, muestra un código de un solo uso y el comercio lo escanea. No hay factura de ZEC ni plugin de comercio electrónico.

El cliente conserva sus monedas hasta el momento de pagar. Tú, como comerciante, nunca recibes ZEC. Flexa te liquida en la moneda que elijas, así que ellos se encargan del lado cripto.

El anuncio de Flexa describe la integración con Zcash como un pago con ZEC blindado. No se publica en ninguna parte a qué tipo de dirección envía Flexa.

La comisión es del 1% por pago, con conversión y custodia incluidas sin costo adicional.

Funciona en Estados Unidos y, desde julio de 2026, en 37 países y territorios de SEPA. No se indica si se puede gastar ZEC en particular en Europa.

**Última verificación:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments es una pasarela de pagos cripto que permite a los comerciantes aceptar Zcash payments y donaciones fácilmente.*

No admite pagos blindados. Su documentación indica que se configure una dirección transparente para Zcash, y ZEC es la única moneda que destacan de esa manera. Todos los pagos que recibes son públicos en la cadena de bloques.

No custodial de forma predeterminada. En sus preguntas frecuentes dicen que no almacenan fondos ni tienen nunca las claves privadas. Hay un saldo de custodia opcional, así que revisa la configuración de tu cuenta si necesitas asegurarte.

Las comisiones son del 0.5% para un pago directo o del 1% para pagos multidivisa, con tipo de cambio fijo o con la opción «la comisión la paga el usuario», más las comisiones de red.

Disponible en todo el mundo, excepto donde la ley lo prohíba. No necesitas pasar por KYC para empezar a aceptar criptomonedas, solo para retirar moneda fiduciaria.

**Última verificación:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio es una pasarela de pagos con criptomonedas que ha incluido compatibilidad con Zcash. El procesamiento de pagos está suspendido actualmente; consulta el aviso fechado anterior.*

> **Pagos suspendidos — comprobado el 12 de noviembre de 2026.** Plisio's [página de inicio](https://plisio.net/) indica que los pagos entrantes y salientes están suspendidos temporalmente mientras se llevan a cabo trabajos de restauración. Consulta con el proveedor antes de enviar fondos. La página específica de Zcash devuelve actualmente un error 404; esto no demuestra que se haya eliminado ZEC de la lista. Los detalles sobre comisiones, custodia y compatibilidad de direcciones que aparecen a continuación se revisaron por última vez el 29 de julio de 2026 y no se han vuelto a verificar.

Trátalo como custodial. El material promocional de Plisio lo presenta como no custodial, pero sus propias páginas de ayuda describen saldos mantenidos en la plataforma, almacenamiento en frío y un proceso de retirada. No se pudo confirmar la afirmación de que no es custodial.

Plisio nunca especifica qué tipos de direcciones de Zcash utiliza, así que da por hecho que son transparentes hasta que alguien confirme lo contrario.

La billetera es gratuita; la pasarela y la API cuestan un 0.5%, y White Label, un 1.5%. White Label es una versión con otra marca de su servicio alojado, no una instancia autoalojada.

No necesitas pasar por KYC para recibir pagos, y no se publica ninguna lista de países restringidos.

**Última verificación:** 2026-07-29
## [Binance Pay](https://pay.binance.com/en)

*Binance Pay es una plataforma de pagos con criptomonedas que admite Zcash payments.*

Binance rechaza ZEC enviados desde direcciones protegidas. Ese rechazo es la razón por la que se crearon las direcciones TEX.

Es totalmente custodial. Los pagos se mueven fuera de la cadena entre las billeteras de Binance Pay, y necesitas una cuenta verificada de Binance.

Las transferencias entre billeteras son gratuitas, los pagos a comerciantes cuestan un 0.8% con un máximo de 5 USD y los comerciantes de Mini Program pagan un 1%.

Comprueba la disponibilidad en tu región antes de depender de este servicio. Binance Pay no se ofrece en algunos países e industrias, ZEC ya no está disponible para usuarios de Francia, España, Italia y Polonia desde 2023, y el servicio en el EEE se ha visto interrumpido por MiCA.

**Última verificación:** 2026-07-29

## Ya no se acepta ZEC

Ambos proveedores aparecían aquí antes. Se comprobó la lista de monedas vigente de cada proveedor el 29 de julio de 2026, y Zcash ya no aparece en ninguna de las dos.

**CoinPayments** no incluye ZEC en su lista de monedas v2, en su lista heredada ni en su API de monedas vigente, y su artículo sobre Zcash ahora redirige a la página de inicio.

**CoinGate** no incluye ZEC en su página de monedas admitidas ni en su API pública. No se anunció que se dejara de admitir, así que se desconocen el motivo y la fecha.

Si alguno vuelve a admitir Zcash, añádelo de nuevo con una fecha de verificación reciente.

## Cómo mantener esta página actualizada

La compatibilidad con las monedas de privacidad cambia, así que la precisión de esta página depende de cuándo se comprobó por última vez. Cuando la revises:

1. Comprueba la lista de monedas o la API del propio proveedor. Las listas de terceros estaban desactualizadas para los dos procesadores eliminados arriba.
2. Comprueba qué tipos de direcciones de Zcash se admiten. «Admite Zcash» suele significar que solo admite direcciones transparentes.
3. Actualiza la fecha de verificación en la tabla y en la sección de ese proveedor.