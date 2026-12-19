<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Guía de minería: cómo unirse a un pool de minería con hardware propio

Conecta tu Equihash ASIC (o GPU para aficionados) a un pool, comparte el trabajo con otros mineros y recibe ZEC pagos regulares en lugar de esperar años para encontrar un bloque en solitario.

> **Lecturas adicionales**  
> Para consultar una guía de campo complementaria centrada en la privacidad que abarca la minería en casa (incluidos el suministro eléctrico de 240 V y la reutilización del calor), pools sin cuenta ni KYC, pagos protegidos, minería alojada y alquiler de tasa de hash, consulta [minezec.org](https://minezec.org/). Es un recurso comunitario independiente.

## En resumen

* Zcash usa [Equihash](/zcash-tech/equihash) prueba de trabajo. Los ASIC dominan la red, por lo que las GPU son principalmente para aficionados y pruebas.
* La minería en solitario rara vez encuentra un bloque con equipos pequeños. Un pool combina la tasa de hash y te paga una parte de cada bloque que encuentra.
* Necesitas tres cosas: una dirección de cartera Zcash para recibir pagos, hardware de minería y software de minería (o el panel de control integrado del ASIC).
* Para los pagos protegidos, prefiere las direcciones unificadas (`u1…`) cuando el pool las admita. Protege rápidamente los pagos transparentes.
* Los pools varían en cuanto a comisión (normalmente del 0–3 %), método de pago (PPLNS, PPS+, TIDES, etc.), pago mínimo, compatibilidad con pagos protegidos y ubicación del servidor.
* Comprueba primero la rentabilidad: el precio de la electricidad, el costo del hardware y el precio de ZEC determinan si la minería resulta rentable.
* Opción avanzada: ejecuta tu propio nodo Zebra y mina mediante su RPC `getblocktemplate`.

## Explicación básica

La minería es el proceso mediante el cual se crean nuevos bloques de Zcash. Los mineros compiten por resolver un problema Equihash; la primera solución válida añade el siguiente bloque y obtiene la recompensa del bloque. Cuanta más tasa de hash aportes, más a menudo ganarás, pero con la red actual, un equipo doméstico por sí solo casi nunca ganaría.

Un pool de minería resuelve ese problema. El pool asigna a cada minero fragmentos de trabajo más pequeños, llamados participaciones. Cada participación aceptada demuestra que aportaste tasa de hash. Cuando alguien del pool encuentra un bloque, la recompensa se reparte según las participaciones y recibes el pago automáticamente cuando tu saldo supera el mínimo del pool.

La configuración consta de cinco partes, que se explican paso a paso a continuación:

1. Una dirección de cartera para recibir pagos.
2. Hardware: principalmente un ASIC Equihash (GPU solo para aficionados o pruebas).
3. Un pool (hay opciones con cuenta y sin cuenta).
4. Software de minería conectado al servidor stratum del pool, con `YOUR_ADDRESS.WORKER_NAME` como nombre de usuario.
5. Supervisión: participaciones aceptadas, tasa de hash, temperatura y saldo pendiente de pago.
## Introducción

Zcash (ZEC) es una criptomoneda centrada en la privacidad que utiliza el algoritmo de prueba de trabajo Equihash para la minería. Minar Zcash implica usar potencia computacional para resolver problemas matemáticos complejos, validar transacciones y proteger la red a cambio de recompensas de ZEC. Debido a la alta dificultad de la red, no se recomienda que la mayoría de los usuarios mine en solitario. Unirse a un pool de minería es la mejor manera de obtener recompensas constantes al combinar tu potencia de hash con la de otras personas.

Esta guía se centra en minar Zcash con hardware personal. Los ASIC son mucho más eficientes que las GPU. Comprueba la rentabilidad con una herramienta como [Qué minar](https://whattomine.com/) o [calculadora de minezec.org](https://minezec.org/calculator/), ya que los costes de electricidad, los precios del hardware y el precio de ZEC afectan al resultado. Puede que la minería no sea rentable para todo el mundo; investiga la normativa local y las tarifas de energía.

### Tiempo de bloque y recompensas

NU7 activó ZIP 218, que reduce el tiempo objetivo de bloque de 75 segundos a 25 segundos (3,456 bloques al día) y fija el subsidio de bloque en 0.52083333 ZEC. De cada subsidio, el 80% va al minero (~0.4167 ZEC), el 12% a un fondo controlado por los titulares de monedas y el 8% a Zcash Community Grants. La emisión diaria se mantiene aproximadamente igual que antes de NU7 porque los bloques se generan tres veces más rápido. El intervalo de reducción a la mitad es de 5,040,000 bloques. Consulta [Política monetaria de Zcash](/zcash-tech/zcash-monetary-policy) para ver el calendario completo.

Para un minero, esto significa que los bloques y las participaciones del pool llegan con más frecuencia, pero cada una con una recompensa menor. Tu participación esperada en la recompensa diaria sigue dependiendo de tu hashrate en comparación con el de toda la red.

## Requisitos

### Hardware

**Minería con ASIC (recomendada):**

- ASIC compatibles con Equihash, como el Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) o modelos anteriores de la serie Z15.
- Los ASIC Equihash actuales de tamaño completo suelen requerir un circuito exclusivo de 200–240 V (similar a una toma para secadora). Ten en cuenta la carga continua y una instalación eléctrica adecuada.
- Estas máquinas son ruidosas (~75 dB) y generan mucho calor. Son adecuadas para espacios exclusivos, como un garaje, un taller o exteriores. Durante los meses más fríos, se puede reutilizar el calor para calefaccionar espacios.
- Compra a proveedores de confianza. Se están desarrollando unidades domésticas emergentes de menor tamaño y menor consumo; verifica las especificaciones antes de comprarlas.

**Minería con GPU (solo para afición o pruebas):**

- GPU NVIDIA o AMD con al menos 4 GB de VRAM (p. ej., RTX 3060 o similar).
- Mucho menos eficientes que los ASIC. Los equipos con varias GPU pueden alcanzar hashrates modestos, pero no son competitivos en términos de rentabilidad.
- Requiere una placa base adecuada, una fuente de alimentación suficiente y buena refrigeración.

**General:** Conexión a internet estable y un ordenador para la configuración y la supervisión. Los ASIC dominan la red.

### Software

- **Sistema operativo:** Windows 10/11 o Linux (se recomienda Ubuntu por su estabilidad).
- **Software de minería:**
  - Para ASIC: usa el firmware o panel de control integrado del fabricante (p. ej., la interfaz web de Bitmain).
  - Para GPU: lolMiner (compatible con AMD/NVIDIA), GMiner o miniZ (centrado en NVIDIA). Descárgalos de repositorios oficiales de GitHub (p. ej., github.com/Lolliedieb/lolMiner-releases).
- **Monedero:** un monedero de Zcash para recibir pagos. Se recomienda:
  - Protegido / unificado: ZODL Wallet, Zingo (móvil/escritorio), Zkool (móvil/escritorio).
  - Para recibir pagos protegidos, prefiere una dirección unificada (`u1…`) cuando el pool la admita.
  - Las direcciones transparentes (`t1…`) son más sencillas, pero menos privadas: mueve los fondos a una dirección protegida cuanto antes.
  - Descárgalo de [monederos](/using-zcash/wallets). Guarda una copia de seguridad de tu frase semilla en un lugar seguro.

### Otros

- **Electricidad:** Calcula cuidadosamente los costes. Un Z15 Pro consume ~2.8 kW de forma continua.
- **Antivirus:** Desactívalo durante la configuración, ya que puede marcar los programas de minería como amenazas.
- **Notas sobre privacidad:** Las monedas recién minadas no tienen historial de compra en la cadena. Aun así, pueden existir señales fuera de la cadena (registros de compra de hardware, facturas de electricidad, dirección IP usada para conectarse al pool). Siempre que sea práctico, prefiere pools que no requieran una cuenta y pagos protegidos.
## Guía paso a paso para unirse a un pool de minería

### Paso 1: Configura tu monedero de Zcash

1. Descarga e instala un monedero desde el sitio web oficial de Zcash [billeteras](/using-zcash/wallets).
2. Crea un monedero nuevo y guarda tu frase semilla de forma segura.
3. Genera una dirección de recepción. Si el pool lo admite, prefiere una dirección unificada (`u1…`) para recibir pagos protegidos. Anótala.
4. Si usas una dirección transparente (`t1…`), úsala solo para minar y protege los fondos cuanto antes.

### Paso 2: Prepara tu hardware

**Para ASIC:**

1. Conecta el ASIC a un circuito eléctrico adecuado de 200–240 V y a Ethernet.
2. Encuentra su dirección IP con un escáner de red o la herramienta del fabricante.
3. Accede al panel web (las credenciales predeterminadas suelen ser root/root; cámbialas).

**Para GPU (solo para aficionados):**

1. Instala las GPU en tu PC y actualiza los controladores (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Haz overclock si tienes experiencia (usa MSI Afterburner para lograr estabilidad; apunta a +100-200 de frecuencia del núcleo y -500 de memoria para mejorar la eficiencia).

> **Advertencia:** Asegúrate de que haya una ventilación adecuada. La minería genera mucho calor. Empieza con poco para probar.

### Paso 3: Elige un pool de minería y únete

Los pools de minería distribuyen el trabajo y comparten las recompensas según la tasa de hash que aportas. Elige uno según las comisiones (normalmente 0–3%), el método de pago, el pago mínimo, la compatibilidad con direcciones protegidas/unificadas, la ubicación del servidor (baja latencia), la fiabilidad y si exige una cuenta o KYC.

**Pools que usa la comunidad.** Las comisiones, los pagos mínimos y las reglas cambian; confírmalos en el sitio de cada pool:

- **2Miners** (zec.2miners.com): comisión de ~1%, PPLNS (opción de minería en solitario disponible), no requiere registro.
- **F2Pool** (zec.f2pool.com): modalidad PPS+, admite varias monedas.
- **ViaBTC** (zec.viabtc.com): opciones PPS+/PPLNS, servidores globales.
- **AntPool** (zec.antpool.com): asociado con Bitmain, compatible con ASIC.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool de minería de Profesional de Zcash de Foundry Digital. Usa pagos PPLNS, ofrece seguimiento transparente de las recompensas y soporte de nivel empresarial. Es más adecuado para mineros institucionales y operaciones de minería ASIC a gran escala; requiere verificar la cuenta.
- **Luxor**: pool consolidado con opciones FPPS.
- **Sovright** (mining.sovright.com): pool de Zcash basado en Stratum V2, que funciona como una red de prueba pública. Aún no hay pagos reales de ZEC, así que considéralo una forma de probar tu configuración, no una fuente de ingresos. Consulta la sección dedicada más abajo para obtener más detalles.
- Otros: Kryptex Pool, Sluicey y opciones más pequeñas que no requieren cuenta.

Para consultar un directorio orientado a la privacidad que muestra primero los pools sin cuenta/sin KYC (incluidas las opciones con pagos de coinbase protegidos o pagos de `u1`), consulta [minezec.org/pools](https://minezec.org/pools/). Cuando sea posible, prefiere los pools más pequeños para apoyar la descentralización. Verifica siempre los endpoints de stratum, las comisiones y las reglas de pago vigentes en el sitio del propio pool.

1. Visita el sitio web del pool (o anota la dirección de stratum si no requiere cuenta).
2. Crea una cuenta si es necesario o simplemente usa la dirección de tu monedero.
3. Añade la dirección de tu monedero de Zcash para recibir pagos.
4. Anota el servidor stratum y el puerto del pool correspondientes a tu región.

### Paso 4: Instala y configura el software de minería

**Para ASIC (ejemplo: Bitmain Antminer):**

1. Inicia sesión en el panel web.
2. Ve a «Miner Configuration».
3. Añade los datos del pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (o el endpoint recomendado por el pool)
   - Nombre de usuario: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Contraseña: `x` (o lo que indique el pool)
4. Guarda los cambios y reinicia el minero.

**Para GPU (ejemplo: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Sustituye `YOUR_WALLET_ADDRESS` por tu dirección de ZEC y configura un nombre de worker. Usa servidores regionales cuando estén disponibles (p. ej., `eu.zec.2miners.com:1010`).

**Para otro software (p. ej., GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Prueba:** Déjalo funcionar durante 10–15 minutos; comprueba en la consola las shares aceptadas y la tasa de hash.

### Paso 5: Empieza a minar y supervisa

1. Inicia el minero: se conectará al pool y empezará a enviar shares.
2. Supervisa mediante:
   - El panel del pool (busca por dirección del monedero en los pools sin cuenta): tasa de hash, saldo pendiente y estadísticas.
   - La consola del software o el panel del ASIC: errores y temperatura (mantenla dentro de los límites del fabricante).
   - Herramientas: Usa el sistema operativo HiveOS o SimpleMining para administrar equipos de minería a distancia.
3. Pagos: La mayoría de los pools pagan automáticamente cuando alcanzas el mínimo (p. ej., 0.05 ZEC). Consulta las reglas del pool.

### Supervisión del pool de Foundry Zcash

Para los usuarios de Foundry Zcash Pool:

- Supervisa el rendimiento del minero mediante el panel del pool Foundry.
- Comprueba:
  - Workers activos
  - Tasa de hash reportada
  - Shares aceptadas
  - Recompensas estimadas
  - Estado de los pagos

Como Foundry usa un modelo de recompensa PPLNS, las recompensas de minería dependen de las shares aportadas durante el período de recompensas del pool, no solo de la tasa de hash instantánea.

Prácticas recomendadas de supervisión:

- Compara la tasa de hash del panel del ASIC con la tasa de hash reportada por Foundry.
- Investiga las shares rechazadas, las shares obsoletas o la inestabilidad de la conexión.
- Mantén una conexión de red estable, ya que el tiempo de inactividad reduce las shares enviadas y las posibles recompensas.
## Otras formas de obtener tasa de hash

- **Minería alojada:** Eres propietario de la máquina; una instalación se encarga de la energía, la refrigeración y, a menudo, las reparaciones. Aun así, eliges el pool y la dirección de pago. Consulta [minería alojada en minezec.org](https://minezec.org/hosting/).
- **Alquiler de tasa de hash:** Alquila tasa de hash Equihash en un mercado y dirígela a un pool. No necesitas alojar el hardware, pero los costos pueden superar las ganancias y los precios fluctúan. Consulta [Alquiler de hashrate de minezec.org](https://minezec.org/rental/).

## Sovright: Pool de testnet y red de retransmisión

Sovright (sovright.com) opera un pool de minería V2 de Stratum y una red de retransmisión de bloques independiente. Cumplen funciones distintas, por lo que se describen por separado a continuación.

### Pool de minería (mining.sovright.com)

El pool de Sovright funciona en una testnet pública de Zcash (NU6, V2 de Stratum), no en la red principal. La testnet no paga ZEC reales. Úsala para probar la configuración de tu minero, no para ganar.

- No se necesita una cuenta para empezar. Dirige un minero de CPU o ASIC Equihash al pool y tus shares aparecerán en un panel en tiempo real.
- Sovright también publica un proxy V2 de código abierto de Stratum para los mineros que quieran elegir sus propias plantillas de bloque en lugar de limitarse a usar el trabajo del pool:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Dirige tu minero al proxy en lugar de directamente al pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  usando un nombre de worker como `yourname.rig1`.

- La página de transparencia de Sovright indica una política de «incluir todo» para las transacciones protegidas, a diferencia de algunos pools que las filtran. Cada bloque recibe una certificación firmada para que la política pueda verificarse de forma independiente.
- Crea una cuenta en mining.sovright.com (Google o inicia sesión por correo electrónico) para hacer seguimiento de tus propios workers en lugar de los datos de ejemplo del panel.

### Red de retransmisión (relay.sovright.com)

Sovright también opera por separado una red pública de retransmisión de bloques en la red principal de Zcash. Cuando un pool encuentra un bloque, la rapidez con la que ese bloque llega al resto de la red determina con qué frecuencia queda huérfano; es decir, pierde la carrera de propagación y se pierde la recompensa correspondiente. La red de retransmisión reenvía bloques entre cuatro regiones mediante una retransmisión compacta de bloques con corrección de errores hacia adelante.

El panel público muestra el efecto en tiempo real: las regiones conectadas a la red de retransmisión reciben los bloques nuevos en mucho menos de la mitad del tiempo que tarda la difusión P2P habitual, y el panel registra la tasa de bloques huérfanos de la red en tiempo real.

Esta infraestructura está destinada a los operadores de pools, no a los mineros individuales. El repositorio de código abierto mining-infra de Sovright documenta una pasarela de retransmisión submitblock que distribuye los bloques encontrados a la malla más rápido que el P2P nativo. Para conectarte, contacta directamente con Sovright (support@sovright.com) para obtener las direcciones de los peers de retransmisión y una clave de autenticación.
## Minar contra tu propio nodo Zebra

Todo lo anterior apunta tu minero al pool de otra persona. La otra opción es ejecutar un nodo tú mismo y hacer que tu software de minería le pida trabajo. Como zcashd dejó de operar el 18 July 2026, eso significa [Zebra](/zcash-tech/zebra-full-node), el nodo que abarca esta sección.

La función de Zebra es pequeña y específica: construye plantillas de bloques y acepta bloques resueltos a través de su interfaz RPC. El software de minería se encarga del hashing, y compartir las recompensas entre varios mineros es tarea del software de pool. Que la minería en solitario llegue a encontrar un bloque depende de tu participación en la tasa de hash de la red, algo que esta sección no intenta estimar. Por eso, la introducción de esta página no recomienda la minería en solitario a la mayoría de los usuarios.

Los pasos siguen dos páginas del Book de Zebra, [Minar Zcash con Zebra](https://zebra.zfnd.org/user/mining.html) y [Minería con Zebra en Docker](https://zebra.zfnd.org/user/mining-docker.html), tal como estaban el 8 October 2026. Los nombres de las claves y los valores predeterminados cambian entre versiones, así que consulta el Book antes de confiar en ellos.

### Establecer la dirección que recibe la recompensa

Crea un archivo de configuración con los ajustes predeterminados y luego edítalo:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Se requiere una dirección de minero ([Libro: dirección del minero](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra acepta una dirección transparente P2PKH o P2SH, una dirección Sapling o una dirección unificada. Para una dirección unificada con más de un receptor, el Book dice que Zebra paga a un solo receptor, «con preferencia por Orchard, luego Sapling y, después, las direcciones transparentes».

En la misma sección `[mining]` se pueden incluir dos claves opcionales:

| Clave | Función | Límite |
|---|---|---|
| `extra_coinbase_data` | Añade una etiqueta pública, como el nombre de un pool, a la entrada coinbase de cada bloque que minas, después del marcador propio de Zebra ([Libro](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Por encima de ese límite, «Zebra se niega a iniciarse» |
| `miner_memo` | Adjunta una nota protegida a la salida de la recompensa. A diferencia de `extra_coinbase_data`, no es pública: solo alguien con una clave de visualización de la dirección receptora puede leerla ([Libro](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Solo funciona cuando la recompensa se envía a un receptor protegido. Con una dirección transparente, «no tiene ningún efecto y no se indica» |

### Abrir el puerto RPC

El software de minería se comunica con Zebra mediante JSON-RPC, que permanece desactivado hasta que le indicas una dirección en la que escuchar ([Libro: sección RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 es el puerto RPC estándar de Mainnet. `127.0.0.1` mantiene el puerto accesible únicamente desde la misma máquina.

Desde Zebra 2.0.0, una cookie protege el puerto RPC, mediante un método similar al que utilizaba zcashd. Zebra escribe la cookie cuando se inicia el extremo RPC y la elimina al apagarse. De forma predeterminada, el archivo se encuentra en el directorio de caché de Zebra; por ejemplo, `/home/user/.cache/zebra/.cookie` en Linux, y contiene una línea:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` cambia la ubicación del archivo. `rpc.enable_cookie_auth = false` desactiva la comprobación y, con ella, el único mecanismo de autenticación del puerto RPC: cualquier cosa que pueda acceder al puerto podrá realizar llamadas.

### Iniciar Zebra y dejar que se sincronice

```bash
zebrad
```

Zebra lee la configuración desde la ubicación predeterminada. Pasa `-c /path/to/zebrad.toml` para usar otro archivo. Espera a que termine la sincronización. El registro muestra `sync_percent=100.000%` cuando termina ([Libro: Ejecutar zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Nodo completo de Zebra](/zcash-tech/zebra-full-node) explica los requisitos de hardware y espacio en disco.

### Comprobarlo con getblocktemplate

`getblocktemplate` es la llamada que hace el software de minería para obtener trabajo, así que también es la prueba más rápida ([Libro: Prueba de la configuración](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Sustituye `__cookie__:PASSWORD` por el contenido de tu archivo de cookie:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Una configuración que funciona devuelve un objeto `result` con los campos que necesita un minero, entre ellos `previousblockhash`, `coinbasetxn`, `target` y `height`. Si configuraste `extra_coinbase_data`, el Book explica cómo encontrar tu etiqueta en `coinbasetxn.data`.

### Apuntar tu software de minería al nodo

Indica a tu software de minería o de pool el extremo RPC, `127.0.0.1:8232`, y el nombre de usuario y la contraseña de la cookie. El Book dice que Zebra «admite los métodos RPC necesarios para ejecutar la mayoría del software de pool de minería» ([Libro: Ejecutar un pool de minería](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Dos notas del Book antes de elegir el software:

- **s-nomp es solo para pruebas.** El Book califica de «experimental» su configuración de s-nomp y dice que s-nomp «no es compatible con NU5, por lo que algunas funciones de minería están desactivadas». Su [Guía de la red de pruebas](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) añade que s-nomp «no se ha actualizado oficialmente para NU5 ni para posteriores actualizaciones de la red» y recomienda a los mineros de producción usar software de pool compatible con las actualizaciones actuales.
- **Zebra incluye una pila lista para usar.** El repositorio Zebra contiene una configuración de Compose de Docker en [46](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) que inicia Zebra junto con un pool de minería y, si así lo solicitas, un minero de CPU. El pool incluido es s-nomp y se inicia en Testnet, salvo que lo cambies, así que tómalo como una forma de aprender cómo interactúan sus componentes.

### La opción de Docker

El camino más corto del Book es la imagen `zfnd/zebra` Docker, a la que se le pasan la dirección y el puerto RPC como variables de entorno ([Libro: Minería con Zebra en Docker](https://zebra.zfnd.org/user/mining-docker.html)). El comando de abajo es el del Book, con un cambio: publica el puerto RPC solo en la dirección de loopback del host, para que otros equipos no puedan acceder a él.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Esto inicia un nodo de Mainnet, publica el puerto P2P (8233) en el host Docker y hace que el puerto RPC (8232) sea accesible únicamente desde el propio host. Imprime la cookie con:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Mantén `0.0.0.0` en `ZEBRA_RPC__LISTEN_ADDR`.** Esa es la dirección en la que Zebra escucha dentro del contenedor. Docker reenvía un puerto publicado a la propia interfaz de red del contenedor, por lo que un Zebra que escuche en `127.0.0.1` dentro del contenedor no recibiría la conexión, ni siquiera desde el host. El `127.0.0.1:` delante de `-p` es lo que mantiene el puerto fuera de la red.
- **El comando del Book** publica el puerto RPC con `-p 8232:8232`, lo que lo abre en todas las interfaces de red del host.
- **Para practicar en Testnet**, añade `-e ZEBRA_NETWORK__NETWORK="Testnet"`, establece `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publica `-p 18233:18233` y `-p 127.0.0.1:18232:18232`, y proporciona una dirección de Testnet. Una dirección de Mainnet impide que Zebra se inicie en Testnet, y viceversa.

El pago a los mineros y la gestión de la billetera quedan fuera de esta sección. Para la parte de la billetera, consulta [Zallet](/zcash-tech/zallet).
## Consejos y prácticas recomendadas

- **Profitabilidad:** Usa calculadoras (WhatToMine, [calculadora de minezec.org](https://minezec.org/calculator/)). Las cifras cambian según el precio de ZEC, la tasa de hash de la red y las tarifas eléctricas. Una Z15 Pro es actualmente la máquina de referencia para las estimaciones.
- **Privacidad:** Prefiere las direcciones unificadas (`u1…`) y los pools que no requieren cuenta. Protege cuanto antes los pagos transparentes. Evita reutilizar direcciones.
- **Seguridad:** Usa contraseñas seguras; activa la autenticación de 2 factores en los pools y las carteras. Nunca compartas las claves privadas. Cambia las credenciales predeterminadas del ASIC.
- **Resolución de problemas:** Si no hay participaciones, comprueba el cortafuegos, el antivirus o si la configuración es incorrecta. Únete a foros como [forum.zcashcommunity.com](https://forum.zcashcommunity.com) o Reddit r/zec.
- **Supervisión:** Compara la tasa de hash del panel del ASIC con la tasa de hash informada por el pool. Investiga las participaciones rechazadas o obsoletas. Mantén una conectividad estable.
- **Medioambiente:** La minería consume energía; si es posible, usa fuentes renovables. Reutilizar el calor puede compensar parte del costo en climas más fríos.
- **Actualizaciones:** Zcash sigue evolucionando. Consulta las fuentes oficiales para informarte sobre los cambios en la red.

## Páginas relacionadas

- [Pools de minería de Zcash](/using-zcash/zcash-mining-pools) — listados y comparativas de pools
- [Política monetaria de Zcash](/zcash-tech/zcash-monetary-policy) — recompensas por bloque y emisión
- [Billeteras](/using-zcash/wallets) — elegir una cartera para recibir pagos
- [Nodo completo de Zebra](/zcash-tech/zebra-full-node) — ejecutar tu propio nodo
- [minezec.org](https://minezec.org/) — guía práctica de minería centrada en la privacidad (en casa, alojada, de alquiler y en pools que no requieren cuenta)