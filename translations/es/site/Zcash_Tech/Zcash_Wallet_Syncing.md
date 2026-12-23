<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Sincronización de la billetera

> La sincronización permite que una billetera encuentre sus propios fondos blindados. Es lenta porque Zcash no puede dejar que un servidor haga la búsqueda, así que cada billetera tiene que encargarse de parte del trabajo.

## En resumen

- Un servidor no puede consultar un saldo blindado como lo hace con Bitcoin, porque las transacciones blindadas ocultan sus detalles.
- Las billeteras ligeras descargan bloques compactos pequeños de un servidor como lightwalletd y descifran los datos pertinentes localmente con sus claves.
- Descifrar y procesar esos bloques lleva tiempo, así que las billeteras usan estrategias más rápidas para permitirte gastar antes.
- La mayoría de estas estrategias intercambian más memoria o capacidad de procesamiento por velocidad.

## Por qué es difícil sincronizar

Zcash usa pruebas zero-knowledge para ocultar los detalles de las transacciones a terceros. Imagina la red como una enorme sala de correo llena de cajas cerradas. Con una moneda transparente, el empleado puede leer las etiquetas y decirte qué cajas son tuyas. Con Zcash las etiquetas están ocultas, así que tu billetera tiene que usar sus claves y probar las cajas una por una, sin que nadie lo note.

Una billetera ligera no almacena toda la blockchain. Depende de un servidor, pero este no puede ver los detalles de las transacciones, así que no puede responder a la pregunta «¿cuál es mi saldo?». Zcash resuelve esto dividiendo el trabajo:

1. **Bloques compactos.** Un servidor como lightwalletd toma los datos de un nodo completo y conserva solo lo que una billetera necesita para identificar sus transacciones. Estos bloques compactos son mucho más pequeños que los bloques completos.
2. **Descifrado local.** La billetera descarga los bloques compactos e intenta descifrar cada salida blindada con sus propias claves. Las que logra descifrar corresponden a sus pagos. Esto se llama descifrado de prueba.
3. **Registro local.** Para gastar una nota, la billetera también conserva un testigo: una prueba de que la nota está en el árbol de compromisos. Mantener los testigos actualizados forma parte del trabajo de sincronización.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Un árbol Merkle: ocho transacciones se procesan con hash individualmente y luego en pares, hasta llegar a un único hash raíz" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Incluso procesar bloques compactos lleva tiempo, sobre todo cuando contienen muchas transacciones. Cada método que se describe a continuación ofrece una forma distinta de reducir la espera. Consulta [Nodos de Lightwallet](/zcash-tech/lightwallet-nodes) para conocer el funcionamiento del servidor.

## Resumen de los enfoques

| Enfoque | Idea principal | Dónde aparece | Estado |
|---|---|---|---|
| Escaneo no lineal y gasto antes de la sincronización | Escanear primero los rangos con más probabilidades de contener notas que se puedan gastar | Zcash Android SDK (función inestable), Zingo[SincronizaciónPepper](/zcash-tech/pepper-sync) | Pepper Sync está publicado; según su README, la función del SDK todavía estaba en desarrollo |
| Slipstream | Descarga paralela de bloques, árbol de compromisos disperso y persistencia diferida | Publicado por Znewco, la empresa detrás de Zodl (AGPL-3.0) | Publicado; las métricas de rendimiento son informadas por el propio proyecto |
| Warp Sync | Rediseño del descifrado de prueba, actualizaciones de testigos más económicas y filtro de spam del lado del servidor | Ywallet y Zkool («Warp Sync 2») | Ywallet ya no tiene mantenimiento; las afirmaciones de Zkool son propias |
| Blaze Sync | Escaneo hacia atrás desde el bloque más reciente y ejecución paralela de las etapas de sincronización | Zecwallet | Histórico: su mantenedor se retiró en 2022 |
| DAGSync | Seguir la cadena de gastos desde las notas conocidas hasta las notas actuales sin gastar | Propuesta de Jack Grigg (str4d), julio de 2022 | Propuesta; no se ha confirmado su lanzamiento |
| Recuperación con privacidad | Obtener solo tus propios datos sin revelar qué solicitaste | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Investigación |

## Gasto antes de la sincronización y escaneo no lineal

El gasto antes de la sincronización permite gastar fondos poco después de abrir la billetera, sin esperar a que termine una sincronización completa. Funciona al escanear bloques en un orden no lineal. En vez de procesar la red desde los bloques más antiguos hasta los más recientes, la billetera escanea varios rangos, normalmente buscando transacciones recientes mientras siguen descargándose los bloques más antiguos. Si encuentra una nota reciente sin gastar, se puede gastar de inmediato. El costo es un poco más de memoria y capacidad de procesamiento.

El README del SDK Zcash Android incluye un algoritmo «Gasto antes de la sincronización» entre sus funciones inestables. Indica que su procesador de bloques compactos gestiona los bloques del servidor lightwalletd en orden no lineal y que la función sigue en desarrollo. El mismo README incluye un aviso de fin de soporte que identifica la versión 4.0.0 como la última del SDK, así que comprueba qué SDK usa tu billetera.

La Zingo[SincronizaciónPepper](/zcash-tech/pepper-sync) es una implementación publicada de esta idea. Su crate asigna prioridades a los rangos de bloques y escanea primero los de mayor prioridad; además, permite pausar y reanudar el proceso.

## Slipstream

Slipstream es un motor de sincronización de código abierto para billeteras ligeras de Zcash, escrito en Rust y mantenido por Znewco, Inc. (Zcash Open Development Lab) bajo la organización zodl-inc en GitHub. Deja la criptografía y la lógica de la billetera a los crates librustzcash sin modificar, y se encarga de la coordinación: descarga paralela de bloques, árbol de compromisos disperso, persistencia diferida, seguimiento del bloque más reciente y política de transporte Tor. Su README afirma que produce la misma base de datos de billetera que el proceso de referencia.

El README incluye métricas de rendimiento de una billetera en cuatro dispositivos. En una MacBook Pro con chip M4, informa una sincronización de unos 20 segundos, frente a 22 minutos y 30 segundos con el SDK de referencia. En un iPad de 2016, informa 4 minutos y 43 segundos, frente a 1 hora. Estas son mediciones del propio proyecto, no pruebas independientes, y dependen de la billetera y del dispositivo. El proyecto tiene licencia AGPL-3.0-only y ofrece licencias comerciales.

Por separado, un boletín ZecHub del 25 de junio de 2026 informó que Zodl 3.6.0 sincroniza las billeteras nuevas desde el bloque más reciente de la red y omite el escaneo innecesario.

## Warp Sync

Warp es un motor de sincronización creado por Hanh, desarrollador de Ywallet. Se anunció como acceso anticipado en el Zcash Foro de la comunidad el 6 de septiembre de 2024 para reemplazar el motor de Ywallet. Según esas publicaciones, rediseñó el descifrado de prueba, dejó de enviar y calcular hashes de compromisos de notas basura solo para actualizar los testigos y usa un filtro de spam del lado del servidor que descarta transacciones con más de 32 salidas. También divide los rangos extensos de bloques en secciones más pequeñas.

En la prueba del propio autor, sincronizó una billetera desde la activación de Sapling en unos 5 minutos en una Mac Air M1 con un servidor local, frente a 1 hora y 26 minutos sin el filtro de spam. Un usuario del foro informó que tardó unos 8 minutos en una Intel i7 con un servidor remoto. En esa prueba, el filtro también descartó por error 7 transacciones, lo que muestra el costo de aplicar el filtro. Estas cifras corresponden al desarrollador y a un usuario, no a una evaluación independiente. Consulta el [hilo del foro](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) y [Warp Sync](https://ywallet.app/warp/).

> Ywallet ya no tiene mantenimiento y no se actualizará para Ironwood, así que no es una billetera que debas instalar hoy. Su sucesora es Zkool, que se describe como sucesora de Ywallet y afirma sincronizar con «Warp Sync 2». Esa afirmación sobre la velocidad es de los propios desarrolladores.

## Blaze Sync

El equipo de Zecwallet desarrolló Blaze Sync para escanear la blockchain hacia atrás, empezando por el bloque más reciente. Así, la billetera puede encontrar las notas gastadas antes que las recibidas y habilitar el gasto de las notas sin gastar sin esperar a que termine la sincronización completa. También separó las etapas de sincronización (descarga de bloques, descifrado de prueba y actualización de testigos) y las ejecutó en paralelo, a cambio de usar más memoria y CPU para ganar velocidad. Este método es histórico: en mayo de 2022, el mantenedor de Zecwallet anunció que se retiraba y dijo que la billetera quedaría obsoleta durante los seis meses siguientes si no se formaba un nuevo equipo ([hilo del foro](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). En junio de 2022 apareció una bifurcación comunitaria bajo la organización zingolabs.

## DAGSync

Jack Grigg (str4d) propuso el algoritmo de sincronización de billeteras DAGSync el 20 de julio de 2022. Las transacciones de una billetera forman un grafo acíclico dirigido (DAG): los fondos fluyen desde las transacciones de origen, pasan por los gastos y llegan a las notas sin gastar. En vez de escanear la red de forma lineal, DAGSync sigue esa cadena de gastos desde las notas conocidas hasta las notas actuales sin gastar de la billetera, mediante descifrado dirigido. El objetivo es ofrecer antes un saldo mínimo que se pueda gastar y completar el saldo más adelante. Al publicarse la propuesta, se indicó que el equipo central de ECC estaba trabajando en implementarla en los crates Zcash Rust. La publicación no dice si llegó a lanzarse, y esta página no pudo confirmarlo. Consulta la [publicación original](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Un grafo acíclico dirigido con cinco nodos, de la a a la e, cuyas flechas solo avanzan y nunca regresan a un nodo" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## ¿Los bloques de 25 segundos ralentizan la sincronización?

NU7 redujo el tiempo objetivo por bloque de 75 a 25 segundos, así que las billeteras reciben el triple de bloques. Un análisis comunitario publicado para la propuesta de bloques de 25 segundos midió el tiempo de escaneo con el SDK Swift de Zodl (v0.18.1-beta) en un simulador de iPhone 17, usando un lightwalletd simulado con transacciones reales de la red principal. Con la misma cantidad de acciones Orchard, triplicar el número de bloques sumó unos 18 milisegundos (alrededor del 2 %) al tiempo de escaneo. El autor concluyó que el costo del escaneo depende de la cantidad de acciones y no de la cantidad de bloques. El autor colaboró en la propuesta, hizo la prueba en un simulador y no en un dispositivo real, y no midió el tiempo de descarga. Por eso, considéralo un resultado limitado ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Más allá de un escaneo más rápido

Aunque el escaneo sea más rápido, la billetera sigue teniendo que revisar muchos datos. Hay dos líneas de trabajo que intentan evitarlo.

- **Recuperación con privacidad.** Zcash Foundation ha estudiado [la recuperación de mensajes con privacidad (OMR)](https://zfnd.org/oblivious-message-retrieval/) para determinar si podría resolver los problemas recientes de rendimiento que afectan a quienes usan billeteras. [La recuperación de información privada](/zcash-tech/private-information-retrieval) permite que una billetera obtenga un elemento sin que el servidor sepa cuál.
- **Trasladar los detalles de pago fuera de la cadena.** [El Proyecto Tachyon](/zcash-tech/project-tachyon) propone dejar de usar la blockchain para entregar secretos de pago, de modo que las billeteras no tengan que usar descifrado de prueba. Aún no está en funcionamiento.

La publicación de Zcash Security sobre [mensajería privada escalable](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) aborda el mismo problema. Algunas billeteras también descargan todos los datos de memo excepto los que corresponden a una dirección, lo que mejora la privacidad a costa de usar más recursos.

## Errores comunes

- **Suponer que el servidor conoce tu saldo.** El servidor solo entrega bloques compactos. Tu billetera los descifra e interpreta localmente con tus propias claves.
- **Detener la sincronización demasiado pronto.** Algunos métodos permiten usar fondos recientes antes de que termine la sincronización, pero el historial más antiguo y las notas pueden seguir procesándose.
- **Comparar la sincronización de Zcash con la de una cadena transparente.** Un proceso más lento puede ser el costo de preservar la privacidad. La billetera realiza un trabajo que un servidor de monedas públicas haría leyendo tu cuenta de forma abierta.

## Preguntas frecuentes

<FaqItem q="¿Por qué mi billetera tarda tanto en sincronizarse?">

La billetera tiene que intentar descifrar por su cuenta las salidas blindadas, y el esfuerzo depende del tamaño de la red, no de la cantidad de pagos que recibiste. Si llevas tiempo sin abrir la billetera, tendrá más información pendiente de procesar.

</FaqItem>

<FaqItem q="¿El servidor conoce mi saldo cuando sincronizo?">

No. El servidor envía bloques compactos y no ve qué salidas puede descifrar tu billetera. En la página [Nodos de Lightwallet](/zcash-tech/lightwallet-nodes) se explica qué información puede observar todavía el servidor de una billetera ligera.

</FaqItem>

<FaqItem q="¿Puedo gastar antes de que termine la sincronización?">

Sí, en las billeteras que escanean de forma no lineal, puedes gastar las notas que ya encontraron. El historial más antiguo puede seguir cargándose.

</FaqItem>

<FaqItem q="¿La sincronización será más rápida?">

Varios equipos están trabajando en ello y algunos publican métricas de rendimiento, pero esas cifras provienen de los propios proyectos. Los métodos que evitan por completo el escaneo, como la recuperación con privacidad y Tachyon, siguen siendo investigaciones o propuestas y aún no están en funcionamiento.

</FaqItem>

## Páginas relacionadas

- [Nodos de Lightwallet](/zcash-tech/lightwallet-nodes) - la infraestructura de lightwalletd de la que dependen las billeteras ligeras
- [Claves de visualización](/zcash-tech/viewing-keys) - las claves que usan las billeteras para detectar y descifrar sus propias notas
- [PepperSincronización](/zcash-tech/pepper-sync) - el motor de sincronización de Zingo, con escaneo no lineal
- [Recuperación de información privada](/zcash-tech/private-information-retrieval) - obtener datos sin revelar qué solicitaste
- [Proyecto Tachyon](/zcash-tech/project-tachyon) - una propuesta para eliminar el descifrado de prueba
- [FROST](/zcash-tech/frost) - autoridad de firma distribuida para ZEC blindadas

## Recursos

- [Slipstream sobre GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: billeteras Zcash que tienen en cuenta los grafos](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Recuperación de mensajes con privacidad](https://zfnd.org/oblivious-message-retrieval/)
- [El dinero privado escalable necesita mensajería privada escalable](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
