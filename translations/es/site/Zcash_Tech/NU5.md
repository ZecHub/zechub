<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU5.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU5

NU5 se activó en la red principal de Zcash en el bloque 1,687,104 (31 de mayo de 2022 UTC).

> **Registro histórico.** Esta página describe NU5 tal como era cuando se activó el 31 de mayo de 2022. Las actualizaciones posteriores de la red pueden haber cambiado estas reglas. Para consultar el estado actual, véase [Actualizaciones de la red](/start-here/network-upgrades).

NU5 (Actualización de red 5) es la sexta [actualización de la red](../start-here/network-upgrades) de Zcash, desplegada por [ZIP 252](https://zips.z.cash/zip-0252). Es una importante actualización criptográfica. Introdujo el protocolo de pagos blindados Orchard, basado en el sistema de pruebas Halo 2, junto con las direcciones unificadas y un nuevo formato de transacción de versión 5. NU5 se incluyó en la versión v5.0.0 de Electric Coin Company zcashd. Desde entonces, zcashd se ha retirado; véase [Nodos completos](/zcash-tech/full-nodes).

## De un vistazo

| | |
|---|---|
| **Activación** | Bloque 1,687,104 de la red principal, 31 de mayo de 2022 (UTC) |
| **También llamada** | Actualización de red 5, la sexta actualización de red de Zcash |
| **Desplegada por** | [ZIP 252](https://zips.z.cash/zip-0252), incluida en zcashd 5.0.0 |
| **Id. de rama de consenso** | c2d6d0b4 |
| **Cambios principales** | Pool Orchard basado en Halo 2 ([ZIP 224](https://zips.z.cash/zip-0224)), direcciones unificadas ([ZIP 316](https://zips.z.cash/zip-0316)), transacciones de versión 5 ([ZIP 225](https://zips.z.cash/zip-0225)) |
| **Configuración de confianza** | Ninguna para Orchard |
| **Desde Ironwood** | Orchard solo permite gastar (NU6.3, 28 de julio de 2026) |

## Por qué es importante

La confiabilidad de un pool blindado depende de la configuración que lo creó. Los dos primeros pools blindados de Zcash, Sprout y Sapling, necesitaron cada uno una ceremonia de configuración de confianza única para generar sus parámetros secretos. Si esos parámetros se hubieran conservado en lugar de destruirse, alguien podría haber creado ZEC falsos sin que nadie lo notara. El pool Orchard de NU5 elimina esa preocupación al usar el sistema de pruebas Halo 2, que no requiere dicha ceremonia.

## La configuración de confianza

[Orchard](../zcash-tech/orchard) es el protocolo blindado introducido por NU5 y definido en [ZIP 224](https://zips.z.cash/zip-0224). Se basa en el sistema de pruebas Halo 2, que utiliza una técnica llamada aritmetización de tipo PLONKish sobre el ciclo de curvas Pallas y Vesta. El beneficio práctico es sencillo: Halo 2 no requiere una configuración de confianza ni una cadena de referencia estructurada, por lo que no hay parámetros secretos que puedan usarse indebidamente.

Tanto Sprout como Sapling dependían de una configuración de confianza. Un grupo de personas realizó una ceremonia para crear los parámetros de cada pool, y todos debían confiar en que al menos una de ellas destruyera su parte del secreto. Orchard elimina esa suposición. Los pools anteriores siguen existiendo después de NU5, por lo que la garantía de que no se necesita configuración se aplica a los fondos que tienes en el pool Orchard.

![Antes de NU5, Sprout y Sapling necesitaban una ceremonia de configuración confiable. Después de NU5, el pool Orchard usa el sistema Halo 2 y no necesita una configuración confiable.](/content-images/nu5-trusted-setup-5447dbe3f2.webp)
## Qué cambió NU5

NU5 agrupa varios cambios de consenso, todos activados juntos en el bloque 1,687,104.

1. Añadió el pool blindado Orchard (ZIP 224), el protocolo basado en Halo 2 descrito anteriormente.
2. Añadió el formato de transacción versión 5 (ZIP 225), una estructura reorganizada con regiones separadas para los datos transparentes, Sapling y los nuevos datos de Orchard. Se eliminaron los campos Sprout, y el formato anterior versión 4 siguió siendo válido tras la activación.
3. Introdujo las direcciones unificadas y las claves de visualización unificadas (ZIP 316), que se explican en la siguiente sección.
4. Adoptó la no maleabilidad del identificador de transacción (ZIP 244), una nueva forma de calcular el ID de una transacción que separa lo que hace una transacción de las pruebas y firmas que la autorizan.
5. Adoptó codificaciones canónicas de puntos de Jubjub (ZIP 216) para eliminar las codificaciones no estándar y restringir las reglas sobre qué se considera una transacción válida.
6. Habilitó la retransmisión de transacciones versión 5 a través de la red entre pares (ZIP 239).

NU5 también actualizó varios ZIP existentes (32, 203, 209, 212, 213, 221 y 401) para que tuvieran en cuenta el nuevo pool de Orchard.

## Direcciones unificadas

Antes de NU5, cada pool tenía su propio tipo de dirección, y el remitente tenía que saber cuál querías. Las direcciones unificadas, definidas en [ZIP 316](https://zips.z.cash/zip-0316), cambian eso. Una sola dirección unificada puede incluir receptores de más de un pool, así que la cartera del remitente simplemente elige el mejor que admite.

![Una dirección unificada agrupa receptores de varios pools: un receptor transparente, un receptor Sapling y un nuevo receptor Orchard](/content-images/nu5-unified-address-6e2c84f66e.webp)

Las claves de visualización unificadas funcionan de la misma manera para la visualización. Ofrecen visibilidad de solo lectura en los pools que abarca una dirección. Para obtener más información, consulta la página de [Claves de visualización](../zcash-tech/viewing-keys).

## Dónde encaja NU5

NU5 siguió a las actualizaciones anteriores de Zcash: Overwinter, Sapling, Blossom, Heartwood y Canopy. Se activó en la red principal el 31 de mayo de 2022. El ciclo de curvas de Orchard se eligió porque admite la recursión, que sienta las bases para trabajos posteriores de escalabilidad. NU5 es el predecesor directo de la línea de actualizaciones NU6 y NU6.x, que se basó en el pool de Orchard y luego lo corrigió.

## Explicación principal

El problema de la configuración de confianza: Sprout (2016) y Sapling (2018) requirieron cada uno una ceremonia única para generar parámetros secretos, y la seguridad dependía de que al menos un participante destruyera su fragmento. Si todos los participantes hubieran conservado en secreto una copia, habría sido posible falsificar ZEC. Orchard elimina por completo esa suposición: Halo 2 no usa una configuración de confianza ni una cadena de referencia estructurada, así que no hay ningún secreto que pueda usarse indebidamente.

NU5 agrupó varios cambios de consenso, activados juntos: el pool de Orchard (ZIP 224), el formato de transacción versión 5 (ZIP 225), las direcciones unificadas (ZIP 316), la no maleabilidad del ID de transacción (ZIP 244), las codificaciones canónicas de puntos de Jubjub (ZIP 216) y la retransmisión entre pares de transacciones v5 (ZIP 239). También actualizó los ZIP 32, 203, 209, 212, 213, 221 y 401 para tener en cuenta el nuevo pool.
## Analogía visual

Los pools más antiguos son como cajas fuertes cuya combinación se generó en una ceremonia grupal única: confías en que cada participante destruyó su copia. Orchard es una caja fuerte cuya cerradura se vuelve a verificar en cada uso: no hay ceremonia, ni secreto maestro, ni nada que se pudiera haber conservado. Las direcciones unificadas son una tarjeta de presentación que enumera todas las entradas —transparentes, Sapling, Orchard—, y el visitante elige la puerta que realmente puede abrir.

## Análisis detallado

Halo 2 usa una aritmetización al estilo PLONK en el ciclo de curvas Pallas y Vesta: dos curvas compatibles con emparejamientos que se complementan entre sí, lo que permite la recursión: pruebas que verifican otras pruebas. Esa recursión es la base sobre la que se apoya el trabajo posterior de escalado de Zcash. El diseño de transacciones v5 separa las regiones transparente, Sapling y Orchard, y elimina los campos Sprout; el formato de la versión 4 anterior siguió siendo válido después de la activación. ZIP 244 vuelve a calcular el id de transacción a partir de lo que hace una transacción, no de las pruebas y firmas que la autorizan, cerrando vectores de maleabilidad.

## Errores comunes

- **Pensar que NU5 eliminó la configuración confiable para todos los pools.** Solo Orchard está libre de ceremonia; los parámetros de Sapling siguen existiendo, por lo que la garantía de ausencia de configuración confiable se aplica a los fondos mantenidos en Orchard.
- **Suponer que las direcciones o billeteras antiguas dejaron de funcionar.** NU5 añadió opciones; los tipos de dirección de cada pool y el formato de transacción v4 siguieron siendo válidos.
- **Confundir Orchard con Halo 2.** Orchard es el protocolo/pool protegido; Halo 2 es el sistema de pruebas que utiliza.
- **Tratar las direcciones unificadas como el único tipo de dirección.** Son un formato adicional que puedes adoptar cuando tu billetera las admite.
- **Creer que NU5 cambió la emisión o la privacidad existente.** Añadió un pool y formatos; no afectó al ZEC existente ni a su privacidad.


## Qué ocurrió después con Orchard

Orchard funcionó durante cuatro años antes de que saliera a la luz un fallo. A finales de mayo de 2026, el investigador Taylor Hornby encontró un error de solidez en el circuito Orchard: faltaba una restricción en un componente (CVE-2026-54496), que estaba presente desde NU5. No hay pruebas de que se haya explotado.

1. **2 de junio de 2026:** una bifurcación blanda de emergencia pausó las transacciones de Orchard.
2. **3 de junio de 2026:** [NU6.2](/zcash-tech/nu6-2) corrigió el circuito y volvió a habilitar Orchard.
3. **28 de julio de 2026:** [Ironwood (NU6.3)](/zcash-tech/ironwood) añadió un nuevo pool protegido. Orchard pasó a ser solo para gastar: el valor puede salir de él, pero no puede entrar en él ningún valor nuevo.

Las direcciones unificadas siguen funcionando, porque Ironwood usa la misma estructura de receptores que Orchard. La página de [Halo](/zcash-tech/halo) explica el error con más detalle.
## Glosario

| Término | Significado en lenguaje sencillo |
|---|---|
| Actualización de red (NU) | Un cambio coordinado en las reglas de consenso de Zcash, activado a una altura de bloque determinada |
| Orchard | El pool protegido que introdujo NU5, basado en el sistema de pruebas Halo 2 |
| Halo 2 | El sistema de pruebas que sustenta Orchard y que no necesita una configuración confiable |
| Configuración confiable | Una ceremonia que se realiza una sola vez, que genera los parámetros secretos de un pool y que requiere confiar en que estos se destruyan |
| Dirección unificada | Una única dirección que puede incluir receptores de más de un pool (ZIP 316) |
| Identificador de rama de consenso | Un identificador que indica a qué conjunto de reglas pertenece una transacción |

## Preguntas frecuentes

<FaqItem q="Does NU5 change my ZEC or my privacy?">

No. NU5 añadió un nuevo pool protegido y un nuevo formato de dirección. Tu ZEC existente no se ve afectado y tu privacidad no se reduce. En ese momento, mover fondos a Orchard te permitía usar un pool que no necesita una configuración confiable. Orchard ya no acepta nuevos fondos desde Ironwood (NU6.3), así que los nuevos fondos protegidos se envían al pool Ironwood.

</FaqItem>

<FaqItem q="What is Orchard?">

Orchard es el protocolo protegido de Zcash, introducido por NU5. Funciona con el sistema de pruebas Halo 2, por lo que no necesita una ceremonia de configuración confiable.

</FaqItem>

<FaqItem q="Do I have to do anything?">

No. Una billetera compatible gestiona NU5 por ti. Puedes seguir usando direcciones antiguas y empezar a usar direcciones unificadas cuando tu billetera las ofrezca.

</FaqItem>

<FaqItem q="What is a Unified Address?">

Una única dirección que puede contener receptores de más de un pool. La billetera del remitente elige el pool que admite, así que no tienes que proporcionar una dirección distinta para cada tipo.

</FaqItem>

<FaqItem q="Does NU5 remove the trusted setup from my older funds?">

No, no retroactivamente. Orchard no necesita una configuración confiable, pero los parámetros anteriores del pool Sapling siguen existiendo después de NU5. La garantía de que no se necesita configuración se aplica a los fondos que se encuentran en el pool Orchard.

</FaqItem>

<FaqItem q="Did the old transaction format stop working?">

No en ese momento. NU5 añadió el formato de versión 5, y el formato anterior de versión 4 siguió siendo válido después de la activación. NU7 hizo que las transacciones de versión 4 dejaran de ser válidas al activarse el 6 de noviembre de 2026 ([ZIP 259](https://zips.z.cash/zip-0259), que implementa ZIP 2003).

</FaqItem>

## Comprueba lo que has entendido

**Sprout y Sapling necesitaban una ceremonia de configuración confiable. ¿Qué cambió al respecto el pool Orchard de NU5 y por qué es importante?**

Orchard se basa en el sistema de pruebas Halo 2, que no necesita configuración confiable ni una cadena de referencia estructurada. Esto elimina el riesgo de que los parámetros secretos restantes puedan utilizarse alguna vez para falsificar ZEC. La garantía se aplica a los fondos que se encuentran en el pool Orchard. Los parámetros anteriores de Sapling siguen existiendo después de NU5.
## Recursos

- [ZIP 252: Despliegue de la actualización de la red NU5](https://zips.z.cash/zip-0252)
- [ZIP 224: Protocolo blindado de Orchard](https://zips.z.cash/zip-0224)
- [ZIP 225: Formato de transacción de la versión 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Direcciones unificadas y claves de visualización unificadas](https://zips.z.cash/zip-0316)
- [Actualización de la red 5](https://z.cash/upgrade/nu5/)
- [Electric Coin Company: lanzamiento de zcashd 5.0.0](https://electriccoin.co/blog/new-release-5-0-0/)

## Véase también

- [Actualizaciones de la red de Zcash](../start-here/network-upgrades)
- [Pools protegidos](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Claves de visualización](../zcash-tech/viewing-keys)
- [NU6.1](../zcash-tech/nu6-1)

## Páginas relacionadas

- [Orchard](./Orchard.md) — cómo funciona el protocolo blindado NU5 que se introdujo
- [Halo](./Halo.md) — el sistema de pruebas sin configuración de confianza que está detrás de Orchard
- [Direcciones unificadas](./Unified_Addresses.md) — análisis en profundidad de ZIP y el direccionamiento 316
- [Sapling](./Sapling.md) — el pool blindado anterior, que sigue ligado a su ceremonia
- [NU6](./NU6.md) — la siguiente actualización, basada en el pool Orchard
- [zk_SNARKS](./zk_SNARKS.md) — la tecnología de conocimiento cero subyacente

---

Serie: [Índice de actualizaciones de la red](../start-here/network-upgrades) · Anterior: [Canopy](../zcash-tech/canopy) · Siguiente: [NU6](../zcash-tech/nu6)