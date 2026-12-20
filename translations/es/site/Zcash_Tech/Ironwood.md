<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Ironwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ironwood

Ironwood se activó en la red principal de Zcash en el bloque 3,428,143 el 28 de julio de 2026 UTC, y está activo desde entonces.

> **Actualización actual.** Las herramientas de migración de billeteras siguen cambiando, así que sigue las indicaciones de tu propia billetera.

Ironwood es una Zcash [actualización de la red](../start-here/network-upgrades), denominada formalmente NU6.3, que introduce un nuevo pool protegido del mismo nombre. Un [pool blindado](../using-zcash/shielded-pools) es el conjunto de fondos cuyos importes y propietarios permanecen ocultos mediante [criptografía de conocimiento cero](../zcash-tech/zk-snarks). Ironwood existe para contener y auditar un fallo de solidez detectado en el pool protegido Orchard existente, y para ofrecer a la comunidad una forma más sólida de comprobar que la oferta total de ZEC es legítima. Sus reglas de consenso se especifican en [ZIP 258](https://zips.z.cash/zip-0258).

## En resumen

| | |
|---|---|
| **Activación** | Bloque 3,428,143 de la red principal, 28 de julio de 2026 (UTC) |
| **Nombre formal** | NU6.3, especificado en [ZIP 258](https://zips.z.cash/zip-0258) |
| **Nuevo pool** | Ironwood, con la misma estructura de receptores que Orchard, para que las direcciones existentes puedan dirigir fondos a él |
| **Orchard** | Solo para gastar: el valor puede salir de él, pero no puede entrar valor nuevo |
| **Notas** | Las notas de Ironwood usan un formato recuperable ante la computación cuántica ([ZIP 2005](https://zips.z.cash/zip-2005)) |
| **Motivo** | Un fallo de solidez en el circuito de Orchard, detectado a finales de mayo de 2026 (CVE-2026-54496) y corregido en NU6.2 |
| **Explotación** | No hay pruebas de que se haya explotado alguna vez, ni de que haya cambiado la oferta total |
| **Movimiento de valor** | Gradual. El importe que pasa de Orchard a Ironwood es público |

## Por qué importa

Con dinero transparente como Bitcoin, cualquiera puede comprobar que no se hayan falsificado monedas leyendo el libro contable público. El dinero protegido oculta los importes, así que no basta con mirar. En su lugar, la propia criptografía debe garantizar que nadie pueda crear dinero en secreto. Ironwood importa porque se detectó un fallo en esa garantía para el pool Orchard. La actualización cierra la brecha y permite que cualquiera confirme que la oferta total de ZEC sigue siendo legítima.

¿Acabas de conocer Zcash? Empieza con [¿Qué son ZEC y Zcash?](../start-here/what-is-zec-and-zcash) y [Pools protegidos](../using-zcash/shielded-pools), y luego vuelve aquí.

![Flujo de migración de valor de Ironwood: el valor sale del pool Orchard, pasa por el punto de control del torniquete y entra en el nuevo pool Ironwood](/content-images/ironwood-flow-8af7a58b99.webp)

## Por qué se necesitaba Ironwood

A finales de mayo de 2026, el investigador de seguridad independiente Taylor Hornby reveló de forma responsable un fallo de solidez en el pool protegido Orchard, durante una auditoría del protocolo para [Shielded Labs](../zcash-organizations/shielded-labs). En ese momento, Orchard era el pool protegido más reciente de Zcash, y el fallo estaba en una parte de curva elíptica de su circuito de conocimiento cero, que usa el sistema de pruebas [Halo](../zcash-tech/halo) 2.

1. Un fallo de solidez significa que las matemáticas que prueban que una transacción es válida no la garantizan por completo.
2. En teoría, un atacante podría haber usado el fallo para falsificar valor no válido dentro del pool Orchard y gastar fondos que en realidad no eran suyos, sin dejar rastro que un nodo normal pudiera detectar.
3. El torniquete de Zcash seguía limitando cuánto valor podía salir de Orchard, así que la oferta total no podía inflarse; sin embargo, la propia criptografía del pool ya no garantizaba que todas las monedas ocultas dentro de él fueran reales.

![El error explicado: una transacción introduce 5 ZEC, pero la prueba defectuosa sigue pasando cuando salen 7 ZEC, creando 2 ZEC de la nada](/content-images/ironwood-bug-8f689d6f61.webp)

Las cifras anteriores son una representación simplificada. El fallo real estaba en una parte concreta de las matemáticas del circuito, no en un recuento literal de monedas que entran y salen. Lo importante es que un fallo de solidez puede permitir que se cree valor dentro del pool sin que se detecte.

Es importante señalar que no hay pruebas de que el fallo se haya explotado alguna vez, de que haya afectado a los fondos de los usuarios ni de que haya cambiado la oferta total de ZEC. Se detectó mediante investigación de seguridad y se corrigió antes de que se produjera algún daño conocido.
## La respuesta

La comunidad de Zcash desplegó las correcciones por etapas, en lugar de todas a la vez.

![Cronología de la respuesta a Ironwood: el error de Orchard se descubre en mayo de 2026, el pool se pausa en junio de 2026, el circuito se corrige en NU6.2 e Ironwood se activa en el bloque 3,428,143 el 28 de julio de 2026](/content-images/ironwood-timeline-36243f0cd7.webp)

1. El 2 de junio de 2026, una bifurcación suave de emergencia deshabilitó temporalmente las transacciones de Orchard mientras se preparaba una solución completa.
2. El 3 de junio, la bifurcación dura NU6.2 corrigió el circuito de Orchard en sí, cerrando la vulnerabilidad de solidez subyacente.
3. La actualización NU6.3, Ironwood, introduce un nuevo pool blindado y un punto de control público para que el valor pueda salir del antiguo pool Orchard con una auditoría completa.

![La corrección en NU6.2: la prueba corregida exige que las entradas sean iguales a las salidas, por lo que se acepta una salida válida de 5 ZEC, mientras que se rechaza un intento de generar una salida de 7 ZEC.](/content-images/ironwood-fix-bb4f70ddc9.webp)

## Qué hace el pool de Ironwood

NU6.2 protegió el circuito de Orchard para todas las transacciones nuevas, pero el valor creado según las reglas antiguas sigue en el pool Orchard. Ironwood ofrece a ese valor un destino limpio y una forma de auditarlo mientras se mueve.

El pool Ironwood es el pool de valor blindado creado por NU6.3 en el bloque 3,428,143. Está construido sobre el circuito corregido y utiliza un formato de nota recuperable cuánticamente (una medida de compatibilidad futura: si [computadoras cuánticas](../zcash-tech/post-quantum-security) alguna vez quebrara la criptografía de curva elíptica actual, permitiría a la red comprobar que una nota recuperada coincide con una nota real y no con una falsificada. No hace que el gasto sea seguro frente a la computación cuántica, y el proceso de recuperación en sí aún no está definido), definido en [ZIP 2005](https://zips.z.cash/zip-2005).

1. Después de la activación, el antiguo pool Orchard pasa a ser solo para gastar, por lo que no puede entrar en él ningún valor nuevo.
2. En su lugar, el valor recién blindado fluye hacia Ironwood.
3. Dentro de Ironwood, el ZEC blindado conserva la privacidad que oculta al emisor, al receptor y el importe. Mover ZEC de Orchard a Ironwood revela el importe transferido.

## El torniquete

La idea clave de Ironwood es el torniquete, un punto de control contable por el que debe pasar cada moneda al moverse del antiguo pool Orchard a Ironwood.

> Un torniquete hace con el dinero oculto lo mismo que una puerta de cristal con la cámara acorazada de un banco. Sigues sin poder ver el interior, pero puedes contar exactamente lo que entra y lo que sale.

1. Los fondos que salen de Orchard se cuentan en un punto de verificación público antes de entrar en Ironwood.
2. Esto permite que cualquiera audite cuánto ZEC migra, lo que refuerza la confianza en el suministro real en circulación.
3. Si se hubiera creado algún ZEC falsificado mediante el error anterior, aparecería en esta contabilidad de la migración.

Los torniquetes no son nuevos para Zcash. La red ya los ha utilizado antes, en los límites entre los pools Sprout, Sapling y Orchard, para que el valor que se mueve entre pools siga siendo auditable y ningún pool pueda liberar más valor del que haya entrado legítimamente.

Las reglas de consenso también exigen que el saldo de valor de Orchard nunca pueda ser negativo, lo que impide que entre valor nuevo en él.
## Qué deben hacer los usuarios

Las billeteras y el software de nodo gestionan la mayor parte de esto automáticamente, pero el cambio práctico es sencillo: con el tiempo, traslade los fondos blindados del antiguo pool Orchard, a través del torniquete, al pool Ironwood. Cada traslado muestra su importe en la cadena de bloques. Algunas billeteras, como Cake Wallet, dividen el saldo en cantidades redondas y distribuyen los traslados a lo largo del tiempo para que sean más difíciles de vincular. Siga las indicaciones del proveedor de su billetera y mantenga su software en una versión compatible.

## Glosario

| Término | Significado en lenguaje sencillo |
|---|---|
| Pool blindado | El conjunto de fondos cuyos importes y propietarios están ocultos mediante criptografía de conocimiento cero |
| Error de solidez | Un fallo que permite que una transacción no válida supere la verificación de la prueba como si fuera válida |
| Torniquete | Un punto de control público que contabiliza el valor que se mueve entre pools para que el suministro siga siendo auditable |
| Solo para gastar | Un pool del que se puede gastar, pero al que no se puede añadir valor nuevo |
| Actualización de la red (NU) | Un cambio coordinado en las reglas de consenso de Zcash, activado a una altura de bloque determinada |
| Nota recuperable cuánticamente | Un formato de nota que permite que la red compruebe más adelante las notas recuperadas frente a las reales si las computadoras cuánticas quebrantan la criptografía actual. El proceso de recuperación aún no está definido |

## Preguntas frecuentes

<FaqItem q="Was my ZEC affected?">

No. No hay indicios de que el error se haya explotado alguna vez, no hubo impacto en los fondos de los usuarios y no hubo cambios en el suministro total.

</FaqItem>

<FaqItem q="Do I need to do anything?">

Mantenga la billetera y el software de nodo en una versión compatible. Gastar fondos de Orchard los traslada a Ironwood, y el importe que se traslada es público. Algunas billeteras ofrecen una migración que envía cantidades estándar a lo largo del tiempo, para que sea más difícil vincular su saldo. Siga las indicaciones del proveedor de su billetera.

</FaqItem>

<FaqItem q="Can I leave my ZEC in Orchard?">

Los fondos de Orchard siguen siendo suyos y pueden salir de ese pool mediante un gasto, pero no puede entrar en él ningún valor nuevo. Las fuentes consultadas para esta página no indican una fecha límite para la migración, así que consulte las indicaciones de su billetera.

</FaqItem>

<FaqItem q="Is Zcash still private?">

Sí. Los pagos dentro de Ironwood ocultan al remitente, al destinatario y el importe, igual que los pagos de Orchard. El importe que se mueve entre pools, por ejemplo de Orchard a Ironwood, es público. Esta actualización tiene que ver con la integridad del suministro.

</FaqItem>

<FaqItem q="Was the bug ever exploited?">

No hay indicios de que así fuera. Se descubrió mediante investigaciones de seguridad, se divulgó de forma responsable y se corrigió antes de que se produjeran daños conocidos.

</FaqItem>

<FaqItem q="What happens to the old Orchard pool?">

Pasa a ser un pool solo para gastar. No puede entrar en él ningún valor nuevo, y el valor existente se traslada a Ironwood a través del torniquete, donde la migración queda auditada públicamente.

</FaqItem>
## Comprueba tu comprensión

**Si los ZEC dentro de los pools blindados están ocultos, ¿cómo puede alguien confirmar que el error Orchard no infló secretamente la oferta total?**

A través del torniquete. Cada moneda que sale del antiguo pool Orchard se cuenta en un punto de control público cuando entra en Ironwood. Si intentara salir más valor del que entró legítimamente, las cuentas no cuadrarían, así que cualquier moneda falsificada que el error pudiera haber creado saldría a la luz en ese punto de control.

## Recursos

- [ZIP 258: Despliegue de la actualización de la red NU6.3](https://zips.z.cash/zip-0258)
- [ZIP 257: Despliegue de la mitigación temporal de vulnerabilidades de Orchard y de la actualización de la red NU6.2](https://zips.z.cash/zip-0257)
- [ZIP 2005: Recuperabilidad cuántica de Ironwood](https://zips.z.cash/zip-2005)
- [Documentación de Ironwood](https://zcash.github.io/ironwood/)
- [ZIP 229: Formato de transacción de la versión 6](https://zips.z.cash/zip-0229)
- [Ironwood: un nuevo pool blindado para Zcash](https://zodl.com/ironwood-a-new-shielded-pool-for-zcash/)

## Véase también

- [Actualizaciones de la red Zcash](../start-here/network-upgrades)
- [Pools blindados](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Seguridad poscuántica](../zcash-tech/post-quantum-security)
- [Shielded Labs](../zcash-organizations/shielded-labs)
- [Qué son ZEC y Zcash](../start-here/what-is-zec-and-zcash)

---

Serie: [Índice de actualizaciones de la red](../start-here/network-upgrades) · Anterior: [NU6.2](../zcash-tech/nu6-2) · Siguiente: [NU7](../zcash-tech/nu7)