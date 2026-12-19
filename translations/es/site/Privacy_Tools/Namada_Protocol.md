[![Editar página](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Protocolo Namada Pro

Namada es una blockchain de capa 1 con prueba de participación, creada para ofrecer privacidad intercadena independiente de los activos. Cualquier activo que llegue a Namada, fungible o no, puede transferirse a través de un único pool blindado compartido que utiliza una versión mejorada del diseño de Zcash Sapling.

> **Estado.** La red principal de Namada se lanzó en diciembre de 2024. La alianza con Zcash que se describe a continuación comenzó como una propuesta de 2023. El airdrop blindado de ZEC–NAM aún se estaba definiendo en hilos del foro de la comunidad de Zcash en 2025 y 2026, y no se ha confirmado que el puente entre Zcash y Namada esté operativo. Consulta [foro](https://forum.zcashcommunity.com) y [namada.net](https://namada.net/blog) antes de confiar en cualquiera de los dos.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Wg_WtPdBig0"
    title="Zcash Explained: Namada-Zcash Strategic Alliance"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Cómo funciona su privacidad

Namada utiliza el **Pool Blindado Multi-Activo (MASP)**, una versión mejorada del circuito Sapling de Zcash. Todos los activos compatibles, incluidos los NFT puenteados desde ETH, ATOM y NAM, comparten el mismo conjunto blindado, por lo que una transferencia blindada se ve igual independientemente de lo que transfiera.

![Diagrama de transacción de activos protegidos](/content-images/image-1-512c639d56.webp)

- **Un único conjunto compartido.** La privacidad no se divide entre los activos. Un token con poco volumen obtiene la misma protección que uno con mucha actividad, y cuantos más usuarios haya, mejor será el conjunto para todos.
- **zk-SNARKs para todos los tokens.** Namada transfiere de forma privada tokens nativos y no nativos, fungibles y no fungibles, mediante zk-SNARKs, como hace Zcash para ZEC.
- **Recompensas del conjunto blindado.** El circuito MASP actualizado incluye un circuito de conversión que recompensa a quienes mantienen activos blindados. Namada considera el conjunto blindado un bien público no excluyente y no rivalizante, y las recompensas financian la privacidad como bien público.

Más información en la [introducción al protocolo](https://namada.net/blog/what-is-namada) de Namada.

## Conexión con otras cadenas

- **IBC.** Namada se conecta con cualquier cadena de finalidad rápida que admita el protocolo de Comunicación Interblockchain.
- **Puente de Ethereum.** Un puente bidireccional sin necesidad de confianza forma parte del propio protocolo, en lugar de ser un sistema independiente. Los validadores de Namada lo ejecutan junto con el software central y actúan como retransmisores de las transferencias hacia Namada. Las transferencias a Ethereum utilizan retransmisores externos, que no tienen responsabilidad alguna en la validación ni en la seguridad del puente.
- **Seguridad.** El puente aplica controles de flujo a cada conexión, y las transferencias defectuosas de Ethereum se consideran una infracción que puede dar lugar a una penalización por slashing.

![Diagrama del puente de Ethereum](/content-images/image-0fd8f754ba.webp)

## Velocidad y comisiones

Namada combina una generación rápida de pruebas con un consenso moderno de tolerancia a fallos bizantinos (BFT). Las pruebas más baratas permiten verificar rápidamente las transferencias blindadas, y el consenso BFT proporciona finalidad: una vez confirmada, una transacción es irreversible, lo que elimina el riesgo de doble gasto o reversión. El proyecto afirma que esto permite ofrecer comisiones bajas y confirmaciones rápidas.

## Namada y Zcash

En su [RFC para una alianza estratégica](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash), el equipo de Namada propuso tres iniciativas para conectar los activos, las cadenas y las comunidades de ambas redes:

1. **Un fondo de subvenciones** para financiar proyectos que beneficien tanto a Zcash como a Namada.
2. **Un airdrop de NAM** para los titulares de ZEC.
3. **Un puente que minimice la confianza** entre Zcash y Namada. Los titulares de ZEC (Zolders) podrían entonces usar ZEC en Namada y acceder, a través de este, a los ecosistemas más amplios de Cosmos y Ethereum.

![Diagrama de la alianza estratégica Namada-Zcash](/content-images/image-2-68804c60f3.webp)

La conversación continúa en el [Foro de la comunidad de Zcash](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372).

## Enlaces

- [Sitio web de Namada](https://namada.net/)
- [Blog de Namada](https://namada.net/blog)
- [Documentación de Namada](https://docs.namada.net/)
- [Video oficial: alianza estratégica Namada–Zcash](https://www.youtube.com/watch?v=Wg_WtPdBig0)