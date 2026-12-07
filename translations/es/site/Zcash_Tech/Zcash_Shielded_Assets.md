<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Shielded_Assets.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>
# Zcash Activos blindados

## Resumen

Zcash Los activos blindados (ZSA) son una extensión de protocolo propuesta que permitiría que activos **distintos de ZEC** —stablecoins, tokens de gobernanza o cualquier activo personalizado— existan dentro del pool blindado de Zcash, manteniendo privados el remitente, el destinatario y el importe.

- **Qué es:** activos personalizados al estilo de ERC-20, pero blindados de forma predeterminada.
- **Quién lo está desarrollando:** [QEDIT](https://qed-it.com/), con una subvención de Zcash Foundation, en colaboración con Electric Coin Company.
- **Cómo se especifica:** [ZIP 226](https://zips.z.cash/zip-0226) (transferencia y quema), junto con [ZIP 227](https://zips.z.cash/zip-0227) (emisión).
- **Estado:** no está activo en la mainnet. NU7 se activó el 6 de noviembre de 2026 sin ZSA: [ZIP 259](https://zips.z.cash/zip-0259), que enumera todo lo que despliega NU7, no incluye ZIP 226 ni ZIP 227. No se ha fijado una fecha de activación de ZSA.
- **Comisiones:** siempre se pagan en ZEC, independientemente del activo que se transfiera.

---

## Explicación principal

Zcash Los activos blindados (ZSA) son una mejora propuesta para el protocolo Zcash que permitiría crear, transferir y quemar activos personalizados en la cadena de Zcash.

Si conoces el estándar de tokens [ERC-20](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/) de la blockchain Ethereum, los ZSA son para Zcash lo que los tokens ERC-20 son para Ethereum.

Zcash Los activos blindados permitirían crear tokens personalizados en la blockchain de Zcash, lo que permitiría que tokens distintos de [ZEC](/guides/using-zec-privately) se beneficien del anonimato y la privacidad de las transacciones blindadas en la blockchain de Zcash.

Un posible uso importante de los ZSA sería emitir stablecoins en el protocolo Zcash. Las stablecoins son criptomonedas cuyo valor está vinculado al de una moneda fiduciaria, como el dólar estadounidense o el euro. Actualmente, algunas de las stablecoins de mayor circulación son tokens ERC-20, como [USDC](https://www.circle.com/en/usdc) y [Dai](https://docs.makerdao.com/).

Otro posible uso de los ZSA sería emitir tokens de gobernanza. Por ejemplo, ZecHub (la entidad que publica esta wiki) es una organización autónoma descentralizada (DAO) y podría crear y emitir a sus miembros un ZSA para votar sobre propuestas y decisiones de gobernanza.

[QEDIT](https://qed-it.com/) está desarrollando los ZSA con una importante subvención de [Fundación Zcash](/zcash-organizations/zcash-foundation), en colaboración con [Electric Coin Company](/zcash-organizations/electric-coin-company). El proyecto todavía está en desarrollo. Se publican novedades en el foro Zcash, en [hilo mensual anterior](https://forum.zcashcommunity.com/t/grant-update-zcash-shielded-assets-monthly-updates/41153) y en el hilo más reciente [Finalización de OrchardZSA](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732). El [Solicitud de subvención de ZSA](https://zcashgrants.org/gallery/25215916-53ea-4041-a3b2-6d00c487917d/33106640/) de QEDIT está disponible en el sitio web de subvenciones de Zcash Foundation.

---
## Visual / Analogía

### El sobre sellado

Imagina una transacción protegida de Zcash como un sobre sencillo y sellado que se deposita en un buzón público. Cualquiera puede ver que se envió un sobre. Nadie puede ver quién lo envió, quién lo recoge ni qué contiene, y todos los sobres tienen el mismo aspecto.

Hoy, un sobre en la red Zcash solo puede llevar una cosa: ZEC.

ZSA no cambia el sobre. Cambia **lo que se permite llevar dentro**. Después de ZSA, el mismo sobre sellado podría llevar una moneda estable, un token de gobernanza de una DAO o un punto de fidelidad de una empresa, y desde fuera seguiría teniendo exactamente el mismo aspecto que cualquier otro sobre de la red.

Hay un detalle que conviene recordar: **el franqueo siempre se paga en ZEC**, sin importar qué haya dentro del sobre.

### Lo que puede ver un observador externo

| Un observador puede ver... | ERC-20 en Ethereum | ZSA en Zcash |
| --- | --- | --- |
| Quién lo envió | Público | Protegido |
| Quién lo recibió | Público | Protegido |
| Cuánto se transfirió | Público | Protegido |
| Saldos individuales | Públicos | Protegidos |
| Suministro total del activo | Público | **Público — deliberadamente** |
| Moneda en la que se paga la comisión | ETH | ZEC |

### Por qué la fila del suministro no es un error

Las dos últimas filas de la tabla son donde ZSA se pone interesante.

ZIP 227 mantiene deliberadamente **transparente la emisión**, para que se pueda hacer un seguimiento en la cadena del suministro en circulación de cada activo. Las tenencias y los pagos individuales siguen siendo privados; el número total de tokens existentes, no.

Para un emisor de monedas estables, esa combinación es precisamente el objetivo, no una concesión. Las reservas se pueden auditar comparándolas con un suministro verificable públicamente, mientras que quienes usan el token mantienen privados sus saldos y pagos.

### Un activo, una identidad

Cada activo recibe un **Identificador de Activo** único, derivado de la clave de emisión del emisor junto con una descripción textual del activo. Dos emisores distintos no pueden generar el mismo identificador, y para acuñar o cambiar un activo se necesita la autorización criptográfica de su emisor. En términos de sobres: cualquiera puede enviar un sobre, pero solo la entidad emisora propietaria de un activo determinado puede emitir más unidades.

---
## Análisis en profundidad

### Demostración de ZSA en Zebra

<div className="my-5 w-full max-w-[720px]">
<iframe src="https://www.youtube.com/embed/1MZMGC9ViyA" title="ZSA demo on Zebra" className="w-full aspect-video"></iframe>
</div>

**¡Ejecuta la demostración tú mismo!**

Clona el repositorio zcash-tx-tool: [Herramienta de transacciones de Zcash](https://github.com/QED-it/zcash_tx_tool)

### Zcash Propuestas de mejora Propuestas (ZIPs)

- [ZIP 226](https://zips.z.cash/zip-0226): Transferencia y quema de activos protegidos de Zcash
- [ZIP 227](https://zips.z.cash/zip-0227): Emisión de activos protegidos de Zcash
- [ZIP 230](https://zips.z.cash/zip-0230): Formato de transacción de la versión 6

> **Nota sobre ZIP 230:** ZIP 230 se retiró posteriormente y no se implementará. La versión 6 de transacción ahora está definida por [ZIP 229](https://zips.z.cash/zip-0229). Consulta el aviso en la parte superior de la página [ZIP 230](https://zips.z.cash/zip-0230).

ZIP 226 define el protocolo OrchardZSA: una extensión del protocolo Orchard que permite transferir y quemar activos personalizados. ZIP 227 define cómo se crean esos activos y solo debe implementarse junto con ZIP 226.

### Situación actual del proyecto

Del hilo de subvención [Finalización de OrchardZSA](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732):

| Fecha | Actualización |
|---|---|
| 22 de diciembre de 2025 | Zcash Community Grants aprobó la propuesta y solicitó actualizaciones mensuales |
| 2 de febrero de 2026 | El equipo describió su red de prueba de un solo nodo como completa en cuanto a funcionalidades; cubre la emisión, la transferencia, la quema y la finalización |
| De marzo a abril de 2026 | Continuó la revisión del código de los cambios de Orchard y se respondieron los comentarios del revisor de ECC |

La actualización más reciente en ese hilo está fechada el 1 de abril de 2026. No indica una fecha de activación ni explica cómo se relaciona OrchardZSA con Ironwood. Orchard solo permite gastar desde el 28 de julio de 2026, así que consulta el hilo para ver si hay actualizaciones más recientes antes de confiar en cualquier plan.

### Propuesta de subvención de ZSA Propuesta

El equipo de [QEDIT](https://qed-it.com/) presentó la propuesta de ZSA para activos protegidos (ZSA/UDA) con el objetivo de crear activos protegidos genéricos en la cadena de bloques de Zcash. Por lo general, se denominan activos definidos por el usuario (UDA) o activos protegidos de Zcash (ZSA).

Con esta propuesta, el equipo de [QEDIT](https://qed-it.com/) planea llevar las DeFi al ecosistema de Zcash y, al mismo tiempo, permitir el uso de la mejor tecnología de privacidad en el ecosistema DeFi existente. En una encuesta, el equipo preguntó y la comunidad respondió que [los activos protegidos genéricos (ZSA/UDA) son la característica más solicitada en este momento](https://twitter.com/BenarrochDaniel/status/1428327864034791429).

Estas propuestas se ajustan técnicamente a la especificación [Propuesta de Mejora de Zcash (ZIP)](https://zips.z.cash/zip-0000) y se definen en ZIP 226 y ZIP 227.

1. [ZIP 226](https://zips.z.cash/zip-0226): Transferencia y quema de activos protegidos de Zcash
2. [ZIP 227](https://zips.z.cash/zip-0227): Emisión de activos protegidos de Zcash

---
## Implicaciones prácticas

**Si tienes o usas ZEC**

- Los ZSA se definen como una extensión de Orchard («OrchardZSA»), por lo que compartirían la infraestructura blindada que ya usa ZEC. Tu billetera necesitará compatibilidad explícita con ZSA para poder tenerlos o enviarlos.
- Siempre necesitarás tener algo de ZEC. Las comisiones por emitir y transferir un ZSA se pagan en ZEC, no en el propio activo.
- Nada cambia en tus transacciones ZEC existentes.

**Si eres un posible emisor —de una moneda estable, una DAO o una empresa—**

- La emisión de un activo requiere una autorización criptográfica vinculada a una clave de emisión, por lo que solo tú puedes acuñar o modificar los atributos de tu propio activo.
- La oferta circulante de tu activo puede auditarse públicamente, mientras que los saldos y las transferencias de tus usuarios no. Para un emisor regulado, esta suele ser exactamente la combinación necesaria.
- Una sola transacción de emisión puede crear más de un activo a la vez.

**Para el ecosistema**

- Como todas las comisiones de ZSA se denominan en ZEC, la actividad de cualquier activo futuro emitido en Zcash genera demanda de ZEC.

---

## Errores comunes

| Creencia común | Lo que ocurre en realidad |
| --- | --- |
| «Los ZSA ya están activos en Zcash». | No lo están. NU7 se activó el 6 de noviembre de 2026 sin ellos: [ZIP 259](https://zips.z.cash/zip-0259) define NU7 sin ZIP 226 ni ZIP 227. El trabajo aún está en revisión y pruebas. |
| «ZSA incorpora contratos inteligentes a Zcash». | ZSA especifica la emisión, transferencia y quema de activos. No es una capa de contratos programables de propósito general. |
| «Puedes pagar las comisiones de ZSA con el propio token ZSA». | Las comisiones se pagan en ZEC. |
| «Si está blindado, la oferta del token también debe ser secreta». | ZIP 227 hace que la emisión sea transparente a propósito, para que la oferta de cada activo pueda rastrearse públicamente. Los saldos y las transferencias siguen siendo privados; la oferta no. |
| «ZIP 230 es el formato actual de transacción de versión 6». | ZIP 230 se retiró. La versión 6 ahora está definida por ZIP 229. |

---

## Páginas relacionadas

- [Halo](/zcash-tech/halo) — el sistema de pruebas que sustenta Orchard, el protocolo que ZSA amplía
- [Ironwood](/zcash-tech/ironwood) — el pool blindado que reemplazó a Orchard para los nuevos fondos en 2026
- [zk-SNARKs](/zcash-tech/zk-snarks) — las pruebas de conocimiento cero que permiten verificar una transferencia blindada sin revelarla
- [Pools blindados](/using-zcash/shielded-pools) — donde convivirían los ZSA con ZEC
- [Transacciones](/using-zcash/transactions) — cómo se compone una transacción Zcash
- [Nodo completo de Zebra](/zcash-tech/zebra-full-node) — la implementación del nodo utilizada en la demostración de ZSA anterior