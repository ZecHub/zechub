<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Protocolo Crosslink

Crosslink es un diseño propuesto para la siguiente etapa del consenso de Zcash: una combinación de Proof-of-Work (PoW) y Proof-of-Stake (PoS). Los mineros siguen produciendo bloques, y un grupo de validadores con staking añade una segunda capa que les da finalidad a los bloques. Lo desarrolla Shielded Labs.

> **Estado:** Crosslink es una propuesta. No está activo en la red principal de Zcash y primero tendría que pasar por el proceso estándar de gobernanza de Zcash. Hoy funciona en Shielded Labs Feature Net, una red pública de pruebas.

## Resumen

| | |
|---|---|
| **Qué es** | Un diseño híbrido PoW/PoS que combina PoW con un protocolo de tolerancia a fallas bizantinas (BFT) |
| **Garantía principal** | Finalidad asegurada mientras PoW o PoS siga siendo seguro |
| **Dos libros contables** | Un libro contable finalizado (`LOG_fin`) y otro de menor latencia (`LOG_ba`) |
| **Mecanismo de seguridad** | El modo de seguridad pausa la actividad económica si la finalidad se retrasa demasiado |
| **Distribución de recompensas (propuesta actual)** | 40% para mineros / 40% para PoS (36% para quienes hacen staking, 4% para finalizadores) / 20% para el Fondo de Desarrollo |
| **Quién lo desarrolla** | Shielded Labs, con socios como ZODL |
| **Dónde funciona** | Crosslink Feature Net (red de pruebas) |

## Por qué un diseño híbrido

- **Menor dependencia del hardware de minado.** El staking permite que más titulares de monedas ayuden a proteger la red, en lugar de depender únicamente de operadores de ASIC especializados.
- **Mayor seguridad.** Los validadores con staking añaden protección contra reorganizaciones de la red y ataques del 51%.
- **Menor consumo de energía.** Parte de la seguridad pasa del cómputo al staking.
- **Una transición gradual.** Un diseño híbrido es un primer paso hacia PoS puro. Permite que coexistan el minado y el staking, y limita los riesgos mientras crecen la participación de los validadores y la confianza. Ethereum ha aplicado un enfoque similar en producción.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Cómo funciona

Crosslink ofrece a Zcash dos vistas de la misma red:

- **Libro contable finalizado (`LOG_fin`).** Una vez que un bloque está aquí, no se revierte, siempre que el protocolo BFT o la red PoW siga siendo seguro. Sigue activo incluso durante particiones de red, con una latencia algo más del doble que la blockchain actual de Zcash para confirmaciones equivalentes.
- **Libro contable de menor latencia (`LOG_ba`).** La vista rápida. Amplía el libro contable finalizado en no más de *L* bloques, y su seguridad y latencia no son peores que las actuales de Zcash. En el diseño simplificado Crosslink 2* es una red PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizadores.** Los validadores llamados finalizadores dan su aprobación a los bloques según el ZEC en staking. Quienes hacen staking delegan sus monedas a un finalizador, y los finalizadores con más participación votan para finalizar bloques. En documentos anteriores se los llama notarios. Las primeras fases usan un conjunto fijo, y en las posteriores se los elige según su participación.

**Crosslink 2.** Este diseño simplificado unifica a los proponentes BFT con los mineros. Esto implica menos cambios estructurales y permite usar una capa BFT «ficticia», lo que facilita crear prototipos e implementarla.

### Modo de seguridad

Si el libro contable finalizado se retrasa más de *L* bloques respecto al de menor latencia, Crosslink entra en **modo de seguridad**. La producción de bloques PoW continúa, por lo que se mantiene la seguridad básica, pero la actividad económica se pausa hasta que la finalidad se ponga al día. Así se evita que la red rápida se adelante demasiado a lo que ya es definitivo y se facilita la recuperación tras sucesos excepcionales, como un ataque importante.

## Una analogía

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Un servicio de paquetería emite dos documentos para una entrega. El **escaneo de seguimiento** aparece rápidamente y a veces se corrige. El **comprobante de entrega firmado** llega después, pero una vez emitido nadie lo cuestiona. El libro contable de menor latencia es el escaneo, y el finalizado es el comprobante. En el modo de seguridad, el centro de distribución se niega a pagar basándose solo en los escaneos mientras dejan de llegar comprobantes firmados.

## Situación de Crosslink

Crosslink sigue siendo una propuesta. Las preguntas frecuentes de Shielded Labs [Crosslink](https://shieldedlabs.net/crosslink-faq/) indican que «tendría que pasar por el proceso estándar de gobernanza de Zcash» antes de poder activarse en la red principal.

Lo que existe hoy es la **Feature Net**: una red de pruebas gestionada por Shielded Labs, con su propia moneda de prueba, cTAZ, donde cualquiera puede minar, hacer staking y ejecutar un finalizador. [](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), publicada el 1 de octubre de 2026, comenzó como una red de prueba de trabajo y activó Crosslink por etapas: staking desde el bloque 20.736, la primera lista de finalizadores tomada en el bloque 34.560 y la finalidad BFT desde el bloque 36.288. Las versiones posteriores actualizan la misma red: [](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) en la altura PoW 55.296, [](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 de noviembre de 2026) en la altura 165.000 y [](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 de noviembre de 2026) en el bloque 189.000. Las versiones [](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 de noviembre), [](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 de diciembre), [](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 de diciembre) y [](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 de diciembre de 2026) se publicaron en la misma red sin nuevas alturas de actualización; cada una puede comunicarse con nodos que ejecutan la versión anterior. La versión 22 actualiza la base de datos del nodo la primera vez que se inicia, así que haz una copia de seguridad antes de actualizar. Se detiene en el bloque 342.376, alrededor del 7 de enero de 2027. Desde [](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), cada versión deja de funcionar dos semanas después de publicarse, así que ejecuta siempre la [](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Algunos detalles de esta página han cambiado desde que se redactó:

- **El rol que aquí se llama notario se llama finalizador** en el software y las notas de lanzamiento de Shielded Labs. Quienes hacen staking delegan sus monedas a un finalizador, y los finalizadores con más participación votan para finalizar bloques.
- **El código se ha trasladado.** El repositorio zebra-crosslink se retiró el 12 de noviembre de 2026. Las versiones de Feature Net se publican desde [](https://github.com/ShieldedLabs/crosslink_monolith/releases), y el diseño está documentado en el libro [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **El staking usa el pool Ironwood.** Las preguntas frecuentes de [Crosslink](https://shieldedlabs.net/crosslink-faq/) todavía dicen que los titulares hacen staking desde Orchard, pero Orchard solo permite gastar desde que se activó [Ironwood](/zcash-tech/ironwood), y Shielded Labs ha confirmado que ahora el staking se realiza desde Ironwood. Quienes hacen staking revelan únicamente el tamaño de su participación, redondeado a potencias de 10.
- **La distribución de recompensas está fijada en la propuesta actual,** no se introduce por etapas: 40% para los mineros, 40% para las recompensas de prueba de participación (repartidas en una proporción de 90/10 entre quienes hacen staking y los finalizadores, es decir, 36% y 4%) y 20% para el Fondo de Desarrollo. No se crean monedas nuevas.
- **El momento de la finalidad aún no está decidido.** Unas 10 confirmaciones son un ejemplo razonable, pero Shielded Labs no se ha comprometido con una cifra. Crosslink se diseñó primero como mecanismo de seguridad; acelerar la finalidad es deseable, pero secundario.
- **Los usuarios se encargan de los finalizadores que se comportan mal.** El diseño se basa en el slashing activado por usuarios: estos pueden coordinar un hard fork que queme toda la participación delegada a un finalizador que se comporte mal, de modo que quienes hacen staking compartan la responsabilidad por el finalizador que eligen. Shielded Labs ha preparado una función en su software para facilitar esa coordinación.

Estos puntos se verificaron con Shielded Labs en diciembre de 2026 y también se explican en [Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102), una publicación del foro revisada por su comunidad.

Para probarlo, sigue la guía de [Crosslink Feature Net](/guides/crosslink-feature-net). Para observar la red sin ejecutar nada, abre la pestaña Crosslink en las herramientas [ZecHub](https://zechub.wiki/tools?tool=crosslink).

## Qué significa para los mineros

Según la propuesta actual, los mineros recibirían el 40% de la recompensa de cada bloque; otro 40% iría a las recompensas de prueba de participación (36% para quienes hacen staking y 4% para los finalizadores) y el 20% al Fondo de Desarrollo. Las recompensas provienen de la emisión existente, por lo que el límite de 21 millones no cambia. Los mineros siguen produciendo bloques. Cualquiera, incluidos los mineros, también puede hacer staking ZEC o ejecutar un finalizador. PoW no desaparece: incluso en el modo de seguridad, el minado continúa.

## Errores comunes

- **Creer que ya está activo.** Es una propuesta con una red de pruebas, no una regla de la red principal.
- **Suponer que PoS reemplaza al minado.** Es un diseño híbrido. La producción de bloques PoW continúa junto con la validación mediante staking.
- **Interpretar la finalidad como confirmaciones más rápidas.** La finalidad añade protección contra reversiones, no velocidad. El libro contable de menor latencia es la vista rápida.
- **Confundir los dos libros contables.** `LOG_ba` no es una red independiente: amplía el libro contable finalizado en un máximo de *L* bloques.

## Páginas relacionadas

- [Crosslink Feature Net](/guides/crosslink-feature-net): instala la aplicación de escritorio, delega tu participación a un finalizador y consulta tu posición.
- [Zebra nodo completo](/zcash-tech/zebra-full-node): se planea integrar el cliente Crosslink 2* en él.
- [Nodos completos](/zcash-tech/full-nodes): cómo validan los nodos las reglas de consenso hoy.
- [Actualizaciones de red](/start-here/network-upgrades): cómo llegan a la red los cambios en las reglas de consenso.
- [Zcash Política monetaria](/start-here/zcash-monetary-policy): la estructura de recompensas por bloque que Crosslink redistribuiría.

## Recursos

- [Crosslink: Feature Net con incentivos (Zcash Foro de la comunidad)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink en Shielded Labs](https://shieldedlabs.net/crosslink/) y las [Feature Net versiones](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [El libro de Crosslink](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
