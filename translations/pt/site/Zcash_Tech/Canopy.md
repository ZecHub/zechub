<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Canopy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Canopy

Canopy entrou em operação na mainnet de Zcash no bloco 1,046,400 (18 de novembro de 2020 UTC).

> **Registro histórico.** Esta página descreve Canopy como era quando foi ativado em 18 de novembro de 2020. Atualizações posteriores da rede podem ter alterado essas regras. Para ver o estado atual, consulte [Atualizações da Rede](/start-here/network-upgrades).

Canopy é a quinta atualização de rede de Zcash, também chamada de Network Upgrade 4 (NU4). Ela foi implantada por [ZIP 251](https://zips.z.cash/zip-0251) e ativada no bloco 1,046,400 da mainnet em 18 de novembro de 2020 (UTC), no mesmo momento em que ocorreu a primeira redução pela metade da recompensa por bloco de Zcash. Canopy foi principalmente uma atualização de governança e monetária. Ela encerrou a recompensa original dos fundadores e iniciou o novo Fundo de Desenvolvimento de Zcash, que paga Electric Coin Company, Zcash Foundation e beneficiários independentes de subsídios. A política por trás desse fundo surgiu de um longo processo de governança comunitária em 2019.

## Resumo

| | |
|---|---|
| **Ativação** | Bloco 1,046,400 da mainnet, 18 de novembro de 2020 (UTC) |
| **Também chamada de** | Network Upgrade 4 (NU4), a quinta atualização de rede de Zcash |
| **Implantada por** | [ZIP 251](https://zips.z.cash/zip-0251) |
| **Principal mudança** | Recompensa dos fundadores substituída pelo Fundo de Desenvolvimento |
| **Parcela do fundo** | 20% de cada recompensa por bloco; os mineradores ficam com 80% |
| **Divisão do fundo** | 35% Bootstrap (ECC), 25% Zcash Foundation, 40% para subsídios principais |
| **Pool Sprout** | Nenhum novo valor pode ser adicionado a partir deste bloco. Desde NU7 (6 de novembro de 2026), ZEC que ainda estiver nele não pode ser gasto |

## Por que isso importa

Zcash financia seu próprio desenvolvimento com as recompensas por bloco, pois não tem uma empresa por trás. A recompensa dos fundadores, que financiou seus primeiros anos, estava programada para terminar na primeira redução pela metade. Canopy foi a substituta: ela destinou uma parcela fixa de cada recompensa por bloco a um Fundo de Desenvolvimento e definiu quem o recebe. Esse modelo foi aprimorado por atualizações posteriores, até [NU6.1](/zcash-tech/nu6-1).

![Antes da Canopy, a recompensa dos fundadores financiava o desenvolvimento e estava programada para terminar no primeiro halving. Após a Canopy, o Fundo de Desenvolvimento recebe 20% de cada recompensa de bloco e segue até o segundo halving, em 2024.](/content-images/canopy-founders-to-devfund-010676e799.webp)

## O Fundo de Desenvolvimento

Canopy encerrou a recompensa original dos fundadores e a substituiu pelo Fundo de Desenvolvimento de Zcash. A mudança ocorreu no mesmo bloco da primeira redução pela metade de Zcash, quando a recompensa por bloco caiu de 6.25 ZEC para 3.125 ZEC. Assim, os mineradores viram sua recompensa ser reduzida pela metade no mesmo dia em que uma nova parcela dessa recompensa menor começou a ser destinada ao desenvolvimento.

O fundo foi definido para durar quatro anos, desde essa primeira redução pela metade, em novembro de 2020, até a segunda redução pela metade, em 2024. A política acordada foi documentada como [ZIP 1014](https://zips.z.cash/zip-1014). O mecanismo de consenso que efetivamente transfere o dinheiro é o mecanismo de fluxo de financiamento: [ZIP 207](https://zips.z.cash/zip-0207) introduziu a forma geral de direcionar parte do subsídio por bloco a destinatários definidos, e [ZIP 214](https://zips.z.cash/zip-0214) estabeleceu as regras específicas e os endereços dos destinatários do Fundo de Desenvolvimento.
## Como o dinheiro é dividido

O Fundo de Desenvolvimento recebe 20 por cento de cada recompensa por bloco. Os mineradores ficam com os outros 80 por cento. Esses 20 por cento são então divididos de três maneiras, seguindo ZIP 1014.

1. 35 por cento para o Bootstrap Projeto, a organização-mãe do Electric Coin Company.
2. 25 por cento para o Zcash Foundation.
3. 40 por cento para o Major Grants, que financia trabalho independente e é administrado pelo Zcash Foundation. Mais tarde, o Major Grants tornou-se Zcash Community Grants (ZCG).

Considerando a recompensa total do bloco, em vez de apenas o fundo, essas parcelas correspondem a 7 por cento para o Electric Coin Company, 5 por cento para o Zcash Foundation e 8 por cento para o Major Grants. As duas maneiras de descrever isso representam os mesmos números.

![O Fundo de Desenvolvimento corresponde a 20% de cada recompensa de bloco, divididos em 35% para a Bootstrap e a Electric Coin Company, 25% para a Zcash Foundation e 40% para os Major Grants](/content-images/canopy-dev-fund-split-005bf6f2dd.webp)

## A mudança no Sprout pool

Canopy também começou a descontinuar o pool blindado mais antigo. Sprout foi o primeiro pool blindado do Zcash, e Canopy começou a desativá-lo gradualmente por meio de [ZIP 211](https://zips.z.cash/zip-0211).

A partir do momento em que Canopy foi ativado, nenhum valor novo pode ser adicionado ao pool Sprout. Em termos técnicos, o campo vpub_old de cada JoinSplit deve ser zero. Os fundos que já estão em Sprout ainda podem ser retirados, então ninguém fica sem acesso, mas o pool só pode diminuir daqui em diante. Este foi um primeiro passo para descontinuar o pool legado Sprout em favor de pools blindados mais novos. Mais tarde, NU7 tornou impossível gastar ZEC que ainda estava em Sprout; consulte [Sprout](/zcash-tech/sprout).

![Antes do Canopy, o valor podia tanto entrar quanto sair do pool Sprout. Após o Canopy, nenhum novo valor pode entrar, mas os saques ainda são permitidos.](/content-images/canopy-sprout-pool-f5166aa049.webp)

## Os extras técnicos

Junto com as mudanças no financiamento, Canopy trouxe duas alterações técnicas menores ZIPs. [ZIP 212](https://zips.z.cash/zip-0212) mudou a maneira como um destinatário deriva o segredo efêmero Sapling, derivando-o do texto simples da nota. [ZIP 215](https://zips.z.cash/zip-0215) estabeleceu regras explícitas para validar assinaturas Ed25519, para que todos os nós concordem exatamente sobre quais assinaturas são válidas.

## Explicação central

Zcash financia seu próprio desenvolvimento com recompensas por bloco porque nenhuma empresa o respalda. A recompensa dos fundadores cobriu os primeiros anos e estava programada para terminar no primeiro halving, então era preciso haver uma substituta antes desse prazo. Canopy foi essa substituta: ZIP 207 introduziu o mecanismo geral de fluxo de financiamento, que direciona parte do subsídio de bloco para endereços de destinatários definidos, e ZIP 214 estabeleceu as regras e os endereços específicos do Fundo de Desenvolvimento. Consideradas em relação à recompensa total, em vez de apenas ao fundo, as parcelas são 7% ECC, 5% Zcash Foundation e 8% para o Major Grants — os mesmos números descritos de duas maneiras.

Canopy também começou a descontinuar Sprout, o pool blindado mais antigo do Zcash: a partir da ativação, o campo vpub_old de cada JoinSplit deve ser zero, então o valor pode sair de Sprout, mas nunca voltar a entrar.
## Analogia visual

Canopy é o momento em que termina a fase de salários dos fundadores de uma startup e uma constituição assume o controle: a partir desse bloco, 20 centavos de cada dólar emitido pela rede são destinados à manutenção e distribuídos em proporções de 35/25/40 entre três departamentos. Ao mesmo tempo, o antigo armazém (Sprout) é fechado para novos depósitos — qualquer pessoa ainda pode retirar seus bens, mas nada novo pode entrar.

## Aprofundamento

O fluxo de financiamento é imposto pelo consenso, não pela confiança: os nós rejeitam blocos cuja coinbase não pague aos destinatários definidos as respectivas parcelas definidas. Canopy foi deliberadamente ativado no bloco do halving, então os mineradores viram a recompensa ser reduzida pela metade no mesmo momento em que uma nova parcela dessa recompensa menor começou a ser destinada ao desenvolvimento. ZIP 212 alterou a forma como o segredo efêmero de Sapling é derivado (a partir do texto simples da nota), e ZIP 215 documentou regras explícitas de aceitação de Ed25519 para que todos os nós validem as assinaturas da mesma forma — pequenas mudanças que eliminaram classes inteiras de ambiguidades de consenso.

## Erros comuns

- **Achar que Canopy é o próprio halving.** Eles compartilharam um bloco de ativação, mas são mudanças distintas: ZIP 251 (Canopy) versus o cronograma de emissão.
- **Interpretar os 20% como uma parcela retirada da nova parte dos mineradores.** Os mineradores ficaram com 80%; o fundo recebe 20% da recompensa do bloco.
- **Supor que os fundos de Sprout foram congelados ou destruídos.** Os saques continuam possíveis — apenas os novos depósitos foram interrompidos.
- **Tratar “35/25/40 do fundo” e “7/5/8 da recompensa” como divisões diferentes.** São os mesmos números, medidos em relação a bases diferentes.
- **Chamar Canopy de atualização de criptografia.** Foi principalmente uma mudança de governança e política monetária; as ZIPs técnicas foram ajustes menores.


## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Recompensa dos fundadores | O modelo de financiamento original que pagava pelo desenvolvimento inicial de Zcash, com término previsto no primeiro halving |
| Fundo de Desenvolvimento | A parcela de 20 por cento de cada recompensa de bloco que Canopy destinou ao desenvolvimento, vigente até o segundo halving |
| Recompensa do bloco (subsídio) | Os novos ZEC criados e pagos a cada bloco minerado |
| Halving | O evento programado em que a recompensa do bloco é reduzida pela metade |
| Fluxo de financiamento | O mecanismo de consenso (ZIP 207) que direciona parte do subsídio do bloco para endereços de destinatários definidos |
| Pool de Sprout | O pool blindado original de Zcash, no qual Canopy deixou de aceitar novos valores |
## Perguntas frequentes

<FaqItem q="Does Canopy change my ZEC or my privacy?">

Não. Canopy trata de como o desenvolvimento é financiado, além de algumas regras técnicas. Seus saldos e suas transações protegidas não são afetados.

</FaqItem>

<FaqItem q="Did Canopy cut the block reward?">

Canopy foi ativado no mesmo bloco do primeiro halving de Zcash, que reduziu a recompensa de 6.25 ZEC para 3.125 ZEC. O halving faz parte da política monetária de Zcash. A função de Canopy era decidir como uma parte dessa recompensa menor seria usada.

</FaqItem>

<FaqItem q="What is the Development Fund for?">

Ele financia as pessoas que desenvolvem Zcash. O dinheiro vai para Electric Coin Company (por meio do Bootstrap Projeto), para Zcash Foundation e para Major Grants, que apoia trabalhos independentes.

</FaqItem>

<FaqItem q="Can I still use funds in the Sprout pool?">

Não mais. Depois de Canopy, ainda era possível retirar fundos que já estavam em Sprout, mas não adicionar novos valores. NU7 foi ativado em November 6, 2026 e rejeita transações da versão 4, o único formato que pode gastar Sprout, então o que restou em ZEC agora não pode ser gasto. Consulte [Sprout](/zcash-tech/sprout).

</FaqItem>

<FaqItem q="Is the Development Fund permanent?">

Não. Ele foi definido para durar quatro anos, do primeiro halving em November 2020 até o segundo halving em 2024, dando à comunidade tempo para ver como funciona antes de reconsiderá-lo.

</FaqItem>

<FaqItem q="How does Canopy relate to NU6 and NU6.1?">

Canopy estabeleceu a divisão do financiamento em três partes e a estrutura dos fluxos de financiamento. Atualizações posteriores, incluindo NU6 e NU6.1, reexaminaram e remodelaram o Fundo de Desenvolvimento construído sobre essa base.

</FaqItem>

## Teste seus conhecimentos

**Canopy foi ativado exatamente no mesmo bloco do primeiro halving de Zcash. Por que esse momento foi escolhido e o que teria acontecido com o financiamento do desenvolvimento sem Canopy?**

A recompensa original dos fundadores estava programada para terminar no primeiro halving. Sem Canopy, toda a recompensa menor por bloco após o halving teria ido para os mineradores, sem deixar financiamento para o desenvolvimento em nível de protocolo. Canopy substituiu a recompensa dos fundadores pelo Fundo de Desenvolvimento exatamente nesse bloco, garantindo a continuidade do financiamento, sem interrupção.

## Recursos

- [ZIP 251: Implantação da Atualização da Rede Canopy](https://zips.z.cash/zip-0251)
- [ZIP 1014: Estabelecimento de um fundo de desenvolvimento para ECC, ZF e grandes subsídios](https://zips.z.cash/zip-1014)
- [ZIP 207: Fluxos de financiamento](https://zips.z.cash/zip-0207)
- [ZIP 214: Regras de consenso para um Fundo de Desenvolvimento do Zcash](https://zips.z.cash/zip-0214)
- [ZIP 211: Desativando a Adição de Novo Valor ao Pool de Valor da Cadeia Sprout](https://zips.z.cash/zip-0211)
- [Atualização da Rede Canopy](https://z.cash/upgrade/canopy/)

## Veja também

- [Atualizações da rede Zcash](/start-here/network-upgrades)
- [Fundo de Desenvolvimento](/start-here/development-fund)
- [Política Monetária do Zcash](/start-here/zcash-monetary-policy)
- [Pools protegidos](/using-zcash/shielded-pools)
- [NU6.1](/zcash-tech/nu6-1)
- [Governança do Zcash](/zcash-community/zcash-governance)

## Páginas relacionadas

- [Sprout](./Sprout.md) — o pool Canopy foi fechado para novos depósitos
- [Heartwood](./Heartwood.md) — a atualização anterior da série
- [NU5](./NU5.md) — a próxima atualização, que lançou Orchard
- [NU6.1](./NU6_1.md) — o refinamento mais recente do financiamento do desenvolvimento

---

Série: [Índice de atualizações da rede](/start-here/network-upgrades) · Anterior: [Heartwood](/zcash-tech/heartwood) · Próxima: [NU5](/zcash-tech/nu5)