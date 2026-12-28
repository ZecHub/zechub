<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Procesamiento fiable de pagos blindados en Zcash payment: guía de implementación para desarrolladores

## En resumen

- Asigna a cada factura una dirección exclusiva de Orchard, creada desde una misma cuenta, y relaciona los pagos con esa dirección. No uses los memos para identificarlos.
- Guarda los importes como números enteros de zatoshis. Calcula el estado de cada factura a partir de sus pagos en cada sincronización, en lugar de asignarlo manualmente.
- Consulta `z_listtransactions` de Zallet, no `z_listunspent`, y actúa según lo que indique solo cuando la billetera señale que está sincronizada.
- Espera unas 30 confirmaciones (12,5 minutos) para los pedidos habituales, el mismo tiempo que esperaban las billeteras antes de que los bloques se volvieran más rápidos. Comprueba los hashes de los bloques de los pagos recientes con tu propio nodo para que una reorganización no deje contabilizado un pago que ya no está en la red.
- Prepárate para pagos parciales, duplicados, tardíos y descartados. Un pago blindado no incluye la dirección del remitente, así que para hacer un reembolso necesitas que el cliente te facilite una dirección.
- Zallet todavía no puede importar una clave de visualización de Orchard. [Configurar una cuenta receptora](#set-up-a-receiving-account) explica qué hacer en su lugar.

Esta guía trata la parte de una tienda o aplicación que convierte «un cliente envió ZEC» en «este pedido está pagado»: facturas, detección, confirmaciones, reorganizaciones y los casos complicados que surgen con clientes reales. Está dirigida a desarrolladores que ejecutan su propio nodo [Zebra](/zcash-tech/zebra-full-node) y su propia billetera [Zallet](/zcash-tech/zallet). Si prefieres no ejecutar nada de esto, el plugin Zcash de [BTCPay Server](/guides/btcpayserver-zcash-plugin) o uno de los [procesadores de pagos](/using-zcash/payment-processors) se encarga por ti.

Cada regla que aparece a continuación viene acompañada de código funcional de un pequeño motor de pagos de Node.js. No tiene dependencias e incluye una batería de pruebas que reproduce todos los casos de esta página: [código complementario y pruebas](https://github.com/pearl-max468/zec-shielded-payments-example).

[Detección de pagos blindados](/zcash-tech/detecting-shielded-payments) explica cómo encuentra una billetera los pagos en una red donde no se puede indexar nada por dirección y qué coste tiene hacerlo. Esta página comienza donde termina aquella.

## Qué vas a construir

```text
customer wallet ──pays──▶ Zcash network
                               │
                        zebrad (node)   ◀── tip and block hashes, for reorg checks
                               │
                        zallet (wallet) ◀── invoice addresses, received payments
                               │  JSON-RPC over localhost
                        payment service ──  database: invoices, payments, events
                               │  signed webhooks
                           your shop
```

Tres reglas sostienen el diseño:

1. **Una dirección por factura.** Un pago enviado a la dirección de una factura corresponde a esa factura. No hay que interpretar memos ni buscar coincidencias por importe.
2. **El estado se calcula, nunca se asigna.** Cada sincronización vuelve a calcular el estado de todas las facturas abiertas a partir de los pagos registrados para cada una. Si ejecutas la misma sincronización dos veces, o la repites después de un fallo, obtendrás el mismo resultado.
3. **Tu nodo determina qué está en la red.** La billetera te indica qué pagos ha encontrado. Tu propio nodo Zebra te indica si los bloques que los contienen siguen formando parte de la red.

## Antes de empezar

- **Versiones.** Todo lo que se explica aquí se comprobó con Zallet v0.1.0-beta.5 (17 de diciembre de 2026) y Zebra v8.0.1. Zallet beta.5 requiere `zebrad` 8.0.0 o posterior, no las versiones candidatas de 8.0.0, que no activan NU8 en Mainnet. Compila `zebrad` con la funcionalidad `indexer`, configura `indexer_listen_addr` y ejecútalo en la misma máquina que Zallet, como describe el [Zallet manual](https://zcash.github.io/zallet/). El backend de red Zallet solo funciona en Linux.
- **Zallet está en fase beta.** Los nombres y campos de RPC cambian entre versiones. Antes de confiar en el nombre de un campo de esta página, ejecuta `zallet rpc help` con tu propio binario, tal como recomienda la [Zallet referencia rápida](/using-zcash/zallet-quick-reference-guide).
- **Mantén Zebra actualizado.** Las versiones de Zebra se detienen al alcanzar una altura determinada para evitar que alguien siga utilizando reglas de consenso obsoletas. Según las notas de la versión v8.0.1, la serie 8.0.x muestra una advertencia después del bloque 3.752.931 y se detiene después del bloque 3.777.123, alrededor del 12 de enero de 2027. Un servidor de pagos cuyo nodo se haya detenido deja de detectar pagos, así que configura una alerta para la altura del nodo.
- **Mantén privados todos los puertos.** Las interfaces JSON-RPC de Zallet y Zebra usan HTTP sin cifrar con autenticación básica. El puerto del indexador de Zebra (`indexer_listen_addr`), a través del cual Zallet consulta el estado de la red, no tiene autenticación. Vincúlalos todos a `127.0.0.1`. Zallet rechaza un `bind` que no sea de loopback a menos que configures `allow_insecure_remote_bind`. Crea las credenciales de Zallet con `zallet add-rpc-user <name>`.
- **Activa JSON-RPC en Zebra.** Permanece desactivado hasta que configures `listen_addr`; el valor recomendado para Mainnet es `127.0.0.1:8232`. De forma predeterminada, Zebra escribe un archivo cookie para la autenticación, aunque también puedes configurar `rpc_user` y `rpc_password`. Zallet lo utiliza para consultar la mempool y enviar transacciones, y tu servicio lo utiliza para consultar hashes de bloques.

## Configurar una cuenta receptora

El servidor de pagos necesita detectar los pagos entrantes y proporcionar direcciones. No debería poder gastar los fondos. La forma de conseguirlo depende de una limitación que tiene Zallet actualmente.

**Zallet todavía no puede importar una clave de visualización de Orchard.** En v0.1.0-beta.5, `z_importviewingkey` solo acepta claves de visualización completas extendidas de Sapling (`zxviews…`). Una clave de visualización unificada, ya sea completa o de entrada, produce el error «Invalid viewing key». Una cuenta de solo visualización de Sapling no puede detectar pagos de Orchard ni de Ironwood. Desde NU8, no puede entrar valor nuevo en el pool de Sapling, por lo que solo podrían pagar a una dirección de Sapling los clientes que aún tengan fondos de Sapling. Una cuenta limitada a Sapling pasaría por alto casi todos los pagos. La [Zallet página](/zcash-tech/zallet) indica que se pueden importar claves de visualización unificadas, pero el código fuente de beta.5 no lo permite.

Quedan, por tanto, dos configuraciones que sí funcionan.

### Opción 1: una billetera Zallet bloqueada con su propia cuenta receptora

Zallet siempre cifra las frases mnemotécnicas y las claves de gasto para una identidad [`age`](https://age-encryption.org), que puede protegerse con una frase de contraseña. Una instancia de Zallet cuya identidad nunca se desbloquea puede iniciarse, analizar bloques y la mempool, y responder a todas las llamadas que utiliza esta guía: `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers` y `getwalletstatus`. Para el análisis solo se necesitan las claves de visualización, que Zallet guarda sin cifrar en `wallet.db`. Cualquier llamada que pudiera gastar fondos, como `z_sendmany` o `z_sendfromaccount`, falla con el error -13, «Wallet is locked».

Completa la configuración antes de que el servidor empiece a recibir tráfico:

1. Con Zallet detenido, crea una identidad protegida con una frase de contraseña y una frase mnemotécnica. Elige una frase de contraseña larga y no la guardes en el servidor.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. Haz una copia de seguridad de la frase mnemotécnica. Zallet nunca la muestra, así que expórtala, descifra la exportación con la herramienta `age`, anota las palabras sin conexión y no conserves ninguna copia descifrada. Después, confirma la copia de seguridad, todavía con Zallet detenido. Hasta que lo hagas, tanto `z_getnewaccount` como `z_getaddressforaccount` rechazarán las llamadas con el error -18.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Inicia Zallet y deja que se sincronice. Desbloquéalo durante un minuto, crea una cuenta receptora dedicada exclusivamente a los pagos de clientes y vuelve a bloquearlo. `@-` hace que `zallet rpc` solicite la frase de contraseña sin mostrarla al escribirla, para que no quede en el historial de la shell.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

A partir de entonces, no vuelvas a desbloquear esta billetera en el servidor de pagos. Tras reiniciarse, vuelve a estar bloqueada porque Zallet nunca solicita la frase de contraseña al arrancar.

Para mover los fondos, firma en otro lugar:

- Restaura la frase mnemotécnica en una billetera de otra máquina y transfiere los fondos a almacenamiento en frío, o
- Construye la transacción en el servidor con `pczt_create` y `pczt_prove`, que no necesitan claves. Fírmala con `pczt_sign` en una billetera que contenga la semilla. Ejecuta `pczt_extract` de nuevo en el servidor para que su billetera registre el gasto y difunde la transacción con `sendrawtransaction` de Zebra.

Transfiere los fondos con frecuencia para que quede poco dinero en la cuenta receptora. Hacerlo no borra nada de lo que necesitas: `z_listtransactions` sigue mostrando los pagos gastados.

Ten presente qué información quedaría expuesta si robaran el servidor con esta configuración:

- Todos los pagos que la cuenta ha recibido y recibirá, porque las claves de visualización y el historial se guardan sin cifrar en `wallet.db`.
- La frase mnemotécnica cifrada. Los fondos solo estarán seguros mientras lo esté la frase de contraseña.

### Opción 2: un escáner que acepte una clave de visualización unificada

Si no debe haber ningún material de gasto en el servidor, ni siquiera cifrado, utiliza un escáner que acepte una clave de visualización unificada. El plugin Zcash de [BTCPay Server](/guides/btcpayserver-zcash-plugin) lo hace con un backend Zkool y una UFVK. El motor de esta guía solo necesita tres llamadas a la billetera, `addressForIndex`, `status` y `listReceived`, así que puedes sustituir el adaptador de Zallet por otro escáner y conservar todo lo demás. Cuando Zallet pueda importar claves de visualización unificadas, una cuenta creada a partir de una clave de visualización de entrada será la configuración más sencilla.

Sea cual sea el escáner que utilices, debe entender Ironwood. Las notas de Ironwood usan un byte inicial de texto sin cifrar distinto del de las notas de Orchard ([ZIP 2005](https://zips.z.cash/zip-2005)), así que el escáner debe conocer Ironwood para poder leerlas. Compruébalo antes de depender de un escáner. [Claves de visualización](/zcash-tech/viewing-keys) señala que Zkool añadió compatibilidad con Ironwood en la versión 6.24.0. La clave en sí no plantea problemas: una clave de visualización creada antes de NU6.3 también encuentra pagos de Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

## Crear una factura

### Fijar el importe en zatoshis

Convierte el precio a ZEC una sola vez, al crear la factura, y guárdalo como un número entero de zatoshis (1 ZEC = 100.000.000 zatoshis). Nunca sumes ni compares importes de ZEC como números de coma flotante: en JavaScript `0.1 + 0.2 !== 0.3`.

Asigna a la factura una vigencia breve, de 15 minutos de forma predeterminada, para que el tipo de cambio cotizado no varíe demasiado. Una billetera que paga una solicitud ZIP 321 añade la tarifa de red al importe, por lo que llega el importe completo. Si un exchange descuenta su comisión de retiro del importe enviado, el pago será insuficiente y la factura aparecerá como `underpaid`.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### Proporcionar una dirección nueva

Una sola cuenta puede generar un número prácticamente ilimitado de direcciones diversificadas. Sin la clave de visualización, nadie puede saber que pertenecen a la misma billetera, y analizarlas todas cuesta lo mismo que analizar una sola. Utiliza la posición correspondiente al número de factura, un índice de diversificador, para derivar una dirección nueva por factura:

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

Solicita `["orchard"]` y nada más:

- **Los pagos de Ironwood llegan a receptores de Orchard.** No existe un tipo de receptor independiente para Ironwood. Un receptor pertenece al protocolo Orchard, no a un pool, y desde NU6.3 una billetera emisora debe enviar al pool de Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).
- **Sapling está cerrado a fondos nuevos.** Desde la activación de [NU8](/zcash-tech/nu8) en diciembre de 2026, el pool de Sapling no acepta valor nuevo, y las billeteras no deberían crear direcciones unificadas con un receptor de Sapling ([ZIP 219](https://zips.z.cash/zip-0219)).
- **Un receptor transparente haría público el pago.** Si dejas `receiver_types` vacío, también se añade uno, lo que somete a Zallet a un límite de separación para direcciones transparentes que, con el tiempo, impide crear direcciones nuevas.

Si solicitas dos veces el mismo índice con los mismos tipos de receptor, obtendrás la misma dirección. Por eso, puedes repetir la llamada sin riesgo. Guarda el índice con la factura y nunca asignes el mismo índice a dos facturas.

No relaciones los pagos usando exactamente la cadena de la dirección que mostraste. `z_listtransactions` informa de la dirección que la billetera guardó para cada nota, y nada garantiza que sea la misma cadena. En su lugar, busca coincidencias con el valor `orchard` que devuelve `z_listunifiedreceivers` para la dirección: una dirección unificada que contiene únicamente ese receptor:

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

Un doble clic en el botón «Pagar» no debe crear dos facturas. Haz que el ID del pedido sea único en la base de datos y devuelve la factura existente si ya se ha creado.

### Establecer un vencimiento por tiempo y por bloques

Registra dos valores de vencimiento:

- `expires_at`: la hora real, para la página de pago.
- `expiry_height`: la altura actual más la vigencia dividida entre 25 segundos. Así obtienes un plazo basado en la red para el caso en que el backend estuviera inactivo cuando pagó el cliente.

Un pago cuenta para la factura si lo detectaste antes de `expires_at` o si se minó a la altura `expiry_height` o antes. La sección [Casos límite](#edge-cases) explica por qué hacen falta ambos valores.

### Mostrar una solicitud de pago

Incluye la dirección y el importe en un URI [ZIP 321](https://zips.z.cash/zip-0321) y muéstralo como código QR y como enlace, para que la billetera del cliente complete todos los datos y este solo tenga que confirmar. [URI de solicitudes de pago](/using-zcash/payment-request-uris) explica el formato para los usuarios.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

Escribe el importe de ZEC como un número decimal sin formato adicional, con un máximo de 8 decimales. Si añades un memo, debe estar codificado en base64url sin relleno y tener un máximo de 512 bytes. Un memo asociado a una dirección transparente invalida todo el URI. El código complementario construye los URI de este modo y los comprueba con los ejemplos del propio ZIP 321.

No necesitas un memo. La dirección ya identifica la factura y el cliente controla el memo desde su billetera, así que no es fiable. Si quieres incluir uno para los registros del cliente, limítalo a una referencia del pedido y nunca pongas datos personales en él.

## Detectar pagos

### Consultar a intervalos cortos

Zallet tiene una opción `external.notify`, equivalente a `walletnotify`, pero aún no está implementada: Zallet registra una advertencia de que la opción no se utiliza. Tampoco hay una API de suscripción, así que haz consultas periódicas. Zallet comprueba el mempool del nodo cada segundo, por lo que basta con consultar cada 5 a 10 segundos. Asegúrate de que nunca se solapen dos consultas en un mismo proceso.

### Leer `z_listtransactions`, no `z_listunspent`

`z_listunspent` parece la llamada obvia, pero en beta.5 no es la adecuada para detectar pagos:

- Nunca enumera los pagos del mempool, ni siquiera con `minconf` establecido en 0.
- Oculta las notas de 1.000 zatoshis o menos, la tarifa marginal de ZIP 317 desde que ZIP 2009 la redujo de 5.000.
- Un pago desaparece de la lista en cuanto creas una transacción que lo gasta, por lo que transferir tus fondos borra tu historial de pagos.
- Su filtro `addresses` no encuentra nada cuando le pasas más de una dirección.

`z_listtransactions` (marcado como experimental en el código fuente) enumera las transacciones minadas y no minadas, con la dirección de cada salida y su valor en zatoshis. Omite `end_height`, porque Zallet solo incluye las transacciones no minadas cuando se omite. Después, conserva únicamente las salidas que sean pagos reales de clientes:

```js
for (const tx of page) {
  for (const o of tx.outputs) {
    if (o.to_account !== accountUuid) continue;    // outputs are listed per transaction, not per account
    if (o.is_change || !o.to_address) continue;     // change and internal outputs
    if (o.from_account === accountUuid) continue;   // your own transfers
    rows.push({
      txid: tx.txid, pool: o.pool, outputIndex: o.output_index,
      receiver: await orchardReceiver(o.to_address),
      valueZats: BigInt(o.value),                   // zatoshis (z_listunspent's `value` is ZEC)
      minedHeight: tx.mined_height,                 // null while unmined
      expired: tx.expired_unmined,
    });
  }
}
```

Las comprobaciones `from_account` y `is_change` también impiden que tus propias operaciones internas aparezcan en los registros. Si una cuenta todavía contiene fondos Orchard de antes de NU6.3, moverlos a través del [turnstile](/zcash-tech/the-turnstile) puede producir transacciones que parezcan pagos de clientes procedentes de fondos Orchard ([ZIP 318](https://zips.z.cash/zip-0318)). La diferencia está en el destino del dinero: las salidas de migración van a tus receptores internos de cambio, que nunca proporcionas a los clientes. Por eso, clasifica los pagos según el receptor al que llegaron, nunca según el aspecto de la transacción. Una cuenta receptora creada después de NU6.3 nunca contiene fondos Orchard, así que nunca verá estas transacciones.

Guarda cada pago con la clave `(txid, pool, output_index)`. Esa clave permite conciliar los pagos de forma idempotente: los nuevos escaneos, las filas repetidas y las sincronizaciones reproducidas nunca pueden contabilizar dos veces una misma salida. Si una transacción paga la misma factura mediante dos salidas, son dos filas y ambas cuentan.

### Conciliar solo con una billetera sincronizada

Mientras Zallet se pone al día o se recupera de una reorganización, mantiene un bloqueo de sincronización. `getwalletstatus` informa de ello:

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

Aquí, `locked` significa «no sincronizada», no que la billetera esté cifrada. Omite toda la sincronización cuando:

- `locked` sea verdadero, o falte `wallet_tip` o `fully_synced_height`.
- `fully_synced_height` esté más de un par de bloques por detrás de tu nodo.
- Tu nodo no tenga `wallet_tip.blockhash` a esa altura, lo que significa que la billetera está en una rama que el nodo descartó.

Nunca marques una factura como vencida durante una sincronización que hayas omitido. Un pago que todavía no has escaneado podría estar en un bloque al que la billetera aún no ha llegado.

## Elegir un número de confirmaciones

[ZIP 218](https://zips.z.cash/zip-0218) redujo el intervalo entre bloques a 25 segundos cuando NU7 se activó en noviembre de 2026. Al producirse los bloques más rápido, aumenta la cantidad de bloques que quedan obsoletos. ZIP 218 sitúa la tasa teórica de bloques obsoletos en torno al 3,3 %, frente al 0,4 % observado antes de NU7; una prueba en una red de desarrollo de 99 nodos registró un 4,9 %. Por tanto, ahora es más probable que se revierta un pago con una sola confirmación.

No hay un número oficial de confirmaciones para los comercios. Las orientaciones más cercanas son:

- [ZIP 315](https://zips.z.cash/zip-0315) sugiere esperar 10 confirmaciones antes de que una billetera considere gastables los fondos recibidos de otra persona. Esa cifra es anterior a los bloques de 25 segundos, cuando 10 bloques tardaban 12,5 minutos.
- ZIP 218 explica cómo adaptarla. Según los modelos basados en la potencia de hash, obtener la misma protección frente a una reversión ahora requiere algo más de un tercio del tiempo. Según los modelos económicos, requiere aproximadamente el mismo tiempo. Esperar los 12,5 minutos de antes equivale a unos 30 bloques.
- [ZIP 203](https://zips.z.cash/zip-0203): «Las interfaces de usuario y los servicios nunca deben confiar en transacciones sin confirmaciones en Zcash».

| Confirmaciones | Tiempo con bloques de 25 segundos | Uso razonable |
|:--|:--|:--|
| 0 (detectado, no minado) | segundos | Mostrar «Pago recibido, pendiente de confirmación». Nunca entregar basándose en esto |
| 10 | unos 4 minutos | Importes pequeños, cuando una reversión poco frecuente sea una pérdida aceptable |
| 30 | 12,5 minutos | Pedidos habituales: la misma espera que suponían 10 bloques antes de NU7 |
| 60 o más | 25 minutos o más | Entregas de gran valor o irreversibles |

La [NU7página](/zcash-tech/nu7) plantea lo mismo: elige el número según el tiempo y la seguridad que necesites, no por costumbre. Elijas el que elijas, cuenta las confirmaciones hasta `fully_synced_height`, no hasta la punta de tu nodo, para no acreditar nunca bloques que la billetera aún no ha escaneado.

## Gestionar reorganizaciones

Una reorganización sustituye los bloques más recientes por otros. Un pago incluido en un bloque sustituido vuelve a aparecer en un bloque nuevo, que es lo habitual, o desaparece porque prevaleció una transacción conflictiva, lo cual es poco frecuente.

Zallet se ocupa de la billetera. Cada vez que cambia la punta de la cadena, encuentra el punto de bifurcación, retrocede y vuelve a escanear. Las transacciones posteriores al punto al que se retrocede se marcan como no minadas en lugar de eliminarse, y siguen figurando en `mined_height: null` hasta que se minan de nuevo o vencen.

La profundidad que puede alcanzar una reorganización determina cuánto tiempo debes seguir vigilando. Zebra conserva hasta 1.000 bloques a los que puede retroceder, unas 7 horas, como política local del nodo. Si la carga es elevada, puede conservar tan solo 100. ZIP 218 indica que las implementaciones deberían poder retroceder al menos 600 bloques. Todavía no hay nada en Mainnet que proporcione finalidad: Crosslink solo funciona en Shielded Labs de Feature Net.

Tu servicio también debe comprobarlo por su cuenta, ya que almacena lo que le comunicó la billetera. El motor registra el hash del bloque de cada pago minado y realiza dos comprobaciones rápidas en cada sincronización:

1. ¿Sigue estando en la cadena, a la misma altura, la punta de la última sincronización? Si es así, nada por debajo de ella ha cambiado y ninguna reorganización puede haber eliminado un pago almacenado. Esto cuesta una llamada RPC.
2. Si no es así, compara el hash del bloque almacenado para cada pago reciente con el hash que tiene tu nodo a esa altura. Todo pago cuyo bloque haya desaparecido vuelve al estado de no minado y sus confirmaciones empiezan a contarse de nuevo.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` no proporciona hashes de bloques, así que obtenlos de Zebra con `getblockhash <height>`.

Si una reorganización elimina un pago de una factura que ya habías marcado como pagada, genera una alerta en lugar de cambiar el estado sin avisar. Con 30 confirmaciones, esto prácticamente nunca debería ocurrir, pero, si ya se han enviado los productos, alguien debe saberlo.

## Casos de Edge

| Qué ocurre | Qué hace el motor | Qué haces tú |
|:--|:--|:--|
| El cliente paga el importe correcto | `confirming` y, tras las confirmaciones requeridas, `paid` | Entregar |
| El cliente paga parte del importe | `underpaid`, a la espera del resto hasta el vencimiento | Mostrar el saldo pendiente y conservar la misma dirección |
| Se recibe un pago parcial y luego vence la factura | `expired`, con el importe parcial como `refund_due` | Reembolsar o pedirle que pague una factura nueva |
| El cliente paga dos veces o paga de más | `paid`, con el excedente como `refund_due` | Reembolsar la diferencia |
| El pago llega después del vencimiento | No se acredita. Se registra como `refund_due` | Reembolsar o aceptarlo manualmente |
| El pago se detecta antes del vencimiento, pero se mina después | Cuenta: se detectó a tiempo | Nada |
| Tu backend estaba inactivo cuando pagaron | Cuenta si se minó antes de `expiry_height` | Nada |
| La transacción nunca se mina (vence o prevalece una transacción conflictiva) | Deja de contar cuando Zallet informa de `expired_unmined`, o tras 240 bloques sin minarse, con un evento `payment.stuck` | Investigar. Si se mina más adelante, vuelve a contar |
| Varias salidas para una factura en una misma transacción | Se suman | Nada |
| Salidas de cambio o de migración mediante turnstile | Se ignoran | Nada |
| Una reorganización revierte un pago ya liquidado | Vuelve a `confirming` o `awaiting_payment` y se genera un evento `payment_reversed` | Investigar antes de entregar nada más |

Algunos detalles sobre los casos menos evidentes:

- **Transacciones que nunca se minan.** Una transacción no minada vence al llegar a su altura de vencimiento. Con NU7, ZIP 218 recomienda que las billeteras aumenten de 40 a 120 bloques el intervalo de vencimiento predeterminado, que sigue siendo de unos 50 minutos ([ZIP 203](https://zips.z.cash/zip-0203)). Zallet sigue mostrando una transacción no minada hasta que se supera esa altura y entonces establece `expired_unmined`. Una altura de vencimiento de 0 significa que la transacción nunca vence, por lo que Zallet nunca la marca. Establece tu propio límite para los pagos no minados: el motor deja de contabilizarlos después de 240 bloques y emite `payment.stuck` para que alguien los revise.
- **Filas ausentes.** Zallet no elimina las transacciones no minadas, así que un pago que falte en una lista es una anomalía, normalmente una fila que cambió de página mientras llegaban nuevas transacciones. El motor espera a que el pago falte por segunda vez antes de dejar de contabilizarlo, lo que también resulta adecuado para los escáneres que sí eliminan filas.
- **Plazos basados en el tiempo.** Para determinar si un pago llega a tiempo o tarde, se tienen en cuenta tanto tu reloj como la cadena, nunca solo tu reloj. Un servidor que estuvo inactivo no debe rechazar a un cliente que pagó a tiempo.

### Reembolsos

Un pago blindado no revela de dónde procede, así que no puedes devolver el dinero a su origen. Pide una dirección de reembolso cuando sea necesario devolver un pago, o solicítala de forma opcional al finalizar la compra. Algunas billeteras incluyen una dirección de respuesta en el memo, pero no hay ningún estándar que lo garantice y es el remitente quien controla ese dato. Antes de enviar dinero a una dirección de reembolso, confírmala con el cliente mediante tu propio sistema de cuentas.

## Informar a tu tienda

No llames a la API de tu tienda desde la sincronización. Escribe los eventos en una tabla de salida dentro de la misma transacción que cambia el estado y entrégalos por separado:

- **Entrega al menos una vez.** Si el proceso falla entre un envío correcto y la marca del evento como entregado, el evento se envía de nuevo. Los receptores deben ignorar los identificadores de eventos que ya hayan procesado.
- **Reintentos con espera progresiva.** Una tienda que esté inactiva durante una hora no debería perder pagos.
- **Firma cada solicitud.** Calcula un HMAC sobre la marca de tiempo y el cuerpo exacto, y haz que el receptor rechace las marcas de tiempo antiguas. Esto bloquea los webhooks falsificados y reproducidos.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

El motor emite `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed` y `payment.stuck`. Cada evento incluye los importes de la factura como cadenas de zatoshis.

## Gestionar las claves de visualización y los archivos de la billetera

Una clave de visualización no puede mover dinero, pero permite ver de forma permanente todo lo que llega a una cuenta. Trátala como datos de clientes.

- **Usa la clave más limitada.** Una clave de visualización entrante (UIVK) permite ver los pagos que llegan a tus direcciones. Una clave de visualización completa (UFVK) también muestra tu cambio y todo lo que envías ([ZIP 316](https://zips.z.cash/zip-0316)). Para detectar pagos solo necesitas ver los entrantes. [Claves de visualización](/zcash-tech/viewing-keys) explica qué revela cada clave.
- **Protege `wallet.db`.** Zallet guarda allí las claves de visualización, las direcciones y el historial de transacciones sin cifrar. Restringe los permisos del archivo, cifra el disco y haz copias de seguridad mediante `zallet backup` en lugar de copiar el archivo mientras Zallet está en ejecución. Cifra también las copias de seguridad.
- **Mantén las claves fuera de todo lo demás.** Nunca envíes una clave de visualización al navegador y evita que aparezca en registros, sistemas de seguimiento de errores, herramientas de análisis y solicitudes de asistencia. Los registros de pagos merecen el mismo cuidado: una dirección junto al identificador de un pedido revela exactamente quién pagó qué.
- **Define deliberadamente los límites de cada cuenta.** Quien tenga la clave de visualización de una cuenta puede ver todos los pagos a todas sus direcciones. Si un auditor o socio solo debe ver una tienda, dale a esa tienda su propia cuenta. [Detección de pagos blindados](/zcash-tech/detecting-shielded-payments) explica el coste de cada diseño.
- **Prepárate para una filtración.** Una clave de visualización no se puede revocar. Si se filtra, crea una cuenta nueva, emite las nuevas facturas desde ella y transfiere los fondos de la cuenta antigua. Todo lo que recibió la cuenta antigua seguirá siendo visible para quien tenga la clave.
- **Ten presente quién más la tiene.** Un procesador alojado que tenga tu clave de visualización también puede ver tus pagos. Ese es el precio de no operar tu propio nodo.

## Lista de verificación para producción

- [ ] Zebra y Zallet en versiones compatibles, con una alerta antes de la altura a la que Zebra se detiene por fin de soporte
- [ ] RPC limitado a localhost o a una red privada, con las credenciales de `zallet add-rpc-user`
- [ ] Una dirección exclusiva de Orchard por factura, con el índice guardado y los identificadores de pedido únicos
- [ ] Importes guardados como números enteros de zatoshis en todas partes, incluidos los webhooks
- [ ] Detección mediante `z_listtransactions`, condicionada a `getwalletstatus`
- [ ] Número de confirmaciones elegido según el valor del pedido. No se envía nada con cero confirmaciones
- [ ] Hashes de bloque guardados y comprobados con tu propio nodo
- [ ] Procedimiento de reembolso para pagos parciales, duplicados, tardíos y vencidos
- [ ] Webhooks firmados, con reintentos y deduplicación por identificador de evento
- [ ] Claves de gasto fuera del servidor de pagos, con la base de datos de la billetera y las copias de seguridad protegidas
- [ ] Un plazo límite para los pagos que siguen sin minarse
- [ ] Alertas por: sincronización omitida durante más de unos minutos, nodo detenido o retrasado, `payment_reversed`, `payment.stuck`, reembolsos pendientes
- [ ] Un pago de prueba en testnet y otro pequeño en Mainnet antes de aceptar pedidos reales

## Pruébalo

El código complementario se ejecuta en Node.js 24 sin dependencias: `npm test`. Su conjunto de pruebas utiliza una red simulada capaz de minar bloques y sufrir reorganizaciones, y una billetera simulada que lee de ella como lo haría Zallet. Reproduce todas las filas de la tabla de casos límite, además de reorganizaciones superficiales y profundas, una billetera que va retrasada o permanece en otra rama, listados intermitentes, pagos que siguen sin minarse, filas RPC duplicadas, procesos de pago simultáneos y reintentos de webhooks. Para comprobar las propias pruebas, se desactivó por turnos cada medida de protección del motor, y cada cambio hizo fallar al menos una prueba.

El adaptador de Zallet se prueba con un servidor HTTP local que responde con los formatos de respuesta del código fuente de Zallet v0.1.0-beta.5. Esto comprueba el análisis y filtrado de las respuestas, no una billetera activa. Antes de poner el servicio en producción, ejecútalo con Zallet en testnet y envíale pagos reales: uno completo, uno parcial, uno duplicado y uno tardío.

## Páginas relacionadas

- [Detección de pagos blindados](/zcash-tech/detecting-shielded-payments): cómo funciona el descifrado de prueba, cuánto cuesta el escaneo y cómo elegir el diseño de las cuentas
- [Zallet](/zcash-tech/zallet) y la [referencia rápida de Zallet](/using-zcash/zallet-quick-reference-guide)
- [Guía de migración: de zcashd a Zebrad y Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Claves de visualización](/zcash-tech/viewing-keys)
- [URI de solicitud de pago](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [el turnstile](/zcash-tech/the-turnstile) y [NU8](/zcash-tech/nu8)
- [Plugin de BTCPay Server Zcash](/guides/btcpayserver-zcash-plugin) y [procesadores de pagos](/using-zcash/payment-processors), si prefieres no desarrollarlo por tu cuenta

## Referencias

- [ZIP 203: vencimiento de las transacciones](https://zips.z.cash/zip-0203)
- [ZIP 218: intervalo objetivo de 25 segundos entre bloques](https://zips.z.cash/zip-0218)
- [ZIP 219: desactivación de la incorporación de nuevo valor al pool de valor de la cadena Sapling](https://zips.z.cash/zip-0219)
- [ZIP 315: buenas prácticas para implementar billeteras](https://zips.z.cash/zip-0315)
- [ZIP 302: formato estandarizado del campo memo](https://zips.z.cash/zip-0302)
- [ZIP 316: direcciones unificadas y claves de visualización unificadas](https://zips.z.cash/zip-0316)
- [ZIP 317: mecanismo de tarifa de transferencia proporcional](https://zips.z.cash/zip-0317)
- [ZIP 318: migración de Orchard a Ironwood](https://zips.z.cash/zip-0318)
- [ZIP 321: URI de solicitud de pago](https://zips.z.cash/zip-0321)
- [ZIP 326: consecuencias de NU6.3 para las billeteras](https://zips.z.cash/zip-0326)
- [ZIP 2005: recuperabilidad cuántica de Ironwood](https://zips.z.cash/zip-2005)
- [Código fuente de Zallet](https://github.com/zcash/zallet) y el [libro de Zallet](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
