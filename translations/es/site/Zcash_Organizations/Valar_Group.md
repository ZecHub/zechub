# Valar Group

**Valar Group** es un grupo de ingeniería independiente que trabaja en la escalabilidad de Zcash y en la gobernanza privada para los titulares de ZEC. Sus principales proyectos son Shielded Vote, un sistema privado de votación de titulares de monedas, y [Zakura](/zcash-tech/zakura-node), un nodo completo de Zcash que codirige con Project Tachyon.

<OrgLinks items='[{"label": "Website", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## De un vistazo

| | |
|---|---|
| **Liderado por** | Dev Ojha, cofundador de Osmosis |
| **Enfoque** | Gobernanza privada de titulares de monedas, software de nodo completo, sincronización de billeteras y escalabilidad de la red |
| **Proyectos principales** | Shielded Vote, Zakura, recuperación privada de información (PIR) |
| **Colabora con** | Project Tachyon, ZODL, la Zcash Foundation y Shielded Labs |

Valar Group actúa como colaborador independiente y no es propietario del protocolo. Los cambios en el protocolo de Pro siguen pasando por ZIPs, implementación, revisión y señalización de la comunidad. Su función es diseñar, desarrollar y publicar los sistemas que hacen prácticos esos procesos.

## Shielded Vote

Zcash no tiene gobernanza automática en la cadena. Las consultas a los titulares de monedas son señales consultivas que alimentan un proceso más amplio de consenso aproximado. Valar Group creó **Shielded Vote** para que los titulares puedan votar desde saldos protegidos sin revelar quiénes son ni cuánto tienen.

En resumen, así es como funciona:

- **Un ZEC, un voto.** Cada Ironwood ZEC que se tenga a la altura de una instantánea cuenta como un voto. Los votantes demuestran que tienen un saldo no gastado a esa altura y crean una nota de voto controlada por una clave de gobernanza independiente.
- **Montos cifrados.** Cada voto se divide en 16 partes cifradas y se envía a servidores de envío en momentos aleatorios, de modo que no se pueda vincular un voto con las notas que lo respaldan. Los montos se suman mediante cifrado homomórfico.
- **Pruebas privadas.** Se utiliza la recuperación privada de información para demostrar que una nota no se había gastado sin revelar su nullifier. La publicación del foro dice que Zellic auditó el componente PIR.
- **Control compartido.** En el diseño propuesto, un multisig coordinador de 2 de 5 representantes de Project Tachyon, la Zcash Foundation, ZODL, Shielded Labs y Valar Group crea rondas de votación y admite validadores. Al menos 10 validadores ejecutan la cadena y tienen partes de la clave de descifrado; se necesita un umbral de dos tercios de ellos para descifrar el recuento final, por lo que ninguna entidad puede leer los votos individuales.

### La consulta NU7

El sistema de Valar Group se usó en la consulta a los titulares de monedas de NU7 en 2026. Solo podían votar los ZEC gastables en Ironwood en la instantánea del 24 de agosto, y la votación se llevó a cabo del 25 de agosto al 14 de septiembre. Participaron casi 2.4 millones de los aproximadamente 3.6 millones de ZEC elegibles, por encima del umbral de participación de 1 millón de ZEC. Consulta [Votación de poseedores de monedas protegidas](/zcash-tech/shielded-coinholder-voting) para ver qué decidió la consulta y cómo participar.

## Zakura

**Zakura** es un nodo completo de Zcash basado en el código de Zebra y compatible con sus reglas de consenso. Valar Group y Project Tachyon lo codirigen. La versión 1.0.0 se publicó el 15 de julio de 2026, antes del fin de vida útil de zcashd el 18 de julio. Es compatible con Ironwood, ofrece un modo de compatibilidad que sigue la interfaz de zcashd y puede iniciarse desde una instantánea. Consulta [Nodo Zakura](/zcash-tech/zakura-node) para ver las funciones y la configuración, y [Nodos completos](/zcash-tech/full-nodes) para saber cómo se compara con Zebra.

## Recuperación privada de información

Las billeteras protegidas tienen que escanear muchos datos de la cadena. Valar Group desarrolla servicios y bibliotecas PIR para que una billetera pueda obtener las pruebas que necesita sin descargar conjuntos completos de nullifiers ni revelar qué notas le interesan. PIR es una parte fundamental de Shielded Vote y también busca agilizar, en general, la sincronización privada de las billeteras.

## Ironwood

Tras la vulnerabilidad de Orchard, Project Tachyon, Valar Group y ZODL ayudaron a definir la arquitectura de [Ironwood](/zcash-tech/ironwood), escribieron sus reglas de consenso y realizaron el trabajo de verificación formal. Shielded Labs y la Zcash Foundation también participaron, y la Fundación implementó Ironwood en Zebra.

## Páginas relacionadas

- [Nodo Zakura](/zcash-tech/zakura-node): el nodo completo que codirige Valar Group
- [Votación de los titulares de monedas protegidas](/zcash-tech/shielded-coinholder-voting): cómo funcionan las consultas y cómo votar
- [Proyecto Tachyon](/zcash-tech/project-tachyon): el esfuerzo de escalabilidad con el que colabora Valar Group
- [Shielded Labs](/zcash-organizations/shielded-labs): una de las cinco organizaciones del multisig de Shielded Vote
- [ZODL](/zcash-organizations/zodl): otra organización del multisig de Shielded Vote

## Fuentes

- [La cadena de votación de los poseedores de monedas](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925), Zcash Community Forum, agosto de 2026
- [Informe del tercer trimestre de Zcash: Zakura se lanza, la oferta del pool de privacidad vuelve al 29 %](https://www.techflowpost.com/en-US/article/34628), TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/), Shielded Labs