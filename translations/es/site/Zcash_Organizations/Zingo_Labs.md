# Zingo Labs

**Zingo Labs** es un equipo de código abierto que desarrolla software Zcash para billeteras e infraestructura. Crea la billetera **Zingo** para móviles y computadoras de escritorio, la biblioteca de billetera **Zingolib** y **Zaino**, un indexador que proporciona servicios a billeteras y exploradores de bloques desde un nodo Zebra.

<OrgLinks items='[{"label": "Website", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## De un vistazo

| | |
|---|---|
| **Productos** | billetera Zingo (móvil y de escritorio), Zingolib, Zaino, zingo-cli |
| **Otros proyectos** | Trabajo en el stack Z3, ZeWIF, ZExCavator, Chasqui, zcash-local-net |
| **Financiación** | Zcash Community Grants y otros fondos del ecosistema |
| **Colabora con** | Zcash Foundation, Shielded Labs, Blockchain Commons, Nym |

## Billetera Zingo

Zingo es una billetera Zcash para Android, iOS y computadoras de escritorio. Está basada en Zingolib y tiene una libreta de direcciones, memos protegidos y varios idiomas. Las descargas están en [zingolabs.org](https://zingolabs.org/).

- **Ironwood.** Zingo incorporó compatibilidad con Ironwood cuando se activó la actualización de la red el 28 de julio de 2026. Los fondos que envíes se depositan en Ironwood y el cambio permanece en Orchard. El lanzamiento para iOS se retrasó durante la revisión de Apple. Zingo dijo que esa versión aún no incluía privacidad de mixnet Nym.
- **Zingo 3.0 (31 de octubre).** La aplicación móvil añadió compatibilidad con NU7 y una pestaña Swap con cotizaciones, depósitos, seguimiento en tiempo real e historial, vinculada al explorador SwapKit. También rediseñó las pantallas principales.

Para ver cómo se compara con otras billeteras, consulta [lista de monederos](/wallets). Descarga siempre la aplicación desde el sitio oficial o las páginas de las tiendas y lee las notas de la versión antes de actualizarla.

## Zingolib y zingo-cli

**Zingolib** es la biblioteca Rust en la que se basa Zingo. Expone funciones de billetera para otras aplicaciones, y **zingo-cli** es una billetera ligera de línea de comandos que se comunica con un indexador como Zaino. Consulta [Tutorial de Zingolib y Zaino](/guides/zingolib-and-zaino-tutorial).

## Zaino

**Zaino** es un indexador Rust de la cadena de bloques Zcash. Lee los datos de la cadena de un validador [Zebra](/zcash-tech/zebra-full-node) y proporciona servicios a billeteras, exploradores y otros clientes, incluida la cadena finalizada y el mempool. Forma parte de [Pila Z3](/zcash-tech/z3-stack) y es la ruta de reemplazo de lightwalletd, ya que el soporte de zcashd terminó el 18 de julio de 2026. Consulta [Zaino](/zcash-tech/zaino).

Zaino ha recibido financiación a través de Zcash Community Grants. Una subvención de mantenimiento de un año propuesta en mayo de 2026 se aplazó en junio de 2026 hasta que Zaino esté listo para su uso en producción. Consulta las notas de la versión del proyecto para conocer su estado actual.

## Otros proyectos

| Proyecto | Qué es |
|---|---|
| Z3 | El esfuerzo para reemplazar zcashd por Zebra, Zaino y Zallet. El equipo Zingo dice que dedica la mayor parte de su tiempo de desarrollo Rust a este proyecto |
| ZeWIF | Un formato de intercambio de billeteras, desarrollado junto con Blockchain Commons |
| ZExCavator | Un proyecto de recuperación de archivos de billetera antiguos, iniciado por James Katz junto con la comunidad Zcash Brasil. Sigue en curso. Para la recuperación, consulta [Recuperación de fondos](/using-zcash/recovering-funds) |
| Chasqui | Un proyecto que compila y depura estadísticas de Zcash |
| zcash-local-net | Herramientas para iniciar y gestionar nodos Zcash, indexadores y clientes ligeros para pruebas de integración |

## Hackfest en Roma

Un premio Zcash Community Grants aprobado en febrero de 2026 financió un hackfest Zingo Labs de dos semanas en Roma en mayo. Según la publicación de seguimiento, los participantes integraron la mixnet Nym en Zingolib, para que las billeteras basadas en Zingolib puedan enviar transacciones a la red a través de Nym, y asistieron a Zcash Dev Summit, ZKProof y Eurocrypt.

## Páginas relacionadas

- [Zaino](/zcash-tech/zaino): detalles sobre el indexador
- [Pila Z3](/zcash-tech/z3-stack): Zebra, Zaino y Zallet
- [Fundación Zcash](/zcash-organizations/zcash-foundation): mantiene Zebra y colabora con Zingo Labs en Zaino
- [Subvenciones comunitarias de Zcash](/zcash-organizations/zcash-community-grants): financia proyectos Zingo Labs
- [Recuperar fondos](/using-zcash/recovering-funds): herramientas para billeteras antiguas

## Fuentes

- [Ironwood en Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833), Zcash Community Forum, 28 de julio de 2026
- [Lanzamiento de Zingo 3.0.0](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324), GitHub
- [Zingo Labs: Zcash por cualquiera para todos](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698), Zcash Community Forum
- [Hackfest de Zingo Labs, propuesta de subvención](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602) y [Zaino desencadenado](https://forum.zcashcommunity.com/t/zaino-unchained/55849), Zcash Community Forum