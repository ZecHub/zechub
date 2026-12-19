<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Política monetaria

## ¿Cuál es la economía de Zcash?

Zcash tiene una oferta máxima fija de 21 millones de ZEC. Las nuevas monedas entran en circulación únicamente como recompensas de bloque, y la recompensa se reduce a la mitad según un calendario fijo hasta que la oferta se agote. La inflación disminuye con cada halving, igual que en Bitcoin. Los halvings ocurren aproximadamente cada cuatro años: los que han tenido lugar fueron en 2020 y 2024, y se espera que el próximo sea en 2028.

Un [bloque](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.) es un lote de transacciones añadido a la cadena por un minero, que recibe la recompensa de bloque más una parte de las tarifas de las transacciones.

## Qué cambió con NU7

| | Antes de NU7 | Desde NU7 |
|--|--|--|
| Tiempo entre bloques | 75 segundos | 25 segundos |
| Bloques por día | 1,152 | 3,456 |
| Recompensa por bloque | 1,5625 ZEC | 0,52083333 ZEC |
| ZEC nuevos por día | unos 1,800 | unos 1,800 |
| Tarifas de las transacciones | Todas pagadas al minero | 40 % al minero, 60 % retiradas de la circulación |

Los bloques llegan tres veces más a menudo, así que cada uno paga un tercio de la recompensa anterior. Los halvings siguen ocurriendo aproximadamente cada cuatro años de tiempo real, porque el número de bloques entre ellos se triplicó hasta 5,040,000 ([ZIP 218](https://zips.z.cash/zip-0218)). El redondeo hacia abajo hace que el total sea ligeramente menor que antes: el límite efectivo queda unos 0,68 ZEC por debajo de los 21 millones.

### Tarifas y el Mecanismo de Sostenibilidad de la Red

[ZIP 235](https://zips.z.cash/zip-0235) retira de la circulación el 60 % de las tarifas de cada bloque. El Mecanismo de Sostenibilidad de la Red ([ZIP 237](https://zips.z.cash/zip-0237)) mantiene un saldo acumulado del valor retirado y añade una pequeña fracción de este a cada recompensa de bloque una vez que comience la reemisión. Ese inicio está fijado muy lejos, en el bloque 8,939,664, por lo que no afecta a la emisión actual. El objetivo es mantener la emisión a largo plazo ligada al calendario de halvings en lugar de dejar que las tarifas retiradas desaparezcan.

## A dónde va la recompensa de bloque

| Porción | Destinatario |
|--|--|
| 80 % | Mineros |
| 8 % | Zcash Community Grants (ZCG) |
| 12 % | Fondo Controlado por los Poseedores de Monedas |

Las dos corrientes de financiación funcionan hasta el tercer halving ([ZIP 214](https://zips.z.cash/zip-0214), [ZIP 1016](https://zips.z.cash/zip-1016)). Antes de noviembre de 2024, el fondo de desarrollo original tomaba el 20 % bajo [ZIP 1014](https://zips.z.cash/zip-1014), repartido entre tres organizaciones. Consulta [Zcash Development Fund](/start-here/development-fund) para saber cómo se utiliza el fondo.

## Recursos

[ZIP 259: Network Upgrade 7](https://zips.z.cash/zip-0259)

[ZIP 218: espaciado objetivo de bloques de 25 segundos](https://zips.z.cash/zip-0218)

[ZIP 237: Mecanismo de Sostenibilidad de la Red](https://zips.z.cash/zip-0237)

[¿Cuál es la economía de Zcash?](https://z.cash/support/faq/)
