# Recuperación privada de información

## En resumen

- La recuperación privada de información, o PIR, permite que un dispositivo obtenga un elemento de la base de datos de un servidor sin que el servidor sepa qué elemento se solicitó
- Zcash la necesita porque una cartera privada no puede preguntarle a un servidor cuáles transacciones le pertenecen sin delatarse
- Actualmente, las carteras descargan y analizan muchos más datos de los que necesitan, lo cual es una de las principales razones por las que la sincronización es lenta
- PIR permitiría que una cartera obtuviera en privado solo sus propios datos, eliminando ese cuello de botella y manteniendo intacta la privacidad
- Es un área de investigación activa para Zcash, potente en teoría y que se está volviendo práctica para carteras reales
- Ya hay una demostración en funcionamiento: [ZecBlock Privado](https://private.zecblock.com) es el primer explorador de bloques Zcash basado íntegramente en PIR (transacciones, bloques y direcciones)

## El problema que PIR resuelve para Zcash

Zcash oculta para quién es una transacción. Esa privacidad plantea una pregunta incómoda: si la red no puede ver qué transacciones te pertenecen, ¿cómo las encuentra tu propia cartera?

Hoy, la respuesta es tajante. Una cartera no puede preguntarle a un servidor qué transacciones son mías, porque esa pregunta revelaría exactamente lo que Zcash intenta ocultar. Así que, en su lugar, la cartera descarga una gran cantidad de datos y comprueba cada elemento localmente para ver cuáles le pertenecen. Funciona y preserva la privacidad, pero es lento y requiere muchos recursos. Este análisis es una de las principales razones por las que la sincronización de la cartera puede parecer lenta.

Lo ideal sería que una cartera pudiera pedirle a un servidor precisamente sus propios datos y recibirlos sin que el servidor llegara a saber qué se solicitó. Eso es exactamente lo que ofrece la recuperación privada de información.

## Qué es PIR

La recuperación privada de información es un método criptográfico que permite a un cliente leer una entrada de la base de datos de un servidor sin revelar al servidor cuál leyó.

Imagina una biblioteca donde puedes recibir el libro exacto que quieres, pero el bibliotecario nunca llega a saber qué libro te entregó. Obtienes lo que buscas y tu interés sigue siendo privado. PIR es la versión matemática de esa idea, aplicada a cualquier base de datos.

El concepto se ha estudiado en criptografía durante décadas. Chor, Goldreich, Kushilevitz y Sudan lo presentaron por primera vez en 1995, cuando describieron el enfoque de múltiples servidores, y la primera versión de un solo servidor llegó en 1997, de la mano de Kushilevitz y Ostrovsky. No es algo que Zcash haya inventado; es un campo establecido que Zcash está aplicando ahora a un problema real y persistente.
## Cómo funciona PIR, en un primer nivel

Hay dos formas generales de construir PIR, y la diferencia importa.

La primera usa varios servidores. El cliente envía a cada uno de varios servidores una parte de la consulta y combina sus respuestas localmente. Ningún servidor por sí solo ve lo suficiente para saber qué se solicitó. Es eficiente, pero depende de que los servidores no conspiren entre sí, algo difícil de garantizar en el mundo real.

La segunda usa un solo servidor y criptografía ingeniosa en lugar de varias partes. En este caso, el cliente se vale de una herramienta especial llamada cifrado homomórfico, y esta es la dirección más útil para las implementaciones reales, porque no necesita varios servidores que no conspiren entre sí.

## El mecanismo: cifrado homomórfico

El cifrado homomórfico es un tipo de cifrado que permite que un servidor calcule sobre los datos mientras estos siguen cifrados. El servidor produce una respuesta cifrada correcta sin llegar a ver los valores subyacentes.

Esta es la idea detrás de PIR con un solo servidor construido de esta manera. El cliente quiere el elemento número tres de una lista. Construye una consulta que, en la práctica, es un sí cifrado para la posición tres y un no cifrado para todas las demás posiciones. Para el servidor, esta consulta no es más que ruido sin significado: no puede saber qué posición contiene el sí.

Luego, el servidor combina su base de datos con esta consulta cifrada usando las propiedades especiales del cifrado homomórfico: multiplica cada elemento almacenado por el sí o el no cifrado correspondiente y suma los resultados. El resultado es un único paquete cifrado que contiene exactamente el elemento que quería el cliente, sin revelar cuál era. El cliente descifra ese paquete y lee el elemento. El servidor ha respondido la pregunta sin llegar a saber cuál era.

Una versión más sólida, llamada PIR simétrica, añade una segunda garantía: el cliente aprende solo el elemento que solicitó y nada sobre las demás entradas de la base de datos. Esto protege la base de datos además de al cliente.

## Una mirada más detallada para lectores técnicos

Los esquemas modernos de un solo servidor se basan en la criptografía de retículos, más comúnmente en el supuesto de aprendizaje con errores. La consulta del cliente es un vector de textos cifrados: el cifrado de un uno en el índice objetivo y de cero en las demás posiciones; el cifrado es homomórfico respecto de la suma, por lo que el servidor puede sumar textos cifrados y multiplicarlos por las entradas de la base de datos en texto plano sin descifrarlos.

El servidor trata la base de datos como una matriz, aplica el vector de selección cifrado y devuelve un único texto cifrado que se descifra como la fila deseada. Como la consulta es indistinguible del ruido aleatorio, el servidor no obtiene información sobre el índice.

El costo siempre ha sido el obstáculo histórico. De manera ingenua, el servidor debe acceder a cada entrada de la base de datos para cada consulta, lo que resulta costoso en términos de cómputo, y los textos cifrados son grandes, lo que resulta costoso en términos de ancho de banda. Las investigaciones recientes abordan esto con preprocesamiento: esquemas como SimplePIR y FrodoPIR permiten que el servidor prepare la base de datos con antelación y entregue a cada cliente una pequeña pista, trasladando gran parte del trabajo a una fase sin conexión para que las consultas en vivo sean rápidas. Una ventaja adicional útil es que las construcciones basadas en retículos también se consideran resistentes a los ataques cuánticos, lo que coincide con la orientación más amplia de Zcash hacia la privacidad poscuántica.
## PIR en Zcash

PIR forma parte del esfuerzo por hacer que Zcash sea privado y rápido a escala.

El cuello de botella del escaneo de la billetera descrito anteriormente es el objetivo. En Valar Group se están desarrollando técnicas de recuperación privada de información para que una billetera pueda obtener sus propios datos de un servidor sin que este sepa qué entradas se solicitaron. Una aplicación concreta es comprobar nulificadores de forma privada. Un nulificador es un marcador único que se publica cuando se gasta una nota y que impide que los mismos fondos se gasten dos veces. A menudo, una billetera necesita comprobar si un nulificador determinado ya apareció; en otras palabras, si una nota sigue sin gastarse. Hacerlo hoy a través de un servidor puede revelar qué nota se está consultando. La recuperación privada de información permite que la billetera haga esa consulta sin revelar qué nulificador le interesa. Una primera entrega pública es el crate [cliente PIR](https://docs.rs/crate/pir-client/0.1.0) Rust (versión 0.1.0). Obtiene pruebas de no pertenencia de nulificadores mediante una consulta YPIR de dos niveles, de modo que las billeteras que participan en votaciones protegidas no tengan que descargar el conjunto completo de nulificadores. Su README remite al proyecto vote-nullifier-pir de Valar Group. Este trabajo se suma a otras iniciativas de escalabilidad, incluido el proyecto Proyecto Tachyon y nuevo software para nodos, destinadas a eliminar los límites de rendimiento que hoy frenan a las billeteras privadas.

Es importante ser sinceros sobre la etapa en que se encuentra. Se trata de investigación e ingeniería en curso, no de una función terminada y lanzada. El concepto está bien establecido y la dirección está definida, pero lograr que PIR sea lo bastante eficiente para las billeteras de uso diario en dispositivos comunes es precisamente la parte difícil en la que se está trabajando ahora.

## Ejemplo en vivo: ZecBlock Private

En noviembre de 2026, ZecBlock lanzó **ZecBlock Private** (private.zecblock.com), una versión de su explorador que utiliza recuperación privada de información para consultar transacciones, bloques y direcciones.

Este es el primer explorador de bloques Zcash completo (que cubre transacciones, bloques y direcciones) creado sobre PIR. Las demostraciones anteriores de exploradores con PIR se limitaban a consultas más acotadas, como los saldos de direcciones.

### Cómo funcionan las consultas privadas

- La consulta (ID de transacción, altura/hash del bloque o dirección) se cifra por completo en el navegador antes de enviarse.
- El servidor procesa todo el conjunto de datos publicado sin saber qué registro se solicitó.
- El servidor devuelve una única respuesta cifrada que solo el navegador puede descifrar.
- Una búsqueda de algo que existe es indistinguible de una búsqueda de algo que no existe (mismo tamaño y formato de solicitud).

Después de cada búsqueda, el sitio muestra un breve resumen de exactamente lo que se envió, lo que facilita inspeccionar la propiedad de privacidad.

### Pasos de verificación

Cada publicación de datos está firmada. El navegador verifica la firma de cada resultado antes de mostrarlo, de modo que un servidor malicioso o defectuoso no pueda sustituir los datos por otros.

### Actualización de los datos

Se publican nuevos bloques cada pocos segundos. Los datos del explorador privado suelen tener un retraso de unos 20 segundos con respecto al explorador ZecBlock habitual.

### Costos de ancho de banda

PIR es más costoso que una consulta normal porque el servidor debe procesar todo el conjunto de datos:

- Consulta de transacción: aproximadamente 1.2 MB enviados
- Consulta de dirección: aproximadamente 0.4 MB enviados

Este es el costo práctico de que el servidor no sepa nada sobre la consulta.

### Implementación del cliente

El cliente del navegador es un contenedor de Rust → WebAssembly (actualmente en el repositorio ZecBlock, en `prototype/pir-browser`). Está construido sobre bibliotecas PIR de código abierto de Valar Group. El contenedor aún no se ha publicado como paquete npm independiente, pero está previsto hacerlo.

### Diferencia con el PIR para billeteras

ZecBlock Private demuestra el uso de PIR para datos públicos de la cadena (consultar una transacción, un bloque o una dirección conocidos sin revelar cuál). **No** resuelve el problema más difícil de las billeteras: descubrir de forma privada qué notas pertenecen a una clave de visualización o comprobar de forma privada los nulificadores de las notas sin gastar. Esas áreas siguen siendo objeto de investigación activa.
## Conceptos erróneos comunes

- PIR oculta qué elemento solicitaste, pero no necesariamente oculta que te conectaste al servidor; los metadatos a nivel de red son una cuestión aparte
- PIR no es exclusivo de Zcash; es una herramienta criptográfica general que Zcash está aplicando a la privacidad de las billeteras
- La sincronización más rápida gracias a PIR es un objetivo en curso, no una función que ya esté disponible en las billeteras
- Descargarlo todo y escanearlo localmente, el enfoque actual, es privado pero lento; PIR busca mantener la privacidad y eliminar la lentitud

## Páginas relacionadas

- [Sincronización de la billetera de Zcash](/zcash-tech/zcash-wallet-syncing) - por qué la sincronización funciona como funciona hoy
- [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes) - el modelo de cliente ligero que PIR mejoraría
- [zk-SNARKs](/zcash-tech/zk-snarks) - la otra herramienta criptográfica importante detrás de la privacidad de Zcash
- [Seguridad poscuántica](/zcash-tech/post-quantum-security) - por qué los métodos basados en retículas son importantes para el futuro
- [Zingo 2.0 - Sincronización de Pepper](/zcash-tech/pepper-sync) - un motor de sincronización que escanea por orden de prioridad
- [ZecBlock](https://zecblock.com) - el principal explorador público
- [Valar Group](https://zechub.wiki/zcash-organizations/valar-group) - desarrolladores de las bibliotecas PIR utilizadas tanto por el prototipo del explorador como por la investigación sobre billeteras