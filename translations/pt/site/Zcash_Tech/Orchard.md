<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Orchard

> Orchard é o protocolo de pagamento blindado que NU5 introduziu no bloco 1.687.104 (31 de mai de 2022 UTC). O pool Orchard foi o principal pool blindado de Zcash até que NU6.3 (Ironwood) o tornou exclusivo para gastos em 28 de jul de 2026.

O que você vai aprender: como uma transação Orchard é estruturada, o que mudou em relação a Sapling e por que "Orchard" agora designa tanto um protocolo ainda em uso quanto um pool do qual os fundos só podem sair.

Orchard é o terceiro protocolo blindado de Zcash, depois de [Sprout](../zcash-tech/sprout) e [Sapling](../zcash-tech/sapling). Ele é definido em [ZIP 224](https://zips.z.cash/zip-0224) e, em todos os detalhes, na [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf). Ele foi ativado com [NU5](../zcash-tech/nu5), junto com o formato de transação versão 5 ([ZIP 225](https://zips.z.cash/zip-0225)) e os endereços unificados ([ZIP 316](https://zips.z.cash/zip-0316)). ZIP 224 credita Ying Tong Lai como seu autor original, com Daira-Emma Hopwood, Jack Grigg, Sean Bowe e Kris Nuttycombe como responsáveis. A implementação de referência é o crate [`orchard`](https://github.com/zcash/orchard) Rust, e suas provas são geradas com [Halo](../zcash-tech/halo) 2.

Por que isso importa. ZIP 224 apresenta duas razões pelas quais Zcash precisava de um novo protocolo blindado. As provas de Sprout e Sapling dependem de parâmetros de cerimônias de configuração confiável, e qualquer pessoa que conhecesse o segredo por trás desses parâmetros poderia gerar provas falsas e ZEC falsificados. Nenhum dos dois protocolos também funciona com os métodos eficientes conhecidos para criar provas recursivas, que Zcash queria usar para escalabilidade no futuro. Orchard resolve os dois problemas: Halo 2 não precisa de configuração confiável, e as curvas de Orchard foram escolhidas para permitir a recursão em uma atualização futura. Além disso, uma transação Orchard revela menos sobre sua própria estrutura do que uma transação Sapling. O pool Orchard não aceita mais novos depósitos, mas o protocolo continua em uso: o pool [Ironwood](../zcash-tech/ironwood) o executa com um circuito corrigido.

## Resumo

- Orchard foi ativado com NU5 no bloco 1.687.104 (31 de mai de 2022 UTC). ZIP 224 lista as mudanças em relação a Sapling.
- Uma transação Orchard contém um conjunto de **ações**. Cada ação gasta uma note e cria uma note, e qualquer um dos lados pode ser um elemento fictício de valor zero. Uma única prova Halo 2 cobre todo o conjunto.
- Ele substitui as provas Groth16 de Sapling e as curvas BLS12-381/Jubjub por Halo 2 e pelo ciclo de curvas Pallas/Vesta, eliminando a necessidade de configuração confiável.
- Não existe um endereço Orchard independente. Os destinatários Orchard ficam dentro de endereços unificados (`u1…`).
- Desde NU6.3 (28 de jul de 2026), o pool Orchard é exclusivo para gastos. O protocolo Orchard continua no pool Ironwood, e uma carteira atual que envia um pagamento a um destinatário Orchard transfere os fundos para Ironwood.

## Analogia visual

Uma transação Sapling é como uma agência dos Correios com dois guichês, um para encomendas que saem e outro para as que chegam. Ninguém consegue olhar dentro das encomendas, mas qualquer pessoa na fila pode contar quantas pessoas usaram cada guichê. Orchard substitui os guichês por uma fileira de cabines idênticas. Em cada cabine, você entrega uma encomenda lacrada e recebe outra, e algumas encomendas são vazias de propósito. Do lado de fora, você consegue contar as cabines, mas não consegue saber quantas encomendas eram reais.

## O protocolo e o pool

Desde NU6.3, os ZIPs usam o nome para duas coisas diferentes ([ZIP 229](https://zips.z.cash/zip-0229)):

| Termo | O que significa |
|---|---|
| Orchard protocol | O projeto criptográfico: as curvas Pallas e Vesta, o hash Sinsemilla, o circuito Action e o funcionamento das notes, dos compromissos de note, dos nulificadores, das chaves e da criptografia de note |
| Orchard pool | O pool de valor criado por NU5, com sua própria árvore de compromissos de note, seus anchors e saldo de valor do pool na chain. Exclusivo para gastos desde NU6.3 |
| Ironwood pool | Um segundo pool do protocolo Orchard, criado por NU6.3, com sua própria árvore e saldo |

Esta página trata do protocolo. Para saber sobre o estado do pool e a migração para Ironwood, consulte [Ironwood](../zcash-tech/ironwood) e [Pools blindados](../using-zcash/shielded-pools).

## Como Orchard funciona

As transações Orchard são construídas a partir de **descrições de ação**. Cada ação combina um gasto com uma saída: ela consome uma note e cria outra. Qualquer uma das metades pode ser fictícia: uma note de valor zero que apenas preenche o espaço. Juntas, todas as ações de uma transação formam seu bundle Orchard.

Sapling funciona de outra forma. Ele tem descrições separadas de Spend e Output, então qualquer pessoa pode contar os gastos e as saídas de uma transação. As [Orchard notas de projeto](https://zcash.github.io/orchard/design/actions.html) explicam essa escolha. Os JoinSplits de Sprout ocultavam parte da estrutura de uma transação, mas eram volumosos. A divisão de Sapling tornou as saídas muito mais baratas de criar, mas revelou a estrutura, então o construtor de transações dele adiciona dados fictícios até haver pelo menos um gasto e duas saídas. As ações voltam a ocultar a estrutura e ainda equilibram o valor com compromissos de valor no estilo Sapling. Uma carteira preenche as metades não usadas com elementos fictícios e pode adicionar ações fictícias completas, então o número de ações não revela quantos gastos e saídas reais uma transação contém.

Um bundle Orchard carrega **uma prova Halo 2 que cobre todas as ações do bundle**, e os nós a verificam com a chave de verificação Orchard. Entre outras coisas, a prova demonstra que cada note real gasta está na árvore de compromissos de note. O caminho Merkle que comprova isso é uma entrada privada da prova e nunca é publicado. Todas as ações de um bundle usam o mesmo **anchor**, uma raiz da árvore de compromissos de note Orchard de um bloco anterior.

Cada ação registra estes campos na chain ([ZIP 225](https://zips.z.cash/zip-0225)):

| Campo | Tamanho | O que faz |
|---|---|---|
| Value commitment (`cv`) | 32 bytes | Compromete o valor da note gasta menos o valor da nova note, permitindo equilibrar o bundle sem revelar os valores |
| Nullifier (`nf`) | 32 bytes | Marca a note gasta como usada, sem revelar qual note era |
| Randomized verification key (`rk`) | 32 bytes | A chave usada para verificar a assinatura de autorização de gasto da ação |
| Note commitment (`cmx`) | 32 bytes | Compromisso da nova note, adicionado à árvore de compromissos de note |
| Ephemeral key | 32 bytes | Uma chave pública Pallas de uso único, usada para criptografar a nova note |
| Note ciphertext (`encCiphertext`) | 580 bytes | A nova note e seu campo de memorando, criptografados para o destinatário |
| Outgoing ciphertext (`outCiphertext`) | 80 bytes | Permite que o remetente descriptografe depois o que enviou, usando sua [chave de visualização de saída](../zcash-tech/outgoing-view-keys) |

Além das ações, o bundle contém um byte de flags que ativa ou desativa os gastos e as saídas do bundle inteiro, o valor líquido que entra ou sai do pool (`valueBalanceOrchard`), o anchor, a prova, uma assinatura de autorização de gasto de 64 bytes por ação e uma assinatura de vinculação que associa os compromissos de valor a `valueBalanceOrchard`. Cada ação ocupa 820 bytes, e a prova ocupa 2.720 bytes mais 2.272 bytes por ação. ZIP 225 e a seção Action Descriptions da especificação do protocolo apresentam o formato exato.

## O que mudou em relação a Sapling

ZIP 224 descreve Orchard como um protocolo que segue de perto o projeto de Sapling, com estas diferenças:

| | Sapling | Orchard |
|---|---|---|
| Sistema de prova | Groth16, com parâmetros de uma cerimônia multiparticipante | Halo 2 com aritmetização PLONKish, sem configuração confiável |
| Curvas | BLS12-381, com Jubjub embutida nela | Pallas e Vesta, que formam um ciclo |
| Partes da transação | Descrições separadas de Spend e Output | Ações, cada uma combinando um gasto e uma saída |
| Provas | Uma por gasto e uma por saída | Uma por bundle |
| Hash dos compromissos de note e da árvore | Hash de Pedersen Bowe–Hopwood | Sinsemilla |
| Função de nulificador | BLAKE2s | Poseidon, mais um ponto da curva |
| Assinaturas | RedJubjub | RedPallas |
| Diversificadores | Apenas alguns diversificadores geram um endereço válido | Todos os diversificadores geram um endereço válido |
| Formato de endereço | Endereços `zs…` Sapling | Sem string de endereço independente; os destinatários Orchard ficam dentro de endereços unificados (`u1…`) |
| Derivação de chaves ZIP 32 | Etapas hardened e non-hardened | Apenas etapas hardened |

Alguns desses pontos precisam de uma explicação:

- **Pallas e Vesta.** O número de pontos de cada curva é igual ao tamanho do campo base da outra, o que torna esse par um ciclo. Pallas é a "curva de aplicação" usada pelas chaves, notes e assinaturas de Orchard. Vesta é a "curva do circuito" sobre a qual as provas Halo 2 são calculadas. ZIP 224 usa apenas metade do ciclo. O ciclo completo, assim como o suporte do Halo 2 a provas recursivas, ficou para atualizações futuras; as provas Orchard não são recursivas.
- **Sinsemilla.** Um hash projetado para ser eficiente dentro dos circuitos Halo 2. Orchard o usa para os compromissos de note, para a chave de visualização de entrada e para a árvore de compromissos de note.
- **Um hash de grupo infalível.** Sapling derivava os pontos dos endereços com um hash que podia falhar, por isso apenas alguns diversificadores funcionavam. Orchard faz o hash sobre a curva com o método "simplified SWU", que sempre tem sucesso, então todos os diversificadores geram um endereço válido.

## Chaves e endereços

A árvore de chaves de Orchard é muito parecida com a de Sapling, com as simplificações listadas em ZIP 224 e nas [Orchard notas de projeto sobre chaves](https://zcash.github.io/orchard/design/keys.html):

- Uma chave de gastos gera uma **chave de autorização de gasto** (para assinar), uma **chave de derivação de nulificador** (`nk`) e um randomizador chamado `rivk`. A **chave de visualização completa** é composta pela chave de validação de gastos `ak`, `nk` e `rivk`.
- A **chave de visualização de entrada** é um compromisso Sinsemilla de `ak` e `nk`, e a **chave de visualização de saída** é derivada da chave de visualização completa, em vez de ficar ao lado dela.
- O segredo extra de nulificador de Sapling, `nsk`, foi removido. Ele servia como proteção caso o esquema de assinatura fosse comprometido, mas os projetistas observam que as provas Sapling precisavam ser geradas no mesmo dispositivo que cria a transação, e não em um dispositivo pequeno, como uma carteira de hardware; na prática, `nsk` era mantida com praticamente a mesma segurança que uma chave de visualização completa.
- Todos os diversificadores geram um endereço válido, então uma conta pode fornecer quantos [endereços diversificados](../zcash-tech/detecting-shielded-payments) não vinculáveis quiser.

ZIP 224 não define uma codificação Bech32 para um endereço Orchard, uma chave de visualização de entrada ou uma chave de visualização completa individual. Eles só aparecem dentro das codificações unificadas de ZIP 316, em que o destinatário Orchard tem o tipo de código `0x03`. As chaves de gastos Orchard são a exceção e têm sua própria codificação Bech32m. Para ver como as partes de um endereço unificado se encaixam, consulte [Visualizando endereços Zcash](../guides/visualizing-zcash-addresses).

[ZIP 32](https://zips.z.cash/zip-0032) deriva as chaves Orchard de uma seed usando apenas etapas hardened, pelo caminho `m_Orchard / 32' / coin_type' / account'`. O tipo de moeda é o registrado na SLIP 44, que é 133 para Zcash; todas as testnets usam 1. ZIP 32 também define uma chave interna para cada conta, para que o troco vá para um endereço que a carteira nunca fornece.

## Notes, nulificadores e a árvore de compromissos

Uma note Orchard registra o endereço do destinatário, o valor, um valor chamado rho, alguma aleatoriedade e a aleatoriedade de seu compromisso. Assim como nas notes Sapling após [ZIP 212](https://zips.z.cash/zip-0212), a aleatoriedade é derivada de uma seed aleatória.

Rho é definido como o nulificador da note gasta na mesma ação. Os nulificadores nunca se repetem, então cada nova note recebe um rho único. Isso funciona porque cada saída compartilha sua ação com um gasto, mesmo quando esse gasto é fictício. As [Orchard notas de projeto sobre nulificadores](https://zcash.github.io/orchard/design/nullifiers.html) incluem a resistência a ataques que fazem notes impossíveis de gastar serem aceitas entre as propriedades almejadas pelo projeto.

O nulificador é calculado a partir de `nk`, rho, da aleatoriedade da note e de seu compromisso, usando o hash Poseidon e um ponto fixo da curva. Sem `nk`, ninguém consegue vincular um nulificador à note que ele gasta. Como `nk` faz parte da chave de visualização completa, mas não da chave de visualização de entrada, uma chave de visualização de entrada consegue detectar pagamentos recebidos, mas não consegue saber quando são gastos.

Orchard mantém o formato de árvore de Sapling: uma única árvore global de compromissos de note, com profundidade fixa de 32 e compromissos adicionados na ordem dos blocos. Um anchor válido é a raiz da árvore no limite entre blocos. A diferença é que a árvore usa o hash Sinsemilla ([Orchard notas de projeto sobre a árvore de compromissos](https://zcash.github.io/orchard/design/commitment-tree.html)).

## A catraca na borda do pool

O valor entra ou sai do pool Orchard apenas pelo campo `valueBalanceOrchard`. Junto com a regra de consenso de que o saldo de nenhum pool pode ficar negativo ([ZIP 209](https://zips.z.cash/zip-0209)), isso forma uma catraca. ZIP 224 explica o efeito: uma falha de falsificação no Orchard permanece dentro do pool Orchard, e uma falha de falsificação em um pool mais antigo não pode inflar o Orchard. O preço é que enviar valor do Orchard para qualquer lugar que não seja Orchard revela o valor on-chain, e ZIP 224 pede que as carteiras deixem isso claro para seus usuários. Consulte [A catraca](../zcash-tech/the-turnstile) para saber como os saldos dos pools são verificados.

## Orchard hoje

O circuito Orchard foi corrigido por [NU6.2](../zcash-tech/nu6-2) em junho de 2026 ([ZIP 257](https://zips.z.cash/zip-0257)). Na NU6.3, no bloco 3.428.143, em 28 de julho de 2026, o pool Orchard passou a permitir apenas gastos ([ZIP 258](https://zips.z.cash/zip-0258), [ZIP 2006](https://zips.z.cash/zip-2006)):

- Nenhuma transação pode aumentar o saldo do pool Orchard.
- Cada ação do pool Orchard deve enviar sua saída para o mesmo destinatário da note que ela gasta. Você pode mover ou rebalancear seus próprios fundos, mas não pode pagar ninguém dentro do pool.
- As transações Coinbase não podem conter ações do pool Orchard.

O pool [Ironwood](../zcash-tech/ironwood) usa o protocolo Orchard com o circuito corrigido, transações da versão 6 e notes recuperáveis por meios quânticos ([ZIP 2005](https://zips.z.cash/zip-2005)). Os endereços unificados continuam funcionando: um destinatário pertence ao protocolo Orchard, não a um pool, e a mesma chave de visualização de entrada encontra notes em ambos os pools. Uma carteira compatível com NU6.3 envia qualquer pagamento destinado a um destinatário Orchard para o pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

Não há evidências públicas de que a falha do circuito tenha sido usada para criar ZEC, mas isso não pode ser comprovado de dentro do pool Orchard. Por isso, agora o valor Orchard sai pela [catraca](../zcash-tech/the-turnstile), onde seu total é contabilizado.

## O que Orchard não faz

- **Recursão.** Halo 2 e o ciclo Pallas/Vesta oferecem suporte a provas recursivas, mas Orchard não as usa. ZIP 224 deixou a recursão deliberadamente para depois, em vez de implementar todo um projeto de escalabilidade em uma única atualização.
- **Outros ativos.** Os ativos blindados [Zcash](../zcash-tech/zcash-shielded-assets) são especificados como OrchardZSA, uma extensão do protocolo Orchard ([ZIP 226](https://zips.z.cash/zip-0226) e ZIP 227), cujas notes também armazenam uma base de ativos. Ambos os ZIPs ainda são rascunhos, e as notes comuns de Orchard carregam apenas ZEC.
- **Ocultar as passagens entre pools.** Mover valor do Orchard para o Ironwood, o Sapling ou um endereço transparente revela o valor, como descrito acima.

## Erros comuns

- **"Orchard acabou."** O pool Orchard permite apenas gastos, mas o protocolo Orchard continua funcionando no pool Ironwood.
- **"Cada ação tem sua própria prova."** Uma prova de Halo 2 cobre o pacote inteiro.
- **"Quatro ações significam quatro pagamentos."** Os pacotes são preenchidos com gastos e saídas fictícios, então a contagem não revela quantos são reais.
- **"Orchard tem seu próprio formato de endereço."** Não tem. Os destinatários Orchard só aparecem dentro de endereços unificados.
- **"Sem configuração confiável, não há bugs."** Halo 2 elimina a cerimônia, mas uma prova só é tão sólida quanto o circuito que a fundamenta. A vulnerabilidade de 2026 estava na implementação do circuito Orchard.
- **"Ao pagar para meu endereço unificado antigo, envio fundos para o pool fechado."** Uma carteira atual envia um pagamento destinado a um destinatário Orchard para o pool Ironwood.

## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Action | Um gasto e uma saída tratados como uma única unidade; qualquer um dos lados pode ser fictício |
| Bundle | Todas as ações Orchard em uma transação, com uma prova e uma assinatura de vinculação |
| Dummy note | Uma note de valor zero que preenche metade de uma ação para manter oculto o formato real da transação |
| Nullifier | Uma marca única publicada quando uma note é gasta, para que a mesma note não possa ser gasta duas vezes |
| Anchor | Uma raiz da árvore de compromissos de notes à qual a prova de um pacote se refere |
| Pallas and Vesta | O par de curvas por trás de Orchard: Pallas para chaves e notes, Vesta para provas |
| Sinsemilla | Uma função hash cujo cálculo dentro dos circuitos Halo 2 tem baixo custo |
| Spend-only | Um pool do qual os fundos podem sair, mas no qual não podem entrar |

## Perguntas frequentes

As pessoas ainda podem pagar para meu endereço unificado? Sim. Os destinatários pertencem ao protocolo Orchard, então uma carteira compatível com NU6.3 envia um pagamento destinado ao seu destinatário Orchard para o pool Ironwood, e sua carteira o encontra com a mesma chave de visualização de entrada. Mantenha sua carteira atualizada.

A privacidade é afetada quando os fundos saem do Orchard? Toda saída do Orchard revela seu valor on-chain, para onde quer que os fundos vão. Esse valor público é o que a catraca contabiliza. As carteiras que seguem [ZIP 318](https://zips.z.cash/zip-0318) dividem uma migração em notes de denominações fixas e as enviam em transações separadas ao longo do tempo, o que dificulta identificar um saldo inteiro. O remetente e o destinatário permanecem ocultos. Consulte [A catraca](../zcash-tech/the-turnstile) e [Chaves de visualização](../zcash-tech/viewing-keys).

Por que Orchard não precisa de uma configuração confiável? O Groth16, que Sapling usa, precisa de uma cadeia de referência estruturada: um conjunto de parâmetros com um segredo oculto dentro, que precisa ser destruído em uma cerimônia. Halo 2 não usa uma, então não existe esse segredo.

Orchard é a mesma coisa que Halo 2? Não. Orchard é o protocolo blindado: notes, chaves, endereços e as regras para gastá-las. Halo 2 é o sistema de provas que Orchard usa para demonstrar que uma transação segue essas regras.

Orchard substituiu Sapling? Não completamente. Sapling é um pool separado que continua funcionando e aceitando fundos. ZIP 224 pediu que as carteiras transferissem os fundos de seus usuários para Orchard; desde NU6.3, essa função cabe ao Ironwood.

## Teste seus conhecimentos

Um explorador de blocos mostra uma transação cujo pacote Orchard contém quatro ações. O remetente pagou quatro pessoas?

<details>
<summary>Resposta</summary>

Não necessariamente. Cada ação combina um gasto possivelmente fictício com uma saída possivelmente fictícia, e as carteiras preenchem os pacotes com notes fictícias. Quatro ações poderiam ser um único pagamento mais o troco, com o restante como preenchimento. Uma prova de Halo 2 cobre as quatro ações, e os valores e destinatários permanecem criptografados.
</details>

### Recursos

- [ZIP 224: Orchard Protocolo blindado](https://zips.z.cash/zip-0224)
- [ZIP 225: Formato de transação da versão 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Endereços unificados e chaves de visualização unificadas](https://zips.z.cash/zip-0316)
- [ZIP 32: Carteiras determinísticas hierárquicas blindadas](https://zips.z.cash/zip-0032)
- [ZIP 229: Formato de transação da versão 6](https://zips.z.cash/zip-0229), que define "protocolo Orchard", "pool Orchard" e "pool Ironwood"
- [ZIP 2006: Restringindo transferências para o pool Orchard](https://zips.z.cash/zip-2006)
- [ZIP 326: Consequências de NU6.3 para as carteiras](https://zips.z.cash/zip-0326)
- [Zcash Especificação do protocolo](https://zips.z.cash/protocol/protocol.pdf)
- [O livro de Orchard (notas de projeto)](https://zcash.github.io/orchard/)
- [O livro de Halo 2](https://zcash.github.io/halo2/)

### Consulte também

- [Pools blindados](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [A catraca](../zcash-tech/the-turnstile)
- [Chaves de visualização](../zcash-tech/viewing-keys)
- [Visualizando endereços Zcash](../guides/visualizing-zcash-addresses)

---

## Páginas relacionadas

- [Sapling](./Sapling.md) — o protocolo blindado Orchard foi baseado em
- [NU5](./NU5.md) — a atualização que ativou Orchard
- [Halo](./Halo.md) — o sistema de provas por trás das provas Orchard
- [Ironwood](./Ironwood.md) — o pool que agora executa o protocolo Orchard
- [Detectando pagamentos blindados](./Detecting_Shielded_Payments.md) — descriptografia por tentativa e endereços diversificados na prática
