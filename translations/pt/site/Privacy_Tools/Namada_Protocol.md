[![Editar página](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Protocolo Namada Pro

Namada é uma blockchain Layer 1 de prova de participação, desenvolvida para privacidade intercadeias e independente de ativos. Qualquer ativo que chegue a Namada, fungível ou não, pode ser transferido por um único pool blindado compartilhado que usa uma versão aprimorada do design Sapling de Zcash.

> **Status.** A rede principal de Namada foi lançada em dezembro de 2024. A aliança com Zcash descrita abaixo começou como uma proposta de 2023. O airdrop blindado ZEC–NAM ainda estava sendo especificado em discussões no Zcash Community Forum em 2025 e 2026, e não foi confirmado que a ponte Zcash–Namada esteja ativa. Consulte [fórum](https://forum.zcashcommunity.com) e [namada.net](https://namada.net/blog) antes de confiar em qualquer um deles.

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

## Como funciona a privacidade

Namada usa o **Pool Blindado Multiativos (MASP)**, uma versão aprimorada do circuito Sapling de Zcash. Todos os ativos compatíveis, incluindo NFTs conectados via ponte do Ethereum, ATOM e NAM, compartilham o mesmo conjunto blindado, então uma transferência blindada parece igual, independentemente do que esteja sendo transferido.

![Diagrama de transação de ativos protegidos](/content-images/image-1-512c639d56.webp)

- **Um conjunto compartilhado.** A privacidade não é dividida entre os ativos. Um token com pouco volume recebe a mesma proteção que um token com alto volume, e mais usuários fortalecem o conjunto para todos.
- **zk-SNARKs para todos os tokens.** Namada transfere tokens nativos e não nativos, fungíveis e não fungíveis, de forma privada com zk-SNARKs, assim como Zcash faz para ZEC.
- **Recompensas para o conjunto blindado.** O circuito MASP atualizado inclui um Circuito de Conversão que recompensa as pessoas por manterem ativos blindados. Namada trata o conjunto blindado como um bem público não exclusivo e não rival, e as recompensas financiam a privacidade como tal.

Saiba mais no [introdução ao protocolo](https://namada.net/blog/what-is-namada) de Namada.

## Conexão com outras blockchains

- **IBC.** Namada se conecta a qualquer blockchain com finalização rápida que seja compatível com o protocolo Inter-Blockchain Communication.
- **Ponte do Ethereum.** Uma ponte bidirecional sem necessidade de confiança faz parte do próprio protocolo, em vez de ser um sistema separado. Os validadores de Namada a executam junto com o software principal e atuam como retransmissores para transferências para Namada. As transferências para o Ethereum usam retransmissores externos, que não têm responsabilidade por validar ou proteger a ponte.
- **Segurança.** A ponte aplica controles de fluxo em cada conexão, e transferências defeituosas do Ethereum são tratadas como infrações que podem levar à redução de stake.

![Diagrama da Ponte Ethereum](/content-images/image-0fd8f754ba.webp)

## Velocidade e taxas

Namada combina geração rápida de provas com um consenso moderno de Tolerância a Falhas Bizantinas (BFT). Provas mais baratas tornam as transferências blindadas rápidas de verificar, e o consenso BFT proporciona finalização: quando uma transação é confirmada, ela é irreversível, eliminando o risco de gasto duplo ou reversão. O projeto afirma que isso proporciona taxas baixas e confirmações rápidas.

## Namada e Zcash

Em seu [RFC para uma aliança estratégica](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash), a equipe Namada propôs três iniciativas envolvendo os dois ativos, as blockchains e as comunidades:

1. **Um fundo de subsídios** para financiar projetos que beneficiem tanto Zcash quanto Namada.
2. **Um airdrop de NAM** para detentores de ZEC.
3. **Uma ponte com confiança minimizada** entre Zcash e Namada. Os detentores de ZEC (Zolders) poderiam então usar ZEC em Namada e, por meio dela, acessar os ecossistemas mais amplos de Cosmos e do Ethereum.

![Diagrama da Aliança Estratégica Namada-Zcash](/content-images/image-2-68804c60f3.webp)

As discussões continuam no [Fórum da Comunidade Zcash](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372).

## Links

- [Site do Namada](https://namada.net/)
- [Blog da Namada](https://namada.net/blog)
- [Documentação da Namada](https://docs.namada.net/)
- [Vídeo oficial: aliança estratégica Namada–Zcash](https://www.youtube.com/watch?v=Wg_WtPdBig0)