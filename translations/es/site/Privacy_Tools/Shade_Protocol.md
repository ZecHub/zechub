[![Editar página](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Shade_Protocol.md)

# Shade Protocol

Shade Protocol fue un ecosistema DeFi que preservaba la privacidad, construido sobre Secret Network. Ofrecía un token de gobernanza y tesorería, una stablecoin centrada en la privacidad, préstamos e intercambios, con saldos y transacciones cifrados.

> **Estado: en proceso de cierre.** En junio de 2026, el equipo de Shade anunció que el protocolo entraba en modo de mantenimiento: se están cerrando ShadeX, la emisión de SILK, los bonos, las analíticas y el staking de SHD, y el equipo se está centrando en Feather, un producto de préstamos independiente ([El camino hacia Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)). Los titulares de SHD podían quemar sus tokens para registrarse y recibir una futura asignación de Feather, sin que hubiera una cantidad garantizada; posteriormente, ese plazo se adelantó y ya ha terminado ([CryptoSlate, 21 de agosto de 2026](https://cryptoslate.com/holders-face-permanent-token-destruction-with-no-guarantee-of-value-as-immediate-deadline-looms-for-shades-privacy-protocol/)). Por separado, SCRT Labs dijo que pondría fin a su propio desarrollo de Secret L1 el 1 de septiembre de 2026. Esta página se conserva como registro de lo que fue Shade. No la uses como guía de una herramienta de privacidad activa.

## Qué era Shade

Shade funcionaba en Secret Network, una capa 1 basada en Cosmos con **contratos inteligentes cifrados**. Las entradas, salidas y el estado de los contratos están cifrados, por lo que los datos no aparecen en el libro mayor público. Los desarrolladores podían crear aplicaciones con datos cifrados en Secret y, mediante mensajería entre cadenas, en otras cadenas de bloques.

![Diagrama de Secret Network](/content-images/1-yyZ5hFOw6z8zXX_rgJn5iw-9091067aa1.webp)

También utilizaba dos componentes estándar de Cosmos:

- **SDK de Cosmos**, un marco modular para crear cadenas de bloques interoperables.
- **Tendermint Core**, que proporciona consenso tolerante a fallas bizantinas (BFT) con finalidad rápida.

![Diagrama de Cosmos SDK y Tendermint Core](/content-images/83dfbb311bfd6ce22d1c9468160d8e33b4c5ce8e-ed16bb7658.webp)

En conjunto, estos componentes permitían a Shade ofrecer transacciones cifradas, gestión privada de activos y divulgación selectiva, sin dejar de formar parte del ecosistema más amplio de Cosmos.

## Los dos tokens

| Token | Función |
| --- | --- |
| **Shade (SHD)** | Token de tesorería, gobernanza y participación en los ingresos. Se utilizaba para staking, propuestas de gobernanza, provisión de liquidez y bonos. |
| **Silk (SILK)** | Una stablecoin centrada en la privacidad. En lugar de seguir el valor de una sola divisa, estaba vinculada a una cesta ponderada (USD, CAD, EUR, JPY, además de oro y Bitcoin) para evitar depender de una sola paridad. |

Ambos utilizaban **claves de visualización**, por lo que los saldos permanecían ocultos, a menos que sus propietarios decidieran compartirlos.

![Tokens de Shade y Silk - Parte 1](/content-images/9wTrxCdx8AoRcCwsGub13QXuY-807ed3b400.webp)

![Tokens Shade y Silk - Parte 2](/content-images/IUC9YWfErTebCBsMkdbCnjSWGEY-4ed6d5cedf.webp)

## Qué ofrecía

- **Privacidad.** Las entradas, salidas y el estado cifrados mantenían los saldos y el historial de transacciones fuera del libro mayor público.
- **Valor estable.** Silk buscaba conservar su valor sin depender del dólar estadounidense, mediante la cesta de divisas Silk. El equipo sostenía que el oro y Bitcoin conservaban mejor su valor que las divisas tradicionales.
- **Gobernanza descentralizada.** Los titulares de tokens podían proponer cambios y votar sobre el rumbo del protocolo.
- **Interoperabilidad.** Al formar parte del ecosistema de Cosmos, Shade podía interactuar con otras cadenas y mantener la confidencialidad de esas transferencias.

![Diagrama de interoperabilidad](/content-images/3zIwSJHEwP9tkn4aI0do0lhgFTE-2aed930de0.webp)

## Por qué aparece aquí

Shade es un proyecto independiente de Zcash. Se incluye junto con otras herramientas de privacidad porque aplicaba ideas similares —estado cifrado y divulgación selectiva— a DeFi. Si buscas formas privadas de intercambiar o mantener valor hoy en día, comprueba el estado actual de cualquier proyecto antes de usarlo y da preferencia a las herramientas que puedas verificar.

## Enlaces

- [Sitio web de Shade Protocol](https://shadeprotocol.io/)
- [El camino a Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)
- [¿Qué es Shade Protocol? (Medium)](https://medium.com/@shadeprotocoldevs/what-is-shade-protocol-efc1ef7aeabf)
- [Perfil de Messari](https://messari.io/project/shade/profile)