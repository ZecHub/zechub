<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Shielded_Zcash_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash blindado, explicado de forma sencilla

## En resumen

- En una blockchain transparente, cualquiera puede buscar una dirección, ver su saldo y seguir el rastro de sus fondos. Zcash blindado oculta el **remitente, el destinatario y el monto**, y la red puede comprobar que cada pago sea válido.
- Tu dirección indica de qué lado estás: `t` es pública; `u1` y `zs` están blindadas.
- Los fondos blindados de ZEC se guardan en **pools**. Actualmente, el principal es **Ironwood**. Orchard solo permite gastar fondos, que se están trasladando a Ironwood.
- No tienes que elegir un pool. Comparte una dirección unificada (`u1...`) y tu billetera se encarga del resto.
- Los ZEC retirados de un exchange suelen llegar de forma transparente. **Protégelos antes de gastarlos.**
- Las comisiones son bajas, se establecen por acción y son visibles para todos, incluso en un pago totalmente blindado.

---

## Para quién es esta página

- Titulares nuevos de ZEC que quieren saber si sus fondos son privados
- Cualquiera que haya retirado ZEC de un exchange y no esté seguro de qué ocurrió con su privacidad
- Redactores y moderadores que necesitan una página para compartir antes de dirigir a la gente a páginas más detalladas

<br/>

## Qué significa «blindado»

Cada transacción en una blockchain transparente deja un registro público. Cualquiera puede buscar una dirección, ver cuánto contiene y rastrear de dónde vienen sus fondos y adónde van después. Ese registro sigue siendo público mucho después de que se complete el pago.

Zcash te ofrece una opción. ZEC transparente funciona como Bitcoin, y cualquiera con un explorador de bloques puede seguir el rastro. ZEC blindado oculta el remitente, el destinatario y el monto de la vista pública.

La red necesita saber dos cosas: que el remitente realmente tiene los fondos y que esos fondos no se estén gastando dos veces. Zcash lo comprueba con pruebas [zero-knowledge proofs](/zcash-tech/zk-snarks). Cada pago blindado incluye una prueba de que cumple las reglas, y la red la verifica sin ver el contenido del pago. Esta privacidad no depende de un mezclador ni de un servicio de terceros. Está integrada en el protocolo.

<br/>

## Tu dirección indica de qué lado estás

| La dirección empieza con | Qué es | ¿Es privada? |
|---|---|---|
| `u1` | Dirección unificada. Una dirección que puede incluir varios receptores, incluso blindados | Sí, si se paga desde un saldo blindado |
| `zs` | Dirección blindada de Sapling | Sí |
| `t` | Dirección transparente | No. Funciona como Bitcoin |
| `tex1` | Dirección transparente de exchange (TEX), que algunos exchanges usan para recibir depósitos | No. Los pagos que recibe son públicos |

Siempre que puedas, comparte tu dirección unificada. La billetera que pague a esa dirección elegirá el mejor receptor que admita, así que nunca tendrás que pensar en pools.

Para obtener más información, consulta [Direcciones unificadas](/using-zcash/unified-addresses), [direcciones TEX](/using-zcash/transparent-exchange-addresses) y [¿Quién puede ver tu Zcash payment?](/start-here/who-can-see-your-zcash-payment).

<br/>

## Dónde se guardan los fondos blindados de ZEC: los pools

Zcash guarda los fondos en **pools de valor** separados. Cada pool tiene su propia criptografía, y la red lleva la cuenta del valor que contiene cada uno.

| Pool | Estado | Qué significa para ti |
|---|---|---|
| **Ironwood** | Pool blindado principal actual, activo desde el 28 de julio de 2026 (NU6.3) | Aquí van los nuevos fondos blindados de ZEC. Las billeteras actuales lo usan automáticamente |
| **Orchard** | Solo permite gastar fondos desde Ironwood | Los fondos pueden salir, pero no pueden entrar nuevos. Trasládalos a Ironwood con la función de migración de tu billetera |
| **Sapling** | Sigue activo | Las direcciones de `zs` todavía funcionan y muchas billeteras aún las admiten |
| **Sprout** | Retirado | El pool original de 2016. Desde NU7, ya no se pueden mover los fondos de Sprout en Mainnet |
| **Transparente** | Activo | Público, como Bitcoin |

¿Por qué crear un pool nuevo? En mayo de 2026, un investigador encontró un fallo en el sistema de pruebas de Orchard. No hay pruebas de que se haya aprovechado, pero aun así la red creó Ironwood con un circuito corregido. Cada moneda que pasa a Ironwood atraviesa un punto de control público llamado turnstile, así que cualquiera puede confirmar que no se haya falsificado ninguna ZEC.

Para ver el panorama completo, consulta [Zcash pools de valor](/using-zcash/shielded-pools) y [Ironwood](/zcash-tech/ironwood).

<br/>

## Cómo proteger tus ZEC

**Si tu exchange permite retirar fondos de forma blindada:** retíralos directamente a la dirección `u1` de tu billetera. Tus ZEC llegarán blindados.

**Si tu exchange solo envía a direcciones transparentes:** retira los fondos a la dirección transparente de tu billetera y luego protégelos. Billeteras como [ZODL](https://zodl.com) y [Zingo!](https://www.zingolabs.org/) pueden proteger los fondos transparentes recibidos; algunas lo hacen automáticamente. Hazlo antes de gastar nada.

**Si todavía tienes fondos en Orchard:** usa la función de migración integrada de tu billetera para trasladarlos a Ironwood.

Para comprobar qué exchanges admiten cada tipo de dirección, consulta [Exchanges custodios](/using-zcash/custodial-exchanges). Para ver videos con instrucciones paso a paso, consulta [Usar ZEC de forma privada](/guides/using-zec-privately). Si estás restaurando una billetera antigua, consulta [Recuperar fondos](/using-zcash/recovering-funds).

<br/>

## Comisiones, en pocas palabras

Las comisiones de Zcash no dependen de cuánto envíes. Dependen de cuántas partes, llamadas **acciones lógicas**, tenga una transacción. La regla proviene de [ZIP 317](https://zips.z.cash/zip-0317).

Desde el bloque 3.590.000 (19 de noviembre de 2026), la comisión es de **1.000 zatoshis por acción** según [ZIP 2009](https://zips.z.cash/zip-2009). Un pago sencillo cuesta 2.000 zatoshis, o 0,00002 ZEC. Una transacción con más partes cuesta más. Por ejemplo, una billetera que combina muchos pagos pequeños recibidos paga por cada uno.

Deja que tu billetera establezca la comisión y mantenla actualizada. Una comisión que establezcas manualmente puede dar pistas sobre qué software de billetera usas. Para conocer los detalles, consulta [Zcash comisiones](/using-zcash/transactions#zcash-fees).

<br/>

## Errores comunes que reducen la privacidad

- **Gastar directamente desde un saldo transparente.** Los fondos retirados de un exchange suelen llegar a una dirección `t`. Todo lo que gastes desde ahí será público. Protégelos primero.
- **Suponer que todos los pagos a tu dirección unificada son privados.** Si el remitente solo puede enviar ZEC transparentes, los fondos llegarán a tu receptor transparente y el pago será público. Protégelos después.
- **Proteger y luego desproteger el mismo monto.** Cuando ZEC entra o sale de un pool blindado, el monto queda visible. Si entran 3,17 ZEC y una hora después salen 3,17 ZEC, un observador puede vincular ambos movimientos.
- **Trasladar los fondos de Orchard en un único movimiento evidente.** Cada salida de Orchard muestra el monto. Deja que tu billetera divida y distribuya la migración en el tiempo.
- **Dar la misma dirección a todo el mundo.** Dos personas que te hayan pagado pueden comparar notas. Dale a cada remitente una nueva dirección unificada de tu billetera.
- **Compartir una clave de visualización a la ligera.** No se puede revocar una clave de visualización. Cualquiera que la tenga puede leer esa dirección mientras exista.
- **Publicar capturas de pantalla.** Los saldos, las direcciones completas, los memos y los códigos QR de una captura anulan la protección que ofrece el blindado.
- **Olvidar que lo público es permanente.** No puedes hacer privado un pago después de enviarlo.

<br/>

## Llévalo a la práctica

1. Elige una billetera de la [lista de billeteras](/using-zcash/wallets) que admita Ironwood y proteja tus fondos de forma predeterminada.
2. Recibe ZEC en una dirección unificada (`u1`).
3. Si ZEC llega a una dirección transparente, protégelo antes de gastarlo.
4. Siempre que sea posible, paga a otras personas en sus direcciones blindadas o unificadas.
5. Traslada cualquier saldo de Orchard a Ironwood con la función de migración de tu billetera.

<br/>

## Páginas relacionadas

- [¿Quién puede ver tu Zcash payment?](/start-here/who-can-see-your-zcash-payment)
- [Zcash pools de valor](/using-zcash/shielded-pools)
- [Ironwood](/zcash-tech/ironwood)
- [Direcciones unificadas](/using-zcash/unified-addresses)
- [Transacciones y comisiones](/using-zcash/transactions)
- [Usar ZEC de forma privada](/guides/using-zec-privately)
- [Fungibilidad, explicada de forma sencilla](/start-here/fungibility-explained-simply)
- [Billeteras](/using-zcash/wallets)
