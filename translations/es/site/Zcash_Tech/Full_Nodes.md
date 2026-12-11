<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Nodos completos

Un nodo completo mantiene una copia íntegra de la blockchain de Zcash y comprueba cada bloque y transacción nuevos según las reglas de consenso. Al ejecutar uno propio, verificas la red por tu cuenta en lugar de confiar en el servidor de otra persona.

## Resumen

<FaqGlance items='[{"label":"Zebra · Recomendado","text":"Zcash Foundation, escrito en Rust. Implementación independiente. La billetera es independiente (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternativa","text":"Valar Group con Project Tachyon. Bifurcación compatible con el consenso de Zebra, con la billetera independiente.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Retirado","text":"Electric Coin Company. Implementación original con la billetera integrada. Se detuvo el 18 de julio de 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Cuál usar:** instala Zebra (`zebrad`) hoy. zcashd ya no está disponible: alcanzó su detención por fin de soporte el 18 de julio de 2026, a la altura de bloque 3417100, y esos nodos ya no arrancan. El nodo y la billetera ahora son programas independientes, y Zallet se conecta a un nodo y guarda las claves.

## Sincronización y requisitos

| | Zebra | Zakura |
|---|---|---|
| **Última versión** | 7.0.0 (30 de octubre de 2026) | 1.8.3 (5 de noviembre de 2026) |
| **Sincronización inicial** | Desde el bloque génesis, unas 20 horas según la comparación del propio Zakura | Unas 5 veces más rápido, según Zakura |
| **Inicio rápido** | Ninguno | Instantáneas de la red: el archivo tarda unos 37 minutos; la versión podada, menos de 2 minutos |
| **Disco (mainnet)** | Unos 300 GB y sigue creciendo | Unos 11 GB con una instantánea podada |
| **Hardware** | Se recomiendan 4 núcleos y 16 GB de RAM (mínimo: 2 núcleos y 4 GB) | Consulta la [guía de descarga](https://zakura.com/download/) |
| **Puertos** | 8233 mainnet, 18233 testnet | Los mismos puertos de protocolo |
| **Más información** | [Zebra Nodo completo](/zcash-tech/zebra-full-node) | [Zakura Nodo](/zcash-tech/zakura-node) |

Las velocidades de sincronización y los tiempos de las instantáneas de Zakura son cifras del propio proyecto, no resultados de pruebas independientes.

> **Actualización de NU7:** NU7 se activó en mainnet el 6 de noviembre de 2026, a la altura de bloque 3 543 405, y Zebra 7.0.0 es compatible con esta versión. Los nodos de mainnet deben ejecutar una versión compatible con NU7 para seguir la cadena de consenso. Zebra 7 también actualiza la base de datos del formato v28 al v29 en el primer inicio, sin resincronizar, pero Zebra 6.x no puede leer v29, así que volver a una versión anterior requiere una resincronización completa. Haz una copia de seguridad del directorio `state/v28` antes de actualizar. Consulta las [Zebra versiones](https://github.com/ZcashFoundation/zebra/releases) para ver la versión actual.

## Qué hace un nodo completo

Un nodo completo ejecuta una copia íntegra de una blockchain y te da acceso a las funciones del protocolo. Conserva un registro completo de cada transacción desde el bloque génesis, por lo que puede verificar la validez de los nuevos bloques y transacciones a medida que se añaden.

## Las implementaciones

### Zebra

Zebra es un nodo completo independiente, listo para producción, creado por Zcash Foundation y escrito en Rust. Valida bloques y transacciones, participa en la red entre pares y ofrece una interfaz RPC para aplicaciones.

La billetera es un componente independiente: [Zallet](https://github.com/zcash/zallet) se conecta a un nodo Zebra y gestiona las claves y los saldos. Esto reemplaza a zcashd, que integraba el nodo y la billetera en un solo proceso.

Para prestar servicio a las billeteras ligeras protegidas, el nodo se ejecuta junto a un indexador: el ya establecido [lightwalletd](https://github.com/zcash/lightwalletd) o el más reciente [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [El libro de Zebra](https://zebra.zfnd.org), con instrucciones de configuración
- [Zebra Nodo completo](/zcash-tech/zebra-full-node): pasos de instalación, configuración y requisitos de hardware

### Zakura

Zakura es un segundo nodo completo compatible con el consenso, bifurcado de Zebra y desarrollado por Valar Group junto con Project Tachyon. Sigue las mismas reglas de protocolo y añade una sincronización más rápida, poda de bloques y una capa de compatibilidad RPC zcashd. Consulta [Zakura Nodo](/zcash-tech/zakura-node).

### zcashd (retirado)

> **zcashd se ha retirado.** Electric Coin Company [anunció la obsolescencia](https://z.cash/support/zcashd-deprecation/). La detención automática por fin de soporte se produjo el 18 de julio de 2026, a la altura de bloque 3417100: todos los nodos zcashd 6.20.0 sin modificar se apagaron al alcanzar esa altura y no vuelven a arrancar; además, el software no es compatible con NU6.3. Usa Zebra. Si tienes una zcashd `wallet.dat`, sigue la [Guía de migración: zcashd a zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd fue el nodo completo original de Zcash, desarrollado y mantenido por Electric Coin Company, y ofrecía sus funciones a las aplicaciones mediante una interfaz RPC. [lightwalletd](https://github.com/zcash/lightwalletd) es un ejemplo de una aplicación creada sobre un nodo completo para que los desarrolladores puedan ofrecer billeteras ligeras protegidas y adaptadas a móviles sin comunicarse directamente con el nodo. Referencia: [el libro de zcashd](https://zcash.github.io/zcash/).

## Por qué ejecutar tu propio nodo

- **Salud de la red.** Cada nodo contribuye a la descentralización, ayuda a prevenir el control por parte de actores maliciosos y mantiene la red resistente a algunas formas de interrupción. Los servidores DNS semilla publican una lista de nodos fiables para que las transacciones puedan propagarse.
- **Verificación independiente.** Compruebas cada transacción y cada bloque por tu cuenta, lo que evita algunos riesgos para la privacidad asociados a usar un servicio de terceros para que los verifique.
- **Conexiones privadas.** Tu propio nodo puede conectarse a la red mediante [Tor](https://zcash.github.io/zcash/user/tor.html), y otros usuarios pueden acceder a tu nodo de forma privada a través de su dirección .onion.
- **Minado.** Los mineros necesitan un nodo completo para usar las llamadas RPC de minado, como `getblocktemplate` y `getmininginfo`. Consulta [La guía de minado](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) o la página del foro de la comunidad para [Zcash mineros](https://forum.zcashcommunity.com/c/mining/13).
- **Datos de la red.** Algunas plataformas de ejemplo: [Zcash Explorador de bloques](https://mainnet.zcashexplorer.app) y [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). También puedes contribuir ejecutando pruebas, proponiendo mejoras y proporcionando métricas.

## Errores frecuentes

- Compilar o instalar zcashd esperando obtener un nodo funcional. zcashd se detuvo al alcanzar la altura de obsolescencia y no volverá a arrancar.
- Ejecutar un nodo y suponer que tu billetera móvil ya lo usa. Una billetera ligera sigue comunicándose con el servidor que tiene configurado hasta que la conectas al tuyo. Consulta [Nodos de billeteras ligeras](/zcash-tech/lightwallet-nodes).
- Ejecutar solamente `zebrad` y esperar que las billeteras ligeras se conecten. El nodo necesita un indexador junto a él, ya sea lightwalletd o [Zaino](/zcash-tech/zaino).
- Buscar las funciones RPC de la billetera en el nodo. Las claves y los saldos pasaron a Zallet.

## Páginas relacionadas

- [Zebra Nodo completo](/zcash-tech/zebra-full-node): instalar, configurar y ejecutar el nodo recomendado
- [Zakura Nodo](/zcash-tech/zakura-node): la segunda implementación de nodo, bifurcada de Zebra
- [Nodos de billeteras ligeras](/zcash-tech/lightwallet-nodes): los servidores a los que consultan las billeteras ligeras
- [Zaino](/zcash-tech/zaino): el indexador Rust que presta servicio a las billeteras ligeras
- [Zinder](/zcash-tech/zinder): el indexador alfa de Zcash Foundation para Zebra y Zakura
- [Ejecutar servicios de Zcash en NixOS](/guides/zcash-nixos): Zebra, Zakura y los indexadores como servicios aislados de NixOS con zcash.nix
- [Zcash Sincronización de billeteras](/zcash-tech/zcash-wallet-syncing): por qué la sincronización funciona como lo hace

## Para seguir aprendiendo

- [Documentación de soporte](https://zcash.readthedocs.io/en/latest/)
- [Discord servidor](https://discord.gg/zcash), o ponte en contacto a través de [X](https://X.com/ZecHub)
