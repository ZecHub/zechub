<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Proyecto Tachyon

<FaqGlance items='[{"label":"Status","text":"Proposal in development. Not activated, and not part of NU7 (active since Nov 6, 2026)"},{"label":"Author","text":"Sean Bowe, first published April 2, 2025","href":"https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/"},{"label":"Goal","text":"Wallet sync that follows your activity, not the size of the chain"},{"label":"Long-term target","text":"More than 50,000 private payments per second"}]' />

## En resumen

- Hoy, una billetera protegida tiene que intentar descifrar una gran parte de la cadena de bloques para encontrar sus propios pagos. Esta es la principal razón por la que la sincronización de fondos protegidos es lenta.
- Tachyon lo reemplaza con **sincronización obliviosa**: la billetera obtiene lo que necesita sin escanearlo todo y sin revelar a un servidor qué partes solicitó.
- También traslada los detalles del pago de la cadena de bloques a la propia solicitud de pago, lo que simplifica el protocolo y hace que las billeteras tengan más responsabilidades.
- Es una propuesta, no una función ya implementada, y requiere un esfuerzo de ingeniería de una escala similar a la de la actualización Sapling.

## El problema que resuelve Tachyon

Zcash oculta para quién es un pago. Ese es precisamente el objetivo, pero plantea un problema incómodo: si nadie puede saber a quién pertenece un pago, ¿cómo encuentra tu propia billetera los tuyos?

En Bitcoin, esto es fácil. Las direcciones son públicas, así que una billetera puede preguntarle a un servidor «¿qué se envió a esta dirección?» y obtener una respuesta. Una billetera Zcash no puede hacer esa pregunta, porque al hacerlo revelaría exactamente lo que el conjunto protegido está diseñado para ocultar.

Por eso, Zcash hace algo distinto. El remitente cifra los detalles del pago y los incluye en la propia transacción. Tu billetera recorre entonces las transacciones de la cadena e intenta descifrarlas una por una. Casi todos los intentos fallan; los pocos que tienen éxito corresponden a tus pagos. Esto se llama **descifrado por prueba**. Es privado y correcto, pero lento.

![Hoy, una cartera de Zcash descarga todas las transacciones protegidas e intenta descifrar cada una, aunque casi todos los intentos fallan, para encontrar los pocos pagos que le pertenecen.](/content-images/tachyon-scanning-today.svg)

El problema es de qué depende el trabajo. El esfuerzo que hace tu billetera depende del tamaño de la cadena, no de cuántos pagos recibiste. Alguien que nunca ha recibido un pago hace casi tanto trabajo como alguien que los recibe a diario. A medida que crece Zcash, esto empeora para todos. En palabras de la propuesta, «simplemente no escala».

## Qué cambia Tachyon

Tachyon aborda el problema desde su raíz: deja de usar la cadena de bloques como canal de entrega de los secretos de pago.

En cambio, los detalles que necesitas se transmiten junto con la propia solicitud de pago, por otro canal. Una solicitud de pago, un URI o un código QR contiene la información que antes se cifraba en la transacción. Sean Bowe describe esto como la adopción, por primera vez, de **pagos fuera de banda** en un protocolo protegido de Zcash. Cuando la cadena deja de llevar esa información, tu billetera ya no tiene motivo para buscarla y desaparece el problema del descifrado por prueba.

Tu billetera todavía necesita conocer el estado actual de la cadena para poder gastar. Esa es la segunda parte del diseño, la **sincronización obliviosa**: una forma de que la billetera obtenga los datos específicos que necesita sin revelar al servidor cuáles solicitó.

![Con Tachyon, el remitente envía los detalles del pago al destinatario por un canal externo, y la billetera usa sincronización obliviosa para recuperar solo los datos que necesita, en lugar de escanear toda la cadena.](/content-images/tachyon-oblivious-sync.svg)
## Qué significaría para alguien que usa una billetera

- **La sincronización dejaría de crecer junto con la cadena.** El tiempo que tu billetera dedica a ponerse al día dependería de tu propia actividad, en lugar del tamaño de Zcash.
- **Los pagos se parecerían más a entregarle un billete a alguien.** La solicitud de pago incluiría lo que necesita el destinatario, por lo que el intercambio entre quien envía y quien recibe sería más importante que hoy.
- **Las billeteras asumirían más responsabilidad.** Como la cadena ya no conserva una copia cifrada de los detalles de tus pagos, perder los datos de tu billetera tendría más importancia. La copia de seguridad y la recuperación dejarían de ser una función del protocolo y pasarían a ser algo que el software de la billetera debe resolver correctamente.
- **Algunos elementos conocidos cambiarían de lugar.** Tachyon saca la diversificación de claves, las claves de visualización y las direcciones de pago del protocolo central y las deja en la capa de la billetera. Esta es una de las partes más trascendentales de la propuesta y aún se está definiendo.

## Qué ha ocurrido desde la propuesta

| Fecha | Evento |
|---|---|
| 2 de abril de 2025 | Sean Bowe publica la propuesta, [Tachyon: Escalando Zcash con sincronización oblivua](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| 15 de mayo de 2025 | Un seguimiento, [Tachyacción a distancia](https://seanbowe.com/blog/tachyaction-at-a-distance/), analiza las implicaciones para el consenso y el protocolo |
| julio de 2026 | Se publica [Zakura](/zcash-tech/zakura-node), un nodo completo creado conjuntamente por el equipo de Tachyon y Valar Group |
| 17 de septiembre de 2026 | El alcance acordado para NU7 no incluye Tachyon ([ZIP 259](https://zips.z.cash/zip-0259)) |
| 28 de septiembre de 2026 | Udon, un componente desarrollado inicialmente para Tachyon, se publica en Zakura Common, una biblioteca de criptografía compartida ([CoinDesk](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan)) |
| 6 de noviembre de 2026 | NU7 se activa en el bloque 3,543,405 con bloques objetivo de 25 segundos, sin un nuevo formato de transacción ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)) |

El informe de CoinDesk sobre la publicación de Udon es cuidadoso al hablar de sus límites: señala que Udon no demuestra la velocidad de Tachyon y que la actualización aún requiere más desarrollo y una revisión de seguridad antes de que pudiera considerarse para su activación. El mismo informe indica que el objetivo a largo plazo fijado por Sean Bowe y Dev Ojha es superar los 50,000 pagos privados por segundo.

Según un resumen de BigGo Finance sobre las declaraciones de Bowe y Ojha —una fuente secundaria—, el plan tiene tres partes: pruebas recursivas, para que un nodo verifique una prueba por bloque en lugar de una por cada transacción protegida; la compresión del conjunto de nullificadores; y la recuperación privada de información, para que las billeteras encuentren sus pagos sin revelar cuáles son. Tómese esto como una descripción de la intención, no como una especificación.
## Un análisis más detallado para lectores técnicos

Tachyon se describe como un cambio compatible hacia atrás en el protocolo Orchard. Podría implementarse como una actualización del pool Orchard existente o como un pool blindado separado al que se accede mediante un [torniquete](/zcash-tech/the-turnstile), el mismo mecanismo que Zcash usó para Ironwood. La elección afecta a la implementación, no al diseño.

Conserva varias cosas de Orchard: la rerandomización de claves RedPallas, los compromisos de valor homomórficos y las firmas de vinculación, así como la estructura de claves particionada que permite que un dispositivo delegue la generación de pruebas sin ceder la autoridad de gasto.

El trabajo de escalabilidad se basa en **datos portadores de pruebas**, una técnica en la que los datos viajan junto con una prueba de su propia corrección, de modo que al combinarlos con otros datos portadores de pruebas se produce algo que hereda y amplía esas pruebas. Esto permite comprimir una gran cantidad de trabajo verificado en algo pequeño y rápido de comprobar. Halo, descubierto por el equipo detrás de Zcash, hizo que los datos portadores de pruebas fueran lo bastante prácticos como para poder usarlos como base.

La tercera línea son los **agregados de transacciones blindadas**, que cambian la forma en que se comunican los cambios en el estado blindado y tienen efectos secundarios en el funcionamiento de la firma.

## Estado actual del trabajo

Tachyon es una **propuesta, no una funcionalidad ya implementada**. Se la nombró como candidata para NU7, pero NU7 está ahora en marcha y contiene algo distinto: bloques objetivo de 25 segundos, una nueva distribución de las comisiones por transacción y el fin de las transacciones de versión 4. No se ha fijado una fecha de activación para Tachyon, y su autor describe la propuesta como un plan viable que requiere un esfuerzo de ingeniería comparable al de Sapling, con algunas preguntas más difíciles dejadas deliberadamente para más adelante.

Ya hay avances relacionados que son visibles. [Zakura](/zcash-tech/zakura-node) ofrece una vista previa de algunos de los cambios a nivel de red, y la investigación de [recuperación de información privada](/zcash-tech/private-information-retrieval) busca abordar el mismo cuello de botella en el escaneo desde otro ángulo.

## Ideas erróneas comunes

- **Tachyon no está activo.** Ningún monedero lo usa hoy y ninguna actualización lo ha activado.
- **Tachyon no forma parte de NU7.** NU7 se activó el 6 de noviembre de 2026 sin incluirlo. Abarca bloques más cortos, el reciclaje de comisiones y el fin de las transacciones de versión 4.
- **Tachyon no es lo mismo que Ironwood.** Ironwood se activó en julio de 2026 y se ocupó del pool Orchard y del torniquete. Tachyon es una propuesta posterior e independiente sobre escalabilidad.
- **Tachyon no reduce la privacidad.** El objetivo es mantener la indistinguibilidad del libro mayor y eliminar el costo de escalabilidad, no sacrificar privacidad a cambio de velocidad.
- **La verificación de zk-SNARK nunca fue el cuello de botella.** La propuesta deja claro que la parte lenta es cómo los monederos descubren y coordinan el estado, no el costo de comprobar las pruebas.
- **Udon no es Tachyon.** Es un componente creado para Tachyon y publicado anticipadamente dentro del software compartido. No activa nada en la red.
## Glosario

| Término | Significado |
|---|---|
| Descifrado de prueba | Intentar descifrar las transacciones una por una para encontrar las dirigidas a ti |
| Distribución de secretos en banda | Incluir el secreto de pago dentro de la transacción en la cadena de bloques, como hace hoy Zcash |
| Pago fuera de banda | Pasar los detalles del pago directamente entre el remitente y el destinatario, en lugar de hacerlo a través de la cadena |
| Sincronización opaca | Obtener los datos de la cadena que necesita una billetera sin revelar qué datos se solicitaron |
| Datos portadores de Pro (PCD) | Datos que viajan con una prueba de su propia corrección, de modo que las pruebas se puedan combinar y comprimir |
| Agregado de transacciones protegidas | La forma de Tachyon de agrupar los cambios de estado protegidos, modificando cómo se comunican y firman |
| Indistinguibilidad de Ledger | La propiedad por la que no se puede distinguir unas transacciones protegidas de otras |

## Preguntas frecuentes

<FaqItem q="Will this make my wallet sync faster?">
Ese es el objetivo. El tiempo de sincronización dependería de tu propia actividad, en lugar del tamaño de la cadena. Aún no se ha publicado nada, así que todavía no hay una cifra medida que se pueda citar.
</FaqItem>

<FaqItem q="Do I need to do anything now?">
No. Tachyon es una propuesta. Si se adopta, llegaría mediante una actualización de la red con el aviso habitual.
</FaqItem>

<FaqItem q="Does removing viewing keys mean losing the ability to share read access?">
La propuesta traslada esa capacidad del protocolo central a la capa de la billetera. Cómo se vería esto en la práctica es una de las preguntas aún abiertas.
</FaqItem>

<FaqItem q="Is my money at risk if Tachyon ships?">
La implementación utilizaría una actualización de Orchard o un torniquete; ambos están diseñados para que el valor se mueva bajo reglas de contabilidad pública. La página [Ironwood](/zcash-tech/ironwood) explica cómo se utiliza un torniquete.
</FaqItem>

## Páginas relacionadas

- [Recuperación de información privada](/zcash-tech/private-information-retrieval) - otro enfoque para el mismo cuello de botella del escaneo de billeteras
- [Nodo Zakura](/zcash-tech/zakura-node) - un nodo desarrollado conjuntamente por el equipo de Tachyon y Valar Group
- [Ironwood](/zcash-tech/ironwood) - la actualización que se activó en julio de 2026, que a menudo se confunde con Tachyon
- [El torniquete](/zcash-tech/the-turnstile) - el mecanismo que podría usar Tachyon si se implementara como su propio pool
- [Seguridad poscuántica](/zcash-tech/post-quantum-security) - trabajo de protocolo a más largo plazo
- [Cómo está organizado Zcash](/start-here/how-zcash-is-organized) - quién está realizando este trabajo y cómo encaja el ecosistema

## Recursos

- [Tachyon: Escalando Zcash con sincronización obliviosa](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe, 2 de abril de 2025, la propuesta original
- [Acción taquiónica a distancia](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe, 15 de mayo de 2025, implicaciones para el consenso y el protocolo
- [Blog de Sean Bowe](https://seanbowe.com/blog/) - dónde se publica la serie Tachyon
- [tachyon.z.cash](https://tachyon.z.cash/) - sitio del proyecto
- [CoinDesk, 29 de septiembre de 2026](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan) - Udon lanzado en Zakura Common
- [CoinDesk, 6 de noviembre de 2026](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments) - NU7 entra en funcionamiento