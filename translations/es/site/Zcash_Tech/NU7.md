<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU7

NU7 se activó en la red principal Zcash en el bloque 3,543,405 el 6 de noviembre de 2026 (02:34 UTC; la noche del 5 de noviembre en las zonas horarias de EE. UU.), y está activa desde entonces.

> **Registro histórico.** Esta página describe NU7 tal como era cuando se activó el 6 de noviembre de 2026. Las actualizaciones posteriores de la red pueden haber cambiado estas reglas. Para consultar el estado actual, ve a [Actualizaciones de la red](/start-here/network-upgrades).

NU7 es una Zcash [actualización de la red](../start-here/network-upgrades), implementada por [ZIP 259](https://zips.z.cash/zip-0259). Redujo el tiempo entre bloques de 75 segundos a 25 segundos, limitó cuántas acciones blindadas caben en un bloque, empezó a retirar de la circulación el 60% de las comisiones de transacción para que puedan volver a emitirse a futuros mineros e invalidó las transacciones de versión 4, lo que retiró el antiguo pool Sprout. No introdujo un nuevo formato de transacción. Su identificador de rama de consenso es `0x77190ad9`.

## De un vistazo

| | |
|---|---|
| **Activación** | Bloque 3,543,405 de la red principal, 6 de noviembre de 2026, 02:34 UTC. Red de prueba: bloque 4,465,026, 4 de octubre de 2026 |
| **Implementada por** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **Identificador de rama de consenso** | 77190ad9 |
| **Cambios principales** | Bloques de 25 segundos ([ZIP 218](https://zips.z.cash/zip-0218)), límites de acciones blindadas, el Mecanismo de Sostenibilidad de la Red ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), transacciones de versión 4 no permitidas ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Subsidio por bloque** | 0.52083333 ZEC por bloque, frente a 1.5625. Todavía se emiten alrededor de 1,800 ZEC al día |
| **Comisiones** | El 60% de las comisiones de cada bloque sale de la circulación y se vuelve a emitir a los mineros a partir del bloque 8,939,664 (previsto para alrededor de febrero de 2031) |
| **Sprout** | No se puede gastar, porque solo las transacciones de versión 4 pueden gastarlo |
| **Software** | Zebra 7.0.0 o posterior. No hay ninguna versión de zcashd compatible con NU7 |

## Por qué importa

Antes de NU7, había que esperar 75 segundos en promedio para obtener una primera confirmación, lo que es lento para pagar en una tienda, depositar en un exchange o hacer un intercambio entre cadenas. NU7 redujo ese tiempo a unos 25 segundos sin emitir más ZEC: la recompensa por bloque se redujo a un tercio, por lo que la emisión diaria se mantuvo igual. También es la primera actualización que añade un mecanismo destinado a financiar la seguridad de la red cuando disminuyan las recompensas por bloque.

¿Eres nuevo en Zcash? Empieza con [¿Qué son ZEC y Zcash?](../start-here/what-is-zec-and-zcash) y [Pools blindados](../using-zcash/shielded-pools), y luego vuelve aquí.
## Analogía visual

Piensa en la cadena como una línea de tren. Antes de NU7, salía un tren cada 75 segundos y podía llevar tantos pasajeros como cupieran en 2 MB. NU7 hace salir un tren cada 25 segundos, paga a cada conductor un tercio de la tarifa anterior para que el total diario sea el mismo y limita cuántos de los pasajeros más pesados (acciones blindadas) pueden subir a un tren, para que ningún tren tarde demasiado en verificarse.

![NU7 en cuatro paneles: los bloques son tres veces más rápidos y la cantidad de ZEC nuevos por día sigue siendo la misma; el 60 % de las comisiones va a una reserva pública para recompensas a partir de 2031; ya no se puede gastar el fondo Sprout heredado de 2016; el 98,9 % de los ZEC participantes en la votación eligió mantener las reducciones a la mitad](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Qué cambió NU7

### Intervalo objetivo de 25 segundos entre bloques (ZIP 218)

- El ajuste de dificultad ahora apunta a un bloque cada **25 segundos** en lugar de cada 75, así que los bloques llegan tres veces más seguido.
- La recompensa por bloque se dividió entre tres: **0.52083333 ZEC** por bloque en el período actual entre halvings (antes era 1.5625 ZEC). La emisión diaria se mantiene en unos 1,800 ZEC (3,456 bloques al día en lugar de 1,152).
- Los halvings siguen ocurriendo cada cuatro años. Como los bloques se generan más rápido, el próximo halving pasó al bloque **6,132,390**, cuya fecha prevista es finales de noviembre de 2028 con intervalos de 25 segundos (ZIP 259).
- La ventana de promediado de dificultad creció de 17 a **102 bloques**, así que el ajuste sigue considerando un período de tiempo similar.
- El vencimiento predeterminado de las transacciones aumentó de 40 a **120 bloques**, lo que lo mantiene en unos 50 minutos.

### Límites de acciones blindadas (ZIP 218)

Cada bloque tiene ahora un presupuesto compartido y límites máximos por pool:

| Límite | Por bloque |
|---|---|
| Todas las acciones blindadas entre los pools | 330 |
| Acciones de Orchard | 330 |
| Acciones de Ironwood | 330 |
| Entradas + salidas de Sapling | 300 |
| Sprout JoinSplits | ninguna permitida |

Antes de NU7, un bloque completo de 2 MB podía contener unas 617 acciones de Orchard o Ironwood, o unas 2,107 salidas de Sapling, sin límites por pool. ZIP 218 establece los nuevos límites máximos para que, incluso con tres veces más bloques, el peor caso para los nodos y para sincronizar las billeteras sea menor que antes (por ejemplo, el ancho de banda máximo de sincronización blindada de los clientes ligeros baja de unos 271 a 169 MB al día), mientras que el rendimiento del protocolo Orchard más que se duplica (de unas 2.9 a 6.6 transacciones por segundo para transacciones de 2 acciones).

### Mecanismo de sostenibilidad de la red (ZIP 235 + ZIP 237)

- **Retiro de comisiones (ZIP 235):** se retira de circulación el 60% de las comisiones de transacción de cada bloque; el otro 40% va al minero, como antes. A diferencia de una quema, las ZEC retiradas se contabilizan para poder volver a emitirse más adelante.
- **Reemisión (ZIP 237):** las ZEC retiradas se guardan en un estado público de consenso llamado Balance de valor de NSM. Se inicializó en NU7 con el valor que los mineros dejaron sin reclamar en el pasado. A partir del bloque **8,939,664** (previsto para febrero de 2031), cada bloque emite una porción fija de ese saldo, además de la emisión normal según el calendario de halvings.
- El límite de suministro no aumenta. Cuando el saldo llega a cero, la emisión sigue exactamente el antiguo calendario de halvings.
- NU7 **no** implementó [ZIP 233](https://zips.z.cash/zip-0233) (retiro voluntario por parte de los usuarios) ni [ZIP 234](https://zips.z.cash/zip-0234) (reemplazar los halvings por una curva gradual). Las encuestas a los titulares de monedas eligieron el diseño que conserva los halvings en ZIP 237.
- Las cifras (la reserva inicial de 368.58 ZEC, la fracción de reemisión por bloque y por qué comienza en el bloque 8,939,664) están en la página de [Mecanismo de sostenibilidad de la red](./Network_Sustainability_Mechanism.md).

### Transacciones de versión 4 no permitidas (ZIP 2003)

- A partir de NU7, todas las transacciones de versión 4 son inválidas: no solo las transferencias de Sprout, sino también las transacciones solo transparentes y las de Sapling creadas en formato v4. Las transacciones de versión 5 (NU5) y de versión 6 ([Ironwood](../zcash-tech/ironwood)) no cambian.
- Las transferencias de Sprout existen solo en formato v4, por lo que ya no se puede gastar desde el pool de [Sprout](../zcash-tech/sprout). Consulta [Recuperar fondos](../using-zcash/recovering-funds).

### Elementos menores

- Revisiones de las reglas del fondo de desarrollo para que los flujos de financiación funcionen con bloques de 25 segundos ([ZIP 207](https://zips.z.cash/zip-0207) Revisión 2, [ZIP 214](https://zips.z.cash/zip-0214) Revisión 3), y una actualización de la lista de direcciones de los flujos de financiación ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Los nodos NU7 anuncian la versión **170190** del protocolo de red en Mainnet y se desconectan de los pares más antiguos después de la activación.
## Lo que NU7 no hizo

- **Ningún formato de transacción nuevo.** NU7 evitó deliberadamente otra migración de carteras y analizadores justo después de que Ironwood introdujera las transacciones v6.
- **Ningún cambio al límite de suministro ni al ritmo de reducción a la mitad cada cuatro años.**
- **Ningún cambio a la madurez de coinbase.** Las monedas minadas siguen necesitando 100 bloques antes de poder gastarse (ahora unos 42 minutos en vez de unas 2 horas).
- **Ningún pool blindado nuevo.** Ironwood (NU6.3) sigue siendo el pool más reciente; Orchard sigue siendo solo para gastar, como desde Ironwood.

## Qué tuvo que hacer cada grupo

- **Operadores de nodos:** ejecutar [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) o una versión posterior. Zebra 7 migra la base de datos del formato v28 al v29 en el primer inicio, y Zebra 6.x no puede leer v29, así que haz una copia de seguridad de `state/v28` antes de actualizar. `zcashd` no tiene ninguna versión de NU7 (su versión más reciente es la 6.20.0, de junio de 2026); la guía de Zebra indica qué corresponde a cada RPC de `zcashd`: Zebra, [Zallet](../zcash-tech/zallet) o su reemplazo. Consulta [Nodos completos](../zcash-tech/full-nodes) y [Guía de Zebra reforzada](../guides/hardened-zebrad).
- **Carteras:** dejar de crear transacciones v4, usar el vencimiento predeterminado de 120 bloques, mantener la profundidad de anclaje de 3 bloques (ahora unos 1.25 minutos) y respetar los límites de acciones por bloque. Una transacción que por sí sola infringe un límite nunca podrá minarse.
- **Usuarios de carteras de hardware:** el dispositivo de firma también necesita compatibilidad con NU7, no solo la aplicación del teléfono o del ordenador. Keystone no pudo firmar transacciones de Zcash después de la activación hasta el firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 de noviembre de 2026); consulta [Guía de Keystone](../guides/keystone-zashi).
- **Exchanges y servicios de pago:** ahora una confirmación tarda 25 segundos, así que la misma cantidad de confirmaciones abarca un tercio del tiempo. Vuelve a comprobar la cantidad de confirmaciones de los depósitos según el tiempo y la seguridad que realmente quieras, en lugar de mantener por costumbre la cantidad anterior.
- **Mineros y pools:** el software de minería y las plantillas deben usar el nuevo subsidio, la distribución de comisiones y los límites de acciones; los bloques creados según las reglas anteriores se rechazan.

## Errores comunes

- **«Mi nodo antiguo sigue funcionando, así que no pasa nada».** Solo para NU7, ZIP 259 eximió de la regla habitual por la que el software anterior a la actualización se cierra antes de la activación. Un nodo Zebra 6.x o `zcashd` puede seguir conectado con las reglas antiguas y quedarse silenciosamente fuera de la cadena real. Comprueba que tu nodo indique una altura superior a 3,543,405 y que coincida con un explorador de bloques.
- **«Con bloques más rápidos se emite más ZEC».** No. El subsidio por bloque se redujo a un tercio, por lo que la emisión diaria no cambia.
- **«El 60% de las comisiones se quema para siempre».** No. Se eliminan y luego el NSM las vuelve a emitir a los mineros; el límite de suministro no cambia.
- **«El cambio de v4 solo afecta a los usuarios de Sprout».** Cualquier cartera o script que siguiera generando transacciones v4 dejó de funcionar, incluidas las transacciones solo transparentes y las blindadas de Sapling. Las transacciones v4 pendientes quedaron invalidadas en la activación, y volver a firmarlas no basta para validarlas.
- **«La configuración basada en la cantidad de bloques se mantiene».** Todo lo que se mide en bloques (confirmaciones, vencimiento, tiempos de bloqueo, tiempos de espera) transcurre ahora tres veces más rápido en tiempo real.
## Glosario

| Término | Significado en lenguaje sencillo |
|---|---|
| Intervalo objetivo entre bloques | El tiempo promedio entre bloques que busca el ajuste de dificultad: 25 segundos desde NU7 |
| Subsidio por bloque | Los nuevos ZEC creados en cada bloque, que se reparten entre el minero y los fondos destinados al desarrollo |
| Acción protegida | Una unidad de trabajo protegido en una transacción (una acción Orchard o Ironwood, o una entrada o salida Sapling) |
| Mecanismo de sostenibilidad de la red (NSM) | Las reglas que retiran de circulación una parte de las comisiones y la reemiten para futuros mineros |
| Saldo de valor NSM | El total acumulado público de ZEC retirado de circulación y a la espera de ser reemitido |
| Transacción de versión 4 | El formato de transacción de Sapling, invalidado por NU7; v5 y v6 siguen siendo válidos |
| ID de rama de consenso | El número que identifica un conjunto de reglas de consenso; las firmas se comprometen con él, por lo que una transacción firmada según las reglas antiguas no es válida según las nuevas |

## Preguntas frecuentes

<FaqItem q="When did NU7 activate?">

En el bloque 3,543,405 de Mainnet, el 6 de noviembre de 2026 a las 02:34 UTC. Testnet se activó antes, en el bloque 4,465,026, el 4 de octubre de 2026.

</FaqItem>

<FaqItem q="Did the block reward change?">

Por bloque, sí: 0.52083333 ZEC en lugar de 1.5625 ZEC. Por día, no: aproximadamente 1,800 ZEC en ambos casos.

</FaqItem>

<FaqItem q="Is my Sprout ZEC gone?">

Ya no se pueden mover, porque los gastos de Sprout requieren transacciones v4 y ahora estas no son válidas. Consulta [Recuperación de fondos](../using-zcash/recovering-funds) para saber qué significa eso en la práctica.

</FaqItem>

<FaqItem q="Do I need a new wallet?">

Necesitas una versión de la billetera que admita NU7. ZecHub muestra en su página [Carteras](../using-zcash/wallets) cuáles billeteras son compatibles con NU7.

</FaqItem>

<FaqItem q="When does fee reissuance start?">

En el bloque 8,939,664 de Mainnet, previsto para alrededor de febrero de 2031 si los bloques mantienen un promedio de 25 segundos.

</FaqItem>

<FaqItem q="Why did NU7 skip a new transaction format?">

Para evitar que las billeteras y los analizadores tengan que hacer una segunda migración justo después del formato v6 de Ironwood, y porque la división de las comisiones se calcula por bloque, así que no hacía falta ningún campo nuevo en la transacción.

</FaqItem>

## Comprueba lo que has aprendido

1. ¿Por qué la emisión diaria de ZEC se mantiene igual después de NU7?
2. ¿Qué ocurre con el 60% de las comisiones que se retira de circulación?
3. ¿Por qué no se pueden gastar los fondos de Sprout después de NU7?
4. ¿Por qué un nodo que nunca se actualizó es especialmente arriesgado durante esta actualización?

**Respuestas:** (1) el subsidio por bloque se redujo a un tercio mientras que los bloques pasaron a ser tres veces más frecuentes; (2) se incorporan al saldo de valor NSM y se reemiten para los mineros a partir del bloque 8,939,664; (3) los gastos de Sprout solo existen en el formato v4, que NU7 invalidó; (4) ZIP 259 dejó sin efecto el apagado automático, así que un nodo antiguo puede seguir ejecutándose en la cadena equivocada.
## Recursos

- [ZIP 259: Implementación de la actualización de la red NU7](https://zips.z.cash/zip-0259)
- [ZIP 218: Intervalo objetivo entre bloques de 25 segundos](https://zips.z.cash/zip-0218)
- [ZIP 235: Retirar el 60 % de las comisiones de transacción de la circulación](https://zips.z.cash/zip-0235)
- [ZIP 237: Mecanismo de sostenibilidad de la red: emisión que conserva las reducciones a la mitad](https://zips.z.cash/zip-0237)
- [ZIP 2003: Prohibir las transacciones de la versión 4](https://zips.z.cash/zip-2003)
- [Notas de la versión 7.0.0 de Zebra](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Foro de la comunidad de Zcash: Cronograma de NU7](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Páginas relacionadas

| Página | Por qué está relacionada |
|---|---|
| [Ironwood](./Ironwood.md) | la actualización anterior de la serie, que introdujo las transacciones v6 |
| [Qué cambian realmente los bloques de 25 segundos](../research/what-25-second-blocks-actually-change) | un análisis más detallado del tiempo de bloque más rápido |
| [Mecanismo de sostenibilidad de la red](./Network_Sustainability_Mechanism.md) | cómo funcionan la eliminación de comisiones y la reemisión activadas por NU7, con las cifras |
| [Sprout](./Sprout.md) | el pool retirado NU7 |
| [Recuperación de fondos](../using-zcash/recovering-funds) | qué significa la congelación de Sprout para los fondos antiguos |
| [Transacciones](../using-zcash/transactions) | el vencimiento y las confirmaciones después de NU7 |

---

---

Serie: [Índice de actualizaciones de la red](../start-here/network-upgrades) · Anterior: [Ironwood](../zcash-tech/ironwood)