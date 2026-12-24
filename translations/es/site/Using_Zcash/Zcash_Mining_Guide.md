<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Guía de minado: cómo unirse a un pool de minado con hardware propio

Conecta tu Equihash ASIC (o GPU de uso recreativo) a un pool, comparte el trabajo con otros mineros y recibe ZEC pagos regulares en lugar de esperar años para encontrar un bloque en solitario.

> **Lecturas adicionales**  
> Para consultar una guía de campo complementaria centrada en la privacidad y dedicada al minado en casa (incluidos el suministro eléctrico de 240 V y la reutilización del calor), los pools sin cuenta ni KYC, los pagos blindados, el minado alojado y el alquiler de hashrate, visita [minezec.org](https://minezec.org/). Es un recurso comunitario independiente.

## En resumen

* Zcash usa [Equihash](/zcash-tech/equihash) prueba de trabajo. Los ASIC dominan la red, así que las GPU se usan principalmente para probar y por afición.
* Con equipos pequeños, el minado en solitario rara vez encuentra un bloque. Un pool combina la potencia de minado y te paga una parte de cada bloque que encuentra.
* Necesitas tres cosas: una dirección de Zcash billetera para recibir pagos, hardware de minado y software de minado (o el panel integrado del ASIC).
* Si el pool lo admite, prefiere las direcciones unificadas (`u1…`) para recibir pagos blindados. Protege cuanto antes los pagos transparentes.
* Los pools varían según la comisión (normalmente del 0 al 3 %), el método de pago (PPLNS, PPS+, TIDES, etc.), el pago mínimo, la compatibilidad con pagos blindados y la ubicación del servidor.
* Comprueba primero la rentabilidad: el precio de la electricidad, el coste del hardware y el precio de ZEC determinan si el minado resulta rentable.
* Opción avanzada: ejecuta tu propio Zebra o nodo [Zakura](/zcash-tech/zakura-node) y mina usando su RPC `getblocktemplate`.

## Explicación básica

El minado permite crear nuevos bloques de Zcash. Los mineros compiten por resolver un acertijo de Equihash; la primera solución válida añade el siguiente bloque y obtiene la recompensa del bloque. Cuanto más hashrate aportes, más a menudo ganarás, pero con la red actual, un equipo doméstico casi nunca ganaría por sí solo.

Un pool de minado resuelve ese problema. El pool asigna a cada minero tareas más pequeñas llamadas shares. Cada share aceptada demuestra que aportaste hashrate. Cuando alguien del pool encuentra un bloque, la recompensa se reparte según las shares y recibes el pago automáticamente cuando tu saldo supera el mínimo del pool.

La configuración tiene cinco partes, que se explican paso a paso a continuación:

1. Una dirección de billetera para recibir pagos.
2. Hardware: principalmente un ASIC Equihash (las GPU solo para probar o por afición).
3. Un pool (hay opciones con cuenta y sin cuenta).
4. Software de minado conectado al servidor stratum del pool, con `YOUR_ADDRESS.WORKER_NAME` como nombre de usuario.
5. Supervisión: shares aceptadas, hashrate, temperatura y saldo pendiente de pago.

## Introducción

Zcash (ZEC) es una criptomoneda centrada en la privacidad que utiliza el algoritmo de prueba de trabajo Equihash para el minado. El minado de Zcash consiste en usar potencia de cálculo para resolver problemas matemáticos complejos, validar transacciones y proteger la red a cambio de recompensas de ZEC. Debido a la alta dificultad de la red, no se recomienda el minado en solitario a la mayoría de los usuarios. Unirse a un pool de minado es la mejor forma de obtener recompensas regulares al combinar tu potencia de minado con la de otras personas.

Esta guía se centra en minar Zcash con hardware propio. Los ASIC son mucho más eficientes que las GPU. Comprueba la rentabilidad con una herramienta como [WhatToMine](https://whattomine.com/) o con la [calculadora de minezec.org](https://minezec.org/calculator/), ya que los costes de electricidad, los precios del hardware y el precio de ZEC afectan al resultado. Puede que el minado no sea rentable para todo el mundo; infórmate sobre la normativa local y las tarifas de energía.

### Tiempo de bloque y recompensas

NU7 activó ZIP 218, que reduce el tiempo objetivo por bloque de 75 a 25 segundos (3.456 bloques al día) y fija el subsidio por bloque en 0,52083333 ZEC. De cada subsidio, el 80 % va al minero (~0,4167 ZEC), el 12 % a un fondo controlado por los titulares de monedas y el 8 % a Zcash Community Grants. La emisión diaria se mantiene aproximadamente igual que antes de NU7, porque los bloques se producen tres veces más rápido. El intervalo entre halvings es de 5.040.000 bloques. Consulta [Zcash Política monetaria](/start-here/zcash-monetary-policy) para ver el calendario completo.

Para un minero, esto significa que los bloques y las shares del pool llegan con más frecuencia, pero cada uno tiene una recompensa menor. La proporción esperada de la recompensa diaria sigue dependiendo de tu hashrate en comparación con el de toda la red.

## Requisitos

### Hardware

**Minado con ASIC (recomendado):**

- ASIC compatibles con Equihash, como el Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) o unidades anteriores de la serie Z15.
- Los ASIC Equihash actuales de tamaño completo suelen necesitar un circuito dedicado de 200–240 V (similar a una toma para secadora). Planifica la carga continua y una instalación eléctrica adecuada.
- Estas máquinas son ruidosas (~75 dB) y generan mucho calor. Son adecuadas para espacios dedicados, como un garaje, un taller o exteriores. En los meses más fríos, el calor puede reutilizarse para calefacción.
- Compra a proveedores de confianza. Hay unidades domésticas más pequeñas y de menor consumo en desarrollo; verifica las especificaciones antes de comprar.

**Minado con GPU (solo por afición o para pruebas):**

- GPU NVIDIA o AMD con al menos 4 GB de VRAM (por ejemplo, RTX 3060 o similar).
- Son mucho menos eficientes que los ASIC. Los equipos con varias GPU pueden lograr hashrates modestos, pero no son competitivos en rentabilidad.
- Se necesita una placa base adecuada, una fuente de alimentación suficiente y buena refrigeración.

**General:** Conexión estable a Internet y un ordenador para la configuración y supervisión. Los ASIC dominan la red.

### Software

- **Sistema operativo:** Windows 10/11 o Linux (se recomienda Ubuntu por su estabilidad).
- **Software de minado:**
  - Para ASIC: usa el firmware o panel integrado del fabricante (por ejemplo, la interfaz web de Bitmain).
  - Para GPU: lolMiner (compatible con AMD/NVIDIA), GMiner o miniZ (centrado en NVIDIA). Descárgalos de los repositorios oficiales de GitHub (por ejemplo, github.com/Lolliedieb/lolMiner-releases).
- **Billetera:** Una billetera de Zcash para recibir pagos. Recomendadas:
  - Blindada / unificada: ZODL Wallet, Zingo (móvil/escritorio), Zkool (móvil/escritorio).
  - Si el pool lo admite, prefiere una dirección unificada (`u1…`) para recibir pagos blindados.
  - Las direcciones transparentes (`t1…`) son más sencillas, pero ofrecen menos privacidad: protege los fondos cuanto antes.
  - Descarga billeteras desde [wallets](/using-zcash/wallets). Guarda tu frase semilla en un lugar seguro.

### Otros

- **Electricidad:** Calcula los costes con cuidado. Un Z15 Pro consume ~2,8 kW de forma continua.
- **Antivirus:** Desactívalo durante la configuración, ya que podría identificar los programas de minado como amenazas.
- **Notas sobre privacidad:** Las monedas recién minadas no tienen historial de compra on-chain. Aun así, pueden existir rastros fuera de la red, como los registros de compra del hardware, las facturas de electricidad y la dirección IP que se comunica con el pool. Siempre que sea viable, prefiere pools sin cuenta y pagos blindados.

## Guía paso a paso para unirse a un pool de minado

### Paso 1: Configura tu billetera de Zcash

1. Descarga e instala una billetera desde el sitio web oficial de Zcash: [wallets](/using-zcash/wallets).
2. Crea una billetera nueva y guarda tu frase semilla en un lugar seguro.
3. Genera una dirección para recibir fondos. Si el pool lo admite, prefiere una dirección unificada (`u1…`) para recibir pagos blindados. Anótala.
4. Si usas una dirección transparente (`t1…`), úsala solo para el minado y protege los fondos cuanto antes.

### Paso 2: Prepara el hardware

**Para ASIC:**

1. Conecta el ASIC a un circuito adecuado de 200–240 V y a Ethernet.
2. Busca su dirección IP con un escáner de red o la herramienta del fabricante.
3. Accede al panel web (las credenciales predeterminadas suelen ser root/root; cámbialas).

**Para GPU (solo por afición):**

1. Instala las GPU en tu PC y actualiza los controladores (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Si tienes experiencia, haz overclock (usa MSI Afterburner para mantener la estabilidad; prueba con +100-200 en la frecuencia del núcleo y -500 en la memoria para mejorar la eficiencia).

> **Advertencia:** Asegúrate de que haya ventilación adecuada. El minado genera mucho calor. Empieza con poco para probar.

### Paso 3: Elige un pool de minado y únete

Los pools de minado distribuyen el trabajo y reparten las recompensas según el hashrate que aportes. Elige según las comisiones (normalmente del 0 al 3 %), el método de pago, el pago mínimo, la compatibilidad con pagos blindados o unificados, la ubicación del servidor (baja latencia), la fiabilidad y si exige una cuenta o KYC.

**Pools que usa la comunidad.** Las comisiones, los pagos mínimos y las reglas cambian: confírmalos en el sitio de cada pool.

- **2Miners** (zec.2miners.com): ~1 % de comisión, PPLNS (hay opción de minado en solitario), no requiere registro.
- **F2Pool** (zec.f2pool.com): modalidad PPS+ y compatibilidad con varias monedas.
- **ViaBTC** (zec.viabtc.com): opciones PPS+/PPLNS y servidores en todo el mundo.
- **AntPool** (zec.antpool.com): asociado a Bitmain y compatible con ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool profesional de minado de Zcash a cargo de Foundry Digital. Usa pagos PPLNS, ofrece seguimiento transparente de recompensas y asistencia de nivel empresarial. Es más adecuado para instituciones y mineros con ASIC a gran escala; requiere verificar la cuenta.
- **Luxor**: pool consolidado con opciones de FPPS.
- **Sovright** (mining.sovright.com): pool de Zcash basado en Stratum V2, operado como testnet pública. Todavía no hay pagos reales de ZEC, así que úsalo para probar tu configuración, no como fuente de ingresos. Consulta la sección dedicada más abajo para obtener más información.
- Otros: Kryptex Pool, Sluicey y pools más pequeños que no requieren cuenta.

Para consultar un directorio centrado en la privacidad que prioriza los pools sin cuenta ni KYC (incluidas opciones con coinbase blindada o pagos `u1`), visita [minezec.org/pools](https://minezec.org/pools/). Siempre que sea viable, prefiere los pools más pequeños para apoyar la descentralización. Comprueba siempre los endpoints stratum, las comisiones y las reglas de pago vigentes en el sitio del propio pool.

1. Visita el sitio web del pool (o anota la dirección stratum si no requiere cuenta).
2. Crea una cuenta si es necesario o usa directamente la dirección de tu billetera.
3. Añade la dirección de tu billetera de Zcash para recibir pagos.
4. Anota el servidor stratum y el puerto del pool correspondientes a tu región.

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

Sustituye `YOUR_WALLET_ADDRESS` por tu dirección de ZEC y define un nombre para el worker. Cuando sea posible, usa servidores regionales (por ejemplo, `eu.zec.2miners.com:1010`).

**Para otro software (por ejemplo, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Prueba:** Déjalo funcionando durante 10–15 minutos y comprueba en la consola que se acepten shares y se registre el hashrate.

### Paso 5: Empieza a minar y supervisa el equipo

1. Inicia el programa de minado: se conectará al pool y empezará a enviar shares.
2. Supervisa el equipo mediante:
   - El panel del pool (busca por dirección de billetera en los pools sin cuenta): hashrate, saldo pendiente de pago y estadísticas.
   - La consola del software o el panel del ASIC: errores y temperatura (mantenla dentro de los límites del fabricante).
   - Herramientas: usa HiveOS o el sistema operativo SimpleMining para administrar equipos de minado de forma remota.
3. Pagos: la mayoría de los pools pagan automáticamente cuando alcanzas el mínimo (por ejemplo, 0,05 ZEC). Consulta las reglas del pool.

### Supervisión del pool Foundry Zcash

Para quienes usan Foundry Zcash Pool:

- Supervisa el rendimiento de los mineros desde el panel del pool Foundry.
- Comprueba:
  - Workers activos
  - Hashrate notificado
  - Shares aceptadas
  - Recompensas estimadas
  - Estado de los pagos

Como Foundry usa un modelo de recompensas PPLNS, las recompensas del minado dependen de las shares aportadas durante el periodo de recompensas del pool, no solo del hashrate instantáneo.

Prácticas de supervisión recomendadas:

- Compara el hashrate del panel del ASIC con el hashrate notificado por Foundry.
- Investiga si hay shares rechazadas o obsoletas, o problemas de conexión.
- Mantén una conexión de red estable, ya que el tiempo de inactividad reduce las shares enviadas y las posibles recompensas.

## Otras formas de obtener hashrate

- **Minado alojado:** Eres dueño de la máquina y una instalación se encarga de la electricidad, la refrigeración y, a menudo, las reparaciones. Tú eliges el pool y la dirección de pago. Consulta [el minado alojado en minezec.org](https://minezec.org/hosting/).
- **Alquiler de hashrate:** Alquila hashrate de Equihash en un marketplace y conéctalo a un pool. No necesitas alojar el hardware, pero los costes pueden superar los ingresos y los precios varían. Consulta [el alquiler de hashrate en minezec.org](https://minezec.org/rental/).

## Sovright: Pool de testnet y red de retransmisión

Sovright (sovright.com) opera un pool de minado Stratum V2 y una red de retransmisión de bloques independiente. Cumplen funciones distintas, por lo que se describen por separado a continuación.

### Pool de minado (mining.sovright.com)

El pool de Sovright funciona en una testnet pública de Zcash (NU6, Stratum V2), no en la red principal. La testnet no paga ZEC reales. Úsala para probar la configuración del minero, no para ganar dinero.

- No hace falta una cuenta para empezar. Conecta un minero de CPU o ASIC Equihash al pool y tus shares aparecerán en un panel en vivo.
- Sovright también publica un proxy Stratum V2 de código abierto para quienes quieran elegir sus propias plantillas de bloques en lugar de limitarse a usar el trabajo asignado por el pool:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Conecta el minero al proxy en lugar de conectarlo directamente al pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  y usa un nombre de worker como `yourname.rig1`.

- La página de transparencia de Sovright declara una política de «incluir todo» para las transacciones blindadas, a diferencia de algunos pools que las filtran. Cada bloque recibe una atestación firmada para que la política pueda verificarse de forma independiente.
- Crea una cuenta en mining.sovright.com (Google o inicia sesión con correo electrónico) para hacer seguimiento de tus propios workers en lugar de los datos de ejemplo del panel.

### Red de retransmisión (relay.sovright.com)

Sovright también opera una red pública de retransmisión de bloques en la red principal de Zcash. Cuando un pool encuentra un bloque, la rapidez con que llega al resto de la red determina la frecuencia con que queda huérfano; es decir, pierde la carrera de propagación y se pierde su recompensa. La red de retransmisión reenvía bloques entre cuatro regiones mediante la retransmisión compacta de bloques con corrección de errores hacia delante.

El panel público muestra el efecto en vivo: en las regiones conectadas a la red de retransmisión, los bloques nuevos llegan en mucho menos de la mitad del tiempo que tarda la difusión normal entre pares, y el panel sigue la tasa de bloques huérfanos de la red en tiempo real.

Esta infraestructura es para operadores de pools, no para mineros individuales. El repositorio de infraestructura de minado de código abierto de Sovright documenta una pasarela de retransmisión submitblock para distribuir los bloques encontrados a través de la red más rápido que con P2P nativo. Para conectarte, contacta directamente con Sovright (support@sovright.com) para obtener las direcciones de los pares de retransmisión y una clave de autenticación.

## Minar contra tu propio nodo Zebra

Todo lo anterior dirige tu minero al pool de otra persona. La otra opción es ejecutar tu propio nodo y hacer que tu software de minado le solicite trabajo. Como zcashd se detuvo el 18 de julio de 2026, eso significa [Zebra](/zcash-tech/zebra-full-node), el nodo que cubre esta sección.

La función de Zebra es pequeña y específica: crea plantillas de bloques y acepta bloques resueltos mediante su interfaz RPC. El software de minado realiza el hashing, y el software del pool se encarga de repartir las recompensas entre varios mineros. Que minar en solitario llegue a encontrar un bloque depende de tu proporción de la tasa de hash de la red; esta sección no intenta estimarla. Por eso, la introducción de esta página no recomienda minar en solitario a la mayoría de los usuarios.

Los pasos siguen dos páginas del Book de Zebra: [Minado Zcash con Zebra](https://zebra.zfnd.org/user/mining.html) y [Minado con Zebra en Docker](https://zebra.zfnd.org/user/mining-docker.html), tal como estaban el 8 de octubre de 2026. Los nombres de las claves y sus valores predeterminados cambian entre versiones, así que consulta el Book antes de confiar en ellos.

### Configura la dirección que recibe la recompensa

Crea un archivo de configuración con los ajustes predeterminados y luego edítalo:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Se requiere una dirección de minero ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra acepta una dirección transparente P2PKH o P2SH, una dirección Sapling o una Unified Address. Para una Unified Address con más de un receptor, el Book indica que Zebra paga a un solo receptor, «con preferencia por Orchard, luego Sapling y después el transparente».

Dos claves opcionales van en la misma sección `[mining]`:

| Clave | Función | Límite |
|---|---|---|
| `extra_coinbase_data` | Añade una etiqueta pública, como el nombre de un pool, a la entrada coinbase de cada bloque que minas, después del marcador propio de Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Si se supera ese límite, «Zebra se niega a iniciar» |
| `miner_memo` | Adjunta un memo blindado a la salida de la recompensa. A diferencia de `extra_coinbase_data`, no es público: solo alguien con una clave de visualización de la dirección receptora puede leerlo ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Solo funciona si la recompensa se envía a un receptor blindado. Con una dirección transparente, «no tiene ningún efecto y no lo indica» |

### Abre el puerto RPC

El software de minado se comunica con Zebra mediante JSON-RPC. Este permanece desactivado hasta que le indiques una dirección de escucha ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

El puerto RPC estándar en Mainnet es el 8232. `127.0.0.1` mantiene el puerto accesible únicamente desde la misma máquina.

Desde Zebra 2.0.0, una cookie protege el puerto RPC, mediante un método similar al que usaba zcashd. Zebra escribe la cookie cuando se inicia el endpoint RPC y la elimina al apagarse. De forma predeterminada, el archivo se guarda en el directorio de caché de Zebra; por ejemplo, `/home/user/.cache/zebra/.cookie` en Linux. Contiene una línea:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` mueve el archivo. `rpc.enable_cookie_auth = false` desactiva la comprobación y, con ella, la única autenticación del puerto RPC: cualquier dispositivo que pueda acceder al puerto podrá hacer llamadas.

### Inicia Zebra y deja que se sincronice

```bash
zebrad
```

Zebra lee la configuración desde la ubicación predeterminada. Pasa `-c /path/to/zebrad.toml` para usar otro archivo. Espera a que termine la sincronización. Cuando lo haya hecho, el registro mostrará `sync_percent=100.000%` ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) explica los requisitos de hardware y espacio en disco.

### Comprueba la configuración con getblocktemplate

`getblocktemplate` es la llamada que hace el software de minado para obtener trabajo, así que también es la prueba más rápida ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Sustituye `__cookie__:PASSWORD` por el contenido de tu archivo de cookie:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Si la configuración funciona, devuelve un objeto `result` con los campos que necesita un minero, entre ellos `previousblockhash`, `coinbasetxn`, `target` y `height`. Si configuraste `extra_coinbase_data`, el Book explica cómo encontrar tu etiqueta en `coinbasetxn.data`.

### Configura el software de minado para que se conecte

Indícale a tu software de minado o de pool el endpoint RPC, `127.0.0.1:8232`, y el nombre de usuario y la contraseña de la cookie. Según el Book, Zebra «admite los métodos RPC necesarios para ejecutar la mayoría del software de pools de minado» ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Antes de elegir software, ten en cuenta estas dos observaciones del Book:

- **s-nomp es solo para pruebas.** El Book califica su configuración de s-nomp como «experimental» e indica que s-nomp «no es compatible con NU5, por lo que algunas funciones de minado están desactivadas». Su [guía de Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) añade que s-nomp «no se ha actualizado oficialmente para NU5 ni para actualizaciones de red posteriores» y recomienda a los mineros de producción usar software de pools compatible con las actualizaciones actuales.
- **Zebra incluye una pila lista para usar.** El repositorio de Zebra contiene una configuración de Compose Docker en [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) que inicia Zebra junto con un pool de minado y, si lo solicitas, un minero de CPU. El pool incluido es s-nomp y, de forma predeterminada, se inicia en Testnet. Tómalo como una forma de aprender cómo encajan las distintas piezas.

### La opción con Docker

El camino más corto del Book usa la imagen `zfnd/zebra` Docker, a la que se pasan la dirección y el puerto RPC mediante variables de entorno ([Book: Mining with Zebra en Docker](https://zebra.zfnd.org/user/mining-docker.html)). El comando siguiente es el del Book con un cambio: publica el puerto RPC solo en la dirección loopback del host, para que otros equipos no puedan acceder a él.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Esto inicia un nodo de Mainnet, publica el puerto P2P (8233) en el host Docker y permite acceder al puerto RPC (8232) únicamente desde el propio host. Muestra la cookie con:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Mantén `0.0.0.0` en `ZEBRA_RPC__LISTEN_ADDR`.** Esa es la dirección en la que Zebra escucha dentro del contenedor. Docker redirige un puerto publicado a la interfaz de red del propio contenedor. Por eso, si un Zebra escucha en `127.0.0.1` dentro del contenedor, no recibirá la conexión, ni siquiera desde el host. El `127.0.0.1:` delante de `-p` es lo que mantiene el puerto fuera de la red.
- **El comando del Book** publica el puerto RPC con `-p 8232:8232`, lo que lo abre en todas las interfaces de red del host.
- **Para practicar en Testnet**, añade `-e ZEBRA_NETWORK__NETWORK="Testnet"`, configura `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publica `-p 18233:18233` y `-p 127.0.0.1:18232:18232`, y proporciona una dirección de Testnet. Una dirección de Mainnet impide que Zebra se inicie en Testnet, y viceversa.

El pago a los mineros y la gestión de la billetera quedan fuera de esta sección. Para la parte de la billetera, consulta [Zallet](/zcash-tech/zallet).

## Consejos y mejores prácticas

- **Rentabilidad:** Usa calculadoras (WhatToMine, [calculadora de minezec.org](https://minezec.org/calculator/)). Las cifras cambian según el precio de ZEC, la tasa de hash de la red y las tarifas eléctricas. Un Z15 Pro es el equipo de referencia actual para las estimaciones.
- **Privacidad:** Prefiere direcciones unificadas (`u1…`) y pools que no requieran cuenta. Protege cuanto antes las recompensas transparentes. Evita reutilizar direcciones.
- **Seguridad:** Usa contraseñas seguras y activa la autenticación de dos factores (2FA) en los pools y las billeteras. Nunca compartas tus claves privadas. Cambia las credenciales predeterminadas del ASIC.
- **Solución de problemas:** Si no recibes shares, revisa el firewall, el antivirus y la configuración. Participa en foros como [forum.zcashcommunity.com](https://forum.zcashcommunity.com) o Reddit r/zec.
- **Supervisión:** Compara la tasa de hash del panel del ASIC con la que informa el pool. Investiga las shares rechazadas o caducadas. Mantén una conexión estable.
- **Medioambiente:** El minado consume energía; si es posible, utiliza fuentes renovables. En climas fríos, reutilizar el calor puede compensar parte del costo.
- **Actualizaciones:** Zcash sigue evolucionando. Consulta las fuentes oficiales para conocer los cambios en la red.

## Páginas relacionadas

- [Zcash Pools de minado](/using-zcash/zcash-mining-pools) — listas y comparaciones de pools
- [Zcash Política monetaria](/start-here/zcash-monetary-policy) — recompensas de bloque y emisión
- [Billeteras](/using-zcash/wallets) — elige una billetera para recibir pagos
- [Zebra Nodo completo](/zcash-tech/zebra-full-node) — ejecuta tu propio nodo
- [minezec.org](https://minezec.org/) — guía de campo para el minado centrada en la privacidad (en casa, hospedado, por alquiler y en pools sin cuenta)
