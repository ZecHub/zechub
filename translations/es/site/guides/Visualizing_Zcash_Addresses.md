[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md)

# Visualización de direcciones de Zcash

## En resumen

- El prefijo indica el tipo de dirección: `t1` es transparente, `zs` es Sapling y `u1` es unificada.
- Una dirección unificada (UA) contiene uno o más receptores. Cuantos más receptores tiene, más larga es la dirección y más denso es el código QR.
- Las cinco direcciones unificadas de esta página parecen no tener relación, pero usan distintas combinaciones de los mismos tres receptores.
- No se puede saber qué receptores contiene una dirección `u1` con solo mirarla. El software tiene que decodificarla.
- No existe una dirección Ironwood independiente. Las billeteras ahora envían los pagos destinados a un receptor Orchard al pool Ironwood, y las direcciones unificadas existentes siguen funcionando.
- Las direcciones de esta página son ejemplos. No envíes ZEC a ellas.

## Explicación principal

Zcash admite transacciones [transparentes](/using-zcash/transactions), blindadas y mixtas. Una transacción completamente blindada dentro de un mismo pool oculta al emisor, al destinatario y el monto. Las transacciones que involucran direcciones transparentes revelan parte o toda esta información, y mover fondos entre pools blindados revela el monto.

Una dirección unificada, definida en [ZIP 316](https://zips.z.cash/zip-0316), puede contener receptores transparentes y blindados. Un receptor es la parte de una dirección que indica a una billetera cómo pagarte mediante un protocolo específico.

### Tres tipos principales de dirección

#### Transparente

![QR code of a transparent address that starts with t1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

35 caracteres:

`t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu`

#### Sapling

![QR code of a Sapling address that starts with zs1](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

78 caracteres:

`zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53`

#### Unificada, con los tres receptores

![QR code of a unified address with transparent, Sapling, and Orchard receivers](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)

213 caracteres:

`u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs`

Un código QR necesita más módulos (los cuadrados pequeños) para guardar una dirección más larga. Si el tamaño impreso es el mismo, cada cuadrado se hace más pequeño.

Orchard y Ironwood no tienen formatos de dirección propios. Un receptor Orchard siempre forma parte de una dirección unificada, y los pagos destinados a él ahora llegan al pool Ironwood.

### Los mismos receptores en distintas combinaciones

Una billetera puede elegir qué receptores incluir. Las cuatro direcciones siguientes reutilizan receptores de la dirección de 213 caracteres de arriba.

#### Transparente y Sapling

![QR code of a unified address with transparent and Sapling receivers](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

141 caracteres:

`u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e`

#### Transparente y Orchard

![QR code of a unified address with transparent and Orchard receivers](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

141 caracteres:

`u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws`

#### Sapling y Orchard

![QR code of a unified address with Sapling and Orchard receivers](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

178 caracteres:

`u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc`

#### Solo Orchard

![QR code of a unified address with only an Orchard receiver](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

106 caracteres:

`u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa`

### Comparación de los siete tipos

| Tipo de dirección | Transparente | Sapling | Orchard | Caracteres |
|---|---|---|---|---|
| Transparente | Sí | No | No | 35 |
| Sapling | No | Sí | No | 78 |
| Unificada | Sí | Sí | Sí | 213 |
| Unificada | Sí | Sí | No | 141 |
| Unificada | Sí | No | Sí | 141 |
| Unificada | No | Sí | Sí | 178 |
| Unificada | No | No | Sí | 106 |

Dos de las direcciones unificadas tienen la misma longitud porque los receptores Sapling y Orchard ocupan lo mismo: 43 bytes cada uno. Un receptor transparente ocupa 20 bytes.

Las direcciones independientes también coinciden. Si decodificas la dirección de 213 caracteres, encontrarás los mismos receptores transparente y Sapling que codifican las direcciones `t1` y `zs1`.

### Dónde llega el pago desde Ironwood

La billetera del emisor usa el mejor receptor que admite: primero Orchard, luego Sapling y, por último, el transparente. Dos actualizaciones de 2026 cambiaron el pool al que llegan los fondos:

| Receptor | Dónde llega un pago nuevo |
|---|---|
| Orchard | Al pool Ironwood desde NU6.3, el 28 de julio de 2026 ([ZIP 326](https://zips.z.cash/zip-0326)) |
| Sapling | Al pool Sapling, pero solo si los fondos ya están en él, desde NU8, el 17 de diciembre de 2026 ([ZIP 219](https://zips.z.cash/zip-0219)) |
| Transparente | Al pool transparente, donde el pago es público |

[Ironwood](/zcash-tech/ironwood) es el pool blindado principal actual. Su formato de dirección no cambió ([ZIP 229](https://zips.z.cash/zip-0229)), así que los ejemplos de esta página, creados antes de la actualización, siguen siendo válidos.

- **Si tu dirección unificada tiene un receptor Orchard,** puedes seguir usándola. Mantén tu billetera actualizada para que pueda encontrar los pagos que llegan a Ironwood.
- **Si solo tiene receptores transparente y Sapling,** no puede recibir un pago blindado con fondos Ironwood. Obtén una nueva dirección con un receptor Orchard desde una billetera actualizada. ZIP 219 también recomienda que las billeteras excluyan los receptores Sapling de las nuevas direcciones unificadas.

El pool Orchard anterior solo permite gastar fondos. Si tu billetera aún muestra fondos ahí, usa la opción de migración para moverlos a Ironwood. El monto que muevas será público.

### Por qué direcciones parecidas se ven tan distintas

Antes de representar una dirección unificada como texto, su contenido pasa por un proceso de mezcla llamado F4Jumble. Un pequeño cambio en el contenido modifica toda la cadena. Por eso los cinco ejemplos no tienen nada en común después de `u1`, aunque compartan receptores.

La mezcla no oculta nada. Cualquiera puede decodificar una dirección unificada y leer sus receptores. Si das a dos personas direcciones que comparten un receptor, podrán compararlas y descubrir que ambas te pertenecen. Pídele a tu billetera que genere una dirección nueva con receptores nuevos para cada persona.

Para conocer los pasos de decodificación, consulta [Validación de direcciones unificadas (ZIP 316)](/zcash-tech/unified-addresses).

## Analogía / Cómo se ve

Imagina un llavero con hasta tres llaves, dentro de una caja opaca sellada. Por el tamaño de la caja puedes adivinar cuántas llaves hay dentro, pero no puedes ver cuáles son. Dos cajas pueden parecer completamente distintas y aun así contener una copia de la misma llave.

La caja es la dirección unificada y las llaves son sus receptores.

## Errores comunes

- **Juzgar la privacidad por el prefijo `u1`.** La dirección puede incluir un receptor transparente, y los pagos a ese receptor son públicos.
- **Suponer que cadenas distintas corresponden a billeteras distintas.** Direcciones unificadas que parecen no tener relación pueden contener los mismos receptores.
- **Buscar una dirección Ironwood.** Ironwood usa el receptor Orchard dentro de una dirección unificada. Una dirección `u1` se ve igual que antes de la actualización.

## Recursos

- [ZIP 316: Direcciones unificadas y claves de visualización unificadas](https://zips.z.cash/zip-0316)
- [ZIP 229: Formato de transacción versión 6](https://zips.z.cash/zip-0229), sobre Ironwood y los formatos de dirección
- [ZIP 326: Consecuencias de NU6.3 para las billeteras](https://zips.z.cash/zip-0326) (borrador)
- [ZIP 219: Desactivación de la adición de nuevo valor al pool de valor de la red Sapling](https://zips.z.cash/zip-0219) (borrador, activo en Mainnet desde NU8)
- [Orchard notas de diseño: claves y direcciones](https://zcash.github.io/orchard/design/keys.html)
- [Privacidad de las transacciones](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e), de Hanh Huynh Huu, 2022

## Páginas relacionadas

- [Direcciones unificadas](/using-zcash/unified-addresses): cómo usar una dirección unificada en el día a día.
- [Direcciones unificadas (técnico)](/zcash-tech/unified-addresses): cómo se codifica y verifica el formato.
- [Zcash Direcciones](/zero-to-zero-knowledge/zcash-addresses): introducción a los tipos de dirección para principiantes.
- [Ironwood](/zcash-tech/ironwood): el pool blindado principal actual y por qué se creó.
- [Pools blindados](/using-zcash/shielded-pools): para qué sirve cada pool y cuál es su estado actual.
- [Orchard](/zcash-tech/orchard): el protocolo detrás del receptor Orchard.
