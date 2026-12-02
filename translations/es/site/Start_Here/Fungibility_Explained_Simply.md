<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Fungibility_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# La fungibilidad, explicada de forma sencilla

## En resumen

- El dinero es **fungible** cuando cada unidad vale exactamente lo mismo que cualquier otra.
- Un billete de 10 $ vale 10 $, sin importar lo que haya ocurrido antes de llegar a tu bolsillo.
- En una blockchain totalmente pública, cada moneda lleva consigo todo su historial, y una lista negra puede seguir ese rastro.
- **ZEC blindado** mantiene ese historial cifrado. Una lista negra no tiene ningún rastro que seguir, así que un ZEC blindado equivale a cualquier otro.
- ZEC transparente mantiene un rastro público, como Bitcoin. La fungibilidad proviene del pool blindado.

---

![Infographic: public coins leave a trail that leads to a blocked wallet; shielded ZEC coins sit inside a shield with no trail for a magnifying glass to follow; bottom line reads 1 ZEC = 1 ZEC, shield your ZEC](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Start_Here/assets/blacklist-needs-a-trail.png)

## Para quién es esta página

- Personas que recién empiezan y oyen hablar de «moneda de privacidad», y se preguntan por qué la privacidad importa para el dinero que usan a diario
- Cualquiera que se haya encontrado con la expresión «monedas contaminadas»
- Escritores y moderadores que necesitan una página breve para compartir como enlace

<br/>

## Una idea de 1758

En 1758, un posadero inglés llamado Miller aceptó como pago un billete de un huésped. El billete había sido robado del correo. Cuando Miller lo llevó al Banco de Inglaterra, un empleado llamado Race se negó a pagarlo.

El caso llegó ante Lord Mansfield, en el Tribunal del King's Bench, y este falló a favor de Miller. Quien recibe dinero de buena fe, en un intercambio justo, es su dueño. El propietario original no puede recuperarlo.

El razonamiento de Mansfield era práctico. Si alguien pudiera reclamar cualquier billete por algo que hubiera ocurrido en el pasado, nadie podría aceptarlo con seguridad y el comercio se resentiría. El dinero funciona porque no tienes que investigar dónde ha estado. Eso es la fungibilidad, y forma parte de la ley desde hace más de 260 años.

<br/>

## Una lista negra necesita un rastro

Bitcoin y Ethereum registran cada transferencia en un libro mayor público. Cualquiera puede seguir una moneda hacia atrás, pasando por todas las billeteras que haya tocado. Los exchanges y las empresas de análisis usan ese rastro para calificar las monedas según su pasado. Una moneda que alguna vez haya pasado cerca de una dirección marcada puede ser congelada o rechazada, aunque su propietario actual no haya hecho nada malo.

<br/>

## Los desconocidos pueden contaminar tu billetera

En agosto de 2022, el Tesoro de EE. UU. sancionó Tornado Cash, una herramienta de mezcla de Ethereum. Al día siguiente, un usuario anónimo envió 0,1 ETH desde Tornado Cash a más de 600 billeteras públicas, entre ellas las de Jimmy Fallon, Brian Armstrong, director ejecutivo de Coinbase, y Justin Sun, fundador de TRON. Nadie había pedido esas monedas.

La aplicación de préstamos Aave examinaba las billeteras en su sitio web, y el sistema marcó todas las billeteras que habían recibido monedas de Tornado Cash. Justin Sun descubrió que su dirección estaba bloqueada allí. Aave corrigió la configuración en unos días.

El Tesoro levantó las sanciones contra Tornado Cash en marzo de 2025, después de que un tribunal federal de apelaciones determinara que excedían su autoridad. La lección perduró: en un libro mayor público, un desconocido puede vincular un historial a tu dinero sin tu permiso.

<br/>

## Sin rastro que señalar

Cuando pagas de una dirección blindada a otra, el remitente, el destinatario y el monto quedan cifrados en la blockchain. La red verifica cada pago con [zero-knowledge proofs](/zcash-tech/zk-snarks). Confirma que las cuentas cuadran y que no han aparecido monedas de la nada. Quienes observan desde fuera saben que se realizó un pago válido. Nunca ven de dónde proceden las monedas.

Una lista negra funciona siguiendo el pasado de una moneda. ZEC blindado no tiene un historial público que seguir, así que nadie puede etiquetar una moneda como «limpia» o «sucia» según su historial. Una maniobra como la del dusting de 2022 pierde sentido, porque quienes observan desde fuera no pueden ver qué llegó a tu billetera. Cada ZEC blindado es igual a cualquier otro ZEC blindado. Es la regla de Mansfield de 1758, reconstruida con matemáticas.

Esto protege las monedas. Las reglas para las personas y las empresas siguen siendo las mismas, y los exchanges continúan verificando quiénes son sus clientes.

También puedes mostrar tu propio historial cuando quieras. Una [claves de visualización](/zcash-tech/viewing-keys) permite que un contador o una oficina tributaria consulte tus pagos, pero no gastarlos.

<br/>

## Lo que suele pasar por alto quien recién empieza

Zcash tiene dos tipos de dirección. Las direcciones transparentes (`t`) funcionan como las de Bitcoin, así que toda moneda que se envía a una mantiene un rastro público. La fungibilidad reside en el [pool blindado](/using-zcash/shielded-pools).

ZEC comprado en un exchange suele llegar a una dirección transparente. Primero pásalo al pool blindado y, a partir de ahí, circulará sin un historial visible.

<br/>

## Ponlo en práctica

1. Elige una billetera de la [lista de billeteras](/using-zcash/wallets) que admita direcciones blindadas.
2. Recibe ZEC en una dirección blindada (`z`) o unificada (`u`).
3. Si ZEC llega a una dirección transparente de `t`, pásalo al pool blindado antes de gastarlo.
4. Paga a otras personas en sus direcciones blindadas para que ambas partes mantengan su privacidad.

<br/>

## Recursos

- [Miller contra Race (1758) 1 Burr 452, resumen del caso](https://swarb.co.uk/miller-v-race-1758/)
- [CoinDesk: Alguien está troleando a famosos al enviarles ETH desde Tornado Cash (agosto de 2022)](https://www.coindesk.com/policy/2022/08/09/someone-is-trolling-celebs-by-sending-eth-from-tornado-cash/)
- [The Block: Aave afirma que censurar direcciones de billeteras on-chain requeriría el consenso de la DAO (agosto de 2022)](https://www.theblock.co/post/163586/aave-says-on-chain-wallet-address-censorship-will-require-dao-consensus)
- [Tesoro de EE. UU.: Tornado Cash sale de la lista de sanciones (marzo de 2025)](https://content.govdelivery.com/accounts/USTREAS/bulletins/3d80cdc)

<br/>

## Páginas relacionadas

- [¿Quién puede ver tu pago en Zcash?](/start-here/who-can-see-your-zcash-payment)
- [Pools blindados](/using-zcash/shielded-pools)
- [Claves de visualización](/zcash-tech/viewing-keys)
- [zk-SNARKs](/zcash-tech/zk-snarks)
- [Billeteras](/using-zcash/wallets)
