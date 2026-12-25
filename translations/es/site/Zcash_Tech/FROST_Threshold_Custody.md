<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST y custodia con umbral para ZEC blindado

La custodia con umbral de FROST sigue apareciendo en conversaciones sobre Zcash, pero no siempre se explica el concepto en términos sencillos. Esta página explica qué significa, cuándo realmente la necesitas, cuáles son las ventajas y desventajas, y qué herramientas la admiten actualmente. Para conocer la criptografía que la sustenta, consulta [Página técnica de FROST](/zcash-tech/frost).

## ¿Cuándo deberías usar la custodia con umbral?

La custodia con umbral tiene sentido cuando **perder una clave o a una persona no debería significar perder los fondos**.

| Situación | Por qué ayuda la custodia con umbral |
|-----------|--------------------------------------|
| **Tesorería de una DAO o de un equipo** | Ningún administrador puede retirar fondos unilateralmente; se requiere consenso |
| **Plataforma de intercambio o custodio** | Distribuye el riesgo de las claves entre zonas de seguridad o empleados |
| **Almacenamiento en frío personal (con familiares de confianza)** | Esquema 2-de-3 entre tú y dos familiares: si mueres o pierdes el acceso, los fondos no se pierden |
| **Depósito en garantía** | El comprador, el vendedor y el árbitro tienen cada uno una parte; los fondos se liberan cuando dos están de acuerdo |
| **Desembolso de subvenciones de alto valor** | Al estilo de ZCG: requiere varios firmantes independientes antes de realizar el pago |
| **Gestión de claves de desarrolladores** | Evita amenazas internas: ningún ingeniero puede retirar fondos del protocolo por sí solo |

Probablemente **no** necesitas custodia con umbral para una cartera personal que solo tú controlas, para cantidades pequeñas o para situaciones en las que la coordinación adicional supere la reducción del riesgo.

## ¿Qué es FROST en términos sencillos?

Imagina que tres socios comerciales tienen cada uno una parte de una clave. Para gastar desde su cartera compartida, dos de los tres deben estar de acuerdo y firmar conjuntamente. La transacción resultante es idéntica a un envío individual normal: ningún observador puede saber por la cadena de bloques que participaron varias personas.

FROST (**Firmas de umbral Schnorr con rondas flexibles optimizadas**) es el protocolo criptográfico que lo hace posible para Zcash blindado. Fue creado por Chelsea Komlo (Universidad de Waterloo / Zcash Foundation) e Ian Goldberg.

Propiedades clave:

- **De umbral**: solo deben participar t de n firmantes (p. ej., 2-de-3, 3-de-5)
- **Blindado**: funciona dentro del conjunto de privacidad de Orchard; los importes, el remitente y el destinatario se mantienen privados
- **Indistinguible**: la firma final tiene el mismo aspecto que la de cualquier otra transacción blindada de Zcash
- **No custodial**: ninguna de las partes tiene nunca la clave completa, ni siquiera el coordinador
## En qué se diferencia de la multifirma transparente

Zcash ha admitido durante mucho tiempo la multifirma transparente: se requieren varias claves para gastar desde una dirección t. Pero la multifirma transparente tiene un coste significativo para la privacidad: **la estructura de la multifirma, todas las claves públicas y todos los firmantes son visibles en la cadena de bloques**.

FROST lo resuelve operando dentro del pool blindado:

<div className="hidden md:block">

| | Multisig transparente | Umbral FROST (blindado) |
|--|---------------------|--------------------------|
| Pool | Transparente (público) | Orchard (blindado) |
| Firmantes visibles on-chain | Sí: todas las claves públicas expuestas | No: indistinguible de un gasto de un solo firmante |
| Importes visibles | Sí | No |
| Coordinación necesaria | Script on-chain | Ronda de comunicación off-chain |
| Privacidad | Ninguna | Privacidad blindada total |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Pool**

Multisig transparente: Transparente (público)

Umbral FROST (blindado): Orchard (blindado)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Firmantes visibles on-chain**

Multisig transparente: Sí: todas las claves públicas expuestas

Umbral FROST (blindado): No: indistinguible de un gasto de un solo firmante

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Importes visibles**

Multisig transparente: Yes

Umbral FROST (blindado): No

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coordinación necesaria**

Multisig transparente: Script on-chain

Umbral FROST (blindado): Ronda de comunicación off-chain

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Privacidad**

Multisig transparente: ninguna

Umbral FROST (blindado): privacidad blindada total

</div>

</div>

## Cómo funciona una sesión de firma

1. **Configuración (una vez):** Los n participantes realizan una ceremonia de generación distribuida de claves (DKG). Cada uno obtiene un fragmento privado; se deriva una clave pública compartida. Ninguna parte conoce la clave privada completa.

2. **Coordinar a los firmantes:** Cuando se necesita realizar un gasto, un coordinador (que puede ser uno de los firmantes) recopila compromisos de t participantes dispuestos a firmar.

3. **Ronda 1:** Cada firmante participante genera un nonce y difunde un compromiso (público, no sensible).

4. **Ronda 2:** Cada firmante participante calcula su firma parcial usando su fragmento privado y la difunde.

5. **Agregación:** El coordinador combina las t firmas parciales en una única firma final de Schnorr —indistinguible en la cadena de bloques de una firma de una sola parte.

6. **Difusión:** La transacción se difunde a la red Zcash como de costumbre.

Si algún firmante envía una firma parcial incorrecta, el protocolo lo identifica y se interrumpe (se le excluye de las sesiones futuras). La coordinación se realiza fuera de la cadena: la cadena de bloques solo ve la transacción final.

## Cómo elegir el umbral

| Configuración | Resiliencia | Riesgo |
|-------|-----------|------|
| 1-de-1 | Sin resiliencia: un único punto de fallo | La pérdida de la clave = pérdida permanente |
| 2-de-2 | Se necesitan ambos firmantes: sin tolerancia a fallos | Si uno no está disponible = fondos congelados |
| 2-de-3 | Se puede perder un fragmento o que no esté disponible | Menor margen de seguridad que 3-de-5 |
| 3-de-5 | Se pueden perder dos fragmentos; seguridad sólida | Más coordinación |
| 3-de-7 | Nivel institucional; tolera dos fallos | Alto coste de coordinación |

Un punto de partida práctico para la mayoría de los equipos: **2-de-3** (resiliente, coordinación mínima) o **3-de-5** (nivel institucional, mayor seguridad).
## Compromisos y limitaciones

- **Sobrecarga de coordinación.** Los firmantes deben estar en línea simultáneamente (o casi) para completar una ronda de firma. Si tus t firmantes están repartidos entre distintas zonas horarias o tienen conexiones poco fiables, gastar requiere una coordinación que una cartera individual no necesita.
- **No se puede firmar si no hay quórum.** Si no están disponibles suficientes titulares de claves (por enfermedad, viaje o falta de respuesta), los fondos no se pueden gastar temporalmente. Elige cuidadosamente tu umbral y la cantidad de fragmentos: 2 de 3 ofrece más resiliencia que 2 de 2.
- **Ceremonia de generación de claves.** Configurar FROST requiere una ceremonia de generación distribuida de claves (DKG) en la que todos los n participantes estén conectados al mismo tiempo. Es un evento único, pero debe realizarse con cuidado: si los participantes se ven comprometidos durante la DKG, la seguridad queda socavada.
- **Las herramientas aún están madurando.** FROST para Zcash es relativamente nuevo. FROST es un estándar publicado ([RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), junio de 2024), pero las integraciones con billeteras son limitadas. Es de esperar que haya algunos aspectos poco pulidos en comparación con una billetera estándar de una sola clave.
- **Complejidad de la recuperación.** Perder un fragmento no es el fin del mundo (esa es la finalidad del umbral), pero los planes de recuperación deben documentarse de antemano. ¿Quién guarda las copias de seguridad? ¿Qué ocurre si se pierden dos fragmentos a la vez?

## Quién usa FROST

<div className="hidden md:block">

| Proyecto | Qué es | Úsalo para |
| --- | --- | --- |
| **2** | Implementaciones en Rust de 3 mantenidas por la Zcash Foundation y documentadas en el ZF FROST Book. | Implementación de referencia para desarrollar y probar |
| **4** | Cuentas blindadas multifirma construidas sobre FROST, con generación distribuida de claves y sin coordinador centralizado. El sucesor con mantenimiento de Ywallet. Consulta 5. | Multisig práctica con una billetera |
| **6** | Una integración temprana de FROST. Ywallet ya no tiene mantenimiento y no se actualizará para Ironwood. | Solo lectura de contexto |
| **Coinbase (fuera de Zcash)** | Una implementación de FROST en producción para sus sistemas de firma con umbral, para Bitcoin, sin la etapa de preprocesamiento y con el rol de agregador compartido entre todos los participantes. | Prueba de que el modelo funciona a escala de producción |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**7**

Implementaciones en Rust de 8 mantenidas por la Zcash Foundation y documentadas en el ZF FROST Book.

*Implementación de referencia para desarrollar y probar.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**9**

Cuentas blindadas multifirma construidas sobre FROST, con generación distribuida de claves y sin coordinador centralizado. El sucesor con mantenimiento de Ywallet. Consulta 10.

*Multisig práctica con una billetera.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**11**

Una integración temprana de FROST. Ywallet ya no tiene mantenimiento y no se actualizará para Ironwood.

*Solo lectura de contexto.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coinbase (fuera de Zcash)**

Una implementación de FROST en producción para sus sistemas de firma con umbral, para Bitcoin, sin la etapa de preprocesamiento y con el rol de agregador compartido entre todos los participantes.

*Prueba de que el modelo funciona a escala de producción.*

</div>

</div>

## Páginas relacionadas

- [FROST, análisis técnico en profundidad](/zcash-tech/frost): el protocolo en sí (DKG, rondas de firma, pruebas de seguridad).
- [Guía de demostración de FROST de Ywallet](/guides/ywallet-frost-demo): solo como contexto; Ywallet ya no recibe mantenimiento.
- [Claves de visualización](/zcash-tech/viewing-keys): acceso de solo lectura a direcciones protegidas, complementario a la custodia de umbral.
- [Activos protegidos de Zcash](/zcash-tech/zcash-shielded-assets): FROST también es infraestructura clave para la emisión de ZSA.

## Recursos

- [Artículo de investigación sobre FROST (Komlo y Goldberg, 2020)](https://eprint.iacr.org/2020/852.pdf)
- [RFC 9591: El protocolo FROST (IETF, junio de 2024)](https://www.rfc-editor.org/rfc/rfc9591.html)
- [Implementación de FROST de la Fundación Zcash](https://frost.zfnd.org)
- [Chelsea Komlo — ¿Qué son las firmas de umbral? (Zcon3)](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase — Firmas digitales de umbral](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST — Firmas de umbral Schnorr asíncronas robustas (Blockstream)](https://eprint.iacr.org/2022/550.pdf)