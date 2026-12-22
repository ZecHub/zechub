<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Procesadores de Zcash Payment

Formas de aceptar ZEC como comerciante, comparadas lado a lado. Cada entrada se verificó en el sitio y la API del propio proveedor el **29 de julio de 2026**, excepto Zcash Payment Service, añadido el **1 de noviembre de 2026**, y PetraPay, añadido el **9 de diciembre de 2026**.

La compatibilidad con activos de privacidad cambia con frecuencia, por lo que cada fila indica su propia fecha de verificación. Si lees esto meses después, consulta el sitio del proveedor antes de integrarlo.

<div class="processor-table">

| Procesador | Custodia | ZEC blindado | Alojamiento propio | Comisión del comerciante | Regiones / KYC | Verificado |
|:--|:--|:--|:--|:--|:--|:--|
| [CipherPay](https://www.cipherpay.app) | Sin custodia | Sí, Orchard mediante Unified Addresses | Sí, código abierto | 1% por pago; gratis si se aloja por cuenta propia | Sin KYC; regiones no especificadas | 2026-07-29 |
| [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | Sin custodia, solo clave de visualización | Sí, solo blindado (Sapling, Orchard, UA) | Sí, código abierto | Ninguna; solo pagas las comisiones de red | Global, sin KYC | 2026-07-29 |
| [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service) | Sin custodia, solo clave de visualización entrante | Sí, solo blindado (Sapling y Orchard) | Sí, solo con alojamiento propio y código abierto | Ninguna; solo pagas las comisiones de red | Sin cuenta, sin KYC | 2026-11-01 |
| [PetraPay](https://www.petrapay.xyz) | Sin custodia | Sí, solo Orchard, dirección nueva para cada pago | Sí, código abierto (MIT) | Sin comisión para el comerciante; la cotización del cliente incluye las comisiones del swap | Sin cuenta, sin KYC | 2026-12-09 |
| [ZGo](https://zgo.cash/) | Sin custodia | Sí, Sapling y Orchard | No, servicio alojado | Sesión prepagada; precio no publicado | KYC no especificado; regiones no especificadas | 2026-07-29 |
| [Flexa](https://flexa.co/) | El cliente mantiene la custodia; el comerciante liquida en moneda fiduciaria | El cliente gasta desde fondos blindados; no se documenta el lado receptor | No | 1% por pago | EE. UU. y 37 países SEPA; ZEC en la UE sin confirmar | 2026-07-29 |
| [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) | Sin custodia de forma predeterminada | No, solo dirección transparente | No | 0,5%, o 1% con conversión | Global, salvo donde esté prohibido; no se necesita KYC para empezar | 2026-07-29 |
| Plisio — pagos suspendidos, sitio inaccesible | En custodia, pese a lo que dice su publicidad | No documentado | No | 0,5% por API, 1,5% con marca blanca | Sin KYC para recibir | 2026-07-29 |
| [Binance Pay](https://pay.binance.com/en) | En custodia, fuera de la red | No, se rechazan los depósitos blindados | No | Gratis entre billeteras; 0,8% para retiros | Restringido geográficamente; ZEC excluido en FR, ES, IT y PL | 2026-07-29 |

</div>

### Qué significan las columnas

**Custodia** indica si el procesador guarda tus ZEC. Sin custodia significa que se envían a una billetera que controlas.

**ZEC blindado** indica si puedes recibir pagos en el pool blindado. Solo transparente significa que el importe y las direcciones son públicos en la blockchain.

**Alojamiento propio** indica si puedes ejecutar el software por tu cuenta, sin una empresa intermediaria.

**Comisión del comerciante** no incluye las Zcash comisiones de red, que alguien paga en todos los casos.

Cuando un proveedor no publica algún dato, la entrada dice «no especificado» o «no documentado» en lugar de hacer conjeturas. Eso no equivale a «ninguno».

### Cuál elegir

Para obtener la máxima privacidad y control, usa **BTCPay Server**, una **CipherPay** alojada por tu cuenta o **Zcash Payment Service** si puedes añadir algo de código a tu sitio. Los tres admiten fondos blindados, son de código abierto y no guardan fondos por ti.

Para aceptar pagos en una tienda en lugar de por internet, usa **Flexa**.

Para una pasarela alojada que admita pagos transparentes, usa **NOWPayments**. **Plisio** ha suspendido los pagos y su sitio ya no resuelve (consulta el aviso fechado en su entrada más abajo), así que no lo elijas.

Conviene repetir una advertencia: un procesador que solo admite pagos transparentes publica en la blockchain el importe y la dirección de cada pago. Además, con cualquier procesador alojado sin custodia, entregas tu clave de visualización, por lo que la empresa puede ver tus pagos aunque no pueda gastarlos. Alojarlo por tu cuenta es la única manera de evitarlo.

<div class="processor-note">

**Aviso sobre el servicio de ZGo, 29 de julio de 2026.** El backend de ZGo en api.zgo.cash devolvió HTTP 503 en todos los endpoints mientras se verificaba esta página. El proyecto no está abandonado y su mantenedor estuvo activo en la comunidad este mes, pero confirma que el servicio está funcionando antes de depender de él.

</div>

---

## [CipherPay](https://www.cipherpay.app) <img src="/content-images/cipherpay-mark.png" alt="Logotipo de CipherPay" class="processor-logo" />
- **Tipo de compatibilidad**: Blindado (Orchard mediante Unified Addresses)
- **Descripción**: Acepta Zcash en cuestión de minutos, sin custodia, sin datos del comprador y sin intermediarios.
- **URL**: [CipherPay](https://www.cipherpay.app)
<img src="/content-images/cipherpay-mark.png" alt="Logotipo de CipherPay" width="200" hidden />

Le das a CipherPay una clave de solo visualización, así que los pagos van directamente a tu propia billetera y nunca guarda fondos. Usa una dirección nueva para cada factura.

Solo Orchard. No admite Sapling ni direcciones transparentes, aunque el archivo README del repositorio mencione Sapling.

Cuesta 1% por pago, y nada si lo ejecutas por tu cuenta. Todo el sistema es de código abierto, disponible como binario Rust con SQLite o como imagen Docker. No se requiere KYC y los compradores no necesitan una cuenta.

Las integraciones incluyen Shopify, WooCommerce, una API REST, checkout alojado, enlaces de pago y códigos QR para pagos presenciales.

Hay dos aspectos que debes tener en cuenta. Se lanzó en febrero de 2026 y no tiene ninguna auditoría de seguridad publicada. En el nivel alojado, el operador guarda tu clave de visualización y puede ver tus pagos. Si lo alojas por tu cuenta, evitas eso. Los pagos blindados también son definitivos, así que para hacer un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-07-29

---

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) <img src="/content-images/btcpay-mark.png" alt="Logotipo de BTCPay Server" class="processor-logo" />
- **Tipo de compatibilidad**: Solo blindado (Sapling, Orchard, Unified Address)
- **Descripción**: BTCPay Server es un procesador de pagos en criptomonedas de código abierto y alojado por el usuario.
- **URL**: [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)
<img src="/content-images/btcpay-mark.png" alt="Logotipo de BTCPay Server" width="200" hidden />

Es la opción más sólida en cuanto a custodia. El backend de su billetera es de solo visualización y no guarda ninguna semilla ni clave secreta, así que ni siquiera un servidor comprometido puede gastar tu dinero.

Solo admite pagos blindados: Sapling, Orchard y Unified Addresses. No existe una alternativa transparente, así que no cuentes con ella.

Para instalarlo, necesitas la bifurcación btcpay-zcash Docker en la rama feat/zec, además de una clave de visualización exportada desde una billetera como Zkool o Zingo. De forma predeterminada, se conecta a un lightwalletd remoto, aunque también puedes ejecutar Zebra y lightwalletd por tu cuenta.

Hay una limitación que debes tener presente: el complemento usa una sola billetera Zcash para todas las tiendas de una instancia, así que no lo ejecutes en un servidor compartido. Ya se está trabajando en habilitar una billetera por tienda.

El software no cobra ninguna comisión. Pagas las Zcash comisiones de red y los costos del alojamiento.

**Última verificación:** 2026-07-29

---

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)
- **Tipo de compatibilidad**: Solo blindado (Sapling y Orchard)
- **Descripción**: Un procesador Zcash payment gratuito y alojado por el usuario para comerciantes en línea, que se ejecuta como contenedor Docker o se integra como crate Rust.
- **URL**: [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

Un procesador gratuito y de código abierto (MIT) creado por Andrew Arnott, quien ya lo usa para recibir pagos reales en su propia aplicación.

Solo guarda una clave de visualización entrante (una UIVK). Puede ver los pagos que llegan, pero no gastarlos, así que ni siquiera un servidor comprometido puede mover tus fondos. La clave permanece en tu propio servidor, por lo que ninguna empresa puede ver tus pagos.

Cada checkout genera una dirección unificada nueva con receptores Sapling y Orchard, sin receptor transparente. Los pagos van directamente a tu propia billetera.

No cobra comisiones, no requiere una cuenta ni limita el uso. Pagas las Zcash comisiones de red y el alojamiento.

Solo se puede alojar por cuenta propia: un contenedor Docker o una crate Rust dentro de una aplicación que ya ejecutes. Lee la red desde un servidor lightwalletd que tú eliges, así que no necesitas un nodo completo.

La configuración requiere escribir código, no instalar un complemento. En el checkout, tu sitio solicita al servicio una dirección de pago y un código QR; luego el servicio avisa a tu sitio cuando llega el dinero mediante webhooks firmados. Hay un cliente npm para backends JavaScript y TypeScript, y una [tienda de demostración](https://github.com/nerdcash/zcash-payment-demo-store) de código abierto que puedes usar como referencia. No hay ningún complemento para Shopify ni WooCommerce, así que necesitas controlar el código de tu sitio o contar con un desarrollador que lo controle.

Hay varios aspectos que debes tener en cuenta. Es nuevo: el repositorio empezó en junio de 2026, el cliente npm está en la versión 0.1, todavía no hay versiones publicadas y no existe ninguna auditoría de seguridad pública. Su API no tiene inicio de sesión propio, así que mantenla en una red privada y nunca la expongas a internet. Y, como ocurre con cualquier pago blindado, para hacer un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-11-01

---

## [PetraPay](https://www.petrapay.xyz)
- **Tipo de compatibilidad**: Solo blindado (Orchard)
- **Descripción**: Una pasarela de pago sin custodia donde los clientes pagan con más de 190 tokens y el comerciante recibe ZEC blindado.
- **URL**: [PetraPay](https://www.petrapay.xyz)

Los clientes pagan con USDC, ETH, SOL, BTC u otro token, y un swap NEAR Intents envía ZEC blindado a tu propia billetera. También pueden pagar directamente ZEC blindado con un código QR ZIP-321. PetraPay afirma que nunca guarda fondos ni claves; su documentación y código de código abierto (MIT) lo respaldan.

Le proporcionas un pool de direcciones unificadas de tu billetera y cada factura o checkout usa una dirección nueva. Nunca te pide una clave de visualización. Solo acepta direcciones con un receptor Orchard y rechaza las que solo tengan Sapling o sean transparentes.

Puedes vender mediante facturas, enlaces de pago reutilizables, un checkout alojado, un botón npm «Pagar con PetraPay», una API REST con webhooks firmados o una aplicación de punto de venta Android con impresión de recibos. Las cuentas usan claves derivadas de una frase de 12 palabras que se guarda en el navegador, así que no se requiere correo electrónico, contraseña ni KYC. También puedes ejecutar tu propia instancia.

El comerciante recibe exactamente el importe del checkout. Las comisiones de swap y de red se incluyen en la cotización que ve el cliente; una instancia alojada puede añadir una comisión de plataforma, que también se muestra en esa cotización.

Hay varios aspectos que debes tener en cuenta. Es nuevo: el repositorio empezó en septiembre de 2026 y el paquete npm está en la versión 0.1.0. El tramo del swap es público en la red del propio pagador y en el explorador NEAR Intents, pero el destinatario blindado de un solo uso evita que se vinculen entre sí tus pagos. Su README indica que la liquidación de Orchard se verificó con cotizaciones en vivo, pero todavía no con un pago integral que usara fondos reales. No existe ninguna auditoría de seguridad publicada. Y, como ocurre con cualquier pago blindado, para hacer un reembolso el comprador debe darte una dirección.

**Última verificación:** 2026-12-09

---

## [ZGo](https://zgo.cash/) <img src="/content-images/zgo-prp2-497679039b.webp" alt="Logotipo de ZGo" class="processor-logo" />
- **Tipo de compatibilidad**: Blindado (Sapling y Orchard)
- **Descripción**: ZGo es una plataforma de pagos electrónicos que conecta directamente a tus clientes contigo, sin terceros.
- **URL**: [ZGo](https://zgo.cash/)
<img src="/content-images/zgo-prp2-497679039b.webp" alt="Logotipo de ZGo" width="200" hidden />

Es una caja registradora que ejecutas en un navegador y convierte una laptop, tableta o teléfono en un punto de pago. También tiene un complemento para WooCommerce y una API REST. La creó Vergara Technologies y recibió financiación de Zcash Community Grants, que también financió el cambio de zcashd a Zebra.

Los fondos pasan directamente del cliente a tu billetera, sin intermediarios.

Admite pagos blindados con Sapling y Orchard mediante Unified Addresses, y sigue ZIP 321. Ninguna fuente actual indica que gestione direcciones transparentes, así que esta página ya no lo afirma.

En la práctica, no puedes alojarlo por tu cuenta. ZGo ejecuta la infraestructura de Zcash por ti y no publica una guía de despliegue. El código fuente está disponible en el propio servidor Git del mantenedor, aunque la copia de GitLab que suele encontrarse es un espejo obsoleto de 2022.

Tampoco es gratis. ZGo vende sesiones prepagadas y requiere una sesión Pro para WooCommerce, pero la página de precios no está disponible, así que aquí no se indica ningún importe.

**Última verificación:** 2026-07-29

---

## [Flexa](https://flexa.co/) <img src="/content-images/flexa-mark.png" alt="Logotipo de Flexa" class="processor-logo" />
- **Tipo de compatibilidad**: El cliente gasta desde fondos blindados; no se documenta el lado receptor
- **Descripción**: Flexa es una red de pagos que permite a los clientes gastar activos digitales, incluido Zcash, en tiendas físicas desde una billetera bajo su propia custodia.
- **URL**: [Flexa](https://flexa.co/)
<img src="/content-images/flexa-mark.png" alt="Logotipo de Flexa" width="200" hidden />

Flexa no es una pasarela de checkout, por lo que no sustituye a las otras opciones de esta página. El cliente abre una billetera compatible con Flexa, como Zodl, muestra un código de un solo uso y la tienda lo escanea. No hay ninguna factura ZEC ni complemento de comercio electrónico.

El cliente conserva sus propias monedas hasta el momento de pagar. Tú, como comerciante, nunca recibes ZEC. Flexa liquida el pago contigo en la moneda que elijas, así que se encarga del lado de las criptomonedas.

El anuncio de Flexa describe su integración con Zcash como una forma de pagar con ZEC blindado. No se publica en ningún sitio qué tipo de dirección recibe Flexa.

La comisión es de 1% por pago e incluye conversión y custodia, sin costo adicional.

Está disponible en Estados Unidos y, desde julio de 2026, en 37 países y territorios SEPA. No se indica si se puede gastar ZEC en Europa.

**Última verificación:** 2026-07-29

---

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) <img src="/content-images/nowpayments-wordmark.png" alt="Logotipo de NOWPayments" class="processor-logo processor-logo-wide" />
- **Tipo de compatibilidad**: Solo transparente
- **Descripción**: NOWPayments es una pasarela de pago con criptomonedas que permite a los comerciantes aceptar Zcash payments y donaciones fácilmente.
- **URL**: [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)
<img src="/content-images/nowpayments-wordmark.png" alt="Logotipo de NOWPayments" width="200" hidden />

No admite pagos blindados. Su documentación indica que configures una dirección transparente para Zcash, y ZEC es la única moneda que destaca de esa manera. Todos los pagos que recibas serán públicos en la blockchain.

No tiene custodia de forma predeterminada. Sus preguntas frecuentes dicen que no guardan fondos ni tienen claves privadas. También ofrecen un saldo opcional en custodia, así que revisa la configuración de tu cuenta si quieres asegurarte.

Las comisiones son de 0,5% para un pago directo o de 1% para pagos multidivisa, con tasa fija o con la opción «la comisión la paga el usuario»; las comisiones de red se cobran aparte.

Está disponible en todo el mundo, salvo donde la ley lo prohíba. No necesitas KYC para empezar a aceptar criptomonedas, solo para retirar dinero fiduciario.

**Última verificación:** 2026-07-29

---

## Plisio <img src="/content-images/plisio-wordmark.png" alt="Logotipo de Plisio" class="processor-logo processor-logo-wide" />

> **Sitio inaccesible — verificado el 16 de diciembre de 2026.** plisio.net ya no resuelve en DNS, así que se quitaron de esta página los enlaces al sitio. La última vez que se consultó, el 12 de noviembre de 2026, la página principal indicaba que los pagos entrantes y salientes estaban suspendidos temporalmente mientras se realizaban trabajos de restauración. No envíes fondos a Plisio a menos que el proveedor vuelva a estar disponible y confirme que se reanudaron los pagos. Los datos de comisiones, custodia y tipos de dirección que aparecen abajo se revisaron por última vez el 29 de julio de 2026 y no se han vuelto a verificar.

- **Tipo de compatibilidad**: Transparente (no documentado)
- **Descripción**: Plisio es una pasarela de pago de criptomonedas que ha anunciado compatibilidad con Zcash. El procesamiento de pagos se suspendió y el sitio está inaccesible; consulta el aviso fechado arriba.
- **URL**: plisio.net (actualmente inaccesible)
<img src="/content-images/plisio-wordmark.png" alt="Logotipo de Plisio" width="200" hidden />

Considera que opera en custodia. La publicidad de Plisio la presenta como una plataforma sin custodia, pero sus propias páginas de ayuda describen saldos guardados en la plataforma, almacenamiento en frío y un proceso de retiro. No se pudo confirmar que funcione sin custodia.

Plisio nunca especifica qué tipos de direcciones Zcash usa, así que asume que son transparentes hasta que alguien confirme lo contrario.

La billetera es gratuita; la pasarela y la API cuestan 0,5%, y White Label, 1,5%. White Label es una versión con marca propia de su servicio alojado, no un servicio que puedas alojar por tu cuenta.

No necesitas KYC para recibir pagos y no se publica una lista de países restringidos.

**Última verificación:** 2026-07-29

---

## [Binance Pay](https://pay.binance.com/en) <img src="/content-images/binancepay-mark.png" alt="Logotipo de Binance Pay" class="processor-logo" />
- **Tipo de compatibilidad**: Solo transparente; se rechazan los depósitos blindados
- **Descripción**: Binance Pay es una plataforma de pagos con criptomonedas compatible con Zcash payments.
- **URL**: [Binance Pay](https://pay.binance.com/en)
<img src="/content-images/binancepay-mark.png" alt="Logotipo de Binance Pay" width="200" hidden />

Binance rechaza los ZEC enviados desde direcciones blindadas. Ese rechazo fue la razón por la que se crearon las direcciones TEX.

Opera completamente en custodia. Los pagos se transfieren fuera de la red entre billeteras de Binance Pay, y necesitas una cuenta verificada de Binance.

Las transferencias entre billeteras son gratuitas; los retiros para comerciantes cuestan 0,8%, con un máximo de 5 USD, y los comerciantes que usan Mini Program pagan 1%.

Comprueba la disponibilidad en tu zona antes de depender de este servicio. Binance Pay no está disponible en algunos países y sectores; ZEC dejó de estar disponible para usuarios de Francia, España, Italia y Polonia en 2023, y el servicio en el EEE se ha visto afectado por MiCA.

**Última verificación:** 2026-07-29

---

### Ya no acepta ZEC

Ambos proveedores aparecían aquí antes. Se revisó la lista de monedas vigente de cada proveedor el 29 de julio de 2026 y Zcash ya no aparece en ninguno.

**CoinPayments** no incluye ZEC en su lista de monedas v2, su lista antigua ni su API de monedas vigente, y su artículo sobre Zcash ahora redirige a la página principal.

**CoinGate** no incluye ZEC en su página de monedas compatibles ni en su API pública. No se anunció que dejara de admitirla, así que se desconocen el motivo y la fecha.

Si alguno vuelve a aceptar Zcash, añádelo de nuevo con una fecha de verificación reciente.

### Cómo mantener esta página al día

La compatibilidad con monedas de privacidad cambia, así que esta página solo es tan fiable como su última verificación. Cuando la revises:

1. Consulta la lista de monedas o la API del propio proveedor. Las listas de terceros estaban desactualizadas para los dos procesadores eliminados arriba.
2. Comprueba qué tipos de direcciones Zcash admite. «Compatible con Zcash» suele referirse solo a direcciones transparentes.
3. Actualiza la fecha de verificación en la tabla y en la sección de ese proveedor.
