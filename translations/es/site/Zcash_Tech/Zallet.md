<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zallet

Zallet es una billetera de nodo completo Zcash escrita en Rust. Reemplaza la billetera que antes estaba integrada en `zcashd`. Después de que `zcashd` llegara al fin de soporte el 18 de julio de 2026, en la altura de bloque 3417100, las tareas de consenso y billetera se dividieron: **Zebra** o **Zakura** validan la red, y **Zallet** guarda las claves, escanea notas y ofrece la JSON-RPC de billetera.

Zallet está actualmente en **beta**. Aún no se ha revisado por completo. Los cambios incompatibles pueden obligar a eliminar y volver a crear la billetera. No la uses como custodia de producción para grandes cantidades de ZEC sin leer las advertencias de seguridad en [El libro de Zallet](https://zcash.github.io/zallet/).

---

## En resumen

- Zallet es una **billetera RPC de nodo completo**, no una billetera ligera móvil ni un nodo de consenso.
- Reemplaza la parte de billetera de `zcashd`. La parte de nodo es [Zebra](/zcash-tech/zebra-full-node) o [Zakura](/zcash-tech/zakura-node).
- Está escrita en **Rust**, con licencia dual MIT / Apache-2.0 y mantenida en [zcash/zallet](https://github.com/zcash/zallet).
- Última versión publicada: **v0.1.0-beta.4** (2 de noviembre de 2026). Se basa en [NU7](NU7.md) y necesita `zebrad` **7.0.0 o posterior**.
- Lee los datos de la red a través de un backend, **zebra**: `ReadStateService` contra el directorio de estado de un `zebrad` en el mismo host, además de la JSON-RPC de Zebra. El backend Zaino se eliminó en v0.1.0-beta.4.
- Ofrece un subconjunto de JSON-RPC **compatible con zcashd**. Algunos métodos cambiaron y otros se omitieron intencionalmente.
- El material de claves siempre se cifra con **age**. El historial de transacciones, las direcciones y las claves de visualización se guardan sin cifrar en `wallet.db`.
- Incluye dos binarios en un archivo firmado: `zallet` (iniciador) y `zallet-zebra`. **Solo Linux** permite sincronizar una billetera: todavía no hay ningún backend de red para macOS ni Windows.
- `zallet backup` (nuevo en beta.4) crea una instantánea coherente de una billetera en ejecución o detenida.
- Documentación oficial: [El libro de Zallet](https://zcash.github.io/zallet/).

---

## Por qué existe Zallet

`zcashd` agrupaba en un mismo proceso un nodo de consenso derivado de Bitcoin Core y una billetera. Ese diseño ya no existe.

| Función | Stack anterior | Stack actual |
|------|-----------|---------------|
| Consenso / P2P | `zcashd` | Zebra (`zebrad`) o Zakura |
| Billetera / claves / saldos | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Indexador de cliente ligero | `lightwalletd` | Zaino o `lightwalletd` |

Separar la billetera del nodo significa que:

- Se puede cambiar el software del nodo (Zebra o Zakura) sin mover las claves.
- El escaneo de la billetera y la autoridad para gastar residen en un proceso que puede protegerse por separado.
- La semántica de RPC puede evolucionar hacia cuentas ZIP 32, direcciones unificadas y PCZT, en lugar de quedar congelada con las particularidades de `zcashd`.

Zallet es la billetera pensada para quienes antes usaban `zcashd` como billetera activa, backend de exchange, faucet o billetera para pagos de minado.

---

## Estado

Zallet está en **beta**. Zallet v0.1.0-beta.2 (28 de julio de 2026) figura como compatible con Ironwood en el [Zcashrastreador de billeteras del foro de la comunidad](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Ni ese rastreador ni el libro de Zallet mencionan NU7.

En la práctica, esto significa lo siguiente:

- Puede haber cambios incompatibles en cualquier beta. Quizá tengas que borrar el directorio de datos y empezar de nuevo.
- No se han portado todas las RPC de billetera de `zcashd`.
- La semántica de algunos métodos portados difiere de la de `zcashd`. Las integraciones deben consultar la [página sobre cambios semánticos](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Los crates siguen en desarrollo y aún no se han revisado por completo.
- Zallet **no** es una biblioteca Rust. No hay garantías si dependes de ella como tal.

Envía tus comentarios a los [GitHubproblemas](https://github.com/zcash/zallet/issues/new) o al canal `#wallet-dev` en [Zcash de I+D Discord](https://discord.gg/xpzPR53xtU).

Se planea una fase estable posterior, cuando esté disponible la superficie de RPC prevista. Entonces se espera que los clientes migren a los métodos de Zallet, incluidas las diferencias semánticas documentadas.

---

## Arquitectura

Zallet se divide en espacios de trabajo de Cargo para que cada backend de red pueda seguir su propio grafo de dependencias. Desde v0.1.0-beta.4, solo se distribuye el backend zebra.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Ambos binarios abren el mismo `wallet.db`. Hasta v0.1.0-beta.3 también había un backend `zallet-zaino`. Si tu `zallet.toml` indica `backend = "zaino"`, cámbialo por `backend = "zebra"`. La base de datos de la billetera no necesita migración y puedes eliminar la carpeta `zaino` antigua del directorio de datos.

El backend zebra lee directamente la base de datos de estado de `zebrad`, por lo que necesita un `zebrad` compilado con la función `indexer` y su directorio de estado **en el mismo host**. No hay una configuración compatible para conectar un Zallet en un contenedor con un `zebrad` en otro a través de la red, hasta que se publique un backend que funcione solo por red ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet es una **billetera de nodo completo**: necesita un nodo local que valide. No es un cliente ligero. Para billeteras ligeras y servidores de bloques compactos, consulta [Zaino](/zcash-tech/zaino) y [Nodos Lightwallet](/zcash-tech/lightwallet-nodes).

La stack de composición [Z3](https://github.com/ZcashFoundation/z3) de Zcash Foundation ejecuta Zebra + Zallet juntos, con Zaino independiente opcional para clientes ligeros externos. Sus imágenes fijadas son anteriores a NU7 y Zallet beta.4: consulta [Stack Z3](Z3_Stack.md) antes de usarla.

---

## Cuentas, direcciones y claves

Zallet se basa en cuentas ZIP 32, no en la única cuenta implícita de `zcashd`.

- Una billetera puede contener **varias frases mnemotécnicas BIP 39**. Cada frase es una raíz de gasto independiente, identificada por una **huella digital de semilla** (`zip32seedfp1…`).
- Las **cuentas** se derivan de una semilla con un índice de cuenta ZIP 32. Dentro de una misma instancia de Zallet también tienen un **UUID** local. La identidad portátil de una cuenta es `(seedfp, account index)`.
- Las direcciones son direcciones unificadas **ZIP 316**, generadas con `z_getaddressforaccount`. Una cuenta puede tener muchas direcciones diversificadas; las direcciones protegidas no se pueden vincular en la cadena.
- Las claves de gasto importadas (`z_importkey`) y las direcciones de solo lectura (`z_importaddress`) se convierten en cuentas UUID que no están respaldadas por ninguna frase mnemotécnica.
- Las claves de visualización se pueden exportar e importar (`z_exportviewingkey`, `z_importviewingkey`), incluidas las claves de visualización completas unificadas y las claves de visualización entrantes.

`getnewaddress` no está implementado. Usa `z_getnewaccount` y `z_getaddressforaccount`.

Si `keystore.require_backup` está activado (la forma migrada de `zcashd` `walletrequirebackup`), Zallet se niega a derivar nueva autoridad de gasto de una frase mnemotécnica cuya copia de seguridad no se haya confirmado.

---

## Cifrado y copias de seguridad

El material de claves **siempre** está cifrado. No hay un modo sin cifrar ni una RPC `encryptwallet`: ese método `zcashd` nunca contó con soporte completo.

- La configuración crea una identidad **age**. La ruta predeterminada es `{datadir}/encryption-identity.txt`.
- Las frases mnemotécnicas y las claves de gasto importadas se guardan cifradas con age en `wallet.db`.
- El resto de la base de datos **no** está cifrado. Si alguien obtiene el archivo, podrá leer el historial, las direcciones y las claves de visualización.
- La identidad puede protegerse con una frase de contraseña (`generate-encryption-identity -p`). Desbloquéala con la RPC `walletpassphrase` y bloquéala con `walletlock`.
- Si pierdes el archivo de identidad o su frase de contraseña, no podrás recuperar las claves de gasto. Haz copias de seguridad de la identidad y de cada frase mnemotécnica; guarda también por separado, cifrada, cualquier copia de `wallet.db` que conserves.

Copiar `wallet.db` manualmente mientras Zallet está en ejecución no es seguro: SQLite puede quedar dañada. Desde v0.1.0-beta.4, usa el comando [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Crea una instantánea coherente con las transacciones y cuya integridad se verifica, tanto si la billetera está en ejecución como detenida. Si indicas un directorio, asigna al archivo el nombre `zallet-wallet-backup-<UTC time>.db` y nunca sobrescribe un archivo existente. Si las escrituras constantes de la billetera (por ejemplo, durante la sincronización inicial) hacen que la copia se reinicie una y otra vez, el proceso se detiene con un error tras diez minutos. Inténtalo de nuevo más tarde o detén primero la billetera. La copia de seguridad **no** incluye el archivo de identidad age. Haz una copia de ese archivo y guárdala aparte de las copias de la base de datos, porque cualquiera que tenga ambos archivos puede descifrar las claves.

---

## JSON-RPC

Zallet implementa un subconjunto de las RPC de billetera de `zcashd` por HTTP con autenticación básica. Vincúlalo a la interfaz de loopback. Para uso remoto, utiliza un túnel cifrado. Existe `rpc.allow_insecure_remote_bind` y no es seguro.

Diferencias destacables con `zcashd`:

- Los campos de saldo de `getwalletinfo` están vacíos. Usa `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Las comisiones siguen **ZIP 317**. No hay `settxfee`.
- La creación de transacciones de gasto está migrando a **PCZT** (transacciones Zcash creadas parcialmente, ZIP 374). Las RPC PCZT llegaron durante la serie beta.
- Un **bloqueo global de sincronización** impide las RPC de saldo y gasto mientras la billetera se pone al día o se recupera de una reorganización (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Entre los métodos omitidos intencionalmente están `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` y `encryptwallet`. Las alternativas figuran en el libro de [Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Requisitos y problemas conocidos

Según la página del libro de [Zebra sobre Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Usa versiones compatibles.** Zallet 0.1.0-beta.3 lee el formato 28 de la base de datos, que escribe Zebra 6.x. Zebra 7.0.0 escribe el formato 29, por lo que el backend `zebra` de beta.3 no puede leer su estado (la guía de actualización de Zebra indica que el backend `zaino` no se ve afectado). NU7 necesita Zebra 7.0.0 o posterior, así que consulta las notas de lanzamiento de Zallet para saber qué versión de Zebra es compatible antes de actualizar cualquiera de los dos.
- **En el mismo equipo.** Zallet lee directamente el directorio de caché de zebrad, así que debe ejecutarse en el mismo equipo que zebrad. Un backend remoto solo es una propuesta ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Compilación del indexador.** zebrad debe compilarse con la función `indexer`. Los binarios de lanzamiento y las imágenes Docker publicadas no la incluyen. Sin ella, Zallet se inicia, pero lee un índice vacío de transacciones de gasto.
- **Mantén privado el indexador.** El servicio gRPC del indexador no tiene autenticación. Vincúlalo a loopback (el libro usa 127.0.0.1:8230 y la JSON-RPC, 127.0.0.1:8232).
- **Backends.** El libro dice que, a partir de la versión posterior a beta.3, Zebra será el único backend de red de Zallet. El backend Zaino que se describe a continuación corresponde a beta.3 y versiones anteriores.

---

## Primeros pasos

Las opciones de instalación oficiales (paquetes Debian, Docker y binarios de lanzamiento) están en la [guía de instalación](https://zcash.github.io/zallet/guide/installation/index.html). Los archivos de lanzamiento se llaman `zallet-v<version>-linux-<amd64|arm64>.tar.gz` e incluyen `zallet` y `zallet-zebra`. Las imágenes Docker se publican como `zodlinc/zallet`.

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

Apunta `[indexer]` al endpoint JSON-RPC local de `zebrad` con `validator_address`. Es obligatorio y no usa localhost de forma predeterminada. El backend zebra también necesita `[indexer.read_state_service]` y un `zebrad` 7.0.0 o posterior compilado con la función `indexer`, cuyo directorio de estado debe estar en el mismo host para que Zallet pueda leer directamente el estado de la red. `indexer.db_path` solo configuraba el backend Zaino eliminado; ahora se ignora y se muestra una advertencia.

Se pueden crear imágenes reproducibles con [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, almacén de imágenes de containerd y GNU Make).

---

## Migración desde zcashd

Conserva el directorio de datos de `zcashd` hasta que hayas confirmado los saldos y probado una restauración.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` solo está disponible en las compilaciones con la función `zcashd-import`. Para leer `wallet.dat` se necesita `db_dump` de **Berkeley DB 6.2**, la versión que usaba `zcashd`.

Instrucciones paso a paso para operadores: [Guía de migración: de zcashd a Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Relación de Zallet con otros programas

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Qué es | Billetera RPC de nodo completo | Servidor de billetera centrado en lo blindado | Billeteras para usuarios finales | Nodo de consenso | Indexador / reemplazo de lightwalletd |
| Reemplaza | Billetera de `zcashd` | No es un clon directo de `zcashd` | Aplicaciones móviles/de escritorio | Nodo de `zcashd` | `lightwalletd` |
| Necesita un nodo local | Sí | Sí (Zebra de forma predeterminada) | No (cliente ligero) | Es el nodo | Sí |
| Compatibilidad con RPC de zcashd | Diseñado como vía de compatibilidad | Solo un pequeño subconjunto elegido | N/A | Compatibilidad parcial / modo de compatibilidad con Zakura | API distinta |
| Modelo de custodia | El operador guarda las claves en `wallet.db` | Servidor recuperable mediante semilla | Claves en el dispositivo del usuario | Sin billetera | Sin claves |

Tanto Zallet como **zecd** pueden funcionar delante de Zebra. Elige Zallet si necesitas la interfaz de billetera de `z_*` y una vía de migración desde `wallet.dat`. Elige zecd si quieres un servidor centrado en lo blindado que explícitamente *no* sea un clon de `zcashd`.

Hay un producto de consumo independiente en [zallet.io](https://www.zallet.io/) que reutiliza el nombre. Esa aplicación no forma parte de este proyecto.

---

## Páginas relacionadas

- [Nodos completos](/zcash-tech/full-nodes) — Zebra, Zakura y el nodo `zcashd` retirado
- [Zebra completo](/zcash-tech/zebra-full-node) — el backend predeterminado que lee el nodo de Zallet
- [Zakura](/zcash-tech/zakura-node) — nodo alternativo de validación
- [Zaino](/zcash-tech/zaino) — indexador y servidor de cliente ligero (ya no es un backend de Zallet desde beta.4)
- [Stack Z3](Z3_Stack.md) — stack de composición de Zebra + Zallet
- [zecd](/zcash-tech/zecd) — otro diseño de servidor de billetera basado en librustzcash
- [ZcashSincronización de billeteras](/zcash-tech/zcash-wallet-syncing) — cómo las billeteras protegidas escanean la red
- [Claves de visualización](/zcash-tech/viewing-keys)

## Recursos

- [El libro de Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet en GitHub](https://github.com/zcash/zallet)
- [Versiones](https://github.com/zcash/zallet/releases) · [registro de cambios de v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Cambios semánticos de JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub guía de migración](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Guía de ZecHub Raspberry Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (stack de composición de Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash de I+D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
