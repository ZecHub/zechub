<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Procesadores de Zcash Payment

Ocho formas de aceptar ZEC como comerciante, comparadas lado a lado. Verificamos cada una en el sitio y la API del proveedor el **29 de julio de 2026**. La compatibilidad con monedas de privacidad cambia a menudo, así que confírmala en el sitio del proveedor antes de integrarla.

## Cuál elegir

Para obtener la mayor privacidad y control, usa **BTCPay Server**, un **CipherPay** autoalojado o **Zcash Payment Service** si puedes añadir un poco de código a tu sitio. Los tres son blindados, de código abierto y no guardan fondos en tu nombre.

Para aceptar pagos en una tienda física en vez de en línea, usa **Flexa**.

Para una pasarela alojada que acepte pagos transparentes, usa **NOWPayments**. **Plisio** ha suspendido los pagos (consulta el aviso fechado en su sección más abajo), así que por ahora no la elijas.

Conviene repetir una advertencia: un procesador que solo admite pagos transparentes publica en la blockchain el importe y la dirección de cada pago. Además, con cualquier procesador alojado no custodio, le entregas tu clave de visualización, así que la empresa puede ver tus pagos aunque no pueda gastarlos. El autoalojamiento es la única forma de evitarlo.

**Aviso sobre el servicio de ZGo, 29 de julio de 2026.** El backend de ZGo en api.zgo.cash devolvió HTTP 503 en todos los endpoints durante la revisión de esta página. El proyecto no está abandonado y su responsable participó activamente en la comunidad este mes, pero confirma que el servicio está en funcionamiento antes de depender de él.

## Comparación de opciones

[[

### Cómo leer las tarjetas

- **Custodia** indica si el procesador guarda tus ZEC. Si no es custodio, los fondos van a una billetera que controlas.
- **ZEC blindado** indica si puedes recibir pagos en el pool blindado. «Solo transparente» significa que el importe y las direcciones son públicos en la blockchain.
- **Autoalojamiento** indica si puedes ejecutar el software por tu cuenta, sin una empresa intermediaria.
- **Comisión para comerciantes** excluye las tarifas de red de Zcash, que alguien paga en todos los casos.

Cuando un proveedor no publica algún dato, la entrada dice «no indicado» o «no documentado» en vez de hacer conjeturas. Eso no equivale a «no».

## [CipherPay](https://www.cipherpay.app)

*Acepta Zcash en minutos, sin custodia, sin datos del comprador y sin intermediarios.*

Le das a CipherPay una clave de solo lectura, así que los pagos van directamente a tu billetera y nunca guarda fondos. Usa una dirección nueva para cada factura.

Solo Orchard. No admite Sapling ni pagos transparentes, aunque el archivo README del repositorio menciona Sapling.

Cuesta un 1 % por pago y es totalmente gratuito si lo ejecutas por tu cuenta. Todo el sistema es de código abierto: puedes usarlo como binario de Rust con SQLite o como imagen de Docker. No requiere KYC ni una cuenta para los compradores.

Las integraciones incluyen Shopify, WooCommerce, una API REST, pago alojado, enlaces de pago y códigos QR para pagos en persona.

Hay dos aspectos que conviene considerar. Se lanzó en febrero de 2026 y no tiene ninguna auditoría de seguridad publicada. Además, en el plan alojado, el operador guarda tu clave de visualización y puede ver tus pagos. El autoalojamiento lo evita. Los pagos blindados también son definitivos, así que para hacer un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server es un procesador de pagos en criptomonedas de código abierto y autoalojado.*

Es la opción más sólida en cuanto a custodia. Su backend de billetera es de solo lectura y no guarda ninguna semilla ni clave secreta, así que ni siquiera un servidor comprometido puede gastar tus fondos.

Solo admite pagos blindados: Sapling, Orchard y direcciones unificadas. No ofrece una opción transparente, así que no cuentes con ella.

Para instalarlo necesitas el fork btcpay-zcash Docker en la rama feat/zec, además de una clave de visualización exportada desde una billetera como Zkool o Zingo. De forma predeterminada, se conecta a un lightwalletd remoto, o puedes ejecutar Zebra y lightwalletd por tu cuenta.

Hay una limitación que debes tener en cuenta: el plugin utiliza una sola billetera Zcash para todas las tiendas de una instancia, así que no lo ejecutes en un servidor compartido. Ya están trabajando para permitir billeteras por tienda.

El software no tiene ningún costo. Pagas las tarifas de red de Zcash y el alojamiento.

**Última verificación:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Un procesador Zcash payment gratuito y autoalojado para comerciantes en línea, que se ejecuta como contenedor de Docker o se integra como crate de Rust.*

Un procesador gratuito y de código abierto (MIT) creado por Andrew Arnott, quien ya lo usa para procesar pagos reales en su propia aplicación.

Solo guarda una clave de visualización entrante (una UIVK). Puede ver cuándo llegan los pagos, pero no puede gastarlos, así que ni siquiera un servidor comprometido puede mover tus fondos. La clave permanece en tu propio servidor, por lo que ninguna empresa puede ver tus pagos.

Cada pago utiliza una dirección unificada nueva, con receptores Sapling y Orchard, pero sin receptor transparente. Los pagos van directamente a tu billetera.

No tiene comisiones, no requiere cuenta ni limita el uso. Pagas las tarifas de red de Zcash y el alojamiento.

Solo se puede autoalojar: como un contenedor de Docker o un crate de Rust dentro de una aplicación que ya ejecutas. Lee la red desde el servidor lightwalletd que elijas, así que no necesitas un nodo completo.

Para configurarlo necesitas escribir código; no basta con instalar un plugin. En el momento del pago, tu sitio solicita al servicio una dirección de pago y un código QR. Después, el servicio avisa a tu sitio cuando llega el dinero mediante webhooks firmados. Hay un cliente npm para backends JavaScript y TypeScript, y una [tienda de demostración](https://github.com/nerdcash/zcash-payment-demo-store) de código abierto que puedes usar como modelo. No hay ningún plugin para Shopify ni para WooCommerce, así que necesitas controlar el código de tu sitio o contar con un desarrollador que pueda hacerlo.

Hay varios aspectos que conviene considerar. Es un proyecto nuevo: el repositorio se inició en junio de 2026, el cliente npm está en la versión 0.1, todavía no hay versiones publicadas con etiquetas y no existe ninguna auditoría de seguridad publicada. Su API no tiene inicio de sesión propio, así que mantenla en una red privada y nunca la expongas a internet. Además, como ocurre con cualquier pago blindado, para hacer un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo es una plataforma de pagos electrónicos que conecta directamente a tu cliente contigo, sin terceros.*

Es una caja registradora que ejecutas en un navegador, para convertir una laptop, una tableta o un teléfono en un terminal de pago. También ofrece un plugin de WooCommerce y una API REST. Vergara Technologies la desarrolló con financiación de Zcash Community Grants, incluido el paso de zcashd a Zebra.

Los fondos van directamente del cliente a tu billetera, sin intermediarios.

Admite pagos blindados con Sapling y Orchard mediante direcciones unificadas y sigue ZIP 321. Ninguna fuente actual indica que admita direcciones transparentes, así que esta página ya no lo afirma.

En la práctica, no puedes autoalojarla. ZGo se encarga de la infraestructura de Zcash y no publica ninguna guía de implementación. El código fuente está disponible públicamente en el servidor Git del propio responsable, aunque la copia de GitLab que suele encontrarse es un espejo desactualizado de 2022.

Tampoco es gratuita. ZGo vende sesiones prepagadas y requiere una sesión Pro para WooCommerce, pero la página de precios no está disponible actualmente, así que aquí no se indica ningún importe.

**Última verificación:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa es una red de pagos que permite a los clientes gastar activos digitales, incluido Zcash, en tiendas físicas desde una billetera de autocustodia.*

Flexa no es una pasarela de pago, así que no sirve como alternativa de intercambio a las demás opciones de esta lista. El cliente abre una billetera compatible con Flexa, como Zodl, muestra un código de un solo uso y la tienda lo escanea. No hay factura de ZEC ni plugin de comercio electrónico.

El cliente conserva sus monedas hasta el momento de pagar. Como comerciante, nunca recibes ZEC. Flexa te paga en la moneda que elijas, así que ellos se encargan de la parte relacionada con las criptomonedas.

El anuncio de Flexa describe su integración con Zcash como una forma de pagar con ZEC blindado. No se ha publicado qué tipo de dirección recibe Flexa.

La comisión es del 1 % por pago e incluye la conversión y la custodia, sin costo adicional.

Está disponible en Estados Unidos y, desde julio de 2026, en 37 países y territorios de SEPA. No se especifica si se puede gastar ZEC en particular en Europa.

**Última verificación:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments es una pasarela de pagos en criptomonedas que permite a los comerciantes aceptar Zcash payments y donaciones fácilmente.*

No admite pagos blindados. Su documentación indica que hay que configurar una dirección transparente para Zcash, y ZEC es la única moneda que destacan de ese modo. Todos los pagos que recibes son públicos en la blockchain.

De forma predeterminada, no es custodio. Según sus preguntas frecuentes, no guarda fondos ni mantiene claves privadas. Ofrece un saldo opcional en custodia, así que, si necesitas asegurarte, revisa la configuración de tu cuenta.

Las comisiones son del 0,5 % para un pago directo y del 1 % para pagos multidivisa, con tasa fija o con la opción de que el usuario pague la comisión; las tarifas de red se cobran aparte.

Está disponible en todo el mundo, salvo donde la ley lo prohíbe. No necesitas KYC para empezar a aceptar criptomonedas; solo para retirar dinero fiduciario.

**Última verificación:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio es una pasarela de pagos en criptomonedas que ha incluido compatibilidad con Zcash. El procesamiento de pagos está suspendido actualmente; consulta el aviso fechado más arriba.*

> **Pagos suspendidos: comprobado el 12 de noviembre de 2026.** Plisio indica en su [página de inicio](https://plisio.net/) que los pagos entrantes y salientes están suspendidos temporalmente mientras se realizan trabajos de restablecimiento. Consulta con el proveedor antes de enviar fondos. Su página específica para Zcash devuelve actualmente un error 404; esto no demuestra que ZEC haya sido retirado de la lista. Los detalles sobre comisiones, custodia y compatibilidad con direcciones que aparecen a continuación se revisaron por última vez el 29 de julio de 2026 y no se han vuelto a verificar.

Trátalo como un servicio en custodia. La publicidad de Plisio lo describe como no custodio, pero sus propias páginas de ayuda mencionan saldos guardados en la plataforma, almacenamiento en frío y un proceso de retiro. No se pudo confirmar que no sea custodio.

Plisio nunca especifica qué tipos de dirección Zcash utiliza, así que considera que son transparentes hasta que alguien confirme lo contrario.

La billetera es gratuita. La pasarela y la API cuestan un 0,5 %, y White Label un 1,5 %. White Label es una versión personalizada de su servicio alojado, no un servicio autoalojado.

No necesitas KYC para recibir pagos y no se publica ninguna lista de países restringidos.

**Última verificación:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay es una plataforma de pagos en criptomonedas compatible con Zcash payments.*

Binance rechaza los ZEC enviados desde direcciones blindadas. Ese rechazo es la razón por la que se crearon las direcciones TEX.

Es un servicio totalmente en custodia. Los pagos se transfieren off-chain entre billeteras de Binance Pay y necesitas una cuenta de Binance verificada.

Las transferencias entre billeteras son gratuitas. Los pagos a comerciantes cuestan un 0,8 %, con un límite de 5 USD, y los comerciantes del Mini Program pagan un 1 %.

Comprueba que esté disponible donde vives antes de depender del servicio. Binance Pay no se ofrece en algunos países ni sectores, ZEC dejó de estar disponible para usuarios de Francia, España, Italia y Polonia en 2023, y el servicio en el EEE se ha visto afectado por MiCA.

**Última verificación:** 2026-07-29

## Ya no acepta ZEC

Antes se incluían estos dos servicios. Revisamos las listas de monedas vigentes de cada proveedor el 29 de julio de 2026 y Zcash ya no aparece en ninguna de ellas.

**CoinPayments** no incluye ZEC en su lista de monedas v2, su lista antigua ni su API de monedas vigentes. Además, su artículo sobre Zcash ahora redirige a la página de inicio.

**CoinGate** no incluye ZEC en su página de monedas compatibles ni en su API pública. No anunció que dejaba de ofrecerla, así que se desconocen el motivo y la fecha.

Si alguno vuelve a aceptar Zcash, vuelve a añadirlo con una fecha de verificación reciente.

## Cómo mantener esta página actualizada

La compatibilidad con monedas de privacidad cambia, así que la precisión de esta página depende de cuándo se revisó por última vez. Cuando la revises:

1. Consulta la lista de monedas o la API del propio proveedor. Las listas de terceros estaban desactualizadas para los dos procesadores eliminados más arriba.
2. Comprueba qué tipos de dirección de Zcash son compatibles. «Compatible con Zcash» suele significar que solo admite direcciones transparentes.
3. Actualiza la fecha de verificación en la tabla y en la sección del proveedor.
