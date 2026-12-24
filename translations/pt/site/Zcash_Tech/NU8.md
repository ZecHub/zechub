<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# NU8, explicado de forma simples

*Novas fechaduras para a casa do Zcash*

> **Status em 19 de dezembro de 2026:** NU8 foi ativado na Mainnet no bloco **3.685.000** em 17 de dezembro de 2026 às 03:33 UTC (na noite de 16 de dezembro nos fusos horários dos EUA). [ZIP 280](https://zips.z.cash/zip-0280) definiu esta altura em 13 de dezembro de 2026; ainda tem status de rascunho. NU8 foi ativado na Testnet no bloco 4.726.000.

## Resumo

- NU8 é a mais recente Zcash [atualização da rede](/start-here/network-upgrades). Seu objetivo é preparar Zcash para computadores quânticos.
- A ZEC transparente ganha um novo tipo de endereço. As moedas enviadas para lá só podem ser gastas com **Bonsai**, uma assinatura criada com funções hash.
- O pool **Sapling** passa a permitir apenas saídas. Você ainda pode gastar e movimentar moedas Sapling, mas não será mais possível adicionar moedas novas.
- As transações ganham um novo formato, **v7**. Os formatos anteriores continuam funcionando.
- Os blocos continuam com intervalos de 25 segundos. NU8 foi ativado na Mainnet no bloco 3.685.000 em 17 de dezembro de 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Para quem é este conteúdo

- Quem está começando, viu "NU8" ou "Zcash quântico" nas notícias e quer uma explicação rápida
- Quem mantém ZEC em um endereço transparente, em um endereço Sapling ou em uma carteira de hardware
- Redatores e moderadores que precisam de uma página para compartilhar

<br/>

## A casa do Zcash

Imagine Zcash como uma casa com três portas.

- **A vitrine de vidro** é o lado transparente. Endereços `t` transparentes funcionam como os do Bitcoin, e qualquer pessoa pode olhar o que há dentro. Estimativas da imprensa apontam que cerca de 7,45 milhões de ZEC estão ali, com suas chaves públicas já expostas ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **A porta lateral** é [Sapling](/zcash-tech/sapling), o pool blindado mais antigo.
- **O cofre** é [Ironwood](/zcash-tech/ironwood), o pool blindado mais novo. Suas notes podem ser transferidas para um protocolo pós-quântico futuro.

Um grande computador quântico poderia um dia abrir as fechaduras antigas, pois elas dependem de matemática de curvas elípticas. Hoje, não existe uma máquina assim. Os desenvolvedores de Zcash preferem trocar as fechaduras com antecedência, enquanto ninguém está tentando abrir a porta.

<br/>

## O que NU8 muda

### Uma nova fechadura para a vitrine

Hoje, uma moeda transparente é gasta com uma assinatura ECDSA. Um computador quântico poderia falsificá-la. NU8 adiciona um novo tipo de endereço cujas moedas são gastas com **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai usa apenas funções hash, e os pesquisadores não conhecem nenhum ataque quântico rápido contra uma boa função hash. Uma carteira de hardware assina com ela em segundos. As regras para incluí-la em Zcash estão em [ZIP 273](https://zips.z.cash/zip-0273).

As moedas transparentes antigas continuam funcionando e podem ser gastas como hoje. A nova proteção só se aplica às moedas enviadas para o novo tipo de endereço. Por isso, será necessário transferir as moedas quando as carteiras passarem a oferecer suporte.

O projeto de Bonsai ainda está em análise e não passou por uma auditoria de segurança independente.

### Sapling passa a permitir apenas saídas

Depois de NU8, nada novo poderá entrar no pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Você ainda pode gastar moedas Sapling, enviá-las entre endereços Sapling e transferi-las para Ironwood ou outros destinos. Os mineradores não poderão mais receber recompensas de bloco em Sapling.

Isso ocorre porque as notes Sapling não podem ser recuperadas após uma quebra quântica. Fechar a entrada impede o crescimento do pool e permite que os desenvolvedores se concentrem em Ironwood. Zcash já fez isso antes. Sprout foi fechado para moedas novas em Canopy, e Orchard em NU6.3.

Suas moedas Sapling não estão congeladas.

### Um novo formato de transação, v7

Uma transação é como uma caixa de envio com compartimentos. O formato v7 ([ZIP 248](https://zips.z.cash/zip-0248)) vem com uma lista acordada de compartimentos, e os desenvolvedores podem adicionar novos depois sem redesenhar a caixa. Os formatos v5 e v6 continuam válidos, e os nós aceitam os três.

### Outros itens

- ZIP 280 também lista as regras para remover o Network Sustainability Mechanism ([ZIP 233](https://zips.z.cash/zip-0233)), taxas explícitas ([ZIP 2002](https://zips.z.cash/zip-2002)) e uma mudança no financiamento ([ZIP 1018](https://zips.z.cash/zip-1018)), que cria um novo cofre para um fundo futuro de desenvolvimento e defesa jurídica e transfere 50.000 ZEC dos fundos de Zcash Community Grants para o Network Sustainability Mechanism.
- Os desenvolvedores identificam a atualização pelo ID do ramo de consenso, `0x42E13092`.

<br/>

## O que NU8 não faz

- Não torna os pools blindados totalmente pós-quânticos. Isso virá em uma etapa posterior, e NU8 prepara o terreno.
- Mantém os blocos com intervalos de 25 segundos, a velocidade definida por [NU7](/zcash-tech/nu7) em 6 de novembro de 2026. A ideia de blocos de 20 segundos foi abandonada.

<br/>

## O que você precisa fazer

### Se você tem ZEC

Por enquanto, nada. Quando sua carteira lançar uma atualização com suporte a NU8:

1. Atualize sua carteira.
2. Transfira as moedas transparentes para seu novo endereço pós-quântico.
3. Transfira as moedas Sapling para Ironwood usando a ferramenta de migração oferecida pela sua carteira.

As moedas antigas continuam podendo ser gastas, então você não precisa se apressar.

### Se você desenvolve uma carteira

NU8 está ativo na Mainnet, portanto o ID do ramo e a altura de ativação são fixos. Adicione suporte para o recebimento nos novos endereços, saldos, assinaturas, firmware de Ledger e Keystone, ferramentas de migração e proteção contra a reutilização de chaves de uso único.

### Se você administra um nó

NU8 está ativo desde o bloco 3.685.000. As versões dos nós sem suporte à Mainnet NU8 foram descontinuadas antes dessa altura e estão isoladas da rede, portanto atualize se ainda não o fez.

- **Zebra**: Prefira [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (ou 8.0.0). Ambos seguem NU8. Há suporte até o bloco 3.777.123 (~12 de janeiro de 2027).
- **Zakura**: Prefira [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (ou 1.10.1 / 1.10.0). Todos oferecem suporte à Mainnet NU8. A janela de suporte termina por volta do bloco 3.728.739 (fim de dezembro de 2026).
- **lightwalletd**: Atualize para [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). A v0.6.3 e anteriores não conseguem analisar transações V7 e param de sincronizar no bloco 3.685.000.

### Se você administra uma corretora ou um pool de mineração

As recompensas de bloco não podem mais ser pagas a Sapling, e blindar novas moedas em Sapling deixa de funcionar. Planeje usar Ironwood ou endereços transparentes para recebimento e o novo tipo de endereço.

<br/>

## A consulta aos detentores de moedas

Uma consulta independente aos detentores de moedas ocorreu de 5 de dezembro até as 8h EST de 8 de dezembro de 2026 (o anúncio [](https://x.com/ZakuraZcash/status/2129364079995478024) foi feito por Zakura). Ela apresentou três perguntas: assinaturas baseadas em hash para transações transparentes, uma pausa temporária em Ironwood caso uma vulnerabilidade seja comprovada e o desligamento dos depósitos em Sapling. Cerca de 1,63 milhão de ZEC participaram, e cada resposta recebeu mais de 99,5% de votos "sim" ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

A consulta não é vinculante. ZODL apoiou os objetivos das três medidas, mas não endossou a consulta em si; também observa que os depósitos em Sapling já fazem parte do escopo do rascunho de NU8 (posição de [ZODL no Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Os desenvolvedores coordenam a atualização por meio dos ZIPs. A pausa em Ironwood foi apenas uma pergunta da consulta sobre uma situação de emergência, e NU8 não tem esse tipo de mecanismo. Consulte [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting).

<br/>

## Erros comuns

- **"NU8 torna todo o Zcash à prova de ataques quânticos."** Ela protege o lado transparente e começa a fechar Sapling. Um pool blindado totalmente pós-quântico virá em uma etapa posterior.
- **"Meu endereço t antigo ficará seguro automaticamente."** A proteção só se aplica às moedas transferidas para um novo endereço pós-quântico.
- **"Minhas moedas Sapling serão congeladas."** Os gastos e a migração continuarão funcionando depois de NU8.
- **"A consulta decidiu NU8."** A consulta não era vinculante. Os ZIPs e os desenvolvedores definem a atualização.
- **"Bonsai é ZIP 248."** Bonsai é ZIP 274. ZIP 248 é o formato de transação.
- **"Os blocos ficarão mais rápidos de novo."** Os blocos continuam com intervalos de 25 segundos.

<br/>

## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| NU8 | A mais recente atualização da rede Zcash (ativada na Mainnet no bloco 3.685.000), definida na ZIP 280 |
| Post-quantum | Projetado para resistir a ataques de um grande computador quântico |
| Bonsai | Um esquema de assinatura construído a partir de funções hash, para moedas transparentes (ZIP 274) |
| Transparent address | Um endereço público, que começa com `t`, e funciona como um endereço Bitcoin |
| Sapling | O pool blindado mais antigo, tornando-se apenas de saída |
| Ironwood | O pool blindado mais recente, lar das ZEC privadas |
| v7 transaction | O novo formato de transação da ZIP 248 |
| Consensus branch ID | O número que identifica um conjunto de regras da rede |

<br/>

## Recursos

- [ZIP 280: Implantação da atualização da rede NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: Protocolo transparente pós-quântico](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, um esquema de assinatura transparente pós-quântico](https://zips.z.cash/zip-0274)
- [ZIP 219: Desativação da adição de novos valores ao pool de valor da chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: Formato de transação extensível](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: Posição de ZODL sobre a consulta independente aos detentores de moedas](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: anúncio da consulta aos detentores de moedas no X (5 dez 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: detentores de Zcash apoiam atualizações pós-quânticas em votação quase unânime (8 dez 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: detentores de Zcash apoiam três medidas de segurança quântica](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: desenvolvedores de Zcash apresentam Bonsai (dez 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Páginas relacionadas

- [NU7](/zcash-tech/nu7)
- [Bonsai, explicado de forma simples](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [O Zcash é pós-quântico?](/zcash-tech/is-zcash-post-quantum)
- [Segurança pós-quântica](/zcash-tech/post-quantum-security)
- [Votação dos detentores de moedas blindadas](/zcash-tech/shielded-coinholder-voting)
- [Atualizações da rede Zcash](/start-here/network-upgrades)

_Escrito por [Olly Okeev](https://x.com/OllyOkeev) para ZecHub._
