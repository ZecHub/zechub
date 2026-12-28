<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# FROST Escrow 2 de 3

Un escrow permite que dos personas que no confían entre sí hagan una transacción: el dinero del comprador queda bloqueado hasta que se cierre el trato, y una tercera parte neutral resuelve las disputas. Con [FROST](FROST.md), esto funciona en Zcash como una transacción blindada normal.

## La configuración

El comprador, el vendedor y un árbitro crean un grupo FROST con un umbral de 2 de 3. Cada uno tiene una parte de la clave de autorización de gasto; nadie tiene la clave completa. La dirección del grupo es una dirección blindada normal, y los fondos nuevos que se envían a ella llegan al pool [Ironwood](Ironwood.md), que está activo desde NU6.3. El pool Orchard ya no acepta valor nuevo ([ZIP 258](https://zips.z.cash/zip-0258)). El comprador paga a la dirección desde una billetera que admite Ironwood.

FROST divide solamente la clave de autorización de gasto ([ZIP 312](https://zips.z.cash/zip-0312)). Las otras partes de las claves asociadas a la dirección, `nk` y `rivk`, no se dividen. [ZIP 2005](https://zips.z.cash/zip-2005) hace que el grupo acuerde en privado un secreto `sk` y las derive a partir de él, lo que también conserva la vía de recuperación cuántica de Ironwood. Así, todos los miembros, incluido el árbitro, tienen la clave de visualización completa del escrow.

Usa un grupo y una dirección nuevos para cada trato, de modo que una parte y su clave de visualización solo puedan revelar o mover los fondos de un trato.

## Tres formas de pagar

| Caso | Quién firma | Resultado |
|---|---|---|
| El trato sale bien | comprador + vendedor | Se paga al vendedor; el árbitro no tiene que firmar |
| Disputa: el vendedor no entregó | comprador + árbitro | Se reembolsa al comprador |
| Disputa: se demuestra la entrega | vendedor + árbitro | Se paga al vendedor |

Ninguna parte puede mover los fondos por sí sola, ni siquiera el árbitro.

## Qué ve cada parte

- **Comprador y vendedor:** con la clave de visualización completa del escrow, ven el depósito, cualquier memo asociado, el saldo y el pago. También ven la transacción (PCZT) que se les pide firmar.
- **Árbitro:** ve lo mismo. Su clave de visualización muestra el depósito, cualquier memo, el saldo y el pago, incluso si no hay disputa. Si hay una disputa, también ve las pruebas que las partes decidan enviar. No ve nada de los otros fondos de las partes, porque la dirección del escrow es nueva y se usa para un solo trato.
- **La red:** una salida blindada y un pago blindado. Una firma FROST se verifica como una firma normal de autorización de gasto de un solo firmante, así que la red no muestra que se trate de un escrow ni que haya habido una disputa. Si el comprador paga con fondos Orchard, el importe que pasa a Ironwood es público ([ZIP 318](https://zips.z.cash/zip-0318), borrador; [ZecHub: Ironwood](Ironwood.md)).

## Cuándo firma el árbitro

Solo después de una disputa, y únicamente la transacción de pago que haya decidido. Antes de entregar su parte, quien firma con cuidado comprueba la transacción en sí, no solo el hash que se le pide firmar:

1. Vuelve a calcular el sighash a partir de PCZT y firma solo ese hash. ZIP 312 exige que quienes firman comprueben que el hash coincide con la transacción.
2. La dirección acordada recibe exactamente el importe acordado.
3. La comisión es la tarifa convencional [ZIP 317](https://zips.z.cash/zip-0317) para esta transacción.
4. Cada nota gastada pertenece a la dirección del escrow.
5. No hay otras salidas, salvo el cambio que vuelve a la dirección del escrow.
6. La transacción tiene una altura de vencimiento, por lo que una transacción firmada que nunca se mina deja de ser válida.

Rechaza cualquier otra cosa. Zcash Foundation`frost-client` solo muestra a quien firma el mensaje codificado en hexadecimal que debe aprobar ([source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)), así que para hacer estas comprobaciones se necesita una herramienta que lea PCZT.

Como opción, el árbitro puede firmar su decisión (quién recibe el pago, cuánto y por qué) y enviarla solo al comprador y al vendedor. Si el memo del pago contiene el hash de la decisión, el ganador puede vincularla más adelante con la transacción. Publicar la decisión no es la opción predeterminada, porque una decisión pública mostraría que hubo una disputa.

## Límites que debes conocer

- **Colusión:** dos firmantes cualesquiera pueden enviar los fondos a cualquier dirección. El árbitro y una de las partes pueden engañar a la otra. Elige un árbitro que tenga algo que perder y mantén los tratos en importes que se ajusten a ese nivel de confianza.
- **Generación de claves:** usa generación distribuida de claves (DKG) cuando sea posible. Si se usa un dealer de confianza, este ve todas las partes.
- **Disponibilidad:** si dos partes desaparecen, los fondos quedan bloqueados. Las notas blindadas no tienen scripts, así que no existe un reembolso con bloqueo temporal, como «después del bloque N, solo el comprador puede gastar». La altura de vencimiento de una transacción ([ZIP 203](https://zips.z.cash/zip-0203)) solo invalida una transacción que no se haya minado después de esa altura; nunca devuelve los fondos. El tiempo de bloqueo tampoco ayuda: solo se aplica mediante los números de secuencia de las entradas transparentes, así que una transacción sin entradas transparentes es definitiva sea cual sea su tiempo de bloqueo (consulta `IsFinalTx` en [zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780) y `Transaction::lock_time` en [Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152)).
- **Copias de seguridad:** cada parte guarda una copia de su parte de la clave, del paquete de clave pública del grupo y del material de la clave de visualización: `sk` bajo ZIP 2005, o al menos la clave de visualización completa (`ak`, `nk`, `rivk`). El paquete de clave pública solo contiene la clave del grupo y las partes de verificación de los firmantes. No permite reconstruir `nk` ni `rivk`, y sin ellas nadie puede encontrar ni gastar las notas del escrow. Hoy basta con la clave de visualización completa para encontrar y gastar las notas, pero no conserva la vía de recuperación cuántica de ZIP 2005, que requiere `sk` (o `qsk`). Si la clave de visualización procede de `zcash-sign` (como en la demostración predgeAI de abajo), no se puede volver a calcular a partir de la clave del grupo, así que haz una copia de seguridad. La reparación de partes es una función de las bibliotecas Zcash Foundation de FROST, no de las herramientas de línea de comandos: `frost-core` tiene un protocolo de [repair](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html) en el que dos firmantes ayudan a un tercero a reconstruir una parte perdida, y el conjunto de cifrado RedPallas de `reddsa` que usan las herramientas la admite ([`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)). `frost-client` y `zcash-sign` no tienen ningún comando para hacerlo. Si se pierden dos partes, se pierden los fondos.

## Implementaciones

- **[Zcash Foundation herramientas FROST](https://github.com/ZcashFoundation/frost-tools)** (MIT o Apache-2.0): herramientas de demostración de línea de comandos: `frost-client` para generar claves y firmar, `frostd` para retransmitir mensajes entre participantes y `zcash-sign` para añadir una firma FROST a una Orchard o a una Ironwood PCZT. La firma Ironwood (v6) se añadió en [frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593). En una red donde NU7 está activo, como la testnet actual, `zcash-sign` de `main` ([53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf)) no puede firmar: sus dependencias fijadas no reconocen el ID de rama de consenso de NU7 ([frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)). La demostración predgeAI de abajo firma en testnet con ese commit y un [parche local](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch) que lo actualiza a la revisión de librustzcash que usa `zcash-devtool` (`eb38d7a`). En esa compilación solo funciona `sign`, así que sus claves siguen procediendo de `zcash-sign` sin parchear. Nota: la generación actual de claves de `zcash-sign` no produce claves ZIP 2005 (`use_qsk`), por lo que las notas recibidas con esas claves pierden la vía de recuperación cuántica: construye la clave de visualización con el constructor Orchard[`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed` de ](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22) (consulta [frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591)).
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)** (MIT): un firmante FROST 2 de 3 experimental para Ironwood con claves ZIP 2005 y un cofirmante que comprueba la propia PCZT. Incluye una [especificación preliminar del protocolo QR](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md) (iniciada en [58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7)) y [casos de manipulación](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper) (añadidos en [8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9)): un formato preliminar que otros cofirmantes pueden adoptar para comprobar que rechazan PCZT manipulados. Hasta ahora solo se han integrado los casos propios de frost-zec. Prototipo: las partes de clave y `sk` se almacenan sin cifrar, así que úsalo solo con importes pequeños. Divulgación: frost-zec está escrito y mantenido por Khadim (OpenPGP-Wallet). Predge, que ejecuta la demostración predgeAI de abajo, no es su autor; su autor incluyó a Predge como responsable de mantenimiento de los casos de manipulación ([frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)), y Predge está preparando un caso para ellos.
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)** (MIT): una demostración en testnet con dealer de confianza de este escrow 2 de 3, con decisiones firmadas por el árbitro y un transporte de mensajes simulado. Predge ejecuta el árbitro de la demostración. No usar con fondos reales.

## Lecturas adicionales

- [ZecHub: FROST](FROST.md)
- [ZecHub: FROST y custodia por umbral](FROST_Threshold_Custody.md)
- [ZecHub: Ironwood](Ironwood.md)
- [ZIP 312: FROST para multisignaturas de autorización de gasto](https://zips.z.cash/zip-0312)
- [ZIP 2005: Ironwood Recuperabilidad cuántica](https://zips.z.cash/zip-2005) (sección «Uso con FROST»)
- Libro de [Zcash Foundation FROST: Zcash detalles técnicos](https://frost.zfnd.org/zcash/technical-details.html) (derivación de claves y copias de seguridad)
