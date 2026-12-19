<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Security.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Seguridad poscuántica en Zcash

## En resumen

- Las computadoras cuánticas representan un riesgo futuro porque podrían romper parte de la criptografía de clave pública que se usa actualmente en las blockchains.
- «Poscuántica» se refiere a la criptografía que funciona en computadoras comunes, pero está diseñada para resistir los ataques de futuras computadoras cuánticas.
- Zcash aún no es completamente poscuántico.
- Zcash blindado reduce la cantidad de datos públicos de las transacciones que podrían estudiar futuros atacantes, pero usar funciones blindadas no equivale a tener resistencia cuántica completa.
- Zcash se está preparando mediante investigación, ZIP y propuestas de actualización como ZIP 2005, el Proyecto Tachyon, la propuesta de firma de corto plazo **Bonsai** para el pool transparente y el proyecto **Epoch**, a más largo plazo, de criptografía poscuántica para el pool blindado.
- Una migración poscuántica segura debe proteger al mismo tiempo los fondos, la privacidad, las billeteras, los exchanges y las reglas de consenso.

Para ver qué cambió en Ironwood y el estado, con fechas, de cada componente, consulta [¿Es Zcash poscuántico?](/zcash-tech/is-zcash-post-quantum).

## ¿Qué es la computación cuántica?

Una computadora normal almacena la información como bits. Cada bit es `0` o `1`.

Una computadora cuántica usa bits cuánticos, llamados cúbits. Algunos algoritmos especiales pueden usar cúbits para resolver ciertos problemas matemáticos mucho más rápido que las computadoras normales.

Eso no significa que una computadora cuántica sea más rápida en todo. El riesgo es específico: algunos sistemas criptográficos dependen de problemas matemáticos muy difíciles para las computadoras normales, pero mucho más fáciles para una computadora cuántica suficientemente potente.

En las blockchains, el ejemplo más importante es la criptografía de clave pública. Las claves públicas y las firmas se usan para demostrar que un usuario tiene permiso para gastar monedas.

## Por qué les importa a las blockchains

Las blockchains usan criptografía para varias tareas:

| Herramienta criptográfica | Qué hace | Impacto cuántico |
| --- | --- | --- |
| Firmas digitales | Demuestran que el propietario autorizó un gasto | Alto riesgo para los sistemas comunes de curva elíptica |
| Funciones hash | Crean direcciones, compromisos, árboles Merkle y desafíos | Menor riesgo, pero los márgenes de seguridad importan |
| Pruebas de conocimiento cero | Demuestran que las transacciones blindadas son válidas sin revelar detalles | Depende del sistema de pruebas y de sus supuestos |
| Acuerdo de claves | Ayuda a las billeteras a cifrar los datos de las notas para los destinatarios | Requiere una revisión cuidadosa ante un modelo de amenazas cuánticas |

Una computadora cuántica suficientemente potente podría poner en riesgo muchos esquemas de firma que se usan hoy, incluidas las firmas de curva elíptica. Esto importa porque la firma permite a la red saber que la transacción fue autorizada por la clave correcta.

Las funciones hash son diferentes. El algoritmo de Grover puede acelerar la búsqueda por fuerza bruta, pero no rompe las funciones hash de la misma manera directa. Un mayor margen de seguridad puede ayudar.

## ¿Qué es la criptografía poscuántica?

La criptografía poscuántica está diseñada para mantenerse segura tanto frente a computadoras normales como frente a futuras computadoras cuánticas.

Eso no significa que use una computadora cuántica. Significa que se basa en otros problemas matemáticos difíciles.

En 2024, NIST publicó los primeros estándares poscuánticos definitivos:

- **ML-KEM** para el establecimiento de claves
- **ML-DSA** para firmas digitales
- **SLH-DSA** para firmas digitales basadas en hash

Estos estándares son un gran hito, pero una blockchain no puede simplemente cambiar un algoritmo por otro de un día para otro. Hay que tener en cuenta las reglas de consenso, las billeteras, las hardware wallet, el tamaño de las transacciones, las comisiones y la privacidad.

## Cómo se manifiesta el riesgo cuántico on-chain

Una forma sencilla de entender el riesgo es:

1. Un usuario crea un par de claves.
2. La clave pública o los datos de la firma pueden aparecer on-chain.
3. Un futuro atacante cuántico podría usar esos datos públicos para descubrir la clave privada.
4. Si esa clave todavía controla fondos, podrían estar en riesgo.

Las blockchains transparentes exponen mucha información por diseño. Las direcciones, los montos y los vínculos entre transacciones son públicos. Los datos de la clave pública también pueden hacerse visibles al gastar monedas.

Esta es una de las razones por las que reutilizar direcciones es perjudicial. La reutilización permite a los observadores vincular más datos desde hoy y da a futuros atacantes más material histórico para analizar.

## ¿Qué diferencia hay en Zcash?

Zcash admite transacciones tanto transparentes como blindadas.

Zcash transparente funciona de forma parecida al uso público de una blockchain al estilo de Bitcoin. Las direcciones, los montos y las relaciones entre transacciones son visibles.

Zcash blindado es diferente. Las transacciones blindadas usan pruebas de conocimiento cero para que la red pueda verificar que una transacción cumple las reglas sin revelar quién la envía, quién la recibe ni el monto.

Esto le da a Zcash una importante ventaja de privacidad:

- Se publican menos datos de las transacciones para que todos los vean.
- Los usuarios evitan crear un grafo público de pagos cuando usan el pool blindado.
- Los futuros observadores tienen menos historial financiero público que analizar.
- La divulgación selectiva puede hacerse mediante claves de visualización, en vez de mantener registros públicos por defecto.

Pero Zcash blindado no es poscuántico automáticamente. Los pools blindados siguen dependiendo de supuestos criptográficos. La autorización de gastos, los compromisos de notas, los anuladores, los sistemas de pruebas, el cifrado y las claves de las billeteras requieren una revisión cuidadosa.

En pocas palabras:

> Usar el pool blindado reduce la exposición pública, pero Zcash todavía necesita actualizaciones poscuánticas deliberadas.

## Mapa de riesgos de Zcash

| Área | Explicación para principiantes | Riesgo poscuántico |
| --- | --- | --- |
| Direcciones transparentes | Direcciones públicas y grafo público de transacciones | Riesgos similares a los de otras blockchains transparentes |
| Autorización de gastos | La prueba de que un usuario tiene permiso para gastar | Quizá haya que reemplazar o migrar los esquemas de firma |
| Notas blindadas | Registros privados de valor dentro de los pools blindados | Algunos componentes podrían necesitar nuevos supuestos o herramientas de recuperación |
| zk-SNARKs | Pruebas de que las transacciones blindadas son válidas | Hay que revisar los supuestos del sistema de pruebas |
| Escaneo de la billetera | Cómo encuentran las billeteras las notas recibidas y las descifran | Hay que revisar el acuerdo de claves y el cifrado de notas |
| Migración | Traslado de fondos a una criptografía más segura | Debe evitar tanto la pérdida de fondos como las filtraciones de privacidad |

## Cómo se prepara Zcash

### Zcash cuenta con un proceso de actualización de red

Zcash ya ha cambiado su criptografía antes. Sapling facilitó el uso de las transacciones blindadas. NU5 introdujo Orchard, las direcciones unificadas y Halo 2.

Esto importa porque prepararse para la era poscuántica no consiste en aplicar un parche de software de una línea. Requiere actualizaciones de red coordinadas, cambios en las billeteras, auditorías y tiempo para que los usuarios migren.

Las actualizaciones anteriores de Zcash demuestran que el ecosistema tiene experiencia en pasar de criptografía antigua a diseños más recientes.

### Halo y Orchard redujeron la dependencia de supuestos antiguos

Halo 2 es utilizado por Orchard, el pool blindado moderno de Zcash. Una mejora importante es que Halo eliminó la necesidad de una configuración confiable para el sistema de pruebas Orchard.

Eso no equivale a seguridad poscuántica. Sigue siendo relevante porque demuestra que Zcash puede reemplazar componentes criptográficos importantes cuando hay mejores diseños disponibles.

### ZIP 2005 se centra en la posibilidad de recuperar fondos ante amenazas cuánticas

ZIP 2005 se titula «Orchard Quantum Recoverability». Propone cambios para ayudar a los usuarios de Orchard a recuperar o migrar sus fondos si los ataques cuánticos contra supuestos antiguos llegan a ser viables.

La posibilidad de recuperación no equivale a una seguridad poscuántica completa. Es un objetivo más acotado, pero sigue siendo útil:

- La seguridad poscuántica completa busca impedir que los ataques cuánticos tengan éxito.
- La posibilidad de recuperación ofrece a los usuarios honestos una mejor salida si la criptografía antigua deja de ser segura.

Para quienes empiezan, es como tener una salida de emergencia. No reemplaza todo el edificio, pero ayuda a salir de la sala antigua de forma segura si su cerradura se debilita.

Ironwood (NU6.3) incluyó notas recuperables ante amenazas cuánticas como puente. Esto ofrece una vía de recuperación a quienes poseen la mayoría de los ZEC blindados si los supuestos de curva elíptica dejan de ser seguros, mientras se desarrollan diseños poscuánticos a más largo plazo.

### Bonsai: firmas poscuánticas de NEAR plazo para el pool transparente

A principios de diciembre de 2026, Zakura (el proyecto de nodo completo Zcash, desarrollado por el Proyecto Tachyon y Valar Group) presentó **Bonsai**, un esquema de firma poscuántico propuesto específicamente para el pool transparente de Zcash.

Bonsai es una variante con seguridad de 160 bits de la familia de firmas basadas en hash SPHINCS (identificador técnico ZPQ-SHA2-160). Su diseño se basa en las ideas del estándar SLH-DSA de NIST (FIPS 205), con parámetros adaptados al uso en blockchains. Sus características principales son:

- Tamaño de la clave pública: 40 bytes
- Tamaño de la firma: 7.812 bytes (aproximadamente la mitad del tamaño de algunos conjuntos de parámetros estandarizados comparables)
- Rendimiento de firma práctico en hardware wallet y dispositivos móviles
- Dos perfiles: uno normal, adecuado para usuarios comunes y hardware wallet (admite del orden de millones de firmas por clave), y otro de alto volumen para exchanges, pools de minado y servicios similares

Zakura señaló que su objetivo era incorporar Bonsai a Zcash en cuestión de semanas. El día del anuncio se informó de un consenso amplio entre ingenieros y criptógrafos de todo el ecosistema para implementar un esquema al estilo de SPHINCS, como Bonsai, en diciembre de 2026.

**Notas importantes sobre su estado**: Bonsai es actualmente una propuesta de investigación. A principios de diciembre de 2026 no tenía una prueba formal de seguridad, una revisión externa independiente, un ZIP ni una altura de activación. Incluso después de su implementación, quienes tengan fondos transparentes deberán trasladarlos por su cuenta a nuevas direcciones protegidas con Bonsai; la actualización no protege automáticamente las monedas transparentes existentes.

Bonsai aborda el riesgo del pool transparente (las firmas de curva elíptica) en un plazo relativamente corto. No cubre las transacciones blindadas.

### Epoch: criptografía poscuántica a más largo plazo para Zcash blindado

En octubre de 2026, Shielded Labs anunció **Epoch**, un proyecto dedicado de investigación e ingeniería para desarrollar criptografía poscuántica lista para producción y con alta garantía para Zcash.

El objetivo de Epoch es preparar Zcash para el futuro frente a la computación cuántica, la inteligencia artificial cada vez más capaz, los hackers sofisticados y los gobiernos adversarios. El proyecto aspira a tener una implementación criptográfica lista para producción para finales de 2027 que ofrezca al menos 128 bits de seguridad en confidencialidad y solidez, dependa de supuestos mínimos y bien entendidos e incluya verificación formal. Su propósito es complementar otros trabajos (incluido el Proyecto Tachyon) y hacer que la incertidumbre sobre los plazos de la computación cuántica sea prácticamente irrelevante para los fondos y la privacidad de los usuarios de Zcash.

El equipo de criptografía de Epoch incluye a Ulrich Haböck (criptógrafo jefe), Luke Edwards y Suyash Bagad.

### El Proyecto Tachyon apunta a mejoras más amplias del protocolo

El Proyecto Tachyon es una actualización propuesta de Zcash centrada en la escala, la sincronización y el crecimiento del estado. Su sitio público indica que la propuesta busca reducir el tamaño de las transacciones, limitar el crecimiento del estado de los validadores y lograr privacidad poscuántica completa como efecto secundario.

Como Tachyon es una propuesta, todavía depende del trabajo de ingeniería, la revisión y la aprobación de la comunidad antes de activarse. Conviene entenderlo como parte de la línea activa de investigación y actualización de Zcash, no como una función que los usuarios ya tienen.

### Avanzan la investigación y los estándares

El mundo de la criptografía en general también está avanzando. Los estándares poscuánticos de NIST ofrecen a quienes implementan sistemas componentes básicos más sólidos para las firmas y el establecimiento de claves. Los investigadores de conocimiento cero siguen estudiando sistemas de pruebas capaces de resistir bajo supuestos cuánticos.

Zcash puede aprovechar ese trabajo, pero aún debe adaptarlo a una blockchain que preserve la privacidad.

## Posibles enfoques para futuras actualizaciones

### Autorización de gastos poscuántica

Puede que Zcash necesite con el tiempo una autorización de gastos que no dependa de esquemas de firma vulnerables a la computación cuántica.

Esto podría lograrse con firmas poscuánticas, firmas híbridas u otro diseño. Un diseño híbrido usa verificaciones clásicas y poscuánticas durante un período de transición, para que el sistema no dependa de un solo supuesto.

El reto está en el tamaño y el costo. Las firmas poscuánticas pueden ser más grandes que las actuales, lo que afecta el tamaño de las transacciones, el ancho de banda, las comisiones, las billeteras móviles y las hardware wallet.

Bonsai es un ejemplo concreto de corto plazo aplicado al pool transparente: un esquema de firma basado en hash, diseñado para firmar de forma práctica en hardware wallet y mantener tamaños razonables de firma on-chain.

### Nuevos formatos de dirección y clave

La nueva criptografía suele requerir claves y direcciones nuevas. Los usuarios necesitarían una vía clara para migrar de los formatos antiguos a otros más seguros.

La migración debería ser sencilla en las billeteras. La mayoría de los usuarios no debería tener que entender cada detalle criptográfico para mantenerse a salvo.

### Migración que preserve la privacidad

La migración es especialmente delicada para Zcash. Si muchos usuarios trasladan fondos de pools antiguos a pools nuevos siguiendo patrones evidentes, la propia migración podría revelar información.

Un buen plan de migración debe proteger:

- Los fondos de los usuarios
- La privacidad de los usuarios
- La compatibilidad de las billeteras
- La compatibilidad con los exchanges
- La compatibilidad con las hardware wallet
- La seguridad del consenso de la red

### Revisión del sistema de pruebas poscuántico

No basta con reemplazar las firmas. El diseño blindado de Zcash también depende de las pruebas de conocimiento cero y los compromisos.

El trabajo futuro podría requerir revisar o reemplazar:

- Los supuestos de zk-SNARK
- Los compromisos polinómicos
- Los hashes de desafío Fiat-Shamir
- Los compromisos de notas
- La construcción de anuladores
- Los supuestos de los árboles Merkle
- El cifrado de notas y el funcionamiento de las claves de visualización

Algunos componentes podrían ser adecuados con parámetros ajustados. Otros podrían necesitar diseños nuevos. Proyectos como Epoch se centran en estos retos de más largo plazo para el pool blindado.

## Ejemplos para principiantes

### Ejemplo 1: La cerradura antigua

Imagina una caja fuerte con una cerradura que hoy es sólida. Una herramienta nueva, inventada en el futuro, podría abrirla rápidamente.

La criptografía poscuántica se parece a sustituir esa cerradura por un diseño que, según se espera, la nueva herramienta no podrá vulnerar.

En una blockchain, cambiar la cerradura es difícil porque cada billetera, nodo, exchange y dispositivo de hardware debe entender el nuevo diseño.

### Ejemplo 2: La caja de recibos públicos

Los datos de una blockchain transparente son como poner todos los recibos en una caja pública para siempre. Aunque hoy nadie pueda reconocer todos los patrones, las herramientas futuras podrían descubrir más.

El Zcash blindado busca evitar que esos recibos se publiquen desde el principio. Eso ayuda a proteger la privacidad a largo plazo, pero igualmente hay que revisar la cerradura que protege el sistema blindado pensando en un futuro cuántico.

### Ejemplo 3: El plan de salida

La posibilidad de recuperación es como planear una ruta de salida antes de que haya un incendio. Ojalá no haga falta, pero es mucho más seguro diseñarla con anticipación que durante una emergencia.

ZIP 2005 encaja con esta idea para las notas de Orchard.

## Qué pueden hacer los usuarios hoy

Los usuarios no necesitan alarmarse. Hoy no hay computadoras cuánticas públicas grandes capaces de romper la criptografía desplegada en las blockchains.

Aun así, los buenos hábitos ayudan:

- Siempre que sea posible, usar Zcash blindado.
- Evitar reutilizar direcciones.
- Mantener las billeteras actualizadas.
- Seguir los anuncios de actualizaciones de red de Zcash.
- Estar atentos a los ZIP y a las recomendaciones de las billeteras sobre recuperación o migración.
- No asumir que la actividad transparente es privada.
- No trasladar fondos por rumores; esperar recomendaciones claras de los desarrolladores de Zcash de confianza y de los equipos de las billeteras.

## Retos

Las actualizaciones poscuánticas son difíciles para todas las blockchains.

Entre los retos habituales se encuentran:

- Claves y firmas más grandes
- Transacciones más grandes
- Mayores costos de verificación
- Más uso del ancho de banda
- Nuevas auditorías de seguridad
- Compatibilidad con las hardware wallet
- Rendimiento de las billeteras móviles
- Integración con exchanges y servicios de custodia
- Filtraciones de privacidad durante la migración
- Acuerdo de la comunidad sobre los cambios de consenso

Para Zcash, lo más difícil no es solamente mantener las monedas gastables. El reto es mantenerlas gastables y preservar la privacidad que distingue a Zcash.

## Resumen

Las computadoras cuánticas podrían llegar a amenazar parte de la criptografía que usan las blockchains. La criptografía poscuántica es la solución a largo plazo, pero debe implementarse con cuidado.

Zcash todavía no es completamente poscuántico. Sin embargo, Zcash tiene fortalezas importantes: las transacciones blindadas reducen la exposición pública, la red cuenta con un historial de actualizaciones criptográficas y la investigación y las propuestas actuales —incluidas ZIP 2005 y la posibilidad de recuperación de Ironwood, la propuesta de firma transparente de Bonsai, el Proyecto Tachyon y el proyecto Epoch— ya buscan abordar los futuros riesgos cuánticos.

La idea principal para quienes empiezan es sencilla: la privacidad de hoy reduce la exposición de datos en el futuro, y las actualizaciones cuidadosas pueden ayudar a Zcash a avanzar hacia una seguridad más sólida en la era cuántica sin sacrificar la facilidad de uso.

## Páginas relacionadas

- [¿Es Zcash poscuántico?](/zcash-tech/is-zcash-post-quantum) - Qué cambió en Ironwood, qué sigue expuesto y una tabla del estado con fechas
- [Pools blindados](/using-zcash/shielded-pools) - Cómo las transacciones blindadas de Zcash protegen los detalles de las transacciones
- [Halo](/zcash-tech/halo) - El sistema de pruebas de Zcash sin configuración confiable
- [ZKP y zk-SNARKs](/zcash-tech/zk-snarks) - Cómo funcionan las pruebas de conocimiento cero en Zcash
- [Claves de visualización](/zcash-tech/viewing-keys) - Cómo funciona la divulgación selectiva para Zcash blindado
- [Zcash Activos blindados](/zcash-tech/zcash-shielded-assets) - Futuros activos blindados y compatibilidad con activos privados

## Referencias

- [NIST: primeros estándares definitivos de cifrado poscuántico](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)
- [Proyecto de criptografía poscuántica de NIST](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [ZIP 2005: Orchard Quantum Recoverability](https://zips.z.cash/zip-2005)
- [Proyecto Tachyon](https://tachyon.z.cash/)
- [Bonsai (propuesta Zakura)](https://bonsai.zakura.com/)
- [Epoch: criptografía preparada para el futuro para Zcash (Shielded Labs)](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/)
- [Especificación del protocolo Zcash](https://zips.z.cash/protocol/protocol.pdf)
- [Libro de Halo 2](https://zcash.github.io/halo2/)
