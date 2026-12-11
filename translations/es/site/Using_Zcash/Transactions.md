<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>


# Transacciones

ZEC es un activo digital muy utilizado para realizar pagos. Ofrece sólidas funciones de privacidad que lo hacen adecuado para distintas transacciones, como pagar a amigos, hacer compras o donar. Para maximizar la privacidad y la seguridad, es fundamental entender cómo funcionan los distintos tipos de transacciones en Zcash.

## En resumen

- Zcash admite dos tipos de transacciones: **blindadas**, que mantienen los detalles privados, y **transparentes**, que los registran públicamente.
- Las direcciones blindadas empiezan por `u` o `z`. Las direcciones transparentes empiezan por `t` y funcionan de forma muy parecida a una dirección de Bitcoin.
- Tú eliges en cada pago. Zcash te ofrece la privacidad como opción; nadie más la decide por ti.
- Retirar fondos de un exchange es el momento en que la gente suele perder privacidad. Si el exchange solo admite retiros transparentes, blinda los fondos tú mismo cuando lleguen.
- Las comisiones siguen [ZIP 317](https://zips.z.cash/zip-0317) y aumentan según el tamaño de la transacción. Las billeteras que aún usan la antigua comisión fija pueden sufrir retrasos en sus transacciones.
- La mayoría de las transacciones de Zcash tienen una altura de vencimiento inferior a [ZIP 203](https://zips.z.cash/zip-0203). Si una transacción vence antes de minarse, no podrá confirmarse después de esa altura y quizá haya que volver a enviarla.

## Cuatro tipos de pago

Cada Zcash payment pertenece a uno de cuatro tipos. Lo que puede ver quien observe la red depende del tipo que envíes.

| Tipo | Ruta | Qué es visible on-chain |
| --- | --- | --- |
| Blindado | Blindado a blindado | Nada sobre el remitente, el destinatario ni el importe |
| Blindaje | Transparente a blindado | Remitente e importe |
| Desblindaje | Blindado a transparente | Destinatario e importe |
| Transparente | Transparente a transparente | Remitente, destinatario e importe |

El importe queda visible siempre que los fondos pasan de la parte transparente a la blindada, o viceversa, porque la red debe contabilizar el valor que entra o sale del pool blindado. Los memos solo existen en los pagos que llegan a una dirección blindada, y están cifrados.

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

Una transacción blindada transfiere ZEC entre direcciones blindadas. Las direcciones blindadas empiezan por `u` (unificada) o `z` (Sapling). Al enviar transacciones blindadas, tanto tú como las personas con quienes operas pueden mantener un nivel de privacidad que no es posible en redes de pago públicas por defecto.

La forma más sencilla de enviar una transacción blindada es usar una billetera compatible con los pools blindados que quieras utilizar. Antes de confiar en una billetera para proteger tu privacidad, comprueba que admita el envío y la recepción blindados, así como el pool que quieras usar. Al retirar ZEC de un exchange, comprueba si admite retiros blindados o transparentes. Si solo admite retiros transparentes, mueve los fondos a una billetera compatible con transacciones blindadas cuando lleguen.

Usar transacciones blindadas para enviar y recibir fondos es la mejor manera de preservar la privacidad y reducir el riesgo de revelar datos de pago.

## Transacciones transparentes

Las transacciones transparentes funcionan de forma parecida a las de Bitcoin. Los detalles de la transacción son visibles públicamente en la blockchain, incluidas las direcciones y los importes transparentes. Conviene evitar las transacciones transparentes cuando la privacidad sea prioritaria.

Las direcciones transparentes siguen siendo útiles en algunas situaciones, sobre todo cuando un exchange o servicio no admite direcciones blindadas. Si recibes ZEC en una dirección transparente, considera blindarlo antes de realizar otros pagos.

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

Una transacción transparente es como una postal. El cartero la entrega, pero cualquiera que la manipule por el camino puede leer el mensaje, ver quién la envió y quién la recibe.

Una transacción blindada es como un sobre cerrado. El servicio postal sigue confirmando que una carta auténtica, con franqueo válido, pasó por el sistema, y nadie puede falsificarla ni enviar la misma carta dos veces. El contenido del sobre queda entre el remitente y el destinatario.

Lo importante es que Zcash te permite decidir cuál enviar en cada pago.

## Enviar un pago blindado

Las pantallas exactas varían según la billetera, pero los pasos son los mismos:

1. **Comprueba que tu billetera esté sincronizada** y actualizada.
2. **Pega o escanea la dirección del destinatario.** Una dirección unificada o blindada mantiene el pago privado. Una dirección transparente convierte el pago en un desblindaje.
3. **Introduce el importe** y, si quieres, un memo cifrado.
4. **Revisa la comisión.** La billetera la calcula por ti.
5. **Envía el pago** y sigue el estado hasta que la transacción se confirme.

Para tu primer pago, envía un importe pequeño y confirma que llegó antes de enviar más.

## Comisiones de Zcash

Deja que tu billetera calcule la comisión de la red y revísala antes de enviar. Las comisiones se pagan en ZEC: **1 ZEC = 100 000 000 zatoshis**. El valor de la comisión en dólares estadounidenses también depende del tipo de cambio de ZEC.

### Por qué dos pagos pueden tener comisiones distintas

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) calcula la comisión convencional a partir de las **acciones lógicas**, en lugar de aplicar un porcentaje al importe enviado:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Las acciones lógicas miden los componentes de una transacción. Por ejemplo, una transacción que solo usa Orchard se calcula según su número de acciones de Orchard; una transacción que solo usa Sapling se calcula según el mayor de sus recuentos de gasto y salida. Se suman las contribuciones de distintos pools. Los componentes transparentes se calculan según el tamaño. Consulta ZIP 317 para ver la fórmula completa, incluidos Ironwood y Sprout heredados.

Por eso, gastar muchas notas pequeñas recibidas o usar varios pools puede costar más que un pago más sencillo del mismo valor. El número de destinatarios por sí solo no permite calcular la comisión: también influyen el cambio y el relleno.

Estos ejemplos parten de un recuento de acciones lógicas ya calculado:

| Acciones lógicas | A 5 000 zatoshis por acción | A 1 000 zatoshis por acción |
| --- | --- | --- |
| 2 | 10 000 zatoshis / 0,0001 ZEC | 2 000 zatoshis / 0,00002 ZEC |
| 3 | 15 000 zatoshis / 0,00015 ZEC | 3 000 zatoshis / 0,00003 ZEC |
| 10 | 50 000 zatoshis / 0,0005 ZEC | 10 000 zatoshis / 0,0001 ZEC |

### Qué comisión marginal se aplica

**Comprobado el 11 de noviembre de 2026:** ZIP 317 indica que la revisión 2 y [ZIP 2009](https://zips.z.cash/zip-2009) están propuestas. Antes de la revisión 2, la comisión marginal es de 5 000 zatoshis. La revisión 2 especifica 1 000, lo que establece un mínimo de 2 000 zatoshis en vez de 10 000.

La propuesta especifica la altura **3 590 000** para Mainnet, prevista alrededor del 19 de noviembre de 2026, y la altura **4 465 026** para Testnet. La fecha estimada no determina la activación. Para las billeteras, importa la altura del bloque en el que se espera que se mine la transacción; los nodos usan la altura del siguiente bloque. Vuelve a consultar las especificaciones enlazadas y las instrucciones de lanzamiento de tu billetera a medida que avance el despliegue.

No fuerces manualmente la comisión más baja solo porque una propuesta o una versión del software la mencione. ZIP 2009 exige que los nodos distribuyan primero la nueva política de retransmisión antes de que las billeteras adopten la comisión; los nodos que usen los parámetros antiguos pueden negarse a retransmitir la transacción con la comisión más baja. Testnet y Mainnet también tienen alturas de activación distintas.

### Si el cálculo parece incorrecto

Comprueba que tu billetera esté actualizada y sincronizada. Compara por separado la comisión de red con el cargo por retiro del servicio de envío: el importe que indica el servicio no es la fórmula de ZIP 317. Si tienes un pago pendiente, sigue los [pasos de solución de problemas que aparecen abajo](#troubleshooting-stuck-transactions) antes de volver a enviarlo.

ZIP 317 es una política para billeteras y nodos, no una regla de consenso que exija exactamente esta comisión. Pagar la comisión convencional mejora la compatibilidad de retransmisión, pero no garantiza un tiempo de confirmación.

## Solución de problemas con transacciones atascadas

Una transacción de Zcash no es definitiva solo porque aparezca en tu billetera. Para el uso habitual, se vuelve definitiva cuando se mina en un bloque y recibe suficientes confirmaciones para tu situación. Los exchanges y servicios pueden exigir más confirmaciones de las que muestra una billetera de forma predeterminada.

El vencimiento se mide por **altura de bloque**, no por una cuenta regresiva fija. En un pago ordinario con una altura de vencimiento distinta de cero, esa altura es el último bloque en el que puede minarse. Por ejemplo, un pago que vence en la altura 3539 puede incluirse en el bloque 3539; el bloque 3540 ya es demasiado tarde. Una altura de vencimiento de 0 significa que un pago ordinario no vence. Consulta [ZIP 203](https://zips.z.cash/zip-0203).

Los valores predeterminados no son plazos universales. ZIP 203 especificaba 40 bloques después de Blossom, aproximadamente 50 minutos con un intervalo objetivo de 75 segundos. Desde que NU7 se activó el 6 de noviembre de 2026 (bloque 3 543 405), el intervalo objetivo es de 25 segundos y ZIP 218 recomienda un valor predeterminado de 120 bloques, que siguen siendo unos 50 minutos ([ZIP 218](https://zips.z.cash/zip-0218)). La configuración y las implementaciones de las billeteras pueden variar, y los intervalos reales entre bloques también. Comprueba la altura de vencimiento de la transacción concreta en lugar de calcular cuándo volver a enviarla.

El vencimiento no revierte un pago ya minado ni genera una transacción de reembolso. Si la transacción original venció sin minarse, nunca se liquidó on-chain. Quizá la billetera tenga que sincronizarse para volver a mostrar los fondos asociados como disponibles para gastar.

Sigue este árbol de decisiones antes de volver a enviar:

1. **¿Tu billetera muestra un ID de transacción?**
   - Si no, quizá la billetera aún no haya creado o difundido la transacción. Comprueba el estado de sincronización, la conexión a Internet, la versión de la billetera y cualquier mensaje de error.
   - Si sí, copia el ID de transacción y continúa.
2. **¿La transacción está confirmada en un bloque?**
   - Si sí, espera el número de confirmaciones que requiera tu billetera, exchange, comercio o servicio.
   - Si no, continúa.
3. **¿La transacción sin minar ya superó su altura de vencimiento distinta de cero?**
   - Si no, todavía no vuelvas a enviar manualmente el mismo pago. La transacción original aún podría confirmarse.
   - Si sí, deja que la billetera se sincronice y comprueba que la transacción original no se haya minado en esa altura o antes. Después, sigue las instrucciones de la billetera para crear una transacción de reemplazo si hace falta.
4. **¿La transacción aparece en un servidor o explorador, pero no en otro?**
   - Tómalo como un problema de visibilidad de la red, no como prueba de que la transacción haya fallado. Distintos nodos pueden mostrar diferentes transacciones en sus mempools.
   - Espera, vuelve a sincronizar la billetera o cambia a otro servidor de confianza si tu billetera lo permite.
5. **¿La transacción desapareció después de aparecer como confirmada?**
   - Una reorganización breve de la cadena puede quitar temporalmente una transacción de la cadena principal.
   - Espera a que se generen más bloques. Si la transacción vuelve a aparecer, sigue esperando las confirmaciones. Si no reaparece y vence más tarde, crea una nueva transacción.
6. **¿La billetera te pide que vuelvas a enviarla?**
   - Sigue las instrucciones actuales de la billetera solo después de comprobar que la transacción anterior venció, falló o dejó de ser válida.
   - Si tienes dudas, pide ayuda al soporte antes de volver a enviarla.

## Pendientes, vencidas, descartadas y reorganizadas

- **Pendiente** significa que la transacción se creó o difundió, pero aún no se ha minado en un bloque.
- **Vencida** significa que ya pasó la altura de vencimiento de la transacción. Según ZIP 203, una transacción con altura de vencimiento no puede minarse después de esa altura.
- **Descartada** significa que uno o varios nodos ya no mantienen la transacción en su mempool. Esto puede ocurrir por vencimiento, comisiones bajas, políticas de mempool, comportamiento tras un reinicio o diferencias de retransmisión.
- **Reorganizada** significa que un bloque que contenía la transacción dejó de formar parte de la cadena principal. La transacción podría minarse de nuevo más adelante o volver a estar pendiente si aún es válida.

## Cuándo no volver a enviar

No vuelvas a enviar de inmediato solo porque una transacción esté pendiente, tarde o no aparezca en un explorador. Volver a enviarla demasiado pronto puede generar confusión y, según cómo la billetera cree el nuevo pago, podría provocar un pago doble.

Espera o pide ayuda primero cuando:

- La transacción tiene un ID y no ha vencido.
- Un servidor la muestra y otro no.
- Se minó hace poco, pero perdió confirmaciones tras una posible reorganización.
- El servicio receptor aún no termina de contar las confirmaciones.
- La billetera sigue sincronizándose.

Por lo general, es más seguro volver a enviarla solo cuando la billetera indique claramente que la transacción venció o falló, o cuando el soporte confirme que la transacción original no puede confirmarse.

## Comprobaciones que protegen la privacidad

Puedes comprobar el estado básico de una transacción sin revelar más información de la necesaria:

- Comprueba si tu billetera está completamente sincronizada.
- Comprueba si la aplicación de la billetera está actualizada.
- Comprueba si la transacción tiene un ID.
- Comprueba si la transacción está confirmada, pendiente, vencida o fallida.
- Comprueba la altura actual del bloque y compárala con la altura de vencimiento de la transacción, si tu billetera la muestra.
- En las transacciones transparentes, un explorador de bloques puede mostrar la transacción pública, las direcciones, los importes y las confirmaciones.
- En las transacciones blindadas, un explorador de bloques puede mostrar que existe una transacción, pero no puede mostrar los detalles del remitente, el destinatario, el importe ni el memo blindados.

## Qué no compartir públicamente

Nunca publiques estos datos en chats públicos, redes sociales ni sistemas de seguimiento de incidencias:

- Frase semilla o frase de recuperación
- Claves de gasto, clave privada o copia de seguridad de la billetera
- Full Viewing Key
- Capturas de pantalla con saldos, direcciones completas, memos, códigos QR o datos de cuentas de exchange
- Documentos de identidad personal o registros de recuperación de cuentas

El ID de una transacción es público en la red, pero aun así puede vincular tu consulta al soporte con tu identidad. Si te importa la privacidad, compártelo solo a través de un canal de soporte de confianza.

## Qué necesita el equipo de soporte

Cuando pidas ayuda al soporte de una billetera, exchange o servicio, comparte solo la información útil mínima:

- Nombre de la billetera o del servicio
- Versión de la aplicación y sistema operativo
- Si la transacción es blindada, transparente o entre direcciones blindadas y transparentes
- ID de transacción, si te sientes cómodo compartiéndolo
- Hora aproximada del envío
- Si la billetera está completamente sincronizada
- Estado actual que muestra la billetera
- Mensaje de error exacto, con los datos privados eliminados
- Captura de pantalla con los saldos, direcciones, memos y datos de cuenta ocultos

El equipo de soporte no necesita tu frase semilla, claves de gasto, clave privada ni claves de visualización completas.

## Errores comunes

- **Suponer que cualquier billetera que incluya ZEC puede enviarlo de forma privada.** Varias billeteras multicriptomoneda solo admiten la parte transparente de Zcash. Antes de confiar en una para proteger tu privacidad, comprueba qué pools admite. La página [Billeteras](https://zechub.wiki/using-zcash/wallets) indica qué admite cada opción.
- **Retirar a una dirección transparente y dejar los fondos allí.** El retiro es público, y todos los movimientos posteriores desde esa dirección también lo serán. Blinda los fondos cuando lleguen.
- **Tratar la privacidad como algo que activas una sola vez.** Cada transacción es una decisión aparte. Enviar un pago blindado hoy no revierte un pago transparente que hiciste la semana pasada.
- **Reutilizar una dirección transparente para todo.** Como la actividad transparente queda visible de forma permanente, una misma dirección reutilizada va vinculando poco a poco pagos que no tenían por qué relacionarse.
- **Enviar con una comisión predeterminada desactualizada.** Las billeteras que aún no han adoptado ZIP 317 podrían seguir cobrando la antigua comisión fija, lo que puede dejar una transacción sin confirmar.
- **Volver a enviar antes del vencimiento.** Una transacción pendiente todavía puede confirmarse antes de vencer. Comprueba el vencimiento antes de crear otro pago.

## Nota

Ten en cuenta que la forma más segura de usar ZEC consiste en utilizar transacciones blindadas siempre que el remitente, el destinatario, la billetera y el servicio sean compatibles. Algunas billeteras y exchanges admiten [direcciones unificadas](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), que pueden combinar varios tipos de receptores de Zcash en una sola dirección.

## Recursos

- [ZIP 203: Vencimiento de transacciones](https://zips.z.cash/zip-0203)
- [ZIP 317: Mecanismo de comisión proporcional por transferencia](https://zips.z.cash/zip-0317)
- [Zcash ZIPs](https://zips.z.cash/)

## Páginas relacionadas

- [Billeteras](/using-zcash/wallets) - qué billeteras admiten el envío blindado y cuáles solo admiten transacciones transparentes
- [Divulgación de pagos](/zcash-tech/payment-disclosures) - cómo puede un remitente demostrar detalles específicos de un pago blindado
- [Pools blindados](/using-zcash/shielded-pools) - Sapling y Orchard, los pools donde se guardan tus fondos blindados
- [Memos](/using-zcash/memos) - mensajes cifrados que pueden acompañar una transacción blindada
- [Direcciones transparentes de exchanges](/using-zcash/transparent-exchange-addresses) - direcciones TEX y por qué las usan los exchanges
- [Exchanges custodios](/using-zcash/custodial-exchanges) - qué exchanges admiten retiros blindados

## ZEC a convertidor de ZAT
