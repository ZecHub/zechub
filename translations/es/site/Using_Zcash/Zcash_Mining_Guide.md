<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Guía de minado: cómo unirse a un pool de minado con hardware propio

Conecta tu Equihash ASIC (o GPU para aficionados) a un pool, comparte el trabajo con otros mineros y recibe ZEC pagos regulares en vez de esperar años a encontrar un bloque en solitario.

> **Lecturas adicionales**  
> Para consultar una guía de campo complementaria centrada en la privacidad y dedicada al minado doméstico (incluidos el suministro eléctrico de 240 V y la reutilización del calor), los pools sin cuenta ni KYC, los pagos blindados, el minado alojado y el alquiler de hashrate, visita [minezec.org](https://minezec.org/). Es un recurso comunitario independiente.

## En resumen

* Zcash utiliza [Equihash](/zcash-tech/equihash) prueba de trabajo. Los ASIC dominan la red, por lo que las GPU se destinan principalmente a aficionados y pruebas.
* El minado en solitario rara vez encuentra un bloque con equipos pequeños. Un pool combina el hashrate y te paga una parte de cada bloque que encuentra.
* Necesitas tres cosas: una dirección de billetera Zcash para recibir pagos, hardware de minado y software de minado (o el panel integrado del ASIC).
* Si el pool lo permite, prefiere las direcciones unificadas (`u1…`) para recibir pagos blindados. Protege cuanto antes los pagos transparentes.
* Los pools varían en comisiones (normalmente del 0 al 3 %), método de pago (PPLNS, PPS+, TIDES, etc.), pago mínimo, compatibilidad con pagos blindados y ubicación del servidor.
* Comprueba primero la rentabilidad: el precio de la electricidad, el costo del hardware y el precio de ZEC determinan si el minado resulta rentable.
* Opción avanzada: ejecuta tu propio nodo Zebra y mina usando su RPC de `getblocktemplate`.

## Explicación básica

El minado es el proceso mediante el que se crean nuevos bloques de Zcash. Los mineros compiten por resolver un problema de Equihash; la primera solución válida añade el siguiente bloque y obtiene la recompensa del bloque. Cuanto más hashrate aportes, más a menudo ganarás, pero con la red actual, un solo equipo doméstico casi nunca encontraría un bloque por su cuenta.

Un pool de minado resuelve ese problema. El pool asigna a cada minero tareas más pequeñas llamadas shares. Cada share aceptada demuestra que aportaste hashrate. Cuando alguien del pool encuentra un bloque, la recompensa se reparte según las shares y recibes el pago automáticamente cuando tu saldo supera el mínimo del pool.

La configuración consta de cinco partes, que se explican paso a paso a continuación:

1. Una dirección de billetera para recibir pagos.
2. Hardware: principalmente un ASIC Equihash (GPU solo para aficionados o pruebas).
3. Un pool (hay opciones con cuenta y sin cuenta).
4. Software de minado conectado al servidor Stratum del pool, con `YOUR_ADDRESS.WORKER_NAME` como nombre de usuario.
5. Supervisión: shares aceptadas, hashrate, temperatura y saldo pendiente.

## Introducción

Zcash (ZEC) es una criptomoneda centrada en la privacidad que utiliza el algoritmo de prueba de trabajo Equihash para el minado. El minado de Zcash consiste en usar potencia de cálculo para resolver problemas matemáticos complejos, validar transacciones y proteger la red a cambio de recompensas ZEC. Debido a la alta dificultad de la red, el minado en solitario no es recomendable para la mayoría de los usuarios. Unirse a un pool es la mejor manera de obtener recompensas regulares al combinar tu potencia de hash con la de otras personas.

Esta guía se centra en minar Zcash con hardware propio. Los ASIC son mucho más eficientes que las GPU. Comprueba la rentabilidad con una herramienta como [WhatToMine](https://whattomine.com/) o con la calculadora de [minezec.org](https://minezec.org/calculator/), ya que los costos de electricidad, los precios del hardware y el precio de ZEC influyen en el resultado. El minado puede no ser rentable para todo el mundo; infórmate sobre la normativa local y las tarifas de energía.

### Tiempo de bloque y recompensas

NU7 activó ZIP 218, que reduce el tiempo objetivo de bloque de 75 a 25 segundos (3.456 bloques al día) y fija el subsidio por bloque en 0,52083333 ZEC. De cada subsidio, el 80 % va al minero (~0,4167 ZEC), el 12 % a un fondo controlado por los titulares de monedas y el 8 % a Zcash Community Grants. La emisión diaria se mantiene aproximadamente igual que antes de NU7, porque los bloques llegan tres veces más a menudo. El intervalo del halving es de 5.040.000 bloques. Consulta [Zcash Política monetaria](/zcash-tech/zcash-monetary-policy) para ver el calendario completo.

Para un minero, esto significa que los bloques y las shares del pool llegan más a menudo, pero cada uno ofrece una recompensa menor. La parte que esperas recibir de la recompensa diaria sigue dependiendo de tu hashrate en comparación con el de toda la red.

## Requisitos

### Hardware

**Minado con ASIC (recomendado):**

- ASIC compatibles con Equihash, como el Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) o unidades anteriores de la serie Z15.
- Los ASIC Equihash de tamaño completo actuales suelen necesitar un circuito dedicado de 200–240 V (similar a una toma para secadora). Prevé una carga continua y una instalación eléctrica adecuada.
- Estas máquinas son ruidosas (~75 dB) y generan mucho calor. Son adecuadas para espacios dedicados, como un garaje, un taller o exteriores. En los meses más fríos, puedes reutilizar el calor para calefaccionar el espacio.
- Compra en tiendas de confianza. Se están desarrollando equipos domésticos más pequeños y de menor consumo; comprueba las especificaciones antes de comprar.

**Minado con GPU (solo para aficionados o pruebas):**

- GPU NVIDIA o AMD con al menos 4 GB de VRAM (por ejemplo, una RTX 3060 o similar).
- Son mucho menos eficientes que los ASIC. Los equipos con varias GPU pueden alcanzar hashrates moderados, pero no son competitivos en términos de rentabilidad.
- Necesitas una placa base adecuada, una fuente de alimentación con suficiente capacidad y buena refrigeración.

**General:** Conexión a Internet estable y un ordenador para la configuración y supervisión. Los ASIC dominan la red.

### Software

- **Sistema operativo:** Windows 10/11 o Linux (se recomienda Ubuntu por su estabilidad).
- **Software de minado:**
  - Para ASIC: usa el firmware o panel integrado del fabricante (por ejemplo, la interfaz web de Bitmain).
  - Para GPU: lolMiner (compatible con AMD/NVIDIA), GMiner o miniZ (especializado en NVIDIA). Descárgalos de repositorios oficiales de GitHub (por ejemplo, github.com/Lolliedieb/lolMiner-releases).
- **Billetera:** Una billetera de Zcash para recibir pagos. Opciones recomendadas:
  - Blindada o unificada: ZODL Wallet, Zingo (móvil/escritorio), Zkool (móvil/escritorio).
  - Si el pool lo permite, prefiere una dirección unificada (`u1…`) para recibir pagos blindados.
  - Las direcciones transparentes (`t1…`) son más sencillas, pero ofrecen menos privacidad: protege los fondos cuanto antes.
  - Descarga desde [wallets](/using-zcash/wallets). Guarda una copia de seguridad de tu frase semilla en un lugar seguro.

### Otros

- **Electricidad:** Calcula cuidadosamente los costos. Un Z15 Pro consume ~2,8 kW de forma continua.
- **Antivirus:** Desactívalo durante la configuración, ya que podría detectar los programas de minado como amenazas.
- **Notas sobre privacidad:** Las monedas recién minadas no tienen historial de compra on-chain. Aun así, pueden existir señales off-chain, como los registros de compra del hardware, las facturas de electricidad y la dirección IP que se conecta al pool. Cuando sea práctico, prefiere pools sin cuenta y pagos blindados.

## Guía paso a paso para unirse a un pool de minado

### Paso 1: Configura tu billetera Zcash

1. Descarga e instala una billetera desde el sitio web oficial de Zcash [wallets](/using-zcash/wallets).
2. Crea una billetera nueva y guarda una copia de seguridad de tu frase semilla en un lugar seguro.
3. Genera una dirección para recibir fondos. Si el pool lo permite, prefiere una dirección unificada (`u1…`) para recibir pagos blindados. Anótala.
4. Si usas una dirección transparente (`t1…`), destínala solamente al minado y protege los fondos cuanto antes.

### Paso 2: Prepara el hardware

**Para ASIC:**

1. Conecta el ASIC a un circuito eléctrico adecuado de 200–240 V y a Ethernet.
2. Averigua su dirección IP con un escáner de red o con la herramienta del fabricante.
3. Accede al panel web (las credenciales predeterminadas suelen ser root/root; cámbialas).

**Para GPU (solo para aficionados):**

1. Instala las GPU en tu PC y actualiza los controladores (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Si tienes experiencia, haz overclocking (usa MSI Afterburner para mantener la estabilidad; apunta a +100-200 de frecuencia de núcleo y -500 de memoria para mejorar la eficiencia).

> **Advertencia:** Asegúrate de que haya una ventilación adecuada. El minado genera mucho calor. Empieza con poco para probar.

### Paso 3: Elige un pool de minado y únete

Los pools distribuyen el trabajo y reparten las recompensas según el hashrate que aportas. Elige uno teniendo en cuenta las comisiones (normalmente del 0 al 3 %), el método de pago, el pago mínimo, la compatibilidad con direcciones blindadas o unificadas, la ubicación del servidor (para reducir la latencia), la confiabilidad y si exige una cuenta o KYC.

**Pools que usa la comunidad.** Las comisiones, los pagos mínimos y las reglas pueden cambiar: confírmalos en el sitio de cada pool.

- **2Miners** (zec.2miners.com): comisión ~1 %, PPLNS (con opción de minado en solitario), no requiere registro.
- **F2Pool** (zec.f2pool.com): modalidad PPS+ y compatibilidad con varias monedas.
- **ViaBTC** (zec.viabtc.com): opciones PPS+/PPLNS y servidores en todo el mundo.
- **AntPool** (zec.antpool.com): asociado con Bitmain y adecuado para ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool profesional de minado de Zcash de Foundry Digital. Usa pagos PPLNS y ofrece seguimiento transparente de las recompensas y soporte de nivel empresarial. Es más adecuado para mineros institucionales y operaciones de minado con ASIC a gran escala; requiere verificar la cuenta.
- **Luxor**: pool consolidado con opciones FPPS.
- **Sovright** (mining.sovright.com): pool de Zcash basado en Stratum V2, actualmente en una testnet pública. Todavía no realiza pagos ZEC reales, así que úsalo para probar tu configuración, no como fuente de ingresos. Consulta la sección dedicada más abajo para obtener más detalles.
- Otros: Kryptex Pool, Sluicey y pools más pequeños que no requieren cuenta.

Para consultar un directorio centrado en la privacidad que muestra primero los pools sin cuenta ni KYC (incluidas opciones con coinbase blindada o pagos `u1`), visita [minezec.org/pools](https://minezec.org/pools/). Cuando sea práctico, prefiere pools más pequeños para apoyar la descentralización. Comprueba siempre los endpoints de Stratum, las comisiones y las reglas de pago vigentes en el sitio del propio pool.

1. Visita el sitio web del pool (o anota la dirección de Stratum si no requiere cuenta).
2. Crea una cuenta si es necesario o usa directamente la dirección de tu billetera.
3. Añade la dirección de tu billetera Zcash para recibir los pagos.
4. Anota el servidor Stratum del pool y el puerto de tu región.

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

Sustituye `YOUR_WALLET_ADDRESS` por tu dirección ZEC y define un nombre para el worker. Si hay servidores regionales disponibles, úsalos (por ejemplo, `eu.zec.2miners.com:1010`).

**Para otro software (por ejemplo, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Prueba:** Ejecútalo durante 10–15 minutos y comprueba en la consola las shares aceptadas y el hashrate.

### Paso 5: Empieza a minar y supervisa

1. Inicia el programa de minado: se conectará al pool y empezará a enviar shares.
2. Supervisa lo siguiente:
   - Panel del pool (en los pools sin cuenta, búscalo por dirección de billetera): hashrate, saldo pendiente y estadísticas.
   - Consola del software o panel del ASIC: errores y temperatura (respeta los límites del fabricante).
   - Herramientas: usa HiveOS o SimpleMining OS para gestionar el equipo de forma remota.
3. Pagos: La mayoría de los pools pagan automáticamente cuando alcanzas el mínimo (por ejemplo, 0,05 ZEC). Consulta las reglas del pool.

### Supervisión del pool Foundry Zcash

Para los usuarios del pool Foundry Zcash:

- Supervisa el rendimiento del minero desde el panel del pool Foundry.
- Comprueba:
  - Workers activos
  - Hashrate informado
  - Shares aceptadas
  - Recompensas estimadas
  - Estado de los pagos

Como Foundry usa un modelo de recompensas PPLNS, las recompensas del minado dependen de las shares aportadas durante el periodo de cálculo de recompensas del pool, no solamente del hashrate instantáneo.

Prácticas recomendadas de supervisión:

- Compara el hashrate indicado en el panel del ASIC con el hashrate informado por Foundry.
- Investiga si hay shares rechazadas o caducadas, o problemas de conexión.
- Mantén una conexión de red estable, ya que las interrupciones reducen las shares enviadas y las posibles recompensas.

## Otras formas de obtener hashrate

- **Minado alojado:** La máquina es tuya; una instalación se encarga de la electricidad, la refrigeración y, a menudo, las reparaciones. Tú sigues eligiendo el pool y la dirección de pago. Consulta [minezec.org hosted mining](https://minezec.org/hosting/).
- **Alquiler de hashrate:** Alquila hashrate Equihash en un marketplace y conéctalo a un pool. No necesitas alojar hardware, pero los costos pueden superar las ganancias y los precios varían. Consulta [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Pool de testnet y red de retransmisión

Sovright (sovright.com) gestiona un pool de minado Stratum V2 y una red independiente de retransmisión de bloques. Cumplen funciones distintas, así que se describen por separado a continuación.

### Pool de minado (mining.sovright.com)

El pool de Sovright funciona en una testnet pública de Zcash (NU6, Stratum V2), no en la mainnet. La testnet no paga ZEC reales. Úsala para probar la configuración de tu minero, no para ganar dinero.

- No necesitas una cuenta para empezar. Conecta un minero de CPU o ASIC Equihash al pool y tus shares aparecerán en un panel en directo.
- Sovright también publica un proxy de Stratum V2 de código abierto para que los mineros puedan elegir sus propias plantillas de bloques, en vez de limitarse a aceptar las tareas del pool:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Conecta tu minero al proxy en vez de hacerlo directamente al pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  usando un nombre de worker como `yourname.rig1`.

- La página de transparencia de Sovright indica que aplica una política de «incluir todas» las transacciones blindadas, a diferencia de algunos pools que las filtran. Cada bloque lleva una declaración firmada para que la política pueda verificarse de forma independiente.
- Crea una cuenta en mining.sovright.com (inicia sesión con Google o correo electrónico) para seguir tus propios workers en vez de los datos de ejemplo del panel.

### Red de retransmisión (relay.sovright.com)

Sovright también gestiona una red pública de retransmisión de bloques en la mainnet de Zcash. Cuando un pool encuentra un bloque, la rapidez con la que este llega al resto de la red determina la frecuencia con que queda huérfano: pierde la carrera de propagación y, con ello, la recompensa. La red de retransmisión envía bloques entre cuatro regiones mediante retransmisión compacta de bloques con corrección de errores hacia delante.

El panel público muestra el efecto en directo: los bloques nuevos llegan a las regiones conectadas a la red de retransmisión en bastante menos de la mitad del tiempo que tarda la difusión entre pares habitual, y el panel sigue la tasa de bloques huérfanos de la red en tiempo real.

Esta infraestructura está dirigida a operadores de pools, no a mineros individuales. El repositorio de infraestructura de minado de código abierto de Sovright documenta una pasarela de retransmisión submitblock para enviar los bloques encontrados a la red en malla más rápido que con el protocolo P2P nativo. Para conectarte, contacta directamente con Sovright (support@sovright.com) y solicita las direcciones de los pares de retransmisión y una clave de autenticación.

## Minar con tu propio nodo Zebra

Todo lo anterior dirige tu minero al pool de otra persona. La otra opción es ejecutar tu propio nodo y hacer que tu software de minado le solicite trabajo. Como zcashd se detuvo el 18 de julio de 2026, esto significa usar [Zebra](/zcash-tech/zebra-full-node), el nodo que se explica en esta sección.

La función de Zebra es pequeña y específica: crea plantillas de bloques y acepta bloques resueltos a través de su interfaz RPC. El software de minado realiza el hashing, mientras que el software de pool se encarga de repartir las recompensas entre varios mineros. Que el minado en solitario llegue a encontrar un bloque depende de tu proporción del poder de hash de la red; esta sección no intenta calcularla. Por eso, la introducción de esta página no recomienda el minado en solitario a la mayoría de los usuarios.

Los pasos siguen dos páginas del Book de Zebra: [Minado Zcash con Zebra](https://zebra.zfnd.org/user/mining.html) y [Minado con Zebra en Docker](https://zebra.zfnd.org/user/mining-docker.html), tal como estaban el 8 de octubre de 2026. Los nombres de las claves y sus valores predeterminados cambian entre versiones, así que consulta el Book antes de confiar en ellos.

### Configura la dirección que recibe la recompensa

Crea un archivo de configuración con los ajustes predeterminados y luego edítalo:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Se requiere una dirección de minero ([Book: Dirección de minero](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra acepta una dirección transparente P2PKH o P2SH, una dirección Sapling o una dirección unificada. Para una dirección unificada con más de un receptor, el Book indica que Zebra paga a un solo receptor, «con preferencia por Orchard, luego Sapling y, por último, el transparente».

Hay dos claves opcionales que van en la misma sección `[mining]`:

| Clave | Función | Límite |
|---|---|---|
| `extra_coinbase_data` | Añade una etiqueta pública, como el nombre de un pool, a la entrada coinbase de cada bloque que minas, después del marcador propio de Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Si se supera el límite, «Zebra se niega a iniciar» |
| `miner_memo` | Adjunta un memo blindado a la salida de la recompensa. A diferencia de `extra_coinbase_data`, no es público: solo puede leerlo alguien que tenga una clave de visualización para la dirección receptora ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Solo funciona si la recompensa se envía a un receptor blindado. Con una dirección transparente, «no tiene ningún efecto y no lo indica» |

### Abre el puerto RPC

El software de minado se comunica con Zebra mediante JSON-RPC. El servicio permanece desactivado hasta que le indicas una dirección en la que escuchar ([Book: sección RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

El puerto RPC estándar en Mainnet es el 8232. `127.0.0.1` limita el acceso al puerto a la misma máquina.

Desde Zebra 2.0.0, una cookie protege el puerto RPC mediante un método similar al que usaba zcashd. Zebra escribe la cookie cuando se inicia el endpoint RPC y la elimina al apagarse. De forma predeterminada, el archivo se guarda en el directorio de caché de Zebra; por ejemplo, `/home/user/.cache/zebra/.cookie` en Linux. Contiene una línea:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` cambia la ubicación del archivo. `rpc.enable_cookie_auth = false` desactiva la comprobación y, con ella, el único mecanismo de autenticación del puerto RPC: cualquier dispositivo que pueda acceder al puerto podrá realizar llamadas.

### Inicia Zebra y espera a que se sincronice

```bash
zebrad
```

Zebra lee la configuración desde la ubicación predeterminada. Pasa `-c /path/to/zebrad.toml` para usar otro archivo. Espera a que termine la sincronización. El registro muestra `sync_percent=100.000%` cuando termina ([Book: Ejecutar zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). La sección [Zebra Nodo completo](/zcash-tech/zebra-full-node) explica los requisitos de hardware y espacio en disco.

### Comprueba la configuración con getblocktemplate

`getblocktemplate` es la llamada que hace el software de minado para obtener trabajo, así que también es la prueba más rápida ([Book: Probar la configuración](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Sustituye `__cookie__:PASSWORD` por el contenido de tu archivo de cookie:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Una configuración funcional devuelve un objeto `result` con los campos que necesita un minero, entre ellos `previousblockhash`, `coinbasetxn`, `target` y `height`. Si configuraste `extra_coinbase_data`, el Book explica cómo encontrar tu etiqueta en `coinbasetxn.data`.

### Conecta el software de minado

Indica a tu software de minado o de pool el endpoint RPC `127.0.0.1:8232` y el nombre de usuario y la contraseña de la cookie. El Book afirma que Zebra «admite los métodos RPC necesarios para ejecutar la mayoría del software de pool de minado» ([Book: Ejecutar un pool de minado](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Antes de elegir el software, ten en cuenta estas dos notas del Book:

- **s-nomp es solo para pruebas.** El Book califica su configuración de s-nomp como «experimental» e indica que s-nomp «no es compatible con NU5, por lo que algunas funciones de minado están desactivadas». Su [guía de Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) añade que s-nomp «no se ha actualizado oficialmente para NU5 ni para actualizaciones de red posteriores» y recomienda a los mineros que operan en producción usar software de pool compatible con las actualizaciones actuales.
- **Zebra incluye una pila lista para usar.** El repositorio de Zebra incluye una configuración Compose de Docker en [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) que inicia Zebra junto con un pool de minado y, si lo solicitas, un minero de CPU. El pool incluido es s-nomp y se inicia en Testnet, salvo que cambies esa configuración. Úsalo para aprender cómo se conectan los distintos componentes.

### La opción de Docker

La ruta más corta que ofrece el Book utiliza la imagen `zfnd/zebra` Docker y pasa la dirección y el puerto RPC como variables de entorno ([Book: Minar con Zebra en Docker](https://zebra.zfnd.org/user/mining-docker.html)). El comando siguiente es el del Book con un cambio: publica el puerto RPC únicamente en la dirección de loopback del host, de modo que otros equipos no puedan acceder a él.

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

- **Mantén `0.0.0.0` en `ZEBRA_RPC__LISTEN_ADDR`.** Esa es la dirección en la que Zebra escucha dentro del contenedor. Docker reenvía un puerto publicado a la propia interfaz de red del contenedor, por lo que una Zebra que escuche en `127.0.0.1` dentro del contenedor no recibirá la conexión, ni siquiera desde el host. El `127.0.0.1:` delante de `-p` es lo que mantiene el puerto fuera de la red.
- **El comando del Book** publica el puerto RPC con `-p 8232:8232`, lo que lo abre en todas las interfaces de red del host.
- **Para practicar en Testnet**, añade `-e ZEBRA_NETWORK__NETWORK="Testnet"`, configura `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publica `-p 18233:18233` y `-p 127.0.0.1:18232:18232`, y proporciona una dirección de Testnet. Una dirección de Mainnet impide que Zebra se inicie en Testnet, y ocurre lo mismo a la inversa.

El pago a los mineros y la gestión de la billetera quedan fuera del alcance de esta sección. Para la parte de la billetera, consulta [Zallet](/zcash-tech/zallet).

## Consejos y buenas prácticas

- **Rentabilidad:** Usa calculadoras (WhatToMine, [calculadora de minezec.org](https://minezec.org/calculator/)). Las cifras cambian según el precio de ZEC, el hashrate de la red y las tarifas eléctricas. Para las estimaciones actuales, se toma como referencia una máquina Z15 Pro.
- **Privacidad:** Prefiere las direcciones unificadas (`u1…`) y los pools que no requieren cuenta. Protege rápidamente los pagos transparentes. Evita reutilizar direcciones.
- **Seguridad:** Usa contraseñas seguras y activa la autenticación de dos factores en los pools y las billeteras. Nunca compartas claves privadas. Cambia las credenciales predeterminadas de los ASIC.
- **Solución de problemas:** Si no recibes participaciones, comprueba el firewall, el antivirus y la configuración. Participa en foros como [forum.zcashcommunity.com](https://forum.zcashcommunity.com) o Reddit r/zec.
- **Supervisión:** Compara el hashrate que muestra el panel del ASIC con el que informa el pool. Investiga las participaciones rechazadas o caducadas. Mantén una conexión estable.
- **Medioambiente:** El minado consume energía; si es posible, usa fuentes renovables. En climas fríos, reutilizar el calor puede compensar parte del costo.
- **Actualizaciones:** Zcash sigue evolucionando. Consulta las fuentes oficiales para informarte sobre cambios en la red.

## Páginas relacionadas

- [Zcash Pools de minado](/using-zcash/zcash-mining-pools) — listados y comparaciones de pools
- [Zcash Política monetaria](/zcash-tech/zcash-monetary-policy) — recompensas por bloque y emisión
- [Billeteras](/using-zcash/wallets) — elige una billetera para recibir pagos
- [Zebra Nodo completo](/zcash-tech/zebra-full-node) — ejecuta tu propio nodo
- [minezec.org](https://minezec.org/) — guía práctica de minado centrada en la privacidad (en casa, alojamiento, alquiler y pools sin cuenta)
