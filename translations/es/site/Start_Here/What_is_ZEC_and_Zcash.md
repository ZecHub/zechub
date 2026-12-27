<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/What_is_ZEC_and_Zcash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Conceptos básicos

## ¿Qué es ZEC?

<iframe width="640" height="360" src="https://www.youtube.com/embed/J1Nr1VL5dGU" frameBorder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>

ZEC es la moneda digital de la blockchain Zcash. Al igual que Bitcoin, se mantiene y se envía sin un banco ni otro intermediario. A diferencia de Bitcoin, un pago no tiene que ser público: la red puede verificarlo sin saber quién pagó a quién ni cuánto.

#### ¿Por qué es importante una moneda privada?

En una blockchain pública como Bitcoin, todos pueden ver cada pago, y a menudo es posible vincular las direcciones con personas reales. Cualquiera que conozca tu dirección puede consultar tu saldo y tu historial. Las empresas que analizan blockchains hacen esto a gran escala.

El efectivo no funciona así. Zcash te permite elegir cuándo revelar información financiera y a quién.

#### Recursos

- [El argumento a favor de Zcash y la privacidad](https://www.zcashzeal.org/blog/the-case-for-zcash-amp-privacy)
- [Un ecosistema blindado](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Recomendaciones de privacidad de Zcash](https://z.cash/support/security/privacy-security-recommendations/)

## ¿Qué es Zcash?

Zcash es una blockchain de código abierto que implementa el protocolo Zerocash, que utiliza pruebas de conocimiento cero (zk-SNARKs) para proteger [metadatos de la transacción](https://nym.com/blog/what-is-metadata). El software de su primer nodo se derivó del código de Bitcoin, y la red todavía utiliza prueba de trabajo y tiene un límite de 21 millones de monedas. La privacidad es la principal diferencia.

#### Recursos

- [Conceptos básicos](https://z.cash/the-basics/)
- [Cómo funciona](https://z.cash/technology/)

## Protegidas y transparentes

Zcash tiene dos tipos de direcciones, y la diferencia determina cuánta información revela un pago.

| | Transparentes | Protegidas |
|--|--|--|
| Emisor | Público | Oculto |
| Receptor | Público | Oculto |
| Importe | Público | Oculto |
| Nota | Ninguna | Nota cifrada de hasta 512 bytes |
| Funciona como | Bitcoin | Efectivo |

Los fondos se encuentran en pools separados: el pool transparente y los pools protegidos (Sprout, Sapling, Orchard y Ironwood). Mover fondos entre el pool transparente y un pool protegido es público, y también lo es el importe transferido. Solo las transferencias que permanecen dentro de los pools protegidos son totalmente privadas. La página [Pools blindados](/using-zcash/shielded-pools) explica cada uno, y [Direcciones unificadas](/zcash-tech/unified-addresses) muestran cómo una sola dirección puede abarcar varios pools.

## Revela información según tus condiciones

La privacidad en Zcash no es lo mismo que el secreto. Si un contador, auditor o contraparte necesita ver tu actividad, puedes compartir una [clave de visualización](/zcash-tech/viewing-keys). Da acceso de solo lectura a una cuenta y no permite gastar fondos. Una vez compartida, no se puede revocar, así que comparte la clave de menor alcance que responda a la pregunta.

## Lo que Zcash no hace

- No te vuelve anónimo por defecto. Usar una dirección transparente, o mover dinero hacia los pools protegidos y desde ellos en importes y momentos reconocibles, puede dejar un rastro.
- No oculta que se produjo una transacción, solo lo que contiene.
- No protege un dispositivo que haya sido comprometido. Mantén tu frase semilla sin conexión y en privado.

---

## Páginas relacionadas

- [Guía para nuevos usuarios](/start-here/new-user-guide) - guía paso a paso para quienes empiezan a tener ZEC
- [Carteras](/using-zcash/wallets) - elige una billetera protegida para guardar tus ZEC
- [Comprar ZEC](/using-zcash/buying-zec) - dónde y cómo adquirir ZEC
- [Pools protegidos](/using-zcash/shielded-pools) - cómo los pools de Zcash mantienen privadas las transacciones
- [Direcciones unificadas](/zcash-tech/unified-addresses) - una dirección para varios pools
- [Claves de visualización](/zcash-tech/viewing-keys) - divulgación selectiva sin renunciar al control de gasto
- [zk-SNARKs](/zcash-tech/zk-snarks) - la criptografía detrás de la privacidad de Zcash