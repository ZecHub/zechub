# Firma en frío de fondos blindados

> **Idea clave:** Una billetera complementaria ve lo necesario para crear y supervisar una transacción blindada. Solo la hardware wallet tiene autoridad para aprobar un gasto. Esa separación es la esencia de la firma en frío de fondos blindados.

## En resumen

- La firma en frío mantiene las claves de gasto en una hardware wallet y permite que una billetera complementaria en línea se encargue de todo lo demás.
- La billetera complementaria tiene claves de visualización (UFVK). Puede ver tu actividad blindada y preparar transacciones, pero no puede firmar un gasto.
- Las transacciones pasan de una a otra como PCZT (transacción Zcash creada parcialmente). El dispositivo la comprueba, la firma y la devuelve.
- Actualmente, la firma en frío de fondos blindados funciona con Ledger, Keystone y Hito, y las tres se están adaptando a Ironwood.

## Estado por dispositivo

| Dispositivo | Billetera complementaria | Conexión con la billetera complementaria | Ironwood |
|---|---|---|---|
| Ledger | Wallet Desktop de Ledger; la aplicación antigua Zondax se está retirando | USB o Bluetooth | Solo Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | Códigos QR (sin conexión) | Firmware 3.0.2 o posterior |
| Hito | La propia billetera Android de Hito | Códigos QR y Bluetooth | En desarrollo |

## Por qué se divide el trabajo

Una transacción blindada es más compleja que una transparente. Incluye notas, anuladores, pruebas zero-knowledge y firmas. Una hardware wallet tiene poca memoria y capacidad de cálculo, por lo que no debería encargarse de todo. La firma en frío divide el trabajo según lo que requiere confianza:

| Paso | Función | Dónde se ejecuta |
|---|---|---|
| Construcción | Selecciona las notas que se gastarán, establece las entradas, las salidas y las comisiones, y deriva los anuladores | Billetera complementaria |
| Generación de pruebas | Genera la prueba zero-knowledge (Halo 2 para Orchard y Ironwood, Groth16 para Sapling) | Billetera complementaria |
| Firma | Produce la firma que autoriza el gasto | Hardware wallet |

Generar pruebas y firmar son tareas distintas. Una prueba demuestra que la transacción cumple las reglas del protocolo. Una firma demuestra que el propietario aprueba esta transferencia concreta. Generar pruebas es costoso y no requiere autoridad secreta. Firmar es sencillo y requiere las claves de gasto, por eso se hace en el dispositivo.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Claves: qué puede tener la billetera complementaria y qué no

Cada pool blindado deriva sus claves en forma de árbol a partir de una raíz. La autoridad para gastar y la capacidad de visualización son ramas distintas, y la derivación solo funciona en un sentido: una clave de visualización no se puede convertir en una clave de gasto.

- **Clave de gasto.** Autoriza los gastos. En la firma en frío, permanece dentro de la hardware wallet y nunca se exporta.
- **Clave de visualización completa (FVK), compartida como Full Viewing Key unificada (UFVK).** Se deriva de la clave de gasto. Permite que el software detecte y descifre la actividad blindada de la billetera, incluidos los pagos salientes, y calcule los saldos. No puede autorizar un gasto.
- **Direcciones diversificadas.** Muchas direcciones invinculables comparten una clave de visualización, por lo que generar más no aumenta el trabajo de búsqueda.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Derivación de claves en Sapling y Orchard: una clave de gasto se ramifica en una clave que autoriza gastos y una clave de visualización completa" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash ya separa ambas claves en el protocolo, así que los fabricantes de hardware wallets se basan en esa estructura existente en vez de inventar una propia.

> **Consideración de privacidad.** Una billetera complementaria que tenga la UFVK no puede robar tus fondos, pero sí puede ver toda tu actividad blindada. Tiene autoridad para visualizar, no solo «información pública». Instala únicamente software complementario en el que confíes.

## Aislamiento de claves

El aislamiento de claves significa que las claves que autorizan gastos nunca salen de la hardware wallet. Si el ordenador o el teléfono que ejecuta la billetera complementaria está comprometido, un atacante podría observar lo que haces o alterar una transacción sin firmar antes de que se firme, pero no puede extraer las claves de gasto del dispositivo. Por eso, el dispositivo debe mostrarte lo que está a punto de firmar y verificarlo por sí mismo, en vez de firmar cualquier cosa que envíe la billetera complementaria.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Aislamiento de claves: la billetera complementaria prepara la transacción y solo la hardware wallet puede firmarla" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: el formato de transferencia

PCZT significa transacción Zcash creada parcialmente. Es un contenedor estándar que permite transferir una transacción entre quienes la construyen. Así, un ordenador potente puede ensamblar y demostrar la transacción, mientras que un dispositivo con recursos limitados solo la comprueba y firma.

| # | Función | Qué hace |
|---|---|---|
| 1 | Creador | Inicia PCZT con datos globales, como la versión de la transacción, el identificador de la rama de consenso y las banderas del pool |
| 2 | Constructor | Añade las entradas y salidas previstas en los pools transparente, Sapling, Orchard o Ironwood |
| 3 | Finalizador de entradas y salidas | Declara que las entradas y salidas están completas, calcula los datos de la firma de enlace y firma los gastos ficticios cuando es necesario |
| 4 | Actualizador | Adjunta contexto para las funciones posteriores, como claves de visualización, anchors y testigos de Merkle |
| 5 | Generador de pruebas y firmante | Generan la prueba y las firmas. En las versiones actuales de PCZT, estas dos funciones son independientes y pueden ejecutarse en secuencia o en paralelo |
| 6 | Combinador | Fusiona PCZT cuando distintos dispositivos trabajan en la misma transacción |
| 7 | Finalizador de gastos y extractor | Comprueba que esté presente todo lo necesario, elimina los datos intermedios y produce la transacción final lista para difundirse |

Un firmante no puede aceptar un bloque de datos arbitrario y firmarlo. Necesita datos suficientes para confirmar que lo que firma coincide con lo que quieres aprobar, como los importes y las direcciones de los destinatarios, sin superar los estrictos límites de memoria y tamaño del firmware. Delegar la generación de pruebas también implica que quien las genera ve los valores de las notas, los destinatarios y los compromisos, aunque nunca obtiene autoridad para gastar.

Dos propuestas abordan esta misma limitación desde perspectivas distintas: una subvención de investigación para crear un proceso de generación de pruebas de tiempo constante para hardware wallets de código abierto ([subvención #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) y la propuesta [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), un firmante de código abierto sin conexión que transfiere un PCZT a través de una separación de red. Ambas son propuestas, no productos disponibles.

Una propuesta de junio de 2026 para crear un conjunto compartido de pruebas de interoperabilidad de PCZT no recibió financiación de Zcash Community Grants, así que actualmente no existe un conjunto de pruebas común para las distintas implementaciones ([debate en el foro](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Los dispositivos Ledger tienen un Secure Element que mantiene el material de las claves aislado del host. Un dispositivo Ledger necesita una aplicación para cada moneda, y Zcash ha tenido dos.

**Aplicación antigua: Zondax «Zcash Shielded».** La creó Zondax, un desarrollador externo, y se usaba con billeteras complementarias como Zkool. Ledger anunció que dejaría de ofrecerla el 5 de noviembre de 2026 y pidió a los usuarios que trasladaran sus fondos antes de esa fecha. Consulta las páginas de asistencia de Ledger para conocer su estado actual.

**Compatibilidad nativa: Wallet Desktop de Ledger.** Desde septiembre de 2026, Wallet Desktop de Ledger admite directamente Zcash blindado, y cada transferencia se aprueba en el dispositivo Ledger. Solo admite ZEC guardado en Ironwood. No muestra ni gestiona fondos Orchard o Sapling. Según la página original, requiere Wallet Desktop 4.21 o posterior de Ledger y la aplicación 3.9.4 o posterior para el dispositivo Zcash. Admite transferencias privadas entre direcciones blindadas, blindaje, desblindaje y memos. ZEC blindado todavía no está disponible en la aplicación móvil de Ledger.

**Qué sale del dispositivo.** La aplicación Zcash de Ledger puede exportar una clave de visualización, ya sea una UFVK o una FVK de Orchard. No tiene ninguna función para devolver la clave de gasto. El ordenador guarda la UFVK para sincronizar y consultar el saldo. El dispositivo genera la firma que autoriza el gasto, y el host solo recibe esa firma. El host se encarga de generar la prueba, de la firma de enlace y del ensamblaje final.

**Compatibilidad de cuentas.** La aplicación antigua usaba un esquema distinto para derivar las cuentas blindadas, así que las cuentas Sapling no se pueden reproducir directamente con la nueva aplicación. Por eso, dejar de ofrecer la aplicación antigua es importante para quienes la usaban.

**Zkool.** Zkool es la sucesora de Ywallet, que dejó de recibir actualizaciones, y dependía de la aplicación Zondax para comunicarse con los dispositivos Ledger. Las fuentes que pude consultar no indican cómo se conectará Zkool a los dispositivos Ledger cuando deje de estar disponible la aplicación antigua.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone y Hito: qué recibe la billetera complementaria y qué permanece en el dispositivo" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone es una hardware wallet sin conexión: durante la firma, intercambia datos con la billetera complementaria únicamente mediante códigos QR, nunca por cable ni por una conexión inalámbrica.

Al conectar Keystone a una billetera complementaria como Zodl (antes Zashi), la UFVK se transfiere de Keystone a la aplicación. La aplicación la usa para encontrar transacciones blindadas entrantes, calcular los saldos y consultar la actividad blindada. La frase semilla y las claves de gasto permanecen en Keystone, y nada de lo que sale del dispositivo basta para mover fondos. Por eso, esta combinación se considera almacenamiento en frío de fondos blindados.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone envía su clave de visualización a la aplicación complementaria mediante un código QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Para gastar, la billetera complementaria construye la transacción y muestra un código QR sin firmar. Keystone lo escanea, lo analiza, muestra los detalles en la pantalla para que los verifiques, lo firma y devuelve el resultado firmado como un código QR para que la aplicación lo difunda.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Flujo de gasto de Keystone: código QR sin firmar hacia el dispositivo y código QR firmado de vuelta a la aplicación" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Para Ironwood, la guía de migración de Keystone requiere firmware 3.0.2 o posterior en Keystone 3 Pro, que corresponde al firmware de Cypherpunk. Una vez que cambies a ese firmware, no podrás volver al firmware Multi-Coin o Bitcoin-Only. El firmware 3.0.2 añade la firma por lotes de PCZT para Zcash. La guía menciona Zodl 3.9.0 o posterior, Vizor 0.0.39 o posterior y Noir como billeteras complementarias, y señala que los fondos Orchard no caducan y que no hay una fecha límite para migrar. Consulta la [guía de migración](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07) de KeystoneIronwood.

## Hito

Hito sigue un modelo parecido, pero incluye su propia billetera Android. Al configurar la cuenta de hardware, la aplicación recibe la UFVK, la dirección unificada, la huella de la frase semilla ZIP-32 y la red. La huella solo identifica qué cuenta es cada una y no permite gastar. La aplicación nunca recibe la frase semilla ni las claves de gasto.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Configuración de Hito: la aplicación Android recibe la clave de visualización, la dirección, la huella de la frase semilla y la red" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Según los hitos de desarrollo publicados por Hito, ya funciona el proceso de crear la PCZT sin firmar, exportarla, firmarla sin conexión e importar de nuevo la PCZT firmada. También funcionan el transporte Bluetooth y la exportación de la PCZT firmada mediante códigos QR BBQr. El firmware estable y una versión de distribución más amplia aún estaban en desarrollo cuando se revisó esta página por última vez.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Flujo de firma de Hito: la aplicación crea la PCZT, Hito la firma sin conexión y la aplicación importa la PCZT firmada" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Qué cambió Ironwood para los firmantes

Ironwood (NU6.3) se activó el 28 de julio de 2026 en el bloque 3 428 143. Es un nuevo pool blindado basado en el protocolo Orchard, con su propio árbol de compromisos, conjunto de anuladores y pool de valor. Orchard pasó a ser solo para gastos, así que los nuevos fondos blindados se envían a Ironwood. Consulta [Ironwood](/zcash-tech/ironwood) para saber por qué.

Para las hardware wallets, esto significa:

- **Las claves de visualización siguen funcionando.** [ZIP 326](https://zips.z.cash/zip-0326) asocia un receptor y su clave de visualización entrante al protocolo Orchard en vez de a un solo pool, así que la misma clave descifra las notas de Orchard y Ironwood. Aun así, las billeteras y los dispositivos tenían que actualizarse para admitir el nuevo pool.
- **Una nueva versión de PCZT.** Según la página original, Ironwood añadió PCZT v2 con un paquete Ironwood independiente, transacciones de versión 6 y un nuevo sighash. En ese sighash se excluyen los anchors Orchard y Ironwood, así que el dispositivo debe volver a calcularlo por sí mismo en vez de confiar en lo que la billetera complementaria dice que está aprobando. El modelo de aislamiento no cambia: el dispositivo sigue devolviendo solo la firma que autoriza el gasto.
- **La migración requiere muchas firmas.** El importe que se transfiere entre pools es público, así que las billeteras pueden dividir la migración en varias transacciones a lo largo del tiempo. Por eso es importante que las hardware wallets admitan la firma por lotes de PCZT. La guía de Keystone describe la opción «Migrar con privacidad» de Zodl, que divide el saldo en importes estándar y distribuye las difusiones en el tiempo. También señala que migrar todo el saldo en una sola transacción revela el importe total.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Cómo evolucionó la compatibilidad de las hardware wallets de Sapling a Orchard y luego a Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Preguntas frecuentes

<FaqItem q="¿La billetera complementaria puede gastar mis fondos?">

No. Tiene una clave de visualización, que permite consultar la actividad, pero no crear la firma que autoriza el gasto. Solo puede hacerlo la hardware wallet.

</FaqItem>

<FaqItem q="¿La billetera complementaria puede ver mi saldo y mis transacciones?">

Sí. Una UFVK expone toda la actividad blindada de los pools que cubre, incluidos los pagos salientes. La firma en frío protege tus fondos, pero no tu privacidad frente a la aplicación complementaria.

</FaqItem>

<FaqItem q="¿Qué pasa si mi ordenador tiene malware?">

Un atacante podría observar lo que haces o alterar una transacción sin firmar. La pantalla del dispositivo te protege: comprueba allí el importe y el destinatario, porque el dispositivo verifica y firma por su cuenta.

</FaqItem>

<FaqItem q="¿Por qué la hardware wallet no puede hacerlo todo?">

Las pruebas blindadas requieren más memoria y capacidad de cálculo de las que tiene un dispositivo de firma. Generar pruebas no requiere autoridad secreta, así que se encarga la billetera complementaria y el dispositivo solo firma.

</FaqItem>

<FaqItem q="¿Tengo que hacer algo por el cambio de la aplicación Ledger?">

Si usabas la aplicación antigua «Zcash Shielded» de Zondax, Ledger anunció que dejaría de ofrecerla el 5 de noviembre de 2026 y recomendó trasladar los fondos antes de esa fecha. Wallet Desktop de Ledger solo admite Ironwood ZEC, así que consulta las páginas de asistencia de Ledger antes de trasladar fondos Sapling o Orchard.

</FaqItem>

## Recursos

- [Keystone: Zcash Ironwoodguía de migración](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: cómo usar tu saldo privado de ZEC en Wallet Desktop de Ledger](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Un camino para Ledger y Zcash (foro)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: billeteras y bibliotecas actualizadas (foro)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito solicitud de subvención para hardware wallet (foro)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Páginas relacionadas

- [Claves de visualización](/zcash-tech/viewing-keys) - qué pueden y qué no pueden hacer las claves de visualización
- [Ironwood](/zcash-tech/ironwood) - el pool cuya adopción cambió la compatibilidad con hardware wallets
- [Halo](/zcash-tech/halo) - el sistema de pruebas detrás de Orchard y Ironwood
- [Zcash Sincronización de billeteras](/zcash-tech/zcash-wallet-syncing) - cómo encuentra tus notas una billetera complementaria
