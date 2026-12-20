# Arti: el cliente Tor para Rust

Arti es la reescritura del cliente Tor para Rust realizada por el proyecto Tor. Está diseñado para ser modular, integrable y estar listo para producción. Ofrece los mismos protocolos de anonimato que la implementación en C y la seguridad de memoria del lenguaje.

> **Estado.** La versión más reciente es Arti 2.6.0 (1 de septiembre de 2026), según el anuncio del proyecto [Tor](https://blog.torproject.org/arti_2_6_0_released/). El control de congestión y el cifrado Counter Galois Onion ahora están siempre activados. La ejecución de Arti como **relay** sigue en desarrollo, así que por ahora solo funciona como cliente. **No hay binarios oficiales precompilados**: hay que compilarlo desde el código fuente, como se indica a continuación.

## Instalar y ejecutar Arti como proxy SOCKS

<PointList>

<PointItem n="1" title="Instalar Rust">

Instala una cadena de herramientas Rust funcional desde el sitio web de [Rust](https://www.rust-lang.org/) (en Windows, usa [rustup](https://rustup.rs/) y Visual Studio Build Tools) y luego comprueba que funcione:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Clonar el repositorio Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Compilar el binario">

```sh
cargo build -p arti --release
```

El binario se crea en `target/release/arti`.

</PointItem>

<PointItem n="4" title="Iniciar el proxy SOCKS">

```sh
./target/release/arti proxy -p 9150
```

Esto inicia Arti como proxy SOCKS5 en el puerto 9150, el mismo puerto que usa Tor Browser.

</PointItem>

<PointItem n="5" title="Configurar tus aplicaciones para que lo usen">

En la configuración del proxy de tu navegador o de otra aplicación, establece `localhost:9150` como proxy SOCKS5. El tráfico de esa aplicación pasará entonces por la red Tor.

</PointItem>

</PointList>

## Cómo funciona

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

La aplicación se comunica con Arti mediante SOCKS5, y Arti se comunica con la red Tor, por lo que tu tráfico sale de forma anónima.

## Contribuir

El código está en el repositorio de GitLab de [Arti](https://gitlab.torproject.org/tpo/core/arti). La base de código sigue cambiando, así que es de esperar que se refactorice a medida que se incorporen funciones.

1. Haz un fork del repositorio en GitLab (necesitas una cuenta).
2. Añade tu fork como remoto y sustituye `_name_` por tu nombre de usuario de GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Abre una solicitud de integración desde tu fork en `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Durante la revisión, añade commits nuevos en lugar de rebasar y combinar los existentes. Si hace falta, usa commits `fixup!` o `squash!` para que se puedan combinar automáticamente más adelante.
