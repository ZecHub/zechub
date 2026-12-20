<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Non-Custodial_Exchanges.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# <img src="/content-images/ZEC-USD-a2189a84b9.webp" alt="Texto alternativo" width="50"/>   Exchanges sin custodia

## En resumen

* Un exchange sin custodia te permite intercambiar monedas desde tu propia billetera. Conservas tus claves privadas y ningún exchange guarda tus fondos.
* Conservar tus claves te protege frente a hackeos y fallos de un exchange. La privacidad es un tema aparte.
* El depósito que envías desde otra red, como Solana o Ethereum, es público en esa red. El servicio de swap también ve tus direcciones y los datos de conexión.
* Algunas rutas de swap envían ZEC a una dirección transparente, que es pública.
* Tu ZEC pasa a ser privado cuando está en una dirección blindada. Protégelo en tu propia billetera antes de gastarlo.

## Explicación principal

[Zcash Exchanges sin custodia](/dex)

En el mundo del trading de criptomonedas, que evoluciona constantemente, los exchanges sin custodia, también conocidos como exchanges descentralizados o DEX, permiten operar sin entregar los fondos a una cuenta de exchange. Conservas tus propias claves, pero eso no significa que no intervenga nadie más. Según la ruta, un swap puede pasar por un sitio web o una aplicación de billetera, un servicio de enrutamiento, contratos inteligentes, solvers y puentes.

Los exchanges que aparecen arriba te permiten obtener e intercambiar Zcash desde tu propia billetera. La privacidad de un swap depende del servicio, de la red desde la que pagas y de si tu ZEC termina en una dirección blindada. Las secciones siguientes explican la diferencia.

### **Cómo funcionan los exchanges sin custodia**

Los exchanges sin custodia, también conocidos como exchanges descentralizados (DEX), son plataformas que facilitan el trading de criptomonedas sin exigir que los usuarios depositen sus fondos en el propio exchange. En su lugar, los usuarios conservan el control de sus claves privadas y operan desde sus propias billeteras. Los swaps cross-chain siguen dependiendo de terceros para cotizar, enrutar y liquidar la operación (véase más abajo).

Esto puede mejorar la seguridad, ya que los usuarios no dependen del exchange para custodiar sus activos, lo que reduce el riesgo de hackeos o de una gestión inadecuada. Sin embargo, por sí solo no hace que un swap sea privado. Las transacciones en exchanges sin custodia suelen usar contratos inteligentes, que son públicos, y el servicio que utilizas puede seguir viendo tus direcciones y datos de conexión.

Una ventaja clave de los exchanges de criptomonedas sin custodia es el mayor control que ofrecen a los usuarios sobre sus activos. Como estos exchanges no conservan los activos, los usuarios mantienen la plena propiedad y el control de sus monedas digitales.

### **Exchanges sin custodia frente a exchanges con custodia**

**#1 Seguridad**: Los exchanges sin custodia eliminan la necesidad de mantener fondos en una cuenta de exchange centralizada. Los usuarios conservan el control de sus claves privadas, lo que reduce el riesgo de hackeos, ataques internos y fallos de plataforma que pueden afectar a los exchanges con custodia. Los swaps cross-chain aún pueden mantener fondos durante un breve periodo en una dirección de depósito o un puente mientras se liquida la operación.

**#2 Privacidad**: Los swaps sin custodia normalmente no requieren una cuenta de exchange, así que a menudo puedes evitar registrarte con un correo electrónico o un documento de identidad. Eso no equivale a anonimato. El depósito que envías en la red de origen (por ejemplo, Solana o Ethereum) es público en esa red, y el servicio aún puede ver las direcciones de tu billetera, tu dirección IP y los detalles del swap. La privacidad en el lado de Zcash depende de dónde llegue tu ZEC (véase más abajo).

**#3 Descentralización**: Los exchanges sin custodia se ajustan mejor al espíritu descentralizado de las criptomonedas. Los usuarios tienen más autonomía y control sobre sus operaciones, en consonancia con los principios generales de la tecnología blockchain.

En los exchanges con custodia, el nivel de descentralización suele ser mínimo en la mayoría de las plataformas centralizadas, donde el equipo o los responsables del exchange gestionan los datos y la información de los usuarios.

**#4 Adaptación a los cambios normativos**: Los exchanges sin custodia suelen adaptarse mejor a los cambios en la regulación. Como no mantienen los fondos de los usuarios, podrían afrontar menos dificultades de cumplimiento que los exchanges con custodia.

**#5 Innovación y experimentación**: Los exchanges sin custodia impulsan con frecuencia la innovación en el sector cripto. Promueven el desarrollo de tecnologías descentralizadas, como los creadores de mercado automatizados (AMM) y las aplicaciones de finanzas descentralizadas (DeFi).

**#6 Acceso global**: Los exchanges sin custodia suelen ofrecer acceso a criptomonedas a usuarios de todo el mundo, incluidas regiones donde los obstáculos regulatorios pueden limitar la disponibilidad de los servicios de exchange con custodia.

**#7 Sin requisitos de KYC**: Muchos exchanges sin custodia no piden documentos de identidad de antemano. La mayoría sigue comprobando las direcciones de las billeteras en bases de datos de cumplimiento normativo, y un swap puede retrasarse, bloquearse o rechazarse si se detecta algo sospechoso. Revisa las condiciones del servicio antes de confiar en él.

### **Qué protege Zcash y qué no**

La privacidad de Zcash proviene de las direcciones blindadas. Cuando ZEC se mueve entre direcciones blindadas, el emisor, el receptor, el importe y el memo se cifran en la red de Zcash. Consulta [Pools blindados](/using-zcash/shielded-pools) para saber cómo funciona.

Hay aspectos de un swap que Zcash no puede ocultar:

- **La red de origen.** Los fondos que envías desde Solana, Ethereum u otra red pública son visibles en esa red, incluida tu dirección y el importe.
- **La dirección receptora.** Algunas rutas de swap envían ZEC a una dirección transparente. Por ejemplo, NEAR Intents indica que ZEC está disponible solo para [direcciones transparentes](https://docs.near-intents.org/resources/chain-support). ZEC enviado a una dirección transparente (t1 o t3) es público, como ocurre con Bitcoin. Protegerlo después protege lo que hagas a continuación, pero la transferencia entrante y la transacción de protección siguen siendo visibles.
- **El servicio.** La aplicación y cualquier servicio de enrutamiento ven las direcciones e importes que les proporcionas, además de datos de conexión como tu dirección IP.

Envía el ZEC a una billetera que controles y protégelo antes de gastarlo. [Usar ZEC con privacidad](/guides/using-zec-privately) explica los pasos siguientes.

### **Quién interviene en un swap**

Veamos como ejemplo un swap enrutado a través del servicio NEAR Intents 1Click. Sus [condiciones de la API](https://docs.near-intents.org/security-compliance/terms-of-service) tratan estos elementos por separado:

- **La interfaz**: el sitio web o la billetera que utilizas. Puede estar gestionada por Intents Technology o por un tercero con sus propias condiciones.
- **1Click**: un servicio de enrutamiento y liquidación gestionado por Intents Technology Limited. Envías fondos a una dirección de depósito creada para tu cotización. La documentación indica que 1Click no toma la custodia de los fondos, pero las condiciones señalan que los activos pueden mantenerse o bloquearse en la infraestructura de puentes mientras se procesa una transferencia.
- **El protocolo**: los contratos inteligentes de NEAR Intents.
- **Los solvers**: terceros independientes que completan la cotización.
- **Los puentes**: las transferencias nativas de ZEC a través del puente PoA, operado por Intents Technology.

NEAR Intents también [comprueba los flujos de cotización integrados](https://docs.near-intents.org/security-compliance/risk-and-compliance) con varias bases de datos AML e indica que la cobertura varía según el flujo y la integración. Según sus condiciones, un swap marcado puede retrasarse, bloquearse, congelarse o rechazarse.

### **Qué compartes durante un swap**

- La dirección de ZEC que recibe el swap y una dirección de reembolso en la red de origen.
- El activo y el importe, además de la transacción de depósito que envías, que es pública en la red de origen.
- Datos de conexión. Las condiciones de 1Click indican que Intents Technology puede recopilar metadatos de solicitudes, direcciones IP y direcciones de billeteras; la política de privacidad de near.com incluye la dirección IP, la ubicación y datos del navegador y el dispositivo.
- Cualquier información adicional que recopile la aplicación, como otras direcciones de billetera conectadas. Las aplicaciones también pueden someter tu billetera a sus propias comprobaciones de cumplimiento normativo.

## Analogía / Cómo se ve

Un exchange con custodia funciona como un banco. Abres una cuenta, dejas tu dinero en su bóveda y le pides al banco que opere por ti.

Un swap sin custodia funciona como una ventanilla de cambio en una calle concurrida. Pasas dinero en efectivo por la ventanilla, recibes otra moneda y nunca dejas el dinero con el empleado. La gente en la calle puede verte acercarte y entregar el efectivo, igual que cualquiera puede ver tu depósito en la red de origen. El empleado ve tu cara y el importe.

Lo que ocurra después depende de ti. Guarda las monedas nuevas en un sobre sellado, usa una dirección blindada y nadie podrá seguirlas a partir de ahí.

## Consecuencias prácticas

### **Dónde consultar las condiciones y obtener ayuda**

Las condiciones cambian, así que lee las versiones vigentes antes de hacer un swap grande.

- **Empieza por la aplicación que usas.** Es tu principal punto de contacto. Las condiciones de la API de 1Click indican que Intents Technology no tiene una relación directa con los usuarios de las aplicaciones creadas sobre su tecnología.
- **NEAR Intents:** las condiciones y la política de privacidad de near.com/terms y near.com/privacy, además de las [condiciones de la API de 1Click](https://docs.near-intents.org/security-compliance/terms-of-service) y la información sobre [riesgos y cumplimiento normativo](https://docs.near-intents.org/security-compliance/risk-and-compliance).
- **Seguimiento y ayuda:** busca un swap en el [NEAR Intents Explorer](https://explorer.near-intents.org) o pregunta en [NEAR Intents Telegram](https://t.me/near_intents).
- **Swaps de THORChain y depósitos en Omni Bridge:** [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) acepta un ID de transacción o una dirección de Zcash y muestra qué ocurrió. Es gratis, no requiere claves y es de solo lectura.
- **Reembolsos:** un swap fallido puede devolverse a la dirección de reembolso que indicaste, pero las condiciones de near.com señalan que el reembolso no está garantizado. Las condiciones de 1Click también indican que no se consideran las solicitudes de recuperación por errores del usuario para importes inferiores a 300 USD.

Ahora exploremos algunos de los exchanges sin custodia disponibles que facilitan el trading de Zcash. Estas plataformas ofrecen una forma cómoda de obtener más monedas Zcash.

### **Resumen**

Los exchanges sin custodia, o DEX, te permiten operar desde tu propia billetera y conservar el control de tus claves privadas. Esto ayuda a mejorar la seguridad, pero la privacidad depende de la ruta: la red de origen es pública, el servicio ve tus direcciones y datos de conexión, y tu ZEC solo es privado cuando está en una dirección blindada.

Aunque los exchanges sin custodia ofrecen ventajas atractivas, es importante reconocer que también pueden tener inconvenientes, como posibles problemas de liquidez y una curva de aprendizaje más pronunciada para los usuarios con menos experiencia.

Como con cualquier decisión financiera, antes de elegir entre opciones de exchange sin custodia o con custodia, los operadores deben evaluar cuidadosamente sus prioridades, tolerancia al riesgo y familiaridad con la tecnología.

## Errores frecuentes

- **Creer que «sin custodia» significa «privado».** Conservar tus claves protege tus fondos frente a fallos del exchange. El depósito en la red de origen es público y el servicio ve tus direcciones y tu dirección IP.
- **Dejar ZEC intercambiado en una dirección transparente.** Si la ruta envía los fondos a una dirección t1 o t3, mueve el ZEC a una dirección blindada de tu propia billetera antes de gastarlo.
- **No comprobar la dirección de reembolso.** Un swap fallido puede volver a la dirección de reembolso que indicaste, y los reembolsos no están garantizados. Comprueba esa dirección antes de enviar los fondos.
- **Interpretar «sin KYC» como «sin comprobaciones».** La mayoría de los servicios comprueba las direcciones de las billeteras en bases de datos de cumplimiento normativo, así que un swap marcado puede retrasarse o bloquearse.

## Páginas relacionadas

- [DEX](/using-zcash/dex): exchanges sin custodia compatibles con ZEC.
- [Swaps centralizados](/using-zcash/centralized-swaps): servicios de swap instantáneo que funcionan sin una cuenta de exchange.
- [Exchanges con custodia](/using-zcash/custodial-exchanges): exchanges que guardan tus fondos en una cuenta.
- [Pools blindados](/using-zcash/shielded-pools): donde tu ZEC pasa a ser privado después de un swap.
- [Direcciones unificadas](/using-zcash/unified-addresses): la dirección de `u1` que la mayoría de las billeteras te proporciona para recibir ZEC.
- [Solana ZEC a blindado](/using-zcash/solana-zec-to-shielded): cómo mover ZEC desde Solana a una dirección blindada.
- [Usar ZEC con privacidad](/guides/using-zec-privately): qué hacer con tu ZEC cuando llegue.
- [Quién puede ver tu Zcash Payment](/start-here/who-can-see-your-zcash-payment): qué queda visible a cada lado de un pago.

**Última actualización:** octubre de 2026
