<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Sincronización de billeteras

> La sincronización es la forma en que una billetera encuentra sus propios fondos protegidos. Es lenta porque Zcash no puede permitir que un servidor haga la búsqueda, así que cada billetera tiene que hacer parte del trabajo por su cuenta.

## En resumen

- Un servidor no puede consultar un saldo protegido como sí puede hacerlo con Bitcoin, porque las transacciones protegidas ocultan sus detalles.
- Las billeteras ligeras descargan bloques compactos pequeños de un servidor como lightwalletd y descifran localmente los datos pertinentes con sus claves.
- Descifrar y procesar esos bloques lleva tiempo, así que las billeteras usan estrategias más rápidas para que puedas gastar antes.
- La mayoría de estas estrategias intercambian memoria o potencia de procesamiento adicionales por velocidad.

## Por qué la sincronización es difícil

Zcash usa pruebas de conocimiento cero para ocultar los detalles de las transacciones a quienes no participan en ellas. Imagina la cadena como una enorme sala de correo llena de cajas cerradas con llave. Con una moneda transparente, el empleado puede leer las etiquetas y decirte cuáles son tus cajas. Con Zcash, las etiquetas están ocultas, así que tu billetera tiene que tomar sus claves y probar discretamente las cajas por su cuenta.

Una billetera ligera no almacena la cadena de bloques completa. Depende de un servidor, pero el servidor no puede ver los detalles de las transacciones, así que no puede responder «¿cuál es mi saldo?». Zcash resuelve esto dividiendo el trabajo:

1. **Bloques compactos.** Un servidor como lightwalletd toma datos de un nodo completo y conserva solo lo que una billetera necesita para identificar sus transacciones. Estos bloques compactos son mucho más pequeños que los bloques completos.
2. **Descifrado local.** La billetera descarga los bloques compactos e intenta descifrar cada salida protegida con sus propias claves. Las que se descifran son sus pagos. Esto se llama descifrado de prueba.
3. **Contabilidad local.** Para gastar una nota, la billetera también conserva un testigo: una prueba de que la nota está en el árbol de compromisos. Mantener los testigos actualizados es parte del trabajo de sincronización.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="A Merkle tree: eight transactions are hashed individually, then in pairs, up to a single root hash" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Incluso los bloques compactos tardan en procesarse, sobre todo cuando los bloques contienen muchas transacciones. Cada método de abajo es una manera distinta de reducir esa espera. Consulta [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes) para ver el lado del servidor.

## Resumen de los enfoques

| Enfoque | Idea principal | Dónde aparece | Estado |
|---|---|---|---|
| Escaneo no lineal y gastar antes de sincronizar | Escanear primero los rangos con mayor probabilidad de contener notas que se puedan gastar | SDK de Zcash Android (función inestable), [Sincronización de Pepper](/zcash-tech/pepper-sync) de Zingo | Sync está publicado; la función del SDK seguía en desarrollo según su README |
| Slipstream | Descarga paralela de bloques, un árbol de compromisos disperso y persistencia de escritura diferida | Publicado por Znewco, la empresa detrás de Zodl (AGPL-3.0) | Publicado; las pruebas de rendimiento son autodeclaradas |
| Warp Sync | Descifrado de prueba reimplementado, actualizaciones de testigos más económicas y un filtro de spam del lado del servidor | Ywallet y Zkool («Warp Sync 2») | Ywallet ya no se mantiene; las afirmaciones de Zkool son propias |
| Blaze Sync | Escanear hacia atrás desde el bloque más reciente y ejecutar las etapas de sincronización en paralelo | Zecwallet | Histórico: su mantenedor se retiró en 2022 |
| DAGSync | Seguir la cadena de gastos desde notas conocidas hacia notas actuales no gastadas | Propuesta de Jack Grigg (str4d), julio de 2022 | Propuesta; no se ha confirmado su implementación |
| Recuperación obliviosa | Obtener solo tus propios datos mientras se oculta qué solicitaste | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Investigación |
## Gasto antes de sincronizar y escaneo no lineal

El gasto antes de sincronizar te permite gastar fondos poco después de abrir la cartera, sin esperar a que se complete una sincronización. Funciona escaneando bloques en un orden no lineal. En lugar de procesar la cadena de más antigua a más reciente, la cartera escanea varios rangos y, por lo general, busca transacciones recientes mientras los bloques más antiguos todavía se descargan. Si encuentra una nota reciente sin gastar, esa nota se puede gastar de inmediato. El costo es un poco más de memoria y capacidad de procesamiento.

El README del SDK de Zcash Android incluye un algoritmo de «gasto antes de sincronizar» entre sus funciones inestables, indica que su procesador de bloques compactos maneja los bloques del servidor lightwalletd en un orden no lineal y señala que la función todavía está en desarrollo. El mismo README incluye un aviso de fin de soporte que nombra la versión 4.0.0 como la versión final del SDK, así que comprueba qué SDK usa tu cartera.

El [Sincronización de Pepper](/zcash-tech/pepper-sync) de Zingo es una implementación publicada de esta idea. Su crate asigna una prioridad a los rangos de bloques y escanea primero el de mayor prioridad; además, se puede pausar y reanudar.

## Slipstream

Slipstream es un motor de sincronización de código abierto para carteras ligeras de Zcash, escrito en Rust y mantenido por Znewco, Inc. (Zcash Open Development Lab) bajo la organización zodl-inc en GitHub. Deja la criptografía y la lógica de la cartera a los crates librustzcash sin modificar y se encarga de la orquestación: descarga paralela de bloques, un árbol de compromisos disperso, persistencia write-behind, seguimiento de la punta y política de transporte Tor. Su README afirma que produce la misma base de datos de cartera que la ruta de referencia.

El README incluye benchmarks de una cartera en cuatro dispositivos. En un MacBook Pro con chip M4, informa una sincronización de unos 20 segundos, frente a 22 minutos y 30 segundos con el SDK de referencia; en un iPad de 2016, informa 4 minutos y 43 segundos, frente a 1 hora y 4 minutos. Estas son mediciones del propio proyecto, no pruebas independientes, y dependen de la cartera y el dispositivo. El proyecto está bajo la licencia AGPL-3.0-only, y hay licencias comerciales disponibles.

Por separado, un boletín ZecHub del 25 de junio de 2026 informó que Zodl 3.6.0 sincroniza las carteras nuevas desde la punta actual de la cadena y omite el escaneo innecesario.
## Warp Sync

Warp es un motor de sincronización del desarrollador de Ywallet, Hanh, anunciado en acceso anticipado en el Zcash Community Forum el September 6, 2024, para reemplazar el motor de Ywallet. Según esas publicaciones, volvió a implementar el descifrado de prueba, dejó de enviar y calcular hashes de compromisos de notas no deseados solo para actualizar los testigos y usa un filtro de spam del lado del servidor que descarta las transacciones con más de 32 salidas. También divide los rangos de bloques pesados en secciones más pequeñas.

En una prueba del propio autor, sincronizó una billetera desde la activación de Sapling en unos 5 minutos en una Mac Air M1 con un servidor local, frente a 1 hora 26 minutos sin el filtro de spam. Un usuario del foro informó que tardó unos 8 minutos en un Intel i7 con un servidor remoto. En esa prueba, el filtro también descartó por error 7 transacciones, lo que demuestra el costo de filtrar. Estas cifras son del desarrollador y de un usuario, no de una prueba de rendimiento independiente. Consulta [hilo del foro](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) y [Sincronización Warp](https://ywallet.app/warp/).

> Ywallet ya no se mantiene y no se actualizará para Ironwood, así que no es una billetera que se deba instalar hoy. Su sucesora es Zkool, que se describe como sucesora de Ywallet y afirma que se sincroniza con «Warp Sync 2». Esa afirmación de velocidad es de los propios desarrolladores.

## Blaze Sync

Desarrollado por el equipo de Zecwallet, Blaze Sync escaneaba la cadena de bloques hacia atrás, empezando por el bloque más reciente. Esto permitía que la billetera encontrara las notas gastadas antes que las recibidas y pusiera a disposición las notas no gastadas sin esperar a que se completara toda la sincronización. También desacoplaba las etapas de sincronización (descarga de bloques, descifrado de prueba y actualización de testigos) y las ejecutaba en paralelo, lo que requería más memoria y CPU a cambio de velocidad. Esto es histórico: en May 2022, el mantenedor de Zecwallet anunció que se retiraría y dijo que la billetera quedaría obsoleta durante los seis meses siguientes si no se formaba un nuevo equipo ([hilo del foro](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). En June 2022 apareció una bifurcación comunitaria bajo la organización zingolabs.

## DAGSync

DAGSync es un algoritmo de sincronización de billeteras propuesto por Jack Grigg (str4d) el July 20, 2022. Las transacciones de una billetera forman un grafo acíclico dirigido (DAG): los fondos fluyen desde las transacciones de origen, pasan por los gastos y llegan a las notas no gastadas. En lugar de escanear la cadena de forma lineal, DAGSync sigue esa cadena de gastos desde las notas conocidas hacia las notas no gastadas actuales de la billetera, mediante descifrado dirigido. El objetivo es ofrecer antes un límite inferior del saldo que se pueda gastar y determinar el saldo completo más tarde. Cuando se publicó, la entrada decía que el equipo central de ECC estaba trabajando en implementarlo en las crates de Zcash Rust. La entrada no dice si llegó a publicarse, y esta página no pudo confirmarlo. Consulta [publicación original](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="A directed acyclic graph with five nodes, a to e, where arrows only point forward and never return to a node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>
## ¿Los bloques de 25 segundos ralentizan la sincronización?

NU7 redujo el tiempo objetivo por bloque de 75 a 25 segundos, por lo que las billeteras ven tres veces más bloques. Un análisis comparativo de la comunidad publicado para la propuesta de 25 segundos midió el tiempo de escaneo en el SDK Swift de Zodl (v0.18.1-beta) en un simulador de iPhone 17, usando un lightwalletd simulado con transacciones reales de la red principal. Con el mismo número de acciones de Orchard, triplicar el número de bloques añadió unos 18 milisegundos (aproximadamente un 2 %) al tiempo de escaneo, y el autor concluyó que el coste del escaneo depende del número de acciones y no del número de bloques. El autor coescribió la propuesta y realizó las pruebas en un simulador, no en hardware real, y no midió el tiempo de descarga, así que debe considerarse un resultado limitado ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Más allá de un escaneo más rápido

Un escaneo más rápido sigue implicando que la billetera procesa muchos datos. Hay dos líneas de trabajo que intentan evitarlo.

- **Recuperación oblivious.** Zcash Foundation ha estudiado [Recuperación de mensajes obliviosa (OMR)](https://zfnd.org/oblivious-message-retrieval/) para ver si podría resolver los recientes problemas de rendimiento que afectan a los usuarios de billeteras. [Recuperación de información privada](/zcash-tech/private-information-retrieval) permite que una billetera obtenga un elemento sin que el servidor sepa cuál.
- **Trasladar los detalles del pago fuera de la cadena.** [Proyecto Tachyon](/zcash-tech/project-tachyon) es una propuesta para dejar de usar la cadena de bloques para entregar secretos de pago, de modo que las billeteras no tengan que realizar descifrados de prueba. No está activa.

La publicación de Seguridad de Zcash sobre [mensajería privada escalable](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) plantea el mismo problema. Algunas billeteras también descargan todos los datos de memo excepto los que pertenecen a una dirección, lo que mejora la privacidad a costa de recursos adicionales.

## Errores comunes

- **Suponer que el servidor conoce tu saldo.** Solo entrega bloques compactos. Tu billetera los descifra e interpreta localmente con tus propias claves.
- **Detener la sincronización demasiado pronto.** Algunos métodos permiten disponer de fondos recientes para gastar antes de que termine la sincronización, pero el historial y las notas más antiguos podrían seguir procesándose.
- **Comparar la sincronización de Zcash con la sincronización de una cadena transparente.** Una ruta más lenta puede ser el coste de preservar la privacidad. La billetera realiza el trabajo que un servidor de monedas públicas haría leyendo tu cuenta de forma abierta.

## Preguntas frecuentes

<FaqItem q="Why does my wallet take so long to sync?">

La billetera tiene que intentar descifrar por sí misma las salidas protegidas, y el esfuerzo depende del tamaño de la cadena, no de cuántos pagos hayas recibido. Una billetera que ha estado cerrada durante un tiempo tiene más que ponerse al día.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

No. El servidor envía bloques compactos y no ve qué salidas se descifran para ti. Lo que un servidor de billetera ligera aún puede observar se explica en la página [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

En las billeteras que escanean de forma no lineal, sí, en el caso de las notas que la billetera ya ha encontrado. El historial más antiguo podría seguir cargándose.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Varios equipos están trabajando en ello y algunos publican análisis comparativos, pero esas cifras proceden de los propios proyectos. Los enfoques que evitan por completo el escaneo, como la recuperación oblivious y Tachyon, son investigaciones o propuestas y no están activos.

</FaqItem>
## Páginas relacionadas

- [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes) - la infraestructura de lightwalletd de la que dependen las billeteras ligeras
- [Claves de visualización](/zcash-tech/viewing-keys) - las claves que usan las billeteras para detectar y descifrar sus propias notas
- [Sincronización de Pepper](/zcash-tech/pepper-sync) - el motor de sincronización de Zingo, con escaneo no lineal
- [Recuperación de información privada](/zcash-tech/private-information-retrieval) - obtener datos sin revelar qué solicitaste
- [Proyecto Tachyon](/zcash-tech/project-tachyon) - una propuesta para eliminar el descifrado de prueba
- [FROST](/zcash-tech/frost) - autoridad de firma distribuida para ZEC blindado

## Recursos

- [Slipstream en GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: Monederos de Zcash que tienen en cuenta el grafo](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Recuperación de mensajes obliviosa](https://zfnd.org/oblivious-message-retrieval/)
- [El dinero privado escalable necesita mensajería privada escalable](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)