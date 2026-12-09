<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# BTCPay Server con compatibilidad para Zcash: guía completa de instalación e integración

BTCPay Server permite a un comerciante crear facturas y aceptar ZEC directamente en una billetera que controla. El plugin de Zcash conecta cada tienda a una cuenta de recepción independiente mediante una clave de visualización, de modo que el servidor de pagos pueda detectar pagos sin conservar las claves necesarias para gastarlos.

Esta guía abarca el **plugin Zcash 2.0.0**, publicado el **30 de noviembre de 2026**, y la implementación oficial de Docker. La versión 2.0 añade múltiples billeteras de tienda, un backend Zkool GraphQL y notificaciones de mempool. Su versión mínima declarada de BTCPay Server es la **2.3.7**. Consulta las [notas de la versión](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) y los [requisitos del plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> ¿Ya aceptas ZEC con un plugin anterior? Lee [Actualización de una tienda existente](#upgrading-an-existing-store) antes de cambiar el plugin o el servicio de billetera. La antigua billetera global no se convierte automáticamente en billeteras de tienda independientes.

<a id="table-of-contents"></a>

## Contenido

- [Privacidad y control de los fondos](#privacy-and-control-of-funds)
- [Instalación de BTCPay Server con Zcash](#installing-btcpay-server-with-zcash)
- [Elección de una conexión de lightwalletd](#choosing-a-lightwalletd-connection)
- [Conexión de una billetera de tienda](#connecting-a-store-wallet)
- [Actualización de una tienda existente](#upgrading-an-existing-store)
- [Prueba de un pago](#testing-a-payment)
- [Conexión de tu sitio web](#connecting-your-website)
- [Alojamiento en casa](#hosting-at-home)
- [Documentación](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## Privacidad y control de los fondos (Zcash payment)

Un pago de Zcash completamente blindado (Zcash payment) oculta al remitente, al destinatario y el importe transferido de los observadores públicos de la blockchain. La transacción sigue existiendo en la blockchain, y la información como su tarifa permanece pública. Un pago que involucra una dirección transparente expone información en ese lado transparente. Consulta [Anatomía de una transacción de Zcash](https://zodl.com/anatomy-of-zcash/).

El blindaje no elimina la información que un cliente proporciona a una tienda. El comerciante sigue conociendo los detalles del pedido y del pago; el servidor de pago y los servicios que gestionan su tráfico web también tienen su propia visibilidad. Protege los registros de clientes además de los datos de pago.

<a id="how-btcpay-server-works"></a>

En el plugin 2.0, la ruta del pago es:

1. Tu sitio web solicita a BTCPay Server crear una factura.
2. El plugin solicita una dirección de recepción a la cuenta de Zkool de solo visualización de la tienda.
3. Zkool analiza los datos de Zcash proporcionados por un servicio `lightwalletd` público o alojado por ti.
4. BTCPay rastrea el pago y actualiza la factura según su configuración de confirmaciones.
5. Tu sitio web recibe una notificación o consulta la factura mediante la API.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

Mantén la billetera de gasto y su frase semilla separadas del servidor. Importa solo la **Unified Full Viewing Key (UFVK)** en BTCPay. Una clave de visualización revela información de la billetera, pero no puede autorizar gastos. Sigue siendo sensible: alguien que la obtenga puede inspeccionar la actividad que abarca.

Cada tienda necesita su propia cuenta de Zcash distinta. Varias tiendas pueden compartir el servicio Zkool del host, pero el administrador del host puede ver su información de pagos. Esta es una separación entre cuentas de tienda dentro de un servicio compartido, no un secreto frente al operador del servidor. El [README del plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) describe esta disposición.

Mantener las claves de gasto fuera del servidor protege los fondos existentes de ser gastados mediante una clave de visualización robada. No hace inocuo un checkout comprometido: un atacante que controle el sitio web podría sustituir la dirección mostrada a futuros clientes.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## Instalación de BTCPay Server con Zcash

### Prepara el host

Utiliza un host compatible con Linux, acceso administrativo a la shell, un dominio y almacenamiento persistente para la base de datos y los datos de la billetera de BTCPay. Utiliza una versión actual de BTCPay compatible con el plugin. Para la configuración pública HTTPS que aparece a continuación, dirige el dominio al host y sigue los requisitos de puertos y firewall de BTCPay. Sigue las [instrucciones oficiales de implementación de Docker](https://docs.btcpayserver.org/Docker/installation/) para los requisitos previos del sistema operativo y la instalación de Docker.

La configuración predeterminada de Zcash utiliza un servicio público de `lightwalletd` y no descarga un nodo completo de Zcash. Ejecutar tu propio nodo de Zebra requiere considerablemente más memoria y espacio en disco; utiliza los requisitos actuales de [Zebra](https://zebra.zfnd.org/user/requirements.html) al dimensionar ese host.

### Instala un servidor nuevo

Ejecuta lo siguiente en la shell administrativa descrita por las instrucciones de Docker de BTCPay. Sustituye `btcpay.example.com` por tu dominio:

```bash
mkdir -p ~/BTCPayServer
cd ~/BTCPayServer
git clone https://github.com/btcpayserver/btcpayserver-docker
cd btcpayserver-docker

export BTCPAY_HOST="btcpay.example.com"
export NBITCOIN_NETWORK="mainnet"
export BTCPAYGEN_CRYPTO1="zec"
export BTCPAYGEN_LIGHTNING="none"
export BTCPAYGEN_REVERSEPROXY="nginx"

. ./btcpay-setup.sh -i
```

Este ejemplo habilita ZEC. Para aceptar también Bitcoin, ejecuta `export BTCPAYGEN_CRYPTO2="btc"` antes de ejecutar la configuración y reserva recursos para el nodo adicional. En una instalación existente, conserva sus monedas habilitadas y demás ajustes; añade ZEC en una ranura de `BTCPAYGEN_CRYPTO` sin usar.

Utiliza el **repositorio oficial de `btcpayserver/btcpayserver-docker`**. Su fragmento actual de [Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) ejecuta Zkool GraphQL. Las instrucciones antiguas que usan la rama `feat/zec` de la bifurcación de `btcpay-zcash` describen el backend de billetera anterior.

Abre tu dirección HTTPS y registra la primera cuenta sin demora; se convertirá en la administradora del servidor. Crea una tienda y, después, abre **Plugins → Directorio de plugins** e instala **Zcash**. Confirma que el paquete seleccionado es el **2.0.0**, como aparece en la [entrada del directorio de plugins](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin), y reinicia BTCPay cuando se te solicite. Comprueba el resultado en **Plugins → Plugins instalados**.

### Comprueba el servicio de billetera

El fragmento actual de Docker proporciona esta configuración de BTCPay:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

El endpoint de GraphQL es un servicio de gestión de billeteras, no un endpoint público de checkout. El fragmento predeterminado permite acceso no autenticado dentro de la red de Docker y no publica el puerto 8000 en el host. Mantén el acceso limitado a servicios de confianza. Utiliza una base de datos de recepción dedicada; no conectes un servicio de billetera de gasto.

Para un servicio de Zkool gestionado por separado y autenticado con JWT, el plugin admite `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. Protege la conexión y administra la caducidad del token como se describe en la [referencia de configuración](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration).

## Elección de una conexión de lightwalletd

### Utiliza el servicio público predeterminado

El fragmento estándar de `zcash` inicia Zkool con `--lwd-url https://zec.rocks:443`. No se necesita ningún fragmento adicional. La disponibilidad y la sincronización dependen de ese servicio, además de tu propio host.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### Conéctate a otro servicio

Copia el fragmento actual de Zcash antes de personalizarlo:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

En `zcash-external.custom.yml`, cambia la URL inmediatamente posterior a `--lwd-url` por el endpoint de `lightwalletd` que hayas elegido. Conserva el servicio Zkool, los volúmenes y la configuración de GraphQL de BTCPay en el archivo. Utiliza TLS para una conexión a través de una red pública.

Para una implementación que no tenga otras personalizaciones, selecciónala con:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

Si ya utilizas otros fragmentos opcionales, consérvalos en las listas separadas por punto y coma y elimina las selecciones conflictivas de Zcash. Una entrada de `.env` llamada `ZCASH_LIGHTWALLETD` no cambia el endpoint en el fragmento actual.

<a id="running-your-own-zcash-full-node"></a>

### Ejecuta tu propio nodo

La implementación oficial también incluye un [fragmento de nodo completo de Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) que contiene Zebra, `lightwalletd` y Zkool. Revisa sus imágenes actuales, requisitos de recursos y configuración antes de habilitarlo. En una configuración sin otros fragmentos opcionales, selecciónalo con:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

Conserva las selecciones de fragmentos no relacionadas en un host existente. Espera a que tanto el nodo como la billetera de recepción se sincronicen antes de aceptar pagos. Mantén privadas las interfaces RPC del nodo, `lightwalletd` y de gestión de billetera; la conexión local incluida no está cifrada. Si expones `lightwalletd` más allá de la red de host de confianza, sigue sus [directrices de producción](https://github.com/zcash/lightwalletd#production-usage).

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## Conexión de una billetera de tienda

1. En tu billetera de gasto, crea una cuenta de recepción distinta para esta tienda y respalda su información de recuperación. Utiliza una billetera que pueda exportar una **UFVK** para esa cuenta.
2. Selecciona la tienda correcta en BTCPay y, después, abre **Billeteras → ZEC**. Importar la clave requiere permiso para modificar la tienda.
3. Pega la UFVK. Una UFVK de mainnet comienza con `uview1`. No introduzcas una frase semilla, una clave de gasto, una dirección de pago común ni una clave de visualización Sapling independiente heredada.
4. Si proporcionas **Altura de nacimiento**, utiliza una altura de bloque igual o anterior a la primera actividad de la cuenta. Para una cuenta recién creada, registra la altura de la red antes de recibir su primer pago. Para una cuenta existente, utiliza su fecha de nacimiento original o una altura anterior para que los pagos previos se incluyan en el análisis.
5. Haz clic en **Añadir cuenta** para importar la clave. Una vez que se muestre la cuenta de recepción, selecciona **Habilitada**, elige la política de confirmación y haz clic en **Guardar**. Espera a la sincronización antes de emitir facturas a clientes.

Por ejemplo, en Zkool, abre la cuenta de la tienda, elige **Copia de seguridad** en el menú de la cuenta y selecciona **Completa** en la página **Claves de visualización**. Copia la clave de visualización completa unificada, no la clave solo de entrada. Consulta las [instrucciones de exportación de claves de Zkool](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

El plugin comprueba que la cuenta de recepción pertenece a esta tienda y rechaza claves de recepción superpuestas ya asignadas en otro lugar. Utiliza cuentas distintas para tiendas independientes. Consulta la [implementación de configuración de billetera](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

La versión 2.0 puede detectar pagos antes de que sean minados. Su configuración de ZEC incluye una opción de **Cero confirmaciones**, opciones para pagos confirmados y un umbral de confirmación personalizado. Para una configuración que espere al minado, selecciona **Al menos una** o un umbral superior. La liquidación con cero confirmaciones significa aceptar un pago antes de su inclusión en un bloque; habilítala solo cuando se ajuste a tu política de cumplimiento.

## Actualización de una tienda existente

Las [notas de la versión 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) indican a los operadores existentes que deshabiliten los pagos de ZEC, dejen caducar las facturas existentes y cambien a una nueva billetera y clave de visualización. La [documentación de migración](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) distingue las instalaciones heredadas de `walletd` de las tiendas que ya utilizan Zkool.

Para una instalación heredada:

1. Deja de crear nuevas facturas de ZEC. Deja que las facturas pendientes se completen o caduquen y concilia sus pagos.
2. Haz una copia de seguridad conjunta de la base de datos de PostgreSQL de BTCPay y los datos de billetera correspondientes. Mantén disponible la antigua billetera y su copia de seguridad de claves de gasto para pagos tardíos. Prueba la actualización en una copia restaurada.
3. Actualiza el plugin a la versión **2.0.0** y ejecuta `btcpay-update.sh` en la implementación oficial de Docker para obtener el nuevo fragmento de billetera. Si utilizas un fragmento personalizado, actualiza también esa configuración.
4. Crea una cuenta de recepción nueva. Si reutilizas una tienda de BTCPay existente, elimina su antigua configuración de ZEC como se describe a continuación antes de importar la nueva UFVK en **Billeteras → ZEC**.
5. Prueba una factura nueva, emite después facturas de reemplazo para los pedidos no pagados y vuelve a abrir el checkout de ZEC.

Para reutilizar una tienda que aún tenga la antigua configuración de ZEC, la operación Greenfield documentada es `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. Úsala después de completar los preparativos de transición y, a continuación, importa la nueva clave. Elimina la configuración del método de pago de la tienda y conserva el historial de facturas. Es una acción de migración, no un paso de instalación normal.

Un pago enviado a una dirección antigua sigue llegando a la billetera anterior. Concílialo allí; actualizar el plugin no redirige direcciones antiguas ni transfiere fondos.

Para las tiendas que ya utilizan un backend preliminar de Zkool, sigue las instrucciones independientes del README: conserva la base de datos de recepción y la identidad de tienda/cuenta. Las importaciones verificadas pueden conservar sus direcciones, mientras que un número y una etiqueta de cuenta antiguos por sí solos no bastan para demostrar que la cuenta se importó como solo visualización. Restaura conjuntamente la base de datos correspondiente, los datos de billetera y el plugin si reviertes la actualización.

<a id="test-your-zec-payment-flow"></a>

## Prueba de un pago

Crea una factura pequeña en **ZEC** y págala desde otra billetera. Comprueba el importe y la dirección, el pago mostrado en la billetera de recepción y el estado final de la factura de BTCPay.

Con una política de pago confirmado, una factura normalmente pasa de **Nueva** a **En proceso** cuando se detecta el pago, y luego a **Liquidada** cuando se alcanza el umbral de confirmación requerido. Una animación visual de checkout no sustituye la comprobación del estado de la factura. Si está habilitada la liquidación con cero confirmaciones, **Liquidada** no demuestra por sí misma la inclusión en un bloque.

Antes de conectar pedidos de clientes, comprueba también cómo gestiona tu integración una factura caducada, un pago parcial y notificaciones duplicadas. Relaciona el pedido con su factura y comprueba las excepciones de pago antes del cumplimiento. Consulta la [documentación de facturas de BTCPay](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## Conexión de tu sitio web

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### API Greenfield

Crea una clave de API limitada a la tienda que pueda crear y ver facturas. Guárdala en tu backend. No la pongas en JavaScript del navegador ni en una página pública. Añade otros permisos solo cuando la integración los necesite.

<a id="example-creating-an-invoice-via-api"></a>

Envía una solicitud de factura a:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

Por ejemplo:

```json
{
  "amount": "0.01",
  "currency": "ZEC",
  "metadata": {
    "orderId": "order-123"
  },
  "checkout": {
    "paymentMethods": ["ZEC-CHAIN"]
  }
}
```

`ZEC-CHAIN` es el identificador del método de pago del plugin. La respuesta incluye **`id`** y **`checkoutLink`**. Guarda el ID de factura asociado al pedido y envía al cliente a ese enlace de checkout. Crea una factura nueva para cada pedido nuevo; no utilices una factura completada o caducada como botón de pago permanente. Consulta la [API Greenfield](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### Notificaciones de pago

Añade un webhook en la configuración de la tienda para que tu backend reciba eventos de facturas. Una integración fiable de sondeo también puede consultar el estado de la factura mediante la API.

Para una integración de webhook:

- Verifica el encabezado `BTCPay-Sig` utilizando el secreto del webhook y `HMAC-SHA256` del cuerpo de la solicitud original.
- Gestiona las entregas repetidas sin completar un pedido dos veces.
- Utiliza `InvoiceSettled` y verifica la factura, el pedido esperado, el importe, la moneda y las excepciones de pago antes del cumplimiento. Un evento de detección por sí solo no basta.
- Mantén el procesamiento de pagos independiente de la redirección del navegador; el cliente puede cerrar la página de checkout.

La [guía de integración de Greenfield](https://docs.btcpayserver.org/Developers/api/) abarca los eventos de factura y la gestión de webhooks.

<a id="cms-integration"></a>

### WooCommerce

Utiliza la integración mantenida **BTCPay Server para WooCommerce V2**. En WordPress, abre **WooCommerce → Configuración → Configuración de BTCPay** y sigue su asistente de conexión. El flujo de autorización crea la clave de API y el webhook requeridos por la integración. Después, habilita la pasarela en **WooCommerce → Configuración → Pagos**.

Habilita ZEC en la tienda BTCPay conectada y, después, realiza un pedido de prueba y verifica que el pago cambie el estado del pedido de WooCommerce como esperas. Sigue la [guía oficial de WooCommerce V2](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### Botones y tiendas sencillas

Para un sitio web estático o una página de donaciones, utiliza el **Botón de pago** generado por BTCPay o una aplicación de **Punto de venta**. Estos crean facturas para los pagos. Para un botón, abre **Plugins → Botón de pago**, habilita la creación pública de facturas para la tienda según las instrucciones y copia el formulario generado. Prueba el botón o el enlace de la aplicación con ZEC habilitado en la tienda.

Un enlace normal de `/i/{invoiceId}` pertenece a una sola factura. Puede enviarse a ese cliente para ese pago, pero no es un checkout reutilizable para todos los visitantes. Consulta [Botón de pago](https://docs.btcpayserver.org/Apps/#payment-button) y [Punto de venta](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## Alojamiento en casa

BTCPay puede ejecutarse en un servidor doméstico si permanece disponible cuando los clientes pagan. Un túnel de Cloudflare puede hacer accesible la interfaz web sin redirección de puertos entrantes. Sigue las [instrucciones de BTCPay para el túnel de Cloudflare](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) para una implementación que coincida con la pila de Docker.

Para un túnel gestionado manualmente, `cloudflared tunnel login` crea un certificado de cuenta; `cloudflared tunnel create` crea el archivo de credenciales de `<UUID>.json` del túnel. Utiliza la ruta real de ese archivo en la configuración y crea explícitamente la ruta DNS. Son credenciales y pasos distintos; consulta la Cloudflareguía de túnel local de [](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

Cloudflare se convierte en intermediario del tráfico HTTPS del sitio web. Un túnel puede ocultar la dirección de origen a visitantes comunes, pero no hace anónimo el checkout ante Cloudflare. Expón la interfaz web de BTCPay mediante el túnel, no el endpoint de Zkool GraphQL ni el RPC del nodo.

<a id="conclusion"></a>
<a id="resources"></a>

## Documentación

- [Lanzamiento del plugin Zcash 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [Configuración y migración del plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [Implementación oficial de BTCPay Docker](https://github.com/btcpayserver/btcpayserver-docker)
- [Fragmento actual de Zcash Docker](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Referencia de la API Greenfield](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [Copia de seguridad y restauración de BTCPay](https://docs.btcpayserver.org/Docker/backup-restore/)
