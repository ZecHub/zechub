<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# Tor e I2P

Tor e I2P son dos redes que ocultan de dónde procede tu tráfico. Esta página explica en qué se diferencian, cómo enrutar una billetera de Zcash a través de Tor y qué no es posible actualmente para los nodos de Zcash.

> **Respuesta breve.** Tor es la opción práctica para anonimizar la conexión de una billetera o para navegar. Actualmente, ningún nodo de Zcash se comunica mediante I2P. Por ahora no se admite ejecutar un nodo a través de Tor: zcashd dejó de recibir soporte el 18 July 2026 y la función Tor de Zebra sigue desactivada en el proyecto original. Tor oculta *dónde estás*, no *qué haces en la cadena*, por lo que las transacciones transparentes siguen siendo públicas.

## Comparación entre Tor e I2P

| | Tor | I2P |
| --- | --- | --- |
| Qué es | Una red que enruta tu tráfico a través de tres repetidores | Una red superpuesta entre pares totalmente cifrada |
| Acceso a la web convencional | Sí, y a los servicios onion | No, está diseñada para servicios dentro de I2P (correo electrónico, chat, torrents) |
| Compatibilidad con Zcash | Las billeteras pueden conectarse a través de ella; consulta más abajo | Ningún nodo actual de Zcash es compatible |
| Uso recomendado | Anonimizar conexiones de billeteras y navegar | Acceder a sitios y servicios sin revelar tu dirección |

Para una comparación detallada, consulta [Comparación del proyecto I2P con Tor](https://geti2p.net/en/comparison/tor) y [Página de Privacy Guides sobre Tor](https://www.privacyguides.org/en/tor/).

## Tor

[Tor](https://www.torproject.org/) es una red proxy. Las aplicaciones se conectan a través de ella y su tráfico se enruta a través de la red Tor, que oculta la dirección IP del usuario a los sitios y servidores con los que se comunica.

### Enrutar una billetera móvil a través de Tor con Orbot

Orbot es una red privada virtual (VPN) gratuita, diseñada para teléfonos inteligentes, que dirige el tráfico de todas las aplicaciones del dispositivo a través de la red Tor.

Sigue estas instrucciones para enrutar una billetera de Zcash a través de Tor. Ten en cuenta que YWallet, que se usaba en versiones anteriores de esta guía, ya no recibe mantenimiento y no seguirá la red después de Ironwood, así que elige una billetera con mantenimiento activo en la página [Carteras](/using-zcash/wallets).

<PointList>

<PointItem n="1" title="Install Orbot">

Descarga e instala*Orbot* desde la tienda de aplicaciones.

</PointItem>

<PointItem n="2" title="Open Tor Enabled Apps">

Después de la instalación, aparecerá un mensaje de bienvenida. Ve a la página de inicio de *Orbot* y haz clic en *'Aplicaciones habilitadas para Tor'.*

</PointItem>

<PointItem n="3" title="Select your wallet">

En la pantalla aparecerá una página con las aplicaciones compatibles con Tor. Busca tu billetera de Zcash en la lista y asegúrate de que esté seleccionada.

</PointItem>

<PointItem n="4" title="Approve the VPN request">

Aparecerá una solicitud de conexión para configurar una VPN, que permitirá a *Orbot* supervisar el tráfico de red. *Orbot* se iniciará una vez que se haya concedido este permiso.

</PointItem>

<PointItem n="5" title="Check the connection">

Comprueba la barra de tareas o la página de inicio de Orbot para verificar que Tor esté en ejecución. Lo confirmarás cuando veas «Conectado a la red Tor».

</PointItem>

</PointList>

*Nota: Si tu red móvil bloquea Tor, puedes usar un servidor puente como alternativa para conectarte.*

### Instalar Tor en una computadora

* El navegador Tor se puede descargar desde el sitio web oficial; puedes acceder al enlace [aquí](https://download.torproject.org/).

 La forma más cómoda de instalar Tor es mediante el paquete del navegador Tor. Si prefieres instalaciones sin interfaz gráfica, puedes optar por instalar el demonio Tor por separado. 

*Nota: De forma predeterminada, el paquete del navegador Tor expone un puerto de escucha SOCKS en tcp/9150, y el demonio Tor expone el puerto de escucha SOCKS en tcp/9050.*

* Consulta las instrucciones de instalación [instrucciones](https://support.torproject.org/little-t-tor/getting-started/installing/) específicas para tu sistema operativo, proporcionadas por el Tor Project.
## I2P

El [Proyecto de Internet Invisible](https://geti2p.net/en/about/intro) oculta el contenido, el origen y el destino de los mensajes a los observadores.

### Instalar I2P

Hay dos implementaciones. La original [Java I2P](https://geti2p.net/en/download) funciona en Windows, macOS, Linux y Android. [i2pd](https://i2pd.website/), escrita en C++, es más ligera y suele ser la opción habitual en un servidor o una máquina de poca potencia.

Una vez en funcionamiento, I2P expone una consola local en `127.0.0.1:7657` y proxies en `127.0.0.1:4444` (HTTP) y `127.0.0.1:4447` (SOCKS). Ten en cuenta que el primer inicio puede tardar varios minutos: I2P tiene que crear túneles a través de la red antes de que funcione nada, y funciona más rápido cuanto más tiempo permanece en línea.

### I2P y Zcash

Ten en cuenta que **ningún nodo Zcash actual se comunica de forma nativa mediante I2P.** Zebra no admite I2P, y zcashd tampoco lo hacía. Si ves una guía que afirma que permite ejecutar un nodo Zcash a través de I2P, está describiendo algo que el software no hace.

Aquí, I2P resulta realmente útil para todo lo relacionado con la cartera: acceder a un sitio, un foro o un servicio sin revelar tu dirección. Para anonimizar la conexión de la propia cartera, Tor es la opción práctica hoy en día, y las secciones siguientes la explican.

## Ejecutar un nodo a través de Tor

Esta es la parte que más ha cambiado, y la respuesta sincera es que actualmente es más difícil que antes.

**zcashd ya no está disponible.** Llegó al fin de su período de soporte y dejó de funcionar el 18 July 2026 en el bloque 3,417,100. No se reiniciará, su página de descarga devuelve un 404 y el repositorio apt ya no está disponible. Las instrucciones que te indiquen ejecutar `zcashd -proxy=127.0.0.1:9050` ya no son aplicables a nada.

**Zebra tampoco puede hacerlo todavía.** Zebra es el nodo mantenido, y su crate de red sí contiene código para conexiones aisladas mediante Tor, pero la función está comentada en `zebra-network/Cargo.toml`:

```
# tor = ["arti-client", "tor-rtcompat"]
```

La documentación del crate lo dice claramente: *«Las conexiones Tor están desactivadas actualmente hasta que se actualice la dependencia `x25519-dalek v1.2.0` de `arti-client`».* La función `connect_isolated_tor` también está comentada. Así que hoy no hay una forma compatible de ejecutar un nodo Zcash a través de Tor.

Si necesitas anonimato a nivel de nodo ahora, la opción viable es poner toda la máquina detrás de Tor o de una VPN a nivel del sistema operativo, en lugar de configurar el propio nodo. Así proteges la ubicación de tu red sin depender de funciones del nodo que aún no están implementadas.
## Qué puedes seguir haciendo hoy

- **Enruta tu billetera a través de Tor** con Orbot en el móvil, como se describió arriba. Esta es la opción práctica para la mayoría de las personas y oculta tu IP del servidor lightwalletd con el que se comunica tu billetera
- **Usa el navegador Tor** para exploradores de bloques, foros y cualquier otra cosa en la que prefieras no quedar vinculado por tu dirección
- **Recuerda qué no oculta Tor.** Anonimiza la ubicación de tu red, no tu actividad en la cadena. Enviar desde una dirección transparente sigue siendo público, y el valor que cruza entre pools protegidos sigue haciendo público el monto. Consulta [Pools protegidos](/using-zcash/shielded-pools) para saber qué permanece visible

## Páginas relacionadas

- [VPN y DVPN](/privacy-tools/vpn-and-dvpn): alternativas a las VPN y cómo se comparan
- [Navegadores web](/privacy-tools/web-browsers): refuerzo de la seguridad del navegador para la privacidad cotidiana
- [Arti](/privacy-tools/arti-tor): el cliente Rust del Tor Proyecto
- [Mensajeros seguros](/privacy-tools/secure-messengers): herramientas de comunicación privada
- [Qué puede ver un explorador de bloques](/zcash-tech/what-a-block-explorer-can-see): qué protege y qué no protege la privacidad a nivel de red
- [Pools blindados](/using-zcash/shielded-pools): qué permanece visible en la cadena incluso con anonimato en la capa de red