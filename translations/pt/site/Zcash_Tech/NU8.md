<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8 em linguagem simples

*Novas fechaduras para a casa do Zcash*

> **Status em 19 de dezembro de 2026:** NU8 foi ativada na rede principal no bloco **3.685.000**, em 17 de dezembro de 2026 às 03:33 UTC (na noite de 16 de dezembro nos fusos horários dos EUA). A [ZIP 280](https://zips.z.cash/zip-0280) definiu essa altura em 13 de dezembro de 2026 e ainda está em fase de rascunho. NU8 foi ativada na rede de testes no bloco 4.726.000.

## Resumo

- NU8 é a [atualização da rede](/start-here/network-upgrades) mais recente do Zcash. Seu objetivo é preparar o Zcash para os computadores quânticos.
- A parte transparente do ZEC ganha um novo tipo de endereço. As moedas enviadas para esse endereço só podem ser gastas com **Bonsai**, uma assinatura baseada em funções hash.
- O pool **Sapling** passa a permitir apenas saídas. Você ainda pode gastar e movimentar moedas de Sapling, mas novas moedas não podem mais entrar.
- As transações ganham um novo formato, o **v7**. Os formatos anteriores continuam funcionando.
- Os blocos continuam com intervalo de 25 segundos. NU8 foi ativada na rede principal no bloco 3.685.000, em 17 de dezembro de 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Para quem é esta página

- Iniciantes que viram "NU8" ou "Zcash resistente a ataques quânticos" nas notícias e querem entender o essencial
- Quem guarda ZEC em um endereço transparente, em um endereço de Sapling ou em uma carteira de hardware
- Autores e moderadores que precisam de uma única página para indicar

<br/>

## A casa do Zcash

Imagine o Zcash como uma casa com três portas.

- **A vitrine de vidro** é o lado transparente. Os endereços transparentes do `t` funcionam como os do Bitcoin, e qualquer pessoa pode ver o que há lá dentro. Estimativas da imprensa apontam que há cerca de 7,45 milhões de ZEC ali cujas chaves públicas já estão expostas ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **A porta lateral** é [Sapling](/zcash-tech/sapling), o pool blindado mais antigo.
- **O cofre** é [Ironwood](/zcash-tech/ironwood), o pool blindado mais recente. Suas notes podem ser transferidas para um futuro protocolo pós-quântico.

Um computador quântico de grande porte poderia um dia abrir as fechaduras antigas, porque elas dependem da matemática das curvas elípticas. Hoje, não existe uma máquina assim. Os desenvolvedores do Zcash preferem trocar as fechaduras com antecedência, enquanto ninguém está tentando girar a maçaneta.

<br/>

## O que muda com NU8

### Uma nova fechadura para a vitrine

Hoje, para gastar uma moeda transparente, é preciso usar uma assinatura ECDSA. Um computador quântico poderia falsificá-la. NU8 acrescenta um novo tipo de endereço, cujas moedas são gastas com **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai usa apenas funções hash, e pesquisadores não conhecem nenhum ataque quântico rápido contra uma boa função hash. Uma carteira de hardware pode usá-la para assinar em segundos. As regras para integrá-la ao Zcash estão na [ZIP 273](https://zips.z.cash/zip-0273).

As moedas transparentes antigas continuam funcionando e podem ser gastas da mesma forma que hoje. Só as moedas enviadas para o novo tipo de endereço recebem a nova proteção. Por isso, será preciso mover as moedas quando as carteiras passarem a oferecer suporte a esse endereço.

O projeto de Bonsai ainda está em revisão e não passou por uma auditoria de segurança independente.

### Sapling passa a permitir apenas saídas

Depois de NU8, nenhum novo valor pode entrar no pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Você ainda pode gastar moedas de Sapling, enviá-las entre endereços de Sapling e transferi-las para Ironwood ou outro destino. Os mineradores não podem mais receber recompensas de bloco em Sapling.

Isso acontece porque as notes de Sapling não podem ser recuperadas depois de uma quebra da criptografia por um computador quântico. Fechar a entrada impede que o pool cresça e permite que os desenvolvedores se concentrem em Ironwood. O Zcash já fez isso antes. Sprout deixou de aceitar novas moedas em Canopy, e Orchard, em NU6.3.

Suas moedas de Sapling não estão congeladas.

### Um novo formato de transação: v7

Uma transação é como uma caixa de transporte com compartimentos. O formato v7 ([ZIP 248](https://zips.z.cash/zip-0248)) vem com uma lista padronizada de compartimentos, e os desenvolvedores podem acrescentar novos compartimentos mais tarde sem redesenhar a caixa. Os formatos v5 e v6 continuam válidos, e os nós aceitam os três.

### Outras mudanças

- A ZIP 280 também lista as regras de remoção do mecanismo de sustentabilidade da rede ([ZIP 233](https://zips.z.cash/zip-0233)), as taxas explícitas ([ZIP 2002](https://zips.z.cash/zip-2002)) e uma mudança no financiamento ([ZIP 1018](https://zips.z.cash/zip-1018)) que cria uma nova reserva bloqueada para um futuro fundo de desenvolvimento e defesa jurídica e transfere 50.000 ZEC dos recursos de Zcash Community Grants para o mecanismo de sustentabilidade da rede.
- Os desenvolvedores identificam a atualização pelo ID do ramo de consenso, `0x42E13092`.

<br/>

## O que NU8 não faz

- Não torna os pools blindados totalmente pós-quânticos. Esse pool virá em uma etapa posterior, e NU8 prepara o terreno para ele.
- Mantém o intervalo entre blocos em 25 segundos, como definido por [NU7](/zcash-tech/nu7) em 6 de novembro de 2026. A ideia de blocos de 20 segundos foi abandonada.

<br/>

## O que você precisa fazer

### Se você tem ZEC

Por enquanto, nada. Quando houver uma atualização da sua carteira com suporte a NU8:

1. Atualize sua carteira.
2. Transfira as moedas transparentes para seu novo endereço pós-quântico.
3. Transfira as moedas de Sapling para Ironwood com a ferramenta de migração da sua carteira.

As moedas antigas ainda podem ser gastas, então não há motivo para pressa.

### Se você desenvolve uma carteira

NU8 está ativa na rede principal, então o ID do ramo e a altura de ativação já estão definidos. Adicione suporte ao recebimento nos novos endereços, a saldos, a assinaturas, ao firmware de Ledger e de Keystone, a ferramentas de migração e à proteção contra a reutilização de chaves de uso único.

### Se você opera um nó

NU8 está ativa desde o bloco 3.685.000. As versões de nó sem suporte a NU8 na rede principal pararam antes dessa altura e ficaram desconectadas da rede. Se você ainda não atualizou, atualize.

- **Zebra**: Prefira a versão [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (ou 8.0.0). Ambas seguem NU8. O suporte vai até o bloco 3.777.123 (por volta de 12 de janeiro de 2027).
- **Zakura**: Prefira a versão [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (ou 1.10.1 / 1.10.0). Todas oferecem suporte a NU8 na rede principal. O período de suporte termina por volta do bloco 3.728.739 (fim de dezembro de 2026).
- **lightwalletd**: Atualize para [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). A versão v0.6.3 e as anteriores não conseguem interpretar transações V7 e param de sincronizar no bloco 3.685.000.

### Se você opera uma corretora ou um pool de mineração

As recompensas de bloco não podem mais ser pagas em Sapling, e não é mais possível blindar novas moedas em Sapling. Planeje o uso de endereços de Ironwood ou de endereços transparentes para pagamentos e prepare-se para o novo tipo de endereço.

<br/>

## A consulta aos detentores de moedas

Uma consulta independente aos detentores de moedas ocorreu de 5 de dezembro até as 8h EST de 8 de dezembro de 2026 (o [anúncio](https://x.com/ZakuraZcash/status/2129364079995478024) foi feito por Zakura). A consulta fez três perguntas: se deveriam ser adotadas assinaturas baseadas em hash para transações transparentes, se deveria haver uma pausa temporária em Ironwood caso uma vulnerabilidade fosse comprovada e se os depósitos em Sapling deveriam ser desativados. Cerca de 1,63 milhão de ZEC participaram, e mais de 99,5% dos votos foram "sim" em cada pergunta ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

A consulta não é vinculante. ZODL apoiou os objetivos das três medidas, mas não endossou a consulta em si, e observa que os depósitos em Sapling já estão contemplados no escopo preliminar de NU8 ([posição de ZODL no fórum da comunidade do Zcash](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Os desenvolvedores coordenam a atualização por meio das ZIPs. A pausa em Ironwood foi apenas uma pergunta da consulta sobre uma situação de emergência, e NU8 não tem um mecanismo para acionar essa pausa. Veja [Votação blindada de detentores de moedas](/zcash-tech/shielded-coinholder-voting).

<br/>

## Equívocos comuns

- **"NU8 torna todo o Zcash resistente a ataques quânticos."** A atualização contempla o lado transparente e começa a fechar Sapling. Um pool blindado totalmente pós-quântico virá em uma etapa posterior.
- **"Meu endereço transparente antigo fica seguro automaticamente."** Só as moedas transferidas para um novo endereço pós-quântico recebem a proteção.
- **"Minhas moedas de Sapling serão congeladas."** Ainda será possível gastar e migrar as moedas depois de NU8.
- **"A consulta decidiu NU8."** A consulta não foi vinculante. As ZIPs e os desenvolvedores definiram a atualização.
- **"Bonsai é a ZIP 248."** Bonsai é a ZIP 274. A ZIP 248 define o formato de transação.
- **"Os blocos ficam mais rápidos de novo."** O intervalo entre blocos continua em 25 segundos.

<br/>

## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| NU8 | A atualização da rede mais recente do Zcash (ativada na rede principal no bloco 3.685.000), definida na ZIP 280 |
| Post-quantum | Projetado para resistir a ataques de um computador quântico de grande porte |
| Bonsai | Um esquema de assinatura baseado em funções hash para moedas transparentes (ZIP 274) |
| Transparent address | Um endereço público que começa com `t` e funciona como um endereço de Bitcoin |
| Sapling | O pool blindado mais antigo, que passa a permitir apenas saídas |
| Ironwood | O pool blindado mais recente, onde ficam os ZEC privados |
| v7 transaction | O novo formato de transação definido na ZIP 248 |
| Consensus branch ID | O número que identifica um conjunto de regras da rede |

<br/>

## Recursos

- [ZIP 280: Implantação da atualização da rede NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: Protocolo transparente pós-quântico](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, um esquema de assinatura transparente pós-quântico](https://zips.z.cash/zip-0274)
- [ZIP 219: Bloqueio da entrada de novos valores no pool de valor da chain de Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: Formato de transação extensível](https://zips.z.cash/zip-0248)
- [Fórum da comunidade do Zcash: Posição de ZODL sobre a consulta independente aos detentores de moedas](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: Anúncio da consulta aos detentores de moedas no X (5 de dez de 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Detentores de Zcash apoiam atualizações pós-quânticas em votação quase unânime (8 de dez de 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Detentores de Zcash apoiam três medidas de segurança contra ataques quânticos](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Desenvolvedores do Zcash apresentam Bonsai (dez de 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Páginas relacionadas

- [NU7](/zcash-tech/nu7)
- [Bonsai em linguagem simples](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [O Zcash é pós-quântico?](/zcash-tech/is-zcash-post-quantum)
- [Segurança pós-quântica](/zcash-tech/post-quantum-security)
- [Votação blindada de detentores de moedas](/zcash-tech/shielded-coinholder-voting)
- [Atualizações da rede do Zcash](/start-here/network-upgrades)

_Escrito por [Olly Okeev](https://x.com/OllyOkeev) para o ZecHub._
