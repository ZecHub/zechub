<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zakura Nodo

Zakura es una implementación de nodo completo gratuita y de código abierto para Zcash, diseñada para escalar. Derivada de [Zebra](/zcash-tech/zebra-full-node) y desarrollada mediante una colaboración entre **Valar Group** y **Project Tachyon**, Zakura ofrece una sincronización mucho más rápida, poda nativa de bloques y una capa de compatibilidad con las herramientas heredadas de `zcashd`. La versión 1.0.0 se publicó el July 15, 2026. Desde entonces, las versiones se han sucedido rápidamente: la versión 1.7.0 (October 22, 2026) activó NU7 en la red principal, y la serie 1.8 llegó en noviembre.

---

## En resumen

- Zakura es un nodo completo de Zcash escrito en Rust, derivado de Zebra y compatible con este en cuanto al consenso.
- NU7 se activó el November 6, 2026. Los nodos de la red principal necesitaban Zakura 1.7.0 o una versión posterior, o Zebra 7.0.0 o una versión posterior.
- La poda nativa de bloques y las instantáneas publicadas reducen el uso de disco y el tiempo de sincronización, según las cifras del propio proyecto.
- Un modo de compatibilidad opcional reproduce la interfaz RPC heredada de zcashd.
- El transporte P2P experimental está desactivado de forma predeterminada y aún no está preparado para producción.

---

## ¿Qué es Zakura?

Zakura es un nodo completo de Zcash diseñado desde cero para estar preparado para producción a escala. Aunque es compatible con Zebra en cuanto al consenso —es decir, valida y sigue las mismas reglas del protocolo Zcash—, Zakura incorpora importantes mejoras de ingeniería orientadas a reducir las barreras para operar un nodo completo de Zcash.

El proyecto es un esfuerzo conjunto entre **Project Tachyon** (dirigido por Sean Bowe, uno de los ingenieros criptográficos originales de Zcash) y **Valar Group** (dirigido por Dev Ojha). Juntos se centran en mejoras de próxima generación para el protocolo de Zcash, y Zakura sirve como nodo de referencia para ese trabajo.

---

## Características principales

### Sincronización de la cadena 5× más rápida

Zakura sincroniza la cadena de bloques aproximadamente 5× más rápido que Zebra. Esto hace que sea mucho más práctico para los operadores que necesitan poner en marcha un nodo rápidamente o recuperarse de una interrupción del servicio.

### Sincronización con instantáneas de Snap

Zakura publica instantáneas de la cadena precompiladas que reducen el tiempo de sincronización inicial. Los tiempos que aparecen a continuación son cifras del propio proyecto:

| Método de Bootstrap | Tiempo |
|-----------------|------|
| Instantánea de archivo | ~37 minutos |
| Instantánea podada | **Menos de 2 minutos** |
| Zebra (sincronización completa) | ~20 horas |

Las instantáneas podadas ocupan aproximadamente **11 GB**, lo que permite arrancar un nodo **680× más rápido** que al sincronizar desde el génesis.

### Poda nativa de bloques

Zakura admite la poda de bloques configurable, lo que permite a los operadores de nodos definir cuántos datos históricos de la cadena quieren conservar. Esto hace que sea práctico ejecutar un nodo completo en hardware con almacenamiento limitado; resulta útil para validadores, desarrolladores y proveedores de infraestructura que no necesitan todo el historial de la cadena.

### Modo de compatibilidad RPC de zcashd

Zakura incluye un modo de compatibilidad que reproduce la interfaz JSON-RPC heredada de `zcashd`. Las billeteras, los exchanges y las integraciones existentes que dependen de las RPC de `zcashd` pueden cambiar a Zakura sin necesidad de modificar el código.

### Capa experimental de transporte P2P

Zakura incluye una capa de transporte entre pares de próxima generación, que actualmente está **desactivada de forma predeterminada**. Cuando se activa, tiene como objetivos:

- Propagación de bloques por la red en menos de 500 ms en el peor de los casos
- Agregación de la mempool para retransmitir transacciones de forma más eficiente

El archivo README advierte que esta capa presenta riesgos conocidos de denegación de servicio y aún no está preparada para producción. En la versión 1.7.0 pasó a utilizar un transporte QUIC propiedad de Zakura (`zakura-quic`), y las versiones anteriores solo se conectan a este mediante el protocolo heredado Zcash.

Esta capa ofrece un anticipo de las futuras mejoras a nivel de red de Zcash que se están desarrollando bajo Project Tachyon.

### NU7 y Ironwood

Zakura es compatible con Ironwood (NU6.3), que se activó en la red principal el July 28, 2026. La versión 1.7.0, publicada el October 22, 2026, activa NU7 en la red principal en el bloque 3,543,405. Según las notas de la versión, las versiones anteriores se detienen deliberadamente antes de NU7, y los sidecars anteriores compatibles con zcashd dejan de seguir la cadena cuando se activa NU7. El fin del soporte en la red principal para la línea de versiones anterior corresponde al bloque 3,640,098, estimado para December 4, 2026 (UTC).

#### Actualización a la versión 1.7.0

Las notas de la versión enumeran cambios que pueden impedir que un nodo se inicie. Revísalos antes de actualizar:

- `nat_traversal = true` y `qlog_dir` dentro de `[network.zakura]` ahora provocan un error al iniciar. Establece `nat_traversal` en false o elimínalo.
- Se eliminó `tracing.endpoint_addr`. Establece `tracing.filter` antes de iniciar.
- Se rechazan las duraciones expresadas en semanas, meses o años. Exprésalas en días o en unidades menores.
- Se rechazan los arreglos TOML utilizados como secciones de configuración, como `rpc = []`.
- Los destinos de registro cambian de `iroh` a `zakura_quic`, así que actualiza los filtros de tracing.
- Las bases de datos podadas ya no conservan los índices de direcciones transparentes ni de transacciones gastadoras. Por tanto, las consultas de saldo de direcciones, UTXO e historial devuelven un error explícito de indisponibilidad. La actualización de la base de datos se realiza in situ, y los binarios anteriores no pueden abrir el estado actualizado.

Fuente: [Notas de la versión de Zakura v1.7.0](https://github.com/zakura-core/zakura/releases/tag/v1.7.0).

---
## Zakura Common: criptografía más rápida para carteras

En agosto de 2026, el equipo Zakura publicó Zakura Common, un conjunto de bifurcaciones aceleradas de las bibliotecas criptográficas de las que dependen las carteras y los nodos de Zcash. Zakura pasó a la nueva pila en la versión 1.3.0, y Vizor Wallet es una de las primeras carteras en integrarla.

![Pago privado de Zcash: verificación de zk-SNARK de 4 a 8 veces más rápida, construcción de transacciones de más de 3 segundos a menos de 200 ms, generación de pruebas más de 14 veces más rápida en dispositivos móviles, hashing 21 veces más rápido, descifrado de prueba 1,5 veces más rápido y bibliotecas de código abierto que no requieren una actualización del protocolo](/content-images/zakuracommonspeedups.webp)

Según las pruebas de rendimiento del propio Zakura:

| Operación | Aceleración |
|--|--|
| Generación de Pro en móviles | más de 14× (en escritorio: más de 5×) |
| Hashing de Sinsemilla | más de 21× |
| Verificación de zk-SNARK | 4–8× |
| Descifrado de prueba | más de 1.5× |

Para los usuarios, el cambio más perceptible es el tiempo de espera. Antes, una cartera tardaba más de tres segundos en crear una transacción privada. Con Zakura Common, en muchos casos puede tardar menos de 200 ms. Este es el tiempo que tu dispositivo dedica a preparar la transacción, no el que necesita la red para confirmarla.


---

## Cómo se relaciona Zakura con otros nodos Zcash

La siguiente comparación se basa en la descripción de los nodos del propio proyecto Zakura.

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| Lenguaje | C++ (bifurcado de Bitcoin) | Rust | Rust (bifurcado de Zebra) |
| Estado | En desuso | Activo | Activo (v1.0.0, jul. de 2026; v1.8.8, nov. de 2026) |
| Velocidad de sincronización | Baselínea | De referencia | Casi 5× más rápido (cifra del proyecto) |
| Poda de bloques | No | No | Sí |
| Arranque Snapde una sola vez | No | No | Sí (menos de 2 min) |
| P2P experimental | No | No | Sí (opcional) |

---

## Cómo empezar

Las opciones de descarga, las instantáneas y la documentación de configuración están disponibles en:

- **Guía de descarga e instalación:** [zakura.com/descargar](https://zakura.com/download/)
- **Instantáneas de la cadena:** [zakura.com/instantáneas](https://zakura.com/snapshots/)
- **Código fuente:** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **Notas de la versión:** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### Proporcionar servicio a carteras ligeras

Zakura no es un servidor para carteras ligeras. No implementa `CompactTxStreamer`, el protocolo gRPC que utilizan carteras ligeras como Zodl (antes Zashi), por lo que una cartera no puede conectarse directamente a `zakurad`. Para proporcionar servicio a carteras ligeras, ejecuta uno de estos componentes delante de él:

- [Zaino](/zcash-tech/zaino) (preferido)
- [lightwalletd](/zcash-tech/lightwallet-nodes)
- [Ztreamer](https://github.com/zcashlabs/ztreamer), el indexador y servidor de carteras ligeras de Zcash Labs, que lee la cadena desde un nodo Zakura, ya sea integrado en su propio proceso o en uno remoto a través de JSON-RPC

El gRPC del indexador propio de Zakura (`indexer_listen_addr` en la sección `[rpc]`, desactivado de forma predeterminada) es una interfaz independiente: ofrece flujos de bloques, mempool y extremo de la cadena para software de confianza que ejecutas tú mismo; no es el protocolo para carteras ligeras. Solo se permite texto sin cifrar en la interfaz de loopback; cualquier otra dirección requiere TLS mutuo ([referencia de configuración](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### Antes de ejecutarlo

Algunos puntos de las notas de la versión 1.8 que pueden tomar por sorpresa a los operadores:

- **Las versiones caducan.** Cada versión de Zakura tiene una altura de fin de soporte, y un nodo de Mainnet que la ejecute se detendrá en ese bloque. Las versiones 1.8.x son «compatibles con Mainnet hasta el bloque 3,643,309, alrededor del 3 de diciembre de 2026», y las advertencias de actualización aparecen unos tres días antes ([v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)). Comprueba cuál es la versión más reciente antes de esa fecha y no fijes una versión antigua en scripts o plantillas de despliegue sin tener un plan para actualizarla.
- **Requisito de CPU x86-64 desde la versión 1.8.0.** Los binarios de las versiones y las imágenes de Docker usan instrucciones BMI2/ADX, lo que requiere Intel Broadwell, AMD Zen o una versión más reciente. En una CPU más antigua, `zakurad` se cierra al iniciar y muestra un error que indica las extensiones que faltan. Compila desde el código fuente con `--features portable` para ejecutarlo en esas máquinas ([v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **Configuraciones antiguas generadas y P2P nativo.** `zakurad generate` solía escribir `peer_memory_budget_bytes = 8589934592` (8 GiB). Desde la versión 1.8.3, ese valor admite aproximadamente la mitad de conexiones P2P nativas, y un valor de 4 GiB o menos impide iniciar un nodo que utilice P2P nativo. Aumenta `[network.zakura] peer_memory_budget_bytes` a al menos 15 GiB o elimina la línea para usar el nuevo valor predeterminado de 15 GiB ([v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **Las herramientas de estado se trasladaron a `zakurad`.** Desde la versión 1.8.3, los binarios independientes `zakura-prune-state` y `zakura-rollback-state` ya no se distribuyen, tampoco en Docker. Usa `zakurad prune-state` y `zakurad rollback-state` en su lugar. Aceptan los mismos argumentos, pero cargan `zakura.toml`; por lo tanto, pasa `--cache-dir` para indicar un directorio de estado específico.

---
## Páginas relacionadas

- [Nodo completo de Zebra](Zebra_Full_Node.md) — el nodo completo upstream Zcash del que se bifurcó Zakura
- [Indexador Zaino](Zaino.md) — un indexador basado en Rust que lee datos de la cadena de un validador Zebra
- [Nodos completos](/zcash-tech/full-nodes) — descripción general de las opciones de nodos completos de Zcash
- [Nodos de cartera ligera](Lightwallet_Nodes.md) — alternativas de clientes ligeros

## Recursos

- [Presentamos Zakura — anuncio](https://zakura.com/announcements/introducing-zakura/)
- [GitHub de Zakura](https://github.com/zakura-core/zakura)
- [Sitio web de Zakura](https://zakura.com/)
- [Zakura en X/Twitter](https://x.com/ZakuraZcash)
- [Proyecto Tachyon](https://electriccoin.co/blog/)
- [Anuncio de Zakura Common](https://zakura.com/announcements/zakura-common/)