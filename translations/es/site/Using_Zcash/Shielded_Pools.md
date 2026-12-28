<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Pools de valor

## En resumen

- Zcash tiene **cinco pools de valor**: Transparente, Sprout, Sapling, Orchard y Ironwood.
- **Ironwood** es el pool blindado más reciente. Se activó con NU6.3 el 28 de julio de 2026, en el bloque 3,428,143, y es donde se envía el nuevo valor blindado.
- **Orchard** es **solo para gastar**: no puede ingresar valor nuevo, y los fondos que ya están ahí pueden gastarse y migrarse a Ironwood.
- **Sapling** (direcciones que comienzan con `zs`) todavía se acepta y cuenta con amplia compatibilidad.
- **Sprout** es el pool blindado original, de 2016. Las billeteras más recientes se centran en Sapling y Ironwood.
- Las direcciones **Transparent** (`t...`) funcionan como las de Bitcoin: todo es público.
- El movimiento de valor entre pools es público y el turnstile lo contabiliza. Los pagos más privados permanecen dentro de un pool blindado.

## ¿Qué es un pool de valor?

Zcash mantiene los fondos en sistemas contables separados llamados **pools de valor**. Cada pool tiene sus propias reglas criptográficas y propiedades de privacidad. El protocolo lleva un registro del valor que hay en cada pool y verifica todos los movimientos entre ellos, para que un error en un pool no pueda crear monedas en otro.

| Pool | Privacidad | Notas |
| --- | --- | --- |
| Transparente | Ninguna | Público, como Bitcoin. Las direcciones comienzan con `t`. |
| Sprout | Blindado | El pool original, lanzado el 28 de octubre de 2016. |
| Sapling | Blindado | Presentado el 28 de octubre de 2018. Las direcciones comienzan con `zs`. |
| Orchard | Blindado | Activado el 31 de mayo de 2022 con NU5. Solo para gastar desde Ironwood. |
| Ironwood | Blindado | Activado el 28 de julio de 2026 con NU6.3. Aquí se envía el nuevo valor blindado. |

Rara vez tienes que elegir un pool. Una **dirección unificada** (`u1...`) agrupa varios receptores, y tu billetera elige el pool adecuado para cada pago.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Fig. 1: Los tres pools blindados (Sprout, Sapling y Orchard) hasta el 29 de octubre de 2025, antes de que se activara Ironwood

## Los pools

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood se activó el 28 de julio de 2026, en el bloque 3,428,143, como parte de la actualización de red NU6.3.

Se creó porque en mayo de 2026 se encontró una vulnerabilidad en el sistema de pruebas de Orchard. No hay pruebas de que se haya explotado, pero el defecto implicaba que las pruebas por sí solas no podían demostrar que la oferta blindada fuera correcta. En lugar de aplicar una corrección al pool existente, la red creó uno nuevo con un circuito corregido y trasladó el valor a través de un turnstile que contabiliza públicamente cada moneda. Ese registro restablece la garantía de que la oferta blindada está respaldada en su totalidad.

Ironwood reutiliza el modelo Action de Orchard y las pruebas Halo 2, por lo que funciona igual en el uso diario. Hay dos novedades:

- Las transacciones usan el formato v6.
- Las notas de Ironwood son **recuperables ante la computación cuántica** según [ZIP 2005](https://zips.z.cash/zip-2005): el registro on-chain de una moneda sigue siendo recuperable si una futura computadora cuántica rompe la criptografía actual. Es una vía de recuperación, no resistencia cuántica, y no se aplica a los pools anteriores.

No necesitas una dirección nueva. Consulta [Ironwood](/zcash-tech/ironwood) para conocer la actualización.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Fig. 2: El pool Orchard hasta el 29 de octubre de 2025, antes de que se activara Ironwood

Orchard se activó el 31 de mayo de 2022 con la actualización de red NU5. Introdujo un [protocolo blindado](/zcash-tech/orchard) sin configuración confiable, basado en **Actions** en lugar de entradas y salidas blindadas separadas, y pasó a ser el principal pool utilizado por las direcciones unificadas.

Desde que se activó Ironwood, **Orchard es solo para gastar**. No puede ingresar valor nuevo. Los fondos que ya están ahí todavía pueden gastarse y pasan a Ironwood a través del turnstile. Las billeteras se encargan del movimiento y, en la mayoría, puedes controlar el ritmo. Cada salida de Orchard muestra su monto en la blockchain, así que la forma en que una billetera divide y programa las transferencias influye en la privacidad.

Si tienes fondos en Orchard, consulta [Ironwood](/zcash-tech/ironwood) para saber qué implica la migración en la práctica.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Fig. 3: El pool Sapling hasta el 29 de octubre de 2025, antes de que se activara Ironwood

[Sapling](https://z.cash/upgrade/sapling) se presentó el 28 de octubre de 2018. Hizo que las transacciones blindadas fueran lo bastante rápidas para el uso cotidiano; antes, las transacciones de Sprout eran lentas y difíciles de crear.

Lo que añadió Sapling:

- Creación mucho más rápida de transacciones blindadas.
- Claves de visualización, para que puedas mostrar la actividad entrante y saliente sin revelar tus claves de gasto.
- Claves separadas que permiten a las hardware wallets firmar transacciones blindadas.

Las direcciones de Sapling comienzan con `zs`. Sapling no se ve afectado porque Orchard sea solo para gastar: todavía acepta fondos y las billeteras blindadas lo admiten.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Fig. 4: El pool Sprout hasta el 29 de octubre de 2025, antes de que se activara Ironwood

Sprout fue el primer protocolo de privacidad zero-knowledge, abierto y sin permisos. Se lanzó el 28 de octubre de 2016, y sus direcciones comienzan con `zc`. Su nombre reflejaba que el software era joven y todavía estaba creciendo.

Sprout también fue el pool utilizado durante el [periodo inicial de minado](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), que influyó en la distribución inicial de ZEC.

A medida que aumentó el uso blindado, Sprout demostró ser lento y tener limitaciones de privacidad y escalabilidad, lo que llevó a la actualización Sapling. Si todavía tienes fondos en Sprout, muévelos a un pool más reciente con una billetera compatible.

<h3 id="transparent" class="text-3xl font-bold my-4">Transparente</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Fig. 5: El pool Transparente hasta el 29 de octubre de 2025, antes de que se activara Ironwood

El pool transparente no es privado. Sus direcciones comienzan con `t` y las transacciones funcionan como las de Bitcoin: admiten firmas múltiples, usan direcciones públicas y muestran en la blockchain a cada remitente, destinatario y monto.

Muchas plataformas de exchange centralizadas usan direcciones transparentes para los depósitos y retiros de ZEC, por lo que cualquier pago que pase por una de esas direcciones es público en ese lado. Crear transacciones blindadas requiere más cálculos que crear transacciones transparentes, por eso algunos servicios todavía eligen las direcciones transparentes.

## Mover valor entre pools

| Movimiento | Nombre | Privacidad |
| --- | --- | --- |
| De blindado a blindado | z a z | El más privado. El remitente, el destinatario y el monto permanecen ocultos. |
| De blindado a transparente | Desblindaje | El monto y la dirección transparente del destinatario son visibles on-chain. |
| De transparente a blindado | Blindaje | El lado transparente es visible, al igual que el monto transferido. |
| De transparente a transparente | t a t | Totalmente público. |

Para tener una privacidad sólida, mantén los fondos en un pool blindado y envía de blindado a blindado siempre que puedas.

## De Orchard a Ironwood

Orchard ya no acepta depósitos nuevos, y el valor que ya estaba ahí pasa a Ironwood a través del turnstile. Puedes consultar los totales en [ironwood.live](https://ironwood.live/).

Esto es lo que significa para ti:

1. **La nueva actividad blindada** se envía automáticamente a Ironwood. No tienes que hacer nada.
2. **Los fondos existentes en Orchard** deben migrarse. Las billeteras compatibles con Ironwood lo hacen por ti, normalmente en varias etapas.
3. **Sapling no se ve afectado.** Solo se cerraron los depósitos en Orchard.
4. **El turnstile contabiliza cada cruce**, lo que demuestra que no se creó ninguna moneda en el proceso.

> **Una consideración sobre la privacidad.** El turnstile publica el *monto* que pasa entre pools, junto con la altura del bloque. El remitente y el destinatario siguen ocultos, pero un monto poco común podría vincularse contigo. Por eso las billeteras migran en varias etapas y usan denominaciones estándar, en vez de transferir el saldo completo de una sola vez. Deja que tu billetera marque el ritmo y considera usar Tor o una VPN para que tu dirección IP no quede vinculada a los montos que transfieres.

Consulta [El Turnstile](/zcash-tech/the-turnstile) para saber cómo funciona la contabilidad.

## Errores comunes

- **Enviar de una dirección t a otra dirección t.** Es totalmente público. Primero blinda los fondos.
- **Suponer que Orchard todavía acepta fondos.** Es solo para gastar desde el 28 de julio de 2026. El valor puede salir, pero no puede entrar nada nuevo.
- **Confundir Sapling con las direcciones unificadas.** Las direcciones de Sapling comienzan con `zs`. Las direcciones unificadas comienzan con `u1` y agrupan varios receptores, así que el pool al que llega tu pago depende de los receptores que incluya la dirección.
- **Dejar fondos en Sprout.** Muévelos a un pool más reciente.
- **Esperar que la migración sea invisible.** El monto que pasa por el turnstile es público, aunque el remitente y el destinatario no lo sean.
- **Suponer que el blindaje es totalmente privado.** El proceso de blindaje es visible on-chain. Lo que ocurre después dentro del pool blindado no lo es.

## Páginas relacionadas

- [Ironwood](/zcash-tech/ironwood): la actualización que creó el pool más reciente
- [El Turnstile](/zcash-tech/the-turnstile): cómo se audita el movimiento de valor entre pools
- [Billeteras](/using-zcash/wallets): qué billeteras admiten cada pool
- [Transacciones](/using-zcash/transactions): cómo enviar transacciones blindadas
- [Comprar ZEC](/using-zcash/buying-zec): adquirir ZEC antes de usarlo en los pools
- [zk-SNARKs](/zcash-tech/zk-snarks): la criptografía detrás de los pools blindados
- [Zcash Fundamentos](/start-here/what-is-zec-and-zcash): información básica sobre la privacidad de Zcash
