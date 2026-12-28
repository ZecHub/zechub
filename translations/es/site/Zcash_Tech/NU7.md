<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# NU7

NU7 se activó en Zcash Mainnet en el bloque 3,543,405 el 6 de noviembre de 2026 (02:34 UTC; la noche del 5 de noviembre en las zonas horarias de EE. UU.) y está en funcionamiento desde entonces.

> **Registro histórico.** Esta página describe NU7 tal como era cuando se activó el 6 de noviembre de 2026. Las actualizaciones de red posteriores pueden haber cambiado estas reglas. Para consultar el estado actual, visita [Actualizaciones de red](/start-here/network-upgrades).

NU7 es una actualización de red Zcash [](../start-here/network-upgrades), desplegada mediante [ZIP 259](https://zips.z.cash/zip-0259). Redujo el tiempo entre bloques de 75 a 25 segundos, limitó cuántas acciones blindadas caben en un bloque, empezó a retirar de circulación el 60 % de las comisiones de transacción para poder reemitirlas a futuros mineros e invalidó las transacciones de versión 4, con lo que retiró el antiguo pool Sprout. No introdujo un nuevo formato de transacción. Su ID de rama de consenso es `0x77190ad9`.

## Resumen

| | |
|---|---|
| **Activación** | Bloque 3,543,405 de Mainnet, 6 de noviembre de 2026, 02:34 UTC. Testnet: bloque 4,465,026, 4 de octubre de 2026 |
| **Desplegado mediante** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **ID de rama de consenso** | 77190ad9 |
| **Cambios principales** | Bloques de 25 segundos ([ZIP 218](https://zips.z.cash/zip-0218)), límites de acciones blindadas, el Mecanismo de Sostenibilidad de la Red ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), transacciones de versión 4 prohibidas ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Subsidio por bloque** | 0.52083333 ZEC por bloque, frente a 1.5625. Se siguen emitiendo unos 1,800 ZEC al día |
| **Comisiones** | El 60 % de las comisiones de cada bloque sale de circulación y se reemite a los mineros a partir del bloque 8,939,664 (previsto para alrededor de febrero de 2031) |
| **Sprout** | No se puede gastar, porque solo las transacciones de versión 4 pueden gastarlo |
| **Software** | Zebra 7.0.0 o posterior. No hay ninguna versión de zcashd con compatibilidad con NU7 |

## Por qué importa

Antes de NU7, había que esperar un promedio de 75 segundos para obtener la primera confirmación, demasiado tiempo en la caja de una tienda, para un depósito en un exchange o para un swap cross-chain. NU7 redujo ese tiempo a unos 25 segundos sin emitir más ZEC: la recompensa por bloque se redujo a un tercio, así que la emisión diaria se mantuvo igual. También es la primera actualización que añade un mecanismo destinado a financiar la seguridad de la red cuando disminuyan las recompensas por bloque.

¿Acabas de llegar a Zcash? Empieza por [Qué es ZEC y Zcash](../start-here/what-is-zec-and-zcash) y [Pools blindados](../using-zcash/shielded-pools) y luego vuelve aquí.

## Analogía visual

Imagina la cadena como una línea de tren. Antes de NU7, salía un tren cada 75 segundos y podía llevar tantos pasajeros como cupieran en 2 MB. NU7 hace que salga un tren cada 25 segundos, paga a cada maquinista un tercio de la tarifa anterior para que el total diario sea el mismo y limita cuántos de los pasajeros más pesados (las acciones blindadas) pueden subir a un tren, para que ningún tren tarde demasiado en revisarlos.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Qué cambió NU7

### Intervalo objetivo de 25 segundos entre bloques (ZIP 218)

- El ajuste de dificultad ahora apunta a un bloque cada **25 segundos** en vez de cada 75, así que los bloques llegan tres veces más seguido.
- El subsidio por bloque se dividió entre tres: **0.52083333 ZEC** por bloque en el período actual entre halvings (antes era 1.5625 ZEC). La emisión diaria se mantiene en unos 1,800 ZEC (3,456 bloques al día en vez de 1,152).
- Los halvings siguen ocurriendo cada cuatro años. Como los bloques son más rápidos, el próximo halving se adelantó al bloque **6,132,390**, previsto para finales de noviembre de 2028 con intervalos de 25 segundos (ZIP 259).
- La ventana para calcular el promedio de dificultad pasó de 17 a **102 bloques**, así que el ajuste sigue considerando un período de tiempo similar.
- El vencimiento predeterminado de las transacciones pasó de 40 a **120 bloques**, lo que lo mantiene en unos 50 minutos.

### Límites de acciones blindadas (ZIP 218)

Ahora cada bloque tiene un presupuesto compartido y límites por pool:

| Límite | Por bloque |
|---|---|
| Todas las acciones blindadas de todos los pools | 330 |
| Acciones Orchard | 330 |
| Acciones Ironwood | 330 |
| Entradas + salidas Sapling | 300 |
| Sprout JoinSplits | No se permiten |

Antes de NU7, un bloque completo de 2 MB podía contener unas 617 acciones Orchard o Ironwood, o unas 2,107 salidas Sapling, sin límites por pool. ZIP 218 fija los nuevos límites para que, incluso con tres veces más bloques, el peor caso para los nodos y para la sincronización de billeteras sea mejor que antes (por ejemplo, el ancho de banda máximo de sincronización blindada para clientes ligeros baja de unos 271 a 169 MB al día), mientras que el rendimiento del protocolo Orchard se más que duplica (de unas 2.9 a 6.6 transacciones por segundo para transacciones de 2 acciones).

### Mecanismo de Sostenibilidad de la Red (ZIP 235 + ZIP 237)

- **Retiro de comisiones (ZIP 235):** Se retira de circulación el 60 % de las comisiones de transacción de cada bloque; el 40 % restante se entrega al minero como antes. A diferencia de una quema, las ZEC retiradas se registran para poder emitirse de nuevo más adelante.
- **Reemisión (ZIP 237):** Las ZEC retiradas se guardan en un estado público de consenso llamado Saldo de Valor del NSM. Se inició en NU7 con el valor que los mineros dejaron sin reclamar en el pasado. A partir del bloque **8,939,664** (previsto para alrededor de febrero de 2031), cada bloque emite una porción fija de ese saldo, además de la emisión normal según el calendario de halving.
- El límite de suministro no aumenta. Cuando el saldo llega a cero, la emisión sigue exactamente el calendario de halving anterior.
- NU7 no desplegó [ZIP 233](https://zips.z.cash/zip-0233) (retiro voluntario por parte de los usuarios) ni [ZIP 234](https://zips.z.cash/zip-0234) (reemplazar los halvings con una curva gradual). Las encuestas a los holders de monedas eligieron el diseño que conserva los halvings en ZIP 237.
- Las cifras (la reserva inicial de 368.58 ZEC, la fracción de reemisión por bloque y la razón por la que empieza en el bloque 8,939,664) están en la página del [Mecanismo de Sostenibilidad de la Red](./Network_Sustainability_Mechanism.md).

### Transacciones de versión 4 prohibidas (ZIP 2003)

- A partir de NU7, todas las transacciones de versión 4 son inválidas: no solo las transferencias Sprout, sino también las transacciones solo transparentes y las Sapling creadas en formato v4. Las transacciones de versión 5 (NU5) y versión 6 ([Ironwood](../zcash-tech/ironwood)) no cambian.
- Las transferencias Sprout solo existen en formato v4, por lo que ya no se puede gastar del pool [Sprout](../zcash-tech/sprout). Consulta [Recuperación de fondos](../using-zcash/recovering-funds).

### Cambios menores

- Revisiones de las reglas del fondo de desarrollo para que los flujos de financiación funcionen con bloques de 25 segundos (Revisión 2 de [ZIP 207](https://zips.z.cash/zip-0207) y Revisión 3 de [ZIP 214](https://zips.z.cash/zip-0214)), además de una actualización de la lista de direcciones de los flujos de financiación ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Los nodos NU7 anuncian la versión **170190** del protocolo de red en Mainnet y desconectan a los peers antiguos después de la activación.

## Qué no hizo NU7

- **No creó un formato de transacción nuevo.** NU7 evitó deliberadamente otra migración de billeteras y parsers poco después de que Ironwood introdujera las transacciones v6.
- **No cambió el límite de suministro ni el ritmo de halving de cuatro años.**
- **No cambió la madurez de coinbase.** Las monedas minadas siguen necesitando 100 bloques antes de poder gastarse (ahora unos 42 minutos en vez de unas 2 horas).
- **No creó un pool blindado nuevo.** Ironwood (NU6.3) sigue siendo el pool más reciente; Orchard solo permite gastar, como ha ocurrido desde Ironwood.

## Qué debía hacer cada grupo

- **Operadores de nodos:** ejecuten [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) o posterior. Zebra 7 cambia el formato de su base de datos de v28 a v29 en el primer inicio, y Zebra 6.x no puede leer v29, así que hagan una copia de seguridad de `state/v28` antes de actualizar. `zcashd` no tiene una versión NU7 (la más reciente es la 6.20.0, de junio de 2026); la guía de migración de la API de Zebra [zcashd](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) del libro indica cómo asignar cada llamada RPC de `zcashd` a Zebra, [Zallet](../zcash-tech/zallet) o su reemplazo. Consulten [Nodos completos](../zcash-tech/full-nodes) y la guía de [Fortalecimiento de Zebra](../guides/hardened-zebrad).
- **Billeteras:** dejen de crear transacciones v4, usen el vencimiento predeterminado de 120 bloques, mantengan la profundidad de anclaje de 3 bloques (ahora unos 1,25 minutos) y respeten los límites de acciones por bloque. Una transacción que por sí sola exceda un límite nunca podrá minarse.
- **Usuarios de hardware wallet:** el dispositivo de firma también necesita compatibilidad con NU7, no solo la aplicación del teléfono o de escritorio. Keystone no pudo firmar transacciones Zcash después de la activación hasta la versión de firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 de noviembre de 2026); consulten la guía de [Keystone](../guides/keystone-zashi).
- **Exchanges y servicios de pago:** una confirmación ahora tarda 25 segundos, así que el mismo número de confirmaciones cubre un tercio del tiempo. Vuelvan a evaluar la cantidad de confirmaciones de depósitos según el tiempo y la seguridad que realmente quieran, en lugar de mantener por costumbre la cifra anterior.
- **Mineros y pools:** el software de minado y las plantillas deben usar el nuevo subsidio, el reparto de comisiones y los límites de acciones; los bloques creados según las reglas anteriores se rechazan.

## Errores comunes

- **«Mi nodo antiguo sigue funcionando, así que todo está bien».** Solo para NU7, ZIP 259 eximió de la regla habitual que hace que el software anterior a la actualización se cierre antes de la activación. Un Zebra 6.x o un nodo `zcashd` puede seguir conectado con las reglas anteriores y quedar silenciosamente fuera de la red real. Comprueba que tu nodo indique una altura superior a 3,543,405 y coincida con un explorador de bloques.
- **«Los bloques más rápidos implican que se emite más ZEC».** No. El subsidio por bloque se redujo a un tercio, así que la emisión diaria no cambia.
- **«El 60 % de las comisiones se quema para siempre».** No. El NSM las retira y luego las reemite a los mineros; el límite de suministro no cambia.
- **«El cambio de v4 solo afecta a los usuarios de Sprout».** Cualquier billetera o script que todavía genere transacciones v4, incluidas las solo transparentes y las Sapling, dejó de funcionar. Las transacciones v4 pendientes quedaron invalidadas al activarse la actualización, y volver a firmarlas no basta para validarlas.
- **«La configuración basada en cantidad de bloques sigue igual».** Todo lo que se mide en bloques (confirmaciones, vencimiento, tiempos de bloqueo y tiempos de espera) transcurre ahora tres veces más rápido en tiempo real.

## Glosario

| Término | Significado en palabras sencillas |
|---|---|
| Intervalo objetivo entre bloques | El tiempo promedio entre bloques que busca el ajuste de dificultad: 25 segundos desde NU7 |
| Subsidio por bloque | Los nuevos ZEC creados en cada bloque, que se reparten entre el minero y los flujos del fondo de desarrollo |
| Acción blindada | Una unidad de trabajo blindado dentro de una transacción (una acción Orchard o Ironwood, o una entrada o salida Sapling) |
| Mecanismo de Sostenibilidad de la Red (NSM) | Las reglas que retiran de circulación parte de las comisiones y las reemiten a futuros mineros |
| Saldo de Valor del NSM | El total acumulado público de ZEC retiradas de circulación y pendientes de reemisión |
| Transacción de versión 4 | El formato de transacción de Sapling, invalidado por NU7; v5 y v6 siguen siendo válidas |
| ID de rama de consenso | El número que identifica un conjunto de reglas de consenso; las firmas lo incluyen, por lo que una transacción firmada para las reglas antiguas es inválida con las nuevas |

## Preguntas frecuentes

<FaqItem q="¿Cuándo se activó NU7?">

En el bloque 3,543,405 de Mainnet, el 6 de noviembre de 2026 a las 02:34 UTC. Testnet se activó antes, en el bloque 4,465,026, el 4 de octubre de 2026.

</FaqItem>

<FaqItem q="¿Cambió la recompensa por bloque?">

Por bloque, sí: 0.52083333 ZEC en vez de 1.5625 ZEC. Por día, no: unos 1,800 ZEC en ambos casos.

</FaqItem>

<FaqItem q="¿Desapareció mi Sprout ZEC?">

Ya no se puede mover, porque los gastos de Sprout requieren transacciones v4 y ahora son inválidos. Consulta [Recuperación de fondos](../using-zcash/recovering-funds) para saber qué implica en la práctica.

</FaqItem>

<FaqItem q="¿Necesito una billetera nueva?">

Necesitas una versión de billetera compatible con NU7. La página de [Billeteras](../using-zcash/wallets) de ZecHub muestra cuáles son compatibles con NU7.

</FaqItem>

<FaqItem q="¿Cuándo empieza la reemisión de comisiones?">

En el bloque 8,939,664 de Mainnet, previsto para alrededor de febrero de 2031 si los bloques mantienen un promedio de 25 segundos.

</FaqItem>

<FaqItem q="¿Por qué NU7 omitió un nuevo formato de transacción?">

Para evitar una segunda migración de billeteras y parsers justo después del formato v6 de Ironwood, y porque la división de comisiones se calcula por bloque, así que no hacía falta un campo nuevo en las transacciones.

</FaqItem>

## Comprueba lo que aprendiste

1. ¿Por qué se mantiene igual la emisión diaria de ZEC después de NU7?
2. ¿Qué ocurre con el 60 % de las comisiones que se retira de circulación?
3. ¿Por qué no se pueden gastar los fondos Sprout después de NU7?
4. ¿Por qué es especialmente arriesgado que un nodo nunca se haya actualizado en esta actualización?

**Respuestas:** (1) El subsidio por bloque se redujo a un tercio mientras que los bloques se hicieron tres veces más frecuentes; (2) se añaden al Saldo de Valor del NSM y se reemiten a los mineros a partir del bloque 8,939,664; (3) los gastos Sprout solo existen en formato v4, que NU7 invalidó; (4) ZIP 259 eximió del cierre automático, así que un nodo antiguo puede seguir funcionando en la red equivocada.

## Recursos

- [ZIP 259: Despliegue de la actualización de red NU7](https://zips.z.cash/zip-0259)
- [ZIP 218: Intervalo objetivo de 25 segundos entre bloques](https://zips.z.cash/zip-0218)
- [ZIP 235: Retirar de circulación el 60 % de las comisiones de transacción](https://zips.z.cash/zip-0235)
- [ZIP 237: Mecanismo de Sostenibilidad de la Red: emisión que conserva los halvings](https://zips.z.cash/zip-0237)
- [ZIP 2003: Prohibir las transacciones de versión 4](https://zips.z.cash/zip-2003)
- [Zebra Notas de la versión 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Foro de la comunidad: NU7 Cronología](https://forum.zcashcommunity.com/t/nu7-timeline/57655)
- [NU7 tablero de preparación](https://cryppit.github.io/nu7-readiness/): qué billeteras, bibliotecas, puentes y swaps pueden enviar después de NU7, según datos públicos (Cryppit; gratuito, sin claves y de solo lectura)

## Páginas relacionadas

| Página | Por qué está relacionada |
|---|---|
| [Ironwood](./Ironwood.md) | la actualización anterior de la serie, que introdujo las transacciones v6 |
| [Qué cambian realmente los bloques de 25 segundos](../research/what-25-second-blocks-actually-change) | un análisis más detallado del menor tiempo entre bloques |
| [Mecanismo de Sostenibilidad de la Red](./Network_Sustainability_Mechanism.md) | cómo funcionan el retiro y la reemisión de comisiones activados por NU7, con las cifras |
| [Sprout](./Sprout.md) | el pool NU7 retirado |
| [Recuperación de fondos](../using-zcash/recovering-funds) | qué implica el bloqueo de Sprout para los fondos antiguos |
| [Transacciones](../using-zcash/transactions) | vencimiento y confirmaciones después de NU7 |

---

---

Serie: índice de [Actualizaciones de red](../start-here/network-upgrades) · Anterior: [Ironwood](../zcash-tech/ironwood)
