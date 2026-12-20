# Zcash Resumen de financiación y gobernanza

El modelo de financiación on-chain de Zcash, la mecánica de las recompensas por bloque y las funciones de las principales organizaciones

## 1. Cómo funcionan las recompensas por bloque de Zcash

Zcash es una criptomoneda de prueba de trabajo. Cada bloque minado distribuye su **subsidio por bloque** (los ZEC recién creados) más las comisiones por transacción, de acuerdo con un conjunto fijo de reglas del protocolo establecido mediante actualizaciones de red.

### Modelo actual (desde NU8, 17 de diciembre de 2026, bloque 3.685.000)

Los nuevos ZEC de cada bloque se dividen así:

| Destinatario | Porcentaje | Qué financia |
|--|--|--|
| Mineros | 80% | Recompensa directa del bloque para los mineros |
| Fondo de reserva para desarrollo futuro y defensa legal | 8% | Se acumula para desarrollo futuro y defensa legal. Todavía no se ha definido un mecanismo de desembolso ([ZIP 1018](https://zips.z.cash/zip-1018)). |
| Fondo controlado por los titulares | 12% | Subvenciones para el ecosistema, conforme a las reglas de ZIP 1016. Continúa hasta el tercer halving. |

**Antes de NU6 (de 2020 a noviembre de 2024):** el 20% del subsidio de cada bloque se destinaba a organizaciones de desarrollo.

- 7% → Electric Coin Company (ECC) / Proyecto Bootstrap
- 5% → Zcash Foundation (ZF)
- 8% → Subvenciones principales (ahora Zcash Community Grants)

### Evolución del modelo de financiación

- **NU6 (noviembre de 2024, [ZIP 1015](https://zips.z.cash/zip-1015)):** puso fin al fondo original y creó el flujo del 8% de ZCG y el flujo del 12% destinado a una reserva diferida.
- **NU6.1 (noviembre de 2025, [ZIP 1016](https://zips.z.cash/zip-1016)):** convirtió el flujo del 12% en el Fondo controlado por los titulares, financiado inicialmente con el contenido de la reserva.
- **NU7 (noviembre de 2026, [ZIP 214](https://zips.z.cash/zip-0214) rev 3):** trasladó ambas alturas de finalización al bloque 6.132.390 para tener en cuenta los bloques de 25 segundos y actualizó la lista de direcciones de ZCG ([ZIP 2008](https://zips.z.cash/zip-2008)).
- **NU8 (17 de diciembre de 2026, bloque 3.685.000, [ZIP 1018](https://zips.z.cash/zip-1018)):** puso fin al flujo del 8% de ZCG. Desde esa altura hasta el tercer halving, el mismo 8% se acumula en el Fondo de reserva para desarrollo futuro y defensa legal. También ordena retirar una sola vez 50.000 ZEC de ZCG y transferirlos al Mecanismo de sostenibilidad de la red.

El Fondo controlado por los titulares, del 12%, continúa según ZIP 1016 hasta el bloque 6.132.390. Aún no se ha especificado cómo se desembolsará la nueva reserva; consulta [zips.z.cash](https://zips.z.cash) para conocer el estado actual de ZIP 1018.

## 2. Las principales organizaciones y sus fuentes de financiación

**Electric Coin Company (ECC) / Proyecto Bootstrap**  
![ECC](/content-images/image-2024-02-03-164918723-f59419848a.webp)  
- Creadores originales de Zcash (2016).  
- Históricamente recibió alrededor del 7% del fondo de desarrollo hasta noviembre de 2024.  
- En enero de 2026, el equipo principal renunció y formó ZODL. ECC/Bootstrap ya no recibe financiación del protocolo ni emplea al equipo principal de desarrollo.  
-> [Electric Coin Company](https://zechub.wiki/zcash-organizations/electric-coin-company)

**Zcash Open Development Lab (ZODL)**  
![ZODL](/content-images/198608b2-9059-4cb7-aeb8-9354971376fd-d67c2d46f5.webp)  
- Fundado en enero de 2026 por el antiguo equipo de ingeniería y producto de ECC.  
- Recaudó más de 25 millones de dólares de inversores, entre ellos a16z Crypto y Coinbase Ventures.  
- Continúa el desarrollo del protocolo principal y mantiene la billetera Zodl (antes Zashi). No recibe financiación directa del protocolo on-chain.  
-> [ZODL](https://zechub.wiki/zcash-organizations/zodl) · [zodl.com](https://zodl.com/)

**Zcash Foundation (ZF)**  
![ZF](/content-images/image-2024-02-03-165803028-2532c6c3ac.webp)  
- Organización sin ánimo de lucro independiente 501(c)(3). Mantiene Zebra y dirige ZCAP.  
- Históricamente recibió el 5% del fondo de desarrollo. Ya no recibe financiación directa del protocolo desde NU6.  
- Actúa como organización depositaria de claves según ZIP 1016.  
-> [Zcash Foundation](https://zechub.wiki/zcash-organizations/zcash-foundation) · [zfnd.org](https://zfnd.org/)

**Zcash Community Grants (ZCG)**  
- Comité elegido por la comunidad que financia equipos y proyectos independientes.  
- Recibió el flujo del 8% del subsidio por bloque hasta NU8 (17 de diciembre de 2026). Después de NU8, ese flujo termina y el mismo 8% se acumula en el Fondo de reserva para desarrollo futuro y defensa legal, según ZIP 1018.  
-> [Zcash Community Grants](https://zechub.wiki/zcash-organizations/zcash-community-grants)

**Financial Privacy Foundation (FPF)**  
- Organización sin ánimo de lucro de las Islas Caimán que administraba el flujo del 8% de ZCG.  
- Después de NU8, dejó de recibir esa asignación del protocolo.  
-> [Financial Privacy Foundation](https://zechub.wiki/zcash-organizations/financial-privacy-foundation)

**Shielded Labs**  
- Organización independiente de Suiza, financiada con donaciones. Nunca recibió financiación del Fondo de Desarrollo ni de las recompensas por bloque.  
- Actúa como organización depositaria de claves según ZIP 1016.  
-> [Shielded Labs](https://zechub.wiki/zcash-organizations/shielded-labs) · [shieldedlabs.net](https://shieldedlabs.net/)

**Valar Group**  
![Valar Group](/content-images/valar-group.webp)  
- Grupo de ingeniería independiente dirigido por Dev Ojha.  
- Se centra en la gobernanza privada de los titulares (Shielded Vote), el software de nodo completo (Zakura, codirigido con el Proyecto Tachyon), PIR y la escalabilidad del protocolo.  
- Contribuye de forma importante a la arquitectura de Ironwood y a la verificación formal. No recibe financiación directa del Fondo de Desarrollo.  
-> [Valar Group](https://zechub.wiki/zcash-organizations/valar-group)

**Proyecto Tachyon**  
![Project Tachyon](/content-images/project-tachyon.webp)  
- Iniciativa de escalabilidad y criptografía dirigida por Sean Bowe.  
- Propone sincronización oblivious y un protocolo blindado rediseñado para lograr un alto rendimiento y ofrecer una vía hacia la privacidad poscuántica. Codirige Zakura con Valar Group.  
- No es una función implementada ni forma parte de NU7. No recibe financiación directa del Fondo de Desarrollo.  
-> [Proyecto Tachyon](https://zechub.wiki/zcash-tech/project-tachyon) · [tachyon.z.cash](https://tachyon.z.cash/)

## 3. Gobernanza: cómo se toman las decisiones

La gobernanza de Zcash combina «reglas del protocolo on-chain» y «consenso social off-chain»:

1. **Proceso ZIP (propuestas de mejora Zcash)**  
   - Cualquiera puede presentar una ZIP.  
   - Debate público en foros, Discord, GitHub.  
   - Los editores actuales de ZIP son Jack Grigg, Daira-Emma Hopwood y Kris Nuttycombe (a título personal); Arya y Marek (Zcash Foundation); Mark Henderson y Sam H. Smith (Shielded Labs); Sean Bowe y Tal Derei (Proyecto Tachyon); y Dev Ojha (Valar Group).  
   - La aprobación de ZIP no programa automáticamente su inclusión en la próxima actualización de red. Las ZIP de consenso requieren un plan de implementación y una implementación; sus reglas se activan a la altura especificada para la actualización de red.

2. **Acuerdo sobre la marca registrada (2019-2024)**  
   - ECC donó la marca registrada Zcash a ZF en 2019.  
   - El acuerdo exigía originalmente el consentimiento mutuo de ECC y ZF para cualquier actualización de red que creara un nuevo protocolo de consenso.  
   - En abril de 2024, ECC anunció su intención de rescindirlo; el aviso formal de rescisión se emitió en agosto de 2024.  
   - Desde 2025, ZF es la única responsable de la marca registrada Zcash y ha adoptado una nueva política de marcas más permisiva que refleja la descentralización del ecosistema. La marca ya no funciona como mecanismo de veto de gobernanza.

3. **Panel asesor de la comunidad de Zcash (ZCAP)**  
   - Grupo voluntario de expertos del ecosistema.  
   - Se utiliza para sondeos comunitarios no vinculantes sobre decisiones importantes.

4. **Ratificación on-chain**  
   - Las actualizaciones de red se activan a una altura de bloque predeterminada. Los nodos que ejecutan software compatible aplican las nuevas reglas de consenso a partir de esa altura. Los nodos que no se actualizan pueden continuar siguiendo una rama de consenso anterior a la actualización, lo que podría provocar una división de la red.

### El Fondo controlado por los titulares y la nueva reserva

- El 12% de los nuevos ZEC de cada bloque sigue destinándose al Fondo controlado por los titulares según [ZIP 1016](https://zips.z.cash/zip-1016). Se financió inicialmente con la antigua reserva diferida y estará vigente hasta el tercer halving (bloque 6.132.390).
- Desde NU8 (bloque 3.685.000), el antiguo flujo del 8% de ZCG se acumula en el Fondo de reserva para desarrollo futuro y defensa legal ([ZIP 1018](https://zips.z.cash/zip-1018)). Todavía no se ha definido un mecanismo de desembolso para esta reserva.
- El texto de ZIP en zips.z.cash es la fuente de referencia para las reglas actuales.

### Tabla de referencia rápida: evolución de la financiación

| Período | Mineros | ECC/Bootstrap | ZF | ZCG / Reserva | Fondo de titulares | Notas |
|--|--|--|--|--|--|--|
| 2020 – nov. 2024 | 80% | 7% | 5% | 8% (Subvenciones principales) | - | Fondo de desarrollo original (ZIP 1014) |
| Nov. 2024 – nov. 2025 | 80% | 0% | 0% | 8% (ZCG) | 12% (reserva diferida) | NU6, ZIP 1015 |
| Nov. 2025 – 17 dic. 2026 | 80% | 0% | 0% | 8% (ZCG) | 12% (Fondo controlado por los titulares) | NU6.1, ZIP 1016. NU7 trasladó la altura de finalización a 6.132.390. |
| 17 dic. 2026 – tercer halving | 80% | 0% | 0% | 8% (Fondo de reserva para desarrollo futuro y defensa legal) | 12% (Fondo controlado por los titulares) | NU8, ZIP 1018. El flujo de ZCG termina; el 8% entra en la nueva reserva. |

## 5. Recursos relacionados

- Explicación oficial de la financiación -> [Zcash modelo de financiación de NU6.1](https://z.cash/upgrade/nu6-1/)
- ZIP 1015 (cambio en la financiación de NU6) -> [zips.z.cash/zip-1015](https://zips.z.cash/zip-1015)
- ZIP 1016 (modelo de titulares, vigente desde NU6.1) -> [zips.z.cash/zip-1016](https://zips.z.cash/zip-1016)
- ZIP 1018 (cambio en la financiación de NU8) -> [zips.z.cash/zip-1018](https://zips.z.cash/zip-1018)
- Propuestas de mejora Zcash -> [zips.z.cash](https://zips.z.cash)
- Portal de Zcash Community Grants -> [zcashcommunitygrants.org](https://zcashcommunitygrants.org)

## 6. Panel de la reserva

Consulta en ZecHub Dashboard el importe actual de ZEC en la reserva y el fondo de los titulares [aquí](https://zechub.wiki/dashboard?tab=lockbox).
