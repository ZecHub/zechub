<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Política monetaria

## En resumen

* Zcash tiene una oferta fija de 21 millones de ZEC, el mismo límite que Bitcoin.
* Desde que NU7 se activó el 6 de noviembre de 2026, se genera un bloque nuevo aproximadamente cada 25 segundos y se crean 0.52083333 ZEC.
* Esto suma alrededor de 1,800 nuevos ZEC al día, la misma cantidad diaria que antes de NU7.
* Desde NU8 (bloque 3,685,000, el 17 de diciembre de 2026), la recompensa de cada bloque se divide así: 80% para el minero, 8% para la caja de fondos de Future Dev and Legal Defense Fund y 12% para la caja de fondos de Deferred Dev Fund.
* La recompensa por bloque se reduce a la mitad aproximadamente cada cuatro años. Se espera que el próximo halving ocurra hacia finales de noviembre de 2028.

## Explicación principal

### ¿Cuál es la economía de Zcash?

La base monetaria de Zcash es igual a la oferta fija de Bitcoin: 21 millones de unidades monetarias de ZEC. En promedio, cada 25 segundos (antes de que NU7 se activara el 6 de noviembre de 2026, cada 75 segundos), se mina un nuevo [bloque](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.) en la blockchain de Zcash y entra en circulación una recompensa por bloque de 0.52083333 ZEC. Antes de NU7, la recompensa era de 1.5625 ZEC por bloque; [ZIP 218](https://zips.z.cash/zip-0218) dividió por tres tanto la recompensa como el tiempo entre bloques, por lo que la cantidad de nuevos ZEC al día no cambió.

Desde que NU8 se activó en el bloque 3,685,000, el 17 de diciembre de 2026, los 0.52083333 ZEC se dividen así: 80% para el minero (0.41666668 ZEC, más las comisiones por transacción), 8% para la caja de fondos de Future Dev and Legal Defense Fund (0.04166666 ZEC) y 12% para la caja de fondos de Deferred Dev Fund (0.06249999 ZEC). El flujo del 8% de Zcash Community Grants terminó con NU8 ([ZIP 1018](https://zips.z.cash/zip-1018)). La caja de fondos Deferred del 12% no cambió.

La recompensa por bloque se reduce a la mitad aproximadamente cada cuatro años, hasta que los 21 millones de ZEC estén en circulación. La inflación de Zcash reproduce casi exactamente la de Bitcoin. Cabe señalar que, a medida que se crean nuevas monedas, la inflación disminuye y, con cada halving, la tasa baja de forma significativa.

## Analogía / Cómo se ve

Imagina un dispensador de monedas frente a una bóveda sellada. La bóveda contiene 21 millones de ZEC en total y nadie puede añadirle ni una sola moneda.

Cada 25 segundos, el dispensador deja caer un pequeño puñado de monedas nuevas: 0.52083333 ZEC. El minero que encontró el bloque se queda con el 80% del puñado. El 8% va a la caja de fondos de Future Dev and Legal Defense Fund. El 12% restante va a la caja de fondos de Deferred Dev Fund.

Aproximadamente cada cuatro años, el puñado se reduce a la mitad. Eso es el halving.

NU7 hizo que los puñados cayeran tres veces más a menudo y que cada uno fuera tres veces más pequeño. La cantidad de monedas nuevas al día se mantuvo igual.

## Análisis en profundidad

### Nuevos ZEC al día, periodo por periodo

Los halvings reducen la recompensa por bloque. Los bloques más rápidos (Blossom en 2019 y NU7 en 2026) también reducen la recompensa por bloque junto con el tiempo entre bloques, por lo que la cantidad diaria se mantiene igual.

| Periodo | Tiempo entre bloques | Recompensa por bloque | Nuevos ZEC al día |
|:--|:--|:--|:--|
| Etapa inicial, de 2016 a 2019 | 150 segundos | 12.5 ZEC | 7,200 |
| [Blossom](/zcash-tech/blossom), de diciembre de 2019 a noviembre de 2020 | 75 segundos | 6.25 ZEC | 7,200 |
| Primer halving ([Canopy](/zcash-tech/canopy)), de noviembre de 2020 a noviembre de 2024 | 75 segundos | 3.125 ZEC | 3,600 |
| Segundo halving ([NU6](/zcash-tech/nu6)), de noviembre de 2024 a noviembre de 2026 | 75 segundos | 1.5625 ZEC | 1,800 |
| [NU7](/zcash-tech/nu7), de noviembre de 2026 a finales de 2028 | 25 segundos | 0.52083333 ZEC | 1,800 |
| Tercer halving, previsto para finales de noviembre de 2028 | 25 segundos | La mitad de la recompensa actual | alrededor de 900 |

Cada cifra diaria se obtiene al multiplicar la recompensa por bloque por la cantidad de bloques de un día (86,400 segundos divididos por el tiempo entre bloques). El tiempo real entre bloques varía un poco, por lo que la emisión diaria efectiva fluctúa ligeramente en torno a estas cifras.

Desde NU8, el 8% ya no se destina a Zcash Community Grants. Se acumula en la caja de fondos de Future Dev and Legal Defense Fund hasta el tercer halving. La caja de fondos Deferred del 12% no cambió.

### Cuándo ocurrirá el próximo halving

NU7 hizo que los bloques se generaran tres veces más a menudo, por lo que cambió el número de bloque en que ocurrirá el próximo halving. Está previsto para el bloque 6,132,390, hacia finales de noviembre de 2028 ([ZIP 259](https://zips.z.cash/zip-0259)). Algunos artículos antiguos indican el bloque 4,406,400. Esa cifra era correcta antes de NU7.

### Comisiones y el Mecanismo de sostenibilidad de la red

Desde NU7, el 60% de las comisiones por transacción de cada bloque se retira de circulación y se conserva en una reserva pública. A partir del bloque 8,939,664, previsto para febrero de 2031, cada bloque distribuirá una parte fija de esa reserva a los mineros, además de la recompensa habitual por bloque. El límite de 21 millones no cambia. La página sobre [Mecanismo de sostenibilidad de la red](/zcash-tech/network-sustainability-mechanism) explica cómo funciona.

## Páginas relacionadas

- [NU7](/zcash-tech/nu7): La actualización que introdujo los bloques de 25 segundos y la recompensa actual por bloque.
- [NU8](/zcash-tech/nu8): La actualización que redirigió el antiguo flujo del 8% de ZCG a la caja de fondos de Future Dev and Legal Defense Fund.
- [Mecanismo de sostenibilidad de la red](/zcash-tech/network-sustainability-mechanism): Adónde va el 60% de las comisiones de cada bloque y cuándo vuelve a circular.
- [Fondo de desarrollo](/start-here/development-fund): La historia de la parte de la recompensa por bloque destinada al desarrollo.
- [Actualizaciones de red](/start-here/network-upgrades): Todas las actualizaciones de Zcash, con sus fechas y alturas de bloque.
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): La organización que recibió el 8% hasta NU8.
- [Zcash Pools de minado](/using-zcash/zcash-mining-pools): Donde la mayoría de los mineros obtienen su parte de la recompensa por bloque.

### Recursos

[¿Cuál es la economía de Zcash?](https://z.cash/support/faq/#:~:text=Zcash's%20monetary%20base%20is%20the,3.125%20ZEC%20comes%20into%20circulation.)

[ZIP 218: Intervalo objetivo de 25 segundos entre bloques](https://zips.z.cash/zip-0218)

[ZIP 259: Despliegue de la actualización de red NU7](https://zips.z.cash/zip-0259)

[ZIP 1015](https://zips.z.cash/zip-1015)

[ZIP 1018: Caja de fondos de Future Dev and Legal Defense Fund](https://zips.z.cash/zip-1018)

**Última actualización:** diciembre de 2026
