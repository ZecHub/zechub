<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/zk_SNARKS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# zk-SNARKs

Una zk-SNARK es una prueba breve de que una afirmación es verdadera. Cualquiera puede comprobarla rápidamente, y no revela nada salvo que la afirmación se cumple. Zcash usa estas pruebas para que la red pueda verificar una transacción protegida sin saber quién la envió, quién la recibió ni cuánto se transfirió.

## En resumen

- **zk-SNARK** significa Argumento de conocimiento sucinto, no interactivo y de conocimiento cero.
- Permite demostrar que sabes algo sin revelarlo. «Sucinto» significa que la prueba es pequeña y rápida de verificar.
- En Zcash, la prueba demuestra que una transacción protegida es válida (las monedas existen, tienes permiso para gastarlas y las cantidades cuadran) sin revelar los detalles.
- Cada pool de Zcash tiene su propio sistema de pruebas. Sprout comenzó con BCTV14 y Sapling usa Groth16; ambos requieren una configuración confiable. Orchard usa Halo 2, que no la requiere.
- Un sistema de pruebas aún puede tener errores. En 2026 se encontró y corrigió una restricción faltante en el circuito de Orchard; Orchard solo permite gastar desde Ironwood (NU6.3).

---

## Representación visual / analogía

### El sudoku resuelto

Supongamos que afirmas haber resuelto un sudoku muy difícil. Podrías mostrar la cuadrícula completada, pero entonces quien la compruebe conocería tu solución y podría copiarla. Una prueba de conocimiento cero es como entregarle un recibo breve que le convence de que existe una solución válida, mientras la cuadrícula permanece oculta.

Las pruebas reales son matemáticas, no de papel, pero la idea es la misma. La red de Zcash es quien comprueba, y la «solución» son los datos privados de tu transacción.

## Qué demuestra la prueba en una transacción de Zcash

Cuando envías ZEC protegidos, tu monedero genera una prueba en tu dispositivo y la adjunta a la transacción. Cada nodo comprueba la prueba, que le demuestra que:

- las monedas que gastas existen en el pool,
- tienes autorización para gastarlas,
- las mismas monedas no se gastan dos veces,
- las cantidades que entran y salen cuadran.

Los nodos no conocen ninguno de los detalles subyacentes. La prueba no es cifrado: el contenido de un pago, incluido su memo, se cifra por separado para el destinatario.

## Prode sistemas por pool

| Pool | Prodel sistema | Configuración confiable |
|--|--|--|
| Sprout | BCTV14 en el lanzamiento, Groth16 más adelante | Sí, a partir de una ceremonia de 2016 |
| Sapling | Groth16 | Sí, a partir de una ceremonia multipartita |
| Orchard | Halo 2 | No |
| Ironwood | Usa el protocolo Orchard ([ZIP 258](https://zips.z.cash/zip-0258)) | Consulta la página [Ironwood](/zcash-tech/ironwood) |

Una configuración confiable genera aleatoriedad secreta que debe destruirse. Si alguien la conservara, podría falsificar pruebas, es decir, crear monedas de la nada. Eso no revelaría los datos privados de nadie. Halo 2 eliminó esa dependencia, que es la razón principal por la que Orchard se construyó sobre él. Sprout es un pool heredado; consulta [Sprout](/zcash-tech/sprout) y [Sapling](/zcash-tech/sapling) para ver los diseños anteriores.

### Qué ocurrió en 2026

Que no haya una configuración confiable no significa que no haya errores. En mayo de 2026, investigadores encontraron una restricción faltante en el circuito de Orchard (CVE-2026-54496) que, en teoría, podía permitir que un probador malicioso falsificara una prueba. [NU6.2](/zcash-tech/nu6-2) lo corrigió y no se ha informado de indicios de explotación. Más adelante, [Ironwood (NU6.3)](/zcash-tech/ironwood) hizo que Orchard solo permitiera gastar. En julio de 2026, zkSecurity publicó una [auditoría del código corregido de Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/) (orchard 0.14.0 y halo2_gadgets 0.5.0), encargada por la Fundación Tachyon. Su informe indica que sus hallazgos no afectan a la seguridad del protocolo Orchard desplegado. La página [Halo](/zcash-tech/halo) contiene la cronología completa.
## Errores comunes

| Creencia común | Cuál es la realidad |
|--|--|
| «zk-SNARK hace que todas las transacciones Zcash sean privadas». | La prueba protege las transacciones blindadas. Una transacción que toca una dirección transparente sigue revelando esas partes. |
| «Todos los pools Zcash usan las mismas pruebas». | Sprout comenzó con BCTV14, Sapling usa Groth16 y Orchard usa Halo 2. |
| «Si no hay una configuración confiable, el sistema no puede tener errores». | Esto elimina solo un riesgo. El error en el circuito de Orchard de 2026 demuestra que los circuitos aún pueden tener fallos. |
| «La prueba es lo que oculta mi pago». | La prueba demuestra la validez. El contenido del pago se oculta mediante el cifrado y el diseño de la nota. |
| «Una prueba de conocimiento cero se puede invertir para recuperar los datos». | Está diseñada para no revelar nada más allá de la veracidad de la afirmación. |

---

## Análisis en profundidad: cómo zk-SNARKs funcionan

Las secciones siguientes explican la teoría que sustenta las pruebas. No es necesario leerlas para usar Zcash.

### Prouebas que se pueden verificar rápidamente

Una prueba es una afirmación junto con una secuencia de pasos que permite a cualquiera confirmar que la afirmación es cierta. Así funciona la matemática: cualquiera puede verificar de manera independiente que los ángulos de un triángulo suman 180 grados; esa persona desempeña el papel de verificador. En criptografía, tanto el probador como el verificador son algoritmos.

La informática llama **pruebas NP** a las pruebas que se pueden verificar eficientemente. La idea es que existe una solución y el probador se la entrega al verificador para que la compruebe en tiempo polinómico. Un sistema de pruebas de este tipo tiene dos propiedades:

- **Completitud:** una afirmación verdadera tiene una prueba y un probador honesto puede lograr que se acepte.
- **Solidez:** una afirmación falsa no tiene prueba. Ningún probador tramposo puede convencer al verificador de algo falso.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-np-proof.svg" alt="A prover sends a witness w for a claim x to a verifier, who runs a check and accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

### Interacción y aleatoriedad

En lugar de leer una sola prueba, el verificador puede comunicarse con el probador durante varias rondas. Las preguntas del verificador son aleatorias, por lo que el probador debe poder responder correctamente a todas las preguntas posibles. Cuando se combinan la interacción y la aleatoriedad, se puede convencer a un verificador que solo se ejecuta en tiempo polinómico probabilístico de afirmaciones que una sola prueba NP no podría demostrar eficientemente.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-interactive-proof.svg" alt="A prover and a verifier exchange several rounds of answers and questions, then the verifier accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

| Tipo de afirmación | Significado | Una prueba NP | Prueba interactiva |
|--|--|--|--|
| NP | Existe una solución | Sí | Sí |
| co-NP | No existe una solución | No se cree posible | Sí |
| #P | Contar cuántas soluciones existen | No se cree posible | Sí |
| PSPACE | Afirmaciones alternantes | No se cree posible | Sí |

### Qué significa conocimiento cero

Un protocolo es de conocimiento cero si el verificador no aprende nada de la interacción, salvo que la afirmación es verdadera. Lo que el verificador podría calcular después, ya podría haberlo calculado antes: las rondas de mensajes no aumentaron su capacidad.

Los criptógrafos formalizan esto mediante un **simulador**, un algoritmo que no conoce el secreto, pero que aun así puede producir transcripciones que parecen una conversación real entre el probador y el verificador. Las dos perspectivas, la real y la simulada, son **indistinguibles computacionalmente** si ningún algoritmo eficiente al que se le proporcionen muchas muestras puede distinguirlas mejor que adivinando. En otras palabras, su probabilidad de elegir la correcta se mantiene en 1/2, más una cantidad demasiado pequeña como para importar.

Los protocolos interactivos son más útiles cuando hay un solo verificador, como un auditor fiscal en una prueba de conocimiento cero de impuestos.

### ¿Qué es un SNARK?

Un **SNARK** es un argumento de conocimiento sucinto y no interactivo (*Succinct Non-Interactive Argument of Knowledge*): una prueba breve de que una afirmación es verdadera, rápida de verificar y enviada en un solo mensaje del probador al verificador, quien luego la acepta o la rechaza. Un **zk-SNARK** añade conocimiento cero, por lo que la prueba no revela nada sobre los datos secretos.

Por ejemplo, se puede demostrar la afirmación «Conozco un mensaje m tal que SHA256(m) es igual a un valor dado» sin revelar m.

### De un cálculo a una prueba

Un SNARK comienza por convertir la afirmación en un problema de **polinomios**. Un polinomio es una suma de términos formados por constantes, variables y exponentes de variables, como 3x² + 8x + 17. El cálculo en sí se representa como un **circuito aritmético**: un grafo acíclico dirigido en el que cada nodo realiza una suma o una multiplicación, de la misma manera que un circuito booleano transporta bits por sus cables, pero usando números.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-arithmetic-circuit.svg" alt="An arithmetic circuit: inputs a and b feed an addition gate, whose output and input c feed a multiplication gate that outputs c times a plus b" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

En este ejemplo, el probador quiere convencer al verificador de que conoce valores para a, b y c que satisfacen el circuito.

1. **Compromisos.** El probador coloca todos los valores del circuito, privados y públicos, en un compromiso. Un compromiso oculta sus entradas usando una función cuyo resultado no se puede invertir. Una función hash como SHA-256 es un ejemplo de lo que puede usar un esquema de compromiso. El probador envía los compromisos al verificador, que no puede recuperar los valores originales a partir de ellos, y luego demuestra que conoce el valor de cada nodo.
2. **No interacción.** La transformación Fiat-Shamir elimina el intercambio de mensajes. El probador genera los desafíos aleatorios que habría enviado el verificador ejecutando una función hash criptográfica, que actúa como un oráculo aleatorio. Así, el probador puede enviar un único mensaje que el verificador comprueba.
3. **Componentes básicos para circuitos generales.** Un SNARK para cualquier circuito necesita dos ingredientes. Un *esquema de compromiso funcional* permite al probador comprometerse con un polinomio mediante una cadena corta, que el verificador puede usar para confirmar las evaluaciones declaradas de ese polinomio. Un *oráculo interactivo polinómico* permite al verificador pedirle al probador que abra los compromisos en los puntos que elija y comprueba que se cumple la identidad entre ellos.

### Configuración

Un procedimiento de configuración ayuda al verificador al resumir un circuito y generar parámetros públicos. Hay tres tipos:

| Configuración | Cómo funciona | Ejemplos |
|--|--|--|
| Configuración confiable por circuito | Se ejecuta una vez para cada circuito. La aleatoriedad secreta (la cadena de referencia común) debe mantenerse en secreto y destruirse. Si alguien la conserva, un probador deshonesto puede demostrar afirmaciones falsas. | [Groth16](https://eprint.iacr.org/2016/260) |
| Configuración confiable pero universal | La configuración confiable se ejecuta una sola vez y luego puede usarse para preprocesar muchos circuitos. | [Sonic](https://www.youtube.com/watch?v=oTRAg6Km1os), [Marlin](https://www.youtube.com/watch?v=bJDLf8KLdL0), [PLONK](https://eprint.iacr.org/2019/953) |
| Configuración transparente (sin configuración confiable) | El preprocesamiento no usa ninguna aleatoriedad secreta. | [OSCURO](https://eprint.iacr.org/2019/1229), [Halo](https://eprint.iacr.org/archive/2019/1021/20200218:011907), [STARK](https://www.youtube.com/watch?v=wFZ_YIetK1o) |

Groth16 tiene pruebas muy cortas que pueden verificarse rápidamente, pero requiere una configuración confiable. Los sistemas transparentes evitan una configuración confiable, a costa de pruebas ligeramente más largas o de que el probador tarde más en ejecutarse.

Los SNARK son útiles cuando muchos verificadores necesitan comprobar la misma prueba, como en una cadena de bloques como Zcash: los nodos validadores no tienen que interactuar con el probador durante varias rondas para cada prueba.

## ¿Cómo se usan zk-SNARKs en Zcash?

Las pruebas de conocimiento cero hacen cumplir un comportamiento honesto en un protocolo sin revelar ninguna información. Zcash es una cadena de bloques pública, así que todos los nodos deben poder comprobar las reglas. Las pruebas permiten que los nodos comprueben que una transacción privada cumple las reglas de consenso sin averiguar nada más sobre ella.

[Video explicativo](https://www.youtube.com/watch?v=Kx4cIkCY2EA): en esta conferencia, Ariel Gabizon describe el árbol de compromisos de notas de Zcash, la evaluación ciega de polinomios y los desafíos ocultos homomórficamente, y cómo se implementan en la red.

Lee [libro de Halo 2](https://zcash.github.io/halo2/index.html) para obtener más información.

---

## Aprendizaje adicional

- [Auditoría de Zcash: Orchard (zkSecurity, julio de 2026)](https://reports.zksecurity.xyz/reports/zcash-orchard/)
- [Bibliografía de conocimiento cero - a16z Crypto](https://a16zcrypto.com/zero-knowledge-canon/)
- [zkSNARKs con Hanh Huynh Huu](https://www.youtube.com/watch?v=zXF-BDohZjk)
- [Zcash: Halo 2 y SNARKs sin configuraciones de confianza - Sean Bowe en Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Pruebas de conocimiento cero con Avi Wigderson - Numberphile](https://youtu.be/5ovdoxnfFVc)
- [Pruebas interactivas de conocimiento cero - artículo de Chainlink](https://blog.chain.link/interactive-zero-knowledge-proofs/)
- [Lección 1: Introducción e historia de ZKP - zklearning.org](https://www.youtube.com/watch?v=uchjTIlPzFo)
- [Explicación sencilla de los circuitos aritméticos - Medium](https://medium.com/web3studio/simple-explanations-of-arithmetic-circuits-and-zero-knowledge-proofs-806e59a79785)
- [La escalabilidad es aburrida, la privacidad está muerta: pruebas ZK, ¿para qué sirven?](https://www.youtube.com/watch?v=AX7eAzfSB6w)

---

## Páginas relacionadas

- [Halo](/zcash-tech/halo): el sistema de pruebas detrás de Orchard, sin configuración confiable
- [Pools blindados](/using-zcash/shielded-pools): cómo los pools usan estas pruebas
- [Ironwood](/zcash-tech/ironwood): por qué Orchard ahora solo sirve para gastar
- [Sapling](/zcash-tech/sapling): el pool de Groth16 y su ceremonia de configuración
- [Seguridad poscuántica en Zcash](/zcash-tech/post-quantum-security): cómo se relacionan los riesgos cuánticos futuros con la criptografía de Zcash
- [Activos protegidos de Zcash](/zcash-tech/zcash-shielded-assets): activos propuestos sobre el protocolo Orchard
- [¿Quién puede ver tu pago de Zcash?](/start-here/who-can-see-your-zcash-payment): qué permanece público y qué oculta el blindaje