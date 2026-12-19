<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Nodos completos

## En resumen

- Un nodo completo mantiene una copia íntegra de la blockchain de Zcash y comprueba cada bloque y transacción nuevos según las reglas de consenso.
- Zebra (`zebrad`) es el nodo que se debe instalar actualmente. Zakura es una segunda implementación derivada de Zebra.
- zcashd está retirado. Su detención automática al llegar al fin del soporte se produjo el 18 de julio de 2026, al alcanzar la altura de bloque 3417100, y esos nodos ya no arrancan.
- El nodo y la billetera son ahora programas separados. [Zallet](https://github.com/zcash/zallet) se conecta a un nodo y gestiona las claves.
- Ejecutar tu propio nodo te permite verificar de forma independiente y evita que tengas que confiar en el servidor de otra persona.


## Versiones y actualizaciones de red

Instala siempre la **versión más reciente** desde la página de versiones del proyecto: GitHub. Las versiones de Zebra y Zakura dejan de funcionar en Mainnet al alcanzar una altura de bloque de fin de soporte incorporada (a menudo, apenas unas semanas después de su publicación), por lo que el número de versión copiado de una guía queda desactualizado.

- Versiones de [Zebra](https://github.com/ZcashFoundation/zebra/releases)
- Versiones de [Zakura](https://github.com/zakura-core/zakura/releases)

> **Actualización NU8**  
> NU8 se activa en Mainnet en el bloque **3,685,000** (alrededor de las 03:22 UTC del 17 de diciembre de 2026).  
> - Zebra 8.0.0 y versiones posteriores son compatibles. Los nodos de Mainnet deben ejecutar una versión compatible con NU8 para seguir la cadena de consenso después de esa altura.  
> - Zakura 1.10.0 y versiones posteriores son compatibles.  
>  
> NU8 incorpora las transacciones V7 y los pagos transparentes poscuánticos (firmas Bonsai). Los fondos que ya están en Sapling se pueden retirar, pero no se puede añadir nuevo valor al pool Sapling.  
>  
> **Base de datos (Zebra):** Zebra 8.0.0 cambia el formato de la base de datos de estado de v29 a v30 durante el primer inicio (no hace falta volver a sincronizar). El cambio es irreversible: las versiones anteriores no pueden leer v30. Haz una copia de seguridad de `state/v29` (fuera del directorio de caché) antes de actualizar. Para actualizar directamente desde Zebra 6.x hay que volver a sincronizar por completo.  
>  
> Consulta las páginas de versiones anteriores para ver la versión actual y las fechas límite de fin de soporte posteriores.

## Explicación básica

Un nodo completo es un software que ejecuta una copia íntegra de la blockchain de una criptomoneda y te da acceso a las funciones del protocolo.

Conserva un registro completo de todas las transacciones realizadas desde el bloque génesis, por lo que puede verificar la validez de las nuevas transacciones y los nuevos bloques que se añaden a la blockchain.

## Implementaciones de nodos

### Zebra

Zebra es una implementación independiente y lista para producción de nodo completo del protocolo Zcash, creada por Zcash Foundation y escrita en Rust. Como zcashd está retirado, Zebra (`zebrad`) es el nodo completo recomendado para nuevas implementaciones.

Zebra valida bloques y transacciones, participa en la red entre pares y ofrece una interfaz RPC para aplicaciones. La billetera es un componente separado: [Zallet](https://github.com/zcash/zallet) se conecta a un nodo Zebra y gestiona las claves y los saldos. Esto reemplaza a zcashd, que incluía el nodo y la billetera en un solo proceso.

Para dar servicio a billeteras ligeras blindadas, el nodo se ejecuta junto con un indexador, ya sea el consolidado [lightwalletd](https://github.com/zcash/lightwalletd) o el más reciente [Zaino](/zcash-tech/zaino).

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[El libro de Zebra](https://zebra.zfnd.org)  
[Zebra Nodo completo](/zcash-tech/zebra-full-node) — pasos de instalación, configuración y requisitos de hardware

### Zakura

Zakura es un segundo nodo completo compatible con el consenso, derivado de Zebra y desarrollado por Valar Group junto con Project Tachyon. Sigue las mismas reglas de protocolo e incorpora una sincronización más rápida, poda de bloques y una capa de compatibilidad RPC zcashd. Consulta [Nodo Zakura](/zcash-tech/zakura-node).

### zcashd (retirado)

> **Nota:** zcashd se ha retirado. Electric Coin Company [anunció su obsolescencia](https://z.cash/support/zcashd-deprecation/), y la detención automática al llegar al fin del soporte se produjo el 18 de julio de 2026, al alcanzar la altura de bloque 3417100. Todos los nodos zcashd 6.20.0 sin modificar se apagaron al llegar a esa altura y no vuelven a arrancar. El software no es compatible con NU6.3. Usa Zebra. Si tienes una zcashd `wallet.dat`, sigue la [Guía de migración: zcashd a zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd fue la implementación original del nodo completo para Zcash, desarrollada y mantenida por Electric Coin Company. Ya no se puede usar en Mainnet.

[El libro de zcashd](https://zcash.github.io/zcash/) (histórico)  
[Documentación de RPC](https://zcash.github.io/rpc/) (histórica)

## Implicaciones prácticas

### La red

Al ejecutar un nodo completo, contribuyes a fortalecer la red Zcash y a respaldar su descentralización. Esto ayuda a prevenir el control por parte de actores maliciosos y mantiene la red resistente a algunas formas de interrupción.

Los servidores DNS seeders publican una lista de otros nodos fiables. Los seeders de Zcash Foundation ejecutan [Zeeder](https://github.com/ZcashFoundation/zeeder), un DNS seeder escrito en Rust que sustituyó a su dnsseeder basado en CoreDNS. Sus imágenes se publican como `zfnd/zeeder`; el nombre anterior `zfnd/dnsseeder` está en proceso de retirada.

### Estadísticas de la red

Ejemplos de plataformas que permiten acceder a los datos de la red Zcash:

- Panel de [ZecHub](https://zechub.wiki/dashboard)
- Estadísticas de la cadena de [ZecHub](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- Datos de la red [Coin Metrics](https://docs.coinmetrics.io/network-data/network-data-overview)

También puedes contribuir ejecutando pruebas, proponiendo mejoras o proporcionando métricas.

### Minado

Los mineros necesitan un nodo completo para acceder a RPC relacionados con el minado, como `getblocktemplate` y `getmininginfo`.

Lee [La guía de minado](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) o participa en la sección del foro [Zcash Mineros](https://forum.zcashcommunity.com/c/mining/13).

### Privacidad

Ejecutar un nodo completo te permite verificar de forma independiente todas las transacciones y bloques de la red Zcash y evita algunos riesgos para la privacidad asociados con servicios de terceros.

También puedes conectarte a la red mediante [Tor](https://zcash.github.io/zcash/user/tor.html), que permite que otros usuarios se conecten a tu nodo en su dirección `.onion`.

## Errores frecuentes

- Compilar zcashd siguiendo instrucciones antiguas y esperar obtener un nodo funcional. Esos binarios se detienen al alcanzar la altura de obsolescencia.
- Ejecutar un nodo y asumir que tu billetera móvil ya lo está usando. Una billetera ligera sigue conectándose al servidor que tenga configurado hasta que la dirijas al tuyo. Consulta [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes).
- Ejecutar solamente `zebrad` y esperar que las billeteras ligeras se conecten. El nodo necesita un indexador junto a él, ya sea lightwalletd o [Zaino](/zcash-tech/zaino).
- Buscar RPC de billetera en el nodo. Las claves y los saldos se trasladaron a Zallet.

## Guías relacionadas

**Instalación y variantes**
- [Zebra Nodo completo](/zcash-tech/zebra-full-node) — instala, configura y ejecuta el nodo recomendado
- [Ejecutar un nodo completo en una Raspberry Pi 4 (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Nodo completo Zebra reforzado](/guides/hardened-zebrad) — aislamiento con systemd
- [Pila Z3](/zcash-tech/z3-stack) — Zebra + Zallet en un paquete (+ Zaino opcional)
- [Ejecutar servicios de Zcash en NixOS](/guides/zcash-nixos)
- [Nodo Zakura](/zcash-tech/zakura-node)

**Migración y operaciones**
- [Guía de migración: zcashd a zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Guía práctica: RPC del nodo Zcash e indexación de blockchain](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — implementaciones con Kubernetes / Docker Compose

**Componentes relacionados**
- [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Zcash Sincronización de billeteras](/zcash-tech/zcash-wallet-syncing)
- [Zcash Guía de minado](/using-zcash/zcash-mining-guide)

## Para seguir aprendiendo

- [Documentación de soporte](https://zcash.readthedocs.io/en/latest/)
- [Servidor Discord](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
