<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/What_a_Block_Explorer_Can_See.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Qué puede ver un explorador de bloques en Zcash

> Un explorador de bloques muestra la parte pública de la cadena. En Zcash, eso incluye la actividad transparente y los límites de los pools protegidos, no lo que ocurre dentro de ellos.

## En resumen

- En Bitcoin, un explorador de bloques lo muestra todo: remitente, destinatario e importe.
- En Zcash, eso solo es cierto para la actividad transparente.
- Un explorador puede ver cómo el valor entra y sale de un pool protegido, pero no lo que ocurre dentro de él.
- Las transacciones totalmente protegidas no revelan el remitente, el destinatario ni el importe.
- Cualquier cifra pública de la «proporción protegida» es un mínimo, porque la actividad totalmente privada es invisible desde fuera.

## Tipos de direcciones

Zcash tiene direcciones transparentes y protegidas, y ahora la mayoría de las carteras proporcionan una dirección que abarca ambos tipos.

- **Las direcciones transparentes** empiezan con `t` y funcionan como las direcciones de Bitcoin. Los saldos y los pagos son públicos.
- **Las direcciones unificadas** empiezan con `u1` ([ZIP 316](https://zips.z.cash/zip-0316)). Una dirección unificada puede incluir varios receptores, entre ellos los protegidos, y la cartera elige el más adecuado. Una revisión preliminar de ZIP 316 cambiaría los prefijos, así que consulta ZIP si dependes de ellos.
- **Las direcciones protegidas antiguas** empiezan con `zs` (Sapling) o `zc` (Sprout). La red puede confirmar que un pago protegido es válido sin revelar el remitente, el destinatario ni el importe.

## Qué ve un explorador, según el tipo de transacción

| Transacción | Remitente | Destinatario | Importe |
|---|---|---|---|
| De transparente a transparente | Visible | Visible | Visible |
| De transparente a protegido (protección) | Visible | Oculto | Visible |
| De protegido a transparente (desprotección) | Oculto | Visible | Visible |
| De protegido a protegido | Oculto | Oculto | Oculto |
| Entre dos pools protegidos | Oculto | Oculto | Visible |

En todas las filas, los demás detalles siguen siendo públicos: cuándo se minó la transacción, su tamaño, su comisión y cuántas entradas, salidas o acciones protegidas tiene.

El total de ZEC que se mantiene en cada pool protegido también es público, por lo que la red puede demostrar que no se crearon monedas de la nada.

## Varios pools, un límite

Zcash tiene cuatro pools protegidos: Sprout, Sapling, Orchard y Ironwood. Ironwood se activó el 28 de julio de 2026, y desde entonces Orchard solo permite gastar, así que los nuevos fondos protegidos van a Ironwood. Orchard ya no recibe pagos, y los fondos existentes permanecen allí hasta que los muevas, sin fecha límite. Consulta [Ironwood](/zcash-tech/ironwood).

Mover valor de un pool a otro cruza un torniquete, y el importe que lo cruza es público. El remitente, el destinatario y las direcciones permanecen ocultos. Por eso un explorador puede mostrar fondos que salen de Orchard hacia Ironwood durante una migración. Consulta [El torniquete](/zcash-tech/the-turnstile).

## Qué no puede ver un explorador

- El remitente, el destinatario y el importe de una transacción totalmente protegida.
- El saldo de una dirección protegida individual.
- Lo que ocurre con los fondos una vez que están dentro de un pool.

Si consultas los datos sin procesar, los campos del remitente y el destinatario protegidos aparecen vacíos. El explorador no los oculta por decisión propia: nunca estuvieron en la cadena en un formato legible. Los datos están cifrados, y solo alguien con la [clave de visualización](/zcash-tech/viewing-keys) adecuada puede leerlos.

Conviene conocer una excepción. Los mineros pueden recibir la recompensa de bloque en una dirección protegida, pero esas salidas coinbase son públicas ([ZIP 213](https://zips.z.cash/zip-0213)): usan una clave fija que revela la dirección y el importe. Una dirección protegida no hace privada una recompensa de minería.

## Por qué importa

**Tu privacidad proviene de la criptografía, no de confiar en una empresa.** Un proveedor de datos no puede mirar dentro de una transacción protegida, aunque quiera hacerlo.

**Las cifras públicas de la proporción protegida subestiman la privacidad.** Los investigadores solo pueden medir lo que cruza el límite público, así que no pueden contar desde fuera la actividad totalmente protegida.

**Un pool protegido más grande protege a todos.** Cuantas más personas usen direcciones protegidas, mayor será el grupo entre el que se oculta cualquier pago privado.

## Ponlo en práctica

- Usa una cartera que prefiera las direcciones protegidas de forma predeterminada, como [ZODL](https://zodl.com) o [Zingo!](https://www.zingolabs.org/). Consulta [Monederos](/using-zcash/wallets) para ver la compatibilidad actual.
- Cuando recibas ZEC en una dirección transparente, muévelo a una dirección protegida antes de gastarlo.
- Siempre que puedas, paga a direcciones protegidas. Todos los pagos transparentes son totalmente públicos; los protegidos no.
- Recuerda que la protección y la desprotección muestran el importe.

## Preguntas frecuentes

<FaqItem q="Can a block explorer see my balance?">

Solo en el caso de las direcciones transparentes. En el caso de los fondos protegidos, un explorador ve los totales de los pools, no el saldo de ninguna dirección.

</FaqItem>

<FaqItem q="If I shield ZEC, can anyone tell I did?">

Sí. La parte transparente de una transacción de protección y su importe son públicos. Lo que ocurre después dentro del pool no lo es.

</FaqItem>

<FaqItem q="Can someone read my shielded transactions with my address?">

No. Una dirección solo permite que otras personas te envíen fondos. Para consultar tu historial hace falta una clave de visualización, que tú decides si compartes.

</FaqItem>

<FaqItem q="Why do shielded stats look small?">

Los exploradores solo pueden contar lo que cruza el límite público, así que subestiman la actividad totalmente protegida.

</FaqItem>

## Recursos

- [Zcash: recomendaciones de privacidad y seguridad](https://z.cash/support/security/privacy-security-recommendations/)
- [Un ecosistema protegido (Electric Coin Company)](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Cómo funciona la tecnología de Zcash](https://z.cash/technology/)
- [ZecBlock](https://zecblock.com/)

## Páginas relacionadas

- [Conceptos básicos de Zcash](/start-here/what-is-zec-and-zcash)
- [Pools blindados](/using-zcash/shielded-pools)
- [Claves de visualización](/zcash-tech/viewing-keys)
- [El torniquete](/zcash-tech/the-turnstile)
- [zk-SNARKs](/zcash-tech/zk-snarks)