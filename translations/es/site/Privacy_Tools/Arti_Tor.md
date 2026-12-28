<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Arti_Tor.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>


# Arti: el cliente de nueva generación de Tor en Rust

## En resumen

* **Arti** es la reescritura del cliente de Tor del proyecto Tor, hecha en el lenguaje de programación **Rust**. Está diseñado para integrarse en otras aplicaciones como biblioteca.
* La versión actual es **Arti 2.9.0** (1 de diciembre de 2026). Arti llegó a la versión 2.0.0 el 2 de febrero de 2026, y el proyecto ahora lo considera un cliente Tor con todas las funciones, adecuado para uso general.
* Todavía **no hay binarios oficiales precompilados**. Compila Arti desde el código fuente con `cargo build -p arti --locked --release`, que requiere Rust 1.92 o posterior.
* `arti proxy` abre un **proxy SOCKS5 en el puerto 9150**, el mismo puerto que usa Tor Browser.
* Las billeteras Zcash ya lo usan: `zcash_client_backend` tiene un módulo Tor basado en Arti, y el SDK de billetera de ZODL lo activa para su ajuste Tor Protection.

## Explicación principal

### Qué es Arti

**Arti** es un proyecto de Tor Project para crear una implementación integrable y de calidad de producción de los protocolos de anonimato **Tor** en **Rust**. Rust garantiza la seguridad de la memoria, y Tor Project estima que al menos la mitad de las vulnerabilidades de seguridad que ha registrado en la implementación en C habrían sido imposibles en Rust.

El programa C `tor` se diseñó primero como proxy SOCKS, y la integración con aplicaciones se añadió más tarde. Arti se diseñó desde el principio como una biblioteca modular (`arti-client`) que otras aplicaciones pueden integrar. El programa de línea de comandos `arti` es una capa ligera sobre esa biblioteca.

### Estado actual

La versión más reciente es **Arti 2.9.0**, publicada el 1 de diciembre de 2026. Arti publica versiones aproximadamente una vez al mes, así que consulta el [changelog](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md) o [crates.io](https://crates.io/crates/arti) para ver la versión más reciente.

* Como cliente, Arti admite todas las funciones de seguridad pertinentes de Tor y puede conectarse a servicios onion.
* El equipo ahora trabaja para que Arti funcione como **relay** o **autoridad de directorio**. En la versión 2.9.0, las redes de prueba pueden retransmitir tráfico a través de Arti.
* La versión 2.9.0 también sustituyó la autoridad de directorio `bastet` por la nueva autoridad `sekhmet`. Las versiones anteriores de Arti incluyen información desactualizada de la red, otro motivo para mantenerlas al día.
* La línea de comandos de `arti` aún no es estable. `arti proxy` es el único subcomando que le importa a la mayoría de los usuarios. Ejecuta `arti help proxy` para ver sus opciones.

### Arti en las billeteras Zcash

Una billetera ligera se comunica con un servidor para sincronizarse y enviar transacciones, y ese servidor puede ver la dirección IP de la billetera. Tor la oculta.

La biblioteca Rust en la que se basan muchas billeteras Zcash, `zcash_client_backend`, tiene un módulo [Tormodule](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/tor/index.html) basado en `arti-client`. El SDK de billetera de ZODL lo habilita, así que ZODL puede ofrecer Tor sin incluir una aplicación Tor aparte. Desde la versión 3.20.0, ZODL para Android se conecta por defecto a través de sus propios relays privados, y su opción **Tor Protection** oculta tu dirección IP cuando usas servidores públicos o seleccionados manualmente. Consulta [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) para saber qué puede y qué no puede ver un servidor.

### Instalación del cliente Arti

Sigue estos pasos para compilar **Arti** y ejecutarlo como proxy SOCKS en tu propio ordenador.

#### Paso 1: Configurar un entorno de desarrollo de Rust

Actualmente, Arti requiere **Rust 1.92** o posterior (la versión mínima de Rust admitida).

1. Instala Rust con [rustup](https://rustup.rs/) siguiendo las instrucciones del sitio web de [Rustwebsite](https://www.rust-lang.org/) para tu sistema operativo.
2. Si ya tienes Rust, actualízalo:

   ```sh
   rustup update stable
   ```

3. Comprueba la versión:

   ```sh
   rustc --version
   ```

**Usuarios de Windows:** rustup también requiere un entorno de compilación de C/C++, normalmente **Visual Studio Build Tools**.

#### Paso 2: Clonar el repositorio de Arti

El repositorio oficial del código fuente está en Tor Project, en [GitLab](https://gitlab.torproject.org/tpo/core/arti).

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

#### Paso 3: Compilar el binario de Arti

```sh
cargo build -p arti --locked --release
```

* `-p arti` compila únicamente el programa `arti`. Un `cargo build` normal en el repositorio también puede activar funciones experimentales mediante la unificación de funciones de cargo, así que el equipo de Arti recomienda usar siempre `-p arti` para uso real.
* `--locked` usa las versiones de dependencias fijadas en Arti's `Cargo.lock`.
* `--release` genera una compilación optimizada.

El binario se crea en `target/release/arti`.

**Nota de privacidad:** por defecto, el compilador almacena las rutas de los archivos en el binario que genera. Si tu ruta contiene tu nombre de usuario u otra información sensible, consulta la [guía para compilaciones más seguras](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/doc/safer-build.md) de Arti.

#### Paso 4: Ejecutar el proxy SOCKS de Arti

```sh
./target/release/arti proxy -p 9150
```

Esto inicia Arti como **proxy SOCKS5** en el puerto `localhost` **9150**. El puerto 9150 ya es el predeterminado, así que `-p 9150` solo lo especifica explícitamente. Usa `-p` con otro número para elegir un puerto distinto.

Para cambiar otros ajustes, Arti lee un archivo de configuración TOML. En Linux, está en `~/.config/arti/arti.toml`. La [configuración de ejemplo](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/crates/arti/src/arti-example-config.toml) documenta todas las opciones.

#### Paso 5: Configurar las aplicaciones para que usen Arti

1. En los ajustes de tu aplicación, busca las **opciones del proxy**.
2. Configura el **proxy SOCKS5** como `localhost:9150`.

Desde ahora, el tráfico de esa aplicación pasa por la **red Tor** usando Arti. Para navegar por la web de forma anónima, Tor Project sigue recomendando [Tor Browser](https://www.torproject.org/download/) en vez de usar un navegador normal apuntado a un puerto SOCKS, porque los navegadores habituales filtran mucha información que permite identificarte. El archivo [Arti README](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/crates/arti/README.md#using-arti-with-tor-browser) explica cómo ejecutar Tor Browser sobre Arti.

#### Cómo encaja Arti

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS Proxy] --(Tor Protocol)--> [Tor Network]
```

* La **aplicación** se conecta al **proxy SOCKS de Arti** mediante el protocolo **SOCKS5**.
* Arti crea circuitos a través de la **red Tor**, de modo que el destino ve un relay de salida de Tor en vez de tu dirección IP.

### Contribuir a Arti

El código de Arti está en el repositorio [Arti de GitLab](https://gitlab.torproject.org/tpo/core/arti).

1. **Haz un fork** del repositorio en GitLab (necesitas una cuenta de GitLab).
2. Enlaza tu fork con tu clon local:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   ```

   Sustituye `_name_` por tu nombre de usuario de GitLab.

3. **Envía tus cambios** a tu fork:

   ```sh
   git push _name_ main
   ```

4. **Abre una solicitud de fusión (MR)** desde tu fork en GitLab.

**Pautas para las solicitudes de fusión** de Arti, en [CONTRIBUTING.md](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CONTRIBUTING.md):

* Durante la revisión, el equipo prefiere que no hagas rebase ni squash. Añade nuevos commits.
* Si hace falta, usa commits `fixup!` o `squash!` para que se puedan combinar automáticamente más adelante.

## Analogía / Cómo se ve

El cliente original Tor es como el motor fiable de un coche antiguo, diseñado antes de que existieran las normas de seguridad modernas. Funciona, pero pequeños errores en su código C pueden convertirse en vulnerabilidades de seguridad. Arti es un motor nuevo construido con Rust, como si se usaran piezas que no se pueden instalar de forma incorrecta. Así, muchos de esos errores se vuelven imposibles.

Arti también está diseñado para integrarse en otros sistemas. Una billetera Zcash puede incluir Arti, igual que un coche lleva su motor, en vez de pedirte que instales y ejecutes una aplicación Tor aparte.

## Errores comunes

- **Buscar una descarga oficial.** El proyecto Tor todavía no publica binarios oficiales de Arti. Compila desde el código fuente oficial de GitLab o usa la compatibilidad con Tor integrada en tu aplicación.
- **Compilar sin `-p arti`.** Un `cargo build` normal puede activar funciones experimentales. Usa `cargo build -p arti --locked --release`.
- **Ejecutar Arti y Tor Browser en el mismo puerto.** El Tor propio de Tor Browser también escucha en el puerto 9150. Si Tor Browser está abierto, puedes configurarlo para que use Arti como describe el README de Arti, o iniciar Arti en otro puerto con `-p`.
- **Apuntar un navegador normal a Arti y pensar que así navegas de forma anónima.** Los navegadores habituales filtran información que permite identificarte. Usa Tor Browser para navegar por la web.
- **Seguir instrucciones de versiones antiguas.** Esta página antes describía Arti 1.4.0. Arti ahora pertenece a la serie 2.x y cambia cada mes. Consulta el changelog antes de confiar en una función.
- **Esperar que Tor oculte la actividad on-chain.** Tor oculta tu dirección IP al servidor. Las transacciones transparentes de Zcash siguen siendo públicas. Consulta [Tor y I2P](/privacy-tools/tor-and-i2p).

## Páginas relacionadas

- [Tor y I2P](/privacy-tools/tor-and-i2p): cómo funcionan Tor e I2P, y cómo enrutar una billetera Zcash a través de Tor.
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes): qué puede ver un servidor de billetera ligera y cómo lo cambia Tor.
- [VPN and dVPN](/privacy-tools/vpn-and-dvpn): comparación entre las VPN y las VPN descentralizadas y Tor.
- [Web Browsers](/privacy-tools/web-browsers): navegadores centrados en la privacidad, incluido Tor Browser.
- [Nym Mixnet Anonymity for Zcash](/privacy-tools/nym-zcash-anonymity): la mixnet de Nym, otra capa de privacidad a nivel de red.
