<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ejecutar servicios de Zcash en NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) es un conjunto de paquetes Nix y módulos NixOS para la pila de nodos de Zcash, publicado por [Cypherpunk](https://cypherpunk.com/) bajo la licencia MIT. Cada paquete se compila a partir de una etiqueta o commit de upstream fijados, y cada servicio se ejecuta como una unidad systemd aislada. En NixOS, un nodo completo con un indexador junto a él se configura en unas pocas líneas, en lugar de requerir una compilación manual, una cuenta de usuario y un archivo de servicio escrito a mano.

## TL;DR

* Una flake proporciona `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer y zpay, compilados desde código fuente fijado para `x86_64-linux`, `aarch64-linux` y `aarch64-darwin`.
* En NixOS, `services.zcash.<service>.<name>` declara una instancia: su propia unidad systemd `<service>-<name>`, su propio directorio de estado `/var/lib/<service>-<name>` y su propio usuario. Un nodo Mainnet y otro Testnet pueden ejecutarse en paralelo.
* Las unidades cuentan con el mismo tipo de aislamiento systemd que la guía de [nodo completo reforzado de Zebra](/guides/hardened-zebrad), escrito una vez para cada servicio. El RPC se mantiene en localhost con autenticación mediante cookie, y `openFirewall` abre solo el puerto peer-to-peer.
* Un indexador puede seguir a un nodo en el mismo host: se inicia después de que responda el RPC del nodo y lee la cookie del nodo mediante systemd, por lo que ambos conservan usuarios separados.
* Una caché binaria opcional ahorra horas de compilación. Usarla implica confiar en la CI del proyecto. Sin ella, todo se compila desde código fuente.

## Qué incluye

Versiones fijadas en `main` a fecha de 18 de noviembre de 2026. El proyecto las actualiza cuando upstream publica versiones nuevas (solo el 17 de noviembre: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), así que consulta [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) para ver las versiones fijadas actuales.

| Paquete | Qué es | Fijado | Binarios |
| --- | --- | --- | --- |
| `zakura` | Nodo completo de [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | El nodo de Zcash Foundation de [Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | El indexador y servidor de billetera ligera de Zingo Labs ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | El indexador alpha de Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Servidor de billetera ligera con un nodo Zakura integrado | instantánea inestable (17 de noviembre de 2026) | `ztreamerd` |
| `lightwalletd` | El servidor de cliente ligero en Go ([nodos Lightwallet](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Un servidor de cliente ligero de Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | La billetera RPC que reemplaza la billetera de zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | Facilitador de pagos para x402 y MPP | instantánea inestable (21 de julio de 2026) | `zpay-runtime`, `zspend-runtime` |

No hay un paquete zcashd: zcashd está retirado (consulta [nodos completos](/zcash-tech/full-nodes)).

## Probar un binario sin instalarlo

Con Nix instalado (con flakes habilitadas), cualquier paquete se ejecuta directamente desde el repositorio:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Ejecutar un nodo en NixOS

Añade la flake como entrada e importa su módulo en la flake de tu sistema:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Un nodo Mainnet de Zebra, con su RPC en localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Esto crea la unidad `zebra-mainnet` con su estado en `/var/lib/zebra-mainnet`. `settings` se escribe como el propio archivo TOML del nodo, por lo que allí funciona cada opción del libro de [Zebra](https://zebra.zfnd.org). Zakura funciona del mismo modo bajo `services.zcash.zakura.<name>`. Para un nodo Testnet junto a este, añade una segunda instancia con `settings.network.network = "Testnet"` y un puerto RPC diferente.

`sudo systemctl status zebra-mainnet` y `journalctl -u zebra-mainnet -f` muestran lo que está haciendo.

## Añadir un indexador para billeteras ligeras

Un nodo por sí solo no presta servicio a billeteras ligeras (consulta [nodos Lightwallet](/zcash-tech/lightwallet-nodes)). Zaino puede seguir al nodo anterior:

```nix
services.zcash.zaino.mainnet = {
  enable = true;
  node = "zebra-mainnet";   # the node's unit name
  settings = {
    grpc_settings.listen_address = "127.0.0.1:8137";
    validator_settings.validator_jsonrpc_listen_address = "127.0.0.1:8232";
  };
};
```

Con `node` configurado, la unidad Zaino se inicia una vez que responde el RPC del nodo, se reinicia cuando el nodo se reinicia y se autentica con la cookie RPC del nodo, que systemd entrega como credencial. lightwalletd y lightwalletd-rs tienen sus propios módulos (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). No se compilarán sin un certificado y una clave TLS (`tls.certFile`, `tls.keyFile`). Existe la opción `insecureNoTLS`, pero su propia documentación advierte que las billeteras envían por esa conexión sus patrones de consulta de claves de visualización; úsala solo detrás de un proxy inverso que termine TLS en el mismo host, o en una prueba.

La lista completa de opciones está en [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Opciones que conviene conocer

* **`services.zcash.binaryCache.enable`** añade `cypherpunktech.cachix.org` como sustituidor. Sin él, compilar Zebra por sí solo puede llevar media hora o más. El módulo lo añade mediante `nix.settings` porque los usuarios en los que Nix no confía ignoran silenciosamente el `nixConfig` propio de la flake. Está desactivado de forma predeterminada, por lo que importar el módulo nunca añade por sí solo una raíz de confianza.
* **`zakura.<name>.snapshot.enable`** restaura una instantánea publicada del estado de la cadena en lugar de sincronizar desde el génesis. Un nodo restaurado de este modo confía en el editor de la instantánea para el historial que contiene; un nodo que se sincroniza desde la red lo verifica. La descarga se sitúa junto al estado antes de descomprimirse, por lo que el disco necesita espacio para ambos a la vez.
* **`zakura.<name>.watchdog.enable`** reinicia un nodo que está en funcionamiento pero ha dejado de seguir la cadena. Consulta el endpoint de estado de `/ready`, por lo que debe configurarse `settings.health.listen_addr`, y actúa únicamente después de que el nodo haya estado listo una vez, para que un nodo que se sincroniza desde el génesis no se reinicie en bucle. `watchdog.stallAfter` (valor predeterminado: 1800 segundos) establece cuánto tiempo debe fallar primero `/ready`.
* **`services.zcash.zallet.acceptBetaRisk`** debe configurarse como `true` antes de que el módulo Zallet se compile. Zallet es software beta que conserva claves de gasto, y upstream desaconseja utilizarlo para fondos significativos.
* **`user`**: de forma predeterminada, cada instancia se ejecuta como un `DynamicUser` de systemd. Configura un usuario fijo solo cuando otro servicio deba leer los archivos de la instancia.
* Si desactivas la autenticación mediante cookie mientras el RPC escucha en una dirección que no es de loopback, la compilación advierte que el RPC no está autenticado y es accesible desde la red.

## Qué cubre el refuerzo

Cada servicio comparte un bloque de refuerzo ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), con un comentario que explica cada línea. En resumen: el servicio puede escribir solo en su propio directorio de estado; `/home` y `/root` son invisibles; comienza sin capacidades y no puede obtener ninguna; los ajustes del kernel, los módulos y los registros están fuera de su alcance, y solo puede abrir sockets IPv4 e IPv6. Cada módulo también se inicia en una prueba de VM en la CI.

## En qué estás confiando

El archivo [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) del proyecto es inusualmente directo sobre esto, y merece la pena leerlo antes de ejecutar un nodo desde él:

* **Fijado, no auditado.** Cada paquete fija una etiqueta o commit y el hash de su árbol de código fuente, además del hash de sus dependencias vendorizadas, de modo que una etiqueta movida o un tarball modificado hacen que la compilación falle en vez de compilar otra cosa. El empaquetado no revisa el código de upstream.
* **Las etiquetas firmadas de upstream se verifican cuando existen.** Actualmente son Zinder y lightwalletd-rs; los demás proyectos upstream firman binarios o no firman nada, por lo que para ellos el fijado demuestra que el código fuente no cambió después de fijarse, no que proceda del mantenedor.
* **Las dependencias vulnerables conocidas se enumeran, no se parchean.** Las ejecuciones diarias de `cargo-audit` y `govulncheck` informan de avisos en el propio archivo de bloqueo de cada upstream. Las aceptadas, con motivos y fechas de revisión, están en [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Las suites de pruebas de upstream no se ejecutan** (necesitan pares activos y estado de la cadena). Cada binario se ejecuta una vez y cada módulo se inicia en una VM.
* **La caché binaria sirve lo que compiló la CI.** Solo la CI en los pushes a `main` puede escribir en ella; las pull requests y los forks no pueden. Un binario en caché no ha pasado necesariamente su prueba de humo. Para comprobar uno sin confiar en la caché, vuelve a compilarlo localmente (`nix build --rebuild`) y compara.
* **Dónde informar.** Un problema de empaquetado debe comunicarse mediante un aviso de seguridad en el repositorio zcash.nix. Una vulnerabilidad en Zebra, Zallet, Zaino u otro proyecto empaquetado debe comunicarse a upstream, no a zcash.nix.

## Errores comunes

* **Esperar que `nixConfig` habilite la caché.** Para un usuario de Nix no confiable, `--accept-flake-config` se ignora silenciosamente, y la primera señal es una compilación muy larga. Usa `services.zcash.binaryCache.enable` (o tu propio `nix.settings`) en su lugar.
* **Ejecutar solo un nodo y esperar que se conecten billeteras ligeras.** Añade Zaino, el adaptador lightwalletd de Zinder o lightwalletd junto a él.
* **Exponer el RPC para solucionar un problema de conexión.** Mantén el RPC en `127.0.0.1` y ejecuta indexadores en el mismo host con `node` configurado. `openFirewall` nunca abre deliberadamente el puerto RPC.
* **Activar el watchdog sin una dirección de estado.** El módulo se detiene con un error hasta que se configure `settings.health.listen_addr`.
* **Tratar una versión fijada como una recomendación.** Zinder es alpha, Zallet es beta y Ztreamer es una instantánea no publicada. Fijarlas las hace reproducibles, no estables.

## Páginas relacionadas

* [nodos completos](/zcash-tech/full-nodes) - qué hace un nodo completo y qué implementaciones existen
* [nodo completo reforzado de Zebra](/guides/hardened-zebrad) - el mismo tipo de aislamiento systemd, configurado a mano en Ubuntu
* [nodo de Zakura](/zcash-tech/zakura-node) - la segunda implementación de nodo, bifurcada de Zebra
* [Zaino](/zcash-tech/zaino) y [Zinder](/zcash-tech/zinder) - los indexadores que zcash.nix puede ejecutar junto a un nodo
* [nodos Lightwallet](/zcash-tech/lightwallet-nodes) - los servidores que consultan las billeteras ligeras
* [guía de migración: de zcashd a zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - migración desde el zcashd retirado

## ¿Dónde puedo aprender más?

* [zcash.nix en GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING y SECURITY
* [todas las opciones de NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [manual de NixOS: flakes y módulos](https://nixos.org/manual/nixos/stable/)
