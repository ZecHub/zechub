<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>


# Transacciones

ZEC es un activo digital muy utilizado para realizar pagos. Ofrece sólidas funciones de privacidad que lo hacen adecuado para distintos tipos de transacciones, como pagar a amistades, hacer compras o donar. Para maximizar la privacidad y la seguridad, es esencial entender cómo funcionan los distintos tipos de transacciones en Zcash.

## En resumen

- Zcash admite dos tipos de transacciones: **blindadas**, que mantienen los detalles en privado, y **transparentes**, que los registran públicamente.
- Las direcciones blindadas empiezan por `u` o `z`. Las direcciones transparentes empiezan por `t` y funcionan de forma muy parecida a las direcciones de Bitcoin.
- Tú eliges en cada pago. Zcash te ofrece la privacidad como una opción; no es un ajuste que otra persona decida por ti.
- Retirar fondos de un exchange es la situación más habitual en la que se pierde privacidad. Si el exchange solo admite retiros transparentes, protege los fondos tú mismo cuando lleguen.
- Las comisiones siguen [ZIP 317](https://zips.z.cash/zip-0317) y aumentan según el tamaño de la transacción. Las billeteras que todavía usan la antigua comisión fija pueden sufrir retrasos en sus transacciones.
- La mayoría de las transacciones de Zcash tienen una altura de caducidad inferior a [ZIP 203](https://zips.z.cash/zip-0203). Si una transacción caduca antes de minarse, no podrá confirmarse después de esa altura y quizá haya que volver a enviarla.

## Cuatro tipos de pago

Cada Zcash payment corresponde a uno de cuatro tipos. Lo que puede ver cualquiera que observe la red depende del tipo que envíes.

| Tipo | Ruta | Visible on-chain |
| --- | --- | --- |
| Blindado | De blindado a blindado | Nada sobre el remitente, el destinatario ni el monto |
| Protección | De transparente a blindado | Remitente y monto |
| Desprotección | De blindado a transparente | Destinatario y monto |
| Transparente | De transparente a transparente | Remitente, destinatario y monto |

El monto es visible siempre que los fondos pasan entre el lado transparente y el blindado, porque la red debe contabilizar el valor que entra en el pool blindado o sale de él. Los memos solo existen en pagos que llegan a una dirección blindada, y están cifrados.

## Transacciones blindadas

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash Explained: Zcash Shielded Transactions"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Una transacción blindada mueve ZEC entre direcciones blindadas. Las direcciones blindadas empiezan por `u` (unificadas) o `z` (Sapling). Al enviar transacciones blindadas, tú y las personas con quienes haces transacciones pueden mantener un nivel de privacidad que no es posible en redes de pago públicas por defecto.

Enviar una transacción blindada es más sencillo si usas una billetera compatible con los pools blindados que planeas utilizar. Antes de confiar en una billetera para proteger tu privacidad, comprueba si admite el envío y la recepción blindados, así como el pool que quieres usar. Al retirar ZEC de un exchange, comprueba si admite retiros blindados o transparentes. Si solo admite retiros transparentes, traslada los fondos a una billetera compatible con transacciones blindadas cuando lleguen.

Usar transacciones blindadas para enviar y recibir fondos es la mejor manera de preservar la privacidad y reducir el riesgo de revelar datos de pago.

## Transacciones transparentes

Las transacciones transparentes funcionan de forma parecida a las de Bitcoin. Los detalles de la transacción son visibles públicamente en la blockchain, incluidas las direcciones y los montos transparentes. Conviene evitar las transacciones transparentes cuando la privacidad sea prioritaria.

Las direcciones transparentes siguen siendo útiles en algunas situaciones, sobre todo cuando un exchange o servicio no admite direcciones blindadas. Si recibes ZEC en una dirección transparente, considera protegerlo antes de hacer pagos posteriores.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Learn Zcash shielded wallets!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Una forma sencilla de imaginarlo

Una transacción transparente es como una postal. El cartero la entrega, pero cualquiera que la manipule durante el trayecto puede leer el mensaje, ver quién la envió y quién la recibe.

Una transacción blindada es como un sobre cerrado. El servicio postal confirma que una carta auténtica, con franqueo válido, pasó por el sistema, y nadie puede falsificarla ni enviar la misma carta dos veces. El contenido del sobre queda entre quien lo envía y quien lo recibe.

Lo importante es que Zcash te permite decidir cuál enviar en cada pago.

## Enviar un pago blindado

Las pantallas exactas varían según la billetera, pero los pasos son los mismos:

1. **Comprueba que la billetera esté sincronizada** y actualizada.
2. **Pega o escanea la dirección del destinatario.** Una dirección unificada o blindada mantiene el pago en privado. Una dirección transparente convierte el pago en uno de desprotección.
3. **Introduce el monto** y, si quieres, un memo cifrado.
4. **Revisa la comisión.** La billetera la calcula por ti.
5. **Envía el pago** y sigue su estado hasta que la transacción se confirme.

Para tu primer pago, envía un monto pequeño y confirma que llegó antes de enviar más.

## Comisiones de Zcash

Deja que la billetera calcule la comisión de red y revísala antes de enviar. Las comisiones se pagan en ZEC: **1 ZEC = 100,000,000 zatoshis**. La comisión en dólares también depende del tipo de cambio de ZEC.

### Por qué dos pagos pueden tener comisiones distintas

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) calcula la comisión convencional a partir de **acciones lógicas**, en lugar de aplicar un porcentaje al monto enviado:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Las acciones lógicas miden los componentes de la transacción. Por ejemplo, una transacción que solo usa Orchard se calcula según su número de acciones de Orchard; una que solo usa Sapling se calcula según el mayor entre el número de gastos y el de salidas. Se suman las contribuciones de los distintos pools. Los componentes transparentes se calculan según el tamaño. Consulta ZIP 317 para ver la fórmula completa, incluidos Ironwood y los Sprout heredados.

Por eso, gastar muchas notas pequeñas recibidas o usar varios pools puede costar más que un pago más sencillo del mismo valor. El número de destinatarios por sí solo no permite calcular la comisión: también influyen el cambio y el relleno.

Estos ejemplos parten de un recuento de acciones lógicas ya calculado:

| Acciones lógicas | A 5,000 zatoshis por acción | A 1,000 zatoshis por acción |
| --- | --- | --- |
| 2 | 10,000 zatoshis / 0.0001 ZEC | 2,000 zatoshis / 0.00002 ZEC |
| 3 | 15,000 zatoshis / 0.00015 ZEC | 3,000 zatoshis / 0.00003 ZEC |
| 10 | 50,000 zatoshis / 0.0005 ZEC | 10,000 zatoshis / 0.0001 ZEC |

### Qué comisión marginal se aplica

**Verificado el 19 de noviembre de 2026:** en Mainnet, la revisión 2 de ZIP 317 ([ZIP 2009](https://zips.z.cash/zip-2009)) se aplica desde el bloque **3,590,000**, minado el 19 de noviembre de 2026. La comisión marginal ahora es de **1,000 zatoshis** por acción lógica, por lo que una transacción mínima paga 2,000 zatoshis (0.00002 ZEC) en lugar de 10,000 (0.0001 ZEC). En Testnet se aplica desde el bloque 4,465,026, la altura de NU7 en Testnet.

Para las billeteras, cuenta la altura del bloque en el que se espera que se mine la transacción; los nodos usan la altura del bloque siguiente. Los nodos incorporaron primero la nueva política de retransmisión, tal como exige ZIP 2009: el mempool de Zebra acepta 1,000 zatoshis por acción desde [v6.4.0](https://github.com/ZcashFoundation/zebra/releases/tag/v6.4.0), y desde [v7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) su RPC de `getstandardfee` informa 1,000 cuando el bloque siguiente alcanza la altura 3,590,000. [v7.2.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.2.0) (1 de diciembre de 2026) reduce aún más el mínimo del mempool de Zebra, a 400 zatoshis por acción lógica y al menos 800 por transacción, pero su `getstandardfee` sigue recomendando 1,000, así que las billeteras deberían seguir pagando 1,000. El `getstandardfee` de Zakura recomienda al menos 1,000 desde [v1.8.4](https://github.com/zakura-core/zakura/releases/tag/v1.8.4). lightwalletd [v0.6.1](https://github.com/zcash/lightwalletd/releases/tag/v0.6.1) pasa el valor del backend a las billeteras ligeras mediante una nueva llamada `GetStandardFee`.

Las billeteras cambian según sus propios calendarios de publicación. [Zkool 6.37.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.37.0) sigue ZIP 2009 y permite anular la comisión en la configuración. Una billetera que todavía paga 5,000 zatoshis por acción paga de más, pero sus transacciones siguen retransmitiéndose. Hasta que todas las billeteras hayan cambiado, la comisión puede revelar qué software se usó para crear una transacción, así que actualiza la billetera en vez de fijar la comisión manualmente.

### Si el cálculo parece incorrecto

Comprueba que la billetera esté actualizada y sincronizada. Compara por separado su comisión de red con el cargo por retiro del servicio emisor: la cotización del servicio no sigue la fórmula de ZIP 317. Si tienes un pago pendiente, sigue los [pasos de resolución de problemas que aparecen abajo](#troubleshooting-stuck-transactions) antes de volver a enviarlo.

ZIP 317 es una política de billeteras y nodos, no una regla de consenso que exija exactamente esta comisión. Pagar la comisión convencional mejora la compatibilidad de retransmisión, pero no garantiza un plazo de confirmación.

## Resolver problemas con transacciones atascadas

Una transacción de Zcash no es definitiva solo porque aparezca en tu billetera. Para el uso habitual, se vuelve definitiva después de minarse en un bloque y recibir suficientes confirmaciones para tu situación. Los exchanges y servicios pueden exigir más confirmaciones de las que muestra una billetera por defecto.

La caducidad se basa en la **altura del bloque**, no en una cuenta atrás fija. En un pago ordinario con una altura de caducidad distinta de cero, esa altura es el último bloque en el que se puede minar. Por ejemplo, un pago que caduca en la altura 3539 puede incluirse en el bloque 3539; el bloque 3540 llega demasiado tarde. Una altura de caducidad de 0 significa que un pago ordinario no caduca. Consulta [ZIP 203](https://zips.z.cash/zip-0203).

Los valores por defecto no son plazos universales. ZIP 203 estableció 40 bloques después de Blossom, unos 50 minutos con intervalos objetivo de 75 segundos. Desde que NU7 se activó el 6 de noviembre de 2026 (bloque 3,543,405), el intervalo objetivo es de 25 segundos y ZIP 218 recomienda un valor por defecto de 120 bloques, que sigue siendo de unos 50 minutos ([ZIP 218](https://zips.z.cash/zip-0218)). La configuración y las implementaciones de las billeteras pueden variar, y los intervalos reales entre bloques también. Consulta la altura de caducidad de la transacción en cuestión en lugar de calcular cuándo volver a enviarla.

La caducidad no revierte un pago ya minado ni crea una transacción de reembolso. Si la transacción original caducó sin minarse, nunca se liquidó en la red. Puede que tu billetera tenga que sincronizarse antes de volver a mostrar como disponibles los fondos correspondientes.

Sigue este árbol de decisión antes de volver a enviar:

1. **¿Tu billetera muestra un ID de transacción?**
   - Si no, quizá todavía no haya creado o difundido la transacción. Comprueba el estado de sincronización, la conexión a Internet, la versión de la billetera y cualquier mensaje de error.
   - Si sí, copia el ID de transacción y continúa.
2. **¿La transacción se confirmó en un bloque?**
   - Si sí, espera el número de confirmaciones que requiera tu billetera, exchange, comercio o servicio.
   - Si no, continúa.
3. **¿La transacción sin minar ya pasó su altura de caducidad distinta de cero?**
   - Si no, todavía no vuelvas a enviar manualmente el mismo pago. La transacción original aún podría confirmarse.
   - Si sí, deja que la billetera se sincronice y verifica que la transacción original no se haya minado en esa altura o antes. Luego sigue las indicaciones de la billetera para crear una sustitución, si hace falta.
4. **¿La transacción aparece en un servidor o explorador, pero no en otro?**
   - Considéralo un problema de visibilidad en la red, no una prueba de que la transacción haya fallado. Distintos nodos pueden mostrar distintos mempools.
   - Espera, vuelve a sincronizar la billetera o cambia a otro servidor de confianza si la billetera lo permite.
5. **¿La transacción desapareció después de aparecer como confirmada?**
   - Una reorganización breve de la cadena puede quitar temporalmente una transacción de la cadena principal.
   - Espera a que se minen más bloques. Si la transacción vuelve a aparecer, sigue esperando confirmaciones. Si no aparece y luego caduca, crea una transacción nueva.
6. **¿La billetera te pide que vuelvas a enviar?**
   - Sigue las indicaciones actuales de la billetera solo después de comprobar que la transacción anterior haya caducado, fallado o dejado de ser válida.
   - Si tienes dudas, consulta con el equipo de asistencia antes de volver a enviar.

## Pendientes, caducadas, descartadas y reorganizadas

- **Pendiente** significa que la transacción se creó o difundió, pero todavía no se ha minado en un bloque.
- **Caducada** significa que ya pasó la altura de caducidad de la transacción. Según ZIP 203, una transacción con altura de caducidad no puede minarse después de esa altura.
- **Descartada** significa que uno o más nodos ya no conservan la transacción en su mempool. Puede ocurrir por caducidad, comisiones bajas, políticas del mempool, comportamiento al reiniciar o diferencias en la retransmisión.
- **Reorganizada** significa que un bloque que contenía la transacción dejó de formar parte de la cadena principal. La transacción podría minarse de nuevo más adelante o volver al estado pendiente si sigue siendo válida.

## Cuándo no volver a enviar

No vuelvas a enviar de inmediato solo porque una transacción esté pendiente, avance lentamente o no aparezca en un explorador. Volver a enviarla demasiado pronto puede causar confusión y, según cómo la billetera construya el nuevo pago, existe el riesgo de pagar dos veces.

Espera o pide ayuda primero cuando:

- La transacción tiene un ID y no ha caducado.
- Un servidor la muestra, pero otro no.
- Se minó hace poco, pero perdió confirmaciones tras una posible reorganización.
- El servicio receptor todavía no ha terminado de contar las confirmaciones.
- La billetera sigue sincronizándose.

Por lo general, es más seguro volver a enviar solo después de que la billetera marque claramente la transacción como caducada o fallida, o de que el equipo de asistencia confirme que la transacción original no puede confirmarse.

## Comprobaciones para proteger la privacidad

Puedes consultar el estado básico de una transacción sin revelar más información de la necesaria:

- Comprueba si la billetera está completamente sincronizada.
- Comprueba si la aplicación de la billetera está actualizada.
- Comprueba si la transacción tiene un ID.
- Comprueba si su estado es confirmado, pendiente, caducado o fallido.
- Si la billetera muestra la altura de caducidad, comprueba la altura actual del bloque y compárala con aquella.
- En las transacciones transparentes, un explorador de bloques puede mostrar la transacción pública, las direcciones, los montos y las confirmaciones.
- En las transacciones blindadas, un explorador de bloques puede mostrar que existe una transacción, pero no los datos del remitente, destinatario, monto o memo blindados.

## Qué no compartir públicamente

Nunca publiques estos datos en chats públicos, redes sociales o sistemas de seguimiento de incidencias:

- Frase semilla o frase de recuperación
- Claves de gasto, clave privada o copia de seguridad de la billetera
- Full Viewing Key
- Capturas de pantalla con saldos, direcciones completas, memos, códigos QR o datos de cuentas de exchange
- Documentos de identidad personal o registros para recuperar una cuenta

El ID de una transacción es público en la red, pero aun así puede vincular tu consulta de asistencia con tu identidad. Si te importa la privacidad, compártelo solo por un canal de asistencia de confianza.

## Qué necesita el equipo de asistencia

Cuando pidas ayuda al equipo de asistencia de una billetera, exchange o servicio, comparte solo la información mínima necesaria:

- Nombre de la billetera o el servicio
- Versión de la aplicación y sistema operativo
- Si la transacción es blindada, transparente o entre direcciones blindadas y transparentes
- ID de transacción, si te sientes cómodo compartiéndolo
- Hora aproximada del envío
- Si la billetera está completamente sincronizada
- Estado actual que muestra la billetera
- Mensaje de error exacto, sin datos privados
- Captura de pantalla con los saldos, direcciones, memos y datos de cuenta ocultos

El equipo de asistencia no necesita tu frase semilla, claves de gasto, clave privada ni claves de visualización completas.

## Errores comunes

- **Suponer que cualquier billetera que admita ZEC puede enviarlo de forma privada.** Algunas billeteras multidivisa solo admiten el lado transparente de Zcash. Comprueba qué pools admite la billetera antes de confiar en ella para proteger tu privacidad. La página de [Wallets](https://zechub.wiki/using-zcash/wallets) enumera esta información para cada opción.
- **Retirar fondos a una dirección transparente y dejarlos allí.** El retiro es público y todos los movimientos posteriores desde esa dirección también lo serán. Protege los fondos cuando lleguen.
- **Tratar la privacidad como algo que se activa una sola vez.** Cada transacción es una decisión independiente. Enviar con protección hoy no deshace un pago transparente que hiciste la semana pasada.
- **Reutilizar una dirección transparente para todo.** Como la actividad transparente queda visible de forma permanente, una dirección reutilizada acaba vinculando pagos que no tenían por qué relacionarse.
- **Enviar con una comisión predeterminada obsoleta.** Las billeteras que no hayan adoptado ZIP 317 pueden seguir usando la antigua comisión fija y dejar una transacción sin confirmar.
- **Volver a enviar antes de la caducidad.** Una transacción pendiente aún puede confirmarse hasta que caduque. Comprueba su estado antes de crear otro pago.

## Nota

Ten en cuenta que la forma más segura de usar ZEC es recurrir a transacciones blindadas siempre que el remitente, el destinatario, la billetera y el servicio sean compatibles. Algunas billeteras y exchanges admiten [direcciones unificadas](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), que pueden combinar varios tipos de receptores de Zcash en una sola dirección.

## Recursos

- [ZIP 203: Caducidad de transacciones](https://zips.z.cash/zip-0203)
- [ZIP 317: Mecanismo de comisiones de transferencia proporcionales](https://zips.z.cash/zip-0317)
- [Zcash ZIPs](https://zips.z.cash/)

## Páginas relacionadas

- [Billeteras](/using-zcash/wallets) - qué billeteras admiten envíos blindados y cuáles solo admiten transacciones transparentes
- [Divulgaciones de pagos](/zcash-tech/payment-disclosures) - cómo puede un remitente demostrar detalles seleccionados de un pago blindado
- [Pools blindados](/using-zcash/shielded-pools) - Sapling y Orchard, los pools donde se guardan tus fondos blindados
- [Memos](/using-zcash/memos) - mensajes cifrados que pueden acompañar una transacción blindada
- [Direcciones transparentes de exchange](/using-zcash/transparent-exchange-addresses) - direcciones TEX y por qué las usan los exchanges
- [Exchanges en custodia](/using-zcash/custodial-exchanges) - qué exchanges admiten retiros blindados

## Conversor de ZEC a ZAT
