<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zaino Indexador

## En resumen

* **Zebra** valida la cadena de Zcash.
* **Zaino** indexa los datos de la cadena de Zebra y ofrece API orientadas a clientes.
* **Zallet** es el componente de billetera de la pila Z3. En la configuración predeterminada de Z3, Zallet se comunica directamente con Zebra y no requiere el servicio independiente Zaino.
* El servicio independiente Zaino es útil cuando los operadores necesitan un endpoint gRPC compatible con lightwalletd, un proxy JSON-RPC o infraestructura para billeteras ligeras, exploradores, faucets y servicios similares.
* Zaino agregó compatibilidad con Ironwood (NU6.3) en la versión 0.6.0. NU7 no se menciona en sus notas de la versión, así que consulta la versión más reciente antes de ejecutarlo.

## Explicación principal

Zaino es un indexador de Rust para la cadena de bloques Zcash. Lee los datos de la cadena desde un nodo completo de Zebra. Proporciona los datos que necesitan las billeteras, los exploradores, los faucets y otros servicios, sin hacer responsable a Zebra de todos los índices orientados a clientes.

### Qué hace Zaino

Zaino se sitúa entre Zebra y el software cliente. Zebra es el nodo de consenso: descarga, verifica y sigue la cadena de bloques Zcash. Zaino usa Zebra como fuente de datos de la cadena y prepara vistas indexadas que las aplicaciones cliente pueden consultar de forma eficiente.

Esta separación mantiene claros los roles:

| Componente | Rol |
|:--|:--|
| Zebra | Nodo completo y validador |
| Zaino | Indexador y servicio de API orientado a clientes |
| Zallet | Servicio de billetera |
| lightwalletd | Servidor de billetera ligera anterior que Zaino está diseñado para reemplazar o complementar |

Zaino proporciona funcionalidad para clientes ligeros, clientes completos o billeteras, y exploradores de bloques. Permite acceder a la cadena finalizada, a la mejor cadena no finalizada y a los datos de mempool que mantiene Zebra.

### Cómo encaja en la Zcash Stack actual

La pila Z3 actual se construye en torno a Zebra, Zallet y Zaino, que es opcional.

En el despliegue predeterminado de Z3, Zebra y Zallet se ejecutan juntos. Zallet incorpora las bibliotecas de indexación de Zaino y se conecta a JSON-RPC de Zebra, por lo que un operador que solo ejecute una pila de billetera local no necesita el servicio independiente Zaino. Consulta [Pila Z3](/zcash-tech/z3-stack) y [Zallet](/zcash-tech/zallet).

Zaino se agrega cuando el operador quiere prestar servicio a clientes externos. En Z3, se ejecuta detrás del perfil Compose `indexer` y agrega:

* un endpoint gRPC compatible con lightwalletd para clientes de billetera ligera
* un proxy JSON-RPC para exploradores, faucets y backends de servicios
* una base de datos de indexación separada del estado de la cadena de Zebra

Esto hace que Zaino sea especialmente relevante para backends de billeteras, operadores de infraestructura pública, exploradores, faucets y desarrolladores que prueban servicios que necesitan datos de cadena indexados de Zcash.

### Estado de las versiones

El equipo de Zaino publica anuncios de versiones en [Foro de la comunidad de Zcash](https://forum.zcashcommunity.com/t/zainod-release-announcements/55845). Estas son las versiones relevantes para las actualizaciones de red:

| Versión | Fecha | Cambio relevante |
|---|---|---|
| 0.4.0 | 18 de junio de 2026 | Compatibilidad con NU6.2, anunciada como paridad completa con lightwalletd |
| 0.6.0 | 13 de julio de 2026 | Compatibilidad completa con Ironwood (NU6.3), basada en Zebra 6.0.0. Los operadores tuvieron que actualizar antes del bloque 3,428,143 |
| 0.8.0 | 14 de agosto de 2026 | Actualización de mempool con mitigaciones de vulnerabilidades |

Ninguno de los anuncios menciona NU7. Consulta la versión más reciente en GitHub antes de ejecutar Zaino durante una actualización de red.
## Zaino y lightwalletd

[lightwalletd](/zcash-tech/lightwallet-nodes) es el servidor original para billeteras ligeras. Zaino es la ruta sucesora basada en Rust para esta función. Su objetivo es proporcionar API compatibles cuando sea posible, para que las billeteras y los servicios puedan migrar sin tener que reescribirse por completo de una sola vez.

Eso no significa que todas las implementaciones de lightwalletd ya hayan migrado a Zaino. Los operadores deberían considerar Zaino como parte de la pila actual basada en Zebra y consultar la documentación más reciente del proyecto, las versiones publicadas y los paneles de servicios antes de elegir qué ejecutar.

## Visual / Analogía

Piensa en la cadena de bloques de Zcash como un enorme archivo de páginas del libro mayor.

Zebra es el archivista. Recibe cada página nueva, comprueba que cumpla las reglas y la archiva en el lugar adecuado.

Zaino es el mostrador de consulta frente al archivo. Lee lo que Zebra ha archivado, crea catálogos para agilizar las consultas y responde rápidamente a los visitantes. Las billeteras ligeras, los exploradores y los faucets acuden a este mostrador con preguntas como «¿qué hay en este bloque?» o «¿qué transacciones están esperando en el mempool?». El mostrador nunca decide qué páginas son auténticas. Esa tarea le corresponde al archivista.

Zallet, en la configuración predeterminada de Z3, trabaja en el mismo edificio y va directamente al archivista. No necesita el mostrador de consulta.

### Algunos diagramas que muestran cómo funciona Zaino

#### Arquitectura interna de Zaino

![Arquitectura interna de Zaino](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Arquitectura del servicio en vivo de Zaino

![Arquitectura del servicio en vivo de Zebra](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Arquitectura del sistema de Zaino

![Arquitectura del sistema Zaino](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Análisis en profundidad

### Notas para operadores

La ruta de implementación autorizada más sencilla es el repositorio de Z3. Z3 incluye Zaino como servicio opcional:

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

Ejecuta primero la configuración normal de Z3 y espera a que Zebra se sincronice antes de iniciar los servicios dependientes en la red principal o en la red de pruebas.

Zaino ofrece dos tipos de servicios de red. El servicio gRPC es la API destinada a las billeteras ligeras. El servicio JSON-RPC está pensado para loopback o redes privadas de confianza, a menos que una capa externa proporcione protección. No expongas a la Internet pública un endpoint JSON-RPC sin autenticación ni cifrado.

## Errores comunes

**Tratar Zaino como un nodo completo.** Zaino no es el validador. Zebra valida la cadena; Zaino indexa datos de Zebra.

**Suponer que todas las implementaciones de Z3 necesitan Zaino independiente.** Zallet puede conectarse directamente a Zebra en la pila predeterminada de Z3. Inicia Zaino cuando necesites el servicio de indexador independiente para clientes externos.

**Presentar funciones planificadas como si ya estuvieran implementadas.** El README de Zaino describe la compatibilidad con gRPC y JSON-RPC como parte de su alcance. Consulta las notas de la versión y la documentación actuales antes de describir una función como disponible.

**Exponer JSON-RPC sin cuidado.** La interfaz JSON-RPC de Zaino está pensada para loopback o redes privadas de confianza, a menos que otra capa la proteja.
## Páginas relacionadas

- [Nodos de billetera ligera](/zcash-tech/lightwallet-nodes): los servidores a los que se conectan las billeteras ligeras, lightwalletd y Zaino, y cómo alternar entre ellos.
- [Zinder](/zcash-tech/zinder), otro indexador Rust, de Zcash Foundation (alfa)
- [Nodo completo de Zebra](/zcash-tech/zebra-full-node): de dónde lee el nodo Zaino los datos de su cadena.
- [Zallet](/zcash-tech/zallet): la billetera de nodo completo en la pila Z3.
- [Pila Z3](/zcash-tech/z3-stack): Zebra, Zallet y el indexador opcional Zaino empaquetados conjuntamente.
- [Prueba de rendimiento de indexadores: Zaino vs. Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer): una comparación reproducible de dos indexadores para billeteras ligeras.
- [Nodos completos](/zcash-tech/full-nodes): una descripción general del software de nodo completo Zcash.
- [Sincronización de la billetera Zcash](/zcash-tech/zcash-wallet-syncing): por qué las billeteras protegidas necesitan siquiera un proceso de sincronización.

### Recursos

* [Repositorio de GitHub de Zaino](https://github.com/zingolabs/zaino)
* [Lanzamientos de Zaino](https://github.com/zingolabs/zaino/releases)
* [Documentación generada por Zaino](https://zingolabs.github.io/zaino/)
* [Repositorio de despliegue de Z3](https://github.com/ZcashFoundation/z3)
* [Documentación de Zebra](https://zebra.zfnd.org/)
* [Discusión sobre la subvención y el proyecto de Zaino](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**Última actualización:** noviembre de 2026