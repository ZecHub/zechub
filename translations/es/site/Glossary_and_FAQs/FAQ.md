# Preguntas frecuentes

Una lista de las preguntas más frecuentes sobre Zcash. Para solucionar problemas con el cliente Zcash, consulta [guía oficial de solución de problemas](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html).

## Respuestas rápidas

<FaqGlance items='[{"label":"Buy ZEC","text":"On exchanges, DEXs or swap platforms.","href":"#how-can-i-acquire-zcash"},{"label":"Privacy","text":"Shielded transactions hide sender, amount and recipient.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"Retired. Run Zebra, Zaino and Zallet instead.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"Live since 28 July 2026. Shielded funds may need to move.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## Lo básico

<FaqItem q="What is Zcash?">

Zcash es una moneda digital con transacciones rápidas y confidenciales, y comisiones bajas. La privacidad es la característica central de Zcash. Fue pionera en el uso de pruebas de conocimiento cero para cifrar todas las transacciones.

Hay varias billeteras disponibles para realizar pagos instantáneos, móviles, seguros y privados: [Monederos](/using-zcash/wallets)

</FaqItem>

<FaqItem q="How can I acquire Zcash?">

Puedes comprar ZEC en [plataformas de intercambio con custodia](/using-zcash/custodial-exchanges), [Intercambios descentralizados](/using-zcash/dex) o [plataformas de intercambio centralizadas](/using-zcash/centralized-swaps).

También puedes comprar Zcash entre pares o adquirirlo mediante la minería.

</FaqItem>

<FaqItem q="What is the difference between Zcash and other cryptocurrencies?">

Zcash es fundamentalmente más privada que Bitcoin o Ethereum. Ofrece tiempos de bloque rápidos (25 segundos desde que NU7 se activó en noviembre de 2026, frente a los 75 segundos anteriores), comisiones bajas y actualizaciones periódicas.

Los usuarios pueden elegir entre transacciones **transparentes** o **protegidas**. Para más información, consulta [Un ecosistema protegido](https://electriccoin.co/blog/shielded-ecosystem).

</FaqItem>

<FaqItem q="Is Zcash really Private?">

**Sí.** Zcash cifra los datos del remitente, el importe y el destinatario en las transacciones protegidas.

Zcash **no**:

- Cifra las transacciones multifirma (integración de FROST pendiente)
- Protege contra correlaciones con transacciones transparentes
- Oculta las direcciones IP

Lectura adicional: [Un ecosistema protegido](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="How is the Zcash protocol governed?">

El protocolo se rige por el proceso de **propuestas de mejora de Zcash Pro (ZIP)**. Cualquiera puede enviar un borrador de ZIP. La comunidad debate los borradores, y los editores de ZIP los aceptan o rechazan:

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

Las decisiones se incorporan a la especificación y se ratifican en la cadena cuando la red las adopta.

</FaqItem>

## Enviar y recibir

<FaqItem q="Where is my Transaction?">

Lee primero [nuestra guía sobre exploradores de bloques](/guides/blockchain-explorers). Después, consulta [Explorador de bloques de Zcash](https://mainnet.zcashexplorer.app).

No hay un plazo de vencimiento fijo de 25 minutos ni un temporizador de reembolso automático. Comprueba la altura de vencimiento registrada por tu billetera y si el pago original se minó. Si venció sin minarse, no se liquidó en la cadena; el vencimiento no crea una transacción de reembolso. Deja que la billetera se sincronice antes de seguir sus instrucciones para reintentar. Consulta [solución de problemas de transacciones](/using-zcash/transactions#troubleshooting-stuck-transactions) y [ZIP 203](https://zips.z.cash/zip-0203).

**Motivos habituales por los que una transacción podría no aparecer:**

- Pérdida de conectividad
- Comisión de transacción demasiado baja
- Sobrecarga de la red
- Demasiadas entradas transparentes (tamaño demasiado grande)

**Consejos para que funcione:**

- Usa una conexión estable
- Paga la comisión estándar (o una más alta para dar prioridad)
- Espera y vuelve a intentarlo más tarde
- Usa menos entradas para mantener la transacción pequeña

</FaqItem>

## Software y actualizaciones

<FaqItem q="zcashd stopped working, what do I run now?">

zcashd está retirado. La versión 6.20.0 se apagó por sí sola en el bloque 3417100 el 18 de julio de 2026, y nunca fue compatible con Ironwood (NU6.3), así que no hay una versión posterior a la que actualizar.

Usa en su lugar la pila Z3. Tres programas se reparten el trabajo que antes hacía por sí solo zcashd:

- **[Zebra](/zcash-tech/zebra-full-node)** valida la cadena
- **[Zaino](/zcash-tech/zaino)** la indexa y proporciona datos a las billeteras
- **[Zallet](/zcash-tech/zallet)** guarda tus fondos

[Zakura](/zcash-tech/zakura-node) es un nodo completo alternativo. También ejecuta zcashd sobre sí mismo, lo que ayuda si otro software todavía espera la interfaz antigua.

Empieza con [guía de migración](/guides/migration-guide-zcashd-to-zebrad-zallet).

</FaqItem>

<FaqItem q="How do I move my zcashd wallet to Zallet?">

Zallet migra un `wallet.dat` existente, por lo que conservas tus fondos y direcciones.

Primero, haz una copia de seguridad de `wallet.dat` y luego sigue [guía de migración](/guides/migration-guide-zcashd-to-zebrad-zallet). Conserva esa copia de seguridad hasta haber confirmado tu saldo en Zallet.

[Referencia rápida de Zallet](/using-zcash/zallet-quick-reference-guide) incluye los comandos de uso diario una vez que hayas completado la migración.

</FaqItem>

<FaqItem q="What is Ironwood, and do I need to do anything?">

Ironwood es la actualización de red NU6.3, activa en la red principal desde el bloque 3,428,143 el 28 de julio de 2026. Añade un pool protegido basado en un circuito corregido y sella el antiguo pool [Orchard](/using-zcash/shielded-pools), para que cualquiera pueda verificar que no se haya falsificado ningún ZEC.

**Si tienes fondos protegidos, quizá tengas que moverlos.** El valor solo sale de Orchard mediante [el torniquete](/zcash-tech/the-turnstile), y las billeteras gestionan el traslado en momentos distintos y de maneras diferentes. Consulta con el proveedor de tu billetera antes de mover nada manualmente.

Lee [Ironwood](/zcash-tech/ironwood) para saber qué cambió y por qué.

</FaqItem>

<FaqItem q="Which full node should I run?">

**[Zebra](/zcash-tech/zebra-full-node)** es el reemplazo directo de zcashd y el nodo que presupone la guía de migración. Elígelo salvo que tengas motivos para no hacerlo.

**[Zakura](/zcash-tech/zakura-node)** es una segunda implementación orientada a la escalabilidad, con una sincronización más rápida y poda de bloques nativa. Elígela si necesitas esas funciones o si dependes de software que todavía se comunica con zcashd.

Ambos validan la misma cadena, así que se trata de una decisión operativa, no de consenso.

</FaqItem>

<FaqItem q="Where do I look up a term from a release note?">

Consulta [Biblioteca de Zcash](/glossary-and-faqs/zcash-library). Abarca el software de nodo y billetera, los pools protegidos y las cifras de ZIP que aparecen con más frecuencia.

</FaqItem>

## Algunos malentendidos habituales

| Malentendido | Respuesta correcta |
| --- | --- |
| ¿Es Zcash una moneda centralizada? | No. Un acuerdo de marca registrada impide que Zcash Foundation o ECC actúen en contra del consenso de la comunidad. Se ha demostrado que la gobernanza está descentralizada (consulta [Informe de Messari](https://messari.io/report/decentralizing-zcash)). Las encuestas comunitarias, ZecHub y el A/V Club de Zcash Foundation permiten una participación amplia. |
| ¿Tiene Zcash una puerta trasera? | No. Ni Zcash ni ningún software criptográfico que hayamos desarrollado contiene una puerta trasera, ni la tendrá jamás. |
| ¿Está Zcash controlada por una corporación? | Incorrecto. Aunque colaboramos con empresas en investigación, Zcash mantiene su compromiso con la descentralización. Varias organizaciones autónomas trabajan juntas por la autocustodia y los derechos de privacidad. |
| Zcash tiene una privacidad limitada en comparación con otras monedas de privacidad | No. La privacidad al estilo de Monero/Grin se basa en señuelos (que pueden ser derrotados). Zcash cifra todos los datos de las transacciones protegidas, de modo que todas las transacciones del pool son indistinguibles. Consulta [¿No es lo suficientemente privado?](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/). |

**Última actualización:** octubre de 2026
**¿Quieres contribuir?** [Editar esta página en GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)