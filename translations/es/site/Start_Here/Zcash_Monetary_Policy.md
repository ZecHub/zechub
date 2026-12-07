<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Política monetaria

## En resumen

- El suministro está limitado a **21 millones de ZEC**, el mismo límite que Bitcoin.
- La recompensa por bloque se reduce a la mitad aproximadamente cada cuatro años. Las reducciones a la mitad hasta ahora ocurrieron en 2020 y 2024, y se espera la próxima en 2028.
- **La actualización de red 7 (NU7)** cambió el calendario en el bloque 3,543,405: ahora los bloques se generan cada **25 segundos** en lugar de cada 75, y cada uno paga un tercio de la recompensa anterior. La cantidad emitida al día se mantiene aproximadamente igual.
- Desde NU7, **el 60% de las comisiones por transacción** se retira de circulación en lugar de entregarse a los mineros. No se destruyen definitivamente: el protocolo está diseñado para volver a emitirlas mediante recompensas por bloque posteriores.
- **El 20% de cada recompensa por bloque** financia el desarrollo del ecosistema, y el otro 80% va a los mineros.

---

## ¿Cuál es la economía de Zcash?

Zcash tiene un suministro máximo fijo de 21 millones de ZEC. Las monedas nuevas entran en circulación únicamente como recompensas por bloque, y la recompensa se reduce a la mitad según un calendario fijo hasta que se agota el suministro. La inflación disminuye con cada reducción a la mitad, igual que en Bitcoin.

Un [bloque](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.) es un conjunto de transacciones que un minero añade a la cadena, y por el que recibe la recompensa por bloque más una parte de las comisiones por transacción.

## Qué cambió con NU7

| | Antes de NU7 | Desde NU7 |
|--|--|--|
| Tiempo entre bloques | 75 segundos | 25 segundos |
| Bloques por día | 1,152 | 3,456 |
| Recompensa por bloque | 1.5625 ZEC | 0.52083333 ZEC |
| Nuevos ZEC por día | unos 1,800 | unos 1,800 |
| Comisiones por transacción | Todas se pagan al minero | 40% al minero, 60% retirado de circulación |

Los bloques se generan tres veces más a menudo, así que cada uno paga un tercio de la recompensa anterior. Las reducciones a la mitad siguen ocurriendo aproximadamente cada cuatro años de tiempo real, porque se triplicó la cantidad de bloques entre ellas, hasta 5,040,000 ([ZIP 218](https://zips.z.cash/zip-0218)). El redondeo hacia abajo hace que el total sea ligeramente menor que antes: el límite efectivo acaba siendo unos 0.68 ZEC menos de 21 millones.

### Comisiones y el Mecanismo de sostenibilidad de la red

[ZIP 235](https://zips.z.cash/zip-0235) retira de circulación el 60% de las comisiones de cada bloque. El Mecanismo de sostenibilidad de la red ([ZIP 237](https://zips.z.cash/zip-0237)) lleva un saldo acumulado del valor retirado y añade una pequeña fracción a cada recompensa por bloque cuando comienza la reemisión. Ese inicio está previsto para mucho más adelante, en el bloque 8,939,664, por lo que no afecta a la emisión actual. El objetivo es mantener la emisión a largo plazo vinculada al calendario de reducciones a la mitad, en lugar de dejar que las comisiones retiradas desaparezcan.

## Adónde va la recompensa por bloque

| Porcentaje | Destinatario |
|--|--|
| 80% | Mineros |
| 8% | Zcash Community Grants (ZCG) |
| 12% | Fondo controlado por los titulares de monedas |

Las dos fuentes de financiación se mantienen hasta la tercera reducción a la mitad ([ZIP 214](https://zips.z.cash/zip-0214), [ZIP 1016](https://zips.z.cash/zip-1016)). Antes de noviembre de 2024, el fondo de desarrollo original recibía el 20% bajo [ZIP 1014](https://zips.z.cash/zip-1014), repartido entre tres organizaciones. Consulta [Fondo de Desarrollo de Zcash](/start-here/development-fund) para saber cómo se utiliza el fondo.

## Recursos

[ZIP 259: Actualización de red 7](https://zips.z.cash/zip-0259)

[ZIP 218: intervalo objetivo de 25 segundos entre bloques](https://zips.z.cash/zip-0218)

[ZIP 237: Mecanismo de sostenibilidad de la red](https://zips.z.cash/zip-0237)

[¿Cuál es la economía de Zcash?](https://z.cash/support/faq/)