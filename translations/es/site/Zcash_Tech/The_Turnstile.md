# El torniquete

## En resumen

- El torniquete es una regla de contabilidad pública que registra cuánto valor entra y sale de cada pool blindado
- Permite que cualquiera verifique que un pool nunca paga más valor del que recibió, aunque las transacciones dentro del pool sean privadas
- Esto protege la oferta de ZEC de un error oculto, porque las monedas falsificadas no pueden salir de un pool sin alterar el recuento
- Los pagos dentro de un pool siguen siendo privados. Una transacción que mueve ZEC entre pools muestra la cantidad que mueve
- La migración de Orchard a Ironwood cruza el torniquete, por lo que los saldos públicos de los pools muestran cuánto valor se ha movido

## El desafío

Los Zcash blindados ocultan las cantidades, los remitentes y los destinatarios. Ese es precisamente el propósito de la privacidad. Pero esto plantea una pregunta difícil: si nadie puede ver el interior del pool blindado, ¿cómo sabe alguien si la cantidad total de ZEC es correcta? ¿Cómo se audita dinero que no se puede ver?

Si alguna vez un error permitiera a alguien falsificar monedas dentro de un pool blindado, la falsificación quedaría oculta por la misma privacidad que protege a los usuarios honestos. Sin una salvaguarda, esa incertidumbre socavaría la confianza en toda la oferta. El torniquete es la salvaguarda que resuelve este problema.

## Qué es el torniquete

Imagina cada pool blindado como una habitación con una única puerta donde se lleva la cuenta. Cada vez que entra valor al pool desde el exterior, o sale de él para ir a otro lugar, pasa por la puerta y se contabiliza públicamente. Las transacciones dentro de la habitación siguen siendo privadas, pero el total acumulado en la puerta es visible para todos.

La regla es simple: un pool nunca puede dejar salir más valor del que ha recibido. Los nodos rechazan cualquier bloque que haga que el saldo de un pool sea inferior a cero. La cantidad que se considera que hay dentro de un pool se conoce en todo momento, porque no es más que el total que entró menos el total que salió. Este recuento público es el torniquete.

## Cómo funciona

Zcash ha tenido varios pools blindados a lo largo de su historia, como Sprout, Sapling y Orchard. El valor se mueve entre la cadena transparente y estos pools, y a veces entre los propios pools. El torniquete vigila esos movimientos:

1. Cuando ZEC entra en un pool blindado, la cantidad se suma al saldo público de ese pool
2. Cuando ZEC sale de un pool, la cantidad se resta
3. La red rechaza cualquier bloque que haga que el saldo de un pool sea negativo, lo que significa que ha salido más de lo que nunca entró
4. Cada transacción muestra solo su flujo neto de entrada o salida de un pool, es decir, su balance de valor. En el caso de un pago dentro de un mismo pool, ese balance es solo la comisión

La red lleva así un saldo para cada pool de valor, incluidos Sprout, Sapling, Orchard, el nuevo pool Ironwood, y los saldos transparentes y de la caja de seguridad. Gracias a esto, aunque se oculte el contenido exacto de un pool, la cantidad máxima que puede salir está limitada por lo que entró. Ninguna inflación oculta puede escapar a la circulación.
## Cómo se comprueba el balance de valor

El recuento en la puerta solo es fiable porque se obliga a cada transacción a demostrar que movió una cantidad correcta, aunque la cantidad en sí permanezca oculta. Cada transacción protegida publica un número veraz: el valor neto que mueve hacia dentro o hacia fuera del pool, denominado balance de valor. Un balance de valor positivo significa que los fondos salieron del pool hacia el lado transparente; uno negativo significa que los fondos entraron. Los detalles privados permanecen sellados, pero esta única cifra neta es pública y es lo que suma el torniquete.

La parte ingeniosa es cómo una transacción demuestra que esa cifra pública es veraz sin revelar las cantidades privadas que la sustentan. El mecanismo varía según el pool, y esta es la verdadera maquinaria del torniquete.

En el pool original Sprout, cada transacción usa un JoinSplit. Un JoinSplit gasta dos notas ocultas y crea dos nuevas, y lleva dos campos públicos: vpub_old, el valor que entra al pool protegido desde el lado transparente, y vpub_new, el valor que sale del pool de vuelta al lado transparente. Cada JoinSplit debe estar equilibrado por sí solo, y su prueba de conocimiento cero garantiza que las entradas y salidas ocultas sumen correctamente. El balance del pool de Sprout es simplemente el total acumulado de todos los vpub_old menos todos los vpub_new a lo largo de la cadena. Por eso Sprout es un ejemplo útil más adelante: como vpub_old es la única forma en que el valor puede entrar al pool, una sola regla que lo desactive puede sellar el pool para siempre.

En Sapling, Orchard y Ironwood, el balance se demuestra de una forma más inteligente, mediante una firma vinculante. En vez de que cada transferencia se equilibre por sí sola, la transacción completa compromete cada cantidad oculta mediante un compromiso de valor. Un compromiso de valor es un sobre sellado para un número, construido con un compromiso homomórfico Pedersen, que tiene una propiedad especial: los sobres se pueden sumar y restar sin abrirlos. La red suma todos los compromisos de entrada, resta todos los compromisos de salida y compara el resultado con la única cifra neta declarada por la transacción, su campo valueBalance. Solo una transacción cuyos importes ocultos coincidan realmente con ese valueBalance público puede producir una firma vinculante válida sobre los compromisos combinados. Si alguien intentara mover más valor del que declaró, los compromisos no cuadrarían, la firma vinculante no se verificaría y la transacción sería rechazada. Ironwood usa el mismo protocolo Orchard, así que funciona de la misma manera.

Esto también es lo que hace que una transferencia entre pools sea segura de comprobar. Cuando los fondos pasan de un pool protegido a otro, por ejemplo, de Orchard a Ironwood, la transacción no puede ocultar las cantidades al sistema contable. Cada pool tiene su propio balance de valor, que debe satisfacerse con sus propias pruebas: el lado de Orchard debe mostrar una salida correspondiente mediante su firma vinculante, y el lado de Ironwood debe mostrar la entrada correspondiente mediante la suya. El valor que sale de un pool y el que entra al otro se demuestran de forma independiente, así que un movimiento entre pools es, en realidad, dos cruces del torniquete que ocurren en una sola transacción: uno de salida y otro de entrada, y ambos se contabilizan públicamente aunque las cantidades subyacentes permanezcan privadas.

Así que el torniquete no se basa en la confianza. Cada transacción demuestra matemáticamente su propio efecto neto, la red suma esos efectos netos demostrados por pool, y una regla de consenso (ZIP 209) rechaza cualquier bloque que hiciera que el balance de un pool fuera negativo. Proueba a nivel de transacción, aplicación a nivel de cadena.
## Por qué importa

El torniquete le da a Zcash tres cosas a la vez.

Primero, compartimenta el riesgo. Un error criptográfico en un pool queda contenido en ese pool, porque el torniquete impide que el valor falsificado pase al suministro general.

Segundo, permite a la comunidad verificar el suministro de forma retrospectiva. Si más adelante se descubre un error, el registro del torniquete muestra si alguna vez salió de un pool más valor del que entró. Un registro limpio es una prueba sólida de que no se explotó ninguna falsificación.

Tercero, mantiene privados los pagos dentro de un pool mientras hace todo esto. Cada transacción publica solo su flujo neto de entrada o salida de un pool, que en el caso de un pago dentro de un mismo pool es solo la comisión. Una transferencia entre pools, como de Orchard a Ironwood, muestra el monto que cruza. La auditabilidad y la privacidad coexisten, algo inusual y una de las fortalezas discretas de Zcash.

## El torniquete en acción

El torniquete no es nuevo y se ha utilizado en momentos clave de la historia de Zcash.

Cuando Zcash pasó del pool original Sprout al pool más nuevo Sapling, el torniquete protegió la transición. Más adelante se restringió el pool Sprout para que no pudiera recibir nuevas entradas, lo que animó a los usuarios a migrar mientras el torniquete mantenía la contabilidad honesta. NU7, que se activó el 6 de noviembre de 2026, fue más allá: ya no se pueden gastar los ZEC que sigan en Sprout. Véase [Brote](/zcash-tech/sprout).

El mismo diseño protege ahora la transición de Orchard a Ironwood. En 2026 se encontró y corrigió un error de solidez en el sistema de pruebas de Orchard. No hay pruebas de que se haya explotado alguna vez, pero, como la actividad blindada es privada, no era posible tener certeza. La respuesta es cerrar el antiguo pool Orchard a nuevos depósitos y permitir que todos transfieran sus fondos a través del torniquete a Ironwood, un pool nuevo que usa el protocolo corregido. Los fondos que permanezcan en Orchard aún se pueden gastar y no hay una fecha límite para transferirlos. Todo lo que cruza el torniquete se contabiliza, por lo que cualquier moneda falsificada hipotética que quede atrás no puede seguir el movimiento sin alterar la cuenta.

## Deprecación unidireccional de pools

El torniquete permite retirar de forma segura un pool antiguo, en una sola dirección, sin romper nunca la garantía del suministro. El truco consiste en cerrar la entrada y dejar abierta la salida.

Sprout es el ejemplo más claro. Para depreciarlo, ZIP 211 añadió una única regla de consenso: a partir de su altura de activación, el campo vpub_old de cada JoinSplit debe ser cero. Como vpub_old es la única forma de que el valor entre en Sprout, obligarlo a ser cero significa que ya no puede entrar ningún valor nuevo, mientras que el valor aún puede salir hacia el lado transparente o continuar hacia Sapling. El pool se volvió unidireccional. Solo puede vaciarse, nunca llenarse. El torniquete sigue contabilizando todo el tiempo, así que el saldo puede disminuir a medida que salen fondos, pero nunca puede aumentar ni volverse negativo.

La migración de Orchard a Ironwood usa la misma idea. En la actualización NU6.3 (bloque 3,428,143, 28 de julio de 2026), se cerró el pool Orchard a nuevas entradas, y las billeteras pueden enviar fondos Orchard a través del torniquete al nuevo pool Ironwood. Orchard se convierte en un pool unidireccional que solo puede vaciarse. Como cada salida es un cruce del torniquete que debe demostrarse, cualquier valor falsificado hipotético que quede en Orchard no puede seguir silenciosamente a los fondos legítimos cuando salgan. Queda atrapado en un pool que solo se vacía y cuya entrada está vigilada. Con el tiempo, esto hace que el pool antiguo tienda a vaciarse y permite que cualquiera confirme que el valor que salió nunca superó el valor que entró legítimamente.

Esta es la razón más profunda por la que importa el torniquete, más allá de la simple contabilidad. Es el mecanismo que permite a Zcash depreciar un pool blindado, ya sea para reducir la complejidad, como en el caso de Sprout, o para recuperarse de un error descubierto, como en el caso de Orchard, manteniendo una garantía continua, pública y demostrable sobre el suministro.
## Ideas erróneas comunes

- El torniquete no revela quién envió qué a quién. Sí muestra el importe de cualquier transacción que mueva ZEC entre pools
- No identifica por nombre a quien falsifica monedas. Limita cuánto puede salir de un pool, lo que protege la oferta
- No es una invención nueva para Ironwood. Ya protegía el cierre gradual de Sprout antes de Ironwood
- Un total público del pool no debilita la privacidad de los pagos dentro del pool. Mover ZEC entre pools muestra el importe transferido, por lo que ZIP 318, un borrador, recomienda que las wallets migren con importes estándar a lo largo del tiempo

## Recursos

1. [ZIP 209: Prohibir saldos fuera de rango de los pools de valor de la cadena](https://zips.z.cash/zip-0209) - la regla de consenso que hay detrás del torniquete
2. [ZIP 211: Deshabilitación de la adición de nuevo valor al fondo de valor de la cadena Sprout](https://zips.z.cash/zip-0211) - cómo se cerró el pool Sprout a nuevos depósitos
3. [ZIP 258: NU6.3](https://zips.z.cash/zip-0258) - la actualización que introduce el pool Ironwood y dirige el valor a través del torniquete
3. [ZIP 318: Migración de Orchard a Ironwood](https://zips.z.cash/zip-0318) - borrador de las directrices para que las wallets migren con importes estándar
4. [Aplicación de Turnstile contra la falsificación](https://electriccoin.co/blog/turnstile-enforcement-against-counterfeiting/) - la explicación original de Electric Coin Company
5. [Especificación del protocolo de Zcash](https://zips.z.cash/protocol/protocol.pdf) - consulta las secciones sobre el saldo y la firma vinculante para ver todos los detalles
6. [Pools de valor, el libro de Zebra](https://zebra.zfnd.org/dev/rfcs/0012-value-pools.html) - cómo un nodo lleva el seguimiento del saldo de valor de cada pool

## Páginas relacionadas

- [Pools protegidos](/using-zcash/shielded-pools) - cómo las transacciones protegidas de Zcash mantienen la privacidad de los detalles
- [Halo](/zcash-tech/halo) - el sistema de pruebas que hay detrás del pool Orchard
- [Ironwood](/zcash-tech/ironwood) - el pool que reemplaza a Orchard
- [Lo que un explorador de bloques puede ver en Zcash](/zcash-tech/what-a-block-explorer-can-see) - cómo se ve el recuento público desde fuera
- [Actualizaciones de la red](/start-here/network-upgrades) - cómo Zcash activa cambios como los nuevos pools protegidos