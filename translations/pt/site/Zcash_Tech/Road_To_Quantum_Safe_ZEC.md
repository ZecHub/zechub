<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# O caminho para uma ZEC privada e resistente a computadores quânticos, explicado de forma simples

*De novas fechaduras a uma nova casa*

> **Em 20 de dez:** NU8 entrou em operação na Mainnet em 17 de dez de 2026 (bloco 3,685,000). Ironwood está em operação desde jul de 2026. Tachyon ainda é uma proposta. O trabalho na solução pós-quântica continua.

## Resumo

- Computadores quânticos poderiam um dia quebrar a criptografia que protege nossos ativos digitais. Zcash já está avaliando essa possibilidade.
- **Concluído:** NU8 introduziu **Bonsai** (um esquema de assinatura resistente a computadores quânticos) para ZEC transparentes. Sapling agora só permite saídas. Ironwood (o novo pool privado) permite recuperar fundos caso haja uma quebra quântica.
- **Próximos passos:** adicionar privacidade pós-quântica aos pagamentos blindados e lançar um novo pool blindado pós-quântico. O roadmap de ZODL abrange essas duas etapas, e [ZIP 219](https://zips.z.cash/zip-0219) se refere ao novo pool.
- **Tachyon** busca tornar Zcash mais escalável e oferecer privacidade pós-quântica completa.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## Para quem é este guia

Este guia é para quem tem ZEC e já ouviu falar de Ironwood, Tachyon, Bonsai e das atualizações pós-quânticas, mas ainda não tem certeza de como tudo isso se conecta.

<br/>

## O problema em uma imagem

Para ilustrar: pense nas suas moedas como objetos de valor em uma casa trancada (com criptografia de curva elíptica). Um computador quântico suficientemente poderoso poderia arrombar essas fechaduras, então precisamos atualizá-las.

Os principais problemas são o roubo, a falsificação e a exposição de pagamentos privados. Cada um deles é tratado separadamente e exige várias atualizações.

<br/>

## Onde estamos hoje

### ZEC transparentes: Bonsai (em operação)

NU8 introduziu um novo tipo de endereço transparente. As moedas enviadas para esses endereços são protegidas por **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)), um esquema de assinatura baseado em hash. O uso de Bonsai é opcional. Os endereços antigos continuam funcionando; você só ganha proteção extra se mover suas moedas para um endereço Bonsai e sua carteira oferecer suporte a ele. Para saber mais, veja o [Zcash Foundation anúncio](https://forum.zcashcommunity.com/t/60258).

### Sapling: somente para saídas (em operação)

Após NU8, você não pode adicionar novas moedas ao pool Sapling, mas ainda pode gastar e retirar as moedas Sapling existentes ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood: o pool recuperável (em operação)

Ironwood é o 4º pool blindado de Zcash e permite recuperar fundos caso haja uma quebra quântica, por meio de um protocolo de recuperação ([ZIP 2005](https://zips.z.cash/zip-2005)). É essencialmente um backup seguro.

Duas observações sobre ZIP 2005:
- Ironwood, por si só, não torna o protocolo seguro contra computadores quânticos. É apenas uma etapa nessa direção.
- As especificações ainda são muito amplas, e várias decisões de design ainda precisam ser definidas.

Você não pode recuperar seus fundos em Sprout, Sapling ou Orchard por esse método. O plano é movê-los para Ironwood.

<br/>

## O que vem a seguir

### As três etapas

ZODL descreve a transição como uma série de atualizações da rede ([Zcash's Transition to Post-Quantum Security](https://forum.zcashcommunity.com/t/59915)):

1. **Reforço.** Adicionar assinaturas pós-quânticas às transações transparentes, desativar os pools blindados antigos e preparar as próximas atualizações. NU8 faz parte dessa etapa ([ZIP 280](https://zips.z.cash/zip-0280)).
2. **Privacidade.** Criptografia pós-quântica para novas transações blindadas.
3. **Um protocolo blindado pós-quântico.** Lançamento de um novo pool blindado com segurança e privacidade no centro do projeto. [ZIP 219](https://zips.z.cash/zip-0219) menciona Ironwood e, em seguida, Tachyon como etapas nessa direção.

Os detalhes e o cronograma ainda serão definidos, então não há datas disponíveis nesta etapa.

### Onde Tachyon se encaixa

Tachyon (a equipe de Sean Bowe) busca tornar Zcash mais escalável. Isso é feito reduzindo o tamanho das transações por um fator de 100 e evitando que os validadores precisem lidar com um estado que cresce cada vez mais. A privacidade pós-quântica completa é outro benefício ([Project Tachyon](https://tachyon.z.cash/)). Também introduz uma nova forma de sincronizar carteiras com a blockchain (sincronização oblivious; veja a publicação de [Sean Bowe](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)). Você encontra mais informações sobre a escalabilidade na página do [Project Tachyon](/zcash-tech/project-tachyon).

<br/>

## O que você precisa fazer

1. Se você tem moedas no pool Sapling, mova-as para Ironwood usando a ferramenta de migração da carteira. É melhor fazer isso em pequenas quantidades ao longo do tempo, pois mover tudo de uma vez pode revelar mais informações.
2. Aguarde até que sua carteira ofereça suporte aos recursos necessários para moedas transparentes. Sempre verifique se sua carteira é compatível antes de fazer qualquer alteração.

<br/>

## Erros comuns

- **"NU8 tornou todas as ZEC privadas resistentes a computadores quânticos."** NU8 abrange apenas a parte transparente. A parte blindada será tratada mais adiante.
- **"Ironwood e Tachyon são a mesma coisa."** Ironwood está em operação desde jul de 2026. Tachyon é uma proposta separada sobre escalabilidade.
- **"Recuperável significa resistente a computadores quânticos."** Significa apenas que você pode recuperar seus fundos. ZIP 2005 deixa claro que Ironwood, por si só, não é suficiente.
- **"Preciso mover tudo agora."** Você não precisa se apressar nem mover todos os seus fundos de uma vez. Você pode continuar gastando suas moedas antigas e movê-las quando quiser usando as ferramentas da sua carteira.

<br/>

## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Post-quantum | Feito para continuar seguro mesmo contra computadores quânticos |
| Bonsai | Uma assinatura baseada em hash que protege novos endereços transparentes (ZIP 274) |
| Ironwood | O pool blindado mais recente, com notes que podem ser recuperadas após uma quebra quântica (ZIP 2005) |
| Sapling | Um pool blindado mais antigo, agora disponível somente para saídas |
| Tachyon | Um design de escalabilidade proposto para Zcash, com privacidade pós-quântica como efeito colateral |
| Oblivious synchronization | Uma nova forma de sincronizar carteiras com a chain, usada por Tachyon |
| Recovery protocol | Um protocolo futuro para recuperar fundos de notes Ironwood após uma quebra quântica |

<br/>

## Recursos

- [ZIP 2005: Ironwood Recuperabilidade quântica](https://zips.z.cash/zip-2005)
- [ZIP 219: Desativação da adição de novos valores ao pool de valor da chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 280: Implantação da atualização da rede NU8](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai, um esquema de assinatura transparente pós-quântico](https://zips.z.cash/zip-0274)
- [Zcash Fórum da comunidade: A transição de Zcash para a segurança pós-quântica (ZODL, 4 de dez de 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash Fórum da comunidade: NU8 está em operação (Zcash Foundation, 17 de dez de 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash Fórum da comunidade: A engenharia por trás de Ironwood e além (17 de dez de 2026)](https://forum.zcashcommunity.com/t/60255)
- [Project Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon, escalando Zcash com sincronização oblivious (2 de abr de 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## Páginas relacionadas

- [NU8, explicado de forma simples](/zcash-tech/nu8)
- [Bonsai, explicado de forma simples](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [O Zcash é pós-quântico?](/zcash-tech/is-zcash-post-quantum)
- [Segurança pós-quântica](/zcash-tech/post-quantum-security)

_Escrito por [Olly Okeev](https://x.com/OllyOkeev) para ZecHub._
