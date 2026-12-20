# Zero to Zero Knowledge: Entornos de ejecución confiables (TEE)

**Serie:** [De cero a conocimiento cero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Un entorno de ejecución confiable (TEE) es un área protegida de un procesador donde el código puede ejecutarse sobre datos que el resto de la máquina, incluidos su propietario y el sistema operativo, no puede leer. Algunas cadenas de bloques usan TEE para obtener privacidad. Zcash no lo hace: se basa en pruebas de conocimiento cero. Esta página explica cómo funcionan los TEE, dónde los usan las cadenas de bloques y cuáles son las ventajas y desventajas.

## Por qué se combinan las cadenas de bloques y los TEE

Las dos tecnologías tienen fortalezas opuestas:

| | Cadena de bloques | TEE |
|---|---|---|
| Disponibilidad y persistencia del estado | Sí | No: un enclave no conserva ningún estado propio |
| Verificación pública de todo el estado | Sí | No |
| Computación privada e intensiva | Limitada | Sí |

Un diseño que las combina puede ejecutar computación privada dentro de enclaves, mientras la cadena conserva el estado y el registro público.

## Cómo funciona un TEE

- **Enclave.** El código y los datos dentro del enclave se cifran en memoria y solo se descifran dentro del procesador.
- **Atestación remota.** El enclave puede demostrar a una parte remota que es hardware seguro auténtico, que está ejecutando la aplicación esperada y que no ha sido manipulado. La atestación depende de claves privadas que conserva el hardware y que no se pueden leer desde el exterior.
- **Sellado de datos.** Como un enclave no tiene almacenamiento persistente, cifra los datos con una clave derivada de la CPU antes de guardarlos fuera. Solo el mismo sistema puede desellarlos.

## Ejemplos en cadenas de bloques

**Secret Network** es una cadena de SDK Cosmos cuyos validadores ejecutan enclaves SGX Intel. Las transacciones se procesan dentro de los enclaves y los datos solo se descifran allí, por lo que los contratos pueden operar sobre entradas, salidas y estados cifrados. Una semilla de cifrado de consenso se conserva dentro del TEE de cada validador, y los contratos usan claves de cifrado únicas.

**Oasis Network** ofrece contratos inteligentes confidenciales a través de su Sapphire ParaTime. Los datos cifrados entran en el TEE junto con el contrato, se descifran y procesan allí, y se vuelven a cifrar antes de salir.

## TEE y claves de los validadores

Los validadores Pro de prueba de participación deben mantener en secreto sus claves de firma, permanecer en línea y evitar firmar mensajes en conflicto, lo que puede llevar a que se les aplique una penalización. Un TEE puede conservar y usar esas claves sin exponerlas en texto plano, una de las razones por las que los TEE aparecen en diseños de prueba de participación.

## Límites y riesgos

La privacidad que depende de un TEE depende de confiar en el fabricante del chip y en el hardware. Esa confianza se ha puesto a prueba:

- **Canales laterales y ataques físicos.** Los investigadores han extraído secretos de los TEE en repetidas ocasiones. En octubre de 2025, el ataque *TEE.Fail* demostró que, con un dispositivo personalizado colocado entre el procesador y la memoria DDR5, un atacante con acceso físico podía extraer claves de Intel SGX y TDX, así como de AMD SEV-SNP. Las claves de atestación extraídas pueden permitir que un atacante suplante hardware seguro auténtico. Véase [El informe de Hacker News](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html).
- **Postura del fabricante.** Intel y AMD han afirmado que los ataques físicos están fuera del ámbito de protección de estos productos. Los investigadores no informaron de indicios de que se haya utilizado en la práctica.
- **Qué implica esto.** Un TEE ofrece su mayor protección frente a atacantes remotos. Un operador de nodo con acceso físico a la máquina representa un modelo de amenazas distinto.

## Comparación con Zcash

| | Privacidad basada en TEE | Pools protegidos de Zcash |
|---|---|---|
| De dónde proviene la privacidad | Aislamiento de hardware | Pruebas de conocimiento cero |
| En qué debes confiar | El fabricante del chip, la atestación y la seguridad física de los nodos | La criptografía y la implementación del protocolo |
| Datos visibles para los validadores | Descifrados dentro de los enclaves | No disponibles: los validadores solo verifican pruebas |
| Si el hardware se vulnera | Los datos pueden quedar expuestos | No aplicable |

En Zcash, las transacciones protegidas se difunden y verifican públicamente, y la prueba no revela nada más que la validez. Los activos protegidos de Zcash siguen el mismo modelo.

## Zcash y la prueba de participación

La investigación de Zcash sobre la prueba de participación ha producido [Enlace cruzado](/zcash-tech/crosslink-protocol), un protocolo híbrido propuesto que añade una capa de finalidad de prueba de participación a la cadena de prueba de trabajo de Zcash. Consulta esa página para conocer el diseño y su estado.

## Lecturas adicionales

- [Protocolo Crosslink](/zcash-tech/crosslink-protocol)
- [The Hacker News: ataque de canal lateral TEE.Fail](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)
- [De cero a conocimiento cero](/zero-to-zero-knowledge/zero-to-zero-knowledge): la serie completa