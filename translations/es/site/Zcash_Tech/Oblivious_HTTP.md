# Oblivious HTTP (OHTTP) en billeteras Zcash

Oblivious HTTP (OHTTP) es un estándar IETF ([RFC 9458](https://www.rfc-editor.org/rfc/rfc9458.html)) para enviar una solicitud a través de un relay, de modo que ninguna parte pueda saber a la vez quién eres y qué solicitaste. ZODL lo usa para ocultar tu dirección IP a los servidores desde los que se sincroniza tu billetera. En Android es la conexión predeterminada desde ZODL 3.20.0 (noviembre de 2026).

## En resumen

* Un servidor de billetera ligera no puede leer tus transacciones blindadas, pero sí ve tu dirección IP y cuándo tienes actividad (consulta [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes)). OHTTP elimina la dirección IP de esa información.
* Tu billetera cifra cada solicitud para el **gateway** y la envía a través de un **relay**. El relay ve tu IP, pero no puede leer la solicitud. El gateway lee la solicitud, pero solo ve la dirección del relay.
* Tu privacidad depende de que los operadores del relay y del gateway no combinen sus registros. El diseño de ZODL hace que los relays estén a cargo de operadores independientes y, desde la versión 3.22.0, la aplicación solo muestra que Private está activo si todos los relays que podría usar figuran en su lista de operadores independientes.
* En ZODL para Android, **Private** (OHTTP) es el modo de conexión predeterminado. **Public** y **Manual** son las alternativas, y Tor sigue disponible.
* Cubre las solicitudes que la billetera envía a sus propios servidores, los tipos de cambio, los swaps y las llamadas a la API de Flexa. No cubre los servidores personalizados, las páginas web ni las imágenes de Flexa, ni los enlaces que abras.

## Por qué la necesita una billetera ligera

Una billetera ligera solicita a un servidor bloques compactos, estados del árbol e información sobre tarifas, y le entrega las transacciones terminadas para que las difunda. Tus claves permanecen en tu dispositivo y el servidor no puede leer los importes blindados ni los memos. Lo que sí puede averiguar fácilmente es tu dirección IP y cuándo tienes actividad. El [Zcashmodelo de amenazas de la aplicación de billetera](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html) identifica la dirección IP como el dato que «podría revelar la identidad real del usuario».

Hasta ahora, la principal forma de ocultarla era Tor. OHTTP es una segunda opción, integrada en la conexión de la propia billetera.

## Cómo funciona

La configuración de ZODL con OHTTP consta de tres saltos:

```
Wallet  →  Relay (one of several independent operators)  →  OHTTP gateway (ZODL)  →  lightwalletd → Zebra
```

Desde ZODL para Android 3.22.0 (30 de noviembre), cada solicitud pasa por uno de varios relays independientes, seleccionados mediante ponderaciones que ZODL firma. La lista de relays considerados independientes proviene de la configuración compartida de la aplicación de ZODL (app-config 1.2.0, la misma lista que usa la aplicación para iOS), en lugar de estar integrada en la aplicación. Si falta esa lista o tiene un formato incorrecto, la aplicación no considera independiente a ningún relay y no ofrece Private.

1. La billetera obtiene la configuración de claves públicas del gateway y verifica su firma (un sobre firmado con Ed25519, integrado en la aplicación). La obtiene a través del relay y, como alternativa, recurre a una consulta DNS-over-HTTPS.
2. Codifica la solicitud como Binary HTTP ([RFC 9292](https://www.rfc-editor.org/rfc/rfc9292.html)) y la sella con HPKE ([RFC 9180](https://www.rfc-editor.org/rfc/rfc9180.html)) usando la clave del gateway.
3. El relay reenvía la solicitud sellada sin modificarla y elimina los encabezados que podrían identificar al cliente.
4. El gateway abre la solicitud, la comprueba con una lista fija de destinos permitidos y la envía a lightwalletd o a una API autorizada (tipos de cambio, swaps, Flexa). La respuesta se vuelve a sellar y se transmite de la misma manera, para que solo la billetera pueda leerla.

Esto es lo que ve cada parte, según el documento de arquitectura de ZODL:

| Parte | Qué ve | Qué no ve |
|:--|:--|:--|
| Relay | Tu dirección IP, el momento y el tamaño de las solicitudes y respuestas selladas | Qué solicitaste ni qué servidor responde |
| Gateway | El contenido de las solicitudes y respuestas, el momento y el tamaño, la dirección del relay | Tu dirección IP |
| lightwalletd o la API de terceros | La solicitud que reenvía el gateway y la dirección del gateway | Tu dirección IP ni el relay |

Las solicitudes se rellenan hasta alcanzar clases de tamaño fijas (en incrementos de 4 KiB; enviar una transacción requiere 16 o 32 KiB). Las respuestas también se rellenan, para que el relay pueda deducir menos a partir del tamaño. El gateway no registra las direcciones de los clientes y registra los identificadores de solicitud del relay en un formato que impide relacionarlos con los registros del relay después de reiniciarse.

El gateway, la biblioteca cliente y un relay de prueba son de código abierto en [zodl-inc/zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) (Rust, AGPL-3.0).

## Cómo usarlo en ZODL

ZODL para Android 3.20.0 cambió la pantalla del servidor (engranaje de Settings, luego **Advanced Settings** y, después, la opción del servidor), que ahora ofrece tres modos de conexión:

| Modo | Qué hace |
|:--|:--|
| **Private** | Usa los servidores de ZODL a través de OHTTP. Es el modo predeterminado para las billeteras nuevas y para las que usaban la selección automática de servidor |
| **Public** | Usa automáticamente el servidor público más rápido. Los servidores públicos pueden ver tu dirección IP, a menos que actives Tor o uses una VPN |
| **Manual** | Usa el servidor que elijas, incluso uno personalizado. Si tenías configurado un servidor personalizado antes de la actualización, seguirá igual |

Si no se puede acceder al relay privado, ZODL no cambia de conexión automáticamente. Muestra una ventana que te permite seguir esperando o cambiar a servidores públicos, con una opción Tor para ocultar tu IP en ellos. Los swaps y los precios de las monedas quedan en pausa hasta que se restablezca la conexión privada. Si cambiaste de conexión desde esa ventana, la billetera vuelve a Private automáticamente cuando el relay vuelve a funcionar. Nunca cambia automáticamente una elección intencional de Public o Manual.

Las billeteras en modo Public o Manual muestran en Home un mensaje que ofrece la conexión privada y una opción «Not now» que lo oculta definitivamente.

La aplicación para iOS de ZODL aún no incluía la conexión privada en la versión 3.17.1 (octubre de 2026), aunque el SDK de billetera para iOS de ZODL ya contiene un cliente OHTTP. Consulta las notas de lanzamiento de la aplicación para saber cuándo estará disponible.

## ¿OHTTP o Tor?

Ambos ocultan tu dirección IP al servidor de la billetera, pero ofrecen distintas ventajas y desventajas:

| | OHTTP (Private de ZODL) | Tor |
|:--|:--|:--|
| Saltos entre tú y el servidor | Un relay y el gateway | Un circuito de tres relays Tor operados por voluntarios |
| Quiénes no deben confabularse | El operador del relay y ZODL, como operador del gateway | Los relays de entrada y salida de tu circuito |
| Velocidad | Un salto adicional en la ruta | Más lento: el enrutamiento onion añade latencia, por lo que la sincronización tarda más |
| Servidores disponibles | Solo los servidores de ZODL | Cualquiera, incluso uno propio o personalizado |
| Qué sigue sabiendo el operador del servidor | Tus solicitudes (a través del gateway), pero no tu IP | Tus solicitudes, pero no tu IP |

Ninguno oculta lo que solicitas a quien responde a la solicitud. Ese es el problema que aborda la investigación sobre [recuperación privada de información](/zcash-tech/private-information-retrieval). Si no quieres confiar tus solicitudes al gateway de ZODL, usa el modo Manual con Tor o [ejecuta tu propio servidor](/zcash-tech/lightwallet-nodes).

## Errores frecuentes

**Creer que OHTTP lo oculta todo.** Oculta tu dirección IP a los servidores. El gateway de ZODL sigue viendo qué bloques compactos y transacciones solicita tu billetera; el relay sigue viendo que tu IP se conecta a él, cuándo lo hace y cuánto tráfico intercambia.

**Suponer que cubre los servidores personalizados.** En el modo Manual, se accede directamente a los servidores personalizados, a menos que actives Tor. En la pantalla del servidor aparecen como «Custom · not private».

**Suponer que cubre todo lo que ocurre en la aplicación.** Las páginas web y las imágenes de Flexa, así como los enlaces que abras, se cargan directamente. ZODL te pregunta antes de abrir las páginas de Flexa con la conexión privada y no descarga allí las imágenes de Flexa.

**Suponer que no se pueden relacionar el relay y el gateway.** La garantía de OHTTP solo se cumple mientras los dos operadores no combinen sus registros. El documento de arquitectura de ZODL explica claramente que OHTTP no aborda la correlación por tiempo y tamaño entre operadores que confabulan.

## Páginas relacionadas

* [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes): qué hace un servidor de billetera ligera, qué puede ver y cómo cambiar de servidor
* [Quién puede ver tus Zcash Payment](/start-here/who-can-see-your-zcash-payment): una introducción a la privacidad en la red
* [Recuperación privada de información](/zcash-tech/private-information-retrieval): investigación sobre cómo ocultar qué datos solicita una billetera
* [ZODL](/zcash-organizations/zodl): la organización detrás de la billetera

## ¿Dónde puedo obtener más información?

* [RFC 9458: Oblivious HTTP](https://www.rfc-editor.org/rfc/rfc9458.html)
* [repositorio zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) y su [documento de arquitectura](https://github.com/zodl-inc/zodl-ohttp/blob/main/docs/architecture.md)
* [ZODL para consultar el Androidregistro de cambios](https://github.com/zodl-inc/zodl-android/blob/main/CHANGELOG.md) (3.20.0, 3.22.0)

**Última actualización:** noviembre de 2026
