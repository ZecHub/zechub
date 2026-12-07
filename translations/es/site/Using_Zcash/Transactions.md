<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Transacciones

ZEC es un activo digital ampliamente utilizado para realizar pagos, con sólidas funciones de privacidad que lo hacen adecuado para diversas transacciones, como pagar a amigos, hacer compras o donar. Para maximizar la privacidad y la seguridad, es esencial comprender cómo funcionan los distintos tipos de transacciones en Zcash.

## En resumen

- Zcash admite dos tipos de transacciones: **protegidas**, que mantienen privados los detalles, y **transparentes**, que los registran públicamente.
- Las direcciones protegidas comienzan con `u` o `z`. Las direcciones transparentes comienzan con `t` y funcionan de forma muy similar a una dirección de Bitcoin.
- En cada pago, la elección es tuya. La privacidad es una opción que Zcash te ofrece, no un ajuste que alguien más decide por ti.
- Retirar fondos de un exchange es el momento más habitual en que la gente pierde privacidad. Si el exchange solo admite retiros transparentes, protege los fondos por tu cuenta una vez que lleguen.
- Las comisiones siguen [ZIP 317](https://zips.z.cash/zip-0317) y aumentan según el tamaño de la transacción. Las billeteras que aún envían la antigua comisión fija pueden sufrir retrasos en sus transacciones.
- La mayoría de las transacciones de Zcash tienen una altura de expiración inferior a [ZIP 203](https://zips.z.cash/zip-0203). Si una transacción expira antes de minarse, no puede confirmarse después de esa altura de expiración y quizá haya que volver a enviarla.

## Cuatro tipos de pago

Todas las transacciones de Zcash payment pertenecen a uno de cuatro tipos. Lo que cualquier persona que observe la cadena puede ver depende del tipo que envíes.

| Tipo | Ruta | Visible en la cadena |
| --- | --- | --- |
| Protegida | De protegida a protegida | Nada sobre el remitente, el destinatario ni el monto |
| Protección | De transparente a protegida | El remitente y el monto |
| Desprotección | De protegida a transparente | El destinatario y el monto |
| Transparente | De transparente a transparente | El remitente, el destinatario y el monto |

El monto es visible siempre que los fondos pasan entre el lado transparente y el protegido, porque la red tiene que contabilizar el valor que entra en el pool protegido o sale de él. Los memos solo existen en pagos que llegan a una dirección protegida, y están cifrados.

## Transacciones protegidas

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

Una transacción protegida mueve ZEC entre direcciones protegidas. Las direcciones protegidas empiezan con `u` (unificada) o `z` (Sapling). Al enviar transacciones protegidas, tú y las personas con quienes realizas transacciones pueden mantener un nivel de privacidad que no es posible en las redes de pago donde todo es público por defecto.

Enviar una transacción protegida es más sencillo si usas una billetera compatible con los pools protegidos que quieres utilizar. Antes de confiar en una billetera para proteger tu privacidad, comprueba si admite el envío y la recepción de fondos protegidos, así como el pool que quieres utilizar. Al retirar ZEC de un exchange, comprueba si admite retiros protegidos o transparentes. Si solo admite retiros transparentes, traslada los fondos a una billetera compatible con fondos protegidos una vez que lleguen.

Usar transacciones protegidas para enviar y recibir fondos es la mejor manera de preservar la privacidad y reducir el riesgo de filtrar datos de pago.
## Transacciones transparentes

Las transacciones transparentes funcionan de forma similar a las transacciones de Bitcoin. Los detalles de las transacciones son visibles públicamente en la blockchain, incluidas las direcciones transparentes y los valores transparentes. Se deben evitar las transacciones transparentes cuando la privacidad es prioritaria.

Las direcciones transparentes siguen siendo útiles en algunas situaciones, especialmente cuando un exchange o servicio no admite direcciones protegidas. Si recibes ZEC en una dirección transparente, considera protegerlo antes de realizar pagos posteriores.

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

## Una forma sencilla de visualizarlo

Una transacción transparente es como una postal. El cartero la entrega, pero cualquiera que la manipule por el camino puede leer el mensaje, ver quién la envió y quién la recibe.

Una transacción protegida es como un sobre sellado. El servicio postal sigue confirmando que una carta real con franqueo real pasó por el sistema, y nadie puede falsificar una ni enviar la misma carta dos veces. El contenido del sobre queda entre el remitente y el destinatario.

Lo importante es que Zcash te permite decidir cuál enviar, pago por pago.

## Enviar un pago protegido

Las pantallas exactas varían según la cartera, pero los pasos son los mismos:

1. **Comprueba que tu cartera esté sincronizada** y actualizada.
2. **Pega o escanea la dirección del destinatario.** Una dirección unificada o protegida mantiene la privacidad del pago. Una dirección transparente hace que sea un pago de desprotección.
3. **Introduce el importe** y, si quieres, una nota cifrada.
4. **Revisa la comisión.** La cartera la calcula por ti.
5. **Envía** y luego observa el estado hasta que se confirme la transacción.

Para tu primer pago, envía un importe pequeño y confirma que llegó antes de enviar más.

## Zcash Comisiones

Deja que tu cartera calcule la comisión de red y revísala antes de enviar. Las comisiones se pagan en ZEC: **1 ZEC = 100,000,000 zatoshis**. La comisión en dólares estadounidenses también depende del tipo de cambio de ZEC.

### Por qué dos pagos pueden tener comisiones diferentes

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) calcula la comisión convencional a partir de las **acciones lógicas**, en lugar de aplicar un porcentaje al importe enviado:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Las acciones lógicas miden los componentes de la transacción. Por ejemplo, una transacción solo de Orchard utiliza su número de acciones de Orchard; una transacción solo de Sapling utiliza el mayor de sus recuentos de gastos y salidas. Se suman las contribuciones de distintos pools. Los componentes transparentes usan un cálculo basado en el tamaño. Consulta ZIP 317 para ver la fórmula completa, incluidos Ironwood y el Sprout heredado.

Por lo tanto, gastar muchas notas pequeñas recibidas o usar varios pools puede costar más que un pago más sencillo del mismo valor. El número de destinatarios por sí solo no permite calcular la comisión: también influyen el cambio y el relleno.

Estos ejemplos parten de un recuento de acciones lógicas ya calculado:

| Acciones lógicas | A 5,000 zatoshis por acción | A 1,000 zatoshis por acción |
| --- | --- | --- |
| 2 | 10,000 zatoshis / 0.0001 ZEC | 2,000 zatoshis / 0.00002 ZEC |
| 3 | 15,000 zatoshis / 0.00015 ZEC | 3,000 zatoshis / 0.00003 ZEC |
| 10 | 50,000 zatoshis / 0.0005 ZEC | 10,000 zatoshis / 0.0001 ZEC |

### Qué comisión marginal se aplica

**Verificado el 11 de noviembre de 2026:** ZIP 317 incluye la revisión 2 y [ZIP 2009](https://zips.z.cash/zip-2009) como propuestas. Antes de la revisión 2, la comisión marginal es de 5,000 zatoshis. La revisión 2 especifica 1,000, lo que establece un mínimo de 2,000 zatoshis en lugar de 10,000.

La propuesta especifica la altura **3,590,000** de Mainnet, prevista para alrededor del 19 de noviembre de 2026, y la altura **4,465,026** de Testnet. Una estimación basada en el calendario no es la condición de activación. Para las carteras, la altura relevante es la del bloque en el que se espera minar la transacción; los nodos usan la altura del siguiente bloque. Vuelve a consultar las especificaciones enlazadas y las indicaciones de lanzamiento de tu cartera a medida que avance el despliegue.

No fuerces manualmente la comisión más baja solo porque una propuesta o una versión de software la mencione. ZIP 2009 exige que los nodos distribuyan la nueva política de retransmisión antes de que las carteras adopten la comisión; los nodos que usen los parámetros antiguos pueden negarse a retransmitir la transacción con la comisión más baja. Testnet y Mainnet también tienen alturas de activación diferentes.

### Si la estimación parece incorrecta

Comprueba que tu cartera esté actualizada y sincronizada. Compara por separado su comisión de red con el cargo por retiro del servicio desde el que envías: el importe indicado por un servicio no es la fórmula de ZIP 317. Para un pago pendiente, usa [pasos de resolución de problemas a continuación](#troubleshooting-stuck-transactions) antes de volver a enviarlo.

ZIP 317 es una política para carteras y nodos, no una regla de consenso que exija esta comisión exacta. Pagar la comisión convencional mejora la compatibilidad de retransmisión; no garantiza un tiempo de confirmación.
## Solución de problemas con transacciones atascadas

Una transacción Zcash no es definitiva solo porque aparezca en tu cartera. Se vuelve definitiva para el uso habitual después de minarse en un bloque y recibir suficientes confirmaciones para tu situación. Los exchanges y servicios pueden requerir más confirmaciones de las que muestra una cartera de forma predeterminada.

El vencimiento es una **altura de bloque**, no una cuenta regresiva fija. Para un pago ordinario con una altura de vencimiento distinta de cero, esa altura es el último bloque en el que se puede minar. Por ejemplo, un pago que vence en la altura 3539 puede incluirse en el bloque 3539; el bloque 3540 es demasiado tarde. Una altura de vencimiento de 0 significa que un pago ordinario no vence. Consulta [ZIP 203](https://zips.z.cash/zip-0203).

Los valores predeterminados no son plazos universales. ZIP 203 especificó 40 bloques después de Blossom, aproximadamente 50 minutos con un intervalo objetivo de 75 segundos. Desde que NU7 se activó el 6 de noviembre de 2026 (bloque 3,543,405), el intervalo objetivo es de 25 segundos y ZIP 218 recomienda un valor predeterminado de 120 bloques, que sigue siendo aproximadamente 50 minutos ([ZIP 218](https://zips.z.cash/zip-0218)). La configuración y las implementaciones de las carteras pueden variar, y los intervalos reales entre bloques también. Comprueba la altura de vencimiento de la transacción concreta en vez de calcular cuándo reenviarla.

El vencimiento no revierte un pago que ya se haya minado ni crea una transacción de reembolso. Si la transacción original venció sin minarse, nunca se liquidó en la cadena. Es posible que tu cartera tenga que sincronizarse antes de volver a mostrar los fondos correspondientes como disponibles para gastar.

Sigue este árbol de decisiones antes de reenviar:

1. **¿Tu cartera muestra un ID de transacción?**
   - Si no, es posible que la cartera todavía no haya creado ni transmitido la transacción. Comprueba el estado de sincronización, la conexión a internet, la versión de la cartera y cualquier mensaje de error de la cartera.
   - Si sí, copia el ID de transacción y continúa.
2. **¿La transacción está confirmada en un bloque?**
   - Si sí, espera a que se alcance el número de confirmaciones requerido por tu cartera, exchange, comerciante o servicio.
   - Si no, continúa.
3. **¿La transacción no minada ya superó su altura de vencimiento distinta de cero?**
   - Si no, no reenvíes manualmente el mismo pago todavía. La transacción original aún podría confirmarse.
   - Si sí, deja que la cartera se sincronice y verifica que la transacción original no se haya minado en esa altura o antes. Luego, si es necesario, sigue las indicaciones de la cartera para crear una transacción de reemplazo.
4. **¿La transacción aparece en un servidor o explorador, pero no en otro?**
   - Considéralo un problema de visibilidad de la red, no una prueba de que la transacción haya fallado. Distintos nodos pueden tener vistas diferentes del mempool.
   - Espera, vuelve a sincronizar tu cartera o cambia a otro servidor de confianza si tu cartera lo permite.
5. **¿La transacción desapareció después de aparecer como confirmada?**
   - Una reorganización breve de la cadena puede quitar temporalmente una transacción de la cadena principal.
   - Espera a que se generen más bloques. Si la transacción vuelve a aparecer, sigue esperando las confirmaciones. Si no vuelve a aparecer y vence más adelante, crea una transacción nueva.
6. **¿La cartera te pide que reenvíes la transacción?**
   - Sigue las indicaciones actuales de la cartera solo después de comprobar que la transacción anterior venció, falló o ya no es válida.
   - Si no tienes certeza, consulta al equipo de soporte antes de volver a enviar.
## Pendiente, vencida, descartada y afectada por una reorganización

- **Pendiente** significa que la transacción se ha creado o difundido, pero aún no se ha minado en un bloque.
- **Vencida** significa que ha pasado la altura de vencimiento de la transacción. Según ZIP 203, una transacción con una altura de vencimiento no puede minarse después de esa altura.
- **Descartada** significa que uno o más nodos ya no mantienen la transacción en su mempool. Esto puede ocurrir por vencimiento, comisiones bajas, políticas de la mempool, el comportamiento al reiniciar o diferencias en la retransmisión.
- **Afectada por una reorganización** significa que un bloque que contenía anteriormente la transacción ya no forma parte de la mejor cadena. La transacción podría volver a minarse más adelante, o podría volver a estar pendiente si sigue siendo válida.

## Cuándo no volver a enviar

No vuelvas a enviar de inmediato solo porque una transacción esté pendiente, tarde mucho o no aparezca en un explorador. Volver a enviarla demasiado pronto puede causar confusión y, dependiendo de cómo la billetera genere el nuevo pago, podría existir el riesgo de pagar dos veces.

Espera o solicita ayuda primero cuando:

- La transacción tiene un ID de transacción y no ha vencido.
- Un servidor la muestra y otro no.
- Se minó hace poco, pero perdió confirmaciones después de una posible reorganización.
- El servicio receptor aún no ha terminado de contar las confirmaciones.
- Tu billetera todavía se está sincronizando.

Por lo general, es más seguro volver a enviar solo después de que la billetera marque claramente la transacción como vencida o fallida, o después de que el equipo de soporte confirme que la transacción original no puede confirmarse.

## Comprobaciones que protegen la privacidad

Puedes comprobar el estado básico de una transacción sin exponer más información de la necesaria:

- Comprueba si tu billetera está totalmente sincronizada.
- Comprueba si la aplicación de la billetera está actualizada.
- Comprueba si la transacción tiene un ID de transacción.
- Comprueba si la transacción está confirmada, pendiente, vencida o fallida.
- Comprueba la altura actual del bloque y compárala con la altura de vencimiento de la transacción, si tu billetera la muestra.
- En el caso de las transacciones transparentes, un explorador de bloques puede mostrar la transacción pública, las direcciones, los valores y las confirmaciones.
- En el caso de las transacciones protegidas, un explorador de bloques puede mostrar que existe una transacción, pero no puede mostrar los detalles protegidos del remitente, el destinatario, el importe o la nota.
## Qué no compartir públicamente

Nunca publiques lo siguiente en un chat público, redes sociales o un sistema de seguimiento de incidencias:

- Frase semilla o frase de recuperación
- Clave de gasto, clave privada o copia de seguridad de la cartera
- Full Viewing Key
- Capturas de pantalla que muestren saldos, direcciones completas, memos, códigos QR o datos de cuentas de exchanges
- Documentos de identidad personal o registros de recuperación de cuentas

El ID de una transacción es público en la cadena, pero aun así puede vincular tu consulta de soporte con tu identidad. Si la privacidad es importante, compártelo solo con un canal de soporte de confianza.

## Qué necesita el equipo de soporte

Cuando solicites ayuda al equipo de soporte de una cartera, un exchange o un servicio, comparte solo la información útil mínima:

- Nombre de la cartera o del servicio
- Versión de la aplicación y sistema operativo
- Si la transacción es blindada, transparente o entre direcciones blindadas y transparentes
- ID de la transacción, si te sientes cómodo compartiéndolo
- Hora aproximada del envío
- Si la cartera está completamente sincronizada
- Estado actual que muestra la cartera
- Mensaje de error exacto, sin los datos privados
- Captura de pantalla con los saldos, las direcciones, los memos y los datos de la cuenta ocultos

Los equipos de soporte no necesitan tu frase semilla, clave de gasto, clave privada ni clave de visualización completa.

## Errores comunes

- **Suponer que cualquier cartera que incluya ZEC puede enviarlo de forma privada.** Algunas carteras multicoin solo admiten el lado transparente de Zcash. Comprueba los pools admitidos por la cartera antes de confiar en ella para proteger tu privacidad. La página [Carteras](https://zechub.wiki/using-zcash/wallets) lo indica para cada opción.
- **Retirar fondos a una dirección transparente y dejarlos allí.** El retiro en sí es público, y todos los movimientos posteriores desde esa dirección también permanecen públicos. Protege los fondos una vez que lleguen.
- **Tratar la privacidad como algo que se activa una sola vez.** Cada transacción es una decisión independiente. Enviar fondos mediante una transacción blindada hoy no deshace un pago transparente que hiciste la semana pasada.
- **Reutilizar una dirección transparente para todo.** Como la actividad transparente es visible de forma permanente, una sola dirección reutilizada acaba vinculando pagos que no tenían ningún motivo para estar relacionados.
- **Enviar con una comisión predeterminada desactualizada.** Las carteras que no han adoptado ZIP 317 pueden seguir enviando la antigua comisión fija, lo que puede dejar una transacción sin confirmar.
- **Volver a enviar antes del vencimiento.** Una transacción pendiente aún puede confirmarse hasta que venza. Comprueba el estado de vencimiento antes de crear otro pago.
## Nota

Ten en cuenta que la forma más segura de usar ZEC es utilizar transacciones protegidas siempre que el remitente, el destinatario, la cartera y el servicio las admitan. Algunas carteras y plataformas de intercambio admiten [direcciones unificadas](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), que pueden combinar varios tipos de receptores Zcash en una sola dirección.

## Recursos

- [ZIP 203: Expiración de transacciones](https://zips.z.cash/zip-0203)
- [ZIP 317: Mecanismo de comisión de transferencia proporcional](https://zips.z.cash/zip-0317)
- [ZIPs de Zcash](https://zips.z.cash/)

## Páginas relacionadas

- [Carteras](/using-zcash/wallets) - qué carteras admiten los envíos protegidos y cuáles solo admiten los transparentes
- [Divulgaciones de pagos](/zcash-tech/payment-disclosures) - cómo puede un remitente demostrar detalles seleccionados de un pago protegido
- [Pools blindados](/using-zcash/shielded-pools) - Sapling y Orchard, los pools donde se encuentran tus fondos protegidos
- [Notas](/using-zcash/memos) - mensajes cifrados que pueden acompañar una transacción protegida
- [Direcciones transparentes de exchanges](/using-zcash/transparent-exchange-addresses) - direcciones TEX y por qué las plataformas de intercambio las usan
- [Casas de cambio custodiales](/using-zcash/custodial-exchanges) - qué plataformas de intercambio admiten retiros protegidos

## Convertidor de ZEC a ZAT