<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Thus Spoke Zakura (THS) — Desarrollo local con Regtest

Thus Spoke Zakura (`ths`) es un entorno desechable de Zcash **Regtest** que ejecuta Zakura, lightwalletd y un panel respaldado por una billetera. Es la forma más rápida de probar billeteras, aplicaciones y el comportamiento del protocolo (incluido NU7) en tu propio equipo.

La **v0.5.0** (25 de noviembre de 2026) establece el entorno de ejecución nativo como opción predeterminada y añade controles flexibles de minado, una altura de activación configurable para NU7, nuevas herramientas de CLI y la integración de pruebas de Node.js.

> **Advertencia**: Solo para Regtest. Las monedas de prueba no tienen valor y las claves de desarrollo son públicas. Nunca envíes fondos reales a una dirección generada por este entorno.

---

## Inicio rápido

En macOS 12 o posterior, o en Linux con glibc 2.35 o posterior (Intel o ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

El inicio puede tardar unos minutos. Cuando `ths` indique que la instancia está lista, se abrirá el panel. Mantén la terminal abierta mientras lo usas.

La cuenta 1 empieza con 5 Ironwood ZEC. Usa el panel o la CLI para financiar otras cuentas y enviar pagos.

---

## Controles de minado

La v0.5.0 añade varias formas de controlar la producción de bloques:

| Modo | Comando | Caso de uso |
|------|---------|----------|
| Manual | Predeterminado o `--no-auto-mine` | Control preciso de cuándo se producen los bloques |
| Intervalo fijo | `ths start --block-time <SECONDS>` | Simular tiempos de bloque constantes |
| Activado por el mempool | `ths start --mine-on-mempool` | Minar en cuanto aparece una transacción |
| Desactivar el minado automático | `--no-auto-mine` | Control manual completo |

Ejemplo de un intervalo de bloque de 10 segundos:

```bash
ths start --block-time 10
```

---

## Activación configurable de NU7

Puedes elegir la altura del bloque en la que se activa NU7:

```bash
ths start --nu7-height 100
```

La altura elegida aparece en la página Red del panel. Esto resulta útil para probar el comportamiento de la billetera y del protocolo antes y después de la activación de NU7 en una red privada.

---

## Consultas RPC

Consulta directamente el nodo Zakura:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (o `--env`) muestra las direcciones de la API local, RPC de Zakura y lightwalletd de la instancia en ejecución.

---

## Otros comandos útiles de CLI

- `ths completions` — generar autocompletado para el shell
- `ths wallet send --to-address <ADDRESS>` — enviar a una dirección externa
- `ths wallet quote` — obtener una cotización de pago
- `ths reorg --depth 3` / `ths rollback --depth 3` — probar reorganizaciones de la red

---

## Pruebas de Node.js

El paquete `@zcashlabs/thsjs` (disponible desde el código fuente) permite iniciar y detener redes THS aisladas desde pruebas de Node.js. Resulta útil para pruebas de integración automatizadas que necesitan una red Regtest limpia.

Consulta el repositorio para ver detalles de uso: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Alternativa de Docker

El entorno de ejecución nativo es la opción predeterminada en la v0.5.0. Para usar Docker en su lugar:

```bash
ths start --docker
```

---

## Relacionado

- [Zakura Nodo](/zcash-tech/zakura-node)
- [Thus Spoke Zakura en Akash](/guides/thus-spoke-zakura-akash) (implementación en la nube)
- [Zcash RPC e indexación del nodo](/guides/zcash-node-rpc-and-indexing)
- Libro y documentación oficiales: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Sitio web: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
