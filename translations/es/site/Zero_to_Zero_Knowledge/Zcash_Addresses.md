# Zero to Zero Knowledge: Transacciones transparentes y blindadas y direcciones unificadas

**Serie:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash tiene dos tipos de transacciones, transparentes y blindadas, y una forma de combinar sus direcciones: la dirección unificada. Esta página explica en qué se diferencian, cómo se crea una dirección unificada y qué conviene tener en cuenta al elegir una billetera.

## Transacciones transparentes y blindadas

| | Transparentes | Blindadas |
|---|---|---|
| Direcciones | Direcciones t (Base58Check) | Direcciones de un pool blindado (Sapling, Orchard y los pools posteriores) |
| Información pública | Emisor, receptor e importe, como en Bitcoin | Nada más que la prueba de que la transacción es válida |
| Cómo funciona la privacidad | Ninguna | Pruebas zero-knowledge |

«Transacción blindada» se refiere a cualquier transacción cuyas direcciones pertenecen a un pool blindado. Mover valor entre pools puede revelar el importe a un observador externo, por lo que se lleva un registro de los saldos de cada pool (consulta [The turnstile](/zcash-tech/the-turnstile)).

## Tipos de direcciones

| Tipo | Codificación | Notas |
|---|---|---|
| Transparente | Base58Check | Pública, como en Bitcoin |
| Sapling | Bech32 | Blindada |
| Dirección unificada (UA) | Bech32m | Agrupa varios receptores en una dirección |

Cada tipo es más largo que el anterior, por lo que los códigos QR también aumentan de tamaño.

## Cómo funciona una dirección unificada

Una UA es una sola dirección que contiene un receptor por cada pool que admite su propietario. La billetera del emisor elige el mejor receptor que puede usar, así que el emisor no tiene que elegir un pool.

En segundo plano (ZIP 316):

- Cada receptor se codifica como un **código de tipo**, una **longitud** y los **datos de la dirección**.
- Los códigos de tipo son: `0x00` transparente (P2PKH), `0x01` transparente (P2SH), `0x02` Sapling, `0x03` Orchard.
- Los receptores se unen y luego se codifican con Bech32m.
- Una UA debe incluir al menos un receptor blindado, para que la privacidad siempre esté disponible. Las direcciones Sprout no pueden formar parte de una UA.

Especificación completa: [ZIP 316: Direcciones unificadas](https://zips.z.cash/zip-0316). Consulta también [Direcciones unificadas](/zcash-tech/unified-addresses).

## Por qué importan las direcciones unificadas

- **Más sencillas para exchanges y comercios.** Una dirección puede aceptar depósitos blindados de forma segura, sin procesos separados para cada pool.
- **Preparadas para el futuro.** Se pueden añadir nuevos pools como nuevos receptores, sin afectar las billeteras existentes ni invalidar las direcciones que la gente ya usa.
- **Blindadas de forma predeterminada.** Como todas las UA contienen un receptor blindado, usar una permite transferir valor a los pools blindados.

## Orchard y las acciones

El pool Orchard introdujo las **acciones**. Una acción combina lo que Sapling gestionaba como un gasto y una salida separados en un único compromiso de valor. Esto ofrece dos ventajas:

- Todas las acciones de una transacción comparten un **único ancla**, lo que reduce la filtración de metadatos.
- La estructura combinada permite optimizar el sistema de pruebas Halo 2.

Daira-Emma Hopwood explica las posiciones de las anclas en [Cómo explicar la seguridad de Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Desde la actualización NU6.3, el pool Orchard está cerrado a nuevas entradas, y las billeteras pueden transferir fondos al pool Ironwood. Consulta [Pools blindados](/using-zcash/shielded-pools) para conocer el estado de cada pool.

## Saldo de valor y privacidad

En algunos casos, como en una transacción entre pools, el importe puede quedar visible para un observador externo. Cada pool tiene un saldo de valor, formado a partir de compromisos homomórficos, que demuestra el valor total del pool e impide la falsificación. Consulta [ZIP 209: Prohibir los saldos de valor de pool fuera de rango en la cadena](https://zips.z.cash/zip-0209).

## Cómo elegir una billetera

Elige una billetera con mantenimiento activo que muestre qué información revelará una transacción antes de enviarla. La comparación de billeteras en la página [Billeteras](/wallets) indica cuáles reciben mantenimiento y cuáles admiten los pools más recientes. Las billeteras que ya no reciben mantenimiento no pueden seguir las actualizaciones de red y no deberían usarse para fondos nuevos.

## Lecturas adicionales

- [Direcciones unificadas](/zcash-tech/unified-addresses)
- [Pools blindados](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa
