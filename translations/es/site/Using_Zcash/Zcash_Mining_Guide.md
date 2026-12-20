<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Guía de minado de Zcash: Cómo unirse a un pool de minado con hardware propio

Conecta tu Equihash ASIC (o GPU para aficionados) a un pool, comparte el trabajo con otros mineros y recibe ZEC pagos regulares en lugar de esperar años para encontrar un bloque en solitario.

> **Más información**  
> Para consultar una guía complementaria centrada en la privacidad y dedicada al minado en casa (incluido el uso de corriente de 240 V y la reutilización del calor), pools sin cuenta ni KYC, pagos blindados, minado alojado y alquiler de hashrate, visita [minezec.org](https://minezec.org/). Es un recurso comunitario independiente.

## En resumen

* Zcash utiliza [Equihash](/zcash-tech/equihash) prueba de trabajo. Los ASIC dominan la red, por lo que las GPU se usan principalmente para aficionados y pruebas.
* El minado en solitario rara vez encuentra un bloque con equipos pequeños. Un pool combina el hashrate y te paga una parte de cada bloque que encuentra.
* Necesitas tres cosas: una dirección de Zcash billetera para recibir pagos, hardware de minado y software de minado (o el panel integrado del ASIC).
* Si el pool lo permite, prefiere direcciones unificadas (`u1…`) para recibir pagos blindados. Protege cuanto antes los pagos transparentes.
* Los pools varían en cuanto a comisiones (normalmente del 0 al 3%), método de pago (PPLNS, PPS+, TIDES, etc.), pago mínimo, compatibilidad con pagos blindados y ubicación del servidor.
* Comprueba primero la rentabilidad: el precio de la electricidad, el costo del hardware y el precio de ZEC determinan si el minado resulta rentable.
* Opción avanzada: ejecuta tu propio Zebra nodo y mina mediante su RPC `getblocktemplate`.

## Explicación básica

El minado permite crear nuevos bloques de Zcash. Los mineros compiten para resolver un acertijo de Equihash; la primera solución válida añade el siguiente bloque y obtiene la recompensa del bloque. Cuanto más hashrate aportes, más a menudo ganarás, pero frente a la red actual, es muy poco probable que un único equipo doméstico gane por sí solo.

Un pool de minado resuelve ese problema. El pool asigna a cada minero porciones más pequeñas del trabajo, llamadas shares. Cada share aceptada demuestra que aportaste hashrate. Cuando alguien del pool encuentra un bloque, la recompensa se reparte según las shares y recibes el pago automáticamente cuando tu saldo supera el mínimo del pool.

La configuración consta de cinco partes, que se explican paso a paso a continuación:

1. Una dirección de billetera para recibir los pagos.
2. Hardware: principalmente un ASIC Equihash (GPU solo para aficionados o pruebas).
3. Un pool (hay opciones con cuenta y sin cuenta).
4. Software de minado conectado al servidor stratum del pool, con `YOUR_ADDRESS.WORKER_NAME` como nombre de usuario.
5. Supervisión: shares aceptadas, hashrate, temperatura y saldo pendiente de pago.

## Introducción

Zcash (ZEC) es una criptomoneda centrada en la privacidad que utiliza el algoritmo de prueba de trabajo Equihash para el minado. Minar Zcash implica usar potencia computacional para resolver problemas matemáticos complejos, validar transacciones y proteger la red a cambio de recompensas en ZEC. Debido a la alta dificultad de la red, el minado en solitario no es recomendable para la mayoría de los usuarios. Unirse a un pool de minado es la mejor manera de obtener recompensas regulares al combinar tu potencia de hash con la de otros.

Esta guía se centra en minar Zcash con hardware propio. Los ASIC son mucho más eficientes que las GPU. Comprueba la rentabilidad con una herramienta como [WhatToMine](https://whattomine.com/) o la calculadora de [minezec.org](https://minezec.org/calculator/), ya que los costos de electricidad y hardware, así como el precio de ZEC, cambian el resultado. Es posible que el minado no sea rentable para todos; consulta la normativa local y las tarifas de energía.

### Tiempo de bloque y recompensas

NU7 activó ZIP 218, que reduce el tiempo objetivo de bloque de 75 segundos a 25 segundos (3.456 bloques al día) y fija el subsidio por bloque en 0,52083333 ZEC. De cada subsidio, el 80% va al minero (~0,4167 ZEC), el 12% a un fondo controlado por los titulares de monedas y el 8% a Zcash Community Grants. La emisión diaria se mantiene aproximadamente igual que antes de NU7, porque los bloques llegan tres veces más seguido. El intervalo entre halvings es de 5.040.000 bloques. Consulta [Zcash Política monetaria](/zcash-tech/zcash-monetary-policy) para ver el calendario completo.

Para un minero, esto significa que los bloques y las shares del pool llegan con más frecuencia, pero cada uno con una recompensa menor. La parte que esperas recibir de la recompensa diaria sigue dependiendo de tu hashrate en comparación con el de toda la red.

## Requisitos

### Hardware

**Minado con ASIC (recomendado):**

- ASIC compatibles con Equihash, como el Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) o unidades anteriores de la serie Z15.
- Los ASIC Equihash actuales de tamaño completo suelen requerir un circuito dedicado de 200–240 V (similar a una toma para secadora). Ten en cuenta la carga continua y una instalación eléctrica adecuada.
- Estas máquinas son ruidosas (~75 dB) y generan mucho calor. Son adecuadas para espacios dedicados como garajes, talleres o exteriores. En los meses más fríos, se puede reutilizar el calor para calefaccionar espacios.
- Compra a proveedores de confianza. Hay equipos domésticos más pequeños y de menor consumo en desarrollo; verifica las especificaciones antes de comprar.

**Minado con GPU (solo para aficionados o pruebas):**

- GPU NVIDIA o AMD con al menos 4 GB de VRAM (por ejemplo, RTX 3060 o similar).
- Son mucho menos eficientes que los ASIC. Los equipos con varias GPU pueden alcanzar un hashrate modesto, pero no son competitivos en términos de rentabilidad.
- Se necesita una placa base adecuada, una fuente de alimentación suficiente y buena refrigeración.

**General:** Conexión estable a Internet y una computadora para la configuración y supervisión. Los ASIC dominan la red.

### Software

- **Sistema operativo:** Windows 10/11 o Linux (se recomienda Ubuntu por su estabilidad).
- **Software de minado:**
  - Para ASIC: usa el firmware o panel integrado del fabricante (por ejemplo, la interfaz web de Bitmain).
  - Para GPU: lolMiner (compatible con AMD/NVIDIA), GMiner o miniZ (centrado en NVIDIA). Descárgalo de los repositorios oficiales de GitHub (por ejemplo, github.com/Lolliedieb/lolMiner-releases).
- **Billetera:** Una billetera de Zcash para recibir pagos. Opciones recomendadas:
  - Blindada o unificada: ZODL Wallet, Zingo (móvil o de escritorio), Zkool (móvil o de escritorio).
  - Si el pool lo permite, prefiere una dirección unificada (`u1…`) para recibir pagos blindados.
  - Las direcciones transparentes (`t1…`) son más sencillas, pero ofrecen menos privacidad: protege los fondos cuanto antes.
  - Descárgala de [wallets](/using-zcash/wallets). Guarda una copia de seguridad de tu frase semilla en un lugar seguro.

### Otros

- **Electricidad:** Calcula los costos con cuidado. Un equipo Z15 Pro consume ~2,8 kW de manera continua.
- **Antivirus:** Desactívalo durante la configuración, ya que podría marcar los programas de minado como amenazas.
- **Notas sobre privacidad:** Las monedas recién minadas no tienen historial de compra on-chain. Aun así, puede haber rastros fuera de la red, como registros de compra del hardware, facturas de electricidad y la dirección IP que se conecta al pool. Cuando sea práctico, prefiere pools sin cuenta y pagos blindados.

## Guía paso a paso para unirse a un pool de minado

### Paso 1: Configura tu billetera Zcash

1. Descarga e instala una billetera desde el sitio web oficial de Zcash [wallets](/using-zcash/wallets).
2. Crea una billetera nueva y guarda una copia de seguridad de tu frase semilla en un lugar seguro.
3. Genera una dirección para recibir fondos. Si el pool lo permite, prefiere una dirección unificada (`u1…`) para recibir pagos blindados. Anótala.
4. Si usas una dirección transparente (`t1…`), úsala solo para el minado y protege los fondos cuanto antes.

### Paso 2: Prepara tu hardware

**Para ASIC:**

1. Conecta el ASIC a un circuito eléctrico adecuado de 200–240 V y a Ethernet.
2. Encuentra su dirección IP con un analizador de red o la herramienta del fabricante.
3. Accede al panel web (las credenciales predeterminadas suelen ser root/root; cámbialas).

**Para GPU (solo para aficionados):**

1. Instala las GPU en tu PC y actualiza los controladores (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Si tienes experiencia, haz overclock (usa MSI Afterburner para mantener la estabilidad; prueba con +100-200 de frecuencia de núcleo y -500 de memoria para mejorar la eficiencia).

> **Advertencia:** Asegúrate de que haya ventilación adecuada. El minado genera mucho calor. Empieza con poco para probar.

### Paso 3: Elige un pool de minado y únete

Los pools de minado distribuyen el trabajo y comparten las recompensas según el hashrate que aportes. Elige según las comisiones (normalmente del 0 al 3%), el método de pago, el pago mínimo, la compatibilidad con pagos blindados o unificados, la ubicación del servidor (baja latencia), la fiabilidad y si se requiere una cuenta o KYC.

**Pools que usa la comunidad.** Las comisiones, los pagos mínimos y las reglas pueden cambiar; confírmalos en el sitio web de cada pool:

- **2Miners** (zec.2miners.com): comisión de ~1%, PPLNS (con opción de minado en solitario), sin registro obligatorio.
- **F2Pool** (zec.f2pool.com): método tipo PPS+, compatible con varias monedas.
- **ViaBTC** (zec.viabtc.com): opciones PPS+/PPLNS, servidores en todo el mundo.
- **AntPool** (zec.antpool.com): asociado con Bitmain, compatible con ASIC.
- **Pool Foundry Zcash** (foundrydigital.com/foundry-zcash-pool/): pool profesional de minado de Zcash de Foundry Digital. Utiliza pagos PPLNS y ofrece seguimiento transparente de las recompensas y asistencia de nivel empresarial. Es más adecuado para mineros institucionales y de ASIC a gran escala; requiere verificar la cuenta.
- **Luxor**: pool consolidado con opciones FPPS.
- **Sovright** (mining.sovright.com): pool de Zcash creado sobre Stratum V2 y disponible como testnet pública. Todavía no realiza pagos de ZEC reales, así que úsalo para probar tu configuración, no como fuente de ingresos. Consulta los detalles en la sección dedicada a continuación.
- Otros: Kryptex Pool, Sluicey y pools más pequeños sin cuenta.

Para consultar un directorio orientado a la privacidad que presenta primero los pools sin cuenta o sin KYC (incluidas opciones con coinbase blindado o pagos `u1`), visita [minezec.org/pools](https://minezec.org/pools/). Cuando sea práctico, prefiere pools más pequeños para apoyar la descentralización. Verifica siempre los endpoints stratum, las comisiones y las reglas de pago vigentes en el sitio web del pool.

1. Visita el sitio web del pool (o anota la dirección stratum si no requiere cuenta).
2. Crea una cuenta si es necesario o usa directamente la dirección de tu billetera.
3. Añade la dirección de tu billetera Zcash para recibir pagos.
4. Anota el servidor stratum y el puerto del pool para tu región.

### Paso 4: Instala y configura el software de minado

**Para ASIC (ejemplo: Bitmain Antminer):**

1. Inicia sesión en el panel web.
2. Ve a Miner Configuration.
3. Añade los datos del pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (o el endpoint recomendado por el pool)
   - Nombre de usuario: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Contraseña: `x` (o la indicada por el pool)
4. Guarda los cambios y reinicia el minero.

**Para GPU (ejemplo: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Reemplaza `YOUR_WALLET_ADDRESS` por tu dirección de ZEC y establece un nombre para el worker. Si están disponibles, usa servidores regionales (por ejemplo, `eu.zec.2miners.com:1010`).

**Para otro software (por ejemplo, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Prueba:** Déjalo funcionando durante 10–15 minutos y comprueba en la consola las shares aceptadas y el hashrate.

### Paso 5: Empieza a minar y supervisa

1. Inicia el minero: se conectará al pool y empezará a enviar shares.
2. Supervisa el minado mediante:
   - El panel del pool (en pools sin cuenta, busca por dirección de billetera): hashrate, saldo pendiente de pago y estadísticas.
   - La consola del software o el panel del ASIC: errores y temperatura (manténla dentro de los límites del fabricante).
   - Herramientas: usa HiveOS o el sistema operativo SimpleMining para administrar equipos de minado a distancia.
3. Pagos: la mayoría de los pools paga automáticamente cuando alcanzas el mínimo (por ejemplo, 0,05 ZEC). Consulta las reglas del pool.

### Supervisión del pool Foundry Zcash

Para los usuarios del pool Foundry Zcash:

- Supervisa el rendimiento del minero desde el panel del pool Foundry.
- Comprueba:
  - Workers activos
  - Hashrate reportado
  - Shares aceptadas
  - Recompensas estimadas
  - Estado de los pagos

Como Foundry utiliza un modelo de recompensas PPLNS, las recompensas del minado dependen de las shares aportadas durante el periodo de recompensas del pool, no solo del hashrate instantáneo.

Prácticas recomendadas de supervisión:

- Compara el hashrate del panel del ASIC con el hashrate reportado por Foundry.
- Investiga las shares rechazadas o caducadas, así como los problemas de conexión.
- Mantén estable la conexión de red, ya que las interrupciones reducen las shares enviadas y las posibles recompensas.

## Otras formas de obtener hashrate

- **Minado alojado:** Eres dueño de la máquina; una instalación se encarga de la electricidad, la refrigeración y, a menudo, las reparaciones. Tú sigues eligiendo el pool y la dirección para recibir los pagos. Consulta [el minado alojado en minezec.org](https://minezec.org/hosting/).
- **Alquiler de hashrate:** Alquila hashrate de Equihash en un marketplace y conéctalo a un pool. No necesitas alojar hardware, pero los costos pueden superar las ganancias y los precios fluctúan. Consulta [el alquiler de hashrate en minezec.org](https://minezec.org/rental/).

## Sovright: Pool de testnet y red de retransmisión

Sovright (sovright.com) opera un pool de minado Stratum V2 y una red de retransmisión de bloques independiente. Cumplen funciones distintas, por lo que se describen por separado a continuación.

### Pool de minado (mining.sovright.com)

El pool de Sovright funciona en una testnet pública de Zcash (NU6, Stratum V2), no en la red principal. La testnet no paga ZEC reales. Úsala para probar la configuración del minero, no para obtener ganancias.

- No necesitas una cuenta para empezar. Conecta un minero Equihash CPU o ASIC al pool y tus shares aparecerán en un panel en tiempo real.
- Sovright también publica un proxy de código abierto de Stratum V2 para los mineros que quieran elegir sus propias plantillas de bloques en lugar de aceptar únicamente los trabajos del pool:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Conecta el minero al proxy en vez de conectarlo directamente al pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  con un nombre de worker como `yourname.rig1`.

- La página de transparencia de Sovright declara una política de «incluir todas» las transacciones blindadas, a diferencia de algunos pools que las filtran. Cada bloque recibe una certificación firmada para que la política pueda verificarse de forma independiente.
- Crea una cuenta en mining.sovright.com (Google o inicia sesión por correo electrónico) para hacer seguimiento de tus propios workers en lugar de consultar los datos de ejemplo del panel.

### Red de retransmisión (relay.sovright.com)

Sovright también opera una red pública de retransmisión de bloques en la red principal Zcash. Cuando un pool encuentra un bloque, la rapidez con que este llega al resto de la red determina la frecuencia con la que queda huérfano; es decir, pierde la carrera de propagación y también la recompensa. La red de retransmisión envía bloques entre cuatro regiones mediante retransmisión compacta de bloques con corrección de errores hacia delante.

El panel público muestra el efecto en tiempo real: las regiones conectadas a la red de retransmisión reciben los bloques nuevos en mucho menos de la mitad del tiempo que tarda la difusión entre pares sin asistencia, y el panel registra la tasa de bloques huérfanos de la red en tiempo real.

Esta infraestructura está destinada a quienes operan pools, no a mineros individuales. El repositorio de código abierto de infraestructura de minado de Sovright documenta una puerta de enlace de retransmisión submitblock para propagar más rápido los bloques encontrados que mediante P2P nativo. Para conectarte, contacta directamente con Sovright (support@sovright.com) para solicitar las direcciones de los pares de retransmisión y una clave de autenticación.

## Minar con tu propio nodo Zebra

Todo lo anterior dirige tu minero al pool de otra persona. La otra opción es ejecutar un nodo tú mismo y hacer que tu software de minado le solicite trabajo. Desde que zcashd se detuvo el 18 de julio de 2026, eso significa [Zebra](/zcash-tech/zebra-full-node), el nodo que cubre esta sección.

La función de Zebra es pequeña y específica: crea plantillas de bloque y acepta bloques resueltos a través de su interfaz RPC. El software de minado se encarga del cálculo de hashes, y el software de pool se ocupa de repartir las recompensas entre varios mineros. Que la minería en solitario llegue a encontrar un bloque depende de tu proporción del hashrate de la red; esta sección no intenta estimarla. Por eso, la introducción de esta página no recomienda la minería en solitario a la mayoría de los usuarios.

Los pasos siguen dos páginas del libro Zebra, [Minado Zcash con Zebra](https://zebra.zfnd.org/user/mining.html) y [Minado con Zebra en Docker](https://zebra.zfnd.org/user/mining-docker.html), tal como estaban el 8 de octubre de 2026. Los nombres de las claves y los valores predeterminados cambian entre versiones, así que consulta el libro antes de confiar en ellos.

### Configura la dirección que recibe la recompensa

Crea un archivo de configuración con los valores predeterminados y luego edítalo:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Se requiere una dirección de minero ([Libro: dirección del minero](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra acepta una dirección transparente P2PKH o P2SH, una dirección Sapling o una dirección unificada. Para una dirección unificada con más de un receptor, el libro dice que Zebra paga a un solo receptor, «dando preferencia a Orchard, luego a Sapling y después al transparente».

Dos claves opcionales van en la misma sección `[mining]`:

| Clave | Función | Límite |
|---|---|---|
| `extra_coinbase_data` | Añade una etiqueta pública, como el nombre de un pool, a la entrada coinbase de cada bloque que minas, después del marcador propio de Zebra ([Libro](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Si se supera ese límite, «Zebra se niega a iniciarse» |
| `miner_memo` | Adjunta un memo blindado a la salida de la recompensa. A diferencia de `extra_coinbase_data`, no es público: solo puede leerlo alguien que tenga una clave de visualización para la dirección receptora ([Libro](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Solo funciona cuando la recompensa se envía a un receptor blindado. Con una dirección transparente, «no tiene ningún efecto y no lo indica» |

### Abre el puerto RPC

El software de minado se comunica con Zebra mediante JSON-RPC. Esta conexión permanece desactivada hasta que configures una dirección de escucha ([Libro: sección RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 es el puerto RPC estándar en Mainnet. `127.0.0.1` mantiene el puerto accesible únicamente desde la misma máquina.

Desde Zebra 2.0.0, una cookie protege el puerto RPC, con un método similar al que usa zcashd. Zebra escribe la cookie cuando se inicia el endpoint RPC y la elimina al cerrarse. De forma predeterminada, el archivo se encuentra en el directorio de caché de Zebra, por ejemplo, `/home/user/.cache/zebra/.cookie` en Linux, y contiene una línea:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` cambia la ubicación del archivo. `rpc.enable_cookie_auth = false` desactiva la comprobación y, con ella, la única autenticación del puerto RPC: cualquier cosa que pueda acceder al puerto podrá hacer llamadas.

### Inicia Zebra y deja que se sincronice

```bash
zebrad
```

Zebra lee la configuración desde la ubicación predeterminada. Pasa `-c /path/to/zebrad.toml` para usar otro archivo. Espera a que termine la sincronización. Cuando acaba, el registro muestra `sync_percent=100.000%` ([Libro: ejecutar Zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Nodo completo](/zcash-tech/zebra-full-node) explica los requisitos de hardware y espacio en disco.

### Comprueba la configuración con getblocktemplate

`getblocktemplate` es la llamada que hace el software de minado para obtener trabajo, así que también es la prueba más rápida ([Libro: probar la configuración](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Sustituye `__cookie__:PASSWORD` por el contenido de tu archivo de cookie:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Una configuración funcional devuelve un objeto `result` con los campos que necesita un minero, entre ellos `previousblockhash`, `coinbasetxn`, `target` y `height`. Si configuraste `extra_coinbase_data`, el libro explica cómo encontrar tu etiqueta en `coinbasetxn.data`.

### Configura tu software de minado

Proporciona al software de minado o de pool el endpoint RPC, `127.0.0.1:8232`, y el nombre de usuario y la contraseña de la cookie. El libro dice que Zebra «admite los métodos RPC necesarios para ejecutar la mayoría del software de pools de minado» ([Libro: ejecutar un pool de minado](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Antes de elegir el software, ten en cuenta estas dos notas del libro:

- **s-nomp es solo para pruebas.** El libro califica su configuración de s-nomp como «experimental» y dice que s-nomp «no es compatible con NU5, por lo que algunas funciones de minado están desactivadas». Su [guía de Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) añade que s-nomp «no se ha actualizado oficialmente para NU5 ni para actualizaciones de red posteriores» y recomienda a los mineros que operen en producción usar software de pool compatible con las actualizaciones actuales.
- **Zebra incluye una pila lista para usar.** El repositorio Zebra contiene una configuración Compose de Docker en [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) que inicia Zebra junto con un pool de minado y, si lo solicitas, un minero de CPU. El pool incluido es s-nomp y, de forma predeterminada, se inicia en Testnet, así que considéralo una forma de aprender cómo funcionan los distintos componentes.

### La opción de Docker

La ruta más sencilla del libro usa la imagen `zfnd/zebra` Docker, a la que se pasan la dirección y el puerto RPC como variables de entorno ([Libro: minar con Zebra en Docker](https://zebra.zfnd.org/user/mining-docker.html)). El siguiente comando es el del libro con un cambio: publica el puerto RPC solo en la dirección de loopback del host, para que otras máquinas no puedan acceder a él.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Esto inicia un nodo de Mainnet, publica el puerto P2P (8233) en el host Docker y permite que solo el propio host acceda al puerto RPC (8232). Muestra la cookie con:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Mantén `0.0.0.0` en `ZEBRA_RPC__LISTEN_ADDR`.** Esa es la dirección en la que Zebra escucha dentro del contenedor. Docker reenvía un puerto publicado a la propia interfaz de red del contenedor, así que un Zebra que escuche en `127.0.0.1` dentro del contenedor no recibiría la conexión, ni siquiera desde el host. El `127.0.0.1:` delante de `-p` es lo que mantiene el puerto fuera de la red.
- **El comando del libro** publica el puerto RPC con `-p 8232:8232`, lo que lo abre en todas las interfaces de red del host.
- **Para practicar en Testnet**, añade `-e ZEBRA_NETWORK__NETWORK="Testnet"`, configura `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publica `-p 18233:18233` y `-p 127.0.0.1:18232:18232`, y proporciona una dirección de Testnet. Una dirección de Mainnet impide que Zebra se inicie en Testnet, y viceversa.

Esta sección no cubre los pagos a los mineros ni la gestión de la billetera. Para la parte de la billetera, consulta [Zallet](/zcash-tech/zallet).

## Consejos y buenas prácticas

- **Rentabilidad:** Usa calculadoras (WhatToMine, [calculadora de minezec.org](https://minezec.org/calculator/)). Las cifras cambian según el precio de ZEC, el hashrate de la red y las tarifas eléctricas. Un Z15 Pro es la máquina de referencia actual para las estimaciones.
- **Privacidad:** Prefiere las direcciones unificadas (`u1…`) y los pools que no requieren cuenta. Protege cuanto antes los pagos transparentes. Evita reutilizar direcciones.
- **Seguridad:** Usa contraseñas seguras y activa 2FA en los pools y las billeteras. Nunca compartas las claves privadas. Cambia las credenciales predeterminadas de los ASIC.
- **Solución de problemas:** Si no recibes participaciones, comprueba el firewall, el antivirus y que la configuración sea correcta. Únete a foros como [forum.zcashcommunity.com](https://forum.zcashcommunity.com) o Reddit r/zec.
- **Supervisión:** Compara el hashrate del panel del ASIC con el que informa el pool. Investiga las participaciones rechazadas o caducadas. Mantén una conexión estable.
- **Medioambiente:** La minería consume energía; si es posible, usa fuentes renovables. En climas fríos, reutilizar el calor puede compensar parte del costo.
- **Actualizaciones:** Zcash sigue evolucionando. Consulta las fuentes oficiales para conocer los cambios de la red.

## Páginas relacionadas

- [Zcash Pools de minado](/using-zcash/zcash-mining-pools) — listados y comparaciones de pools
- [Zcash Política monetaria](/zcash-tech/zcash-monetary-policy) — recompensas por bloque y emisión
- [Billeteras](/using-zcash/wallets) — elige una billetera para recibir pagos
- [Zebra Nodo completo](/zcash-tech/zebra-full-node) — ejecuta tu propio nodo
- [minezec.org](https://minezec.org/) — guía de campo para la minería enfocada en la privacidad (en casa, alojamiento, alquiler y pools sin cuenta)
