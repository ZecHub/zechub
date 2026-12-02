<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Fungibility_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Fungibilidade explicada de forma simples

## Resumo

- O dinheiro é **fungível** quando cada unidade vale exatamente o mesmo que qualquer outra.
- Uma nota de US$ 10 vale US$ 10, independentemente do que aconteceu com ela antes de chegar ao seu bolso.
- Em uma blockchain totalmente pública, cada moeda carrega todo o seu histórico, e uma lista de bloqueio pode seguir esse rastro.
- **ZEC blindado** mantém esse histórico criptografado. Uma lista de bloqueio não tem rastro para seguir, então um ZEC blindado equivale a qualquer outro.
- ZEC transparente mantém um rastro público, como o Bitcoin. A fungibilidade vem do pool blindado.

---

![Infographic: public coins leave a trail that leads to a blocked wallet; shielded ZEC coins sit inside a shield with no trail for a magnifying glass to follow; bottom line reads 1 ZEC = 1 ZEC, shield your ZEC](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Start_Here/assets/blacklist-needs-a-trail.png)

## Para quem é este conteúdo

- Pessoas que estão começando, ouvem "moeda de privacidade" e se perguntam por que a privacidade importa para o dinheiro do dia a dia
- Qualquer pessoa que já tenha se deparado com a expressão "moedas contaminadas"
- Escritores e moderadores que precisam de uma página curta para compartilhar

<br/>

## Uma ideia de 1758

Em 1758, um estalajadeiro inglês chamado Miller recebeu uma nota bancária de um hóspede como pagamento. A nota havia sido roubada do correio. Quando Miller a levou ao Banco da Inglaterra, um funcionário chamado Race se recusou a pagá-la.

O caso foi parar com Lord Mansfield no Tribunal de King's Bench, que decidiu em favor de Miller. Quem recebe dinheiro honestamente, em uma transação justa, é seu dono. O proprietário original não pode tomá-lo de volta.

O motivo de Mansfield era prático. Se qualquer nota bancária pudesse ser reclamada por algo que aconteceu no passado, ninguém poderia aceitá-la com segurança, e o comércio seria prejudicado. O dinheiro funciona porque você nunca precisa investigar por onde ele passou. Isso é fungibilidade, e faz parte da lei há mais de 260 anos.

<br/>

## Uma lista de bloqueio precisa de um rastro

Bitcoin e Ethereum registram cada transferência em um ledger público. Qualquer pessoa pode seguir uma moeda e rastrear todas as carteiras pelas quais ela passou. Corretoras e empresas de análise usam esse rastro para avaliar as moedas com base em seu passado. Uma moeda que já passou perto de um endereço sinalizado pode ser congelada ou recusada, mesmo que seu proprietário atual não tenha feito nada de errado.

<br/>

## Estranhos podem contaminar sua carteira

Em agosto de 2022, o Tesouro dos EUA sancionou o Tornado Cash, uma ferramenta de mistura do Ethereum. No dia seguinte, um usuário anônimo enviou 0,1 ETH do Tornado Cash para mais de 600 carteiras públicas, entre elas as de Jimmy Fallon, Brian Armstrong, CEO da Coinbase, e Justin Sun, fundador da TRON. Ninguém pediu essas moedas.

O aplicativo de empréstimos Aave fazia uma verificação de carteiras em seu site, e essa verificação sinalizava todas as carteiras que haviam recebido moedas do Tornado Cash. Justin Sun descobriu que seu endereço estava bloqueado no site. A Aave corrigiu as configurações em poucos dias.

O Tesouro retirou as sanções contra o Tornado Cash em março de 2025, depois que um tribunal federal de apelações dos EUA concluiu que elas excediam sua autoridade. A lição permaneceu: em um ledger público, um estranho pode associar um histórico ao seu dinheiro sem sua permissão.

<br/>

## Sem rastro para sinalizar

Quando você faz um pagamento de um endereço blindado para outro, o remetente, o destinatário e o valor são criptografados na blockchain. A rede verifica cada pagamento com [provas de conhecimento zero](/zcash-tech/zk-snarks). Ela confirma que os valores fecham e que nenhuma moeda surgiu do nada. Pessoas de fora ficam sabendo que ocorreu um pagamento válido. Elas nunca veem de onde vieram as moedas.

Uma lista de bloqueio funciona rastreando o passado de uma moeda. O ZEC blindado não tem um passado público para rastrear, então ninguém pode carimbar uma moeda como "limpa" ou "suja" com base em seu histórico. Um truque de dusting como o de 2022 perde o sentido, já que pessoas de fora não conseguem ver o que chegou à sua carteira. Todo ZEC blindado parece igual a qualquer outro ZEC blindado. É a regra de Mansfield de 1758, reconstruída com matemática.

Isso protege as moedas. As regras para pessoas e empresas continuam as mesmas, e as corretoras continuam verificando quem são seus clientes.

Você também mantém a opção de mostrar seu próprio histórico quando quiser. Uma [chave de visualização](/zcash-tech/viewing-keys) permite que um contador ou órgão fiscal consulte seus pagamentos sem poder gastá-los.

<br/>

## O que costuma passar despercebido por quem está começando

O Zcash tem dois tipos de endereço. Os endereços transparentes (`t`) funcionam como os do Bitcoin, então toda moeda enviada para eles mantém um rastro público. A fungibilidade está no [pool blindado](/using-zcash/shielded-pools).

O ZEC comprado em uma corretora muitas vezes chega a um endereço transparente. Primeiro, deixe-o blindado; a partir daí, ele circula sem um passado visível.

<br/>

## Coloque em prática

1. Escolha uma carteira na [lista de carteiras](/using-zcash/wallets) que aceite endereços blindados.
2. Receba ZEC em um endereço blindado (`z`) ou unificado (`u`).
3. Se ZEC chegar a um endereço `t` transparente, deixe-o blindado antes de gastá-lo.
4. Pague outras pessoas nos endereços blindados delas para que ambos os lados mantenham a privacidade.

<br/>

## Recursos

- [Miller v Race (1758) 1 Burr 452, resumo do caso](https://swarb.co.uk/miller-v-race-1758/)
- [CoinDesk: Alguém está provocando celebridades ao enviar ETH do Tornado Cash (ago 2022)](https://www.coindesk.com/policy/2022/08/09/someone-is-trolling-celebs-by-sending-eth-from-tornado-cash/)
- [The Block: Aave afirma que censurar endereços de carteiras on-chain exigiria consenso da DAO (ago 2022)](https://www.theblock.co/post/163586/aave-says-on-chain-wallet-address-censorship-will-require-dao-consensus)
- [Tesouro dos EUA: Tornado Cash removido da lista de sanções (mar 2025)](https://content.govdelivery.com/accounts/USTREAS/bulletins/3d80cdc)

<br/>

## Páginas relacionadas

- [Quem pode ver seu pagamento em Zcash?](/start-here/who-can-see-your-zcash-payment)
- [Pools blindados](/using-zcash/shielded-pools)
- [Chaves de visualização](/zcash-tech/viewing-keys)
- [zk-SNARKs](/zcash-tech/zk-snarks)
- [Carteiras](/using-zcash/wallets)
