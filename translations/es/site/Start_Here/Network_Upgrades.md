# Zcash Actualizaciones de red

Zcash mejora mediante actualizaciones de red: cambios coordinados en las reglas que todos los nodos aceptan, cada uno activado a una altura de bloque determinada. La mayoría de las actualizaciones que aparecen a continuación tiene su propia página, donde se explica en lenguaje sencillo qué cambió y por qué. ¿Acabas de llegar a Zcash? Léelas en orden, desde Sprout hasta NU8.

Para ver la historia visual de cómo ha evolucionado la privacidad de Zcash con estas actualizaciones, consulta [La evolución de la privacidad](https://zechub.wiki/zcash-evolution). Esta página es el índice. La otra es la cronología.

<div className="hidden md:block">

| Actualización | Activación (UTC) | Bloque | ID de rama | Qué cambió |
|---|---|---|---|---|---|
| [Sprout](../zcash-tech/sprout) | 28 de octubre de 2016 | génesis | 00000000 | El lanzamiento: el primer pool blindado y las transacciones privadas de zk-SNARK |
| [Overwinter](../zcash-tech/overwinter) | 26 de junio de 2018 | 347,500 | 5ba81b19 | Protección contra la repetición, versionado de transacciones y caducidad, que hicieron posibles las actualizaciones seguras |
| [Sapling](../zcash-tech/sapling) | 29 de octubre de 2018 | 419,200 | 76b809bb | Transacciones blindadas eficientes, lo bastante rápidas para teléfonos y hardware wallets |
| [Blossom](../zcash-tech/blossom) | 11 de diciembre de 2019 | 653,600 | 2bb40e60 | Bloques más rápidos, de unos 75 segundos, y mayor capacidad de procesamiento |
| [Heartwood](../zcash-tech/heartwood) | 16 de julio de 2020 | 903,000 | f5b9230b | Recompensas de minado blindadas y clientes más ligeros (FlyClient) |
| [Canopy](../zcash-tech/canopy) | 18 de noviembre de 2020 | 1,046,400 | e9ff75a6 | El Fondo de Desarrollo, el primer halving y la reducción gradual del pool Sprout |
| [NU5](../zcash-tech/nu5) | 31 de mayo de 2022 | 1,687,104 | c2d6d0b4 | El pool Orchard en Halo 2 (sin configuración confiable), direcciones unificadas y transacciones v5 |
| [NU6](../zcash-tech/nu6) | 23 de noviembre de 2024 | 2,726,400 | c8e71055 | La caja de bloqueo del Fondo de Desarrollo Diferido y una nueva distribución de los fondos para el desarrollo |
| [NU6.1](../zcash-tech/nu6-1) | 24 de noviembre de 2025 | 3,146,400 | 4dec4df0 | Gobernanza de esa financiación por parte de la comunidad y los titulares de monedas |
| [NU6.2](../zcash-tech/nu6-2) | 3 de junio de 2026 | 3,364,600 | 5437f330 | Una corrección de emergencia que reparó el circuito Orchard |
| [Ironwood (NU6.3)](../zcash-tech/ironwood) | 28 de julio de 2026 | 3,428,143 | 37a5165b | El pool Ironwood y un turnstile público que permite a cualquiera auditar la oferta |
| [NU7](../zcash-tech/nu7) | 6 de noviembre de 2026 | 3,543,405 | 77190ad9 | Bloques de 25 segundos (ZIP 218), reciclaje de comisiones NSM (ZIP 235+237), retiro de Sprout (ZIP 2003) |
| [NU8](../zcash-tech/nu8) | 17 de diciembre de 2026 | 3,685,000 | 42e13092 | Direcciones transparentes poscuánticas con firmas Bonsai (ZIP 273+274), sin nuevos depósitos en Sapling (ZIP 219), transacciones v7 (ZIP 248) |

</div>

<div className="md:hidden">

| Actualización | Activación (UTC) |
|---|---|
| [Sprout](../zcash-tech/sprout)<br />El lanzamiento: el primer pool blindado y las primeras transacciones privadas de zk-SNARK | 28 de octubre de 2016<br />Bloque génesis |
| [Overwinter](../zcash-tech/overwinter)<br />Protección contra la repetición, versiones de transacción y vencimiento, que hicieron posibles las actualizaciones seguras | 26 de junio de 2018<br />Bloque 347,500 |
| [Sapling](../zcash-tech/sapling)<br />Transacciones blindadas eficientes, lo bastante rápidas para teléfonos y hardware wallets | 29 de octubre de 2018<br />Bloque 419,200 |
| [Blossom](../zcash-tech/blossom)<br />Bloques más rápidos, de unos 75 segundos, y mayor capacidad de procesamiento | 11 de diciembre de 2019<br />Bloque 653,600 |
| [Heartwood](../zcash-tech/heartwood)<br />Recompensas de minado blindadas y clientes más ligeros (FlyClient) | 16 de julio de 2020<br />Bloque 903,000 |
| [Canopy](../zcash-tech/canopy)<br />El Fondo de Desarrollo, el primer halving y la eliminación gradual del pool Sprout | 18 de noviembre de 2020<br />Bloque 1,046,400 |
| [NU5](../zcash-tech/nu5)<br />El pool Orchard en Halo 2 (sin configuración confiable), direcciones unificadas y transacciones v5 | 31 de mayo de 2022<br />Bloque 1,687,104 |
| [NU6](../zcash-tech/nu6)<br />La caja de bloqueo diferido del Fondo de Desarrollo y una nueva distribución de los fondos para desarrollo | 23 de noviembre de 2024<br />Bloque 2,726,400 |
| [NU6.1](../zcash-tech/nu6-1)<br />Gobernanza comunitaria y de los titulares de monedas sobre esos fondos | 24 de noviembre de 2025<br />Bloque 3,146,400 |
| [NU6.2](../zcash-tech/nu6-2)<br />Una corrección de emergencia que arregló el circuito Orchard | 3 de junio de 2026<br />Bloque 3,364,600 |
| [Ironwood (NU6.3)](../zcash-tech/ironwood)<br />El pool Ironwood y un turnstile público que permite a cualquiera auditar la oferta | 28 de julio de 2026<br />Bloque 3,428,143 |
| [NU7](../zcash-tech/nu7)<br />Bloques de 25 segundos (ZIP 218), reciclaje de comisiones NSM (ZIP 235+237) y retiro de Sprout (ZIP 2003) | 6 de noviembre de 2026<br />Bloque 3,543,405 |
| [NU8](../zcash-tech/nu8)<br />Direcciones transparentes poscuánticas con firmas Bonsai (ZIP 273+274), sin nuevos depósitos en Sapling (ZIP 219) y transacciones v7 (ZIP 248) | 17 de diciembre de 2026<br />Bloque 3,685,000 |

</div>

Las fechas se muestran en UTC. Algunos paneles las muestran en hora local, pero corresponden al mismo bloque y al mismo instante. El punto de activación fijo de cada actualización es la altura del bloque, no la fecha del calendario.

### Estado de NU8

NU8 se activó en Mainnet a la altura **3,685,000** ([ZIP 280](https://zips.z.cash/zip-0280), aún en estado Draft) el **17 de diciembre de 2026** (03:33 UTC; la tarde del 16 de diciembre en las zonas horarias de EE. UU.). Se activó antes en la Testnet pública, a la altura **4,726,000**. Las versiones de nodos sin soporte de Mainnet para NU8 dejaron de publicarse antes de la altura de activación; consulta la página de [NU8](../zcash-tech/nu8) para saber qué cambia y qué debes actualizar. ID de rama de consenso: `0x42E13092`.

## Cómo funciona una actualización de red

- **Altura de activación.** Cada actualización se activa a una altura de bloque específica, de modo que todos los nodos cambian las reglas en el mismo bloque. La fecha del calendario solo es una estimación de cuándo se alcanzará esa altura.
- **ID de rama.** Cada actualización tiene un ID de rama de consenso contra el que se firman las transacciones, por lo que una transacción creada para una actualización no es válida en otra ([ZIP 200](https://zips.z.cash/zip-0200)).
- **Los operadores de nodos deben actualizar.** Si un nodo no se actualiza antes de la activación, sigue las reglas antiguas y queda fuera de la red. Consulta [Nodos completos](/zcash-tech/full-nodes).
- **La mayoría de los usuarios solo tiene que actualizar su billetera.** Las aplicaciones de billetera aplican las nuevas reglas de transacción. Tus fondos y direcciones siguen siendo los mismos.
## NU7

NU7 se activó en Mainnet en el bloque **3,543,405** el 6 de noviembre de 2026 ([ZIP 259](https://zips.z.cash/zip-0259)). Su ID de rama de consenso es `0x77190ad9`. Para seguir la red después de la activación, un nodo necesita Zebra 7.0.0 o posterior, o Zakura 1.7.0 o posterior.

Lo que implementa NU7 (ZIP 259):

- **Bloques de 25 segundos** ([ZIP 218](https://zips.z.cash/zip-0218)): un bloque cada 25 segundos en vez de cada 75, con un tercio de la recompensa por bloque. La emisión diaria se mantiene prácticamente igual.
- **Eliminación de comisiones y Mecanismo de Sostenibilidad de la Red** ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)): el 60 % de las comisiones de transacción de cada bloque sale de circulación y se contabiliza en un saldo que se volverá a emitir mediante recompensas por bloque a partir del bloque 8,939,664.
- **Se eliminan las transacciones de versión 4** ([ZIP 2003](https://zips.z.cash/zip-2003)). Los bloques también dejan de aceptar Sprout JoinSplits (ZIP 218).
- **Flujos de financiación** ([ZIP 214](https://zips.z.cash/zip-0214) revisión 3, [ZIP 2008](https://zips.z.cash/zip-2008)): se amplían los dos flujos de financiación para desarrollo hasta después del tercer halving de NU7 y se añade un nuevo destinatario al flujo Zcash Community Grants.
- Límites de acciones blindadas por bloque y una ventana de promediación de dificultad más amplia (de 17 a 102 bloques).

NU7 no incluye [Zcash Activos blindados](/zcash-tech/zcash-shielded-assets): ZIP 259 no menciona ZIP 226 ni ZIP 227. Para ver las cifras del nuevo calendario de bloques, consulta [Zcash Política monetaria](/start-here/zcash-monetary-policy).
## NU8

NU8 se activó en Mainnet en el bloque **3,685,000** el 17 de diciembre de 2026 ([ZIP 280](https://zips.z.cash/zip-0280)). Su ID de rama de consenso es `0x42E13092`. Se activó antes en la Testnet pública, a la altura **4,726,000** (11 de diciembre de 2026).

Lo que implementa NU8 (ZIP 280):

- **Direcciones transparentes Bonsai** ([ZIP 273](https://zips.z.cash/zip-0273), [ZIP 274](https://zips.z.cash/zip-0274)): las monedas transparentes enviadas al nuevo tipo de dirección se gastan con firmas basadas en hash, que no se ven afectadas por los ataques cuánticos conocidos. Las direcciones transparentes antiguas siguen funcionando como hasta ahora.
- **No se introduce nuevo valor en Sapling** ([ZIP 219](https://zips.z.cash/zip-0219)): el pool pasa a permitir únicamente salidas. Las monedas existentes de Sapling se pueden seguir gastando.
- **Formato de transacción extensible v7** ([ZIP 248](https://zips.z.cash/zip-0248)) con comisiones explícitas ([ZIP 2002](https://zips.z.cash/zip-2002)); los formatos v5 y v6 siguen siendo válidos.
- **Financiación** ([ZIP 1018](https://zips.z.cash/zip-1018)): el flujo de Zcash Community Grants se traslada a una caja de bloqueo para un fondo futuro de desarrollo y defensa jurídica.

Consulta [NU8, explicado de forma sencilla](/zcash-tech/nu8) para ver la guía completa.
Consulta la cronología de [Evolución de la privacidad](https://zechub.wiki/zcash-evolution) y [ZIP 259](https://zips.z.cash/zip-0259) para conocer todos los detalles. Cronología del foro: [NU7 Cronología](https://forum.zcashcommunity.com/t/nu7-timeline/57655).

## Páginas relacionadas

- [Zcash Propuestas de mejora](/guides/zcash-improvement-proposals): los ZIP que definen cada actualización
- [Zcash Política monetaria](/start-here/zcash-monetary-policy): calendario de bloques, emisión y cambios de NU7
- [Nodos completos](/zcash-tech/full-nodes): ejecuta un nodo y mantenlo actualizado
- [Zcash Gobernanza](/zcash-community/zcash-governance): cómo se proponen y deciden las actualizaciones
