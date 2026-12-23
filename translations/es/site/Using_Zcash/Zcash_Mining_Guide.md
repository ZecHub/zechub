<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Guía de Zcash minado: cómo unirse a un pool de minado con hardware personal

Conecta tu ASIC Equihash (o una GPU para aficionados) a un pool, comparte el trabajo con otros mineros y recibe pagos ZEC constantes en lugar de esperar años a encontrar un bloque en solitario.

> **Para profundizar**  
> Para consultar una guía de campo complementaria centrada en la privacidad que cubre el minado en casa (incluidos el suministro eléctrico de 240 V y la reutilización del calor), los pools sin cuenta ni KYC, los pagos blindados, el minado alojado y el alquiler de hashrate, visita [minezec.org](https://minezec.org/). Es un recurso comunitario independiente.

## TL;DR

* Zcash usa [Equihash](/zcash-tech/equihash) prueba de trabajo. Los ASIC dominan la red, por lo que las GPU se usan principalmente para aficionados y pruebas.
* El minado en solitario rara vez encuentra un bloque con equipos pequeños. Un pool combina el hashrate y te paga una parte de cada bloque que encuentra.
* Necesitas tres cosas: una dirección de billetera Zcash para recibir pagos, hardware de minado y software de minado (o el panel integrado del ASIC).
* Si el pool lo permite, prefiere las direcciones unificadas (`u1…`) para recibir pagos blindados. Protege cuanto antes los pagos transparentes.
* Los pools varían en sus comisiones (normalmente del 0 al 3%), el método de pago (PPLNS, PPS+, TIDES, etc.), el pago mínimo, la compatibilidad con pagos blindados y la ubicación del servidor.
* Comprueba primero la rentabilidad: el precio de la electricidad, el costo del hardware y el precio de ZEC determinan si el minado resulta rentable.
* Opción avanzada: ejecuta tu propio nodo Zebra y mina usando su RPC de `getblocktemplate`.

## Explicación básica

El minado es el proceso mediante el cual se crean nuevos bloques de Zcash. Los mineros compiten por resolver un acertijo Equihash; la primera solución válida añade el siguiente bloque y obtiene la recompensa del bloque. Cuanto más hashrate aportes, más a menudo ganarás, pero, con la red actual, es muy poco probable que un equipo doméstico gane por sí solo.

Un pool de minado resuelve ese problema. El pool asigna a cada minero tareas más pequeñas, llamadas shares. Cada share aceptada demuestra que aportaste hashrate. Cuando alguien del pool encuentra un bloque, la recompensa se reparte según las shares y recibes el pago automáticamente cuando tu saldo supera el mínimo del pool.

La configuración consta de cinco partes, que se explican paso a paso a continuación:

1. Una dirección de billetera para recibir pagos.
2. Hardware: principalmente un ASIC Equihash (GPU solo para aficionados o pruebas).
3. Un pool (hay opciones con cuenta y sin cuenta).
4. Software de minado conectado al servidor stratum del pool, con `YOUR_ADDRESS.WORKER_NAME` como nombre de usuario.
5. Supervisión: shares aceptadas, hashrate, temperatura y saldo pendiente de pago.

## Introducción

Zcash (ZEC) es una criptomoneda centrada en la privacidad que utiliza el algoritmo de prueba de trabajo Equihash para el minado. El minado de Zcash consiste en usar potencia de cálculo para resolver problemas matemáticos complejos, validar transacciones y proteger la red a cambio de recompensas ZEC. Debido a la elevada dificultad de la red, el minado en solitario no se recomienda para la mayoría de los usuarios. Unirse a un pool de minado es la mejor manera de obtener recompensas constantes al combinar tu potencia de hash con la de otras personas.

Esta guía se centra en minar Zcash con hardware personal. Los ASIC son mucho más eficientes que las GPU. Comprueba la rentabilidad con herramientas como [WhatToMine](https://whattomine.com/) o la calculadora de [minezec.org](https://minezec.org/calculator/), ya que el costo de la electricidad, los precios del hardware y el precio de ZEC modifican el resultado. Es posible que el minado no sea rentable para todo el mundo; investiga la normativa local y las tarifas eléctricas.

### Tiempo de bloque y recompensas

NU7 activó ZIP 218, que redujo el tiempo objetivo de bloque de 75 segundos a 25 segundos (3.456 bloques al día) y fijó el subsidio por bloque en 0,52083333 ZEC. De cada subsidio, el 80% va al minero (unos 0,4167 ZEC), el 12% a un fondo controlado por los titulares de monedas y el 8% a Zcash Community Grants. La emisión diaria se mantiene aproximadamente igual que antes de NU7 porque los bloques se generan tres veces más rápido. El intervalo entre halvings es de 5.040.000 bloques. Consulta [Zcash Política monetaria](/zcash-tech/zcash-monetary-policy) para ver el calendario completo.

Para un minero, esto significa que los bloques y las shares del pool llegan con más frecuencia, pero cada una tiene una recompensa menor. La parte diaria de la recompensa que puedes esperar sigue dependiendo de tu hashrate en relación con el de toda la red.

## Requisitos

### Hardware

**Minado con ASIC (recomendado):**

- ASIC compatibles con Equihash, como el Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) o modelos anteriores de la serie Z15.
- Los ASIC Equihash actuales de tamaño completo suelen necesitar un circuito dedicado de 200–240 V (similar a una toma para secadora). Prevé un funcionamiento continuo y una instalación eléctrica adecuada.
- Estas máquinas son ruidosas (~75 dB) y generan mucho calor. Son adecuadas para espacios específicos, como un garaje, un taller o el exterior. En los meses más fríos, se puede reutilizar el calor para calefaccionar espacios.
- Compra a proveedores de confianza. Se están desarrollando equipos domésticos más pequeños y de menor consumo; verifica las especificaciones antes de comprarlos.

**Minado con GPU (solo para aficionados o pruebas):**

- GPU NVIDIA o AMD con al menos 4 GB de VRAM (por ejemplo, RTX 3060 o similar).
- Son mucho menos eficientes que los ASIC. Los equipos con varias GPU pueden alcanzar hashrates modestos, pero no son competitivos en términos de rentabilidad.
- Necesitarás una placa base adecuada, una fuente de alimentación suficiente y buena refrigeración.

**General:** Conexión a Internet estable y una computadora para la configuración y la supervisión. Los ASIC dominan la red.

### Software

- **Sistema operativo:** Windows 10/11 o Linux (se recomienda Ubuntu por su estabilidad).
- **Software de minado:**
  - Para ASIC: usa el firmware o panel integrado del fabricante (por ejemplo, la interfaz web de Bitmain).
  - Para GPU: lolMiner (compatible con AMD/NVIDIA), GMiner o miniZ (especializado en NVIDIA). Descarga el software de repositorios oficiales de GitHub (por ejemplo, github.com/Lolliedieb/lolMiner-releases).
- **Billetera:** Una billetera Zcash para recibir pagos. Se recomiendan:
  - Blindada / unificada: ZODL Wallet, Zingo (móvil/escritorio), Zkool (móvil/escritorio).
  - Si el pool lo permite, prefiere una dirección unificada (`u1…`) para recibir pagos blindados.
  - Las direcciones transparentes (`t1…`) son más sencillas, pero menos privadas: protege los fondos cuanto antes.
  - Descarga desde [wallets](/using-zcash/wallets). Guarda una copia de seguridad de tu frase semilla en un lugar seguro.

### Otros

- **Electricidad:** Calcula cuidadosamente los costos. Un Z15 Pro consume ~2,8 kW de forma continua.
- **Antivirus:** Desactívalo durante la configuración, ya que podría detectar el software de minado como una amenaza.
- **Consideraciones de privacidad:** Las monedas recién minadas no tienen historial de compra on-chain. Aun así, pueden existir señales off-chain (registros de compra del hardware, facturas de electricidad o la dirección IP que se conecta al pool). Cuando sea posible, prefiere pools sin cuenta y pagos blindados.

## Guía paso a paso para unirse a un pool de minado

### Paso 1: Configura tu billetera Zcash

1. Descarga e instala una billetera desde el sitio web oficial de Zcash [wallets](/using-zcash/wallets).
2. Crea una billetera nueva y guarda una copia de seguridad de tu frase semilla en un lugar seguro.
3. Genera una dirección de recepción. Si el pool lo permite, prefiere una dirección unificada (`u1…`) para recibir pagos blindados. Anótala.
4. Si utilizas una dirección transparente (`t1…`), úsala solo para el minado y protege los fondos cuanto antes.

### Paso 2: Prepara el hardware

**Para ASIC:**

1. Conecta el ASIC a un circuito de alimentación adecuado de 200–240 V y a Ethernet.
2. Encuentra su dirección IP con un escáner de red o la herramienta del fabricante.
3. Accede al panel web (las credenciales predeterminadas suelen ser root/root; cámbialas).

**Para GPU (solo aficionados):**

1. Instala las GPU en tu PC y actualiza los controladores (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Si tienes experiencia, haz overclock (usa MSI Afterburner para mantener la estabilidad; apunta a +100-200 en el reloj del núcleo y -500 en la memoria para mejorar la eficiencia).

> **Advertencia:** Asegúrate de que haya buena ventilación. El minado genera mucho calor. Empieza con poco para probar.

### Paso 3: Elige un pool de minado y únete

Los pools de minado distribuyen el trabajo y comparten las recompensas según el hashrate que aportes. Elige en función de las comisiones (normalmente del 0 al 3%), el método de pago, el pago mínimo, la compatibilidad con pagos blindados/unificados, la ubicación del servidor (para reducir la latencia), la fiabilidad y si requiere una cuenta o KYC.

**Pools que usa la comunidad.** Las comisiones, los pagos mínimos y las reglas cambian: confírmalos en el sitio de cada pool.

- **2Miners** (zec.2miners.com): comisión de ~1%, PPLNS (hay una opción en solitario), no requiere registro.
- **F2Pool** (zec.f2pool.com): método similar a PPS+, admite varias monedas.
- **ViaBTC** (zec.viabtc.com): opciones PPS+/PPLNS, servidores en todo el mundo.
- **AntPool** (zec.antpool.com): asociado con Bitmain, compatible con ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool de minado Zcash profesional de Foundry Digital. Usa pagos PPLNS y ofrece seguimiento transparente de las recompensas y asistencia de nivel empresarial. Es más adecuado para instituciones y operaciones de minado con ASIC a gran escala; requiere verificar la cuenta.
- **Luxor**: pool consolidado con opciones de FPPS.
- **Sovright** (mining.sovright.com): pool de Zcash basado en Stratum V2 que funciona como testnet pública. Aún no ofrece pagos de ZEC en la red principal, así que úsalo para probar tu configuración, no como fuente de ingresos. Consulta la sección específica más abajo para obtener más información.
- Otros: Kryptex Pool, Sluicey y otros pools pequeños sin cuenta.

Para consultar un directorio orientado a la privacidad que muestra primero los pools sin cuenta ni KYC (incluidas las opciones con coinbase blindado o pagos `u1`), visita [minezec.org/pools](https://minezec.org/pools/). Cuando sea práctico, prefiere los pools más pequeños para apoyar la descentralización. Comprueba siempre en el sitio del propio pool las direcciones stratum, las comisiones y las reglas de pago vigentes.

1. Visita el sitio web del pool (o anota la dirección stratum si no requiere cuenta).
2. Crea una cuenta si es necesario o simplemente usa la dirección de tu billetera.
3. Añade la dirección de tu billetera Zcash para recibir pagos.
4. Anota el servidor stratum y el puerto del pool para tu región.

### Paso 4: Instala y configura el software de minado

**Para ASIC (ejemplo: Bitmain Antminer):**

1. Inicia sesión en el panel web.
2. Ve a Miner Configuration.
3. Añade los datos del pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (o el endpoint recomendado por el pool)
   - Nombre de usuario: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Contraseña: `x` (o la que indique el pool)
4. Guarda los cambios y reinicia el minero.

**Para GPU (ejemplo: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Reemplaza `YOUR_WALLET_ADDRESS` por tu dirección ZEC y asigna un nombre al worker. Si hay servidores regionales disponibles, úsalos (por ejemplo, `eu.zec.2miners.com:1010`).

**Para otro software (por ejemplo, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Prueba:** Ejecuta el software durante 10–15 minutos y comprueba en la consola las shares aceptadas y el hashrate.

### Paso 5: Empieza a minar y supervisa el equipo

1. Inicia el software de minado: se conectará al pool y empezará a enviar shares.
2. Supervisa el equipo mediante:
   - El panel del pool (busca por dirección de billetera si el pool no requiere cuenta): hashrate, saldo pendiente de pago y estadísticas.
   - La consola del software o el panel del ASIC: errores y temperatura (mantenla dentro de los límites del fabricante).
   - Herramientas: usa HiveOS o SimpleMining OS para gestionar el equipo de minado de forma remota.
3. Pagos: la mayoría de los pools paga automáticamente cuando alcanzas el mínimo (por ejemplo, 0,05 ZEC). Consulta las reglas del pool.

### Supervisión del pool Foundry Zcash

Para los usuarios del pool Foundry Zcash:

- Supervisa el rendimiento del minero en el panel del pool Foundry.
- Comprueba:
  - Workers activos
  - Hashrate informado
  - Shares aceptadas
  - Recompensas estimadas
  - Estado de los pagos

Como Foundry utiliza un modelo de recompensa PPLNS, las recompensas del minado dependen de las shares aportadas durante el período de recompensas del pool, no solo del hashrate instantáneo.

Prácticas de supervisión recomendadas:

- Compara el hashrate del panel del ASIC con el hashrate informado por Foundry.
- Investiga las shares rechazadas o caducadas, así como los problemas de conexión.
- Mantén estable la conexión a la red, ya que las interrupciones reducen las shares enviadas y las posibles recompensas.

## Otras formas de obtener hashrate

- **Minado alojado:** Eres dueño de la máquina; una instalación se encarga de la alimentación eléctrica, la refrigeración y, a menudo, las reparaciones. Tú sigues eligiendo el pool y la dirección de pago. Consulta [el minado alojado en minezec.org](https://minezec.org/hosting/).
- **Alquiler de hashrate:** Alquila hashrate de Equihash en un marketplace y conéctalo a un pool. No necesitas alojar el hardware, pero los costos pueden superar las ganancias y los precios cambian. Consulta [el alquiler de hashrate en minezec.org](https://minezec.org/rental/).

## Sovright: Pool de testnet y red de retransmisión

Sovright (sovright.com) opera un pool de minado Stratum V2 y una red de retransmisión de bloques independiente. Cumplen funciones distintas, por lo que se explican por separado a continuación.

### Pool de minado (mining.sovright.com)

El pool de Sovright funciona en una testnet pública de Zcash (NU6, Stratum V2), no en la red principal. La testnet no paga ZEC reales. Úsala para probar la configuración de tu minero, no para obtener ganancias.

- No hace falta una cuenta para empezar. Conecta al pool un minero Equihash con CPU o ASIC y tus shares aparecerán en un panel público en tiempo real.
- Sovright también publica un proxy Stratum V2 de código abierto para los mineros que quieran elegir sus propias plantillas de bloque en lugar de aceptar únicamente las tareas del pool:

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

- La página de transparencia de Sovright establece una política de «incluir todo» para las transacciones blindadas, a diferencia de algunos pools que las filtran. Cada bloque recibe una atestación firmada para que la política pueda verificarse de forma independiente.
- Crea una cuenta en mining.sovright.com (Google o inicia sesión con tu correo electrónico) para hacer seguimiento de tus propios workers en lugar de consultar los datos de ejemplo del panel.

### Red de retransmisión (relay.sovright.com)

Sovright también opera una red pública de retransmisión de bloques en la red principal Zcash. Cuando un pool encuentra un bloque, la velocidad con la que este llega al resto de la red determina la frecuencia con la que queda huérfano. Esto significa que pierde la carrera de propagación y se pierde su recompensa. La red de retransmisión envía bloques a través de cuatro regiones mediante retransmisión compacta de bloques con corrección de errores hacia adelante.

El panel público muestra el efecto en tiempo real: las regiones conectadas a la red de retransmisión reciben los bloques nuevos en mucho menos de la mitad del tiempo que tarda la difusión entre pares sin retransmisión. Además, el panel lleva el seguimiento de la tasa de bloques huérfanos de la red en tiempo real.

Esta infraestructura está destinada a operadores de pools, no a mineros individuales. El repositorio de infraestructura de minado de código abierto de Sovright documenta una puerta de enlace de retransmisión submitblock que distribuye los bloques encontrados a la red más rápido que el protocolo P2P nativo. Para conectarte, contacta directamente con Sovright (support@sovright.com) para obtener las direcciones de los peers de retransmisión y una clave de autenticación.

## Minar con tu propio nodo Zebra

Todo lo anterior dirige tu minero al pool de otra persona. La otra opción es ejecutar tu propio nodo y hacer que tu software de minado le solicite trabajo. Desde que zcashd se detuvo el 18 de julio de 2026, eso significa [Zebra](/zcash-tech/zebra-full-node), el nodo que abarca esta sección.

La función de Zebra es pequeña y específica: crea plantillas de bloques y acepta bloques resueltos a través de su interfaz RPC. El software de minado realiza el cálculo de hashes, y el software de pool se encarga de repartir las recompensas entre varios mineros. Que el minado en solitario llegue a encontrar un bloque depende de tu proporción de la tasa de hash de la red, algo que esta sección no intenta estimar. Por eso, la introducción de esta página no recomienda el minado en solitario a la mayoría de los usuarios.

Los pasos siguen dos páginas del libro Zebra: [Minado Zcash con Zebra](https://zebra.zfnd.org/user/mining.html) y [Minado con Zebra en Docker](https://zebra.zfnd.org/user/mining-docker.html), tal como estaban el 8 de octubre de 2026. Los nombres de las claves y sus valores predeterminados cambian entre versiones, así que consulta el libro antes de confiar en ellos.

### Configura la dirección que recibe la recompensa

Crea un archivo de configuración con los ajustes predeterminados y luego edítalo:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Se requiere una dirección de minero ([Libro: Dirección de minero](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra acepta direcciones transparentes P2PKH o P2SH, una dirección Sapling o una dirección unificada. Para una dirección unificada con más de un receptor, el libro indica que Zebra paga a un solo receptor y «da preferencia a Orchard, luego a Sapling y, por último, al receptor transparente».

Dos claves opcionales van en la misma sección `[mining]`:

| Clave | Función | Límite |
|---|---|---|
| `extra_coinbase_data` | Añade una etiqueta pública, como el nombre de un pool, a la entrada coinbase de cada bloque que mines, después del marcador propio de Zebra ([Libro](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Por encima de ese límite, «Zebra se niega a iniciarse» |
| `miner_memo` | Adjunta un memo blindado a la salida de recompensa. A diferencia de `extra_coinbase_data`, no es público: solo alguien con una clave de visualización de la dirección receptora puede leerlo ([Libro](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Solo funciona si la recompensa se envía a un receptor blindado. Con una dirección transparente, «no tiene ningún efecto y no lo indica» |

### Abre el puerto RPC

El software de minado se comunica con Zebra mediante JSON-RPC. Esta interfaz permanece desactivada hasta que configures una dirección de escucha ([Libro: Sección RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 es el puerto RPC estándar de Mainnet. `127.0.0.1` limita el acceso al puerto a la misma máquina.

Desde Zebra 2.0.0, una cookie protege el puerto RPC, con un método similar al que usa zcashd. Zebra escribe la cookie cuando se inicia el endpoint RPC y la elimina al apagarse. De forma predeterminada, el archivo está en el directorio de caché de Zebra; por ejemplo, `/home/user/.cache/zebra/.cookie` en Linux. Contiene una línea:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` cambia la ubicación del archivo. `rpc.enable_cookie_auth = false` desactiva la comprobación y, con ella, la única autenticación del puerto RPC: cualquier dispositivo que pueda acceder al puerto podrá hacer llamadas.

### Inicia Zebra y deja que se sincronice

```bash
zebrad
```

Zebra lee la configuración desde la ubicación predeterminada. Pasa `-c /path/to/zebrad.toml` para usar otro archivo. Espera a que termine la sincronización. Cuando acaba, el registro muestra `sync_percent=100.000%` ([Libro: Ejecutar zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). La sección [Zebra Nodo completo](/zcash-tech/zebra-full-node) abarca los requisitos de hardware y espacio en disco.

### Comprueba la configuración con getblocktemplate

`getblocktemplate` es la llamada que el software de minado utiliza para obtener trabajo, por lo que también es la prueba más rápida ([Libro: Probar la configuración](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Sustituye `__cookie__:PASSWORD` por el contenido del archivo de cookie:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Si la configuración funciona, devuelve un objeto `result` con los campos que necesita el minero, entre ellos `previousblockhash`, `coinbasetxn`, `target` y `height`. Si configuraste `extra_coinbase_data`, el libro explica cómo encontrar tu etiqueta en `coinbasetxn.data`.

### Configura tu software de minado para que se conecte

Indica el endpoint RPC `127.0.0.1:8232` y el nombre de usuario y la contraseña de la cookie en tu software de minado o de pool. Según el libro, Zebra «admite los métodos RPC necesarios para ejecutar la mayoría del software de pools de minado» ([Libro: Ejecutar un pool de minado](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Antes de elegir el software, ten en cuenta estas dos notas del libro:

- **s-nomp es solo para pruebas.** El libro califica de «experimental» su configuración de s-nomp y señala que s-nomp «no es compatible con NU5, así que algunas funciones de minado están desactivadas». Su [guía de Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) añade que s-nomp «no se ha actualizado oficialmente para NU5 ni para actualizaciones de red posteriores» y recomienda a quienes minan en producción usar software de pool compatible con las actualizaciones actuales.
- **Zebra incluye una pila lista para usar.** El repositorio Zebra tiene una configuración de Compose de Docker en [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) que inicia Zebra junto con un pool de minado y, si lo solicitas, un minero de CPU. El pool que incluye es s-nomp y se inicia en Testnet, salvo que lo cambies. Tómalo como una forma de aprender cómo se conectan sus componentes.

### La opción de Docker

El camino más corto que propone el libro es la imagen `zfnd/zebra` Docker, pasando la dirección y el puerto RPC como variables de entorno ([Libro: Minar con Zebra en Docker](https://zebra.zfnd.org/user/mining-docker.html)). El comando de abajo es el del libro con un cambio: publica el puerto RPC solo en la dirección de loopback del host, para que otras máquinas no puedan acceder a él.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Esto inicia un nodo de Mainnet, publica el puerto P2P (8233) en el host Docker y deja el puerto RPC (8232) accesible solo desde el propio host. Muestra la cookie con:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Mantén `0.0.0.0` en `ZEBRA_RPC__LISTEN_ADDR`.** Esa es la dirección en la que Zebra escucha dentro del contenedor. Docker reenvía los puertos publicados a la interfaz de red del contenedor, por lo que un Zebra que escuche en `127.0.0.1` dentro del contenedor no recibirá la conexión, ni siquiera desde el host. El `127.0.0.1:` delante de `-p` es lo que mantiene el puerto fuera de la red.
- **El comando del libro** publica el puerto RPC con `-p 8232:8232`, lo que lo abre en todas las interfaces de red del host.
- **Para practicar en Testnet**, añade `-e ZEBRA_NETWORK__NETWORK="Testnet"`, configura `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publica `-p 18233:18233` y `-p 127.0.0.1:18232:18232` y proporciona una dirección de Testnet. Una dirección de Mainnet impide que Zebra se inicie en Testnet, y viceversa.

El pago a los mineros y la gestión de la billetera quedan fuera del alcance de esta sección. Para la billetera, consulta [Zallet](/zcash-tech/zallet).

## Consejos y buenas prácticas

- **Rentabilidad:** Usa calculadoras (WhatToMine, [calculadora de minezec.org](https://minezec.org/calculator/)). Las cifras cambian según el precio de ZEC, la tasa de hash de la red y el costo de la electricidad. Actualmente, un Z15 Pro es el equipo de referencia para hacer estimaciones.
- **Privacidad:** Prefiere direcciones unificadas (`u1…`) y pools que no requieren cuenta. Protege pronto las recompensas transparentes. Evita reutilizar direcciones.
- **Seguridad:** Usa contraseñas seguras y activa 2FA en los pools y las billeteras. Nunca compartas claves privadas. Cambia las credenciales predeterminadas de los ASIC.
- **Solución de problemas:** Si no recibes participaciones, revisa el firewall, el antivirus y la configuración. Participa en foros como [forum.zcashcommunity.com](https://forum.zcashcommunity.com) o Reddit r/zec.
- **Supervisión:** Compara la tasa de hash del panel del ASIC con la que informa el pool. Investiga las participaciones rechazadas o desactualizadas. Mantén una conexión estable.
- **Medioambiente:** El minado consume energía; si es posible, usa fuentes renovables. En climas fríos, reutilizar el calor puede compensar parte del costo.
- **Actualizaciones:** Zcash sigue evolucionando. Consulta las fuentes oficiales para conocer los cambios en la red.

## Páginas relacionadas

- [Zcash Pools de minado](/using-zcash/zcash-mining-pools) — listas y comparaciones de pools
- [Zcash Política monetaria](/zcash-tech/zcash-monetary-policy) — recompensas por bloque y emisión
- [Billeteras](/using-zcash/wallets) — elige una billetera para recibir pagos
- [Zebra Nodo completo](/zcash-tech/zebra-full-node) — ejecuta tu propio nodo
- [minezec.org](https://minezec.org/) — guía práctica de minado centrada en la privacidad (en casa, alojado, en alquiler y en pools sin cuenta)
