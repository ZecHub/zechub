<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Nodos completos

Un nodo completo conserva una copia íntegra de la cadena de bloques de Zcash y comprueba cada bloque y transacción nuevos según las reglas de consenso. Si ejecutas tu propio nodo, verificas la cadena por tu cuenta en lugar de confiar en el servidor de otra persona.

## De un vistazo

<FaqGlance items='[{"label":"Zebra · Recommended","text":"Zcash Foundation, written in Rust. Independent implementation. Wallet is separate (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternative","text":"Valar Group with Project Tachyon. Consensus-compatible fork of Zebra, wallet separate.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Retired","text":"Electric Coin Company. Original implementation with the wallet built in. Halted on 18 July 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Cuál usar:** instala Zebra (`zebrad`) hoy mismo. zcashd ya no está disponible: alcanzó su límite de fin de soporte el 18 de julio de 2026, a la altura de bloque 3417100, y esos nodos ya no se inician. El nodo y la billetera son ahora programas separados, y Zallet se ejecuta conectado a un nodo y guarda las claves.

## Sincronización y requisitos

| | Zebra | Zakura |
|---|---|---|
| **Versión más reciente** | 7.0.0 (30 Oct 2026) | 1.8.3 (5 Nov 2026) |
| **Sincronización inicial** | Desde el bloque génesis; unas 20 horas según la comparación del propio Zakura | Unas 5x más rápido, según Zakura |
| **Inicio rápido** | Ninguno | Instantáneas de la cadena: archivo en unos 37 minutos, podada en menos de 2 minutos |
| **Disco (red principal)** | Unos 300 GB y en aumento | Unos 11 GB con una instantánea podada |
| **Hardware** | Se recomiendan 4 núcleos y 16 GB de RAM (mínimo 2 núcleos y 4 GB) | Consulta [Descargar guía](https://zakura.com/download/) |
| **Puertos** | 8233 para la red principal, 18233 para la red de pruebas | Los mismos puertos de protocolo |
| **Más información** | [Nodo completo de Zebra](/zcash-tech/zebra-full-node) | [Nodo Zakura](/zcash-tech/zakura-node) |

Las velocidades de sincronización y los tiempos de las instantáneas de Zakura son cifras del propio proyecto, no de pruebas independientes.

> **Actualización de NU7:** NU7 se activó en la red principal el 6 de noviembre de 2026, a la altura de bloque 3,543,405, y Zebra 7.0.0 es compatible con ello. Los nodos de la red principal deben ejecutar una versión compatible con NU7 para seguir la cadena de consenso. Zebra 7 también actualiza su base de datos del formato v28 al v29 en el primer inicio, sin volver a sincronizar, pero Zebra 6.x no puede leer v29, así que volver a una versión anterior requiere una sincronización completa. Haz una copia de seguridad del directorio `state/v28` antes de actualizar. Consulta [Lanzamientos de Zebra](https://github.com/ZcashFoundation/zebra/releases) para ver la versión actual.

## Qué hace un nodo completo

Un nodo completo ejecuta una copia íntegra de una cadena de bloques y te da acceso a las funciones del protocolo. Conserva un registro completo de todas las transacciones desde el bloque génesis, por lo que puede verificar la validez de las nuevas transacciones y los nuevos bloques a medida que se añaden.

## Las implementaciones

### Zebra

Zebra es un nodo completo independiente, listo para producción, creado por Zcash Foundation y escrito en Rust. Valida bloques y transacciones, participa en la red entre pares y ofrece una interfaz RPC para las aplicaciones.

La billetera es un componente independiente: [Zallet](https://github.com/zcash/zallet) se ejecuta conectado a un nodo Zebra y gestiona las claves y los saldos. Esto reemplaza a zcashd, que incluía el nodo y la billetera en un mismo proceso.

Para ofrecer servicio a las billeteras ligeras protegidas, el nodo se ejecuta junto a un indexador: el ya establecido [lightwalletd](https://github.com/zcash/lightwalletd) o el más reciente [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [El libro de Zebra](https://zebra.zfnd.org), para instrucciones de configuración
- [Nodo completo Zebra](/zcash-tech/zebra-full-node): pasos de instalación, configuración y requisitos de hardware

### Zakura

Zakura es un segundo nodo completo compatible con el consenso, derivado de Zebra y desarrollado por Valar Group junto con el proyecto Proyecto Tachyon. Sigue las mismas reglas del protocolo y añade una sincronización más rápida, poda de bloques y una capa de compatibilidad RPC de zcashd. Consulta [Nodo Zakura](/zcash-tech/zakura-node).

### zcashd (retirado)

> **zcashd ha sido retirado.** El Electric Coin Company [anunció la obsolescencia](https://z.cash/support/zcashd-deprecation/). El límite de fin de soporte automático se alcanzó el 18 de julio de 2026, a la altura de bloque 3417100: todos los nodos zcashd 6.20.0 sin modificar se apagaron a esa altura y no se reinician, y el software no es compatible con NU6.3. Usa Zebra. Si tienes un zcashd `wallet.dat`, sigue las instrucciones de [Guía de migración: de zcashd a zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd fue el nodo completo original de Zcash, desarrollado y mantenido por Electric Coin Company, y exponía sus funciones a las aplicaciones mediante una interfaz RPC. [lightwalletd](https://github.com/zcash/lightwalletd) es un ejemplo de una aplicación construida sobre un nodo completo para que los desarrolladores puedan ofrecer billeteras ligeras protegidas y adaptadas a dispositivos móviles sin comunicarse directamente con el nodo. Referencia: [El libro de zcashd](https://zcash.github.io/zcash/).

## Por qué ejecutar tu propio nodo

- **Salud de la red.** Cada nodo contribuye a la descentralización, ayuda a prevenir el control por parte de actores maliciosos y mantiene la resiliencia de la red ante algunas formas de interrupción. Los servidores semilla DNS publican una lista de nodos confiables para que las transacciones puedan propagarse.
- **Verificación independiente.** Compruebas por tu cuenta cada transacción y bloque, lo que evita algunos riesgos para la privacidad asociados con el uso de un servicio de terceros para que verifique en tu lugar.
- **Conexiones privadas.** Tu propio nodo puede conectarse a la red mediante [Tor](https://zcash.github.io/zcash/user/tor.html), y otros usuarios pueden entonces acceder a tu nodo de forma privada mediante su dirección .onion.
- **Minería.** Los mineros necesitan un nodo completo para los RPC de minería, como `getblocktemplate` y `getmininginfo`. Consulta [La guía de minería](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) o la página del Foro de la Comunidad para [Mineros de Zcash](https://forum.zcashcommunity.com/c/mining/13).
- **Datos de la red.** Plataformas de ejemplo: [Explorador de bloques de Zcash](https://mainnet.zcashexplorer.app) y [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). También puedes colaborar ejecutando pruebas, proponiendo mejoras y proporcionando métricas.

## Errores comunes

- Compilar o instalar zcashd y esperar que funcione como nodo. zcashd se detuvo al alcanzar la altura de obsolescencia y no se reiniciará.
- Ejecutar un nodo y suponer que tu billetera móvil ahora lo usa. Una billetera ligera sigue comunicándose con el servidor que tenga configurado hasta que la configures para usar el tuyo. Consulta [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes).
- Ejecutar solo `zebrad` y esperar que las billeteras ligeras se conecten. El nodo necesita un indexador junto a él, ya sea lightwalletd o [Zaino](/zcash-tech/zaino).
- Buscar los RPC de la billetera en el nodo. Las claves y los saldos se trasladaron a Zallet.

## Páginas relacionadas

- [Nodo completo de Zebra](/zcash-tech/zebra-full-node) - instalar, configurar y ejecutar el nodo recomendado
- [Nodo Zakura](/zcash-tech/zakura-node) - la segunda implementación del nodo, derivada de Zebra
- [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes) - los servidores que consultan las billeteras ligeras
- [Zaino](/zcash-tech/zaino) - el indexador Rust que ofrece servicio a las billeteras ligeras
- [Zinder](/zcash-tech/zinder) - el indexador alfa de Zcash Foundation para Zebra y Zakura
- [Ejecutar servicios de Zcash en NixOS](/guides/zcash-nixos) - Zebra, Zakura y los indexadores como servicios NixOS aislados con zcash.nix
- [Sincronización de la billetera Zcash](/zcash-tech/zcash-wallet-syncing) - por qué la sincronización funciona como lo hace

## Para profundizar

- [Documentación de soporte](https://zcash.readthedocs.io/en/latest/)
- [Servidor de Discord](https://discord.gg/zcash), o ponte en contacto mediante [X](https://X.com/ZecHub)