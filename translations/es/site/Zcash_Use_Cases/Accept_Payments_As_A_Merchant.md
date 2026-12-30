# Aceptar pagos como comerciante con Zcash

<span>Principiante - 5 min</span>

Acepta ZEC en tu tienda sin publicar tus ingresos, las compras de tus clientes ni tu historial de pedidos. En una blockchain transparente, cualquiera puede leer esos tres datos. Una Zcash payment blindada no revela quién pagó, quién recibió ni cuánto, así que tus cuentas siguen siendo privadas.

Esta guía es para tiendas en línea, proveedores de servicios y pequeñas empresas que quieren aceptar criptomonedas sin exponer su negocio al público.

## Por qué los pagos blindados son adecuados para los comerciantes

Las blockchains públicas convierten cada venta en información pública. Cualquiera que descubra tu dirección de pago puede seguir tus ingresos, tus días de mayor actividad y tus clientes habituales, y vincular la compra de un cliente con el resto del historial de su billetera.

Las Zcash payments blindadas cifran al remitente, al destinatario y el monto. Los clientes mantienen sus compras privadas y la competencia no puede consultar tus ingresos en la red.

## Lo que necesitas

- Una billetera compatible con Zcash blindadas y direcciones unificadas. Consulta el [directorio de billeteras](/wallets).
- Una forma de mostrar los detalles del pago: un proceso manual para unos pocos pedidos o un procesador de pagos para una tienda con mucha actividad.
- Una manera sencilla de asociar cada pago con un pedido.

## Cómo aceptar pagos

### Paso 1: Elige cómo procesar los pagos

Para unos pocos pedidos a la semana, basta con una billetera. Para una tienda en línea, usa un procesador que genere la factura y verifique el pago por ti. El plugin [BTCPay Server Zcash](/guides/btcpayserver-zcash-plugin) y los [procesadores de pagos](/payment-processors) incluidos en la wiki son compatibles con los pagos blindados.

### Paso 2: Crea una dirección de recepción blindada

Genera una dirección unificada que incluya un receptor blindado y mantenla separada de las direcciones transparentes. Si tu billetera puede crear una dirección nueva para cada pedido, úsala. Así, cada pedido tendrá su propia dirección y podrás distinguir los pagos sin herramientas adicionales.

### Paso 3: Muestra instrucciones de pago claras

Para cada pedido, proporciona al cliente:

- La dirección, como texto y como código QR
- El monto exacto en ZEC, con una nota sobre cuánto tiempo se mantiene vigente el precio indicado
- Una referencia del pedido, si quieres que añada un memo

### Paso 4: Asocia los pagos con los pedidos

Usa uno de estos métodos, ordenados de mayor a menor fiabilidad:

- Una dirección distinta para cada pedido
- Un monto único para cada pedido
- Un memo con el ID del pedido, por ejemplo, Pedido #4821

No es obligatorio que los remitentes añadan un memo, así que no dependas solamente de los memos.

### Paso 5: Confirma el pago

Vigila tu billetera o el procesador para detectar el pago blindado entrante y asociarlo con el pedido. Zcash produce un bloque aproximadamente cada 25 segundos. Decide cuántas confirmaciones necesitas antes de enviar el pedido y solicita más para los pedidos de mayor valor.

### Paso 6: Lleva tus cuentas

No necesitas exponer tu libro mayor para llevar tus cuentas. Una clave de visualización da acceso de solo lectura a un contable para consultar los pagos entrantes y no permite gastar tus fondos. La [guía de registro contable](/zcash-use-cases/keeping-records-with-shielded-zec) explica cómo configurarlo.

## Errores comunes que debes evitar

- **Aceptar pagos en una dirección transparente.** Los montos y el historial se vuelven públicos.
- **Publicar IDs de transacciones o pruebas de pago.** Una prueba compartida puede vincular a un cliente con un pago específico.
- **Vincular la identidad de los clientes con datos on-chain.** Guarda los detalles de los pedidos en tu propio sistema, no en publicaciones públicas.
- **Depender solamente de los memos.** Los clientes pueden olvidarlos, así que combínalos con direcciones o montos distintos para cada pedido.
- **Enviar ingresos blindados a direcciones transparentes.** El monto queda expuesto cuando se transfieren los fondos.

## Relacionado

- [Billeteras](/wallets)
- [Procesadores de pagos](/payment-processors)
- [Quién puede ver tus Zcash payment](/start-here/who-can-see-your-zcash-payment)

## Progreso

**Paso 4 de 8**

Ahora puedes gestionar pagos privados para tu negocio.

## Siguiente paso

- [Gestionar una tesorería comunitaria privada](/zcash-use-cases/private-community-treasury)
