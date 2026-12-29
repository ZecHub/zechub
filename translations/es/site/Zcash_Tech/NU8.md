<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# NU8, explicado de forma sencilla

*Nuevas cerraduras para la casa de Zcash*

> **Estado al 19 de diciembre de 2026:** NU8 se activó en Mainnet en el bloque **3,685,000**, el 17 de diciembre de 2026 a las 03:33 UTC (la noche del 16 de diciembre en las zonas horarias de EE. UU.). [ZIP 280](https://zips.z.cash/zip-0280) fijó esta altura el 13 de diciembre de 2026; todavía tiene estado de borrador. NU8 se activó en Testnet en el bloque 4,726,000.

## En resumen

- NU8 es la actualización de red más reciente de Zcash [](/start-here/network-upgrades). Su objetivo es preparar Zcash para las computadoras cuánticas.
- La ZEC transparente tiene un nuevo tipo de dirección. Las monedas enviadas allí solo se pueden gastar con **Bonsai**, una firma construida a partir de funciones hash.
- El pool **Sapling** pasa a ser solo de salida. Aún puedes gastar y mover monedas de Sapling, pero ya no se pueden introducir monedas nuevas.
- Las transacciones adoptan un nuevo formato, **v7**. Los formatos anteriores siguen funcionando.
- Los bloques siguen durando 25 segundos. NU8 se activó en Mainnet en el bloque 3,685,000 el 17 de diciembre de 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Para quién es esta guía

- Quienes recién llegan y han visto «NU8» o «Zcash resistente a la computación cuántica» en las noticias y quieren una explicación breve
- Cualquiera que tenga ZEC en una dirección transparente, una dirección de Sapling o un hardware wallet
- Redactores y moderadores que necesitan una página para compartir

<br/>

## La casa de Zcash

Imagina Zcash como una casa con tres puertas.

- **El escaparate de cristal** es la parte transparente. Las direcciones transparentes de `t` funcionan como las de Bitcoin, y cualquiera puede ver lo que hay dentro. Según estimaciones de prensa, hay aproximadamente 7,45 millones de ZEC cuyas claves públicas ya están expuestas ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **La puerta lateral** es [Sapling](/zcash-tech/sapling), el pool blindado más antiguo.
- **La caja fuerte** es [Ironwood](/zcash-tech/ironwood), el pool blindado más reciente. Sus notas podrán trasladarse a un protocolo poscuántico futuro.

Una computadora cuántica de gran capacidad podría algún día abrir las cerraduras antiguas, porque dependen de las matemáticas de las curvas elípticas. Hoy no existe ninguna máquina así. Los desarrolladores de Zcash prefieren cambiar las cerraduras con antelación, antes de que alguien intente abrir la puerta.

<br/>

## Qué cambia NU8

### Una nueva cerradura para el escaparate

Hoy se gasta una moneda transparente con una firma ECDSA. Una computadora cuántica podría falsificarla. NU8 añade un nuevo tipo de dirección cuyas monedas se gastan con **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai se construye únicamente a partir de funciones hash, y los investigadores no conocen ningún ataque cuántico rápido contra una buena función hash. Un hardware wallet puede firmar con ella en segundos. Las reglas para incorporarla a Zcash están en [ZIP 273](https://zips.z.cash/zip-0273).

Las monedas transparentes antiguas siguen funcionando y se gastan como hasta ahora. Solo las monedas enviadas al nuevo tipo de dirección reciben la nueva protección, así que habrá que trasladarlas cuando las billeteras sean compatibles.

El diseño de Bonsai sigue en revisión y todavía no ha pasado por una auditoría de seguridad independiente.

### Sapling pasa a ser solo de salida

Después de NU8 ya no se puede introducir nada nuevo en el pool de Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Aún puedes gastar monedas de Sapling, enviarlas entre direcciones de Sapling y trasladarlas a Ironwood o a otro lugar. Los mineros ya no pueden recibir recompensas de bloque en Sapling.

El motivo es que las notas de Sapling no se pueden recuperar después de una ruptura cuántica. Cerrar la entrada impide que el pool crezca y permite que los desarrolladores se centren en Ironwood. Zcash ya lo ha hecho antes. Sprout dejó de aceptar monedas nuevas en Canopy, y Orchard en NU6.3.

Tus monedas de Sapling no están congeladas por NU8. Una propuesta aparte pausaría todos los gastos de Sapling a partir del 12 de enero de 2027. Aún no se ha decidido. Consulta [Moving ZEC Out of Sapling](/using-zcash/moving-out-of-sapling) para saber qué hacer antes de esa fecha.

### Un nuevo formato de transacción, v7

Una transacción es como una caja de envío con compartimentos. El formato v7 ([ZIP 248](https://zips.z.cash/zip-0248)) incluye una lista acordada de compartimentos, a la que los desarrolladores podrán añadir otros más adelante sin rediseñar la caja. Los formatos v5 y v6 siguen siendo válidos, y los nodos aceptan los tres.

### Otros cambios

- ZIP 280 también enumera las reglas para eliminar el Mecanismo de Sostenibilidad de la Red ([ZIP 233](https://zips.z.cash/zip-0233)), las comisiones explícitas ([ZIP 2002](https://zips.z.cash/zip-2002)) y un cambio de financiación ([ZIP 1018](https://zips.z.cash/zip-1018)) que crea una nueva caja de seguridad para un fondo futuro de desarrollo y defensa legal, y traslada 50,000 ZEC de los fondos de Zcash Community Grants al Mecanismo de Sostenibilidad de la Red.
- Los desarrolladores identifican la actualización mediante el ID de rama de consenso, `0x42E13092`.

<br/>

## Qué no hace NU8

- No convierte por completo los pools blindados en poscuánticos. Ese pool llegará en una etapa posterior, y NU8 prepara el terreno.
- Mantiene los bloques en 25 segundos, la velocidad establecida por [NU7](/zcash-tech/nu7) el 6 de noviembre de 2026. Se descartó la idea de bloques de 20 segundos.

<br/>

## Qué debes hacer

### Si tienes ZEC

Por ahora, nada. Cuando se publique una actualización de tu billetera compatible con NU8:

1. Actualiza tu billetera.
2. Traslada las monedas transparentes a tu nueva dirección poscuántica.
3. Traslada las monedas de Sapling a Ironwood con la herramienta de migración que ofrezca tu billetera.

Las monedas transparentes antiguas se pueden seguir gastando, así que no hay prisa por gastarlas. Sapling es diferente: se propone una pausa para el 12 de enero de 2027, así que [traslada Sapling monedas](/using-zcash/moving-out-of-sapling) antes de esa fecha.

### Si desarrollas una billetera

NU8 está activa en Mainnet, por lo que el ID de rama y la altura de activación ya están fijados. Añade compatibilidad para recibir en las nuevas direcciones, consultar saldos, firmar, usar firmware de Ledger y Keystone, utilizar herramientas de migración y protegerte contra la reutilización de claves de un solo uso.

### Si ejecutas un nodo

NU8 está activa desde el bloque 3,685,000. Las versiones de nodo sin compatibilidad con NU8 en Mainnet dejaron de funcionar antes de esa altura y quedaron desconectadas de la red, así que actualiza si aún no lo has hecho.

- **Zebra**: Se recomienda [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (o 8.0.0). Ambas versiones siguen NU8. Compatibles hasta el bloque 3,777,123 (aprox. el 12 de enero de 2027).
- **Zakura**: Se recomienda [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (o 1.10.1 / 1.10.0). Todas son compatibles con NU8 en Mainnet. El periodo de compatibilidad termina cerca del bloque 3,728,739 (a finales de diciembre de 2026).
- **lightwalletd**: Actualiza a [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). La versión v0.6.3 y las anteriores no pueden procesar transacciones V7 y dejan de sincronizarse en el bloque 3,685,000.

### Si gestionas un exchange o un pool de minado

Las recompensas de bloque ya no se pueden pagar a Sapling, y deja de funcionar el blindaje de monedas nuevas en Sapling. Prevé usar direcciones de pago de Ironwood o transparentes, y el nuevo tipo de dirección.

<br/>

## La encuesta a los titulares de monedas

Una encuesta independiente a los titulares de monedas se realizó desde el 5 de diciembre hasta las 8:00 a. m. EST del 8 de diciembre de 2026 (el [anuncio](https://x.com/ZakuraZcash/status/2129364079995478024) lo hizo Zakura). Planteó tres preguntas: firmas basadas en hash para transacciones transparentes, una pausa temporal de Ironwood si se demuestra una vulnerabilidad y la desactivación de los depósitos en Sapling. Participaron alrededor de 1,63 millones de ZEC, y cada propuesta recibió más del 99,5 % de votos afirmativos ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

La encuesta no es vinculante. ZODL respaldó los objetivos de las tres medidas, pero no avaló la encuesta en sí, y señala que los depósitos en Sapling ya están incluidos en el borrador del alcance de NU8 (la postura de [ZODL en el Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Los desarrolladores coordinan la actualización mediante ZIP. La pausa de Ironwood era solo una pregunta de la encuesta para casos de emergencia, y NU8 no cuenta con ese interruptor. Consulta [Votación blindada de titulares de monedas](/zcash-tech/shielded-coinholder-voting).

<br/>

## Errores comunes

- **«NU8 hace que todo Zcash sea resistente a la computación cuántica».** Abarca la parte transparente y comienza a cerrar Sapling. El pool blindado totalmente poscuántico llegará en una etapa posterior.
- **«Mi antigua dirección t pasa a ser segura por sí sola».** La protección solo se aplica a las monedas trasladadas a una nueva dirección poscuántica.
- **«NU8 congeló mis monedas de Sapling».** Se podrá seguir gastándolas y migrándolas después de NU8. Por separado, se propone una pausa a partir del 12 de enero de 2027, pero aún no se ha decidido.
- **«La encuesta decidió NU8».** La encuesta no era vinculante. Los ZIP y los desarrolladores establecen la actualización.
- **«Bonsai es ZIP 248».** Bonsai es ZIP 274. ZIP 248 es el formato de transacción.
- **«Los bloques volverán a ser más rápidos».** Los bloques siguen durando 25 segundos.

<br/>

## Glosario

| Término | Significado sencillo |
|---|---|
| NU8 | La actualización de red más reciente de Zcash (activada en Mainnet en el bloque 3,685,000), definida en ZIP 280 |
| Post-quantum | Diseñado para resistir ataques de una computadora cuántica de gran capacidad |
| Bonsai | Un esquema de firma construido a partir de funciones hash, para monedas transparentes (ZIP 274) |
| Transparent address | Dirección pública que empieza con `t` y funciona como una dirección de Bitcoin |
| Sapling | El pool blindado más antiguo, que pasa a ser solo de salida |
| Ironwood | El pool blindado más reciente, donde estarán las ZEC privadas |
| v7 transaction | El nuevo formato de transacción de ZIP 248 |
| Consensus branch ID | El número que identifica un conjunto de reglas de la red |

<br/>

## Recursos

- [ZIP 280: Despliegue de la actualización de red NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: Protocolo transparente poscuántico](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, un esquema de firma transparente poscuántico](https://zips.z.cash/zip-0274)
- [ZIP 219: Desactivar la adición de nuevo valor al pool de valor de la cadena Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: Formato extensible de transacciones](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: Postura de ZODL ante la encuesta independiente a los titulares de monedas](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: anuncio de la encuesta a titulares de monedas en X (5 de diciembre de 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Los titulares de Zcash respaldan actualizaciones poscuánticas en una votación casi unánime (8 de diciembre de 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Los titulares de Zcash respaldan tres medidas de seguridad cuántica](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Los desarrolladores de Zcash presentan Bonsai (diciembre de 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Páginas relacionadas

- [NU7](/zcash-tech/nu7)
- [Bonsai, explicado de forma sencilla](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [¿Es Zcash poscuántico?](/zcash-tech/is-zcash-post-quantum)
- [Seguridad poscuántica](/zcash-tech/post-quantum-security)
- [Votación blindada de titulares de monedas](/zcash-tech/shielded-coinholder-voting)
- [Zcash Actualizaciones de red](/start-here/network-upgrades)

_Escrito por [Olly Okeev](https://x.com/OllyOkeev) para ZecHub._
