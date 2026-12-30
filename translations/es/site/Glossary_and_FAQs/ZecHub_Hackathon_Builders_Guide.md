# guía para desarrolladores de hackathons de ZecHub

Una breve guía práctica para crear algo que la gente use. Está escrita para quienes se inician en el desarrollo y participan en un hackathon de ZecHub o Zcash, desarrolladores de otros ecosistemas que son nuevos en Zcash y cualquiera que quiera convertir un proyecto de hackathon en algo duradero.

## Antes de empezar a crear

### Empieza por el porqué

Antes de abrir el editor, ten claro qué problema estás resolviendo y por qué debería importarle a alguien. Una prueba sencilla es preguntarte: si lo que estás creando no existiera, ¿alguien lo echaría de menos? Crea algo que tú mismo usarías. La privacidad es la razón de ser de Zcash, así que entiende por qué es importante para las personas para las que estás creando y deja que eso dé forma a todo el proyecto.

### Aprende primero la infraestructura

La sorpresa más común para quienes desarrollan en otras cadenas es la curva de aprendizaje de la infraestructura de Zcash, no la programación. Dedica tiempo a entender cómo encajan las distintas partes antes de diseñar tu app. Empieza por la infraestructura básica, a menudo llamada Z al cubo: zebrad, un servidor ligero y una cartera. Después, familiarízate con las herramientas para desarrolladores:

1. Lee la página para desarrolladores de la wiki en [zechub.wiki/desarrolladores](https://zechub.wiki/developers); es el primer lugar recomendado para empezar
2. Explora zingolib y zingo-cli, cuyas llamadas cubren la mayoría de las necesidades de un proyecto en las distintas categorías
3. Consulta librustzcash y la cartera de referencia ZODL para encontrar componentes básicos de bajo nivel
4. Para un proyecto de FROST, usa frostd de Zcash Foundation y frost-core de crates.io, y apóyate en la IA para ayudarte con las definiciones, aunque usar FROST de forma segura requiere un esfuerzo y un tiempo considerables

### Entiende qué significa la red principal

Varias categorías requieren que tu app interactúe con la red principal de Zcash. En la práctica, esto significa que tu proyecto, o alguien que lo use —incluido un agente de IA—, envía o recibe fondos reales en la red principal, o que crea y mejora las herramientas que lo hacen posible. Si tu app realiza transacciones, debes demostrarlas en la red principal en tu entrega.

Desarrolla en la red de pruebas mientras trabajas. La actividad en la red principal cuesta ZEC reales y solo será más cara con el tiempo, así que la red de pruebas es el lugar recomendado para iterar. Pásate a la red principal para la demostración final. Ten en cuenta un detalle al diseñar el flujo: cuando los fondos llegan a una dirección blindada, la cartera debe buscarlos y encontrarlos antes de que se puedan gastar, y ese escaneo tarda un poco. Incorpora esa breve espera en tu app en lugar de dar por sentado que los fondos recibidos están listos para usarse de inmediato.

## Mientras desarrollas

### Mantén la sencillez

Una idea sencilla y bien ejecutada ha superado a una compleja muchas veces. Los jueces han visto cómo un concepto básico se imponía a un proyecto técnicamente más ambicioso en el mismo evento, porque resolvía un problema real y era fácil de entender. Abarca menos de lo que crees que puedes terminar. Pasar por alto detalles, abarcar demasiado y saltarse la investigación son errores que les cuestan premios a los participantes. Haz que tu proyecto sea fácil de entender y de ejecutar, desde el concepto principal hasta el primer comando.

### Elige una categoría menos concurrida

Si quieres competir con menos participantes, las categorías más difíciles suelen tener menos proyectos simplemente porque menos personas se animan a intentarlas. La categoría de Contabilidad es una buena opción para principiantes que quieran evitar el trabajo con transacciones en cadena. FROST es potente y está infrautilizado, y constituye una base sólida para un proyecto. La comunidad no prescribe qué crear, así que es una decisión inteligente basarse en una herramienta capaz que el ecosistema ya tenga, en vez de empezar de cero.

### Gana en los primeros 30 segundos

Los revisores se forman una impresión rápidamente, así que la presentación, el tema y los elementos visuales tienen un peso importante, al igual que la originalidad de la solución. La documentación y una demostración clara no son cuestiones secundarias. Comunicar tu idea a veces es más importante que la idea misma, porque si nadie entiende lo que has creado, no puede tener éxito. La evaluación suele equilibrar la profundidad técnica, la experiencia de usuario, la originalidad y la utilidad práctica; una documentación sólida mejora todos estos aspectos.

## Después del hackathon

Ganar no es el final del camino. Ganar fortalece tu portafolio y tu reputación, abre puertas en la comunidad y puede facilitar la obtención de financiación mediante propuestas.

1. Lleva más lejos un proyecto sólido presentándolo como propuesta a la DAO ZecHub o a Zcash Community Grants, con una hoja de ruta, hitos y una justificación del presupuesto
2. Mantente activo en la comunidad, en el foro, Discord y X
3. Participa en las reuniones de I+D de Arborist, publica ideas y pide comentarios
4. Sigue creando aunque no ganes y estate atento al próximo hackathon

## Páginas relacionadas

- [Recursos para desarrolladores](/developers): el primer lugar al que acudir para quienes desarrollan con Zcash
- [Nodo completo de Zebra](/zcash-tech/zebra-full-node): el nodo que sirve de base a la infraestructura
- [FROST](/zcash-tech/frost): firmas de umbral para proyectos avanzados


<small>Esta guía se elaboró a partir de las aportaciones de los colaboradores principales de ZecHub squirrel, Dismad y Tron.</small>

<small>Esta guía se elaboró a partir de las aportaciones de los colaboradores principales de ZecHub squirrel, Dismad y Tron.</small>