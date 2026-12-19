<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet es una cartera de Zcash de nodo completo, escrita en Rust. Es el reemplazo de la cartera que solía estar integrada en `zcashd`. Después de que `zcashd` llegara a su detención por fin de soporte el 18 de julio de 2026, en la altura de bloque 3417100, las funciones de consenso y de cartera se separaron: **Zebra** o **Zakura** validan la cadena, y **Zallet** conserva las claves, escanea las notas y expone la API JSON-RPC de la cartera.

Zallet está actualmente en **beta**. No se ha revisado por completo. Los cambios incompatibles pueden requerir eliminar y volver a crear la cartera. No la consideres una solución de custodia de producción para grandes cantidades de ZEC sin leer las advertencias de seguridad en [El libro de Zallet](https://zcash.github.io/zallet/).

---

## En resumen

- Zallet es una **cartera RPC de nodo completo**, no una cartera móvil ligera ni un nodo de consenso.
- Reemplaza la parte de cartera de `zcashd`. La parte de nodo es [Zebra](/zcash-tech/zebra-full-node) o [Zakura](/zcash-tech/zakura-node).
- Escrita en **Rust**, con licencia dual MIT / Apache-2.0, mantenida en [zcash/zallet](https://github.com/zcash/zallet).
- Última versión publicada: **v0.1.0-beta.4** (2 de noviembre de 2026). Sigue a [NU7](NU7.md) y necesita `zebrad` **7.0.0 o posterior**.
- Lee los datos de la cadena a través de un backend, **zebra**: `ReadStateService` contra el directorio de estado de un `zebrad` en el mismo host, además de la API JSON-RPC de Zebra. El backend Zaino se eliminó en v0.1.0-beta.4.
- Expone un subconjunto de **JSON-RPC compatible con zcashd**. Algunos métodos cambiaron; otros se omitieron intencionalmente.
- El material de claves siempre se cifra con **age**. El historial de transacciones, las direcciones y las claves de visualización se guardan sin cifrar en `wallet.db`.
- Incluye dos binarios en un solo archivo firmado: `zallet` (lanzador) y `zallet-zebra`. **Solo Linux** permite sincronizar una cartera: todavía no se ejecuta ningún backend de cadena en macOS ni en Windows.
- `zallet backup` (nuevo en beta.4) toma una instantánea coherente de una cartera en ejecución o detenida.
- Documentación oficial: [El libro de Zallet](https://zcash.github.io/zallet/).

---

## Por qué existe Zallet

`zcashd` incluía en un mismo proceso un nodo de consenso derivado de Bitcoin Core y una cartera. Ese diseño ya no existe.

| Función | Pila anterior | Pila actual |
|------|-----------|---------------|
| Consenso / P2P | `zcashd` | Zebra (`zebrad`) o Zakura |
| Cartera / claves / saldos | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Indexador de cliente ligero | `lightwalletd` | Zaino o `lightwalletd` |

Separar la cartera del nodo significa que:

- Se puede cambiar el software del nodo (Zebra frente a Zakura) sin mover las claves.
- El escaneo de la cartera y la autoridad para gastar residen en un proceso que se puede proteger por separado.
- La semántica de RPC puede evolucionar hacia las 32 cuentas de ZIP, las Direcciones Unificadas y los PCZTs, en lugar de quedar congelada en las peculiaridades de `zcashd`.

Zallet es la cartera destinada a los operadores que antes usaban `zcashd` como cartera caliente, backend de exchange, grifo o cartera para los pagos de minería.

---
## Estado

Zallet está en **beta**. Zallet v0.1.0-beta.2 (July 28, 2026) aparece como compatible con Ironwood en [Rastreador de billeteras del foro de la comunidad de Zcash](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Ni ese rastreador ni el libro Zallet mencionan NU7.

Qué significa esto en la práctica:

- En cualquier beta pueden introducirse cambios incompatibles. Puede que tengas que eliminar el directorio de datos y empezar de nuevo.
- No se han portado todos los RPC de cartera de `zcashd`.
- La semántica de algunos métodos portados difiere de la de `zcashd`. Las integraciones deben consultar [página de semántica alterada](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Los crates están en desarrollo y no se han revisado por completo.
- Zallet **no** es una biblioteca Rust. No hay garantías si dependes de ella como tal.

Envía tus comentarios a [Problemas de GitHub](https://github.com/zcash/zallet/issues/new) o al canal `#wallet-dev` en [Discord de I+D de Zcash](https://discord.gg/xpzPR53xtU).

Se prevé una fase estable posterior, una vez que exista la superficie RPC prevista. Entonces se espera que los consumidores migren a los métodos de Zallet, incluidas las diferencias semánticas documentadas.

---

## Arquitectura

Zallet está dividido en varios espacios de trabajo de Cargo para que cada backend de cadena pueda seguir su propio grafo de dependencias. Desde v0.1.0-beta.4 solo se distribuye el backend zebra.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Ambos binarios abren el mismo `wallet.db`. Hasta v0.1.0-beta.3 también había un backend `zallet-zaino`. Si tu `zallet.toml` dice `backend = "zaino"`, cámbialo a `backend = "zebra"`. La base de datos de la cartera no necesita migración, y se puede eliminar la antigua carpeta `zaino` del directorio de datos.

El backend zebra lee directamente la base de datos de estado de `zebrad`, por lo que necesita un `zebrad` compilado con la función `indexer` y su directorio de estado **en el mismo host**. No hay una configuración compatible para que un Zallet en un contenedor se comunique a través de la red con un `zebrad` en otro, hasta que se incorpore un backend que solo use la red ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Implementación típica:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet es una **cartera de nodo completo**: espera un nodo validador local. No es un cliente ligero. Para carteras ligeras y servidores de bloques compactos, consulta [Zaino](/zcash-tech/zaino) y [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes).

La pila de composición [Z3](https://github.com/ZcashFoundation/z3) de Zcash Foundation ejecuta Zebra + Zallet conjuntamente, con Zaino independiente opcional para clientes ligeros externos. Sus imágenes fijadas son anteriores a NU7 y a la beta.4 de Zallet: consulta [Pila Z3](Z3_Stack.md) antes de usarla.

---

## Cuentas, direcciones y claves

Zallet está diseñado en torno a ZIP 32 cuentas, no a la única cuenta implícita de `zcashd`.

- Una cartera puede contener **varias frases mnemotécnicas BIP 39**. Cada frase mnemotécnica es una raíz de gasto independiente, identificada por una **huella digital de semilla** (`zip32seedfp1…`).
- Las **cuentas** se derivan de una semilla con un índice de cuenta ZIP 32. Dentro de una misma instancia de Zallet también tienen un **UUID** local. La identidad portátil de una cuenta es `(seedfp, account index)`.
- Las direcciones son **direcciones unificadas ZIP 316**, generadas con `z_getaddressforaccount`. Una cuenta puede tener muchas direcciones diversificadas; los receptores protegidos no se pueden vincular en la cadena.
- Las claves de gasto importadas (`z_importkey`) y las direcciones de solo observación (`z_importaddress`) se convierten en cuentas con UUID que no están cubiertas por ninguna frase mnemotécnica.
- Las claves de visualización se pueden exportar e importar (`z_exportviewingkey`, `z_importviewingkey`), incluidas las claves unificadas completas de visualización y las claves de visualización entrantes.

`getnewaddress` no está implementado. Usa `z_getnewaccount` y `z_getaddressforaccount`.

Si `keystore.require_backup` está activado (la forma migrada de `zcashd`’s `walletrequirebackup`), Zallet se niega a derivar nueva autoridad de gasto a partir de una frase mnemotécnica cuya copia de seguridad no se haya confirmado.

---
## Cifrado y copias de seguridad

El material de las claves está **siempre** cifrado. No existe un modo sin cifrado ni un RPC `encryptwallet`: ese método `zcashd` nunca tuvo compatibilidad completa.

- La configuración crea una identidad de **age**, con la ruta predeterminada `{datadir}/encryption-identity.txt`.
- Las frases mnemotécnicas y las claves de gasto importadas se almacenan como textos cifrados de age en `wallet.db`.
- El resto de la base de datos **no** está cifrado. El historial, las direcciones y las claves de visualización se pueden leer si alguien obtiene el archivo.
- La identidad se puede proteger con una frase de contraseña (`generate-encryption-identity -p`). Se desbloquea con el RPC `walletpassphrase` y se bloquea con `walletlock`.
- Si se pierde el archivo de identidad o su frase de contraseña, las claves de gasto no se pueden recuperar. Haz copias de seguridad de la identidad, de cada frase mnemotécnica y, por separado y cifrada, de cualquier copia de `wallet.db` que conserves.

Copiar `wallet.db` manualmente mientras Zallet está en ejecución no es una copia de seguridad segura: SQLite puede quedar dañado. Desde la versión v0.1.0-beta.4, usa [61 command](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Escribe una instantánea coherente con las transacciones y con la integridad verificada de una billetera en ejecución o detenida. Si se le da un directorio, asigna al archivo el nombre `zallet-wallet-backup-<UTC time>.db` y nunca sobrescribe un archivo existente. Si las escrituras constantes en la billetera (por ejemplo, durante la sincronización inicial) hacen que la copia se reinicie continuamente, cancela la operación de forma explícita después de diez minutos: vuelve a intentarlo más tarde o detén primero la billetera. La copia de seguridad **no** incluye el archivo de identidad de age. Haz una copia de seguridad de ese archivo una sola vez y guárdala aparte de las copias de seguridad de la base de datos, porque quien tenga ambos puede descifrar las claves.

---

## JSON-RPC

Zallet implementa un subconjunto de los RPC de billetera de `zcashd` a través de HTTP con autenticación básica. Vincúlalo a la interfaz de loopback. El acceso remoto debe realizarse mediante un túnel cifrado. Existe `rpc.allow_insecure_remote_bind` y no es seguro.

Diferencias destacadas con respecto a `zcashd`:

- Los campos de saldo en `getwalletinfo` están vacíos. Usa `z_getbalances`, `z_getbalanceforaccount` y `z_gettotalbalance`.
- Las comisiones siguen **ZIP 317**. No hay ningún `settxfee`.
- La construcción de gastos se está trasladando a los **PCZTs** (transacciones parcialmente creadas, Zcash; ZIP 374). Los RPC PCZT se incorporaron en la serie beta.
- Un **bloqueo de sincronización** global bloquea los RPC de saldo y de gasto mientras la billetera se pone al día o se recupera de una reorganización (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Entre los métodos omitidos intencionalmente están `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` y `encryptwallet`. Los reemplazos se enumeran en [Libro de Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---
## Requisitos y problemas conocidos

Según [Página del libro de Zebra sobre Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Haga coincidir las versiones.** Zallet 0.1.0-beta.3 lee el formato 28 de la base de datos, que escribe Zebra 6.x. Zebra 7.0.0 escribe el formato 29, por lo que el backend `zebra` de beta.3 no puede leer su estado (la guía de actualización de Zebra dice que el backend `zaino` no se ve afectado). NU7 necesita Zebra 7.0.0 o posterior, así que consulte las notas de la versión de Zallet para saber qué versión de Zebra se admite antes de actualizar cualquiera de los dos.
- **En la misma máquina.** Zallet lee directamente el directorio de caché de zebrad, así que debe ejecutarse en la misma máquina que zebrad. Un backend remoto es solo una propuesta ([incidencia 899 de zcash/wallet](https://github.com/zcash/wallet/issues/899)).
- **Compilación del indexador.** zebrad debe compilarse con la característica `indexer`. Los binarios de las versiones y las imágenes publicadas de Docker no la incluyen. Sin ella, Zallet se inicia, pero lee un índice de transacciones de gasto vacío.
- **Mantenga el indexador privado.** El servicio gRPC del indexador no tiene autenticación. Vincúlelo a la interfaz loopback (el libro usa 127.0.0.1:8230, con JSON-RPC en 127.0.0.1:8232).
- **Backends.** El libro indica que, desde la versión posterior a beta.3, Zebra es el único backend de cadena de Zallet. El backend Zaino que se describe a continuación se aplica a beta.3 y versiones anteriores.

---

## Primeros pasos

Las opciones oficiales de instalación (paquetes Debian, Docker, binarios de las versiones) están en [guía de instalación](https://zcash.github.io/zallet/guide/installation/index.html). Los archivos de las versiones se llaman `zallet-v<version>-linux-<amd64|arm64>.tar.gz` y contienen `zallet` y `zallet-zebra`. Las imágenes de Docker se publican como `zodlinc/zallet`.

Flujo mínimo para una cartera nueva:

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

Configure `[indexer]` para que apunte al endpoint JSON-RPC local de `zebrad` mediante `validator_address`. Es obligatorio y no tiene localhost como valor predeterminado. El backend de zebra también necesita `[indexer.read_state_service]` y un `zebrad` 7.0.0 o posterior, compilado con la característica `indexer`, cuyo directorio de estado esté en el mismo host, para que Zallet pueda leer directamente el estado de la cadena. `indexer.db_path` solo configuraba el backend Zaino, que se eliminó; ahora se ignora con una advertencia.

Se pueden compilar imágenes reproducibles con [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, almacén de imágenes de containerd, GNU Make).

---

## Migrar desde zcashd

Conserve el directorio de datos de `zcashd` anterior hasta haber confirmado los saldos y probado una restauración.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` solo está en compilaciones con la característica `zcashd-import`. Para leer `wallet.dat` se necesita `db_dump` de **Berkeley DB 6.2**, la versión que usaba `zcashd`.

Notas operativas paso a paso: [Guía de migración: de zcashd a Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---
## Cómo se relaciona Zallet con otro software

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Qué es | Billetera RPC de nodo completo | Servidor de billetera con prioridad en las transacciones blindadas | Billeteras para usuarios finales | Nodo de consenso | Indexador / reemplazo de lightwalletd |
| Reemplaza | Billetera `zcashd` | No es un clon `zcashd` que pueda sustituirlo directamente | Aplicaciones móviles/de escritorio | Nodo `zcashd` | `lightwalletd` |
| Necesita un nodo local | Sí | Sí (Zebra de forma predeterminada) | No (cliente ligero) | *Es* el nodo | Sí |
| Compatibilidad con RPC de zcashd | Diseñado como vía de compatibilidad | Solo un subconjunto reducido y seleccionado | N/A | Compatibilidad parcial / modo de compatibilidad con Zakura | API diferente |
| Modelo de custodia | El operador guarda las claves en `wallet.db` | Servidor recuperable mediante la semilla | Claves en el dispositivo del usuario | Sin billetera | Sin claves |

Tanto Zallet como **zecd** pueden situarse delante de Zebra. Elige Zallet cuando necesites la interfaz de billetera de `z_*` y una vía de migración desde `wallet.dat`. Elige zecd cuando quieras un servidor de billetera con prioridad en las transacciones blindadas que explícitamente *no* sea un clon de `zcashd`.

Hay un producto de consumo independiente en [zallet.io](https://www.zallet.io/) que reutiliza el nombre. Esa aplicación no es este proyecto.

---

## Páginas relacionadas

- [Nodos completos](/zcash-tech/full-nodes) — Zebra, Zakura y el nodo `zcashd` retirado
- [Nodo completo de Zebra](/zcash-tech/zebra-full-node) — las lecturas del backend predeterminado de Zallet del nodo
- [Nodo Zakura](/zcash-tech/zakura-node) — nodo de validación alternativo
- [Zaino](/zcash-tech/zaino) — indexador y servidor de cliente ligero (ya no es un backend de Zallet desde beta.4)
- [Pila Z3](Z3_Stack.md) — conjunto de Compose de Zebra + Zallet
- [zecd](/zcash-tech/zecd) — otro diseño de servidor de billetera en librustzcash
- [Sincronización de la billetera Zcash](/zcash-tech/zcash-wallet-syncing) — cómo las billeteras blindadas escanean la cadena
- [Claves de visualización](/zcash-tech/viewing-keys)

## Recursos

- [El libro de Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet en GitHub](https://github.com/zcash/zallet)
- [Versiones](https://github.com/zcash/zallet/releases) · [Registro de cambios de v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Semántica de JSON-RPC alterada](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [Guía de migración de ZecHub](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Guía de ZecHub para Raspberry Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (pila de composición de Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Discord de I+D de Zcash](https://discord.gg/xpzPR53xtU) — `#wallet-dev`