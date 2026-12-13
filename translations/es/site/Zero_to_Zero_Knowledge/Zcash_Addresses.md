# Zero to Zero Knowledge: Transacciones transparentes frente a blindadas y direcciones unificadas

**Serie:** [De cero a conocimiento cero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash tiene dos tipos de transacciones, transparentes y blindadas, y una forma de combinar sus direcciones: la Dirección Unificada. Esta página explica la diferencia, cómo se construye una Dirección Unificada y qué debes buscar en una billetera.

## Transacciones transparentes y blindadas

| | Transparentes | Blindadas |
|---|---|---|
| Direcciones | Direcciones t (Base58Check) | Direcciones de un pool blindado (Sapling, Orchard y pools posteriores) |
| Qué es público | Remitente, destinatario e importe, como en Bitcoin | Nada más allá de la prueba de que la transacción es válida |
| Cómo funciona la privacidad | Ninguna | Pruebas de conocimiento cero |

«Transacción blindada» significa cualquier transacción cuyas direcciones pertenecen a un pool blindado. Transferir valor entre pools puede revelar el importe a un observador externo, por lo que se hace un seguimiento de los saldos de los pools (consulta [El torniquete](/zcash-tech/the-turnstile)).

## Tipos de direcciones

| Tipo | Codificación | Notas |
|---|---|---|
| Transparente | Base58Check | Pública, como Bitcoin |
| Sapling | Bech32 | Blindada |
| Dirección Unificada (UA) | Bech32m | Agrupa varios receptores en una sola dirección |

Cada tipo es más largo que el anterior, así que los códigos QR también aumentan de tamaño.

## Cómo funciona una Dirección Unificada

Una UA es una sola dirección que contiene un receptor por cada pool que admite el propietario. La billetera del remitente elige el mejor receptor que puede usar, de modo que el remitente no necesita elegir un pool.

A nivel interno (ZIP 316):

- Cada receptor se codifica como un **código de tipo**, una **longitud** y los **datos de la dirección**.
- Los códigos de tipo son: `0x00` transparente (P2PKH), `0x01` transparente (P2SH), `0x02` Sapling, `0x03` Orchard.
- Los receptores se unen y luego se codifican con Bech32m.
- Una UA debe contener al menos un receptor blindado, por lo que la privacidad siempre está disponible. Las direcciones Sprout no pueden formar parte de una UA.

Especificación completa: [ZIP 316: Direcciones unificadas](https://zips.z.cash/zip-0316). Consulta también [Direcciones unificadas](/zcash-tech/unified-addresses).

## Por qué son importantes las Direcciones Unificadas

- **Más sencillas para exchanges y comerciantes.** Una sola dirección puede aceptar depósitos blindados de forma segura, sin flujos separados para cada pool.
- **Preparadas para el futuro.** Se pueden agregar nuevos pools como nuevos receptores sin afectar las billeteras existentes ni invalidar las direcciones que la gente ya usa.
- **Blindadas de forma predeterminada.** Como toda UA contiene un receptor blindado, usar una dirige el valor hacia los pools blindados.

## Orchard y las acciones

El pool Orchard introdujo las **acciones**. Una acción combina en un único compromiso de valor lo que Sapling gestionaba como un gasto y una salida separados. Esto ofrece dos ventajas:

- Todas las acciones de una transacción comparten una **única ancla**, lo que reduce la filtración de metadatos.
- La estructura combinada permite optimizar el sistema de pruebas Halo 2.

Daira-Emma Hopwood explica las posiciones de las anclas en [Explicación de la seguridad de Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Desde la actualización NU6.3, el pool Orchard está cerrado a nuevas entradas y las billeteras pueden mover fondos al pool Ironwood. Para conocer el estado de cada pool, consulta [Pools blindados](/using-zcash/shielded-pools).

## Saldo de valor y privacidad

En algunos casos, como en una transacción entre pools, el importe puede ser visible para un observador externo. Cada pool tiene un saldo de valor, construido a partir de compromisos homomórficos, que demuestra el valor total del pool y evita la falsificación. Consulta [ZIP 209: Prohibir los saldos fuera de rango de los pools de valor de la cadena](https://zips.z.cash/zip-0209).

## Cómo elegir una billetera

Prefiere una billetera con mantenimiento activo que muestre qué revelará una transacción antes de enviarla. La comparación de billeteras en la página [Billeteras](/wallets) indica cuáles tienen mantenimiento activo y cuáles admiten los pools más recientes. Las billeteras que ya no tienen mantenimiento no pueden seguir las actualizaciones de la red y no deben usarse para fondos nuevos.

## Lecturas adicionales

- [Direcciones unificadas](/zcash-tech/unified-addresses)
- [Pools blindados](/using-zcash/shielded-pools)
- [De cero a conocimiento cero](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa