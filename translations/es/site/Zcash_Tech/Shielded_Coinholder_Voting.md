<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Votación blindada de titulares de monedas

> En agosto de 2026, Zcash realizó una votación entre titulares de monedas en la que las papeletas permanecieron cifradas y solo se revelaron los resultados finales, mediante un protocolo de votación blindada creado por Valar Group.

Lo que aprenderás: cómo ponderar un voto según la cantidad de ZEC que tienes, mantenerlo privado y aun así contabilizarlo correctamente, sin que nadie sepa cómo votaste ni cuánto tienes.

La votación blindada de titulares de monedas permite a los titulares de Zcash votar sobre cuestiones del ecosistema usando sus ZEC blindados. Nadie sabe qué votó cada persona ni cuánto ZEC tiene, pero cualquiera puede auditar que los resultados son correctos. Se ejecuta en una cadena de votación específica creada por Valar Group, separada de la red principal de Zcash, así que tus fondos reales nunca se mueven. Para saber cómo Zcash toma decisiones en general, consulta [Resumen de financiación y gobernanza de Zcash](/zcash-community/zcash-governance). Esta página trata únicamente sobre el protocolo criptográfico de votación.

¿Eres nuevo en Zcash? Empieza con [Qué son ZEC y Zcash](/start-here/what-is-zec-and-zcash), [Pools protegidos](/using-zcash/shielded-pools) y [zk-SNARKs](/zcash-tech/zk-snarks), y luego vuelve aquí.

![Flujo de votación blindada: un votante demuestra su saldo de Ironwood en una instantánea, emite una papeleta cifrada dividida en partes, que se contabilizan homomórficamente y luego se descifran mediante umbral para obtener únicamente los totales](/content-images/shielded-voting-flow.webp)

## En resumen

<FaqGlance items='[{"label":"What it is","text":"A private, stake-weighted poll of shielded ZEC holders"},{"label":"Weight","text":"One Ironwood ZEC at the snapshot block equals one vote"},{"label":"Built by","text":"Valar Group, on a separate voting chain"},{"label":"NU7 poll","text":"NU7 scope poll, results published in September 2026"}]' />

## Resultados de la votación de NU7

La votación de NU7 cerró el 14 de septiembre de 2026. Según [CoinDesk](https://www.coindesk.com/tech/2026/09/16/zcash-holders-overwhelmingly-back-faster-transactions-and-bitcoin-style-halvings), participaron alrededor de 2.4 millones de ZEC, aproximadamente dos tercios de los 3.6 millones de ZEC habilitados en la instantánea. Esa cifra supera ampliamente el cuórum de 1,000,000 de ZEC.

| Pregunta | Resultado |
|---|---|
| Tiempo de bloque | El 99.9% respaldó reducirlo de 75 a 25 segundos |
| Reducciones a la mitad | El 98.9% votó por mantener las reducciones a la mitad al estilo de Bitcoin en vez de una curva de emisión más gradual |
| Reemisión de comisiones (Mecanismo de Sostenibilidad de la Red) | El 96.6% votó por aplazar la reemisión de las comisiones recaudadas hasta febrero de 2031 |
| Plazos de NU7 | Alrededor del 99.3% votó por lanzar NU7 lo antes posible, descartando cualquier función que no estuviera lista para la fecha límite del 30 de septiembre |
| Sprout | Los votantes apoyaron desactivar las transacciones de Sprout (no se informó ningún porcentaje) |

[Descifrar](https://decrypt.co/378460/zcash-closes-on-1400-after-coinholders-vote-to-keep-bitcoin-style-halvings) informa los mismos resultados y señala que los paneles asesores habían preferido iniciar antes la reemisión de comisiones. NU7 se activó el 6 de noviembre de 2026, con bloques objetivo de 25 segundos y una división de las comisiones por transacción que alimenta una reserva a partir de alrededor de febrero de 2031 ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)). Consulta [NU7](/start-here/network-upgrades) para obtener información sobre la actualización en sí.

## Por qué es difícil votar en privado

Una buena votación de titulares de monedas busca lograr cuatro cosas a la vez, y las formas más obvias de conseguirlas entran en conflicto entre sí.

1. Ponderar el voto según la participación, para que tener más ZEC otorgue más peso.
2. Privacidad de la elección, para que nadie sepa cómo votaste.
3. Privacidad del saldo, para que nadie sepa cuánto ZEC tienes.
4. Un recuento correcto y auditable que cualquiera pueda verificar.

Para ponderar el voto según la participación, parece que se necesita conocer el saldo de todos. Para contar las papeletas, parece que hay que revelarlas. Hacer cualquiera de estas cosas de forma ingenua filtra precisamente la información privada que un [pool blindado](/using-zcash/shielded-pools) existe para proteger; por este motivo, las votaciones de monedas anteriores sí filtraron información sobre los saldos. La votación blindada resuelve esta tensión con las mismas herramientas que hacen posibles los pagos blindados: [pruebas de conocimiento cero](/zcash-tech/zk-snarks), nullifiers y cifrado.
## La intuición: una urna que cuenta por sí sola

> Un torniquete permite contar lo que pasa por una cámara acorazada sin ver lo que hay dentro. Una urna blindada va un paso más allá: suma votos sellados sin abrirlos nunca.

Imagina una urna con tres poderes inusuales. Puede añadir un sobre sellado a un total acumulado sin abrirlo. Más adelante, un grupo de funcionarios, ninguno de los cuales tiene la clave por sí solo, revela únicamente los totales finales. Y antes de que puedas depositar un sobre, demuestras en privado que tenías ZEC en un momento fijo del pasado y que aún no has votado, sin mostrar qué monedas son tuyas. Todo lo que sigue explica cómo se construye realmente esa urna.

## Elegibilidad y la instantánea

Una ronda de votación fija una altura de instantánea, un único bloque de la mainnet de Zcash, y tu peso corresponde a tu saldo blindado disponible para gastar en el pool [Ironwood](/zcash-tech/ironwood) en ese bloque. La regla es sencilla: un Ironwood ZEC en la instantánea equivale a un voto. Para la encuesta de alcance de NU7, la instantánea fue el bloque 3,459,350 de la mainnet, alrededor del 24 de agosto de 2026 a las 19:00 UTC, y la votación permanecerá abierta hasta el 14 de septiembre de 2026 a las 19:00 UTC. Solo cuentan los fondos blindados disponibles para gastar, así que los ZEC transparentes no participan.

1. Tus fondos nunca se mueven ni quedan bloqueados. La elegibilidad queda fijada en la instantánea, así que puedes gastar o mover ZEC inmediatamente después sin afectar tu voto.
2. No hay ningún paso de registro. Solo se necesita una altura de instantánea, lo que simplifica el proceso y evita revelar quién tiene intención de votar.

## Probar tu saldo sin revelarlo

Cuando votas, tu billetera genera una prueba de conocimiento cero que demuestra que, en la instantánea, controlabas algunas ZEC blindadas sin gastar. La prueba acredita un saldo válido y su cantidad ante el mecanismo privado de recuento, pero no revela ninguna nota ni genera una transacción en la mainnet de Zcash.

Esa prueba acuña en la cadena de votación un crédito de voto equivalente a tu saldo en la instantánea, controlado por una clave de votación nueva que tu billetera genera específicamente para esta ronda. Como la clave es nueva y no está vinculada a tus direcciones de Zcash, nada en la cadena de votación permite rastrearla hasta tus notas reales. Por diseño, tu identidad en la cadena y tu papeleta no se pueden vincular.
## Cómo evitar el doble voto de forma privada

Para impedir que alguien vote dos veces con las mismas monedas, el sistema debe confirmar que las notas que respaldan tu saldo no se habían gastado en el momento de la instantánea. En la red principal, esto se hace revelando el nullificador de una nota, su marcador único de gasto, que los nodos completos comprueban para detectar si se reutiliza. Pero revelar aquí tu nullificador vincularía tu papeleta directamente con tus notas.

![Prevención privada del doble voto: en lugar de revelar un nulificador, la cartera utiliza la recuperación privada de información para obtener material de prueba mientras oculta qué nulificador consultó, y luego demuestra que la nota no se había gastado.](/content-images/shielded-voting-pir.webp)

Así que el protocolo demuestra lo contrario de forma privada. Crea una lista de todos los nullificadores que ya se habían utilizado en el momento de la instantánea, y tu monedero demuestra en conocimiento cero que el nullificador de tu nota no está en esa lista, mostrando que la nota no se había gastado sin revelar cuál es.

Queda un problema. Obtener de un servidor el segmento necesario de esa lista revelaría tu nullificador al servidor, y la lista completa es grande. [Recuperación privada de información](/zcash-tech/private-information-retrieval) (PIR) resuelve ambos problemas: tu monedero obtiene exactamente los datos que necesita mientras oculta criptográficamente qué datos solicitó. El resultado se verifica con un resumen publicado de la lista de nullificadores, de modo que un servidor deshonesto no pueda falsificar un resultado.

## Emitir una papeleta cifrada

Para cada pregunta, tu monedero hace tres cosas.

1. Cifra el peso de tu voto para el comité de recuento mediante cifrado homomórfico, un tipo de cifrado cuyos textos cifrados se pueden sumar sin descifrarlos. Esto permite que la urna sume votos que no puede leer.
2. Divide tu voto en 16 partes separadas, de modo que incluso a un comité que coludiera por completo le resultaría difícil reconstruir cuánto votó cada persona.
3. Envía esas partes en momentos aleatorios a través de varios servidores, para que un observador no pueda deducir por la hora de llegada que pertenecen al mismo votante.

Cada parte lleva su propia prueba de conocimiento cero de que es una pieza legítima de una papeleta válida, de modo que nadie pueda añadir votos sin respaldo. Las partes verificadas se suman homomórficamente al total acumulado cifrado de la respuesta que elegiste.

## Contar sin abrir ninguna papeleta

El recuento lo realiza una autoridad electoral distribuida: al menos 10 validadores de la cadena de votación, ninguno de los cuales puede descifrar nada por sí solo. Al comienzo de una ronda, ejecutan conjuntamente una ceremonia de generación de claves que produce una clave de cifrado cuya clave de descifrado correspondiente se divide entre todos ellos y nunca se reúne en un mismo lugar.

> Ningún funcionario tiene la clave. La urna solo se abre cuando dos tercios de ellos usan sus claves conjuntamente, y aun entonces solo revela los totales.

Cuando se cierra la ronda, los totales cifrados ya existen gracias a la suma homomórfica descrita anteriormente. Cada validador publica un descifrado parcial junto con una prueba de que descifró correctamente. Cuando al menos dos tercios han contribuido, sus partes se combinan para obtener el recuento final en texto claro de cada pregunta, y nunca se descifra nada más. Cualquier nodo completo puede entonces verificar la prueba de corrección combinada, de modo que el público puede verificar el recuento sin confiar en los validadores.
## Quién lo ejecuta y qué no puede hacer

El diseño separa dos funciones para que ningún grupo tenga demasiado poder.

![Separación de poderes: una multifirma de coordinadores establece qué preguntas se muestran, pero no puede ver los votos, mientras que un conjunto de validadores los cuenta, pero no puede leer las papeletas individuales ni manipular el recuento](/content-images/shielded-voting-roles.webp)

La multifirma del coordinador es un grupo de 2 de 5, con representantes de ProProyecto Tachyon, [Fundación Zcash](/zcash-organizations/zcash-foundation), ZODL, [Shielded Labs](/zcash-organizations/shielded-labs) y Valar Group. Decide qué preguntas llegan a la cadena y certifica la clave de cifrado de cada ronda, pero no puede ver, alterar ni bloquear los votos individuales. Quien no esté de acuerdo con las preguntas puede ejecutar su propia cadena de votación, ya que el software es abierto y no requiere permisos.

Los validadores son los nodos —al menos 10— que tienen la clave de descifrado dividida y realizan el descifrado umbral. No pueden descifrar papeletas individuales ni falsificar un recuento, porque cada descifrado incluye una prueba pública de corrección.

## Para qué sirve el cuórum

Los organizadores establecen un umbral de participación: los resultados de la encuesta se consideran representativos de los titulares de monedas solo si al menos 1,000,000 ZEC participa en al menos una pregunta, incluidas las abstenciones. El cuórum no decide ninguna pregunta ni se aplica a cada pregunta por separado. Es una única comprobación de toda la encuesta, de modo que un resultado solo se toma en serio cuando participa una cantidad sustancial de ZEC. Por debajo de ese nivel, el resultado no se considera una señal significativa.

## Contra qué no protege este protocolo

Entender el diseño implica tener claras sus limitaciones.

1. Es una señal, no una decisión vinculante. Una encuesta entre titulares de monedas mide la opinión ponderada por participación y se incorpora al proceso habitual de Zcash [proceso de gobernanza](/zcash-community/zcash-governance), en lugar de sustituirlo.
2. La ponderación se basa en las monedas, por lo que la influencia depende de las tenencias. Una menor fricción puede aumentar la participación, pero no cambia la concentración de ZEC.
3. La agenda la establece la multifirma del coordinador, que elige qué preguntas aparecen. No puede intervenir en los votos y cualquiera puede ejecutar una cadena competidora, pero establecer la agenda sigue siendo un punto de influencia.
4. El recuento requiere que los validadores estén en línea. Para Procalcular el recuento, al menos dos tercios de ellos deben cooperar; por eso, una interrupción importante o una negativa coordinada podrían retrasar el resultado.
5. La privacidad del saldo ante una colusión total es una defensa por capas, no un teorema. Si todo el comité reconstruyera la clave en secreto, la división de la clave en partes y el envío programado son lo que protege tu saldo, y los diseñadores reconocen que estas medidas son más débiles ante una colusión. El análisis sofisticado del tráfico es un riesgo residual.
6. Tiene más componentes que el diseño anterior. Los servidores PIR, los servidores de envío, una clave de votación nueva y las pruebas de varias etapas son, cada uno, posibles puntos de fallo por errores o configuraciones incorrectas. El sistema es de código abierto y algunas partes han sido auditadas de forma independiente, lo que permite gestionar ese riesgo, pero no eliminarlo.

Lo que sí protege, de forma sólida y verificable, son las dos cosas más importantes: tu papeleta no puede vincularse a tu identidad y solo se revelan los totales finales.
## Glosario

| Término | Significado en lenguaje sencillo |
|---|---|
| Cadena de votación | Una cadena de bloques independiente, creada por Valar Group, que ejecuta la votación; tus notas de Zcash nunca pasan a ella |
| Snapaltura de la instantánea | El bloque de la mainnet cuyos saldos determinan el peso del voto (bloque 3,459,350 para la encuesta de NU7) |
| Nullifier | Marcador único de gasto de una nota; revelarlo vincularía una papeleta con una nota, por lo que la votación demuestra la no pertenencia en su lugar |
| Recuperación privada de información (PIR) | Obtener datos de un servidor ocultando qué datos solicitaste |
| Cifrado homomórfico | Cifrado cuyos textos cifrados se pueden sumar entre sí sin descifrarlos |
| Multifirma del coordinador | El grupo de 2 de 5 que autoriza las preguntas y la clave de la ronda, pero no puede ver ni cambiar los votos |
| Autoridad electoral | Los 10 o más validadores que poseen conjuntamente la clave de descifrado dividida y revelan solo el recuento final |
| Descifrado umbral | Recuperar un resultado solo cuando cooperan suficientes titulares de partes de la clave; en este caso, dos tercios |
| Quórum | La participación mínima de 1,000,000 ZEC para que la encuesta se considere representativa |

## Preguntas frecuentes

<FaqItem q="Do my coins move or get locked when I vote?">

No. La elegibilidad se mide en el bloque de la instantánea, así que tus ZEC permanecen intactos y se pueden gastar. La votación genera pruebas en una cadena independiente, no una transacción de Zcash.

</FaqItem>

<FaqItem q="Can anyone tell how I voted or how much I hold?">

No. Las papeletas están cifradas y solo se descifran los totales agregados. Tu voto no se puede vincular con tu identidad, y tu saldo se divide en 16 partes con bloqueo temporal para protegerlo incluso frente a un comité que colabore.

</FaqItem>

<FaqItem q="What stops someone voting twice, or voting with coins they do not have?">

Cada papeleta incluye pruebas de conocimiento cero de que está respaldada por un saldo real y no gastado en la instantánea; además, una prueba de no pertenencia basada en PIR demuestra que la nota subyacente no se había gastado ya, sin revelar de qué nota se trata.

</FaqItem>

<FaqItem q="Who counts the votes?">

Un conjunto distribuido de al menos 10 validadores, ninguno de los cuales puede descifrar nada por sí solo. Dos tercios deben cooperar para revelar los totales, y cada descifrado incluye una prueba pública de corrección.

</FaqItem>

<FaqItem q="Is the result binding?">

Es una señal del sentimiento de los titulares de monedas, ponderada por la participación. Informa la gobernanza habitual de Zcash, en lugar de implementar automáticamente un cambio.

</FaqItem>

<FaqItem q="Can I run or audit this myself?">

Sí. Valar Group publica el software de la cadena de votación, los circuitos, el sistema PIR y un auditor del recuento para que cualquiera pueda inspeccionarlos y ejecutarlos.

</FaqItem>
## Comprueba lo que has aprendido

**Si cada papeleta está cifrada y cada votante es anónimo, ¿cómo puede alguien asegurarse de que los totales publicados son correctos y de que nadie votó dos veces?**

Tres pruebas se encargan de ello. Cada papeleta incluye una prueba de conocimiento cero que demuestra que está respaldada por un saldo real en la instantánea, de modo que no se contabilicen votos sin respaldo. Una prueba de no pertenencia basada en PIR demuestra que la nota que la respalda no se había gastado, lo que evita el doble voto sin revelar la nota. Y cuando los validadores descifran los totales, cada uno publica una prueba de corrección, para que cualquier nodo completo pueda confirmar que las cifras finales se descifraron honestamente a partir de las papeletas cifradas.

## Recursos

- [Anuncio de la votación de titulares de monedas de NU7 (Valar Group y Project Tachyon)](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - la publicación del foro que define el alcance de la encuesta, la altura de la instantánea y el calendario
- [La cadena de votación de los titulares de monedas: diseño técnico](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - la descripción del protocolo en la que se basa esta página
- [Documentación sobre la votación blindada de Valar Group](https://valargroup.gitbook.io/shielded-vote-docs) - la referencia mantenida para la cadena de votación
- [Código de votación y auditorías de Valar Group (GitHub)](https://github.com/valargroup/vote-sdk) - la implementación de código abierto y sus auditorías

## Páginas relacionadas

- [Recuperación de información privada](/zcash-tech/private-information-retrieval) - la técnica de prueba de no pertenencia que permite evitar en privado el doble voto
- [Ironwood](/zcash-tech/ironwood) - el pool blindado cuyos saldos determinan el peso del voto
- [zk-SNARKs](/zcash-tech/zk-snarks) - el sistema de pruebas que sustenta las pruebas de saldo y elegibilidad
- [Pools protegidos](/using-zcash/shielded-pools) - qué es un saldo blindado y por qué permanece oculto
- [Resumen de la financiación y la gobernanza de Zcash](/zcash-community/zcash-governance) - cómo esta señal de opinión se incorpora al proceso de decisión más amplio de Zcash
- [Shielded Labs](/zcash-organizations/shielded-labs) - uno de los cinco miembros de la multisig coordinadora