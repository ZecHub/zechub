<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Halo

Halo es una forma de demostrar que un cálculo se realizó correctamente sin revelar los datos que hay detrás y sin una ceremonia secreta para configurar el sistema. Sean Bowe lo descubrió en Electric Coin Company, y su implementación para producción, Halo 2, es el sistema de pruebas del pool protegido de Zcash's Orchard.

## En resumen

- Halo es un sistema de pruebas de conocimiento cero (zk-SNARK) que no requiere una configuración de confianza y admite recursión.
- Sean Bowe lo descubrió ([Artículo de Halo](https://eprint.iacr.org/2019/1021.pdf)); Halo 2 es la implementación de Rust.
- Zcash usa Halo 2 en el pool Orchard, activado con NU5 el 31 de mayo de 2022 (solo para gastar desde Ironwood, NU6.3).
- Código abierto bajo [MIT y Apache 2.0](https://github.com/zcash/halo2#readme).

## Qué ocurrió en 2026

Halo 2 tuvo su primer incidente de seguridad grave en 2026. El 29 de mayo, investigadores encontraron un error de solidez en el circuito Orchard: faltaba una restricción en el componente que realiza la multiplicación escalar de base variable (CVE-2026-54496). En teoría, permitía que un probador deshonesto falsificara una prueba aparentemente válida, lo que podría haber creado o robado valor dentro del pool Orchard. El error existía desde que NU5 se activó en 2022. No hay pruebas de que se haya explotado.

- **2 de junio:** una bifurcación suave de emergencia pausó las transacciones de Orchard.
- **3 de junio:** [NU6.2](/zcash-tech/nu6-2) corrigió el circuito (`halo2_gadgets` 0.5.0 y `orchard` 0.14.0) y volvió a habilitar Orchard.
- **28 de julio:** [Ironwood (NU6.3)](/zcash-tech/ironwood) añadió un nuevo pool y Orchard pasó a ser solo para gastar.

El aviso publicado describe la falta de una restricción en un componente del circuito. También señala que el daño estuvo limitado por el torniquete, que establece un límite a la cantidad de valor que puede salir de un pool. En julio de 2026, zkSecurity publicó una [auditoría del código corregido](https://reports.zksecurity.xyz/reports/zcash-orchard/) (orchard 0.14.0 y halo2_gadgets 0.5.0), encargada por la Fundación Tachyon, y su informe indica que sus hallazgos no afectan la seguridad del protocolo Orchard desplegado.

## Por qué importa Halo

### Sin configuración de confianza

Los pools Zcash anteriores usaban sistemas de pruebas (BCTV14 para Sprout, Groth16 para Sapling) que requerían una ceremonia única para crear parámetros públicos. Si alguien hubiera conservado el secreto que hay detrás de esos parámetros, los «residuos tóxicos», podría falsificar pruebas. Las ceremonias se llevaron a cabo con cuidado, pero aun así exigían que todos confiaran en que el secreto se había destruido.

Halo elimina ese paso. No hay ceremonia ni secreto, así que no hay nada que destruir ni riesgo que volver a asumir en la siguiente actualización.

### Recursión

La composición recursiva de pruebas significa que una prueba puede avalar otras pruebas, de modo que una gran cantidad de trabajo verificado se reduce a una prueba pequeña que se verifica rápidamente. Antes de Halo, esto requería una configuración de confianza o muchos cálculos.

La técnica clave de Halo es la **amortización anidada**: colapsa repetidamente varias instancias de problemas difíciles a lo largo de ciclos de curvas elípticas, para que las pruebas puedan razonar sobre sí mismas de forma eficiente.

Una forma de imaginarlo: cada nuevo sello certifica la pila de sellos que tiene debajo, así que basta con verificar el último para confiar en toda la pila.

## Cómo funciona Halo 2

Halo 2 convierte la idea de Halo en una biblioteca práctica de Rust, compuesta por tres partes:

1. **Un esquema de compromiso polinómico** (el argumento de producto interno). Permite que un probador se comprometa con un polinomio mediante un valor breve y, más adelante, demuestre cuál es el resultado del polinomio en los puntos que el verificador elija.
2. **Un sistema de pruebas al estilo PLONK.** Ofrece a los diseñadores mucha flexibilidad para crear implementaciones eficientes según las necesidades de una aplicación.
3. **Un esquema de acumulación.** Cada nueva prueba se añade a un objeto llamado acumulador, y cada adición razona sobre el estado anterior. Verificar el acumulador actual verifica entonces todas las pruebas anteriores por inducción.

![El rompecabezas de Halo: cómo las pruebas repetidas se reducen a una sola](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Acumulación: cada nueva prueba se pliega en el acumulador que contiene todas las verificaciones anteriores](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Dónde se usa Halo

**Zcash.** El pool protegido de Orchard usa Halo 2. [Proyecto Tachyon](/zcash-tech/project-tachyon) se basa en datos que llevan pruebas, una técnica que la recursión de Halo hizo práctica, para escalar la verificación.

**Otros proyectos.** Halo 2 es de código abierto bajo MIT y Apache 2.0, así que cualquiera puede desarrollarlo. En 2021, Electric Coin Company anunció un acuerdo con Protocol Labs, la Fundación Filecoin y la Ethereum Foundation para explorar la investigación y el desarrollo de Halo ([anuncio](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)). Esta página no enumera qué proyectos lo usan actualmente.

## Errores comunes

| Creencia común | Lo que ocurre en realidad |
| --- | --- |
| «Halo es una actualización futura que Zcash está esperando». | Orchard funciona con Halo 2 desde NU5 en 2022. |
| «El error de Orchard de 2026 era una falla del propio Halo». | El aviso describe la falta de una restricción en un componente del circuito Orchard. Se corrigió en NU6.2 y no hay pruebas de que se haya explotado. |
| «Halo 2 y el artículo de Halo son lo mismo». | El artículo describe la amortización anidada. Halo 2 es la implementación de Rust, con un esquema de acumulación y aritmética al estilo PLONK. |

## Páginas relacionadas

- [zk-SNARKs](/zcash-tech/zk-snarks): la tecnología general a la que pertenece Halo
- [NU6.2](/zcash-tech/nu6-2) y [Ironwood](/zcash-tech/ironwood): la corrección y el nuevo pool tras el error de Orchard
- [El torniquete](/zcash-tech/the-turnstile): cómo se mueve el valor entre pools bajo auditoría
- [Proyecto Tachyon](/zcash-tech/project-tachyon): trabajo de escalabilidad basado en datos que llevan pruebas
- [Activos protegidos de Zcash](/zcash-tech/zcash-shielded-assets): una extensión de Orchard

## Para profundizar

- [Explicación técnica: Halo en Zcash](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)
- [Explicación de Sean Bowe en Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Una introducción a ZKP y Halo 2, Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Halo 2 con Daira y str4d, ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [Descripción general de PLONK](https://www.youtube.com/watch?v=P1JeN30RdwQ)

**Documentación**

- [El libro de Halo 2](https://zcash.github.io/halo2/)
- [Halo 2 en GitHub](https://github.com/zcash/halo2)
- [Recursos de Halo 2](https://github.com/mhchia/awesome-halo2)
- [Aviso de seguridad GHSA-2x4w-pxqw-58v9](https://github.com/zcash/orchard/releases/tag/0.14.0), en las notas de la versión orchard 0.14.0
- [Auditoría de Zcash: Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/), zkSecurity, julio de 2026