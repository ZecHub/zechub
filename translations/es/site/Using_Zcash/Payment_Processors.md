<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Procesadores de Zcash Payment

Ocho formas de aceptar ZEC como comercio, comparadas lado a lado. Verificamos cada opción en el sitio y la API del proveedor el **29 de julio de 2026**. La compatibilidad con monedas de privacidad cambia a menudo, así que confírmala en el sitio del proveedor antes de integrarla.

## Cuál elegir

Para tener la máxima privacidad y control, usa **BTCPay Server**, un **CipherPay** autoalojado o **Zcash Payment Service** si puedes añadir un poco de código a tu sitio. Los tres son blindados, de código abierto y no guardan fondos por ti.

Para aceptar pagos en una tienda en vez de por internet, usa **Flexa**.

Si te sirve una pasarela alojada que acepte pagos transparentes, usa **NOWPayments**. **Plisio** suspendió los pagos (consulta el aviso fechado en su sección más abajo), así que por ahora no la elijas.

Conviene recordar una salvedad: un procesador que solo admite pagos transparentes publica en la blockchain el importe y la dirección de cada pago. Además, con cualquier procesador alojado y sin custodia, entregas tu clave de visualización, así que la empresa puede ver tus pagos aunque no pueda gastarlos. El autoalojamiento es la única forma de evitarlo.

**Aviso sobre el servicio ZGo, 29 de julio de 2026.** El backend de ZGo en api.zgo.cash devolvió HTTP 503 en todos los endpoints mientras se verificaba esta página. El proyecto no está abandonado y su responsable participó activamente en la comunidad este mes, pero confirma que el servicio esté funcionando antes de depender de él.

## Comparar las opciones

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJ、MS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]

### Cómo leer las fichas

- **Custodia** indica si el procesador guarda tus ZEC. Si no tiene custodia, los fondos van a una billetera que controlas.
- **ZEC blindado** indica si puedes recibir pagos en el pool blindado. «Solo transparente» significa que el importe y las direcciones son públicos en la blockchain.
- **Autoalojamiento** indica si puedes ejecutar el software por tu cuenta, sin ninguna empresa de intermediaria.
- **Comisión para el comercio** excluye las Zcash comisiones de red, que alguien paga en todos los casos.

Cuando un proveedor no publica un dato, la ficha indica «no especificado» o «no documentado» en vez de hacer conjeturas. Eso no equivale a «ninguno».

## [CipherPay](https://www.cipherpay.app)

*Acepta Zcash en minutos, sin custodia, sin datos del comprador ni intermediarios.*

Le das a CipherPay una clave de solo lectura, así que los pagos van directamente a tu propia billetera y el servicio nunca guarda fondos. Usa una dirección nueva para cada factura.

Solo Orchard. No admite Sapling ni pagos transparentes, aunque el archivo README del repositorio menciona Sapling.

Cuesta un 1 % por pago y nada si lo ejecutas por tu cuenta. Todo es de código abierto, como binario Rust con SQLite o como imagen Docker. No requiere KYC y los compradores no necesitan una cuenta.

Las integraciones incluyen Shopify, WooCommerce, una API REST, una página de pago alojada, enlaces de pago y códigos QR para pagos en persona.

Ten en cuenta dos cosas. Se lanzó en febrero de 2026 y no tiene ninguna auditoría de seguridad publicada. Además, en el nivel alojado, el operador guarda tu clave de visualización, por lo que puede ver tus pagos. El autoalojamiento lo evita. Los pagos blindados también son definitivos, así que para hacer un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server es un procesador de pagos con criptomonedas, de código abierto y autoalojado.*

Es la opción más sólida en cuanto a custodia. El backend de la billetera es de solo lectura y no guarda ninguna frase semilla ni clave secreta, así que ni siquiera un servidor comprometido puede gastar tus fondos.

Solo admite pagos blindados: Sapling, Orchard y direcciones unificadas. No ofrece una alternativa transparente, así que no cuentes con ella.

Para instalarlo necesitas la bifurcación btcpay-zcash Docker en la rama feat/zec, además de una clave de visualización exportada desde una billetera como Zkool o Zingo. De forma predeterminada, se conecta a un lightwalletd remoto, o puedes ejecutar Zebra y lightwalletd por tu cuenta.

Hay una limitación que conviene conocer: el complemento usa una sola billetera Zcash para todas las tiendas de una instancia, así que no lo ejecutes en un servidor compartido. Se está trabajando en habilitar billeteras para cada tienda.

El software no cobra ninguna tarifa. Tú pagas las Zcash comisiones de red y el alojamiento.

**Última verificación:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Un procesador Zcash payment gratuito y autoalojado para comercios en línea, que se ejecuta como contenedor Docker o se integra como crate Rust.*

Un procesador gratuito y de código abierto (MIT) creado por Andrew Arnott, quien ya lo usa para procesar pagos reales en su propia aplicación.

Solo guarda una clave de visualización de entrada (una UIVK). Puede ver cuándo llegan los pagos, pero no gastarlos, así que ni siquiera un servidor comprometido puede mover tus fondos. La clave permanece en tu propio servidor, de modo que ninguna empresa puede ver tus pagos.

Cada proceso de pago genera una dirección unificada nueva con receptores Sapling y Orchard, pero sin receptor transparente. Los pagos van directamente a tu propia billetera.

No cobra ninguna tarifa, no requiere cuenta ni tiene medidor de uso. Tú pagas las Zcash comisiones de red y el alojamiento.

Solo funciona autoalojado: como contenedor Docker independiente o como crate Rust dentro de una aplicación que ya ejecutas. Lee la red desde el servidor lightwalletd que elijas, así que no necesitas un nodo completo.

La configuración requiere código, no un complemento. Al pagar, tu sitio solicita al servicio una dirección de pago y un código QR, y el servicio avisa a tu sitio cuando llegan los fondos mediante webhooks firmados. Hay un cliente npm para backends JavaScript y TypeScript, además de una [tienda de demostración](https://github.com/nerdcash/zcash-payment-demo-store) de código abierto que puedes copiar. No hay complemento para Shopify ni WooCommerce, así que necesitas controlar el código de tu sitio o contar con un desarrollador que pueda hacerlo.

Ten en cuenta lo siguiente. Es nuevo: el repositorio empezó en junio de 2026, el cliente npm está en la versión 0.1, todavía no hay versiones etiquetadas y no se ha publicado ninguna auditoría de seguridad. Su API no tiene inicio de sesión propio, así que mantenla en una red privada y nunca la expongas a internet. Además, como ocurre con cualquier pago blindado, para hacer un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo es una plataforma de pago electrónico que conecta directamente a tus clientes contigo, sin terceros.*

Es una caja registradora que ejecutas en el navegador, así que una laptop, tableta o teléfono se convierte en una terminal de pago. También hay un complemento WooCommerce y una API REST. Vergara Technologies la creó y Zcash Community Grants la financió, incluido el paso de zcashd a Zebra.

Los fondos van directamente del cliente a tu billetera, sin intermediarios.

Admite pagos blindados con Sapling y Orchard mediante direcciones unificadas, y sigue ZIP 321. Ninguna fuente actual indica que admita direcciones transparentes, así que esta página ya no lo afirma.

No puedes autoalojarla realmente. ZGo ejecuta la infraestructura Zcash por ti y no publica una guía de despliegue. El código fuente está disponible en el servidor Git del responsable, aunque la copia de GitLab que suele encontrarse es una réplica desactualizada de 2022.

Tampoco es gratis. ZGo vende sesiones prepagadas y requiere una sesión Pro para WooCommerce, pero la página de precios no está disponible actualmente, así que no se indica ninguna cifra.

**Última verificación:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa es una red de pagos que permite a los clientes gastar activos digitales, incluido Zcash, en comercios minoristas desde una billetera de autocustodia.*

Flexa no es una pasarela de pago, así que no sustituye a las demás opciones de esta lista. El cliente abre una billetera compatible con Flexa, como Zodl, muestra un código de un solo uso y la tienda lo escanea. No hay factura ZEC ni complemento para comercio electrónico.

El cliente conserva sus propias monedas hasta el momento de pagar. Como comercio, nunca recibes ZEC. Flexa te paga en la moneda que elijas, así que ellos se encargan de la parte relacionada con las criptomonedas.

El anuncio de Flexa describe la integración de Zcash como una forma de pagar con ZEC blindado. No se publica en ninguna parte a qué tipo de dirección envía los fondos Flexa.

La comisión es del 1 % por pago e incluye la conversión y la custodia sin coste adicional.

Funciona en Estados Unidos y, desde julio de 2026, en 37 países y territorios de SEPA. No se especifica si ZEC en particular se puede gastar en Europa.

**Última verificación:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments es una pasarela de pagos con criptomonedas que permite a los comercios aceptar fácilmente Zcash payments y donaciones.*

No admite pagos blindados. Su documentación indica que se debe configurar una dirección transparente para Zcash, y ZEC es la única moneda que destaca de ese modo. Todos los pagos que recibes son públicos en la blockchain.

Por defecto, no tiene custodia. Sus preguntas frecuentes indican que no guarda fondos ni tiene nunca las claves privadas. Hay un saldo de custodia opcional, así que revisa la configuración de tu cuenta si necesitas asegurarte.

Las comisiones son del 0,5 % para un pago directo o del 1 % para pagos multidivisa, con tipo de cambio fijo o con «comisión pagada por el usuario», más las comisiones de red.

Está disponible en todo el mundo salvo donde la ley lo prohíba. No necesitas KYC para empezar a aceptar criptomonedas; solo para retirar dinero fiduciario.

**Última verificación:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio es una pasarela de pagos con criptomonedas que ha indicado que admite Zcash. El procesamiento de pagos está suspendido actualmente; consulta el aviso fechado más arriba.*

> **Pagos suspendidos: verificado el 12 de noviembre de 2026.** La Plisio[página de inicio](https://plisio.net/) indica que los pagos entrantes y salientes están suspendidos temporalmente mientras se realizan trabajos para restablecer el servicio. Consulta con el proveedor antes de enviar fondos. La página específica de Zcash devuelve actualmente un error 404; esto no demuestra que se haya retirado ZEC de la lista. Los datos sobre comisiones, custodia y tipos de dirección admitidos que aparecen más abajo se revisaron por última vez el 29 de julio de 2026 y no se han vuelto a verificar.

Considera que tiene custodia. El material de marketing de Plisio lo describe como un servicio sin custodia, pero sus propias páginas de ayuda mencionan saldos guardados en la plataforma, almacenamiento en frío y un proceso de retiro. No se pudo confirmar que no tenga custodia.

Plisio nunca especifica qué tipos de dirección Zcash utiliza, así que da por sentado que son transparentes hasta que alguien confirme lo contrario.

La billetera es gratuita; la pasarela y la API cuestan un 0,5 %, y White Label, un 1,5 %. White Label es una versión con la marca de tu empresa de su servicio alojado, no un servicio autoalojado.

No necesitas KYC para recibir pagos y no se publica ninguna lista de países restringidos.

**Última verificación:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay es una plataforma de pagos con criptomonedas compatible con Zcash payments.*

Binance rechaza ZEC enviados desde direcciones blindadas. Ese rechazo fue el motivo por el que se crearon las direcciones TEX.

Tiene custodia completa. Los pagos se mueven off-chain entre billeteras de Binance Pay, y necesitas una cuenta de Binance verificada.

Las transferencias entre billeteras son gratuitas; los pagos a comercios cuestan un 0,8 %, con un máximo de 5 USD, y los comercios de Mini Program pagan un 1 %.

Comprueba la disponibilidad en tu región antes de depender del servicio. Binance Pay no está disponible en algunos países y sectores; ZEC dejó de estar disponible para usuarios de Francia, España, Italia y Polonia en 2023, y el servicio en el EEE se ha visto afectado por MiCA.

**Última verificación:** 2026-07-29

## Ya no acepta ZEC

Ambos proveedores aparecían antes en esta página. El 29 de julio de 2026 se revisaron las listas de monedas vigentes de cada proveedor y Zcash ya no aparece en ninguna de las dos.

**CoinPayments** no incluye ZEC en su lista de monedas v2, su lista heredada ni su API de monedas vigentes, y el Zcash artículo ahora redirige a la página de inicio.

**CoinGate** no incluye ZEC en su página de monedas admitidas ni en su API pública. No se anunció que se retirara de la lista, así que se desconocen el motivo y la fecha.

Si alguno vuelve a aceptar Zcash, añádelo de nuevo con una fecha de verificación reciente.

## Cómo mantener esta página actualizada

La compatibilidad con monedas de privacidad cambia, así que esta página solo es tan precisa como su última verificación. Cuando la revises:

1. Comprueba la lista de monedas o la API del propio proveedor. Las listas de terceros estaban desactualizadas para los dos procesadores retirados más arriba.
2. Comprueba qué tipos de dirección de Zcash se admiten. «Admite Zcash» suele significar que solo admite direcciones transparentes.
3. Actualiza la fecha de verificación en la tabla y en la sección del proveedor correspondiente.
