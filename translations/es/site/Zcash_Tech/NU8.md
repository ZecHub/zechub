<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, explicado de forma sencilla

*Nuevas cerraduras para la casa de Zcash*

> **Estado al 11 de diciembre de 2026:** NU8 sigue siendo un borrador. [ZIP 280](https://zips.z.cash/zip-0280) tiene estado de borrador. Establece la altura de activación en Testnet en el bloque 4.726.000 y deja pendiente la altura de activación en Mainnet. Los detalles pueden cambiar antes de que se lance la actualización.

## En pocas palabras

- NU8 es la próxima Zcash [actualización de red](/start-here/network-upgrades). Su objetivo es preparar Zcash para los ordenadores cuánticos.
- La parte transparente de ZEC recibe un nuevo tipo de dirección. Las monedas enviadas allí solo podrán gastarse con **Bonsai**, una firma basada en funciones hash.
- El pool **Sapling** pasa a permitir solo salidas. Aún podrás gastar y mover monedas de Sapling, pero ya no podrán entrar monedas nuevas.
- Las transacciones reciben un nuevo formato, **v7**. Los formatos anteriores seguirán funcionando.
- Los bloques seguirán siendo de 25 segundos. Todavía no hay una fecha de activación en Mainnet.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, and draft specifications with no Mainnet date as of December 11, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## A quién va dirigida esta página

- A quienes acaban de llegar, han visto «NU8» o «Zcash resistente a ataques cuánticos» en las noticias y quieren una explicación breve
- A quienes guardan ZEC en una dirección transparente, una dirección de Sapling o una hardware wallet
- A quienes escriben artículos o moderan comunidades y necesitan una página a la que enlazar

<br/>

## La casa de Zcash

Imagina Zcash como una casa con tres puertas.

- **El escaparate de cristal** es la parte transparente. Las direcciones transparentes (`t`) funcionan como las de Bitcoin, y cualquiera puede mirar dentro. Según estimaciones publicadas en la prensa, allí hay unos 7,45 millones de ZEC cuyas claves públicas ya están expuestas ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **La puerta lateral** es [Sapling](/zcash-tech/sapling), el pool blindado más antiguo.
- **La caja fuerte** es [Ironwood](/zcash-tech/ironwood), el pool blindado más reciente. Sus notas podrán trasladarse a un futuro protocolo poscuántico.

Un gran ordenador cuántico podría algún día abrir las cerraduras antiguas, porque dependen de matemáticas de curvas elípticas. Hoy no existe ninguna máquina así. Los desarrolladores de Zcash prefieren cambiar las cerraduras con antelación, mientras nadie intenta abrir la puerta.

<br/>

## Qué cambia con NU8

### Una cerradura nueva para el escaparate

Hoy, una moneda transparente se gasta con una firma ECDSA. Un ordenador cuántico podría falsificarla. NU8 añade un nuevo tipo de dirección cuyas monedas se gastan con **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai se basa únicamente en funciones hash, y los investigadores no conocen ningún ataque cuántico rápido contra una buena función hash. Una hardware wallet puede firmar con este sistema en segundos. Las reglas para incorporarlo a Zcash figuran en [ZIP 273](https://zips.z.cash/zip-0273).

Las monedas transparentes antiguas seguirán funcionando y se gastarán igual que hoy. Solo las monedas enviadas al nuevo tipo de dirección obtendrán la nueva protección, así que habrá que moverlas cuando las billeteras admitan esas direcciones.

El diseño de Bonsai sigue en revisión y aún no ha pasado una auditoría de seguridad independiente.

### Sapling pasa a permitir solo salidas

Después de NU8, no podrá entrar nada nuevo en el pool de Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Aún podrás gastar monedas de Sapling, enviarlas entre direcciones de Sapling y trasladarlas a Ironwood o a otros destinos. Los mineros ya no podrán recibir recompensas de bloque en Sapling.

El motivo es que las notas de Sapling no pueden recuperarse tras una vulneración cuántica. Cerrar la entrada impide que el pool siga creciendo y permite a los desarrolladores centrarse en Ironwood. Zcash ya ha hecho algo parecido: se cerró la entrada de monedas nuevas a Sprout en Canopy y a Orchard en NU6.3.

Tus monedas de Sapling no quedarán congeladas.

### Un nuevo formato de transacción, v7

Una transacción se parece a una caja de envío con compartimentos. El formato v7 ([ZIP 248](https://zips.z.cash/zip-0248)) incluye una lista acordada de compartimentos, y los desarrolladores podrán añadir otros más adelante sin rediseñar la caja. Los formatos v5 y v6 seguirán siendo válidos, y los nodos aceptarán los tres.

### Otros cambios

- ZIP 280 también enumera las reglas para eliminar el Mecanismo de Sostenibilidad de la Red ([ZIP 233](https://zips.z.cash/zip-0233)), las tarifas explícitas ([ZIP 2002](https://zips.z.cash/zip-2002)) y un cambio de financiación ([ZIP 1018](https://zips.z.cash/zip-1018)) que crea una nueva reserva para un futuro fondo de desarrollo y defensa jurídica, y traslada 50.000 ZEC de los fondos de Zcash Community Grants al Mecanismo de Sostenibilidad de la Red.
- Los desarrolladores identifican la actualización mediante su ID de rama de consenso, `0x42E13092`.

<br/>

## Qué no hace NU8

- No convierte los pools blindados en sistemas plenamente poscuánticos. Ese pool llegará en una etapa posterior, y NU8 prepara el terreno.
- Mantiene los bloques en 25 segundos, el ritmo establecido por [NU7](/zcash-tech/nu7) el 6 de noviembre de 2026. Se descartó la idea de bloques de 20 segundos.
- No tiene fecha de activación en Mainnet. La altura de activación se fijará en ZIP 280 cuando las especificaciones sean definitivas.

<br/>

## Qué tienes que hacer

### Si tienes ZEC

Por ahora, nada. Cuando esté disponible una actualización de tu billetera compatible con NU8 y se haya fijado la altura de activación:

1. Actualiza tu billetera.
2. Mueve tus monedas transparentes a tu nueva dirección poscuántica.
3. Traslada tus monedas de Sapling a Ironwood con la herramienta de migración que ofrezca tu billetera.

Las monedas antiguas seguirán pudiendo gastarse, así que no hay prisa.

### Si desarrollas una billetera

Primera etapa: incorpora el ID de rama de NU8 y consulta la altura de activación en varias fuentes independientes, por ejemplo, en dos de tres. Segunda etapa, una vez publicadas las especificaciones definitivas: recepción en las nuevas direcciones, saldos, firma, firmware de Ledger y Keystone, herramientas de migración y protección contra la reutilización de claves de un solo uso.

### Si gestionas un exchange o un pool de minado

Las recompensas de bloque ya no podrán pagarse a Sapling, y dejará de funcionar el ingreso de monedas nuevas en el pool blindado de Sapling. Prepara direcciones de Ironwood o direcciones transparentes para los pagos, así como la adopción del nuevo tipo de dirección cuando las especificaciones sean definitivas.

<br/>

## La encuesta entre titulares de monedas

Una encuesta independiente entre titulares de monedas se celebró del 5 de diciembre hasta las 8:00 a. m. EST del 8 de diciembre de 2026 (el [anuncio](https://x.com/ZakuraZcash/status/2129364079995478024) lo publicó Zakura). Planteó tres preguntas: el uso de firmas basadas en funciones hash para transacciones transparentes, una pausa temporal de Ironwood si se demuestra una vulnerabilidad y la desactivación de los depósitos en Sapling. Participaron alrededor de 1,63 millones de ZEC, y cada propuesta recibió más del 99,5 % de votos afirmativos ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

La encuesta no es vinculante. ZODL respaldó los objetivos de las tres medidas, pero no la encuesta en sí, y señala que los depósitos en Sapling ya figuran en el alcance del borrador de NU8 ([ZODL sobre la encuesta en el foro comunitario de Zcash](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Los desarrolladores coordinan la actualización mediante ZIPs. La pausa de Ironwood fue solo una pregunta de la encuesta sobre una situación de emergencia; NU8 no incluye ese mecanismo. Consulta [Votación de titulares de monedas blindadas](/zcash-tech/shielded-coinholder-voting).

<br/>

## Errores frecuentes

- **«NU8 hace que todo Zcash sea resistente a los ataques cuánticos».** Protege la parte transparente y comienza el cierre de Sapling. Un pool blindado plenamente poscuántico llegará más adelante.
- **«Mi antigua dirección t se vuelve segura por sí sola».** Solo obtienen la protección las monedas trasladadas a una nueva dirección poscuántica.
- **«Mis monedas de Sapling quedarán congeladas».** Podrás seguir gastándolas y migrándolas después de NU8.
- **«La encuesta decidió NU8».** La encuesta no era vinculante. Los ZIPs y los desarrolladores definen la actualización.
- **«Bonsai es ZIP 248».** Bonsai es ZIP 274. ZIP 248 define el formato de transacción.
- **«Los bloques volverán a ser más rápidos».** Los bloques seguirán siendo de 25 segundos.

<br/>

## Glosario

| Término | Significado en palabras sencillas |
|---|---|
| NU8 | La próxima actualización de red de Zcash, definida en ZIP 280 |
| Post-quantum | Diseñado para resistir ataques de un gran ordenador cuántico |
| Bonsai | Un sistema de firmas basado en funciones hash para monedas transparentes (ZIP 274) |
| Transparent address | Una dirección pública que empieza por `t` y funciona como una dirección de Bitcoin |
| Sapling | El pool blindado más antiguo, que pasará a permitir solo salidas |
| Ironwood | El pool blindado más reciente, donde se guardan los ZEC privados |
| v7 transaction | El nuevo formato de transacción definido en ZIP 248 |
| Consensus branch ID | El número que identifica un conjunto de reglas de la red |

<br/>

## Recursos

- [ZIP 280: Despliegue de la actualización de red NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: Protocolo transparente poscuántico](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, un sistema de firmas transparentes poscuánticas](https://zips.z.cash/zip-0274)
- [ZIP 219: Desactivación de la entrada de valor nuevo al pool de valor de la cadena Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: Formato de transacción extensible](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: Posición de ZODL sobre la encuesta independiente entre titulares de monedas](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: anuncio de la encuesta entre titulares de monedas en X (5 de diciembre de 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Los titulares de Zcash respaldan las actualizaciones poscuánticas en una votación casi unánime (8 de diciembre de 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Los titulares de Zcash respaldan tres medidas de seguridad cuántica](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Los desarrolladores de Zcash presentan Bonsai (diciembre de 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Páginas relacionadas

- [NU7](/zcash-tech/nu7)
- [Bonsai, explicado de forma sencilla](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [¿Es Zcash resistente a los ataques cuánticos?](/zcash-tech/is-zcash-post-quantum)
- [Seguridad poscuántica](/zcash-tech/post-quantum-security)
- [Votación de titulares de monedas blindadas](/zcash-tech/shielded-coinholder-voting)
- [Zcash Actualizaciones de red](/start-here/network-upgrades)

_Escrito por [Olly Okeev](https://x.com/OllyOkeev) para ZecHub._
