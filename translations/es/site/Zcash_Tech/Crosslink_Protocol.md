<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Protocolo Crosslink

Crosslink es un diseño propuesto para la siguiente etapa del consenso de Zcash: un híbrido de Prueba de Trabajo (PoW) y Prueba de Participación (PoS). Los mineros siguen produciendo bloques, y un grupo de validadores con fondos en staking añade una segunda capa que vuelve definitivos los bloques. Está desarrollado por Shielded Labs.

> **Estado:** Crosslink es una propuesta. No está activo en la mainnet de Zcash y primero tendría que pasar por el proceso estándar de gobernanza de Zcash. Actualmente funciona en Shielded Labs Feature Net, una red de pruebas pública.

## De un vistazo

| | |
|---|---|
| **Qué es** | Un diseño híbrido PoW/PoS que combina PoW con un protocolo de Tolerancia a Fallos Bizantinos (BFT) |
| **Garantía principal** | Finalidad garantizada siempre que PoW o PoS siga siendo seguro |
| **Dos libros mayores** | Un libro mayor finalizado (`LOG_fin`) y un libro mayor de menor latencia (`LOG_ba`) |
| **Mecanismo de seguridad** | El Modo de seguridad pausa la actividad económica si la finalidad se retrasa demasiado |
| **Reparto de recompensas (propuesta actual)** | 40% para mineros / 40% para PoS (36% para stakers, 4% para finalizadores) / 20% para el Dev Fund |
| **Quién lo desarrolla** | Shielded Labs, con socios como ZODL |
| **Dónde funciona** | La Crosslink Feature Net (red de pruebas) |

## Por qué un diseño híbrido

- **Menor dependencia del hardware de minado.** El staking permite que más poseedores de monedas ayuden a proteger la red, en lugar de depender solo de operadores de ASIC especializados.
- **Mayor seguridad.** Los validadores con fondos en staking añaden protección contra reorganizaciones de la cadena y ataques del 51%.
- **Menor consumo energético.** Parte de la seguridad pasa de la computación al stake.
- **Un camino gradual.** Un híbrido es un primer paso hacia PoS puro. Permite que el minado y el staking coexistan, y limita el riesgo mientras crecen el stake de los validadores y la confianza. Ethereum ha aplicado un enfoque similar en producción.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Cómo funciona

Crosslink ofrece a Zcash dos vistas de la misma cadena:

- **Libro mayor finalizado (`LOG_fin`).** Una vez que un bloque está en él, no se revertirá, siempre que el protocolo BFT o la cadena PoW siga siendo seguro. Sigue funcionando incluso con particiones de red, con una latencia ligeramente superior al doble de la blockchain actual de Zcash para confirmaciones equivalentes.
- **Libro mayor de menor latencia (`LOG_ba`).** La vista rápida. Extiende el libro mayor finalizado en no más de *L* bloques, y su seguridad y latencia no son peores que las de Zcash actualmente. En el diseño simplificado Crosslink 2* es una cadena PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizadores.** Los validadores llamados finalizadores validan definitivamente bloques según el ZEC en staking. Los stakers delegan monedas a un finalizador, y los finalizadores con más stake votan para finalizar bloques. Los documentos antiguos los llaman notarios. Las primeras fases usan un conjunto fijo y las posteriores los eligen según el stake.

**Crosslink 2.** Este diseño simplificado unifica a los proponentes BFT con los mineros. Esto implica menos cambios estructurales y permite una capa BFT «simulada», lo que facilita crear prototipos y realizar el despliegue.

### Modo de seguridad

Si el libro mayor finalizado se retrasa respecto al libro mayor de menor latencia en más de *L* bloques, Crosslink entra en **Modo de seguridad**. La producción de bloques PoW continúa, por lo que se mantiene la seguridad básica, pero la actividad económica se pausa hasta que la finalidad se ponga al día. Esto evita que el libro mayor rápido avance mucho más que lo definitivo y permite recuperarse de eventos excepcionales, como un ataque importante.

## Una analogía

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Un servicio de paquetería emite dos documentos para una entrega. El **escaneo de seguimiento** aparece rápidamente y se corrige de vez en cuando. El **acuse de recibo firmado** llega más tarde, pero una vez que existe nadie lo cuestiona. El libro mayor de menor latencia es el escaneo y el libro mayor finalizado es el recibo. El Modo de seguridad es el depósito que se niega a pagar basándose solo en escaneos mientras han dejado de llegar recibos firmados.

## Situación de Crosslink

Crosslink sigue siendo una propuesta. Las FAQ de Shielded Labs [Crosslink](https://shieldedlabs.net/crosslink-faq/) dicen que «tendría que pasar por el proceso estándar de gobernanza de Zcash» antes de poder activarse en la mainnet.

Lo que existe actualmente es la **Feature Net**: una red de pruebas gestionada por Shielded Labs, con su propia moneda de prueba, cTAZ, donde cualquiera puede minar, hacer staking y ejecutar un finalizador. [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), publicada el 1 de octubre de 2026, comenzó como prueba de trabajo simple y activó Crosslink por etapas: staking desde el bloque 20.736, el primer listado de finalizadores tomado en el bloque 34.560 y finalidad BFT desde el bloque 36.288. Las versiones posteriores actualizan la misma red: [version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) a la altura PoW 55.296, [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 de noviembre de 2026) a la altura 165.000 y [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 de noviembre de 2026) en el bloque 189.000. Las versiones [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 de noviembre), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 de diciembre), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 de diciembre) y [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 de diciembre de 2026) siguieron en la misma red sin nuevas alturas de actualización, y cada una podía comunicarse con nodos de la versión anterior. La versión 22 actualiza la base de datos del nodo la primera vez que se inicia, así que haz una copia de seguridad antes de actualizar. Se detiene en el bloque 342.376, alrededor del 7 de enero de 2027. Desde [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), cada versión deja de funcionar dos semanas después de su lanzamiento, así que utiliza siempre la [última versión](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Algunas cosas de esta página han cambiado desde que se escribió:

- **El rol llamado notario aquí se llama finalizador** en el software y las notas de lanzamiento de Shielded Labs. Los stakers delegan monedas a un finalizador, y los finalizadores con más stake votan para finalizar bloques.
- **El código se ha trasladado.** El repositorio zebra-crosslink se retiró el 12 de noviembre de 2026. Las versiones de Feature Net proceden de [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), y el diseño se documenta en el libro [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **El staking usa el pool Ironwood.** Las FAQ de [Crosslink](https://shieldedlabs.net/crosslink-faq/) todavía dicen que los poseedores hacen staking desde Orchard, pero Orchard ha sido solo de gasto desde que se activó [Ironwood](/zcash-tech/ironwood), y Shielded Labs ha confirmado que el staking ahora se realiza desde Ironwood. Los stakers revelan únicamente el tamaño de su stake, redondeado a potencias de 10.
- **El reparto de recompensas está fijado en la propuesta actual,** no se introduce gradualmente con el tiempo: 40% para los mineros, 40% para recompensas de prueba de participación (dividido 90/10 entre stakers y finalizadores, es decir, 36% y 4%) y 20% para el Dev Fund. No se crean monedas nuevas.
- **El momento de la finalidad no está decidido.** Algo como 10 bloques es un ejemplo razonable, pero Shielded Labs no se ha comprometido con una cifra. Crosslink se construye primero como mecanismo de seguridad; una finalidad más rápida es bienvenida, pero secundaria.
- **Los usuarios gestionan a los finalizadores que se comportan indebidamente.** El diseño depende del slashing activado por los usuarios: estos pueden coordinar un hard fork que queme todo el stake delegado a un finalizador que se comporte indebidamente, por lo que los stakers comparten la responsabilidad por el finalizador que eligen. Shielded Labs ha diseñado una función en su software para facilitar esa coordinación.

Estos puntos se comprobaron con Shielded Labs en diciembre de 2026 y también se tratan en [una explicación en el foro revisada por Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102).

Para probarlo, sigue la guía [Crosslink Feature Net](/guides/crosslink-feature-net). Para observar la red sin ejecutar nada, abre la pestaña Crosslink en [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## Qué significa para los mineros

Según la propuesta actual, los mineros recibirían el 40% de cada recompensa de bloque, mientras que otro 40% se destinaría a recompensas de prueba de participación (36% para stakers, 4% para finalizadores) y el 20% al Dev Fund. Las recompensas proceden de la emisión existente, por lo que el límite de 21 millones no cambia. Los mineros siguen produciendo bloques. Cualquiera, incluidos los mineros, también puede hacer staking de ZEC o ejecutar un finalizador. PoW no desaparece: incluso en el Modo de seguridad, el minado continúa.

## Errores comunes

- **Tratarlo como activo.** Es una propuesta con una red de pruebas, no una regla de la mainnet.
- **Suponer que PoS reemplaza al minado.** Es un híbrido. La producción de bloques PoW continúa junto con la validación mediante staking.
- **Interpretar la finalidad como una confirmación más rápida.** La finalidad añade seguridad contra reversiones, no velocidad. El libro mayor de menor latencia es la vista rápida.
- **Confundir los dos libros mayores.** `LOG_ba` no es una cadena independiente: extiende el libro mayor finalizado como máximo *L* bloques.

## Páginas relacionadas

- [Crosslink Feature Net](/guides/crosslink-feature-net): instala la aplicación de escritorio, haz staking con un finalizador y consulta tu posición.
- [Zebra Nodo completo](/zcash-tech/zebra-full-node): el cliente en el que se planea integrar Crosslink 2*.
- [Nodos completos](/zcash-tech/full-nodes): cómo validan los nodos las reglas de consenso actualmente.
- [Actualizaciones de red](/start-here/network-upgrades): cómo los cambios en las reglas de consenso llegan a la red.
- [Zcash Política monetaria](/start-here/zcash-monetary-policy): la estructura de recompensas de bloque que Crosslink redistribuiría.

## Recursos

- [Crosslink: Feature Net incentivado (foro comunitario de Zcash)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink en Shielded Labs](https://shieldedlabs.net/crosslink/) y las versiones [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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
