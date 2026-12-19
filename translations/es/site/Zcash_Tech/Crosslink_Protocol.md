<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Protocolo Crosslink

Crosslink es un diseño propuesto para la siguiente etapa del consenso de Zcash: un híbrido de prueba de trabajo (PoW) y prueba de participación (PoS). Los mineros siguen produciendo bloques, y un grupo de validadores con participación añade una segunda capa que finaliza los bloques. Lo desarrolla Shielded Labs.

> **Estado:** Crosslink es una propuesta. No está activo en la red principal de Zcash y tendría que pasar primero por el proceso de gobernanza estándar de Zcash. Actualmente funciona en Shielded Labs' Feature Net, una red de prueba pública.

## De un vistazo

| | |
|---|---|
| **Qué es** | Un diseño híbrido de PoW/PoS que combina PoW con un protocolo de tolerancia a fallas bizantinas (BFT) |
| **Garantía principal** | Finalidad garantizada mientras PoW o PoS siga siendo seguro |
| **Dos libros mayores** | Un libro mayor finalizado (`LOG_fin`) y un libro mayor de menor latencia (`LOG_ba`) |
| **Modo de seguridad** | El Modo de seguridad pausa la actividad económica si la finalidad se retrasa demasiado |
| **Quién lo desarrolla** | Shielded Labs, con socios como ZODL |
| **Dónde funciona** | La Crosslink Feature Net (red de prueba) |

## Por qué un diseño híbrido

- **Menor dependencia del hardware de minería.** La participación permite que más poseedores de monedas ayuden a proteger la red, en lugar de depender únicamente de operadores de ASIC especializados.
- **Mayor seguridad.** Los validadores con participación añaden protección contra reorganizaciones de la cadena y ataques del 51%.
- **Menor consumo de energía.** Parte de la seguridad pasa del cómputo a la participación.
- **Una transición gradual.** Un modelo híbrido es un primer paso hacia PoS puro. Permite que la minería y la participación coexistan, y limita el riesgo mientras crecen la participación de los validadores y la confianza en el sistema. Ethereum ha utilizado un enfoque similar en producción.

![imagen](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Cómo funciona

Crosslink ofrece a Zcash dos vistas de la misma cadena:

- **Libro mayor finalizado (`LOG_fin`).** Una vez que un bloque está en él, no se revierte, siempre que el protocolo BFT o la cadena PoW sigan siendo seguros. Sigue funcionando incluso durante particiones de red, con una latencia algo superior al doble de la cadena de bloques actual de Zcash para confirmaciones equivalentes.
- **Libro mayor de menor latencia (`LOG_ba`).** La vista rápida. Extiende el libro mayor finalizado por no más de *L* bloques, y su seguridad y latencia no son peores que las de Zcash en la actualidad. En el diseño simplificado Crosslink 2*, es una cadena PoW.

![imagen](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizadores.** Los validadores llamados finalizadores firman los bloques en función de ZEC en participación. Los participantes delegan monedas a un finalizador, y los finalizadores con más participación votan para finalizar los bloques. En documentos anteriores se los llama notarios. Las primeras fases utilizan un conjunto fijo, y en fases posteriores se los elige según la participación.

**Crosslink 2.** Este diseño simplificado unifica a los proponentes BFT con los mineros. Esto implica menos cambios estructurales y permite una capa BFT «ficticia», lo que facilita la creación de prototipos y el despliegue.

### Modo de seguridad

Si el libro mayor finalizado se retrasa más de *L* bloques con respecto al libro mayor de menor latencia, Crosslink entra en **Modo de seguridad**. La producción de bloques PoW continúa, por lo que se mantiene la seguridad básica, pero la actividad económica se pausa hasta que la finalidad se ponga al día. Esto protege contra la posibilidad de que el libro mayor rápido se adelante demasiado a lo que está finalizado y facilita la recuperación de eventos excepcionales, como un ataque importante.

## Una analogía

![imagen](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Un servicio de paquetería emite dos documentos para una entrega. El **escaneo de seguimiento** aparece rápidamente y se corrige de vez en cuando. El **comprobante de entrega firmado** llega más tarde, pero una vez que existe, nadie lo cuestiona. El libro mayor de menor latencia es el escaneo y el libro mayor finalizado es el comprobante. El Modo de seguridad es que el depósito se niegue a pagar basándose solo en los escaneos mientras dejan de llegar comprobantes firmados.

## Situación de Crosslink

Crosslink sigue siendo una propuesta. Shielded Labs' [Preguntas frecuentes sobre Crosslink](https://shieldedlabs.net/crosslink-faq/) dice que «tendría que pasar por el proceso estándar de gobernanza de Zcash» antes de poder activarse en la red principal.

Lo que existe hoy es la **Feature Net**: una red de prueba operada por Shielded Labs, con su propia moneda de prueba, cTAZ, donde cualquiera puede minar, participar y ejecutar un finalizador. Está basada en el repositorio de GitHub [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), que incluye librustzcash,, y cada pocas semanas se publican nuevas versiones numeradas. La versión 16 era la versión estable más reciente el 2 de noviembre de 2026, y la versión 17 estaba en fase previa al lanzamiento el 5 de noviembre, con una actualización de red Feature Net programada.

Cada versión comienza como una red de prueba de trabajo simple y activa Crosslink por etapas: primero la participación, luego el primer conjunto de finalizadores y, por último, la finalidad BFT. Las alturas de bloque exactas cambian de una versión a otra, así que lee las notas de la versión antes de unirte.

Activar Crosslink en la red principal también requeriría cambios de consenso (definir la distribución de la participación y actualizar las reglas de la red para el consenso híbrido), una estructura de recompensas revisada y un despliegue por fases. El prototipo anterior está en [repositorio de zebra-crosslink](https://github.com/ShieldedLabs/zebra-crosslink) y [su libro](https://shieldedlabs.github.io/zebra-crosslink/). El diseño actual está en [Libro de enlaces cruzados](https://shieldedlabs.github.io/crosslink_book/).

Para probarlo, sigue la guía [Red de funciones Crosslink](/guides/crosslink-feature-net). Para observar la red sin ejecutar nada, abre la pestaña Crosslink en [Herramientas de ZecHub](https://zechub.wiki/tools?tool=crosslink).

## Qué significa para los mineros

Con el tiempo, una proporción cada vez mayor de la recompensa por bloque iría a los participantes, por lo que los mineros PoW ganarían menos. El diseño lo introduce gradualmente, para que los mineros tengan tiempo de adaptarse, por ejemplo, participando o desempeñando otras funciones en la red. PoW no desaparece: incluso en el Modo de seguridad, la minería continúa.

## Errores comunes

- **Creer que ya está activo.** Es una propuesta con una red de prueba, no una regla de la red principal.
- **Suponer que PoS reemplaza la minería.** Es un modelo híbrido. La producción de bloques PoW continúa junto con la validación con participación.
- **Interpretar la finalidad como confirmación más rápida.** La finalidad añade protección contra las reversiones, no velocidad. El libro mayor de menor latencia es la vista rápida.
- **Confundir los dos libros mayores.** `LOG_ba` no es una cadena separada: extiende el libro mayor finalizado por un máximo de *L* bloques.

## Páginas relacionadas

- [Red de funciones de Crosslink](/guides/crosslink-feature-net): instala la aplicación de escritorio, participa en un finalizador y consulta tu posición.
- [Nodo completo de Zebra](/zcash-tech/zebra-full-node): se prevé integrar el cliente Crosslink 2* en.
- [Nodos completos](/zcash-tech/full-nodes): cómo validan los nodos las reglas de consenso en la actualidad.
- [Actualizaciones de la red](/start-here/network-upgrades): cómo llegan a la red los cambios en las reglas de consenso.
- [Política monetaria de Zcash](/start-here/zcash-monetary-policy): la estructura de recompensas por bloque que Crosslink redistribuiría.

## Recursos

- [Enlace cruzado: Red de funciones incentivadas (Foro de la comunidad de Zcash)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink en Shielded Labs](https://shieldedlabs.net/crosslink/) y [Versiones de Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [El libro Crosslink](https://shieldedlabs.github.io/crosslink_book/)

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