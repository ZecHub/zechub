<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>



# VPN y dVPN

Una VPN oculta tu tráfico a tu proveedor de Internet y a tu red al enviarlo a través de un servidor administrado por otra persona. Una VPN descentralizada (dVPN) distribuye esa tarea entre muchos nodos independientes. En esta página se explica la diferencia, qué debes tener en cuenta al elegir una y qué servicios puedes pagar con Zcash.

> **Comprueba antes de pagar.** Varios servicios que antes figuraban aquí como proveedores que aceptaban Zcash ya no lo aceptan. Las opciones de pago cambian, así que confirma en la página de pago del proveedor antes de enviar fondos.

## ¿VPN o dVPN?

| | VPN tradicional | VPN descentralizada (dVPN) |
| --- | --- | --- |
| Cómo funciona | Un túnel cifrado desde tu dispositivo hasta un servidor administrado por el proveedor | El tráfico se enruta a través de una red de nodos independientes, a menudo con incentivos basados en blockchain |
| Qué oculta | Tu actividad a los hackers, tu proveedor de Internet y las redes locales | Lo mismo, y es más difícil que una sola entidad vigile toda la ruta |
| Principal riesgo de confianza | Debes confiar en que el proveedor no registre ni comparta tu tráfico | La confianza se distribuye, pero la calidad de los nodos y los incentivos varían |
| Censura | Los servidores pueden bloquearse o recibir órdenes de cumplir | Mayor resistencia, ya que ninguna autoridad central controla la red |
| Usos habituales | Navegación privada, contenido con restricciones geográficas y protección en redes Wi-Fi públicas | Lo mismo, además de resistencia a la censura |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Qué debes tener en cuenta en una VPN

1. **Cifrado sólido.** Usa protocolos modernos como WireGuard o OpenVPN.
2. **Una política de no guardar registros,** idealmente auditada de forma independiente.
3. **Jurisdicción.** Comprueba dónde está establecido el proveedor y qué leyes de conservación de datos se aplican.
4. **Un interruptor de emergencia,** que corta la conexión si la VPN se desconecta para evitar filtraciones.
5. **Protección contra filtraciones** de DNS y WebRTC.
6. **Ubicaciones de los servidores,** para acceder a contenido de otras regiones y reducir la latencia.
7. **Precio y funciones,** para que el plan se ajuste al uso que le darás.

## Pagar con Zcash

### NymVPN

[NymVPN](https://nym.com/) es una VPN descentralizada que puede enrutar el tráfico a través de una mixnet. No solicita información personal y acepta pagos blindados con ZEC al pagar mediante BTCPay ([cómo pagar](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Envía desde una **dirección blindada.** Enviar desde una dirección transparente también puede funcionar, pero la dirección y el monto quedarán públicos en la blockchain. En el momento de la guía de Nym, las direcciones unificadas no eran compatibles.
- Envía el monto exacto que se muestra y espera una confirmación, lo que suele tardar unos minutos. Se acreditará tu suscripción y podrás crear tu código de acceso.
- Cualquiera puede ejecutar un nodo y obtener recompensas, lo que mantiene la red descentralizada.

Para enrutar el tráfico de una billetera Zcash a través de Nym, consulta [Enrutar el tráfico de la billetera Zcash a través de la mixnet de Nym](/guides/nym-mixnet-wallet-setup). Para configurarla, consulta [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) anunció que admitía pagos blindados con Zcash en 2018 ([anuncio](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). No pudimos confirmar que esta opción siga disponible, así que comprueba su página de pago.

## VPN de privacidad que no aceptan ZEC

A menudo se recomiendan por su privacidad, pero sus páginas de pago no incluyen Zcash.

| Servicio | Qué acepta |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning y efectivo. Las cuentas son números aleatorios, sin datos personales. |
| [NordVPN](https://nordvpn.com/) | Criptomonedas a través de CoinGate: Bitcoin, Ethereum, Litecoin, stablecoins y Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin a través de BitPay. |

Si usas uno de estos servicios, primero puedes comprar la moneda que aceptan con ZEC mediante un servicio de swap. Consulta [Swaps centralizados](/using-zcash/centralized-swaps) y ten en cuenta que esto puede vincular el pago contigo.
