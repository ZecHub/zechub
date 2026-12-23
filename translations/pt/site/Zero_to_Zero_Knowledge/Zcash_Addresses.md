# Zero to Zero Knowledge: Transações transparentes e blindadas e endereços unificados

**Série:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash tem dois tipos de transação, transparentes e blindadas, e uma forma de combinar seus endereços: o endereço unificado. Esta página explica a diferença, como um endereço unificado é criado e o que observar em uma carteira.

## Transações transparentes e blindadas

| | Transparente | Blindada |
|---|---|---|
| Endereços | Endereços t (Base58Check) | Endereços de um pool blindado (Sapling, Orchard e pools posteriores) |
| O que é público | Remetente, destinatário e valor, como no Bitcoin | Nada além da prova de que a transação é válida |
| Como funciona a privacidade | Nenhuma | Provas de conhecimento zero |

"Transação blindada" significa qualquer transação cujos endereços pertencem a um pool blindado. A movimentação de valor entre pools pode revelar o valor a um observador externo, por isso os saldos dos pools são monitorados (veja [A catraca](/zcash-tech/the-turnstile)).

## Tipos de endereço

| Tipo | Codificação | Observações |
|---|---|---|
| Transparente | Base58Check | Público, como no Bitcoin |
| Sapling | Bech32 | Blindado |
| Endereço unificado (UA) | Bech32m | Reúne vários destinatários em um endereço |

Cada tipo é mais longo que o anterior, então os códigos QR também ficam maiores.

## Como funciona um endereço unificado

Uma UA é um único endereço que contém um destinatário para cada pool compatível com o proprietário. A carteira do remetente escolhe o melhor destinatário que pode usar, então o remetente não precisa escolher um pool.

Por trás do funcionamento (ZIP 316):

- Cada destinatário é codificado como um **código de tipo**, um **comprimento** e os **dados do endereço**.
- Os códigos de tipo são: `0x00` transparente (P2PKH), `0x01` transparente (P2SH), `0x02` Sapling, `0x03` Orchard.
- Os destinatários são concatenados e, em seguida, codificados com Bech32m.
- Uma UA precisa conter pelo menos um destinatário blindado, para que a privacidade esteja sempre disponível. Endereços Sprout não podem fazer parte de uma UA.

Especificação completa: [ZIP 316: Endereços unificados](https://zips.z.cash/zip-0316). Veja também [Endereços unificados](/zcash-tech/unified-addresses).

## Por que os endereços unificados são importantes

- **Mais simples para corretoras e comerciantes.** Um endereço pode receber depósitos blindados com segurança, sem fluxos separados para cada pool.
- **Preparados para o futuro.** Novos pools podem ser adicionados como novos destinatários, sem comprometer as carteiras existentes nem invalidar os endereços que as pessoas já usam.
- **Blindados por padrão.** Como toda UA contém um destinatário blindado, usar uma direciona valor para os pools blindados.

## Orchard e Actions

O pool Orchard introduziu as **Actions**. Uma Action combina o que Sapling tratava como um Spend e um Output separados em um único compromisso de valor. Isso traz dois benefícios:

- Todas as Actions em uma transação compartilham um **único anchor**, o que reduz o vazamento de metadados.
- A estrutura combinada permite otimizar o sistema de prova Halo 2.

Daira-Emma Hopwood explica as posições de Anchor em [Explicando a segurança de Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Desde a atualização NU6.3, o pool Orchard está fechado para novos fundos recebidos, e as carteiras podem mover fundos para o pool Ironwood. Para saber o status de cada pool, veja [Pools blindados](/using-zcash/shielded-pools).

## Saldo de valor e privacidade

Em alguns casos, como em uma transação entre pools, o valor pode ficar visível para um observador externo. Cada pool tem um saldo de valor, composto por compromissos homomórficos, que comprova o valor total no pool e impede a falsificação. Veja [ZIP 209: Proibir saldos de valor fora do intervalo em pools de chain](https://zips.z.cash/zip-0209).

## Escolha de uma carteira

Prefira uma carteira mantida que mostre o que uma transação vai revelar antes de você enviá-la. A comparação de carteiras na página [Carteiras](/wallets) lista quais carteiras são mantidas e quais oferecem suporte aos pools mais recentes. Carteiras que não são mais mantidas não conseguem acompanhar as atualizações da rede e não devem ser usadas para novos fundos.

## Para saber mais

- [Endereços unificados](/zcash-tech/unified-addresses)
- [Pools blindados](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): a série completa
