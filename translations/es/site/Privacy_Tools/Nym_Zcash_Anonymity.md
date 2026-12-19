<a href="https://github.com/ZecHub/zechub/edit/main/site/Privacy_Tools/Nym_Zcash_Anonymity.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Anonimato de Mixnet para Zcash

Los pools blindados de Zcash ocultan los importes, los remitentes y los destinatarios en la cadena. No ocultan la ruta de red entre una billetera y el servidor lightwallet. La mixnet de Nym añade esa protección que faltaba en la capa de red. Según el anuncio de Nym, la integración está activa en billeteras de producción (Zingo, Zkool).

> **Fuente:** [Cómo Nym añade anonimato a las billeteras de Zcash](https://nym.com/blog/zcash-mixnet-anonymity) (Nym, 13 October 2026).

## Qué se protege

Nym divide los paquetes de transacción (normalmente de 7–15 KB de datos de gasto y pruebas ZK) en paquetes Sphinx y los enruta a través de la mixnet. Esto:

- Oculta la IP del remitente al servidor lightwallet
- Mezcla el tráfico con el de otros usuarios de Nym
- Proporciona aproximadamente 17 bits de entropía con la configuración predeterminada, con un conjunto de anonimato citado de más de 100,000 usuarios

Los pagos y las solicitudes de precios en Zingo v7 siguen esta ruta de forma predeterminada.

## Qué no se protege

La sincronización de la cadena, las consultas de nullifiers, la obtención de transacciones y el tráfico de la mempool usan actualmente la conexión normal al indexador. Los metadatos del dispositivo o de la aplicación que quedan fuera de los paquetes mezclados también están fuera del alcance de Nym.

Si tu modelo de amenazas requiere ocultar el tráfico de sincronización, combina una billetera con mixnet nativa con NymVPN a nivel de sistema. Consulta [Nym VPN](/guides/nym-vpn).

## Billeteras

| Billetera | Estado | Notas |
| --- | --- | --- |
| Zingo v7 | Activa, predeterminada | `makers run-cli` incluye `nym-proxy`. La sesión comienza sin conexión; `--online`, `--remember-online` o `--server` otorga el consentimiento. |
| Zkool | Activa | Integración nativa con mixnet. |
| Otras | Mediante NymVPN | Enruta la billetera mediante el modo Mixnet a nivel de sistema. |

Los detalles de configuración de la ruta a nivel de billetera están en [Enruta el tráfico de la billetera Zcash a través de la mixnet de Nym](/guides/nym-mixnet-wallet-setup).

## Compromisos de velocidad

| Ruta | Retraso relativo | Mezcla | Nota |
| --- | --- | --- | --- |
| Clearnet | 1× | Ninguna | Baselínea |
| Tor | ~3.7× | Ninguna (flujos FIFO) | Un adversario global todavía puede correlacionar el tráfico |
| mixnet Nym | ~12.5× (~3.4 s por difusión) | Sí | La más lenta, con la protección más sólida |

El crecimiento de la base compartida de usuarios de Nym aumenta el anonimato de forma más eficaz que añadir retraso adicional.

## Higiene de la capa de aplicación: nym-swizzle-zcash

La protección de la capa de red no es suficiente. Incluso con una mixnet o VPN perfecta, un servidor lightwallet todavía puede vincular sesiones observando patrones de la capa de aplicación:

- Encadenamiento del punto de reanudación: los clientes reanudan la sincronización exactamente desde `previous end + 1`, por lo que el servidor puede encadenar sesiones solo por la altura del bloque.
- Sincronizar y luego enviar: las billeteras sincronizan justo antes de difundir, lo que permite al servidor atribuir una transacción a la sesión de sincronización anterior.

El crate [6](https://nym.com/docs/developers/swizzle/zcash) implementa una política de higiene específica para Zcash que aborda ambos problemas. Agrupa las primitivas generales de `nym-swizzle` en una política consciente de la cadena para clientes ligeros.

### Rangos de sincronización cuantizados

Las solicitudes se amplían a una cuadrícula común a toda la red, con celdas de un día. El inicio se redondea hacia abajo y el final, hacia arriba. Los rangos son deterministas, ascendentes y disjuntos. Las comprobaciones de reorganización se mantienen dentro del rango ampliado para que no se revele el punto de reanudación exacto. El anonimato proviene de las colisiones (muchas billeteras emiten los mismos límites), no del ruido.

### Difusiones desacopladas

El envío de transacciones se retrasa según una distribución exponencial (media de 144 bloques ≈ 3 horas, límite de 576 bloques ≈ 12 horas) que coincide con la programación de transferencias de ZIP 318. Los retrasos superan la duración típica de los procesos, por lo que las programaciones se conservan. La transacción se construye solo en el momento del envío, usando una punta de cadena reciente. La sincronización y la difusión deben usar servidores diferentes.

El crate expone los traits `BlockSource` y `TxBroadcaster`, compila para `wasm32-unknown-unknown` y no tiene una pila de red propia. Consulta [Documentación de Nym](https://nym.com/docs/developers/swizzle/zcash) para ver la API completa y ejemplos.

## Fuentes

- [Cómo Nym añade anonimato a las carteras de Zcash](https://nym.com/blog/zcash-mixnet-anonymity) — Nym, 13 October 2026
- [nym-swizzle-zcash: Política de higiene para clientes ligeros de Zcash](https://nym.com/docs/developers/swizzle/zcash) — Documentación de Nym
- [Zingo + Nym](https://zingolabs.org/zingo/blog/zingo-nym/) — Zingo Labs
- [Enruta el tráfico de la billetera Zcash a través de la mixnet de Nym](/guides/nym-mixnet-wallet-setup) — ZecHub
- [VPN de Nym](/guides/nym-vpn) — ZecHub