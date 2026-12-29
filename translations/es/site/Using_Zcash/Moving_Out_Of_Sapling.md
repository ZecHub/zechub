<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Trasladar ZEC fuera de Sapling

> Una propuesta pausaría todo el gasto de Sapling a partir del 12 de enero de 2027. Aún no se ha decidido. Si tienes Sapling ZEC, trasládalo a Ironwood antes de esa fecha.

## En resumen

- **Qué se propone:** pausar temporalmente todas las transacciones de Sapling desde el 12 de enero de 2027 hasta que esté disponible la recuperación cuántica.
- **¿Ya se decidió?** No. Dos votaciones consultivas cierran el 5 de enero de 2027 y los mineros deben adoptar el cambio.
- **Qué hacer:** actualiza tu billetera y traslada tus Sapling ZEC a Ironwood. ZODL, Zkool, Cake Wallet, Vizor y Nozy pueden hacerlo.
- **Quiénes no deberían esperar:** quienes tengan claves exportadas de zcashd o claves que no provengan de una frase semilla que aún conserven.
- **Qué información se revela:** el monto que sale de Sapling es público. No lo es dónde termina dentro de Ironwood.

_Última revisión: 28 de diciembre de 2026._

## ¿Tienes Sapling ZEC?

Sapling es un pool blindado antiguo. Desde que [NU8](/zcash-tech/nu8) se activó el 17 de diciembre de 2026, ya no pueden entrar nuevos ZEC, pero sí se pueden gastar los ZEC que ya están dentro.

Comprueba si tienes fondos ahí si se cumple alguna de estas condiciones:

- Recibiste ZEC en una dirección que empieza con `zs`
- Tu billetera muestra un saldo de Sapling o un aviso que te pide trasladar fondos de Sapling
- Tienes una billetera antigua, un archivo `wallet.dat` o una frase semilla que no abres desde hace años

Una dirección unificada (`u1...`) también puede incluir un receptor Sapling, así que usar una no descarta que tengas fondos ahí. La forma más segura de comprobarlo es abrir la billetera en una aplicación actualizada y dejar que se sincronice.

ZEC en Ironwood, Orchard o en una dirección transparente no forman parte de esta propuesta.

## Qué se propone

El 22 de diciembre de 2026, diez organizaciones de Zcash [propusieron](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414) pausar los retiros de Sapling a partir del 12 de enero de 2027. Sapling usa un tipo de curva elíptica distinto al de Orchard y Ironwood, y los mejores ataques conocidos contra ese tipo han mejorado rápidamente desde noviembre. Zcash Foundation afirma no conocer ningún ataque activo y que, por ahora, los conocidos no son viables en la práctica, así que la pausa es una medida preventiva. Sapling volvería a abrirse cuando esté disponible un método de recuperación resistente a la computación cuántica.

| Pregunta | Respuesta |
| --- | --- |
| ¿Es definitivo? | No. Las votaciones del Panel Asesor Comunitario de Zcash y de los titulares de monedas son [consultivas](https://zfnd.org/the-sapling-pause-poll) y cierran el 5 de enero de 2027. Los mineros también deben adoptar el cambio. |
| ¿Qué pasa si se me pasa la fecha? | Si se aplica la pausa, no podrás gastar Sapling ZEC hasta que vuelva a abrirse el pool. Aún no se ha fijado una fecha para su reapertura. |
| ¿Podré recuperar mis fondos? | Se espera que los fondos de las billeteras de software estándar con frase semilla se puedan recuperar. Es posible que algunas claves exportadas de zcashd, por ejemplo con `z_exportkey`, no se puedan recuperar. |

## Qué billeteras pueden hacerlo hoy

| Billetera | Sapling a Ironwood | Cómo |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24 o posterior (iPhone y Android) | Sí, en una transferencia | Deja que se sincronice y sigue la oferta en la pantalla de inicio. Solo para billeteras de software. |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1 o posterior | Sí, en montos más pequeños | Abre Note Migration. Elige Sapling como origen y Ironwood como destino. |
| [Cake Wallet](https://cakewallet.com) 6.7.0 o posterior | Automáticamente | Mantén la aplicación actualizada y sincronizada. No hay que pulsar ningún botón. |
| [Vizor](https://vizor.cash/) 0.0.73 o posterior | Sí, en un paso | Sigue el aviso en la pantalla de inicio. No es compatible con las cuentas Keystone ni Ledger. |
| [Nozy](https://www.nozywallet.com/) desktop beta.13 | Sí, una nota a la vez | Abre la pestaña Sapling, pulsa Shield Sapling y repite hasta vaciarla. Necesita un nodo Zebra, así que es adecuada para usuarios avanzados. |
| Zingo | Todavía no | Zingo PC 3.1.2 y Zingo móvil 3.1.1 solo trasladan fondos de Orchard. |
| YWallet | No | Ya no es compatible con Zcash. Restaura tu frase semilla en Zkool. |

No se ha confirmado la compatibilidad de Sapling con Edge, Unstoppable y Noir. Consulta al equipo de la billetera antes de confiar en ella.

## Trasládalos paso a paso

1. **Haz una copia de seguridad primero.** Comprueba que tienes tu frase semilla anotada.
2. **Actualiza tu billetera** desde su sitio oficial o la tienda de aplicaciones. Las versiones anteriores a NU8 no pueden enviar fondos.
3. **Deja que se sincronice por completo.** Una billetera antigua puede tardar un rato. Si el saldo parece demasiado bajo, comprueba tu [wallet birthday height](/using-zcash/wallet-birthday-height).
4. **Inicia el traslado** siguiendo la tabla de arriba. Comprueba el monto y la comisión antes de confirmar.
5. **Espera la confirmación.** Luego comprueba que el saldo de Sapling sea cero o casi cero. Pueden quedar montos muy pequeños si valen menos que la comisión.
6. **Comparte una dirección nueva.** Deja de dar tu dirección de `zs`: solo los ZEC que ya están en Sapling pueden seguir enviándole fondos.

No esperes hasta el 11 de enero. Una billetera grande o antigua puede necesitar más de una transacción.

## Mantén la privacidad

Todo traslado que salga de Sapling muestra el monto en la red pública. No muestra tu dirección ni adónde van los ZEC dentro de Ironwood.

- **Una sola transferencia** es lo más rápido, pero muestra el monto completo de una vez
- **Montos más pequeños durante varios días** revelan menos. Zkool puede dividir el traslado por ti
- **Evita enviar fondos a una dirección transparente.** Tanto el monto como tu nuevo saldo serían públicos

Si se acerca la fecha límite, trasladar los fondos a tiempo importa más que dividirlos a la perfección.

## Archivos de billeteras antiguas y claves exportadas

Empieza por aquí si este es tu caso, porque es posible que la recuperación no cubra estas claves.

- **zcashd `wallet.dat`, Zecwallet Lite o una clave Sapling individual:** usa [Argos](https://argos.sovright.com/) 2.1.0 o posterior. Analiza el archivo o la clave y envía lo que encuentre a una dirección que elijas. Usa una dirección unificada nueva de una billetera actualizada
- **Una frase semilla de una billetera antigua:** restáurala en Zkool y luego usa Note Migration

Sigue los pasos completos en [Recuperar fondos](/using-zcash/recovering-funds).

## Mantente a salvo

Las fechas límite atraen a estafadores.

- El traslado se realiza dentro de tu propia billetera. Nadie necesita tu frase semilla para ayudarte
- Nunca escribas una frase semilla o clave en un sitio web, ni envíes ZEC a alguien que se ofrezca a trasladarlos por ti
- Descarga billeteras únicamente desde sus páginas oficiales

## Fuentes

- [Propuesta para desactivar los retiros de Sapling el 12 de enero (Zcash Foro comunitario)](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)
- [La votación sobre la pausa de Sapling (Zcash Foundation)](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219: Desactivar la incorporación de nuevo valor al pool de valor de la cadena Sapling](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0 para Android: registro de cambios](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [ZODL para iPhone: historial de versiones en App Store](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkool registro de cambios](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet: migración de Ironwood](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor: migración de Sapling](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy: código fuente de Sapling a Ironwood](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC notas de lanzamiento de la versión 3.1.1](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [Can I Shield: notas por billetera con fuentes](https://canishield.app/sapling), mantenido por el autor de esta página

## Páginas relacionadas

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [Pools blindados](/using-zcash/shielded-pools)
- [Recuperar fondos](/using-zcash/recovering-funds)
- [Billeteras](/using-zcash/wallets)
