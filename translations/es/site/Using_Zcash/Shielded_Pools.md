<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Pools de valor

## En resumen

- Zcash tiene **cinco pools de valor**: Transparente, Sprout, Sapling, Orchard y Ironwood.
- **Ironwood** es el pool blindado más reciente. Se activó con NU6.3 el 28 July 2026 en el bloque 3,428,143, y allí va el nuevo valor blindado.
- **Orchard** es **solo para gastar**: no puede entrar valor nuevo en él, y los fondos que ya contiene se pueden gastar y migrar a Ironwood.
- **Sapling** (direcciones que empiezan por `zs`) sigue siendo aceptado y ampliamente compatible.
- **Sprout** es el pool blindado original de 2016. Las billeteras más recientes se centran en Sapling y Ironwood.
- Las direcciones **transparentes** (`t...`) funcionan como las de Bitcoin: todo es público.
- Mover valor entre pools es público y se contabiliza mediante el torniquete. Los pagos más privados permanecen dentro de un pool blindado.

## ¿Qué es un pool de valor?

Zcash mantiene los fondos en sistemas contables separados llamados **pools de valor**. Cada pool tiene sus propias reglas criptográficas y propiedades de privacidad. El protocolo lleva un registro del valor que hay en cada pool y verifica todos los movimientos entre ellos, de modo que un error en un pool no pueda crear monedas en otro.

| Pool | Privacidad | Notas |
| --- | --- | --- |
| Transparente | Ninguna | Público, como Bitcoin. Las direcciones empiezan por `t`. |
| Sprout | Blindado | El pool original, lanzado el 28 October 2016. |
| Sapling | Blindado | Introducido el 28 October 2018. Las direcciones empiezan por `zs`. |
| Orchard | Blindado | Activado el 31 May 2022 con NU5. Solo para gastar después de Ironwood. |
| Ironwood | Blindado | Activado el 28 July 2026 con NU6.3. Aquí va el nuevo valor blindado. |

Rara vez eliges tú mismo un pool. Una **dirección unificada** (`u1...`) agrupa varios receptores, y tu billetera elige el pool adecuado para cada pago.

![imagen1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Fig. 1: Los tres pools blindados (Sprout, Sapling y Orchard) hasta el 29 October 2025, antes de que se activara Ironwood

## Los pools

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood se activó el 28 July 2026 en el bloque 3,428,143 como parte de la actualización de red NU6.3.

Existe porque en May 2026 se encontró una vulnerabilidad en el sistema de pruebas de Orchard. No hay pruebas de que se haya explotado alguna vez, pero el fallo implicaba que las pruebas por sí solas no podían demostrar que el suministro blindado estuviera respaldado correctamente. En vez de aplicar un parche al pool existente, la red creó uno nuevo con un circuito corregido y trasladó valor a través de un torniquete que contabiliza públicamente cada moneda. Esa contabilidad restablece la garantía de que el suministro blindado está totalmente respaldado.

Ironwood reutiliza el modelo de Actions de Orchard y las pruebas Halo 2, por lo que funciona igual en el uso diario. Hay dos novedades:

- Las transacciones usan el formato v6.
- Las notas de Ironwood son **recuperables ante la computación cuántica** conforme a [ZIP 2005](https://zips.z.cash/zip-2005): el registro de una moneda en la cadena sigue siendo recuperable si una futura computadora cuántica rompe la criptografía actual. Es una vía de recuperación, no resistencia cuántica, y no se aplica a los pools anteriores.

No necesitas una dirección nueva. Consulta [Ironwood](/zcash-tech/ironwood) para obtener información sobre la actualización.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Fig. 2: El pool Orchard hasta el 29 October 2025, antes de que se activara Ironwood

Orchard se activó el 31 May 2022 con la actualización de red NU5. Introdujo un protocolo blindado sin configuración confiable, basado en **acciones** en lugar de entradas y salidas blindadas separadas, y se convirtió en el pool principal utilizado por las direcciones unificadas.

Desde que se activó Ironwood, **Orchard es solo para gastar**. No puede entrar valor nuevo en él. Los fondos que ya contiene todavía se pueden gastar y se mueven a Ironwood a través del torniquete. Las billeteras gestionan el movimiento, y la mayoría permite controlar su ritmo. Cada movimiento desde Orchard muestra su importe en la cadena de bloques, así que la forma en que una billetera lo divide y programa afecta a la privacidad.

Si tienes fondos en Orchard, consulta [Ironwood](/zcash-tech/ironwood) para saber qué implica la migración en la práctica.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![imagen 3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Fig. 3: El pool Sapling hasta el 29 October 2025, antes de que se activara Ironwood

[Sapling](https://z.cash/upgrade/sapling) se introdujo el 28 October 2018. Hizo que las transacciones blindadas fueran lo bastante rápidas para el uso cotidiano, mientras que las transacciones de Sprout eran lentas y costaba mucho crearlas.

Novedades que incorporó Sapling:

- Creación mucho más rápida de transacciones blindadas.
- Claves de visualización, para que puedas mostrar la actividad entrante y saliente sin exponer tu clave de gasto.
- Claves separadas que permiten a las billeteras de hardware firmar transacciones blindadas.

Las direcciones de Sapling empiezan por `zs`. Sapling no se ve afectado porque Orchard sea solo para gastar: sigue aceptando fondos y las billeteras blindadas son compatibles con él.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Fig. 4: El pool Sprout hasta el 29 October 2025, antes de que se activara Ironwood

Sprout fue el primer protocolo de privacidad de conocimiento cero abierto y sin permisos. Se lanzó el 28 October 2016, y sus direcciones empiezan por `zc`. El nombre recalcaba que el software era joven y seguía creciendo.

Sprout también fue el pool utilizado durante el [período de minería de inicio lento](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), que influyó en la forma en que se distribuyó el ZEC inicial.

A medida que creció el uso blindado, Sprout demostró ser lento y limitado en cuanto a privacidad y escalabilidad, lo que llevó a la actualización Sapling. Si aún tienes fondos en Sprout, muévelos a un pool más reciente con una billetera compatible.

<h3 id="transparent" class="text-3xl font-bold my-4">Transparente</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Fig. 5: El pool Transparente hasta el 29 October 2025, antes de que se activara Ironwood

El pool transparente no es privado. Sus direcciones empiezan por `t` y las transacciones funcionan como las de Bitcoin: admiten multisig, usan direcciones públicas y muestran en la cadena de bloques a cada remitente, destinatario y el importe.

Muchas plataformas de intercambio centralizadas usan direcciones transparentes para los depósitos y retiros de ZEC, así que los pagos que pasan por una de esas direcciones son públicos en ese tramo. Crear transacciones blindadas requiere más cómputo que crear transacciones transparentes, por lo que algunos servicios siguen eligiendo direcciones transparentes.
## Mover valor entre pools

| Movimiento | Nombre | Privacidad |
| --- | --- | --- |
| Protegido a protegido | z a z | La opción más privada. El emisor, el destinatario y el importe permanecen ocultos. |
| Protegido a transparente | Desprotección | El importe y el destinatario transparente son visibles en la cadena. |
| Transparente a protegido | Protección | El lado transparente es visible, al igual que el importe transferido. |
| Transparente a transparente | t a t | Totalmente público. |

Para mantener una privacidad sólida, conserva los fondos en un pool protegido y envía de protegido a protegido siempre que puedas.

## De Orchard a Ironwood

Orchard está cerrado a nuevos depósitos, y el valor que ya estaba en él pasa a Ironwood a través del torniquete. Puedes consultar los totales en [ironwood.live](https://ironwood.live/).

Esto es lo que significa para ti:

1. **La nueva actividad protegida** va automáticamente a Ironwood. No tienes que hacer nada.
2. **Los fondos existentes de Orchard** deben migrarse. Las carteras que admiten Ironwood lo hacen por ti, normalmente en varias etapas.
3. **Sapling no se ve afectado.** Solo se cerró Orchard.
4. **El torniquete cuenta cada cruce**, lo que demuestra que no se inventó ninguna moneda durante el proceso.

> **Una salvedad sobre la privacidad.** El torniquete publica el *importe* que pasa de un pool a otro, junto con la altura del bloque. El emisor y el destinatario permanecen ocultos, pero un importe distintivo puede vincularse contigo. Por eso, las carteras migran en varias etapas usando denominaciones estándar, en lugar de mover un saldo en un único monto reconocible. Deja que tu cartera marque el ritmo y considera usar Tor o una VPN para que tu dirección IP no quede vinculada a los importes que mueves.

Consulta [El torniquete](/zcash-tech/the-turnstile) para saber cómo funciona la contabilidad.

## Errores comunes

- **Enviar de una dirección t a otra dirección t.** Es totalmente público. Protege los fondos primero.
- **Suponer que Orchard todavía acepta fondos.** Solo permite gastar desde el 28 de julio de 2026. El valor puede salir, pero no puede entrar nada nuevo.
- **Confundir Sapling con las direcciones unificadas.** Las direcciones Sapling empiezan con `zs`. Las direcciones unificadas empiezan con `u1` y agrupan varios destinatarios, por lo que el pool en el que termina tu pago depende de los destinatarios que incluya la dirección.
- **Dejar fondos en Sprout.** Muévelos a un pool más reciente.
- **Esperar que una migración sea invisible.** El importe que cruza el torniquete es público, aunque el emisor y el destinatario no lo sean.
- **Suponer que proteger los fondos es totalmente privado.** La acción de protegerlos es visible en la cadena. Lo que ocurre después dentro del pool protegido no lo es.
## Páginas relacionadas

- [Ironwood](/zcash-tech/ironwood): la actualización que creó el pool más reciente
- [El torniquete](/zcash-tech/the-turnstile): cómo se audita el valor que se mueve entre pools
- [Billeteras](/using-zcash/wallets): qué pools admite cada billetera
- [Transacciones](/using-zcash/transactions): cómo enviar transacciones protegidas
- [Comprar ZEC](/using-zcash/buying-zec): cómo adquirir ZEC antes de usarlo en pools
- [zk-SNARKs](/zcash-tech/zk-snarks): la criptografía detrás de los pools protegidos
- [Conceptos básicos de Zcash](/start-here/what-is-zec-and-zcash): contexto sobre la privacidad de Zcash