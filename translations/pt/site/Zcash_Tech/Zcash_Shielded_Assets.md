<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Shielded_Assets.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>
# Zcash Ativos Protegidos

## Resumo

Zcash Os Ativos Protegidos (ZSA) são uma extensão proposta do protocolo que permitiria que ativos **diferentes de ZEC** — stablecoins, tokens de governança ou qualquer ativo personalizado — existissem dentro do pool protegido de Zcash, mantendo privados o remetente, o destinatário e o valor.

- **O que é:** ativos personalizados no estilo ERC-20, mas protegidos por padrão.
- **Quem está desenvolvendo:** [QEDIT](https://qed-it.com/), por meio de uma concessão do Zcash Foundation, em colaboração com o Electric Coin Company.
- **Como é especificado:** [ZIP 226](https://zips.z.cash/zip-0226) (transferência e queima) juntamente com [ZIP 227](https://zips.z.cash/zip-0227) (emissão).
- **Status:** ainda não está ativo na rede principal. NU7 foi ativado em 6 de novembro de 2026 sem ZSAs: [ZIP 259](https://zips.z.cash/zip-0259), que lista tudo o que NU7 implanta, não inclui ZIP 226 nem ZIP 227. Nenhuma data de ativação de ZSA foi definida.
- **Taxas:** sempre pagas em ZEC, independentemente do ativo transferido.

---

## Explicação central

Zcash Os Ativos Protegidos (ZSA) são uma melhoria proposta para o protocolo Zcash que permitiria a criação, a transferência e a queima de ativos personalizados na blockchain Zcash.

Se você conhece o padrão de tokens [ERC-20](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/) na blockchain Ethereum, os ZSAs estão para Zcash assim como os tokens ERC-20 estão para Ethereum.

Zcash Os Ativos Protegidos permitiriam a criação de tokens personalizados na blockchain Zcash, permitindo, assim, que tokens diferentes de [ZEC](/guides/using-zec-privately) se beneficiassem do anonimato e da privacidade das transações protegidas na blockchain Zcash.

Um dos principais usos potenciais dos ZSAs seria a emissão de stablecoins no protocolo Zcash. Stablecoins são criptomoedas cujo valor é atrelado a uma moeda fiduciária, como o dólar americano ou o euro. Atualmente, algumas das stablecoins mais amplamente circuladas são tokens ERC-20, como [USDC](https://www.circle.com/en/usdc) e [Dai](https://docs.makerdao.com/).

Outro uso potencial dos ZSAs seria a emissão de tokens de governança. Por exemplo, ZecHub (a editora desta wiki) é uma Organização Autônoma Descentralizada (DAO) e poderia criar e emitir para seus membros um ZSA para votar em propostas e decisões de governança.

Os ZSAs estão sendo desenvolvidos por [QEDIT](https://qed-it.com/), com uma importante concessão do [Fundação Zcash](/zcash-organizations/zcash-foundation), em colaboração com o [Electric Coin Company](/zcash-organizations/electric-coin-company). O projeto ainda está em desenvolvimento. As atualizações são publicadas no fórum Zcash, no tópico [tópico mensal anterior](https://forum.zcashcommunity.com/t/grant-update-zcash-shielded-assets-monthly-updates/41153) e no tópico mais recente [Finalização do OrchardZSA](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732). O [Solicitação de subsídio da ZSA](https://zcashgrants.org/gallery/25215916-53ea-4041-a3b2-6d00c487917d/33106640/) de QEDIT está disponível no site de concessões do Zcash Foundation.

---
## Visual / Analogia

### O envelope lacrado

Imagine uma transação blindada Zcash como um envelope simples e lacrado, colocado em uma caixa de correio pública. Qualquer pessoa pode ver que um envelope foi enviado. Ninguém pode ver quem o enviou, quem o recebe ou o que está dentro — e todos os envelopes têm a mesma aparência.

Hoje, um envelope na rede Zcash só pode transportar uma coisa: ZEC.

O ZSA não muda o envelope. Ele muda **o que é permitido colocar dentro dele**. Com o ZSA, o mesmo envelope lacrado poderia transportar uma stablecoin, um token de governança de uma DAO ou um ponto de fidelidade de uma empresa — e, visto de fora, ainda teria exatamente a mesma aparência que todos os outros envelopes da rede.

Vale a pena guardar um detalhe: **o porte é sempre pago em ZEC**, independentemente do que esteja dentro do envelope.

### O que um observador externo pode ver

| Um observador pode ver... | ERC-20 no Ethereum | ZSA no Zcash |
| --- | --- | --- |
| Quem enviou | Público | Blindado |
| Quem recebeu | Público | Blindado |
| Quanto foi transferido | Público | Blindado |
| Saldos individuais | Públicos | Blindados |
| Oferta total do ativo | Pública | **Pública — deliberadamente** |
| Moeda usada para pagar a taxa | ETH | ZEC |

### Por que a linha da oferta não é um bug

As duas últimas linhas da tabela são onde o ZSA fica interessante.

O ZIP 227 mantém deliberadamente a **emissão transparente**, para que a oferta circulante de cada ativo possa ser acompanhada on-chain. As posses e os pagamentos individuais continuam privados; o número total de tokens existentes, não.

Para um emissor de stablecoin, essa combinação é o objetivo, não uma concessão. As reservas podem ser auditadas em relação a uma oferta verificável publicamente, enquanto as pessoas que realmente usam o token mantêm seus saldos e pagamentos privados.

### Um ativo, uma identidade

Cada ativo recebe um **Identificador de Ativo** exclusivo, derivado da chave de emissão do emissor junto com uma descrição textual do ativo. Dois emissores diferentes não podem produzir o mesmo identificador, e emitir ou alterar um ativo exige autorização criptográfica do seu emissor. Em termos de envelopes: qualquer pessoa pode postar um envelope, mas somente o emissor que detém determinado ativo pode emitir mais unidades dele.

---
## Análise aprofundada

### Demonstração de ZSA em Zebra

<div className="my-5 w-full max-w-[720px]">
<iframe src="https://www.youtube.com/embed/1MZMGC9ViyA" title="ZSA demo on Zebra" className="w-full aspect-video"></iframe>
</div>

**Execute a demonstração por conta própria!**

Clone o repositório zcash-tx-tool: [https://github.com/QED-it/zcash_tx_tool](https://github.com/QED-it/zcash_tx_tool)

### Zcash Propostas de melhoria Propostas (ZIPs)

- [ZIP 226](https://zips.z.cash/zip-0226): Transferência e queima de ativos protegidos Zcash
- [ZIP 227](https://zips.z.cash/zip-0227): Emissão de ativos protegidos Zcash
- [ZIP 230](https://zips.z.cash/zip-0230): Formato de transação da versão 6

> **Observação sobre ZIP 230:** ZIP 230 foi retirado desde então e não será implementado. A versão 6 da transação agora é definida por [ZIP 229](https://zips.z.cash/zip-0229). Consulte o aviso no topo da página de [ZIP 230](https://zips.z.cash/zip-0230).

ZIP 226 define o protocolo OrchardZSA — uma extensão do protocolo Orchard que permite transferir e queimar ativos personalizados. ZIP 227 define como esses ativos são criados, e só deve ser implementado junto com ZIP 226.

### Situação atual do projeto

Do tópico sobre a concessão de [Finalização do OrchardZSA](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732):

| Data | Atualização |
|---|---|
| 22 de dezembro de 2025 | Zcash Community Grants aprovou a proposta e solicitou atualizações mensais |
| 2 de fevereiro de 2026 | A equipe descreveu sua testnet de nó único como completa em termos de recursos, abrangendo emissão, transferência, queima e finalização |
| Março a abril de 2026 | A revisão de código das alterações de Orchard continuou, com respostas aos comentários do revisor de ECC |

A atualização mais recente nesse tópico tem a data de 1 de abril de 2026. Ela não fornece uma data de ativação nem diz como OrchardZSA se relaciona com Ironwood. Orchard está em modo somente para gastos desde 28 de julho de 2026; portanto, consulte o tópico em busca de atualizações mais recentes antes de confiar em qualquer plano.

### Proposta de subsídio ZSA Pro

A proposta de ZSA (UDA), ou Ativos Protegidos, foi apresentada pela equipe [QEDIT](https://qed-it.com/) para criar ativos protegidos genéricos na blockchain Zcash. Eles costumam ser chamados de Ativos Definidos pelo Usuário (UDA) ou de Ativos Protegidos Zcash (ZSA).

Com essa proposta, a equipe de [QEDIT](https://qed-it.com/) planeja levar DeFi ao ecossistema Zcash e, ao mesmo tempo, permitir o uso da melhor tecnologia de privacidade no ecossistema DeFi existente. Em uma pesquisa de opinião, a equipe perguntou, e a comunidade respondeu que [ativos protegidos genéricos (ZSA/UDA) são o recurso mais solicitado no momento](https://twitter.com/BenarrochDaniel/status/1428327864034791429).

Essas propostas estão em conformidade técnica com a especificação [Proposta de Melhoria do Zcash (ZIP)](https://zips.z.cash/zip-0000) e são definidas em ZIP 226 e ZIP 227.

1. [ZIP 226](https://zips.z.cash/zip-0226): Transferência e queima de ativos protegidos Zcash
2. [ZIP 227](https://zips.z.cash/zip-0227): Emissão de ativos protegidos Zcash

---
## Implicações práticas

**Se você detém ou usa ZEC**

- ZSAs são definidas como uma extensão de Orchard ("OrchardZSA"), então compartilhariam a infraestrutura protegida que ZEC já usa. Sua carteira precisará oferecer suporte explícito a ZSAs antes de poder armazená-las ou enviá-las.
- Você sempre precisará ter algum ZEC à mão. As taxas para emitir e transferir uma ZSA são pagas em ZEC, não no próprio ativo.
- Nada muda nas suas transações ZEC existentes.

**Se você é um potencial emissor — de uma stablecoin, uma DAO ou uma empresa**

- A emissão de um ativo exige autorização criptográfica vinculada a uma chave de emissão, então só você pode cunhar ou alterar os atributos do seu próprio ativo.
- A oferta em circulação do seu ativo pode ser auditada publicamente, enquanto os saldos e as transferências dos seus usuários não podem. Para um emissor regulamentado, essa costuma ser exatamente a combinação necessária.
- Uma única transação de emissão pode criar mais de um ativo de uma só vez.

**Para o ecossistema**

- Como todas as taxas de ZSA são denominadas em ZEC, a atividade em qualquer ativo futuro emitido em Zcash gera demanda pelo próprio ZEC.

---

## Erros comuns

| Crença comum | O que acontece de fato |
| --- | --- |
| "As ZSAs estão ativas em Zcash hoje." | Não estão. NU7 foi ativada em 6 de novembro de 2026 sem elas: [ZIP 259](https://zips.z.cash/zip-0259) define NU7 sem ZIP 226 ou ZIP 227. O trabalho ainda está em revisão e testes. |
| "ZSA traz contratos inteligentes para Zcash." | ZSA especifica a emissão, a transferência e a queima de ativos. Não é uma camada de contratos programáveis de uso geral. |
| "Você pode pagar as taxas de ZSA com o próprio token ZSA." | As taxas são pagas em ZEC. |
| "Se o token é protegido, a oferta também precisa ser secreta." | ZIP 227 torna a emissão transparente intencionalmente, para que a oferta de cada ativo possa ser acompanhada publicamente. Os saldos e as transferências permanecem privados; a oferta, não. |
| "ZIP 230 é o formato atual de transação da versão 6." | ZIP 230 foi retirado. A versão 6 agora é definida por ZIP 229. |

---

## Páginas relacionadas

- [Halo](/zcash-tech/halo) — o sistema de provas por trás de Orchard, o protocolo que ZSA estende
- [Ironwood](/zcash-tech/ironwood) — o pool protegido que substituiu Orchard para novos fundos em 2026
- [zk-SNARKs](/zcash-tech/zk-snarks) — as provas de conhecimento zero que permitem verificar uma transferência protegida sem revelá-la
- [Pools Protegidos](/using-zcash/shielded-pools) — onde as ZSAs coexistiriam com ZEC
- [Transações](/using-zcash/transactions) — como uma transação Zcash é montada
- [Nó completo Zebra](/zcash-tech/zebra-full-node) — a implementação de nó usada na demonstração de ZSA acima