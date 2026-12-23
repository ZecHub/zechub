# Cómo está organizado Zcash


## En resumen

- Zcash no lo construye una sola empresa, sino muchas organizaciones independientes, cada una responsable de una parte distinta del trabajo
- Durante la mayor parte de su historia, dos organizaciones lideraron el desarrollo: Electric Coin Company y Zcash Foundation
- En enero de 2026, todo el equipo de Electric Coin Company dimitió tras una disputa de gobernanza, y el ecosistema se reorganizó en varios equipos independientes
- Hoy, distintos grupos se encargan del protocolo, el software de nodo, las billeteras, la investigación, la escalabilidad y la financiación
- Ninguna organización controla Zcash; la red es de código abierto y no requiere permisos, y siguió funcionando con normalidad durante todos los cambios

## A quién va dirigido

- A quienes recién empiezan y quieren entender quién construye y mantiene realmente Zcash
- A cualquiera que no tenga claro qué significan los numerosos nombres de organizaciones del ecosistema
- A quienes contribuyen y están decidiendo con quién colaborar o dónde presentar una propuesta

## Por qué es importante

Entender la estructura facilita todo lo demás. Te indica quién mantiene el código del que dependes, a quién acudir para solicitar una subvención y quién es responsable de la parte de la red que te interesa. También revela una de las fortalezas discretas de Zcash: como el trabajo se distribuye entre grupos independientes, ningún punto único de falla puede hacerse con el control del proyecto ni paralizarlo.

Esta página es un mapa. Para cada organización que ya tiene una página completa en esta wiki, encontrarás una breve nota y un enlace para leer más, en lugar de repetir lo que allí se explica.

## Cómo funcionaba antes

Durante la mayor parte de la historia de Zcash, dos organizaciones lideraron el camino.

La Electric Coin Company lanzó Zcash en 2016 y empleó a gran parte del equipo de desarrollo central. Su supervisión estaba a cargo de Bootstrap, una junta directiva sin fines de lucro creada para apoyar a Zcash. La Zcash Foundation trabajó junto a ella como una organización independiente sin fines de lucro, centrada en la custodia del protocolo y en desarrollar un nodo independiente. Ambas se financiaban principalmente con una parte de la recompensa de bloque reservada para el desarrollo.

Esta estructura de dos pilares se mantuvo durante años, pero dependía de esa financiación compartida y de que las dos organizaciones se mantuvieran alineadas. A medida que evolucionó la financiación original del desarrollo y su futuro a largo plazo se volvió menos seguro, se hizo más apremiante la cuestión de cómo pagar el trabajo continuo. Esa cuestión de financiación subyace a muchos de los cambios posteriores y explica, en parte, por qué algunos equipos ahora recaudan capital externo mientras que otros dependen de subvenciones.
## La reorganización de 2026

En enero de 2026, la estructura cambió drásticamente. El 7 de enero, Electric Coin Company, director ejecutivo, Josh Swihart anunció en X que todo el equipo de la empresa había renunciado.

Bootstrap era una organización sin fines de lucro creada en 2020 para gobernar Electric Coin Company, que se había convertido en una filial de su propiedad absoluta. El desacuerdo entre el equipo de la empresa y esta junta se fue intensificando con el tiempo y abordó varios temas, entre ellos el rumbo de la organización, cómo debía financiarse el desarrollo y el futuro de la billetera Zashi, que el equipo quería trasladar a una empresa privada para captar capital externo. Swihart describió la salida como un despido constructivo, un término jurídico que significa que las condiciones se modificaron de manera tan drástica que, en la práctica, se obligó a los empleados a renunciar; también afirmó que la mayoría de la junta se había alejado de la misión de Zcash.

Para ser justos, también importa la versión de la otra parte. Bootstrap presentó el conflicto como una cuestión de gobernanza y cumplimiento de las leyes aplicables a las organizaciones sin fines de lucro. El fundador de Zcash, Zooko Wilcox, defendió públicamente a los miembros de la junta mencionados en la disputa. Dijo que había trabajado con ellos durante muchos años y que los consideraba personas de gran integridad, a la vez que dejó claro que no tomaba partido en el desacuerdo en sí.

Hubo dos cosas que no estuvieron en disputa. Ninguna de las partes alegó que se hubiera cometido algún delito, así que se trató de un desacuerdo corporativo y de gobernanza, no de un caso legal. Además, la red Zcash no se vio afectada: siguió siendo de código abierto, sin permisos, segura y totalmente operativa durante todo el proceso. Tanto Swihart como Wilcox recalcaron este punto a los usuarios.

Lo que siguió fue una reorganización, no un colapso. Más adelante, en 2026, el antiguo equipo de la empresa fundó ZODL; por separado, tres exmiembros de la junta de Bootstrap fundaron Sovright. El desarrollo adoptó una estructura más distribuida, con varios equipos independientes.

Las declaraciones descritas aquí se publicaron en X el 7 de enero de 2026, por Josh Swihart (@jswihart) y Zooko Wilcox (@zooko); las publicaciones originales se pueden leer en su totalidad.

## Quién desarrolla Zcash ahora

Hoy el trabajo se distribuye entre organizaciones independientes, cada una a cargo de un área bien definida.

### Las dos organizaciones surgidas de la división de 2026

<div className="hidden md:block">

| Organization | What it does | Read more |
| --- | --- | --- |
| **ZODL** | The Zcash Open Development Lab, formed by the former Electric Coin Company team and led by Josh Swihart. It raised more than twenty five million dollars from outside investors and works on core protocol development, including the Halo 2 proving system that powers Zcash's newest shielded transactions, and on the ZODL wallet, a shielded by default mobile wallet formerly called Zashi. | 0 |
| **Sovright** | A nonprofit formed by three former Bootstrap board members. It focuses on tools and support for the ecosystem, and built Argos, a tool to help early users recover funds stranded in an old, unmaintained wallet. | 1 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**ZODL**

The Zcash Open Development Lab, formed by the former Electric Coin Company team and led by Josh Swihart. It raised more than twenty five million dollars from outside investors and works on core protocol development, including the Halo 2 proving system that powers Zcash's newest shielded transactions, and on the ZODL wallet, a shielded by default mobile wallet formerly called Zashi.

2

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Sovright**

A nonprofit formed by three former Bootstrap board members. It focuses on tools and support for the ecosystem, and built Argos, a tool to help early users recover funds stranded in an old, unmaintained wallet.

3

</div>

</div>

### Gestión del Protocolo, investigación y software de nodos

<div className="hidden md:block">

| Organization | What it does | Read more |
| --- | --- | --- |
| **Zcash Foundation** | Maintains Zebra, the Rust node that becomes the network's primary node as the older zcashd client is retired. It also stewards the Zcash GitHub organization, the z.cash website, and the main Zcash account on X, and partners with ZecHub to help manage some of those assets. | 4 |
| **Shielded Labs** | An independent, donation-funded nonprofit based in Switzerland. It focuses on research and long term sustainability, including the network sustainability mechanism that funds future development and the Crosslink work on adding proof of stake finality to Zcash, and it funded the security audit that discovered the Orchard pool vulnerability in 2026. | 5 |
| **Electric Coin Company** | Remains part of the history as the organization that created and launched Zcash in 2016. | 6 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Zcash Foundation**

Maintains Zebra, the Rust node that becomes the network's primary node as the older zcashd client is retired. It also stewards the Zcash GitHub organization, the z.cash website, and the main Zcash account on X, and partners with ZecHub to help manage some of those assets.

7

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Shielded Labs**

An independent, donation-funded nonprofit based in Switzerland. It focuses on research and long term sustainability, including the network sustainability mechanism that funds future development and the Crosslink work on adding proof of stake finality to Zcash, and it funded the security audit that discovered the Orchard pool vulnerability in 2026.

8

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Electric Coin Company**

Remains part of the history as the organization that created and launched Zcash in 2016.

9

</div>

</div>

### Escalabilidad y criptografía

<div className="hidden md:block">

| Organization | What it does | Read more |
| --- | --- | --- |
| **Project Tachyon** | A scaling effort led by cryptographer Sean Bowe. It proposes a new way for wallets to sync with the blockchain, called oblivious synchronization, that shrinks transactions and, as a side effect, moves Zcash toward post-quantum privacy. | 10 |
| **Valar Group** | A cryptography research and engineering lab working on the Zcash protocol for private, post-quantum digital cash at scale. It collaborates closely with Project Tachyon on the scaling and quantum work. | 11 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Project Tachyon**

A scaling effort led by cryptographer Sean Bowe. It proposes a new way for wallets to sync with the blockchain, called oblivious synchronization, that shrinks transactions and, as a side effect, moves Zcash toward post-quantum privacy.

12

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Valar Group**

A cryptography research and engineering lab working on the Zcash protocol for private, post-quantum digital cash at scale. It collaborates closely with Project Tachyon on the scaling and quantum work.

13

</div>

</div>

### Organizaciones regionales y comunitarias

<div className="hidden md:block">

| Organization | What it does | Read more |
| --- | --- | --- |
| **Obscura Labs** | An independent organization registered in Nigeria, focused on Africa and emerging markets, building infrastructure and adoption pathways. | 14 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Obscura Labs**

An independent organization registered in Nigeria, focused on Africa and emerging markets, building infrastructure and adoption pathways.

15

</div>

</div>

### Educación

<div className="hidden md:block">

| Organization | What it does | Read more |
| --- | --- | --- |
| **ZecHub** | A decentralized education hub for Zcash. Community members work together to create, validate, and promote content that helps people understand the ecosystem and learn how to participate, through tutorials, wiki documentation, a podcast, and a weekly newsletter. The wiki you are reading now is part of ZecHub, and the Zcash Foundation partners with it to help manage some community resources. | 16 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**ZecHub**

A decentralized education hub for Zcash. Community members work together to create, validate, and promote content that helps people understand the ecosystem and learn how to participate, through tutorials, wiki documentation, a podcast, and a weekly newsletter. The wiki you are reading now is part of ZecHub, and the Zcash Foundation partners with it to help manage some community resources.

17

</div>

</div>

### Financiamiento

<div className="hidden md:block">

| Organization | What it does | Read more |
| --- | --- | --- |
| **Zcash Community Grants** | Funds independent contributors and community projects from a portion of the block reward, spreading work across many teams beyond the core organizations. | 18 |
| **Financial Privacy Foundation** | Supports the Zcash ecosystem and community projects. | 19 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Zcash Community Grants**

Funds independent contributors and community projects from a portion of the block reward, spreading work across many teams beyond the core organizations.

20

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Financial Privacy Foundation**

Supports the Zcash ecosystem and community projects.

21

</div>

</div>

Todas estas organizaciones mantienen repositorios de código abierto, por lo que cualquiera puede leer, revisar y aprovechar su trabajo. Y las organizaciones no son toda la historia. Muchas contribuciones importantes provienen de personas y empresas contratadas que reciben financiamiento mediante subvenciones, no solo de las organizaciones principales. Junto a ellas están los equipos de billeteras, las comunidades regionales, los desarrolladores independientes y los inversores que poseen y respaldan ZEC sin desarrollar el protocolo. La lista anterior es la columna vertebral, no el panorama completo.
## Por dónde empezar como recién llegado

La organización que te interese depende de lo que quieras hacer.

<div className="hidden md:block">

| If you want to… | Look to |
| --- | --- |
| To use Zcash, you want a wallet | ZODL and its wallet are a natural starting point |
| To run a node or understand the network software | The Zcash Foundation and its Zebra node |
| To fund a project or contribute paid work | Zcash Community Grants |
| To follow research and the future of the protocol | Shielded Labs, Project Tachyon, and the Valar Group |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**To use Zcash, you want a wallet**

ZODL and its wallet are a natural starting point.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**To run a node or understand the network software**

The Zcash Foundation and its Zebra node.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**To fund a project or contribute paid work**

Zcash Community Grants.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**To follow research and the future of the protocol**

Shielded Labs, Project Tachyon, and the Valar Group.

</div>

</div>

## Sigue aprendiendo

Esta wiki existe para ayudarte a profundizar, así que el mejor paso siguiente es seguir leyéndola. Algunos buenos temas para que un recién llegado continúe:

- [Qué son ZEC y Zcash](/start-here/what-is-zec-and-zcash) para conocer los conceptos básicos de la red y la moneda
- [Guía para nuevos usuarios](/start-here/new-user-guide) para una primera guía sobre cómo usar Zcash
- [Pools blindados](/using-zcash/shielded-pools) para saber cómo Zcash mantiene privadas las transacciones
- [El torniquete](/zcash-tech/the-turnstile) para saber cómo se puede verificar la oferta de monedas
- [Ironwood](/zcash-tech/ironwood) para conocer el pool protegido al que está migrando la red
- [Actualizaciones de la red](/start-here/network-upgrades) para saber cómo cambia Zcash con el tiempo
- [zk-SNARKs](/zcash-tech/zk-snarks) para conocer la criptografía que sustenta la privacidad

Cada página enlaza a otras, así que puedes seguir el hilo hasta donde quieras.

## Ideas equivocadas comunes

- Zcash no es propiedad ni está bajo el control de una sola empresa; ninguna organización puede cambiar o detener la red por sí sola
- La disputa de 2026 no afectó a la red, los fondos ni la privacidad; fue un desacuerdo organizativo, y el protocolo funcionó con normalidad durante todo ese tiempo
- La salida del equipo de Electric Coin Company no puso fin a Zcash; el trabajo pasó a nuevas organizaciones independientes
- Contar con muchas organizaciones es una fortaleza, no una debilidad: elimina puntos únicos de fallo y mantiene la resiliencia del proyecto
- Tener o promover ZEC no es lo mismo que desarrollar Zcash; los inversores y promotores forman parte de la comunidad, pero son distintos de los equipos que desarrollan el protocolo