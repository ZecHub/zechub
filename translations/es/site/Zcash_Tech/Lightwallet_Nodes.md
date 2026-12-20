<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>


# Nodos de Lightwallet de Zcash

## TL;DR

* La mayoría de las personas usa Zcash mediante una billetera ligera, que no descarga toda la blockchain. En su lugar, se comunica con un servidor que ya ha realizado ese trabajo.
* Varios servidores de código abierto implementan el protocolo para billeteras ligeras (`CompactTxStreamer` / ZIP-307):
  - **lightwalletd** (original, escrito en Go): el que tiene mayor trayectoria; la versión 0.7.0 (diciembre de 2026) incorpora compatibilidad con NU8 y direcciones transparentes poscuánticas.
  - **Zaino** (`zainod`, Rust): indexador diseñado para la era posterior a zcashd; reemplazo directo de lightwalletd, ahora mantenido por Umbriel Systems Ltd.
  - **ztreamer** (Rust, Zcash Labs): indexador de alto rendimiento que impulsa la red pública [fastz.cash](https://fastz.cash); admite Zakura integrado o remoto.
  - **zingod** (Zingo Labs): indexador de alto rendimiento para producción; punto de acceso público en `zec.global`.
  - **Zinder** (Zcash Foundation, versión alfa): indexador autogestionado con un adaptador compatible con lightwalletd y una API propia más completa.
  - **zero-indexer** (Shielded Labs): interfaz especializada con atestación que agrupa y mezcla transacciones que cruzan el límite del pool (turnstile) para ofrecer más privacidad.
  - Otros (experimentales o en etapas iniciales): zebrad nativo de CompactTxStreamer, lightwalletd-rs.
* Tus claves nunca salen de tu dispositivo, y el servidor no puede gastar tus fondos ni leer los importes y memos de las transacciones completamente blindadas.
* Lo que el servidor puede conocer con facilidad es tu dirección IP y el momento de tu actividad: las transacciones blindadas protegen lo que ocurre en la blockchain, no tu conexión con el servidor.
* Tor elimina el identificador de IP; está disponible en las billeteras basadas en `zcash_client_backend` y, en ZODL, es una opción de Configuración avanzada.
* ZODL para Android (versión 3.20.0 y posteriores) también oculta tu IP de forma predeterminada mediante una conexión privada a través de [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http): un retransmisor ve tu IP, pero no tus solicitudes, y la puerta de enlace de ZODL ve tus solicitudes, pero no tu IP.
* Puedes cambiar el servidor que usa tu billetera o ejecutar uno propio. Todos los servidores anteriores son de código abierto y leen los datos de un nodo completo (Zebra o Zakura).

## Explicación principal

La mayoría de las personas usa Zcash mediante una billetera ligera, que no descarga toda la blockchain. En su lugar, se comunica con un servidor que ya ha realizado ese trabajo. Esta página explica qué son esos servidores, qué pueden y no pueden ver sobre ti, cómo enrutar tu conexión mediante Tor y cómo cambiar el servidor que utiliza tu billetera.

Actualmente, varias piezas de software suelen servir a las billeteras ligeras. **lightwalletd** es el servicio original, escrito en Go. **Zaino** es un indexador más reciente escrito en Rust, creado como parte del trabajo de descontinuación de zcashd. **ztreamer** es un indexador Rust de alto rendimiento de Zcash Labs que impulsa la red pública fastz.cash. **zingod** es un indexador de producción de Zingo Labs. **Zinder** es el indexador autohospedado de Zcash Foundation (alfa). **zero-indexer** es una interfaz de privacidad especializada de Shielded Labs para transacciones que cruzan los límites de los pools. También existen opciones experimentales y en fase inicial (zebrad CompactTxStreamer nativo, lightwalletd-rs).

### Qué hace un servidor de billetera ligera

Un servidor de billetera ligera se sitúa entre tu billetera y la blockchain de Zcash, y le proporciona una vista de la red eficiente en ancho de banda. Hace tres cosas por ti.

Sirve bloques compactos. En lugar de bloques completos, envía una forma compacta que contiene únicamente lo que una billetera necesita para detectar un pago a su dirección blindada, detectar un gasto de sus notas y actualizar sus testigos.

Retransmite tus transacciones. Cuando envías, tu billetera entrega la transacción terminada al servidor, que la transmite a la red.

Responde consultas de la red, como la altura actual y la información de tarifas que necesita tu billetera.

Tu billetera sigue realizando el trabajo privado localmente. Conserva tus claves, descifra de prueba los bloques para encontrar tus notas, y crea y firma transacciones en tu dispositivo.

### Qué puede y no puede ver el servidor

Esta es la parte en la que es fácil equivocarse. Tus claves nunca salen de tu dispositivo, pero eso no significa que el servidor no aprenda nada sobre ti.

La referencia aquí es el modelo de amenazas de la aplicación de billetera [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), que vale la pena leer completo si te importa este tema. Expone varios tipos de adversarios. El que importa para esta página es un adversario que puede observar el tráfico entre tu billetera e internet, y entre el servidor e internet. Quienquiera que opere el servidor se encuentra inherentemente en parte de esa posición, porque tu billetera se conecta directamente con él.

Comencemos con lo que está protegido. Frente a cada adversario del modelo, incluido uno que haya comprometido el servidor, «no puede conocer ningún material de claves criptográficas del usuario (claves de gasto, claves de visualización, frase semilla, etc.)», no puede robar tus fondos ni puede hacer que envíes fondos que no pretendías enviar. Los importes y memos dentro de transacciones completamente blindadas permanecen cifrados.

Luego está lo que no está protegido. El modelo de amenazas enumera estas debilidades conocidas frente a un adversario que observa el tráfico:

| Debilidad | Cómo |
|:--|:--|
| Saber quién eres | «El adversario conoce la dirección IP del usuario, lo que podría llevarle a la identidad real del usuario» |
| Saber aproximadamente dónde estás | Buscar tu IP «en una base de datos de geolocalización para aproximar su ubicación» |
| Saber que enviaste o recibiste una transacción blindada y cuándo | Enviar «usa más ancho de banda, lo cual es visible aunque la conexión esté cifrada». El modelo señala que el acto de enviar y recibir es visible para el propio servidor |
| Contar cuántas transacciones has realizado con el tiempo | Los mismos patrones de ancho de banda, observados durante un período más largo |
| Detectar patrones de pago recurrentes | Observar cuándo ocurre la actividad |
| Determinar si una dirección es tuya | Un adversario que ya conoce una dirección «podría enviar fondos a esa dirección y observar si hay picos de ancho de banda» de tu billetera al obtenerla |

El modelo también señala que el caso habitual supone «una relación de confianza entre el usuario y el operador del servidor lightwalletd».

Así que el resumen honesto es este. Un servidor de billetera ligera no puede gastar tu dinero, y no puede leer los importes ni los memos de tus transacciones blindadas. Lo que está bien posicionado para conocer es tu dirección IP y el momento de tu actividad, y esas dos cosas juntas pueden revelar mucho sobre una persona. Las transacciones blindadas protegen lo que sucede en la blockchain. No ocultan, por sí solas, tu conexión con el servidor.

## Visual / Analogía

Piensa en una biblioteca pública que conserva todos los periódicos jamás impresos. Un nodo completo es un lector que se lleva a casa todo el archivo. Una billetera ligera es un lector que pide al bibliotecario un resumen diario en su lugar — una hoja delgada que contiene apenas lo suficiente para detectar si algo le concierne.

El resumen está sellado: el bibliotecario lo prepara sin poder leer qué elementos te importan, y tú lo abres en casa con tu propia clave. Ese es el bloque compacto, y la apertura es el descifrado de prueba en tu dispositivo.

Pero el bibliotecario sigue viendo qué lector entró, a qué hora y qué tan grueso era el paquete que se llevó. Esa es la dirección IP y el momento — visibles desde el mostrador, por muy bien sellado que esté el sobre. Tor equivale a enviar un mensajero anónimo: el bibliotecario sigue entregando el mismo paquete, pero ya no sabe a qué casa va.

## Análisis detallado

### Enrutamiento mediante Tor

Tor rompe el vínculo entre tu dirección IP y el tráfico de tu billetera, lo que elimina el identificador más fuerte de la tabla anterior.

Existe compatibilidad en las bibliotecas de Rust sobre las que se construyen muchas billeteras Zcash. zcash_client_backend incluye un módulo Tor basado en [Arti](https://tpo.pages.torproject.net/core/arti/), la implementación de Rust de Tor, por lo que una billetera puede enrutar la sincronización, la transmisión de transacciones y las consultas de precios mediante Tor sin incluir un cliente Tor independiente.

Los desarrolladores de Zaino plantean el mismo argumento, citando directamente el modelo de amenazas: existe «una necesidad de utilizar protocolos de transporte anónimos (como Nym o Tor) para ocultar las identidades de los clientes frente a los servidores de indexación de Zcash».

En **ZODL**, Tor es una opción de Configuración avanzada. Las notas de lanzamiento de la billetera indican a los usuarios el modo de conexión manual «más habilitar Tor en Configuración avanzada» si «prefieren reducir la exposición de metadatos», y la aplicación ofrece activar Tor antes de restaurar una billetera, que es el momento en que una IP nueva, de otro modo, se asociaría a todo el historial de una billetera.

Dos advertencias. Tor oculta tu IP del servidor, pero no cambia lo que el servidor aprende de las solicitudes que realizas. Y el enrutamiento onion añade latencia, por lo que la sincronización tarda más. Ejecutar tu propio servidor evita la cuestión de confianza de otra forma, ya que entonces tú eres el operador.

### Conexión privada mediante OHTTP

Desde la versión 3.20.0 (noviembre de 2026), ZODL para Android se conecta a sus servidores a través de [Oblivious HTTP](/zcash-tech/oblivious-http) de forma predeterminada. La billetera sella cada solicitud para la pasarela OHTTP de ZODL y la envía a través de un relay gestionado por un operador independiente. El relay ve tu dirección IP, pero no la solicitud; la pasarela y el lightwalletd que hay detrás ven la solicitud, pero solo la dirección del relay. Esto solo te protege mientras los operadores del relay y de la pasarela no combinen sus registros, y cubre los servidores propios de ZODL, no un servidor personalizado que elijas tú.

### Servidores actuales de light wallet

Todas implementan (o aspiran a implementar) el mismo servicio gRPC definido en el repositorio [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol), o se sitúan delante de uno. Una billetera que funciona con una suele funcionar con las demás; las diferencias están en el rendimiento, las funciones, el grado de madurez, las funciones adicionales de privacidad y la forma en que obtienen los datos de la red.

| Servidor | Estado (diciembre de 2026) | Backend | Notas |
|:--|:--|:--|:--|
| **lightwalletd** | En producción | JSON-RPC → Zebra / Zakura | Implementación original en Go. La versión 0.7.0 (diciembre de 2026) añade compatibilidad con NU8 (direcciones transparentes PQ, análisis de ZIP 248 v7). Puerto predeterminado: `:9067`. |
| **Zaino** (`zainod`) | Apto para producción | JSON-RPC o estado Zebra en el mismo host | Indexador Rust del equipo Zingo. Versiones recientes en torno a la 0.11.0. Compatibilidad con NU7 disponible en la rama `feat/nu7`. TLS obligatorio de forma predeterminada. Reemplazo directo de lightwalletd. |
| **ztreamer** | En producción (fastz.cash) | Zakura integrado o remoto | Indexador Rust de alto rendimiento de Zcash Labs. La versión 0.2 y posteriores añaden el modo remoto (sincronización desde una instantánea, un par o un Zakura remoto) y CompactTxStreamer P2P. Da servicio a la red regional [fastz.cash](https://fastz.cash). |
| **zingod** | En producción | Validadores e índices locales | Indexador Zingo Labs. Alto rendimiento, preparado para NU7. Endpoint público: `zec.global`. Mismo protocolo que lightwalletd. |
| **Zinder** | Inicial / alfa | Índice y adaptador propios | Indexador autogestionado de Zcash Foundation. Se comunica mediante CompactTxStreamer a través de un adaptador de compatibilidad (y cuenta con su propia API WalletQuery más completa). Lee desde Zebra o Zakura. Hay endpoints públicos con TLS. |
| **zero-indexer** | En producción para usos especializados | Capa intermedia delante de un servidor light-wallet existente | Frontend atestado de Shielded Labs. Agrupa y mezcla transacciones que cruzan los límites del pool (turnstile) (migraciones Orchard y Sapling) para que el operador no pueda vincular fácilmente una dirección IP con un monto revelado. Dirección de servidor de reemplazo directo para billeteras compatibles. |
| **zebrad nativo** | Experimental | En proceso | CompactTxStreamer dentro de Zebra (integrado a mediados de 2026). Solo texto sin cifrar, sin TLS. Adecuado para loopback y desarrollo; no para exponerlo públicamente. |
| **lightwalletd-rs** | Beta | JSON-RPC de zebrad o estado en el mismo host | Reescritura de Rust. TLS de forma predeterminada. Sin auditar; alojamiento público limitado. |

**NU8 nota (activada el 17 de diciembre de 2026 en el bloque 3.685.000):** Los servidores y las billeteras deben actualizarse para admitir direcciones transparentes poscuánticas y el nuevo formato de transacción. lightwalletd 0.7.0 es la actualización de referencia; otros servidores están trabajando para implementarla.

### Zaino, el indexador Rust

[Zaino](/zcash-tech/zaino) es un indexador escrito en Rust por el equipo de Zingo, creado para reemplazar lightwalletd como parte del trabajo de obsolescencia de zcashd. Proporciona servicio a clientes ligeros, clientes completos y exploradores de bloques, y lee los datos de la red almacenados por un validador completo Zebra o Zakura.

Está en desarrollo activo. Las versiones recientes (alrededor de la 0.11.0) mejoran la concurrencia y añaden funciones como `GetStandardFee`. La compatibilidad con NU7 está disponible en la rama `feat/nu7`. El objetivo es mantener la compatibilidad con versiones anteriores de lightwalletd siempre que sea posible, para que las billeteras puedan conectarse a él sin tener que reescribirse. TLS se aplica de forma predeterminada, salvo que se desactive explícitamente.

Zaino tiene su propia página con diagramas de arquitectura, por lo que esta página solo cubre su función como servidor de billetera ligera.

### ztreamer y fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) es un indexador Zcash de alto rendimiento y un servidor de billeteras ligeras escrito en Rust por Zcash Labs. Está diseñado para ofrecer baja latencia y un alto rendimiento, y es la base de la red pública de indexadores [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) (anunciada el 19 de noviembre de 2026).

fastz.cash ejecuta servidores edge regionales (actualmente en Frankfurt, Londres, Virginia, Oregón, São Paulo, Singapur y Osaka). Cada región tiene su propio nodo completo y un índice local de ztreamer. TLS termina en el nodo. La mediana medida del tiempo hasta la primera respuesta de una llamada GetLatestBlock fue de aproximadamente 35 ms en todo el mundo. Se informa que la sincronización por rangos de bloques es hasta ~3× más rápida que con lightwalletd recientes, con un índice de tamaño reducido (~18 GB) que facilita la incorporación de más ubicaciones edge.

Estado y endpoint más cercano: [status.fastz.cash](https://status.fastz.cash).

**Nota de privacidad:** fastz.cash también ejecuta el servicio wallet-pir de Valar Group. Los usuarios de Vizor ya pueden usarlo para realizar consultas de sincronización privadas que reducen los metadatos que el servidor obtiene sobre las notas o los rangos solicitados. Esta capa adicional de privacidad se suma al modelo de amenazas habitual de las billeteras ligeras descrito arriba; no sustituye a Tor ni a la elección del operador.

ztreamer es de código abierto y puede ejecutarse de forma independiente (como nodo Zakura integrado o en modo remoto: sincroniza desde una instantánea, otro par de ztreamer o un nodo Zakura remoto). Al igual que lightwalletd y Zaino, ofrece el protocolo para billeteras ligeras a través de gRPC. Está en desarrollo activo y se plantea tanto como infraestructura de producción como entorno de pruebas para futuras mejoras del protocolo para billeteras ligeras. La versión v0.2+ añadió el modo remoto y compatibilidad con CompactTxStreamer P2P.

### zingod

[zingod](https://zingolabs.org/zingod/) es un indexador de producción de Zingo Labs. Sigue a uno o más validadores de confianza (Zebra o Zakura), crea sus propios índices y ofrece el servicio gRPC estándar de CompactTxStreamer. Tiene un alto rendimiento y está preparado para NU7. El endpoint público es `zec.global` (estado en [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder) es un indexador Zcash autohospedado, escrito en Rust y publicado por Zcash Foundation. Lee la red una sola vez desde un nodo completo Zebra o Zakura, almacena una vista coherente de ella (fijada a una «época») y ofrece esa vista a varias billeteras, aplicaciones y exploradores al mismo tiempo.

Dos formas de conectarse:

- Un adaptador compatible con lightwalletd que se comunica mediante `CompactTxStreamer`, para que las billeteras ligeras existentes puedan conectarse a él sin cambiar el código.
- La API gRPC más completa de `WalletQuery` de Zinder, para los clientes que quieran más funcionalidades.

Actualmente está en fase alfa. La API nativa, la estructura de almacenamiento y la topología de despliegue siguen evolucionando. La Foundation mantiene endpoints TLS públicos tanto para el adaptador como para la API nativa. Las claves y el escaneo blindado permanecen en la billetera.

Consulta la página dedicada de [Zinder](/zcash-tech/zinder) para conocer la arquitectura, los requisitos (nodo de archivo, versiones específicas de Zebra/Zakura) y la configuración.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer) es una interfaz especializada con atestación, creada por [Shielded Labs](https://shieldedlabs.net). No sustituye a un servidor de billetera ligera de uso general. Se sitúa delante de un servidor de billetera ligera existente y está diseñada para el problema de privacidad específico de las transacciones que cruzan los límites de los pool («turnstile»).

Cuando una nota blindada cruza el límite de un pool (por ejemplo, al migrar desde Orchard o Sapling), el monto queda visible on-chain por diseño para que se pueda verificar el turnstile. Por lo tanto, quien opera un servidor normal de billetera ligera puede vincular la dirección IP desde la que se envió la transacción con ese monto revelado. zero-indexer reduce ese vínculo:

- Un pequeño **shim** (que se ejecuta en un enclave con atestación) se sitúa delante de un servidor normal para billeteras ligeras.
- El shim entrega las transacciones que cruzan los límites del pool a un **hub**.
- Cada ~60 bloques (~25 minutos), el hub verifica y publica el lote, mezclado.
- Las consultas de transacciones también pasan por el hub para que el operador no pueda observar fácilmente cómo una billetera obtiene la transacción que acaba de enviar.

Un adaptador zero-indexer implementa el mismo protocolo de billetera ligera (ZIP-307), así que, para las billeteras que lo admiten, el cambio consiste únicamente en usar una dirección de servidor distinta. Entre los ejemplos públicos están `zero.zec.rocks:443` y `shield.fastz.cash:443`. El estado de la atestación se publica en [ZecBlock](https://zecblock.com/network/attestations).

Es especialmente útil si migras fondos entre pools y quieres protegerte mejor para que el operador no pueda vincular tu IP con el monto revelado. Para la sincronización y el envío blindados habituales, es opcional.

### Ejecutar el tuyo propio

La opción más sólida es operar tu propio servidor, lo que elimina por completo la cuestión de la confianza. Los principales servidores de código abierto son:

- [lightwalletd](https://github.com/zcash/lightwalletd) (Ir)
- [Zaino](https://github.com/zingolabs/zaino) (Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [zingod](https://zingolabs.org/zingod/) (Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, versión alfa)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, interfaz especializada)

Leen datos de un nodo completo, así que también querrás [Zebra](/zcash-tech/zebra-full-node) o Zakura. Configuraciones habituales:

- Zebra o Zakura + lightwalletd
- Zebra o Zakura + Zaino
- Zakura (integrado o remoto) + ztreamer
- Zebra o Zakura + zingod
- Zebra o Zakura + Zinder (con su adaptador lightwalletd)
- Servidor de billetera ligera existente + adaptador zero-indexer (para la privacidad turnstile)

Los servidores zec.rocks se implementan con [Zcash Stack](/guides/zcash-stack), un chart de Helm de código abierto y un kit de Compose Docker que ejecuta Zebra y lightwalletd (o Zaino) conjuntamente.

## Implicaciones prácticas

### Lista de servidores

El panel de [hosh.zec.rocks](https://hosh.zec.rocks/zec) hace seguimiento de los servidores públicos y su estado, y permite comprobar cuáles están realmente activos. [status.zec.rocks](https://status.zec.rocks/) muestra el estado del servicio. Para la red fastz.cash, consulta [status.fastz.cash](https://status.fastz.cash). Para zingod, consulta [status.zec.global](https://status.zec.global).

Servidores incluidos en paneles públicos en el momento de redactar este texto:

| Servidor | Notas |
|:--|:--|
| zec.rocks:443 | Junto a este se indican endpoints regionales en na.zec.rocks, eu.zec.rocks, ap.zec.rocks y sa.zec.rocks |
| zec-node.cakewallet.com:443 | En el dominio de Cake Wallet |
| zec.0xrpc.io:443 | Lo gestiona 0xRPC, que ofrece endpoints públicos gratuitos para varias redes y solicita donaciones para cubrir la capacidad |
| zaino.unsafe.zec.rocks:443 | Una instancia de Zaino. Ten en cuenta el nombre de host y considérala experimental |
<<<<<<< Updated upstream
| testnet.zec.rocks:443 | Testnet, con una instancia de testnet de Zaino indicada en zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Red pública de ztreamer de Zcash Labs. Consulta status.fastz.cash para ver los endpoints regionales y su estado. |
| zec.global | Endpoint público de zingod de Zingo Labs. Consulta status.zec.global. |
| zero.zec.rocks:443 | zero-indexer (Shielded Labs). Sincroniza como de costumbre; las transacciones turnstile Orchard/Sapling van a un hub compartido que las publica agrupadas y mezcladas. Estado de la atestación en [ZecBlock](https://zecblock.com/network/attestations). |
| shield.fastz.cash:443 | Servidor zero-indexer de Zcash Labs, con el mismo diseño que zero.zec.rocks. |
=======
| testnet.zec.rocks:443 | Testnet, con una instancia de testnet de Zaino en zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | Red pública de ztreamer de Zcash Labs. Consulta status.fastz.cash para ver los endpoints regionales y el estado. |
| zero.zec.rocks:443 | Ejecuta [zero-indexer](https://github.com/ShieldedLabs/zero-indexer): sincroniza como siempre; las transacciones Orchard se envían a un centro compartido que las publica. Estado de la atestación en [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Servidor zero-indexer de Zcash Labs, con el mismo diseño que zero.zec.rocks |
>>>>>>> Stashed changes

Consulta los paneles en lugar de confiar en esta lista. Los operadores aparecen y desaparecen, y una página como esta queda desactualizada.

### Cambiar el servidor en tu billetera

Vale la pena hacerlo si quieres elegir un operador en quien confíes, distribuir la actividad entre operadores o apuntar al tuyo propio.

Las rutas de menú siguientes eran correctas cuando se actualizó esta página, pero las interfaces de las billeteras cambian, así que tómalas como una pista y no como una ruta exacta. Busca Configuración avanzada o una opción de servidor.

#### ZODL

Anteriormente Zashi. El engranaje de la esquina superior derecha y luego Configuración avanzada. Tor está en la misma pantalla. ZODL también ofrece un acceso directo para cambiar de servidor cuando un fallo de sincronización se debe a que el servidor está desactualizado.

Desde Android desde la versión 3.20.0, la pantalla del servidor ofrece tres modos de conexión: **Privado** (los servidores de ZODL a través de OHTTP, opción predeterminada), **Público** (el servidor público más rápido, con cambio automático) y **Manual** (un servidor que eliges, incluido uno personalizado). Los servidores personalizados configurados antes de la actualización se mantienen igual.

#### Zkool

El sucesor de Ywallet, del mismo desarrollador (Ywallet ya no recibe mantenimiento y no puede seguir la red después de Ironwood). El icono de engranaje (Abrir configuración) en la parte superior de la pantalla de cuentas y luego el campo Servidor de nodo ligero. El botón de lista que aparece junto a él permite elegir entre los servidores conocidos, y el selector Directo / Tor / Nym / Proxy que aparece debajo establece cómo se conecta la billetera.

#### Zingo

El menú de hamburguesa de la esquina superior izquierda, luego Configuración y después desplázate hacia abajo.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

El menú de hamburguesa de la esquina superior izquierda, luego Configuración y después Avanzado.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

Esas capturas de pantalla se tomaron en marzo de 2025, y las aplicaciones han publicado versiones desde entonces, por lo que los botones pueden haberse movido.

## Errores comunes

**Pensar que el servidor puede leer tus transacciones**. No puede. Tus claves permanecen en tu dispositivo, y los importes y memos dentro de transacciones completamente blindadas permanecen cifrados — incluso frente a un adversario que haya comprometido el servidor.

**Interpretar «blindado» como «conexión anónima»**. Las transacciones blindadas protegen lo que sucede en la blockchain. Tu dirección IP y el momento de tu actividad son una capa distinta, y esa capa es exactamente lo que ve el servidor.

**Suponer que Tor elimina todo rastro**. Tor oculta tu IP del servidor, pero no cambia lo que el servidor aprende de las solicitudes que realizas, y añade latencia a la sincronización.

**Confiar en una lista de servidores en una página wiki**. Los operadores van y vienen. Consulta [hosh.zec.rocks](https://hosh.zec.rocks/zec) y [status.fastz.cash](https://status.fastz.cash) para saber qué está funcionando realmente antes de conectar tu billetera a cualquier servicio.

## Resumen

Las billeteras ligeras te ofrecen el pool blindado sin el espacio de disco, lo que es un buen intercambio. Solo ten claro qué estás intercambiando. El servidor no puede tomar tus fondos ni leer tus importes blindados, pero está bien posicionado para ver tu dirección IP y cuándo realizas transacciones. Enruta mediante Tor, elige deliberadamente a tu operador o ejecuta el tuyo propio.

## Páginas relacionadas

- [Quién puede ver tu Zcash Payment](/start-here/who-can-see-your-zcash-payment) — una explicación para principiantes de la misma pregunta.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — cómo la conexión privada de ZODL oculta tu dirección IP de sus servidores y cómo se compara con Tor.
- [Qué puede ver un explorador de bloques](/zcash-tech/what-a-block-explorer-can-see) — qué es visible on-chain, en lugar de en el servidor.
- [Zaino](/zcash-tech/zaino) — diagramas de arquitectura y el papel más amplio del indexador Rust.
- [Zinder](/zcash-tech/zinder) — el indexador alfa de Zcash Foundation, que ofrece servicio a billeteras ligeras mediante un adaptador compatible con lightwalletd.
- [Zebra Nodo completo](/zcash-tech/zebra-full-node) — el validador del que lee un servidor de billeteras ligeras.
- [Zakura Nodo](/zcash-tech/zakura-node) — nodo completo alternativo (bifurcado de Zebra, con poda y snapshots).
- [Zcash Sincronización de la billetera](/zcash-tech/zcash-wallet-syncing) — cómo tu billetera procesa los bloques compactos que envía un servidor.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — indexador Rust de alto rendimiento que usa la red fastz.cash.
- [zingod](https://zingolabs.org/zingod/) — indexador de producción Zingo Labs.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — interfaz frontal atestada de Shielded Labs para migraciones privadas entre pools.

**Última actualización:** diciembre de 2026
