<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Blossom

Blossom hizo que los bloques de Zcash llegaran aproximadamente el doble de rápido, sin cambiar la cantidad de ZEC que crea la red con el tiempo. Se activó en la mainnet en el bloque 653,600 el 11 de diciembre de 2019 (UTC).

> **Registro histórico.** Esta página describe Blossom tal como era cuando se activó el 11 de diciembre de 2019. Las actualizaciones posteriores de la red podrían haber cambiado estas reglas. Para consultar el estado actual, véase [Actualizaciones de la red](/start-here/network-upgrades).

## De un vistazo

| | Antes de Blossom | Después de Blossom |
|---|---|---|
| **Tiempo objetivo entre bloques** | 150 segundos | 75 segundos |
| **Recompensa por bloque** | Recompensa completa | Reducida a la mitad |
| **Intervalo entre reducciones a la mitad** | 840,000 bloques | 1,680,000 bloques |
| **ZEC creados por unidad de tiempo** | Sin cambios | Sin cambios |

Blossom es una Zcash [actualización de la red](../start-here/network-upgrades), implementada por [ZIP 206](https://zips.z.cash/zip-0206). Su principal cambio de consenso se define en [ZIP 208](https://zips.z.cash/zip-0208). Electric Coin Company la lideró y anunció.

## Por qué es importante

Cuando envías ZEC, esperas a que un bloque confirme la transacción. Blossom redujo a la mitad el tiempo de espera esperado hasta esa primera confirmación y permitió que la cadena procesara más transacciones en el mismo tiempo. Lo hizo sin crear más ZEC y sin cambiar el momento de las futuras reducciones a la mitad.

## Bloques más rápidos

El intervalo objetivo entre bloques es el tiempo que la red busca mantener entre un bloque y el siguiente. Blossom lo redujo de 150 a 75 segundos ([ZIP 208](https://zips.z.cash/zip-0208)). Los bloques se encuentran mediante prueba de trabajo, por lo que el intervalo real varía, pero el objetivo ahora es encontrar un bloque aproximadamente cada 75 segundos.

De esto se derivan dos cosas:

1. **Más capacidad.** Los bloques llegan aproximadamente el doble de veces, por lo que la cadena puede procesar aproximadamente el doble de transacciones por unidad de tiempo.
2. **Primera confirmación más rápida.** No tienes que esperar tanto al siguiente bloque.

![Antes de Blossom, el intervalo objetivo entre bloques era de 150 segundos, con confirmaciones más lentas y menor capacidad de procesamiento. Después de Blossom, el intervalo objetivo es de 75 segundos, con confirmaciones más rápidas y aproximadamente el doble de capacidad de procesamiento](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## Mantener estable la emisión

Los bloques más rápidos plantean una pregunta: si Zcash hubiera creado el doble de bloques y cada uno siguiera pagando la misma recompensa, la red crearía ZEC el doble de rápido. Blossom lo evita en dos pasos:

1. **Redujo a la mitad la recompensa** pagada por bloque.
2. **Duplicó el intervalo entre reducciones a la mitad**, de 840,000 a 1,680,000 bloques ([ZIP 208](https://zips.z.cash/zip-0208)).

El doble de bloques, cada uno con la mitad de la recompensa, equivale a la misma cantidad de ZEC por unidad de tiempo. El calendario de suministro y el momento de las futuras reducciones a la mitad, en tiempo real, no cambiaron.

![Cómo Blossom mantiene estable la emisión: se producen el doble de bloques de 75 segundos, la recompensa por bloque se reduce a la mitad, el intervalo entre reducciones a la mitad se duplica, por lo que la emisión total a lo largo del tiempo se mantiene igual](/content-images/blossom-emission-balance-f2443e29ab.webp)

## Una actualización obligatoria

Blossom fue un cambio de consenso bilateral, así que todos los nodos tuvieron que actualizarse para seguir la cadena ([ZIP 206](https://zips.z.cash/zip-0206)). Se activó en el bloque 653,600 y tiene su propio ID de rama de consenso, una etiqueta que permite a los nodos y las transacciones confirmar que siguen las reglas de Blossom. Usó el mecanismo estándar de actualización de red de Zcash ([ZIP 200](https://zips.z.cash/zip-0200)).

## El lugar de Blossom

Blossom fue la tercera actualización de red de Zcash, después de Overwinter y Sapling, y antes de Heartwood y Canopy. Sapling rediseñó la criptografía de las transacciones protegidas. Blossom se centró en la escalabilidad y la velocidad, y no añadió nuevas funciones de privacidad.

## Glosario

| Término | Significado en lenguaje sencillo |
|---|---|
| Intervalo objetivo entre bloques | El tiempo que la red busca mantener entre un bloque y el siguiente |
| Recompensa por bloque | Los nuevos ZEC que se crean y se pagan cuando se mina cada bloque |
| Intervalo entre reducciones a la mitad | Cuántos bloques pasan entre cada reducción a la mitad de la recompensa por bloque |
| ID de rama de consenso | Una etiqueta que indica qué conjunto de reglas de la red sigue un nodo o una transacción |
| Cambio de consenso bilateral | Un cambio de reglas que todos los nodos deben adoptar para permanecer en la red |
| Actualización de red (NU) | Un cambio coordinado en las reglas de consenso de Zcash, que se activa a una altura de bloque determinada |

## Preguntas frecuentes

<FaqItem q="Does Blossom change how much ZEC exists or when halvings happen?">

No. La recompensa por bloque se redujo a la mitad y el intervalo entre reducciones a la mitad se duplicó al mismo tiempo, por lo que la cantidad de ZEC creada por unidad de tiempo y el momento de las futuras reducciones a la mitad se mantuvieron iguales.

</FaqItem>

<FaqItem q="Does Blossom change my ZEC or my privacy?">

No. Blossom cambió el tiempo entre bloques y el cálculo de las recompensas. No afectó tus saldos ni tus transacciones protegidas.

</FaqItem>

<FaqItem q="What does 75 seconds actually mean?">

Es un objetivo, no una garantía. Los bloques se encuentran mediante prueba de trabajo, por lo que el intervalo real entre bloques varía. La red busca encontrar aproximadamente uno cada 75 segundos, en lugar de cada 150.

</FaqItem>

<FaqItem q="Did I have to do anything when Blossom activated?">

Si ejecutabas un nodo completo, tenías que actualizarlo porque Blossom era obligatoria. Si usabas una billetera, necesitabas una versión compatible con las nuevas reglas.

</FaqItem>

<FaqItem q="Why halve the block reward at all?">

Porque ahora los bloques llegan el doble de rápido. Reducir a la mitad la recompensa por bloque evita que la red cree ZEC el doble de rápido.

</FaqItem>

## Comprueba lo que has aprendido

**Blossom hizo que los bloques de Zcash llegaran aproximadamente el doble de veces. ¿Por qué eso no duplicó la tasa a la que se crea ZEC nuevo?**

Porque Blossom también redujo a la mitad la recompensa pagada por bloque y duplicó el intervalo entre reducciones a la mitad. El doble de bloques, cada uno con la mitad de la recompensa, equivale a la misma cantidad de ZEC por unidad de tiempo.

## Recursos

- [ZIP 208: Intervalo objetivo entre bloques más corto](https://zips.z.cash/zip-0208)
- [ZIP 206: Despliegue de la actualización de la red Blossom](https://zips.z.cash/zip-0206)
- [Actualización de la red Blossom](https://z.cash/upgrade/blossom/)
- [La actualización Blossom mejora la velocidad, la escalabilidad y la capacidad (Electric Coin Company)](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

## Véase también

- [Actualizaciones de la red Zcash](../start-here/network-upgrades)
- [Política monetaria de Zcash](../start-here/zcash-monetary-policy)
- [¿Qué son ZEC y Zcash?](../start-here/what-is-zec-and-zcash)
- [Nodos completos](../zcash-tech/full-nodes)
- [NU6.1](../zcash-tech/nu6-1)

---

Serie: [Índice de actualizaciones de la red](../start-here/network-upgrades) · Anterior: [Sapling](../zcash-tech/sapling) · Siguiente: [Heartwood](../zcash-tech/heartwood)