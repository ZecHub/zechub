<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Bonsai, explicado de forma sencilla

## En resumen

- **Bonsai** es un nuevo esquema de firma propuesto para direcciones Zcash **transparentes**, la parte pública de Zcash que funciona como Bitcoin.
- Está construido únicamente con funciones hash SHA-2. Los investigadores no conocen ningún método cuántico que pueda descifrar rápidamente una buena función hash.
- En un Ledger Nano S Plus firma en unos 24 segundos, y cada firma ocupa 7,812 bytes.
- El equipo de Zakura lo publicó el 3 de diciembre de 2026, con el objetivo de implementarlo en unas semanas. Aún no se ha fijado una fecha de activación.
- ZEC blindado tiene su propio plan: el pool Ironwood crea notas que pueden trasladarse a un futuro protocolo poscuántico.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## Para quién es

- Personas que recién empiezan, vieron «Zcash resistente a la computación cuántica» en las noticias y quieren una explicación breve
- Cualquiera que mantenga ZEC en direcciones transparentes o en una hardware wallet
- Escritores y moderadores que necesitan una página para compartir

<br/>

## Una cerradura con el ojo de la llave a la vista

Cada pago de criptomonedas lleva una firma digital. Esta demuestra que el propietario de las monedas aprobó el pago.

Una dirección transparente de Zcash almacena un hash de tu clave pública. La clave pública permanece oculta hasta que gastas desde la dirección. En ese momento, se publica en la blockchain para que todos puedan verla.

Las firmas transparentes actuales usan matemáticas de curvas elípticas. Una computadora normal tardaría un tiempo imposible en deducir la clave privada a partir de una clave pública. Una computadora cuántica grande podría hacerlo mucho más rápido con un método llamado algoritmo de Shor. Hoy no existe una máquina así. Si algún día aparece, las direcciones que ya hayan revelado su clave pública serían el primer objetivo.

<br/>

## Una licuadora unidireccional

Bonsai utiliza una función hash como único componente básico. Un hash funciona como una licuadora. Pones fruta y, en un segundo, obtienes un batido. Nadie puede convertir el batido de nuevo en la misma fruta.

Las firmas basadas en hash son una idea muy estudiada. En agosto de 2024, el NIST, la agencia estadounidense de normalización, aprobó una llamada SLH-DSA (FIPS 205). Pertenece a una familia de diseños llamada SPHINCS, y Bonsai forma parte de la misma familia. Por dentro, una firma Bonsai es un conjunto de pequeños árboles hechos de hashes, de ahí su nombre.

<br/>

## Árbol pequeño, raíces fuertes

En una hardware wallet, los ajustes estándar de SLH-DSA son lentos o pesados. Zakura ajustó los parámetros para su uso en blockchain: un nivel de seguridad de 160 bits que se mantiene seguro durante décadas, firmas pequeñas, un proceso de firma que una hardware wallet puede manejar y verificaciones económicas para cada nodo.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| Tamaño de la firma | 7,812 bytes | 16,224 bytes |
| Firma en un Ledger Nano S Plus (9 intentos de 10) | unos 24 segundos | casi 11 minutos |
| Trabajo de verificación para los nodos | 4 veces menos | referencia |

### Dos perfiles, un formato

- El perfil regular es para teléfonos y hardware wallets. Una clave permite gestionar unos 2.9 millones de firmas.
- El perfil de alto volumen es para exchanges, pools de minado y otros servidores muy activos. Una clave permite gestionar unos 462 millones de firmas, y un servidor firma en unos 0.14 segundos.

Ambos perfiles generan la misma firma de 7,812 bytes. Cada clave tiene un presupuesto de firmas, y todas las firmas dentro de ese presupuesto mantienen el nivel de seguridad completo de 160 bits. Para una persona, 2.9 millones de firmas son más que suficientes para toda una vida de pagos.

<br/>

## ¿Y ZEC blindado?

Bonsai solo cubre las direcciones transparentes. ZEC blindado sigue un camino separado.

La actualización [Ironwood](/zcash-tech/ironwood) se activó el 28 de julio de 2026. Los fondos nuevos del pool Ironwood se crean como notas recuperables mediante computación cuántica. Si alguna vez hay que desactivar el protocolo actual de curvas elípticas, estas notas pueden trasladarse a un futuro protocolo poscuántico.

<br/>

## Por qué ahora

Bonsai se publicó un día después de que la Agencia de Seguridad Nacional de Estados Unidos instara a acelerar la transición a la criptografía poscuántica. Zakura planea implementarlo en unas semanas, para que quienes usan direcciones transparentes tengan una opción resistente a la computación cuántica mucho antes de que exista una computadora cuántica grande.

<br/>

## Errores frecuentes

- **«Bonsai hace que todo Zcash sea poscuántico».** Cubre las direcciones transparentes. ZEC blindado tiene su propio plan mediante Ironwood.
- **«Las computadoras cuánticas pueden robar ZEC hoy».** Aún no existe ninguna máquina capaz de hacerlo. Bonsai es una medida de preparación.
- **«Bonsai ya está activo».** Se propuso el 3 de diciembre de 2026. Mantente al tanto de la fecha de activación y de la compatibilidad con las billeteras.
- **«Este es el artículo de Bonsai de Commonware».** Un artículo de investigación de 2026 titulado «Bonsai: Scalable Private Payments» comparte el nombre y describe un sistema distinto.
- **«Un presupuesto de firmas significa que las claves son débiles».** El presupuesto forma parte del diseño. Todas las firmas dentro de ese límite mantienen la seguridad de 160 bits.

<br/>

## Cómo ponerlo en práctica

1. Mantén los ahorros a largo plazo [blindados](/using-zcash/shielded-pools). Los fondos nuevos del pool Ironwood ya usan el formato recuperable mediante computación cuántica.
2. Si usas direcciones transparentes, elige una billetera que envíe el cambio a una dirección nueva después de cada gasto. Una dirección desde la que nunca se ha gastado mantiene oculta su clave pública.
3. Cuando se active Bonsai, actualiza tu billetera y el firmware de tu hardware wallet, y sigue los pasos de actualización de la billetera.

<br/>

## Recursos

- [Zakura: Bonsai, una firma poscuántica para Zcash transparente](https://bonsai.zakura.com/)
- [CoinDesk: Los desarrolladores de Zcash preparan una actualización resistente a la computación cuántica Bonsai (dic. 2026)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: Los desarrolladores de Zcash presentan Bonsai (dic. 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- [Ironwood libro: Recuperabilidad cuántica](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [NIST FIPS 205: Estándar de firma digital sin estado basada en hash (ago. 2024)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## Páginas relacionadas

- [Seguridad poscuántica en Zcash](/zcash-tech/post-quantum-security)
- [¿Es Zcash poscuántico?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura Nodo](/zcash-tech/zakura-node)
- [Proyecto Tachyon](/zcash-tech/project-tachyon)
- [Pools blindados](/using-zcash/shielded-pools)
