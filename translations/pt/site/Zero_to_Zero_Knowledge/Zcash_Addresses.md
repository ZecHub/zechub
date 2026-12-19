# Zero to Zero Knowledge: Transações transparentes vs. protegidas e endereços unificados

**Série:** [Do zero ao conhecimento zero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash tem dois tipos de transações, transparentes e protegidas, e uma maneira de combinar seus endereços: o Endereço Unificado. Esta página explica a diferença, como um Endereço Unificado é formado e o que observar em uma carteira.

## Transações transparentes e protegidas

| | Transparentes | Protegidas |
|---|---|---|
| Endereços | endereços t (Base58Check) | Endereços de um pool protegido (Sapling, Orchard e pools posteriores) |
| O que é público | Remetente, destinatário e valor, como no Bitcoin | Nada além da prova de que a transação é válida |
| Como funciona a privacidade | Nenhuma | Provas de conhecimento zero |

“Transação protegida” significa qualquer transação cujos endereços pertençam a um pool protegido. Transferir valor entre pools pode revelar o montante a um observador externo, razão pela qual os saldos dos pools são acompanhados (consulte [A catraca](/zcash-tech/the-turnstile)).

## Tipos de endereço

| Tipo | Codificação | Observações |
|---|---|---|
| Transparente | Base58Check | Público, como no Bitcoin |
| Sapling | Bech32 | Protegido |
| Endereço Unificado (UA) | Bech32m | Agrupa vários receptores em um único endereço |

Cada tipo é mais longo que o anterior, então os códigos QR também aumentam.

## Como funciona um Endereço Unificado

Um UA é um endereço único que contém um receptor para cada pool compatível com o proprietário. A carteira do remetente escolhe o melhor receptor que pode usar, então o remetente não precisa escolher um pool.

Nos bastidores (ZIP 316):

- Cada receptor é codificado como um **código de tipo**, um **comprimento** e os **dados do endereço**.
- Os códigos de tipo são: `0x00` transparente (P2PKH), `0x01` transparente (P2SH), `0x02` Sapling, `0x03` Orchard.
- Os receptores são unidos e, em seguida, codificados com Bech32m.
- Um UA deve conter pelo menos um receptor protegido, para que a privacidade esteja sempre disponível. Endereços Sprout não podem fazer parte de um UA.

Especificação completa: [ZIP 316: Endereços Unificados](https://zips.z.cash/zip-0316). Veja também [Endereços unificados](/zcash-tech/unified-addresses).

## Por que os Endereços Unificados são importantes

- **Mais simples para exchanges e comerciantes.** Um endereço pode aceitar depósitos protegidos com segurança, sem fluxos separados para cada pool.
- **Preparados para o futuro.** Novos pools podem ser adicionados como novos receptores sem comprometer as carteiras existentes nem invalidar endereços que as pessoas já usam.
- **Protegidos por padrão.** Como todo UA contém um receptor protegido, usar um direciona valor para os pools protegidos.

## Orchard e Ações

O pool Orchard introduziu as **Ações**. Uma Ação combina o que Sapling tratava como um Gasto e uma Saída separados em um único compromisso de valor. Isso traz dois benefícios:

- Todas as Ações de uma transação compartilham uma **única âncora**, o que reduz o vazamento de metadados.
- A estrutura combinada permite otimizar o sistema de provas Halo 2.

Daira-Emma Hopwood explica as posições das âncoras em [Explicando a segurança do Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Desde a atualização NU6.3, o pool Orchard está fechado para novas entradas, e as carteiras podem transferir fundos para o pool Ironwood. Para saber o estado de cada pool, consulte [Pools protegidos](/using-zcash/shielded-pools).

## Saldo de valor e privacidade

Em alguns casos, como em uma transação entre pools, o montante pode ficar visível para um observador externo. Cada pool tem um saldo de valor, formado por compromissos homomórficos, que prova o valor total no pool e impede a falsificação. Consulte [ZIP 209: Proibir saldos fora do intervalo do pool de valor da cadeia](https://zips.z.cash/zip-0209).

## Escolher uma carteira

Prefira uma carteira com manutenção ativa que mostre o que uma transação revelará antes de você enviá-la. A comparação de carteiras na página [Carteiras](/wallets) lista quais carteiras têm manutenção ativa e quais são compatíveis com os pools mais recentes. Carteiras sem manutenção não conseguem acompanhar as atualizações da rede e não devem ser usadas para fundos novos.

## Leitura complementar

- [Endereços unificados](/zcash-tech/unified-addresses)
- [Pools protegidos](/using-zcash/shielded-pools)
- [Do Zero ao Conhecimento Zero](/zero-to-zero-knowledge/zero-to-zero-knowledge): a série completa