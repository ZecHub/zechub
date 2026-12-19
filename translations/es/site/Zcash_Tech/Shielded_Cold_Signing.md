# Firma en frío de transacciones blindadas

> **Idea clave:** una billetera complementaria ve lo que necesita para construir y supervisar una transacción blindada. Solo la billetera de hardware tiene autoridad para aprobar un gasto. Esa división es precisamente el objetivo de la firma en frío de transacciones blindadas.

## En resumen

- La firma en frío mantiene la clave de gasto en una billetera de hardware y permite que una billetera complementaria en línea se encargue de todo lo demás.
- La billetera complementaria tiene una clave de visualización (UFVK). Puede ver tu actividad blindada y preparar transacciones, pero no puede firmar un gasto.
- Las transacciones viajan entre ambas como una PCZT (transacción parcialmente Zcash creada). El dispositivo la comprueba, la firma y la devuelve.
- Actualmente, la firma en frío de transacciones blindadas funciona con Ledger, Keystone y Hito, y los tres se están adaptando a Ironwood.

## Estado por dispositivo

| Dispositivo | Billetera complementaria | Conexión con la billetera complementaria | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; la aplicación anterior Zondax se está retirando | USB o Bluetooth | Solo Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | Códigos QR (sin conexión) | Firmware 3.0.2 o posterior |
| Hito | La billetera Hito Android propia | Códigos QR y Bluetooth | En desarrollo |

## Por qué se divide el trabajo

Una transacción blindada es más compleja que una transparente. Incluye notas, nullificadores, pruebas de conocimiento cero y firmas. Una billetera de hardware tiene poca memoria y capacidad de procesamiento, así que no debería encargarse de todo. La firma en frío divide el trabajo según lo que debe ser confiable:

| Paso | Qué hace | Dónde se ejecuta |
|---|---|---|
| Construcción | Elige las notas que se gastarán, establece las entradas, las salidas y las comisiones, y deriva los nullificadores | Billetera complementaria |
| Generación de pruebas Pro | Genera la prueba de conocimiento cero (Halo 2 para Orchard y Ironwood, Groth16 para Sapling) | Billetera complementaria |
| Firma | Pro Genera la firma que autoriza el gasto | Billetera de hardware |

Pro La generación de pruebas y la firma son cosas distintas. Una prueba demuestra que la transacción cumple las reglas del protocolo. Una firma demuestra que el propietario aprueba esta transferencia específica. Pro La generación de pruebas es costosa y no requiere autoridad secreta. Firmar es sencillo y requiere la clave de gasto, por eso debe hacerse en el dispositivo.

![Proceso de firma en frío protegida](/content-images/cold-signing-process.webp)
## Claves: qué puede y qué no puede tener la cartera complementaria

Cada pool protegido deriva sus claves como un árbol a partir de una sola raíz. La autoridad para gastar y la capacidad de visualización son dos ramas separadas, y la derivación solo funciona en una dirección: una clave de visualización no se puede convertir de nuevo en una clave de gasto.

- **Clave de gasto.** Autoriza gastos. En la firma en frío permanece dentro de la cartera de hardware y nunca se exporta.
- **Clave de visualización completa (FVK), compartida como una Full Viewing Key unificada (UFVK).** Se deriva de la clave de gasto. Permite que el software detecte y descifre la actividad protegida de la cartera, incluidos los pagos salientes, y calcule los saldos. No puede autorizar un gasto.
- **Direcciones diversificadas.** Muchas direcciones no vinculables comparten una clave de visualización, por lo que generar más direcciones no añade trabajo de escaneo.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Key derivation in Sapling and Orchard: a spending key branches into a spend-authorizing key and a full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash ya separa ambas a nivel de protocolo, así que los fabricantes de carteras de hardware se basan en la estructura existente en lugar de inventar la suya propia.

> **Advertencia sobre privacidad.** Una cartera complementaria que tenga la UFVK no puede robar tus fondos, pero sí puede ver toda tu actividad protegida. Tiene autoridad de visualización, no solo «información pública». Instala software complementario en el que confíes.

## Aislamiento de claves

El aislamiento de claves significa que las claves que pueden autorizar un gasto nunca salen de la cartera de hardware. Si el ordenador o el teléfono que ejecuta la cartera complementaria está comprometido, un atacante podría observar lo que haces o alterar una transacción sin firmar antes de que se firme, pero no puede extraer la clave de gasto del dispositivo. Por eso el dispositivo debe mostrarte qué está a punto de firmar y verificarlo por sí mismo, en lugar de firmar cualquier cosa que envíe la cartera complementaria.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Key isolation: the companion wallet prepares the transaction, and only the hardware wallet can sign it" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: el formato de transferencia

PCZT significa transacción parcialmente creada Zcash. Es un contenedor estándar que transporta una transacción entre quienes la construyen, de modo que un ordenador potente pueda ensamblarla y generar su prueba, mientras que un dispositivo con recursos limitados solo la compruebe y la firme.

| # | Función | Qué hace |
|---|---|---|
| 1 | Creador | Inicia la PCZT con datos globales, como la versión de la transacción, el identificador de rama de consenso y los indicadores de pool |
| 2 | Constructor | Añade las entradas y salidas previstas en los pools transparente, Sapling, Orchard o Ironwood |
| 3 | Finalizador de E/S | Declara que las entradas y salidas están completas, calcula los datos de la firma de vinculación y firma gastos ficticios cuando es necesario |
| 4 | Actualizador | Adjunta contexto para funciones posteriores, como claves de visualización, anclas y testigos de Merkle |
| 5 | Prover y firmante | Generan la prueba y las firmas. En las versiones actuales de PCZT, estas dos funciones son independientes y pueden ejecutarse en secuencia o en paralelo |
| 6 | Combinador | Fusiona PCZTs cuando distintos dispositivos trabajan en la misma transacción |
| 7 | Finalizador de gastos y extractor | Comprueba que esté presente todo lo necesario, elimina los datos intermedios y produce la transacción final lista para difundirse |

Un firmante no puede aceptar un bloque de datos arbitrario y firmarlo. Necesita suficientes datos para confirmar que lo que firma coincide con lo que pretendes aprobar, como los importes y las direcciones de los destinatarios, sin exceder los límites estrictos de memoria y tamaño del firmware. Delegar la generación de pruebas también significa que quien las genera ve los valores de las notas, los destinatarios y los compromisos, aunque nunca obtiene autoridad para gastar.

Dos propuestas intentan abordar la misma limitación desde distintos ángulos: una subvención de investigación para un flujo de generación de pruebas de tiempo constante destinado a carteras de hardware de código abierto ([Subvención #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) y la propuesta [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), un firmante de código abierto aislado de la red que transmite un PCZT a través de un espacio aislado. Ambas son propuestas, no productos lanzados.

Una propuesta de junio de 2026 para una suite compartida de pruebas de interoperabilidad de PCZT no recibió financiación de Zcash Community Grants, así que hoy no existe una suite de pruebas común para las implementaciones ([hilo del foro](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).
## Ledger

Los dispositivos Ledger tienen un elemento seguro que mantiene el material de claves aislado del equipo anfitrión. Un dispositivo Ledger necesita una aplicación para cada moneda, y Zcash ha tenido dos.

**Aplicación heredada: Zondax «Zcash Shielded».** Desarrollada por Zondax, un desarrollador externo, y utilizada con carteras complementarias como Zkool. Ledger anunció que dejaría de ofrecerla el 5 de noviembre de 2026 e indicó a los usuarios que trasladaran sus fondos antes de esa fecha. Consulta las páginas de asistencia de Ledger para conocer su estado actual.

**Compatibilidad nativa: Ledger Wallet Desktop.** Desde septiembre de 2026, Ledger Wallet Desktop admite directamente Zcash protegido; cada transferencia se aprueba en el dispositivo Ledger. Solo es compatible con ZEC almacenado en Ironwood. No muestra ni gestiona fondos Orchard ni Sapling. Según la página original, requiere Ledger Wallet Desktop 4.21 o posterior y la aplicación para dispositivos Zcash 3.9.4 o posterior, y admite transferencias privadas a privadas, protección, desprotección y notas. ZEC protegido aún no está disponible en la aplicación móvil de Ledger.

**Qué sale del dispositivo.** La aplicación Ledger Zcash puede exportar una clave de visualización, ya sea una UFVK o una FVK de Orchard. No tiene ninguna función que devuelva la clave de gasto. El ordenador almacena la UFVK para sincronizar y hacer seguimiento del saldo. El dispositivo genera la firma de autorización del gasto y el equipo anfitrión solo recibe esa firma. El equipo anfitrión se encarga de generar las pruebas, la firma de vinculación y el ensamblaje final.

**Compatibilidad de las cuentas.** La aplicación heredada utilizaba un esquema de derivación distinto para las cuentas protegidas, por lo que las cuentas Sapling no se pueden reproducir sin más con la nueva aplicación. Por eso, la discontinuación de la aplicación heredada importa a quienes la utilizaron.

**Zkool.** Zkool es el sucesor de Ywallet, que dejó de recibir actualizaciones, y dependía de la aplicación Zondax para comunicarse con los dispositivos Ledger. Las fuentes que pude consultar no indican cómo se conectará Zkool a los dispositivos Ledger una vez que desaparezca la aplicación heredada.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone and Hito: what the companion receives and what stays on the device" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone es una cartera de hardware aislada de la red: intercambia datos con la aplicación complementaria solo mediante códigos QR, nunca a través de un cable o enlace inalámbrico durante la firma.

Cuando conectas Keystone a una cartera complementaria como Zodl (antes Zashi), la UFVK se transfiere desde Keystone a la aplicación. Esta la utiliza para encontrar transacciones protegidas entrantes, calcular los saldos y leer la actividad protegida. La frase semilla y las claves de gasto permanecen en Keystone, y nada de lo que sale del dispositivo basta para mover fondos. Por eso, esta asociación se considera almacenamiento en frío protegido.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone sends its viewing key to the companion app as a QR code" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Para gastar, la aplicación complementaria crea la transacción y muestra un código QR sin firmar. Keystone lo escanea, lo analiza, muestra los detalles en su pantalla para que los verifiques, firma la transacción y devuelve el resultado firmado como un código QR para que la aplicación lo transmita a la red.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystone spending flow: unsigned QR to the device, signed QR back to the app" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Para Ironwood, la guía de migración de Keystone requiere el firmware 3.0.2 o posterior en el Keystone 3 Pro, que es el firmware de Cypherpunk. Una vez que cambies a él, no podrás volver al firmware Multi-Coin ni al Bitcoin-Only. El firmware 3.0.2 añade la firma por lotes de PCZT para Zcash. La guía menciona Zodl 3.9.0 o posterior, Vizor 0.0.39 o posterior y Noir como aplicaciones complementarias, e indica que los fondos Orchard no caducan y que no hay fecha límite para la migración. Consulta la documentación de Keystone en [Guía de migración de Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).
## Hito

Hito sigue un modelo similar, pero incluye su propia billetera Android. Al configurar la cuenta de hardware, la aplicación recibe el UFVK, la dirección unificada, la huella digital de la semilla ZIP-32 y la red. La huella digital de la semilla solo identifica cuál es cada cuenta y no otorga capacidad de gasto. La aplicación nunca recibe la semilla ni las claves de gasto.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito onboarding: the Android app receives the viewing key, address, seed fingerprint and network" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Según los hitos de desarrollo publicados por Hito, el flujo de trabajo para crear la transacción PCZT sin firmar, exportarla, firmarla sin conexión e importar de nuevo la transacción PCZT firmada ya está operativo, con transporte Bluetooth y exportación de la transacción PCZT firmada mediante códigos QR BBQr. El firmware estable y un lanzamiento más amplio aún estaban en curso la última vez que se revisó esta página.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hito signing flow: the app creates the PCZT, Hito signs offline, the app imports the signed PCZT" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Qué cambió Ironwood para quienes firman

Ironwood (NU6.3) se activó el 28 de julio de 2026 en el bloque 3,428,143. Es un nuevo pool blindado basado en el protocolo Orchard, con su propio árbol de compromisos, conjunto de nullificadores y pool de valor. Orchard pasó a ser solo para gastos, así que los nuevos fondos blindados se envían a Ironwood. Consulta [Madera de hierro](/zcash-tech/ironwood) para conocer el motivo.

Para las billeteras de hardware, esto significa:

- **Las claves de visualización siguen funcionando.** [ZIP 326](https://zips.z.cash/zip-0326) vincula un receptor y su clave de visualización entrante al protocolo Orchard, en lugar de a un solo pool, por lo que la misma clave descifra las notas de Orchard y Ironwood. Aun así, las billeteras y los dispositivos tuvieron que actualizarse para admitir el nuevo pool.
- **Una nueva versión de PCZT.** Según la página original, Ironwood añadió PCZT v2 con un paquete Ironwood independiente, transacciones de versión 6 y un nuevo sighash. En ese sighash se excluyen los anclajes de Orchard y Ironwood, por lo que el dispositivo debe volver a calcular el sighash por sí mismo, en lugar de confiar en que el dispositivo complementario le indique qué está aprobando. El modelo de aislamiento no cambia: el dispositivo sigue devolviendo únicamente la firma de autorización de gasto.
- **La migración requiere muchas firmas.** El monto que pasa de un pool a otro es público, por lo que las billeteras pueden dividir una migración en varias transacciones a lo largo del tiempo. Por eso es importante la firma por lotes de PCZT para las billeteras de hardware. La guía de Keystone describe la opción «Migrar con privacidad» de Zodl, que divide el saldo en montos estándar y escalona las transmisiones, y señala que migrar todo el saldo en una sola transacción revela el monto completo.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="How hardware wallet support moved from Sapling to Orchard to Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>
## Preguntas frecuentes

<FaqItem q="Can the companion wallet spend my funds?">

No. Contiene una clave de visualización, que permite ver la actividad, pero no crear la firma de autorización de gastos. Solo puede hacerlo la billetera de hardware.

</FaqItem>

<FaqItem q="Can the companion wallet see my balance and transactions?">

Sí. Una UFVK expone toda la actividad protegida de los pools que abarca, incluidos los pagos salientes. La firma en frío protege tus fondos, no tu privacidad frente a la aplicación complementaria.

</FaqItem>

<FaqItem q="What if my computer has malware?">

Un atacante podría observar lo que haces o alterar una transacción sin firmar. La protección es la pantalla del dispositivo: comprueba allí el importe y el destinatario, porque el dispositivo verifica y firma por sí mismo.

</FaqItem>

<FaqItem q="Why can't the hardware wallet do everything?">

Las pruebas protegidas requieren más memoria y capacidad de procesamiento de la que tiene un dispositivo de firma. ProLa generación de pruebas no requiere autoridad secreta, así que la realiza la aplicación complementaria y el dispositivo solo firma.

</FaqItem>

<FaqItem q="Do I need to do anything about the Ledger app change?">

Si usabas la aplicación heredada Zondax «Zcash Shielded», Ledger dijo que dejaría de ofrecerla el 5 de noviembre de 2026 y aconsejó trasladar los fondos antes de esa fecha. Ledger Wallet Desktop solo admite Ironwood ZEC, así que consulta las páginas de asistencia de Ledger antes de trasladar fondos de Sapling o Orchard.

</FaqItem>

## Recursos

- [Keystone: guía de migración de Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: cómo usar tu saldo privado de ZEC en Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Un camino a seguir para Ledger y Zcash (foro)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: carteras y bibliotecas actualizadas (foro)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Solicitud de subvención para la billetera de hardware Hito (foro)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Páginas relacionadas

- [Claves de visualización](/zcash-tech/viewing-keys): qué puede y qué no puede hacer una clave de visualización
- [Ironwood](/zcash-tech/ironwood): el pool cuya adopción cambió la compatibilidad con las billeteras de hardware
- [Halo](/zcash-tech/halo): el sistema de pruebas detrás de Orchard y Ironwood
- [Sincronización de la billetera de Zcash](/zcash-tech/zcash-wallet-syncing): cómo una billetera complementaria encuentra tus notas