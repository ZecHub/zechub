<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Heartwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Heartwood

Heartwood entrou em operação na rede principal Zcash no bloco 903,000 (16 de julho de 2020 UTC).

> **Registro histórico.** Esta página descreve Heartwood tal como era quando foi ativado em 16 de julho de 2020. Atualizações posteriores da rede podem ter alterado essas regras. Para consultar o estado atual, veja [Atualizações da rede](/start-here/network-upgrades).

Heartwood é uma Zcash [atualização da rede](../start-here/network-upgrades), uma bifurcação rígida das regras de consenso cuja implantação é definida em [ZIP 250](https://zips.z.cash/zip-0250). Ela agrupou duas alterações de recursos: [ZIP 213](https://zips.z.cash/zip-0213) (Coinbase protegido) e [ZIP 221](https://zips.z.cash/zip-0221) (FlyClient). Heartwood foi a quarta grande atualização de rede da Zcash, e teve o apoio conjunto de [Empresa de Moeda Elétrica](../zcash-organizations/electric-coin-company) e [Fundação Zcash](../zcash-organizations/zcash-foundation). Como toda atualização de Zcash, ela definiu um novo ID de ramo de consenso, uma etiqueta que oferece proteção contra repetição bidirecional, de modo que uma transação criada segundo as novas regras não possa ser repetida na cadeia antiga, e vice-versa.

Heartwood foi ativado em uma altura de bloco definida (903,000), não em um horário fixo.

## Em resumo

| | |
|---|---|
| **Ativação** | Bloco 903,000 da rede principal, 16 de julho de 2020 (UTC) |
| **Implantado por** | [ZIP 250](https://zips.z.cash/zip-0250) |
| **ID do ramo de consenso** | f5b9230b |
| **Coinbase protegido** | [ZIP 213](https://zips.z.cash/zip-0213): os mineradores podem receber pagamentos em saídas Sapling. O endereço e o valor são públicos. |
| **FlyClient** | [ZIP 221](https://zips.z.cash/zip-0221): os cabeçalhos de bloco comprometem-se com um Mountain Range Merkle para provas menores de clientes leves |
| **Com o apoio de** | Electric Coin Company e Zcash Foundation |
| **Coinbase transparente** | Continua permitida, portanto o pagamento protegido é opcional |

## Por que isso importa

Os mineradores ganham ZEC recém-criado cada vez que mineram um bloco. Antes de Heartwood, essa renda tinha de ser recebida em um endereço transparente, que é público. Qualquer pessoa podia acompanhar quanto um minerador ganhava e para onde as moedas iam depois. Heartwood permitiu que essa recompensa fosse recebida em um endereço Sapling protegido. A recompensa em si não fica oculta: ZIP 213 exige que seu endereço e valor sejam públicos. O que a proteção altera é que gastá-la mais tarde não revela quando ela é movimentada. Heartwood também alterou os cabeçalhos de bloco para oferecer suporte a FlyClient, que permite aos clientes leves verificar a prova de trabalho com provas muito menores.

## Coinbase protegido

A transação coinbase é a transação especial que paga a recompensa de um bloco. Antes de Heartwood, suas saídas tinham de ser transparentes, de modo que o ZEC recém-criado de um minerador sempre começava em um endereço público. Heartwood alterou as regras de consenso para que, nas palavras de ZIP 213, as transações coinbase possam conter saídas Sapling. Em termos simples, os mineradores agora podem receber recompensas diretamente em endereços Sapling protegidos. As saídas coinbase transparentes continuam sendo aceitas, portanto esta é uma nova opção, não uma alteração obrigatória. As novas saídas, porém, não ficam ocultas: ZIP 213 exige que possam ser recuperadas com uma chave de visualização de saída fixa, de modo que seus endereços de destino e valores sejam públicos; os mineradores também podem inserir texto identificador no campo de memo. Apenas o gasto posterior da recompensa permanece sem vínculo. Após NU5, os endereços Orchard também puderam ser usados para coinbase.

![Antes do Heartwood, a recompensa de bloco de um minerador tinha que ir para um endereço público transparente. Depois do Heartwood, as transações coinbase podem conter saídas Sapling, então a recompensa pode ir diretamente para um endereço protegido.](/content-images/heartwood-shielded-coinbase-3bf38ae60d.webp)
## Por que Sapling primeiro

A coinbase blindada visa especificamente saídas Sapling, e há uma razão para isso. ZIP 213 explica que a atualização Sapling trouxe mudanças arquitetônicas e melhorias de desempenho que tornaram viável blindar fundos diretamente na transação coinbase. A blindagem da coinbase havia sido impedida em parte para manter as implementações simples e porque as transações blindadas exigiam muitos recursos. As melhorias de desempenho de Sapling tornaram isso viável. O próprio Sapling havia estendido a regra mais antiga que proibia saídas de coinbase blindadas para que a regra também abrangesse saídas Sapling, e Heartwood flexibiliza essa regra para permiti-las. É um bom exemplo de como as atualizações de Zcash se apoiam umas nas outras: a infraestrutura de uma atualização se torna a base para a próxima.

## FlyClient

Heartwood também mudou aquilo a que um cabeçalho de bloco se compromete. O campo do cabeçalho anteriormente chamado hashFinalSaplingRoot foi reaproveitado e renomeado para hashLightClientRoot. Agora ele se compromete com a raiz de uma Mountain Range (MMR) Merkle, uma estrutura incremental construída sobre os dados do cabeçalho e os metadados dos blocos desde a ativação da atualização de rede anterior, como carimbos de data e hora, alvos de dificuldade, raízes de Sapling, trabalho acumulado e contagens de transações. ZIP 221 diz que isso reduz o número de cabeçalhos de que um cliente leve precisa de linear para logarítmico em relação ao comprimento da cadeia, com a verificação correta com alta probabilidade. Também observa que provas menores poderiam viabilizar provas SPV de Zcash em outras cadeias. Mais tarde, NU5 renomeou o campo novamente, para hashBlockCommitments (ZIP 244).

![Fluxo do FlyClient: os dados do cabeçalho de cada bloco são comprometidos em uma raiz de Merkle Mountain Range (hashLightClientRoot), o que permite a um cliente leve verificar a prova de trabalho com uma prova pequena, de tamanho logarítmico.](/content-images/heartwood-flyclient-0c6b5bda0d.webp)

## Onde Heartwood se encaixa

Heartwood é uma etapa em uma sequência de atualizações de Zcash, cada uma acrescentando algo de que a seguinte depende. Overwinter e Sapling chegaram em 2018, Blossom em 2019 e Heartwood em 2020, no bloco 903,000. Canopy veio mais tarde em 2020, no bloco 1,046,400. Sapling é o elo fundamental dessa cadeia para Heartwood: suas melhorias de desempenho são o que ZIP 213 cita como tendo tornado viável a coinbase blindada.

![Linha do tempo das atualizações do Zcash: Overwinter e Sapling em 2018, Blossom em 2019 e Heartwood em 2020](/content-images/heartwood-timeline-99bc79b6e9.webp)

## Explicação principal

Antes de Heartwood, os ZEC recém-criados de um minerador tinham de começar a vida em um endereço transparente, para que qualquer pessoa pudesse acompanhar a renda do minerador e rastrear para onde ela ia. ZIP 213 flexibilizou a regra de consenso para que a transação coinbase possa pagar saídas Sapling, mantendo o pagamento do minerador privado desde o primeiro instante de sua existência. Ela visa especificamente Sapling porque a geração eficiente de provas de Sapling tornou prática a blindagem dentro da coinbase; as provas pesadas de Sprout não eram viáveis ali.

ZIP 221 reaproveitou o campo do cabeçalho hashFinalSaplingRoot como hashLightClientRoot. Agora ele se compromete com uma Mountain Range Merkle construída sobre os dados do cabeçalho dos blocos anteriores — carimbos de data e hora, alvos de dificuldade, raízes de Sapling, trabalho acumulado e contagens de transações. Assim, um cliente leve ou outra cadeia pode verificar a prova de trabalho de Zcash com uma prova pequena, em vez de baixar todos os blocos.
## Analogia visual

Antes: o pagamento de cada minerador era afixado em um quadro de avisos público — qualquer pessoa podia ler o valor e o histórico. Depois: o pagamento pode chegar em um envelope lacrado. E cada novo bloco agora traz um selo de cera compacto que resume todos os blocos anteriores, para que um desconhecido possa confirmar toda a cadeia de trabalho com uma olhada, em vez de ler cada página.

## Aprofundamento

A mudança nas regras tinha um histórico: Sapling havia estendido a proibição original de coinbase protegida para também abranger saídas de Sapling, e Heartwood suspendeu essa restrição para permiti-las — um exemplo claro de como a infraestrutura de uma atualização se torna a base da atualização seguinte. O compromisso MMR traz benefícios para carteiras leves e integração entre cadeias, onde antes verificar o trabalho de Zcash exigia baixar a cadeia inteira. O identificador do ramo de consenso adicionado na ativação oferece proteção contra repetição nos dois sentidos: uma transação criada sob as novas regras não pode ser repetida na cadeia antiga, e vice-versa.

## Erros comuns

- **Achar que a coinbase protegida se tornou obrigatória.** As saídas transparentes de coinbase continuam válidas; a escolha é dos mineradores.
- **Supor que Sprout pode receber coinbase protegida.** Apenas saídas de Sapling são permitidas — a geração de provas de Sprout exigia recursos demais.
- **Acreditar que FlyClient elimina a necessidade de nós completos.** Ele atende clientes leves e verificadores entre cadeias; os nós completos continuam sendo a âncora da rede.
- **Procurar um horário fixo de ativação.** A ativação foi definida para o bloco 903,000, então o minuto exato no relógio varia.
- **Confundir hashLightClientRoot com o antigo hashFinalSaplingRoot.** O mesmo campo foi reutilizado e renomeado.


## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Atualização de rede (NU) | Uma alteração coordenada nas regras de consenso de Zcash, ativada em uma altura de bloco definida |
| Transação Coinbase | A transação especial em cada bloco que paga a recompensa do bloco |
| Endereço de Sapling protegido | Um tipo de endereço privado de Zcash introduzido pela atualização Sapling |
| Coinbase protegida | A alteração de Heartwood que permite pagar recompensas de bloco em endereços protegidos de Sapling |
| FlyClient | Um método que permite a clientes leves verificar a prova de trabalho com provas pequenas |
| Cadeia de montanhas Merkle (MMR) | Um resumo acumulado dos blocos anteriores, ao qual o cabeçalho do bloco se vincula |
| Identificador do ramo de consenso | Uma etiqueta que identifica as regras de qual atualização uma transação segue, usada para proteção contra repetição |
## Perguntas comuns

<FaqItem q="Does Heartwood change my ZEC or my privacy?">

Não. Heartwood não afetou seus fundos existentes. Ele adicionou a opção de os mineradores receberem recompensas em endereços protegidos e melhorou o suporte a clientes leves. Seus próprios saldos e transações protegidas não são afetados.

</FaqItem>

<FaqItem q="What is shielded coinbase?">

A coinbase é a transação que paga uma recompensa de bloco. Heartwood permite que essa recompensa seja enviada a um endereço protegido Sapling, em vez de um endereço transparente. O endereço e o valor da saída são públicos.

</FaqItem>

<FaqItem q="Do miners have to receive rewards shielded now?">

Não. A coinbase protegida é opcional. As saídas transparentes de coinbase continuam sendo aceitas, então os mineradores podem escolher qualquer uma das opções.

</FaqItem>

<FaqItem q="Why does shielded coinbase use Sapling and not the older Sprout pool?">

Porque as melhorias de desempenho de Sapling tornaram isso viável. A proibição anterior da coinbase protegida também havia sido estendida às saídas Sapling, para manter simples a atualização anterior, e Heartwood a suspendeu.

</FaqItem>

<FaqItem q="What changed for light clients?">

O cabeçalho do bloco agora inclui um compromisso com uma Mountain Range dos blocos anteriores, por meio do campo hashLightClientRoot. Isso permite que clientes leves e outras blockchains verifiquem a prova de trabalho de Zcash com provas de tamanho logarítmico, em vez de precisarem de todos os cabeçalhos.

</FaqItem>

## Teste sua compreensão

**Antes de Heartwood, por que a recompensa de bloco paga a um minerador aparecia publicamente, e o que Heartwood mudou?**

As saídas Coinbase tinham de ser transparentes, então a recompensa recém-criada de um minerador sempre era creditada em um endereço transparente público, que qualquer pessoa podia inspecionar. Heartwood mudou as regras de consenso (ZIP 213) para que as transações coinbase possam conter saídas Sapling, permitindo que os mineradores recebam suas recompensas diretamente em endereços protegidos.

## Recursos

- [ZIP 250: Implantação da Atualização da Rede Heartwood](https://zips.z.cash/zip-0250)
- [ZIP 213: Coinbase blindada](https://zips.z.cash/zip-0213)
- [ZIP 221: FlyClient - Alterações na camada de consenso](https://zips.z.cash/zip-0221)
- [Atualização da rede Heartwood](https://z.cash/upgrade/heartwood/)

## Veja também

- [Atualizações da Rede Zcash](../start-here/network-upgrades)
- [Pools blindados](../using-zcash/shielded-pools)
- [Carteiras](../using-zcash/wallets)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Electric Coin Company](../zcash-organizations/electric-coin-company)
- [Fundação Zcash](../zcash-organizations/zcash-foundation)

## Páginas relacionadas

- [Sapling](./Sapling.md) — o mecanismo eficiente que tornou viável a coinbase protegida
- [Canopy](./Canopy.md) — a próxima atualização da série
- [Nós completos](./Full_Nodes.md) — o que a verificação completa ainda oferece
- [O que um explorador de blocos pode ver](./What_a_Block_Explorer_Can_See.md) — o que a coinbase transparente e a protegida revelam

---

Série: [Índice de atualizações da rede](../start-here/network-upgrades) · Anterior: [Blossom](../zcash-tech/blossom) · Próxima: [Canopy](../zcash-tech/canopy)