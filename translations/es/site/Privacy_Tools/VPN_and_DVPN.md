<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# VPN y dVPN

Una VPN oculta tu tráfico a tu proveedor de Internet y a tu red al enviarlo a través de un servidor operado por otra persona. Una VPN descentralizada (dVPN) distribuye esa tarea entre muchos nodos independientes. Esta página explica la diferencia, qué debes tener en cuenta al elegir una y qué servicios puedes pagar con Zcash.

> **Compruébalo antes de pagar.** Varios servicios que antes aparecían aquí como proveedores que aceptaban Zcash ya no lo aceptan. Las opciones de pago cambian, así que confírmalo en la propia página de pago del proveedor antes de enviar fondos.

## ¿VPN o dVPN?

| | VPN tradicional | VPN descentralizada (dVPN) |
| --- | --- | --- |
| Cómo funciona | Un túnel cifrado desde tu dispositivo hasta un servidor operado por el proveedor | El tráfico se enruta a través de una red de nodos independientes, a menudo con incentivos basados en blockchain |
| Qué oculta | Tu actividad a los hackers, tu ISP y las redes locales | Lo mismo, y es más difícil que una sola entidad vigile todo el recorrido |
| Principal riesgo de confianza | Tienes que confiar en que el proveedor no registre ni comparta tu tráfico | La confianza está distribuida, pero la calidad de los nodos y los incentivos varían |
| Censura | Los servidores se pueden bloquear u obligar a cumplir órdenes | Es más resistente, ya que ninguna autoridad central controla la red |
| Usos comunes | Navegación privada, contenido con restricciones geográficas y protección en redes wifi públicas | Lo mismo, además de resistencia a la censura |

![imagen223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Qué debes tener en cuenta en una VPN

1. **Cifrado sólido.** Usa protocolos modernos como WireGuard o OpenVPN.
2. **Una política de no guardar registros,** idealmente auditada por una entidad independiente.
3. **Jurisdicción.** Comprueba dónde tiene su sede el proveedor y qué leyes de retención de datos se aplican.
4. **Un interruptor de emergencia,** que corta la conexión si la VPN se desconecta para evitar filtraciones.
5. **Protección contra filtraciones** de DNS y de WebRTC.
6. **Ubicaciones de los servidores,** para acceder a contenido de otras regiones y reducir la latencia.
7. **Precio y funciones,** para que el plan se adapte al uso que le darás.

## Pagar con Zcash

### NymVPN

[NymVPN](https://nym.com/) es una VPN descentralizada que puede enrutar el tráfico a través de una mixnet. No solicita información personal y acepta ZEC protegidos al pagar mediante BTCPay ([cómo pagar](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Envía los fondos desde una **dirección protegida.** Enviar desde una dirección transparente también puede funcionar, pero en ese caso la dirección y el importe son públicos en la blockchain. En el momento en que se publicó la guía de Nym, no se admitían direcciones unificadas.
- Envía el importe exacto que aparece y espera una confirmación, normalmente unos minutos. Se acreditará tu suscripción y podrás crear tu código de acceso.
- Cualquiera puede operar un nodo y obtener recompensas, lo que mantiene la red descentralizada.

Para enrutar el tráfico de una billetera Zcash a través de Nym, consulta [Enrutar el tráfico de la billetera de Zcash a través de la mixnet de Nym](/guides/nym-mixnet-wallet-setup). Para la configuración, consulta [VPN de Nym](/guides/nym-vpn).

### Private Internet Access

[Acceso privado a Internet (PIA)](https://www.privateinternetaccess.com/) anunció que admitía pagos protegidos con Zcash en 2018 ([anuncio](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). No pudimos confirmar que siga disponible, así que compruébalo en su página de pago.

## VPN para la privacidad que no aceptan ZEC

A menudo se recomiendan por su privacidad, pero en sus páginas de pago no aparece Zcash.

| Servicio | Qué acepta |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning y efectivo. Las cuentas son números aleatorios, sin datos personales. |
| [NordVPN](https://nordvpn.com/) | Criptomonedas a través de CoinGate: Bitcoin, Ethereum, Litecoin, stablecoins y Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin a través de BitPay. |

Si usas uno de estos servicios, primero puedes comprar la moneda que acepta con ZEC a través de un servicio de intercambio. Consulta [Intercambios centralizados](/using-zcash/centralized-swaps) y ten en cuenta que esto puede vincular el pago contigo.