<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zallet

Zallet es una billetera de Zcash con nodo completo, escrita en Rust. Sustituye a la billetera que antes estaba integrada en `zcashd`. Después de que `zcashd` llegara al fin del soporte el 18 de julio de 2026, en la altura de bloque 3417100, las funciones de consenso y billetera se separaron: **Zebra** o **Zakura** validan la red, y **Zallet** guarda las claves, escanea notas y ofrece la API JSON-RPC de la billetera.

Zallet está actualmente en **beta**. Aún no se ha revisado por completo. Los cambios incompatibles pueden exigir que se elimine y se vuelva a crear la billetera. No la uses como custodia de producción para grandes cantidades de ZEC sin leer las advertencias de seguridad en [El libro de Zallet](https://zcash.github.io/zallet/).

---

## En pocas palabras

- Zallet es una **billetera RPC de nodo completo**, no una billetera ligera móvil ni un nodo de consenso.
- Sustituye la parte de billetera de `zcashd`. La parte de nodo es [Zebra](/zcash-tech/zebra-full-node) o [Zakura](/zcash-tech/zakura-node).
- Está escrita en **Rust** y cuenta con doble licencia MIT / Apache-2.0; se mantiene en [zcash/zallet](https://github.com/zcash/zallet).
- Última versión publicada: **v0.1.0-beta.4** (2 de noviembre de 2026). Es compatible con [NU7](NU7.md) y requiere `zebrad` **7.0.0 o posterior**.
- Lee los datos de la red a través de un único backend, **zebra**: `ReadStateService` accede al directorio de estado de un `zebrad` en el mismo host, además de usar el JSON-RPC de Zebra. El backend de Zaino se eliminó en v0.1.0-beta.4.
- Ofrece un subconjunto de JSON-RPC **compatible con zcashd**. Algunos métodos cambiaron; otros se omitieron deliberadamente.
- El material de las claves siempre está cifrado con **age**. El historial de transacciones, las direcciones y las claves de visualización se guardan sin cifrar en `wallet.db`.
- Incluye dos binarios en un archivo firmado: `zallet` (iniciador) y `zallet-zebra`. **Solo Linux** permite sincronizar una billetera: todavía no hay un backend de red para macOS ni Windows.
- `zallet backup` (nuevo en beta.4) crea una instantánea coherente de una billetera en ejecución o detenida.
- Documentación oficial: [El libro de Zallet](https://zcash.github.io/zallet/).

---

## Por qué existe Zallet

`zcashd` incluía en un solo proceso un nodo de consenso derivado de Bitcoin Core y una billetera. Ese diseño ya no existe.

| Función | Pila anterior | Pila actual |
|------|-----------|---------------|
| Consenso / P2P | `zcashd` | Zebra (`zebrad`) o Zakura |
| Billetera / claves / saldos | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Indexador de cliente ligero | `lightwalletd` | Zaino o `lightwalletd` |

Separar la billetera del nodo permite:

- Cambiar el software del nodo (Zebra o Zakura) sin mover las claves.
- Mantener el escaneo de la billetera y la autoridad para gastar en un proceso que se puede proteger por separado.
- Evolucionar la semántica de RPC hacia ZIP 32, las direcciones unificadas y los PCZT, en lugar de mantenerla congelada con las peculiaridades de `zcashd`.

Zallet es la billetera destinada a operadores que antes usaban `zcashd` como billetera activa, backend de exchange, faucet o billetera para pagos de minado.

---

## Estado

Zallet está en **beta**.

En la práctica, esto significa que:

- En cualquier beta pueden introducirse cambios incompatibles. Es posible que tengas que eliminar el directorio de datos y empezar de nuevo.
- No se han migrado todos los RPC de billetera de `zcashd`.
- La semántica de algunos métodos migrados difiere de la de `zcashd`. Las integraciones deben consultar la [página sobre cambios semánticos](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Las crates siguen en desarrollo y aún no se han revisado por completo.
- Zallet **no** es una biblioteca de Rust. No hay garantías si dependes de ella como tal.

Envía tus comentarios a [GitHub issues](https://github.com/zcash/zallet/issues/new) o al canal `#wallet-dev` de [Zcash I+D Discord](https://discord.gg/xpzPR53xtU).

Se prevé una fase estable posterior, una vez que exista la interfaz RPC prevista. Entonces se espera que quienes la utilicen migren a los métodos de Zallet, incluidas las diferencias semánticas documentadas.

---

## Arquitectura

Zallet está dividido en varios espacios de trabajo de Cargo para que cada backend de red pueda seguir su propio grafo de dependencias. Desde v0.1.0-beta.4 solo se incluye el backend zebra.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Ambos binarios abren la misma `wallet.db`. Hasta v0.1.0-beta.3 también existía un backend `zallet-zaino`. Si tu archivo `zallet.toml` dice `backend = "zaino"`, cámbialo a `backend = "zebra"`. La base de datos de la billetera no necesita migración y puedes eliminar la antigua carpeta `zaino` del directorio de datos.

El backend zebra lee directamente la base de datos de estado de `zebrad`, así que requiere un `zebrad` compilado con la función `indexer` y su directorio de estado **en el mismo host**. No existe una configuración compatible en la que un Zallet en un contenedor se comunique por red con un `zebrad` en otro contenedor, hasta que se incorpore un backend que solo use la red ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Implementación habitual:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet es una **billetera de nodo completo**: espera un nodo validador local. No es un cliente ligero. Para billeteras ligeras y servidores de bloques compactos, consulta [Zaino](/zcash-tech/zaino) y [Nodos de lightwallet](/zcash-tech/lightwallet-nodes).

La pila de composición [Z3](https://github.com/ZcashFoundation/z3) de Zcash Foundation ejecuta juntos Zebra + Zallet, con Zaino independiente opcional para clientes ligeros externos. Sus imágenes fijadas son anteriores a NU7 y Zallet beta.4: consulta [Pila Z3](Z3_Stack.md) antes de usarla.

---

## Cuentas, direcciones y claves

Zallet se basa en cuentas ZIP 32, no en la única cuenta implícita de `zcashd`.

- Una billetera puede contener **varias frases mnemotécnicas BIP 39**. Cada frase es una raíz de gasto independiente, identificada por una **huella digital de semilla** (`zip32seedfp1…`).
- Las **cuentas** se derivan de una semilla mediante un índice de cuenta ZIP 32. Dentro de una instancia de Zallet también tienen un **UUID** local. La identidad portátil de una cuenta es `(seedfp, account index)`.
- Las direcciones son **direcciones unificadas ZIP 316**, generadas con `z_getaddressforaccount`. Una cuenta puede tener muchas direcciones diversificadas; las direcciones blindadas no se pueden vincular on-chain.
- Las claves de gasto importadas (`z_importkey`) y las direcciones de solo lectura (`z_importaddress`) se convierten en cuentas UUID que no están asociadas a ninguna frase mnemotécnica.
- Las claves de visualización se pueden exportar e importar (`z_exportviewingkey`, `z_importviewingkey`), incluidas las claves de visualización completas unificadas y las claves de visualización entrantes.

`getnewaddress` no está implementado. Usa `z_getnewaccount` y `z_getaddressforaccount`.

Si `keystore.require_backup` está activado (la forma migrada de `zcashd` de `walletrequirebackup`), Zallet se niega a derivar nueva autoridad para gastar a partir de una frase mnemotécnica cuya copia de seguridad no se haya confirmado.

---

## Cifrado y copias de seguridad

El material de las claves **siempre** está cifrado. No hay un modo sin cifrar ni un RPC de `encryptwallet`: ese método de `zcashd` nunca tuvo soporte completo.

- La configuración crea una identidad **age**; su ruta predeterminada es `{datadir}/encryption-identity.txt`.
- Las frases mnemotécnicas y las claves de gasto importadas se guardan como textos cifrados age en `wallet.db`.
- El resto de la base de datos **no** está cifrado. El historial, las direcciones y las claves de visualización se pueden leer si alguien obtiene el archivo.
- La identidad se puede proteger con una frase de contraseña (`generate-encryption-identity -p`). Desbloquéala con el RPC `walletpassphrase` y bloquéala con `walletlock`.
- Si pierdes el archivo de identidad o su frase de contraseña, no podrás recuperar las claves de gasto. Haz una copia de seguridad de la identidad, de cada frase mnemotécnica y, por separado y cifrada, de cualquier copia de `wallet.db` que conserves.

Copiar `wallet.db` manualmente mientras Zallet está en ejecución no es una copia de seguridad segura: SQLite puede quedar dañado. Desde v0.1.0-beta.4, usa el comando [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Crea una instantánea coherente con las transacciones y cuya integridad se ha verificado, tanto si la billetera está en ejecución como detenida. Si indicas un directorio, asigna al archivo el nombre `zallet-wallet-backup-<UTC time>.db` y nunca sobrescribe un archivo existente. Si las escrituras constantes de la billetera (por ejemplo, durante la sincronización inicial) hacen que se reinicie la copia, el proceso falla de forma explícita tras diez minutos: vuelve a intentarlo más tarde o detén primero la billetera. La copia de seguridad **no** incluye el archivo de identidad age. Haz una copia de seguridad de ese archivo y guárdalo aparte de las copias de seguridad de la base de datos, porque cualquiera que tenga ambos puede descifrar las claves.

---

## JSON-RPC

Zallet implementa un subconjunto de los RPC de billetera de `zcashd` a través de HTTP con autenticación básica. Vincúlalo a la interfaz de loopback. Para el acceso remoto, usa un túnel cifrado. `rpc.allow_insecure_remote_bind` existe y no es seguro.

Diferencias destacadas respecto a `zcashd`:

- Los campos de saldo de `getwalletinfo` están vacíos. Usa `z_getbalances`, `z_getbalanceforaccount` y `z_gettotalbalance`.
- Las comisiones siguen **ZIP 317**. No hay `settxfee`.
- La construcción de gastos está migrando a **PCZT** (transacciones Zcash parcialmente creadas, ZIP 374). Los RPC PCZT se incorporaron durante la serie beta.
- Un **bloqueo de sincronización** global bloquea los RPC de saldo y gasto mientras la billetera se pone al día o se recupera de una reorganización (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Entre los métodos omitidos deliberadamente están `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` y `encryptwallet`. Las alternativas se indican en [el libro de Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Requisitos y problemas conocidos

Según la página del libro de [Zebra sobre Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Usa versiones compatibles.** Zallet 0.1.0-beta.4 es compatible con NU7, y su backend `zebra` requiere zebrad 7.0.0 o posterior ([notas de la versión](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). Las versiones beta anteriores (0.1.0-beta.3) leen el formato de base de datos 28, que escribe Zebra 6.x, y no pueden leer el estado en formato 29 que escribe Zebra 7.0.0.
- **Usa la misma máquina.** Zallet lee directamente el directorio de caché de zebrad, así que debe ejecutarse en la misma máquina que zebrad. El backend remoto solo es una propuesta ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Compila el indexador.** zebrad debe compilarse con la función `indexer`. Los binarios publicados y las imágenes Docker publicadas no la incluyen. Sin ella, Zallet se inicia, pero lee un índice vacío de transacciones de gasto.
- **Mantén privado el indexador.** El servicio gRPC del indexador no tiene autenticación. Vincúlalo a loopback (el libro usa 127.0.0.1:8230 y JSON-RPC usa 127.0.0.1:8232).
- **Backends.** Desde 0.1.0-beta.4, Zebra es el único backend de red de Zallet. Se eliminó el backend Zaino.

---

## Primeros pasos

Las opciones oficiales de instalación (paquetes de Debian, Docker y binarios de lanzamiento) están en la [guía de instalación](https://zcash.github.io/zallet/guide/installation/index.html). Los archivos de lanzamiento se llaman `zallet-v<version>-linux-<amd64|arm64>.tar.gz` e incluyen `zallet` y `zallet-zebra`. Las imágenes Docker se publican como `zodlinc/zallet`.

Flujo mínimo para crear una billetera:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

Configura `[indexer]` para que se conecte al endpoint JSON-RPC local de `zebrad` mediante `validator_address`. Es obligatorio y no tiene localhost como valor predeterminado. El backend zebra también necesita `[indexer.read_state_service]` y un `zebrad` 7.0.0 o posterior, compilado con la función `indexer` y con su directorio de estado en el mismo host, para que Zallet pueda leer directamente el estado de la red. `indexer.db_path` solo configuraba el backend Zaino, que se eliminó; ahora se ignora y se muestra una advertencia.

Se pueden compilar imágenes reproducibles con [StageX](https://codeberg.org/stagex/stagex/) (Docker 25 o posterior, almacén de imágenes containerd y GNU Make).

---

## Migración desde zcashd

Conserva el antiguo directorio de datos de `zcashd` hasta que hayas confirmado los saldos y probado una restauración.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` solo está disponible en compilaciones con la función `zcashd-import`. Para leer `wallet.dat` se necesita `db_dump` de **Berkeley DB 6.2**, la versión que usaba `zcashd`.

Notas paso a paso para operadores: [Guía de migración: de zcashd a Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Cómo se relaciona Zallet con otros programas

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Qué es | Billetera RPC de nodo completo | Servidor de billetera centrado en blindados | Billeteras para usuarios finales | Nodo de consenso | Indexador / reemplazo de lightwalletd |
| Qué sustituye | Billetera de `zcashd` | No es un clon directo de `zcashd` | Aplicaciones móviles/de escritorio | Nodo `zcashd` | `lightwalletd` |
| Requiere un nodo local | Sí | Sí (Zebra de forma predeterminada) | No (cliente ligero) | Es el nodo | Sí |
| Compatibilidad RPC de zcashd | Diseñada como vía de compatibilidad | Solo un subconjunto reducido y seleccionado | No aplica | Modo de compatibilidad parcial / Zakura | API diferente |
| Modelo de custodia | El operador guarda las claves en `wallet.db` | Servidor recuperable mediante semilla | Claves en el dispositivo del usuario | Sin billetera | Sin claves |

Tanto Zallet como **zecd** pueden situarse delante de Zebra. Elige Zallet si necesitas la interfaz de billetera de `z_*` y una vía de migración desde `wallet.dat`. Elige zecd si quieres un servidor centrado en blindados que explícitamente *no* sea un clon de `zcashd`.

---

## Páginas relacionadas

- [Nodos completos](/zcash-tech/full-nodes) — Zebra, Zakura y el nodo `zcashd` retirado
- [Zebra completo](/zcash-tech/zebra-full-node) — el backend predeterminado que lee el nodo de Zallet
- [Zakura nodo](/zcash-tech/zakura-node) — nodo validador alternativo
- [Zaino](/zcash-tech/zaino) — indexador y servidor de cliente ligero (desde beta.4 ya no es un backend de Zallet)
- [Pila Z3](Z3_Stack.md) — pila de composición Zebra + Zallet
- [zecd](/zcash-tech/zecd) — otro diseño de servidor de billetera basado en librustzcash
- [ZcashSincronización de billeteras](/zcash-tech/zcash-wallet-syncing) — cómo las billeteras blindadas escanean la red
- [Claves de visualización](/zcash-tech/viewing-keys)

## Recursos

- [El libro de Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet en GitHub](https://github.com/zcash/zallet)
- [Versiones](https://github.com/zcash/zallet/releases) · [Registro de cambios de v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Cambios semánticos de JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHubguía de migración](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub guía para Raspberry Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (pila de composición Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash I+D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
