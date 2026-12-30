<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, explicado de forma simples

*Novas fechaduras para a casa Zcash*

> **Status em 19 de dezembro de 2026:** NU8 foi ativada na Mainnet no bloco **3.685.000**, em 17 de dezembro de 2026, às 03:33 UTC (na noite de 16 de dezembro nos fusos horários dos EUA). [ZIP 280](https://zips.z.cash/zip-0280) definiu essa altura em 13 de dezembro de 2026; ainda está com status de rascunho. NU8 foi ativada na Testnet no bloco 4.726.000.

## Resumo

- NU8 é a mais recente atualização da rede Zcash [](/start-here/network-upgrades). Seu objetivo é preparar Zcash para computadores quânticos.
- A ZEC transparente ganha um novo tipo de endereço. As moedas enviadas para lá só podem ser gastas com **Bonsai**, uma assinatura criada com funções hash.
- O pool **Sapling** passa a permitir apenas saídas. Você ainda pode gastar e mover moedas Sapling, mas novas moedas não poderão mais entrar.
- As transações ganham um novo formato, **v7**. Os formatos mais antigos continuam funcionando.
- Os blocos continuam com 25 segundos. NU8 foi ativada na Mainnet no bloco 3.685.000, em 17 de dezembro de 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Para quem é

- Quem está começando e viu "NU8" ou "Zcash resistente a ataques quânticos" nas notícias e quer uma explicação rápida
- Quem mantém ZEC em um endereço transparente, em um endereço Sapling ou em uma carteira de hardware
- Escritores e moderadores que precisam de uma página para compartilhar

<br/>

## A casa Zcash

Imagine Zcash como uma casa com três portas.

- **A vitrine de vidro** é o lado transparente. Os endereços transparentes de `t` funcionam como os do Bitcoin, e qualquer pessoa pode ver o que há dentro. Estimativas da imprensa contabilizam cerca de 7,45 milhões de ZEC cujas chaves públicas já estão expostas ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **A porta lateral** é [Sapling](/zcash-tech/sapling), o pool blindado mais antigo.
- **O cofre** é [Ironwood](/zcash-tech/ironwood), o pool blindado mais novo. Suas notes poderão ser movidas para um protocolo pós-quântico futuro.

Um computador quântico grande poderia um dia arrombar as fechaduras antigas, pois elas dependem da matemática de curvas elípticas. Hoje não existe nenhuma máquina desse tipo. Os desenvolvedores de Zcash preferem trocar as fechaduras com antecedência, enquanto ninguém está tentando abrir a porta.

<br/>

## O que NU8 muda

### Uma nova fechadura para a vitrine

Hoje, uma moeda transparente é gasta com uma assinatura ECDSA. Um computador quântico poderia falsificá-la. NU8 adiciona um novo tipo de endereço cujas moedas são gastas com **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai é baseada apenas em funções hash, e os pesquisadores não conhecem nenhum ataque quântico rápido contra uma boa função hash. Uma carteira de hardware assina com ela em segundos. As regras para incluí-la no Zcash estão em [ZIP 273](https://zips.z.cash/zip-0273).

As moedas transparentes antigas continuam funcionando e podem ser gastas como hoje. A nova proteção só se aplica às moedas enviadas para o novo tipo de endereço, então as pessoas precisarão mover suas moedas quando as carteiras oferecerem suporte a ele.

O projeto de Bonsai ainda está em revisão e ainda não passou por uma auditoria de segurança independente.

### Sapling passa a permitir apenas saídas

Depois de NU8, nada novo poderá entrar no pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Você ainda poderá gastar moedas Sapling, enviá-las entre endereços Sapling e movê-las para Ironwood ou outro lugar. Os mineradores não poderão mais receber recompensas de bloco em Sapling.

O motivo é que as notes de Sapling não podem ser recuperadas depois de uma quebra quântica. Fechar a entrada impede o crescimento do pool e permite que os desenvolvedores se concentrem em Ironwood. Zcash já fez isso antes. Sprout foi fechado para novas moedas em Canopy, e Orchard em NU6.3.

Suas moedas Sapling não estão congeladas por NU8. Uma proposta separada pausaria todos os gastos de Sapling a partir de 12 de janeiro de 2027. Ainda não foi decidido. Consulte [Movendo ZEC para fora de Sapling](/using-zcash/moving-out-of-sapling) para saber o que fazer antes disso.

### Um novo formato de transação, v7

Uma transação é como uma caixa de envio com compartimentos. O formato v7 ([ZIP 248](https://zips.z.cash/zip-0248)) vem com uma lista acordada de compartimentos, e os desenvolvedores poderão adicionar novos depois sem reprojetar a caixa. Os formatos v5 e v6 continuam válidos, e os nós aceitam os três.

### Itens menores

- ZIP 280 também lista as regras para remover o Mecanismo de Sustentabilidade da Rede ([ZIP 233](https://zips.z.cash/zip-0233)), taxas explícitas ([ZIP 2002](https://zips.z.cash/zip-2002)) e uma mudança no financiamento ([ZIP 1018](https://zips.z.cash/zip-1018)), que cria um novo cofre para um futuro fundo de desenvolvimento e defesa jurídica e transfere 50.000 ZEC dos fundos de Zcash Community Grants para o Mecanismo de Sustentabilidade da Rede.
- Os desenvolvedores identificam a atualização pelo ID do ramo de consenso, `0x42E13092`.

<br/>

## O que NU8 não faz

- Ela não torna os pools blindados totalmente pós-quânticos. Esse pool virá em uma etapa posterior, e NU8 prepara o terreno para ele.
- Ela mantém os blocos em 25 segundos, a velocidade definida por [NU7](/zcash-tech/nu7) em 6 de novembro de 2026. A ideia de blocos de 20 segundos foi abandonada.

<br/>

## O que você precisa fazer

### Se você tem ZEC

Por enquanto, nada. Quando sua carteira lançar uma atualização com suporte a NU8:

1. Atualize sua carteira.
2. Mova as moedas transparentes para seu novo endereço pós-quântico.
3. Mova as moedas Sapling para Ironwood com a ferramenta de migração oferecida pela sua carteira.

As moedas transparentes antigas continuam podendo ser gastas, então não há necessidade de correr com elas. Sapling é diferente: uma pausa está proposta para 12 de janeiro de 2027, então [mova Sapling moedas](/using-zcash/moving-out-of-sapling) antes disso.

### Se você desenvolve uma carteira

NU8 está ativa na Mainnet, então o ID do ramo e a altura de ativação estão definidos. Adicione suporte para receber nos novos endereços, consultar saldos, assinar, oferecer firmware de Ledger e Keystone, ferramentas de migração e proteção contra a reutilização de chaves de uso único.

### Se você opera um nó

NU8 está ativa desde o bloco 3.685.000. As versões de nós sem suporte à Mainnet de NU8 foram descontinuadas antes dessa altura e estão desconectadas da rede; portanto, atualize se ainda não fez isso.

- **Zebra**: Prefira [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (ou 8.0.0). Ambas seguem NU8. O suporte vai até o bloco 3.777.123 (por volta de 12 de janeiro de 2027).
- **Zakura**: Prefira [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (ou 1.10.1 / 1.10.0). Todas oferecem suporte à NU8 da Mainnet. O período de suporte termina por volta do bloco 3.728.739 (no fim de dezembro de 2026).
- **lightwalletd**: Atualize para [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). A v0.6.3 e as versões anteriores não conseguem interpretar transações V7 e param de sincronizar no bloco 3.685.000.

### Se você opera uma corretora ou um pool de mineração

As recompensas de bloco não poderão mais ser pagas a Sapling, e não será mais possível blindar novas moedas em Sapling. Planeje usar Ironwood ou endereços de pagamento transparentes e o novo tipo de endereço.

<br/>

## A votação dos detentores de moedas

Uma votação independente dos detentores de moedas ocorreu de 5 de dezembro até as 8h EST de 8 de dezembro de 2026 (o [anúncio](https://x.com/ZakuraZcash/status/2129364079995478024) foi feito por Zakura). Foram feitas três perguntas: sobre assinaturas baseadas em hash para transações transparentes, uma pausa temporária de Ironwood se uma vulnerabilidade for comprovada e o bloqueio de depósitos em Sapling. Cerca de 1,63 milhão de ZEC participaram, e cada resposta recebeu mais de 99,5% de votos "sim" ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

A votação não é vinculante. ZODL apoiou os objetivos das três medidas, mas não endossou a votação em si, e observa que os depósitos em Sapling já estão incluídos no escopo do rascunho de NU8 (a posição de [ZODL no ZcashFórum da Comunidade](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Os desenvolvedores coordenam a atualização por meio de ZIPs. A pausa de Ironwood foi apenas uma pergunta da votação sobre uma emergência, e NU8 não tem esse tipo de mecanismo. Consulte [Votação blindada dos detentores de moedas](/zcash-tech/shielded-coinholder-voting).

<br/>

## Erros comuns

- **"NU8 torna todo o Zcash resistente a ataques quânticos."** Ela abrange o lado transparente e começa a fechar Sapling. Um pool blindado totalmente pós-quântico virá em uma etapa posterior.
- **"Meu endereço t antigo se torna seguro por conta própria."** A proteção só se aplica às moedas movidas para um novo endereço pós-quântico.
- **"NU8 congelou minhas moedas Sapling."** Os gastos e a migração continuam funcionando depois de NU8. Uma pausa a partir de 12 de janeiro de 2027 está sendo proposta separadamente e ainda não foi decidida.
- **"A votação decidiu NU8."** A votação não era vinculante. Os ZIPs e os desenvolvedores definem a atualização.
- **"Bonsai é ZIP 248."** Bonsai é ZIP 274. ZIP 248 é o formato de transação.
- **"Os blocos ficam mais rápidos de novo."** Os blocos continuam com 25 segundos.

<br/>

## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| NU8 | A atualização da rede Zcash mais recente (ativada na Mainnet no bloco 3.685.000), definida em ZIP 280 |
| Post-quantum | Projetado para resistir a ataques de um computador quântico grande |
| Bonsai | Um esquema de assinatura criado com funções hash, para moedas transparentes (ZIP 274) |
| Transparent address | Um endereço público, começando com `t`, que funciona como um endereço de Bitcoin |
| Sapling | O pool blindado mais antigo, que passará a permitir apenas saídas |
| Ironwood | O pool blindado mais novo, o lar das ZEC privadas |
| v7 transaction | O novo formato de transação de ZIP 248 |
| Consensus branch ID | O número que identifica um conjunto de regras da rede |

<br/>

## Recursos

- [ZIP 280: Implantação da atualização da rede NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: Protocolo transparente pós-quântico](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, um esquema de assinatura transparente pós-quântico](https://zips.z.cash/zip-0274)
- [ZIP 219: Desativação da adição de novos valores ao pool de valor da chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: Formato de transação extensível](https://zips.z.cash/zip-0248)
- [Zcash Fórum da Comunidade: posição de ZODL sobre a votação independente dos detentores de moedas](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: anúncio da votação dos detentores de moedas no X (5 dez 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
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
- [Votação blindada dos detentores de moedas](/zcash-tech/shielded-coinholder-voting)
- [Atualizações da rede Zcash](/start-here/network-upgrades)

_Escrito por [Olly Okeev](https://x.com/OllyOkeev) para ZecHub._
