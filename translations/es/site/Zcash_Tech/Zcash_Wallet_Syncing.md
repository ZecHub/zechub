<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Sincronización de billeteras de Zcash

> La sincronización permite que una billetera encuentre sus propios fondos blindados. Es lenta porque Zcash no puede dejar que un servidor haga la búsqueda, así que cada billetera tiene que hacer parte del trabajo por su cuenta.

## En resumen

- Un servidor no puede consultar un saldo blindado como lo hace con Bitcoin, porque las transacciones blindadas ocultan sus detalles.
- Las billeteras ligeras descargan bloques compactos pequeños de un servidor como lightwalletd y descifran localmente los datos pertinentes con sus claves.
- Descifrar y procesar esos bloques lleva tiempo, así que las billeteras usan estrategias más rápidas para que puedas gastar antes.
- La mayoría de estas estrategias intercambian memoria o capacidad de procesamiento adicional por velocidad.

## Por qué es difícil sincronizar

Zcash usa pruebas zero-knowledge para ocultar los detalles de las transacciones a quienes no participan en ellas. Imagina la red como una enorme sala de correo llena de cajas cerradas. Con una moneda transparente, el empleado puede leer las etiquetas y decirte cuáles cajas son tuyas. Con Zcash, las etiquetas están ocultas, así que tu billetera tiene que tomar sus claves y probar discretamente las cajas por su cuenta.

Una billetera ligera no almacena toda la blockchain. Depende de un servidor, pero este no puede ver los detalles de las transacciones, así que no puede responder «¿cuál es mi saldo?». Zcash resuelve esto dividiendo el trabajo:

1. **Bloques compactos.** Un servidor como lightwalletd toma datos de un nodo completo y conserva solo lo que una billetera necesita para identificar sus transacciones. Estos bloques compactos son mucho más pequeños que los bloques completos.
2. **Descifrado local.** La billetera descarga los bloques compactos e intenta descifrar cada salida blindada con sus propias claves. Las que se descifran son sus pagos. Esto se llama descifrado de prueba.
3. **Contabilidad local.** Para gastar una nota, la billetera también conserva un testigo, una prueba de que la nota está en el árbol de compromisos. Mantener los testigos actualizados forma parte del trabajo de sincronización.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Un árbol Merkle: ocho transacciones se hashean individualmente y luego de dos en dos, hasta llegar a un único hash raíz" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Incluso los bloques compactos llevan tiempo para procesarse, sobre todo cuando contienen muchas transacciones. Cada método que se describe a continuación ofrece una forma distinta de reducir esa espera. Consulta [Nodos Lightwallet](/zcash-tech/lightwallet-nodes) para conocer el lado del servidor.

## Resumen de los enfoques

| Enfoque | Idea principal | Dónde aparece | Estado |
|---|---|---|---|
| Exploración no lineal y gasto antes de sincronizar | Explorar primero los rangos con mayor probabilidad de contener notas que se puedan gastar | Zcash Android SDK (función inestable), Zingo's [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync está publicado; según su README, la función del SDK seguía en desarrollo |
| Slipstream | Descarga paralela de bloques, árbol de compromisos disperso y persistencia diferida | Publicado por Znewco, la empresa detrás de Zodl (AGPL-3.0) | Publicado; las pruebas de rendimiento son autoinformadas |
| Warp Sync | Descifrado de prueba reimplementado, actualizaciones de testigos más económicas y filtro de spam del lado del servidor | Ywallet y Zkool («Warp Sync 2») | Ywallet ya no recibe mantenimiento; las afirmaciones de Zkool son propias |
| Blaze Sync | Explorar hacia atrás desde el bloque más reciente y ejecutar las etapas de sincronización en paralelo | Zecwallet | Histórico: su responsable dejó el proyecto en 2022 |
| DAGSync | Seguir la cadena de gastos desde notas conocidas hasta las notas sin gastar actuales | Propuesta de Jack Grigg (str4d), julio de 2022 | Propuesta; no se ha confirmado su lanzamiento |
| Recuperación no observable | Obtener solo tus propios datos y ocultar qué solicitaste | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Investigación |

## Gasto antes de sincronizar y exploración no lineal

El gasto antes de sincronizar permite gastar fondos poco después de abrir la billetera, sin esperar a que termine una sincronización completa. Funciona al explorar los bloques en un orden no lineal. En lugar de procesar la red desde el bloque más antiguo hasta el más reciente, la billetera explora varios rangos; por lo general, busca transacciones recientes mientras se siguen descargando los bloques más antiguos. Si encuentra una nota reciente sin gastar, puedes gastarla de inmediato. El costo es un poco más de memoria y capacidad de procesamiento.

El README del SDK Zcash Android incluye un algoritmo «Gasto antes de sincronizar» entre sus funciones inestables, indica que su procesador de bloques compactos procesa bloques del servidor lightwalletd en orden no lineal y dice que la función aún está en desarrollo. El mismo README incluye un aviso de fin de soporte que identifica la versión 4.0.0 como la versión final del SDK, así que comprueba qué SDK usa tu billetera.

Zingo's [Pepper Sync](/zcash-tech/pepper-sync) es una implementación publicada de esta idea. Su paquete asigna prioridades a los rangos de bloques y explora primero los de mayor prioridad; además, permite pausar y reanudar el proceso.

## Slipstream

Slipstream es un motor de sincronización de código abierto para billeteras ligeras Zcash, escrito en Rust y mantenido por Znewco, Inc. (Zcash Open Development Lab) en la organización zodl-inc de GitHub. Deja la criptografía y la lógica de la billetera a los paquetes librustzcash sin modificar y se encarga de la coordinación: descarga paralela de bloques, árbol de compromisos disperso, persistencia diferida, seguimiento de la punta y política de transporte Tor. Su README indica que genera la misma base de datos de billetera que la ruta de referencia.

El README incluye pruebas de rendimiento de una billetera en cuatro dispositivos. En una MacBook Pro con chip M4, informa una sincronización de unos 20 segundos, frente a los 22 minutos y 30 segundos del SDK de referencia; en un iPad de 2016, informa 4 minutos y 43 segundos, frente a 1 hora y 4 minutos. Son mediciones del propio proyecto, no pruebas independientes, y dependen de la billetera y el dispositivo. El proyecto tiene licencia AGPL-3.0-only y ofrece licencias comerciales.

Por separado, un boletín ZecHub del 25 de junio de 2026 informó que Zodl 3.6.0 sincroniza las billeteras nuevas desde la punta actual de la red y omite la exploración innecesaria.

## Warp Sync

Warp es un motor de sincronización del desarrollador de Ywallet, Hanh. Se anunció en acceso anticipado en el foro comunitario Zcash el 6 de septiembre de 2024 para reemplazar el motor de Ywallet. Según esas publicaciones, reimplementó el descifrado de prueba, dejó de enviar y hashear compromisos de notas basura solo para actualizar los testigos y usa un filtro de spam del lado del servidor que descarta transacciones con más de 32 salidas. También divide los rangos de bloques extensos en secciones más pequeñas.

En la prueba del propio autor, sincronizó una billetera desde la activación de Sapling en unos 5 minutos en una Mac Air M1 con un servidor local, frente a 1 hora y 26 minutos sin el filtro de spam. Un usuario del foro informó que tardó unos 8 minutos en una Intel i7 con un servidor remoto. En esa prueba, el filtro también descartó por error 7 transacciones, lo que muestra el costo de filtrar. Estas cifras son del desarrollador y de un usuario; no son pruebas de rendimiento independientes. Consulta el [hilo del foro](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) y [Warp Sync](https://ywallet.app/warp/).

> Ywallet ya no recibe mantenimiento y no se actualizará para Ironwood, así que no es una billetera para instalar hoy. Su sucesor es Zkool, que se describe como sucesor de Ywallet y dice sincronizar con «Warp Sync 2». Esa afirmación sobre la velocidad proviene de sus desarrolladores.

## Blaze Sync

Desarrollado por el equipo de Zecwallet, Blaze Sync exploraba la blockchain hacia atrás, empezando por el bloque más reciente. Así, la billetera podía encontrar las notas gastadas antes que las recibidas y habilitar para gastar las notas sin gastar sin esperar a que terminara la sincronización completa. También desacoplaba las etapas de sincronización (descarga de bloques, descifrado de prueba y actualización de testigos) y las ejecutaba en paralelo, lo que requería más memoria y CPU a cambio de velocidad. Es una solución histórica: en mayo de 2022, el responsable de Zecwallet anunció que dejaría el proyecto y dijo que la billetera quedaría obsoleta durante los seis meses siguientes si ningún equipo nuevo se hacía cargo ([hilo del foro](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). En junio de 2022 apareció un fork comunitario en la organización zingolabs.

## DAGSync

DAGSync es un algoritmo de sincronización de billeteras propuesto por Jack Grigg (str4d) el 20 de julio de 2022. Las transacciones de una billetera forman un grafo acíclico dirigido (DAG): los fondos fluyen desde las transacciones de origen, pasan por los gastos y llegan a las notas sin gastar. En lugar de explorar la red de forma lineal, DAGSync sigue esa cadena de gastos desde las notas conocidas hasta las notas sin gastar actuales de la billetera, mediante el descifrado dirigido. El objetivo es ofrecer antes un límite inferior del saldo que se pueda gastar y completar el saldo más adelante. Cuando se publicó, la entrada indicaba que el equipo central de ECC trabajaba en implementarlo en los paquetes Zcash Rust. La entrada no dice si se lanzó, y esta página no pudo confirmarlo. Consulta la [entrada original](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Un grafo acíclico dirigido con cinco nodos, de la a a la e, cuyas flechas solo apuntan hacia adelante y nunca regresan a un nodo" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## ¿Los bloques de 25 segundos ralentizan la sincronización?

NU7 redujo el tiempo objetivo por bloque de 75 a 25 segundos, así que las billeteras ven tres veces más bloques. Una prueba comunitaria publicada para la propuesta de 25 segundos midió el tiempo de exploración con el SDK Swift de Zodl (v0.18.1-beta) en un simulador de iPhone 17, usando un lightwalletd simulado con transacciones reales de la red principal. Con la misma cantidad de acciones Orchard, triplicar la cantidad de bloques aumentó el tiempo de exploración en unos 18 milisegundos (aproximadamente un 2 %), y el autor concluyó que el costo de exploración depende de la cantidad de acciones, no de la cantidad de bloques. El autor coescribió la propuesta, hizo la prueba en un simulador y no en un dispositivo real, y no midió el tiempo de descarga, así que considera este un resultado limitado ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Más allá de una exploración más rápida

Una exploración más rápida sigue haciendo que la billetera procese muchos datos. Hay dos líneas de trabajo que intentan evitarlo.

- **Recuperación no observable.** Zcash Foundation ha estudiado [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) para determinar si podría resolver los problemas de rendimiento recientes que afectan a los usuarios de billeteras. [La recuperación privada de información](/zcash-tech/private-information-retrieval) permite que una billetera obtenga un elemento sin que el servidor sepa cuál.
- **Trasladar los detalles del pago fuera de la red.** [El proyecto Tachyon](/zcash-tech/project-tachyon) es una propuesta para dejar de usar la blockchain para entregar secretos de pago, de modo que las billeteras no tengan que recurrir al descifrado de prueba. Aún no está activo.

La publicación de Zcash Security sobre [mensajería privada escalable](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) plantea el mismo problema. Algunas billeteras también descargan todos los datos de memo, salvo los que pertenecen a una dirección; esto mejora la privacidad a costa de recursos adicionales.

## Errores comunes

- **Suponer que el servidor conoce tu saldo.** Solo entrega bloques compactos. Tu billetera los descifra e interpreta localmente con tus propias claves.
- **Detener la sincronización demasiado pronto.** Algunos métodos permiten gastar los fondos recientes antes de que termine la sincronización, pero el historial antiguo y las notas pueden seguir procesándose.
- **Comparar la sincronización de Zcash con la sincronización de una red transparente.** Un proceso más lento puede ser el costo de preservar la privacidad. La billetera realiza un trabajo que un servidor de monedas públicas haría al leer abiertamente tu cuenta.

## Preguntas frecuentes

<FaqItem q="¿Por qué tarda tanto en sincronizarse mi billetera?">

La billetera tiene que intentar descifrar por sí misma las salidas blindadas, y el esfuerzo depende del tamaño de la red, no de cuántos pagos recibiste. Una billetera que estuvo cerrada durante un tiempo tiene más trabajo pendiente.

</FaqItem>

<FaqItem q="¿El servidor conoce mi saldo cuando sincronizo?">

No. El servidor envía bloques compactos y no ve qué salidas se descifran en tu billetera. En la página [Nodos Lightwallet](/zcash-tech/lightwallet-nodes) se explica qué más puede observar un servidor de billeteras ligeras.

</FaqItem>

<FaqItem q="¿Puedo gastar antes de que termine la sincronización?">

En las billeteras que exploran de forma no lineal, sí, con las notas que la billetera ya encontró. El historial antiguo puede seguir cargándose.

</FaqItem>

<FaqItem q="¿La sincronización será más rápida?">

Varios equipos trabajan en ello y algunos publican pruebas de rendimiento, pero esas cifras provienen de los propios proyectos. Los enfoques que evitan por completo la exploración, como la recuperación no observable y Tachyon, son investigaciones o propuestas y aún no están activos.

</FaqItem>

## Páginas relacionadas

- [Nodos Lightwallet](/zcash-tech/lightwallet-nodes) - la infraestructura lightwalletd de la que dependen las billeteras ligeras
- [Claves de visualización](/zcash-tech/viewing-keys) - las claves que usan las billeteras para detectar y descifrar sus propias notas
- [Pepper Sync](/zcash-tech/pepper-sync) - el motor de sincronización de Zingo, con exploración no lineal
- [Recuperación privada de información](/zcash-tech/private-information-retrieval) - obtener datos sin revelar qué solicitaste
- [El proyecto Tachyon](/zcash-tech/project-tachyon) - una propuesta para eliminar el descifrado de prueba
- [Altura de nacimiento de la billetera](/using-zcash/wallet-birthday-height) - el bloque desde el que una billetera empieza a explorar al restaurarla
- [FROST](/zcash-tech/frost) - autoridad de firma distribuida para ZEC blindadas

## Recursos

- [Slipstream sobre GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: billeteras Zcash con reconocimiento de grafos](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Recuperación de mensajes no observable](https://zfnd.org/oblivious-message-retrieval/)
- [El dinero privado escalable necesita mensajería privada escalable](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
