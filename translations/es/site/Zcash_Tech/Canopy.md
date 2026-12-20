<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Canopy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Canopy

Canopy se activó en la red principal de Zcash en el bloque 1,046,400 (18 de noviembre de 2020 UTC).

> **Registro histórico.** Esta página describe Canopy tal como era cuando se activó el 18 de noviembre de 2020. Las actualizaciones posteriores de la red pueden haber cambiado estas reglas. Para consultar el estado actual, véase [Actualizaciones de la red](/start-here/network-upgrades).

Canopy es la quinta actualización de la red de Zcash, también denominada Actualización de Red 4 (NU4). Se desplegó mediante [ZIP 251](https://zips.z.cash/zip-0251) y se activó en el bloque 1,046,400 de la red principal el 18 de noviembre de 2020 (UTC), en el mismo momento que el primer halving de la recompensa por bloque de Zcash. Canopy fue principalmente una actualización de gobernanza y monetaria. Puso fin a la recompensa original de los fundadores e inició el nuevo Fondo de Desarrollo de Zcash, que financia a Electric Coin Company, a Zcash Foundation y a beneficiarios independientes de subvenciones. La política que sustenta ese fondo surgió de un extenso proceso de gobernanza comunitaria en 2019.

## De un vistazo

| | |
|---|---|
| **Activación** | Bloque 1,046,400 de la red principal, 18 de noviembre de 2020 (UTC) |
| **También llamada** | Actualización de Red 4 (NU4), quinta actualización de la red de Zcash |
| **Desplegada mediante** | [ZIP 251](https://zips.z.cash/zip-0251) |
| **Cambio principal** | La recompensa de los fundadores se sustituyó por el Fondo de Desarrollo |
| **Porcentaje para el fondo** | 20% de cada recompensa por bloque; los mineros conservan el 80% |
| **Distribución del fondo** | 35% para Bootstrap (ECC), 25% para Zcash Foundation, 40% para subvenciones importantes |
| **Pool Sprout** | A partir de este bloque ya no se puede añadir nuevo valor. Desde NU7 (6 de noviembre de 2026), ZEC que aún permanezca en él no se puede gastar |

## Por qué es importante

Zcash financia su propio desarrollo con las recompensas por bloque, porque no tiene una empresa detrás. La recompensa de los fundadores, que financió sus primeros años, debía terminar con el primer halving. Canopy fue su sustituto: destinó una parte fija de cada recompensa por bloque a un Fondo de Desarrollo y estableció quiénes la reciben. Ese modelo se perfeccionó con actualizaciones posteriores, hasta llegar a [NU6.1](/zcash-tech/nu6-1).

![Antes de Canopy, la recompensa de los fundadores financiaba el desarrollo y estaba previsto que terminara en la primera reducción a la mitad. Después de Canopy, el Fondo de Desarrollo recibe el 20 % de cada recompensa por bloque y continúa hasta la segunda reducción a la mitad en 2024.](/content-images/canopy-founders-to-devfund-010676e799.webp)

## El Fondo de Desarrollo

Canopy puso fin a la recompensa original de los fundadores y la sustituyó por el Fondo de Desarrollo de Zcash. El cambio se aplicó en el mismo bloque que el primer halving de Zcash, cuando la recompensa por bloque bajó de 6.25 ZEC a 3.125 ZEC. Así que los mineros vieron cómo su recompensa se reducía a la mitad el mismo día en que una nueva parte de esa recompensa menor empezó a destinarse al desarrollo.

El fondo debía funcionar durante cuatro años, desde este primer halving en noviembre de 2020 hasta el segundo halving en 2024. La política acordada se documentó en [ZIP 1014](https://zips.z.cash/zip-1014). El mecanismo de consenso que realmente transfiere los fondos es el mecanismo de flujos de financiación: [ZIP 207](https://zips.z.cash/zip-0207) introdujo el método general para dirigir parte del subsidio por bloque a destinatarios definidos, y [ZIP 214](https://zips.z.cash/zip-0214) estableció las reglas específicas y las direcciones de los destinatarios del Fondo de Desarrollo.
## Cómo se divide el dinero

El Fondo de Desarrollo recibe el 20 por ciento de cada recompensa de bloque. Los mineros se quedan con el otro 80 por ciento. Ese 20 por ciento se divide entonces en tres partes, siguiendo ZIP 1014.

1. El 35 por ciento para el Bootstrap Proyecto, la organización matriz de Electric Coin Company.
2. El 25 por ciento para Zcash Foundation.
3. El 40 por ciento para Subvenciones Mayores, que financia trabajo independiente y es administrado por Zcash Foundation. Más adelante, Subvenciones Mayores pasó a llamarse Zcash Community Grants (ZCG).

Si se calculan respecto de la recompensa de bloque completa y no solo del fondo, esas partes equivalen al 7 por ciento para Electric Coin Company, al 5 por ciento para Zcash Foundation y al 8 por ciento para Subvenciones Mayores. Las dos formas de describirlo dan las mismas cifras.

![El Fondo de Desarrollo es el 20 % de cada recompensa por bloque, repartido en un 35 % para Bootstrap y Electric Coin Company, un 25 % para la Fundación Zcash y un 40 % para Major Grants](/content-images/canopy-dev-fund-split-005bf6f2dd.webp)

## El cambio en el pool Sprout

Canopy también empezó a retirar el pool blindado más antiguo. Sprout fue el primer pool blindado de Zcash, y Canopy empezó a retirarlo mediante [ZIP 211](https://zips.z.cash/zip-0211).

Desde el momento en que se activó Canopy, ya no se puede añadir valor al pool Sprout. En términos técnicos, el campo vpub_old de cada JoinSplit debe ser cero. Los fondos que ya están en Sprout aún se pueden retirar, así que nadie queda sin acceso, pero a partir de ahora el pool solo puede reducirse. Este fue un primer paso para dejar obsoleto el pool Sprout heredado en favor de pools blindados más recientes. Más adelante, NU7 hizo imposible gastar ZEC que aún estaba en Sprout; véase [Sprout](/zcash-tech/sprout).

![Antes de Canopy, el valor podía tanto entrar como salir del pool Sprout. Después de Canopy, no puede entrar valor nuevo, pero los retiros siguen permitidos.](/content-images/canopy-sprout-pool-f5166aa049.webp)

## Los extras técnicos

Junto con los cambios de financiación, Canopy incluyó dos propuestas técnicas menores ZIP. [ZIP 212](https://zips.z.cash/zip-0212) cambió la forma en que un destinatario deriva el secreto efímero de Sapling, derivándolo del texto plano de la nota. [ZIP 215](https://zips.z.cash/zip-0215) estableció reglas explícitas para validar firmas Ed25519, de modo que todos los nodos estén de acuerdo sobre cuáles firmas son válidas exactamente.

## Explicación principal

Zcash financia su propio desarrollo con las recompensas de bloque porque no hay ninguna empresa que lo respalde. La recompensa de los fundadores cubrió los primeros años y estaba previsto que terminara en la primera reducción a la mitad, por lo que debía existir un reemplazo antes de esa fecha límite. Canopy fue ese reemplazo: ZIP 207 introdujo el mecanismo general de flujos de financiación que dirige parte del subsidio de bloque a direcciones de destinatarios definidas, y ZIP 214 estableció las reglas y direcciones específicas para el Fondo de Desarrollo. Si se calculan respecto de la recompensa completa y no solo del fondo, las partes son 7% ECC, 5% Zcash Foundation y 8% para Subvenciones Mayores: las mismas cifras descritas de dos maneras.

Canopy también empezó a retirar Sprout, el pool blindado más antiguo de Zcash: desde la activación, el campo vpub_old de cada JoinSplit debe ser cero, por lo que el valor puede salir de Sprout, pero nunca volver a entrar.
## Analogía visual

Canopy es el momento en que termina la etapa de salarios para el fundador de una startup y entra en vigor una constitución: a partir de ese bloque, 20 centavos de cada dólar que emite la red se destinan al mantenimiento y se reparten en proporciones de 35/25/40 entre tres departamentos. Al mismo tiempo, el almacén heredado (Sprout) se sella para impedir nuevos depósitos: cualquiera todavía puede retirar sus bienes, pero ya no se puede ingresar nada nuevo.

## Análisis en profundidad

El flujo de financiación se aplica por consenso, no por confianza: los nodos rechazan los bloques cuya transacción coinbase no pague a los destinatarios definidos las proporciones establecidas. Canopy se programó deliberadamente para el bloque del halving, así que los mineros vieron cómo la recompensa se reducía a la mitad justo cuando una nueva parte de esa recompensa menor empezaba a destinarse al desarrollo. ZIP 212 cambió cómo se deriva el secreto efímero de Sapling (a partir del texto plano de la nota), y ZIP 215 estableció reglas explícitas de aceptación de Ed25519 para que todos los nodos validen las firmas de forma idéntica: cambios pequeños que eliminaron categorías enteras de ambigüedad en el consenso.

## Errores comunes

- **Pensar que Canopy es el halving en sí.** Compartieron un bloque de activación, pero son cambios separados: ZIP 251 (Canopy) frente al calendario de emisión.
- **Interpretar que el 20% se descuenta de la nueva parte de los mineros.** Los mineros conservaron el 80%; el fondo recibe el 20% de la recompensa del bloque.
- **Suponer que los fondos de Sprout se congelaron o destruyeron.** Los retiros siguen siendo posibles: solo se detuvieron los nuevos depósitos.
- **Tratar «35/25/40 del fondo» y «7/5/8 de la recompensa» como repartos diferentes.** Son las mismas cifras calculadas sobre bases distintas.
- **Llamar a Canopy una actualización criptográfica.** Fue principalmente un cambio de gobernanza y política monetaria; los ZIP técnicos fueron ajustes menores.


## Glosario

| Término | Significado en lenguaje sencillo |
|---|---|
| Recompensa de los fundadores | El modelo de financiación original que pagó el desarrollo inicial de Zcash, cuyo fin estaba previsto para el primer halving |
| Fondo de Desarrollo | La parte del 20 por ciento de cada recompensa de bloque que Canopy destinó al desarrollo, vigente hasta el segundo halving |
| Recompensa del bloque (subsidio) | Los nuevos ZEC que se crean y distribuyen al minarse cada bloque |
| Halving | El evento programado en el que la recompensa del bloque se reduce a la mitad |
| Flujo de financiación | El mecanismo de consenso (ZIP 207) que dirige parte del subsidio del bloque a direcciones de destinatarios definidas |
| Pool de Sprout | El pool protegido original de Zcash, al que Canopy dejó de aceptar nuevos fondos |
## Preguntas frecuentes

<FaqItem q="Does Canopy change my ZEC or my privacy?">

No. Canopy trata sobre cómo se financia el desarrollo, además de algunas reglas técnicas. Tus saldos y tus transacciones protegidas no se ven afectados.

</FaqItem>

<FaqItem q="Did Canopy cut the block reward?">

Canopy se activó en el mismo bloque que el primer halving de Zcash, que redujo la recompensa de 6.25 ZEC a 3.125 ZEC. El halving forma parte de la política monetaria de Zcash. La función de Canopy era decidir cómo se utilizaría una parte de esa recompensa menor.

</FaqItem>

<FaqItem q="What is the Development Fund for?">

Financia a las personas que desarrollan Zcash. El dinero va a Electric Coin Company (a través del Bootstrap Pro proyecto), Zcash Foundation y Major Grants, que apoya el trabajo independiente.

</FaqItem>

<FaqItem q="Can I still use funds in the Sprout pool?">

Ya no. Después de Canopy todavía podías retirar los fondos que ya estaban en Sprout, pero no añadir nuevo valor. NU7 se activó el 6 de noviembre de 2026 y rechaza las transacciones de versión 4, el único formato que puede gastar Sprout, por lo que ahora no se pueden gastar los fondos ZEC que quedan en el pool. Consulta [Sprout](/zcash-tech/sprout).

</FaqItem>

<FaqItem q="Is the Development Fund permanent?">

No. Estaba previsto que funcionara durante cuatro años, desde el primer halving en noviembre de 2020 hasta el segundo halving en 2024, para dar tiempo a la comunidad a ver cómo funcionaba antes de volver a evaluarlo.

</FaqItem>

<FaqItem q="How does Canopy relate to NU6 and NU6.1?">

Canopy estableció la división de financiación en tres partes y el mecanismo de flujo de fondos. Las actualizaciones posteriores, entre ellas NU6 y NU6.1, revisaron y reformularon el Fondo de Desarrollo creado sobre esa base.

</FaqItem>

## Comprueba lo que has aprendido

**Canopy se activó exactamente en el mismo bloque que el primer halving de Zcash. ¿Por qué se eligió ese momento y qué habría pasado con la financiación del desarrollo sin Canopy?**

Estaba previsto que la recompensa original para los fundadores terminara en el primer halving. Sin Canopy, toda la recompensa por bloque, menor después del halving, habría ido a parar a los mineros, sin dejar financiación para el desarrollo a nivel de protocolo. Canopy sustituyó la recompensa para los fundadores por el Fondo de Desarrollo en ese mismo bloque, de modo que la financiación continuó sin interrupciones.

## Recursos

- [ZIP 251: Despliegue de la actualización de la red Canopy](https://zips.z.cash/zip-0251)
- [ZIP 1014: Establecimiento de un fondo de desarrollo para ECC, ZF y subvenciones importantes](https://zips.z.cash/zip-1014)
- [ZIP 207: Flujos de financiación](https://zips.z.cash/zip-0207)
- [ZIP 214: Reglas de consenso para un fondo de desarrollo de Zcash](https://zips.z.cash/zip-0214)
- [ZIP 211: Deshabilitar la adición de nuevo valor al fondo de valor de la cadena Sprout](https://zips.z.cash/zip-0211)
- [Actualización de la red Canopy](https://z.cash/upgrade/canopy/)

## Véase también

- [Actualizaciones de la red Zcash](/start-here/network-upgrades)
- [Fondo de Desarrollo](/start-here/development-fund)
- [Política monetaria de Zcash](/start-here/zcash-monetary-policy)
- [Pools blindados](/using-zcash/shielded-pools)
- [NU6.1](/zcash-tech/nu6-1)
- [Gobernanza de Zcash](/zcash-community/zcash-governance)

## Páginas relacionadas

- [Sprout](./Sprout.md) — el pool Canopy dejó de aceptar nuevos depósitos
- [Heartwood](./Heartwood.md) — la actualización anterior de la serie
- [NU5](./NU5.md) — la siguiente actualización, que lanzó Orchard
- [NU6.1](./NU6_1.md) — el refinamiento más reciente de la financiación del desarrollo

---

Serie: [Índice de actualizaciones de la red](/start-here/network-upgrades) · Anterior: [Heartwood](/zcash-tech/heartwood) · Siguiente: [NU5](/zcash-tech/nu5)