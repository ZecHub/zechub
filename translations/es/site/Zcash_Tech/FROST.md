<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST

FROST permite que un grupo de personas comparta el control de una clave. Cada persona tiene una parte, y un número determinado de ellas (por ejemplo, cualesquiera 3 de 5) debe cooperar para firmar. El resultado es una única firma común, por lo que nadie que observe la red puede saber que participó más de una persona.

## Resumen

| | |
|---|---|
| **Nombre completo** | Firmas de umbral Schnorr flexibles y optimizadas por rondas |
| **Creado por** | Chelsea Komlo (Universidad de Waterloo, Zcash Foundation) e Ian Goldberg (Universidad de Waterloo) |
| **Qué es** | Un protocolo de firma de umbral y generación distribuida de claves (DKG) |
| **Rondas** | Firma en dos rondas, o en una sola ronda con una etapa de preprocesamiento |
| **Resultado** | Una firma Schnorr, por lo que una transacción parece una transacción común |
| **Estándar** | [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), junio de 2024 |
| **En Zcash** | Control compartido de la autoridad de gasto de ZEC protegidas, para custodia, depósito en garantía, servicios sin custodia y Zcash Activos Protegidos (ZSA) |

## Antecedentes: firmas Schnorr

Una firma digital Schnorr consta de tres algoritmos: `KeyGen`, `Sign` y `Verify`. Su principal ventaja en este contexto es que, cuando varias claves firman el mismo mensaje, las firmas pueden combinarse en una sola. Esto puede reducir considerablemente el tamaño de los pagos multifirma y otras transacciones entre varias partes.

## Qué aporta FROST

FROST es una versión de umbral del esquema Schnorr. En un contexto de umbral, un número determinado de firmantes, cada uno con una parte de una clave privada común, debe cooperar para firmar. La cooperación requiere rondas de comunicación en la red, lo que supone un inconveniente cuando las partes se guardan en dispositivos con recursos limitados o las redes no son fiables. FROST reduce ese coste:

- **Pocas rondas.** Se ejecuta como un protocolo de 2 rondas, o como una sola ronda de firma después de una etapa de preprocesamiento.
- **Firma en paralelo.** Un número ilimitado de operaciones de firma puede ejecutarse simultáneamente de forma segura, gracias a una técnica que también protege contra ataques de falsificación.
- **Gestión de comportamientos indebidos.** El protocolo puede abortar si un participante se comporta indebidamente; dicho participante queda identificado y excluido de operaciones futuras.
- **Seguridad Probada.** [El documento](https://eprint.iacr.org/2020/852.pdf#page=16) demuestra la seguridad frente a ataques de mensajes elegidos, suponiendo que el problema del logaritmo discreto sea difícil y que el adversario controle a menos participantes que el umbral.

Video: [¿Qué son las firmas de umbral? Chelsea Komlo en Zcon3](https://youtu.be/cAfTTfblzoU?t=110).
## Cómo funciona

1. **Generación de claves.** Los *n* participantes ejecutan un protocolo de generación distribuida de claves (DKG) para crear una clave de verificación común. Cada uno termina con una parte de clave secreta privada y una parte de clave de verificación pública.
2. **Firma.** A continuación, cualesquiera *t* de los *n* participantes ejecutan el protocolo de firma de umbral y producen juntos una firma válida Schnorr.

![Descripción general de FROST: generación de claves seguida de firma umbral](/content-images/1634081807-frost-flexible-round-optimize-3697a713d9.webp)

## Una analogía

FROST es como una caja de seguridad que solo se abre cuando suficientes titulares de claves autorizados giran sus llaves juntos. No se necesitan todos los titulares de claves, solo una cantidad determinada, como cualesquiera 3 de 5. Una vez abierta, un observador externo no puede saber qué titulares de claves acudieron ni que participó más de uno. De la misma manera, un grupo puede autorizar conjuntamente una transacción Zcash mientras la red ve una única firma de apariencia normal.

## Análisis en profundidad

### Generación de claves (DKG)

Esta fase crea las partes de clave secreta de larga duración y una clave de verificación conjunta, y la ejecutan *n* participantes.

- FROST se basa en el DKG de Pedersen (GJKR03), que utiliza la compartición de secretos de Shamir y la compartición verificable de secretos de Feldman como subrutinas.
- Cada participante también envía una prueba de conocimiento cero de su propio secreto, que a su vez es una firma Schnorr. Esto protege contra ataques de clave maliciosa cuando *t* ≥ *n*/2.
- Al final, existe una clave de verificación conjunta `vk`. Cada participante Pᵢ posee una parte de clave secreta de larga duración `(i, skᵢ)` y una parte de clave de verificación `vkᵢ = skᵢ·G`. Los demás usan `vkᵢ` para comprobar las partes de firma de Pᵢ, y las partes externas usan `vk` para verificar las firmas del grupo.

### Firma de umbral

Esta fase utiliza la compartición aditiva de secretos y la conversión de partes para generar el nonce de cada firma sin interacción adicional. También utiliza técnicas de vinculación para impedir ataques de falsificación conocidos sin limitar la concurrencia.

**Preprocesamiento (una vez, reutilizado para muchas firmas).** Cada participante prepara una cantidad fija de pares de puntos de curva elíptica (EC) para su uso posterior.

![Etapa de preprocesamiento de FROST: cada participante prepara pares de puntos de curva elíptica](/content-images/preprocess-5cbb14f892.webp)

**Ronda de firma 1.** Cada participante Pᵢ genera un par de nonces privados `(dᵢ, eᵢ)` y los puntos EC correspondientes `(Dᵢ, Eᵢ)`, luego difunde los puntos a todos y almacena los pares que recibe.

**Ronda de firma 2.** Esta es la operación en la que *t* de los *n* participantes cooperan para crear la firma. Su técnica central es la compartición aditiva de secretos *t*-de-*t*, que impide la falsificación porque los atacantes no pueden combinar partes de firma de distintas operaciones de firma ni reordenar a los firmantes o los puntos publicados.

![Firma FROST: los participantes combinan partes de firma en una única firma Schnorr](/content-images/sign-402794d36a.webp)

Una vez calculado el desafío `c`, cada participante calcula una respuesta `zᵢ` a partir de sus nonces de un solo uso y su parte de larga duración (una parte de grado *t*−1 de la clave del grupo), y difunde `zᵢ`.

Lee el [artículo completo](https://eprint.iacr.org/2020/852.pdf).
## FROST en el ecosistema más amplio

- **[Coinbase](https://github.com/coinbase/kryptology/tree/master/pkg/dkg/frost)** creó su propia versión para sus sistemas de firma umbral. Elimina la función del agregador de firmas, de modo que cada participante verifica el trabajo de los demás, y sustituye la etapa de preprocesamiento de una sola vez por una tercera ronda de firma.
- **[ROAST](https://eprint.iacr.org/2022/550.pdf) (Blockstream)** es una capa envolvente para esquemas umbral como FROST, propuesto para [cadena lateral Liquid](https://blog.blockstream.com/roast-robust-asynchronous-schnorr-threshold-signatures/). Garantiza que un quórum de firmantes honestos siempre pueda obtener una firma válida, incluso ante firmantes disruptivos y una latencia de red muy alta.
- **IETF.** La variante de dos rondas se publicó como [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) en junio de 2024, tras su revisión en el Grupo de Investigación del Foro de Criptografía de la IRTF. Eso la convierte en un esquema estandarizado que pueden implementar programas, dispositivos de hardware y servicios.

## Qué significa para Zcash

FROST permite que varias partes, en distintos lugares, controlen conjuntamente la autoridad para gastar los ZEC blindados. Ninguna persona tiene la clave completa, y la transacción parece cualquier otra transacción blindada. Esto mantiene una fuerte resistencia al seguimiento de pagos y limita los datos de la cadena de bloques disponibles para el análisis.

Admite proveedores de depósito en garantía, tesorerías de DAO y equipos, custodios y otros servicios sin custodia. También es una opción natural para gestionar la autoridad de gasto y emisión en torno a Zcash Shielded Assets (ZSA).

Para saber cuándo usarlo, cuáles son las ventajas y desventajas, y qué herramientas lo admiten, lee [FROST y custodia de umbral](/zcash-tech/frost-threshold-custody). Para guías prácticas paso a paso, consulta las guías [Multifirma de Zkool](/guides/zkool-multisig) y [Demostración de FROST de YWallet](/guides/ywallet-frost-demo).

## Errores comunes

- **Confundir FROST con la multifirma tradicional en cadena**. La multifirma tradicional puede revelar en la cadena varios firmantes o varias firmas. FROST produce una única firma Schnorr agregada, por lo que una transacción es indistinguible de una transacción con una sola firma.
- **Suponer que pueden firmar menos participantes que el umbral**. Solo un número umbral (t-de-n) de participantes que actúen conjuntamente puede producir una firma válida; ningún grupo más pequeño puede hacerlo.
- **Suponer que FROST lo oculta todo fuera de la cadena**. FROST protege la firma en cadena, pero la coordinación entre firmantes sigue teniendo lugar fuera de la cadena y requiere sus propios controles de privacidad y seguridad.
## Páginas relacionadas

- [FROST y custodia de umbral](/zcash-tech/frost-threshold-custody): cuándo usarlo y qué herramientas lo admiten.
- [Halo](/zcash-tech/halo): el sistema de pruebas recursivas sin confianza utilizado en el pool Orchard de Zcash.
- [Claves de visualización](/zcash-tech/viewing-keys): divulgación selectiva para transacciones protegidas.
- [Activos blindados de Zcash](/zcash-tech/zcash-shielded-assets): dónde FROST ayuda a gestionar la autoridad de gasto y emisión.
- [Sincronización de la billetera de Zcash](/zcash-tech/zcash-wallet-syncing): otro componente fundamental de la infraestructura de privacidad de Zcash.

## Para seguir aprendiendo

- [Coinbase: Firmas de umbral](https://www.coinbase.com/blog/threshold-digital-signatures)
- [Compartición de secretos de Shamir: explicación y ejemplo](https://www.geeksforgeeks.org/shamirs-secret-sharing-algorithm-cryptography/)
- [Vídeo corto sobre firmas digitales de Schnorr](https://youtu.be/r9hJiDrtukI?t=19)