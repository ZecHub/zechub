# Acepta pagos como comerciante con Zcash

<span>Principiante - 5 min</span>

Acepta ZEC en tu tienda sin publicar tus ingresos, las compras de tus clientes ni tu historial de pedidos. En una cadena de bloques transparente, cualquiera puede consultar las tres cosas. Una Zcash payment protegida no revela quién pagó, quién recibió ni cuánto, así que tus cuentas siguen siendo tuyas.

Esta guía está dirigida a tiendas en línea, proveedores de servicios y pequeñas empresas que quieren aceptar criptomonedas sin exponer su negocio al público.

## Por qué los pagos protegidos son adecuados para los comerciantes

Las cadenas de bloques públicas convierten cada venta en información pública. Cualquiera que conozca tu dirección de pago puede seguir tus ingresos, tus días de más actividad y tus clientes habituales, y puede vincular la compra de un cliente con el resto del historial de su billetera.

Las Zcash payments protegidas cifran el remitente, el destinatario y el importe. Los clientes mantienen privadas sus compras y la competencia no puede consultar tus ingresos en la cadena.

## Qué necesitas

- Una billetera compatible con Zcash protegidas y direcciones unificadas. Consulta [directorio de billeteras](/wallets).
- Una forma de mostrar los datos de pago: un proceso manual para unos pocos pedidos o un procesador de pagos para una tienda con mucho movimiento.
- Una forma sencilla de asociar cada pago a un pedido.

## Cómo aceptar pagos

### Paso 1: Elige tu flujo de pago

Para unos pocos pedidos a la semana, basta con una billetera. Para una tienda en línea, usa un procesador que cree la factura y compruebe el pago por ti. Tanto [Complemento de Zcash para BTCPay Server](/guides/btcpayserver-zcash-plugin) como [procesadores de pagos](/payment-processors), que figuran en la wiki, admiten pagos protegidos.

### Paso 2: Crea una dirección de recepción protegida

Genera una dirección unificada que incluya un receptor protegido y mantenla separada de las direcciones transparentes. Si tu billetera puede crear una dirección nueva para cada pedido, úsala. Así, cada pedido tendrá su propia dirección y podrás distinguir los pagos sin herramientas adicionales.

### Paso 3: Muestra instrucciones de pago claras

Para cada pedido, proporciona al cliente:

- La dirección, como texto y como código QR
- El importe exacto en ZEC, con una nota que indique durante cuánto tiempo es válido el precio cotizado
- Una referencia del pedido, si quieres que añada un memo

### Paso 4: Asocia los pagos a los pedidos

Usa uno de estos métodos, en orden de fiabilidad:

- Una dirección distinta para cada pedido
- Un importe único para cada pedido
- Un memo que incluya el ID del pedido, por ejemplo, Pedido n.º 4821

No es obligatorio que los remitentes añadan un memo, así que no dependas únicamente de los memos.

### Paso 5: Confirma el pago

Vigila tu billetera o procesador para detectar el pago protegido entrante y asociarlo al pedido. Zcash produce un bloque aproximadamente cada 75 segundos. Decide cuántas confirmaciones necesitas antes de enviar el pedido y pide más para los pedidos de mayor valor.

### Paso 6: Lleva tus cuentas

No necesitas exponer tu libro contable para llevar las cuentas. Una clave de visualización proporciona a un contador acceso de solo lectura a los pagos entrantes y no le permite gastar tus fondos. [guía para llevar registros](/zcash-use-cases/keeping-records-with-shielded-zec) explica cómo configurarlo.

## Errores comunes que debes evitar

- **Aceptar pagos en una dirección transparente.** Los importes y el historial pasan a ser públicos.
- **Publicar IDs de transacción o comprobantes de pago.** Un comprobante compartido puede vincular a un cliente con un pago específico.
- **Vincular la identidad del cliente con datos en la cadena.** Guarda los detalles de los pedidos en tu propio sistema, no en publicaciones públicas.
- **Depender únicamente de los memos.** Los clientes pueden olvidarlos, así que combínalos con direcciones o importes específicos para cada pedido.
- **Enviar ingresos protegidos a direcciones transparentes.** El importe queda expuesto cuando se mueven los fondos.

## Relacionado

- [Carteras](/wallets)
- [Procesadores de pago](/payment-processors)
- [¿Quién puede ver tu pago de Zcash?](/start-here/who-can-see-your-zcash-payment)

## Progreso

**Paso 4 de 8**

Ya puedes gestionar flujos de pago privados para tu negocio.

## Siguiente paso

- [Gestionar una tesorería comunitaria privada](/zcash-use-cases/private-community-treasury)