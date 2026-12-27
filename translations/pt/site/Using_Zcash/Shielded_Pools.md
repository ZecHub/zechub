<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash pools de valor 

## Em poucas palavras

- Zcash tem **cinco pools de valor**: Transparent, Sprout, Sapling, Orchard e Ironwood.
- **Ironwood** é o pool blindado mais recente. Foi ativado com NU6.3 em 28 jul 2026, no bloco 3.428.143, e é para lá que vai o novo valor blindado.
- **Orchard** é apenas para gastos: nenhum valor novo pode entrar nele, e os fundos que já estão lá podem ser gastos e migrados para Ironwood.
- **Sapling** (endereços que começam com `zs`) ainda é aceito e tem amplo suporte.
- **Sprout** é o pool blindado original, de 2016. As carteiras mais recentes priorizam Sapling e Ironwood.
- Os endereços **Transparent** (`t...`) funcionam como os do Bitcoin: tudo é público.
- A movimentação de valor entre pools é pública e contabilizada pela catraca. Os pagamentos mais privados permanecem dentro de um pool blindado.

## O que é um pool de valor?

Zcash mantém os fundos em sistemas contábeis separados chamados **pools de valor**. Cada pool tem suas próprias regras criptográficas e propriedades de privacidade. O protocolo acompanha o valor em cada pool e verifica cada movimentação entre eles, para que uma falha em um pool não possa criar moedas em outro.

| Pool | Privacidade | Observações |
| --- | --- | --- |
| Transparent | Nenhuma | Público, como o Bitcoin. Os endereços começam com `t`. |
| Sprout | Blindado | O pool original, lançado em 28 out 2016. |
| Sapling | Blindado | Introduzido em 28 out 2018. Os endereços começam com `zs`. |
| Orchard | Blindado | Ativado em 31 mai 2022 com NU5. Apenas para gastos após Ironwood. |
| Ironwood | Blindado | Ativado em 28 jul 2026 com NU6.3. É para lá que vai o novo valor blindado. |

Raramente você escolhe um pool por conta própria. Um **endereço unificado** (`u1...`) reúne vários receptores, e sua carteira escolhe o pool adequado para cada pagamento.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Fig 1: Os três pools blindados (Sprout, Sapling e Orchard) até 29 out 2025, antes da ativação de Ironwood

## Os pools

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood foi ativado em 28 jul 2026, no bloco 3.428.143, como parte da atualização da rede NU6.3.

Ele existe porque uma vulnerabilidade foi encontrada no sistema de provas de Orchard em mai 2026. Não há evidências de que ela tenha sido explorada, mas a falha significava que as provas, por si só, não podiam demonstrar que a oferta blindada estava correta. Em vez de corrigir o problema no próprio pool, a rede criou um pool novo com um circuito corrigido e transferiu o valor por uma catraca que contabiliza publicamente cada moeda. Essa contabilidade restaura a garantia de que a oferta blindada tem cobertura integral.

Ironwood reutiliza o modelo de Action de Orchard e as provas Halo 2, então funciona da mesma forma no uso diário. Há duas novidades:

- As transações usam o formato v6.
- As notes de Ironwood são **recuperáveis em caso de computação quântica** segundo [ZIP 2005](https://zips.z.cash/zip-2005): o registro on-chain de uma moeda continua recuperável caso um computador quântico futuro quebre a criptografia atual. Esse é um caminho de recuperação, não uma resistência quântica, e não se aplica aos pools mais antigos.

Você não precisa de um endereço novo. Consulte [Ironwood](/zcash-tech/ironwood) para saber mais sobre a atualização.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Fig 2: O pool Orchard até 29 out 2025, antes da ativação de Ironwood

Orchard foi ativado em 31 mai 2022 com a atualização da rede NU5. Ele introduziu um protocolo blindado [](/zcash-tech/orchard) sem configuração confiável, baseado em **Actions** em vez de entradas e saídas blindadas separadas, e tornou-se o principal pool usado por endereços unificados.

Desde a ativação de Ironwood, **Orchard é apenas para gastos**. Nenhum valor novo pode entrar nele. Os fundos que já estão lá ainda podem ser gastos e são transferidos para Ironwood pela catraca. As carteiras cuidam dessa movimentação e, na maioria delas, você pode controlar o ritmo. Cada transferência para fora de Orchard mostra seu valor na blockchain, então a forma como a carteira divide e programa as transferências afeta a privacidade.

Se você tem fundos em Orchard, consulte [Ironwood](/zcash-tech/ironwood) para entender o que a migração significa na prática.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Fig 3: O pool Sapling até 29 out 2025, antes da ativação de Ironwood

[Sapling](https://z.cash/upgrade/sapling) foi introduzido em 28 out 2018. Ele tornou as transações blindadas rápidas o suficiente para o uso comum, enquanto as transações Sprout eram lentas e pesadas de criar.

O que Sapling trouxe:

- Criação muito mais rápida de transações blindadas.
- Chaves de visualização, para que você possa mostrar atividades de entrada e saída sem expor sua chave de gastos.
- Chaves separadas que permitem que carteiras de hardware assinem transações blindadas.

Os endereços Sapling começam com `zs`. Sapling não é afetado pelo fato de Orchard ser apenas para gastos: ele ainda aceita fundos e tem suporte em carteiras blindadas.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Fig 4: O pool Sprout até 29 out 2025, antes da ativação de Ironwood

Sprout foi o primeiro protocolo de privacidade de conhecimento zero aberto e sem permissão. Foi lançado em 28 out 2016, e seus endereços começam com `zc`. O nome destacava que o software era novo e ainda estava em desenvolvimento.

Sprout também foi o pool usado durante o [período inicial de mineração](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), que influenciou a distribuição inicial de ZEC.

Com o crescimento do uso blindado, Sprout mostrou ser lento e limitado em privacidade e escalabilidade, o que levou à atualização Sapling. Se você ainda tem fundos em Sprout, transfira-os para um pool mais recente usando uma carteira compatível.

<h3 id="transparent" class="text-3xl font-bold my-4">Transparent</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Fig 5: O pool Transparent até 29 out 2025, antes da ativação de Ironwood

O pool transparente não é privado. Seus endereços começam com `t`, e as transações funcionam como as do Bitcoin: há suporte a assinaturas múltiplas, os endereços são públicos e cada remetente, destinatário e valor fica visível na blockchain.

Muitas corretoras centralizadas usam endereços transparentes para depósitos e saques de ZEC, então qualquer pagamento que passe por um desses endereços é público nesse lado. Criar transações blindadas exige mais computação do que criar transações transparentes, por isso alguns serviços ainda escolhem endereços transparentes.

## Movimentação de valor entre pools

| Movimentação | Nome | Privacidade |
| --- | --- | --- |
| De um pool blindado para outro | z para z | A mais privada. O remetente, o destinatário e o valor permanecem ocultos. |
| De um pool blindado para um transparente | Desblindagem | O valor e o destinatário transparente ficam visíveis on-chain. |
| De um pool transparente para um blindado | Blindagem | O lado transparente fica visível, assim como o valor transferido. |
| De um pool transparente para outro | t para t | Totalmente pública. |

Para ter forte privacidade, mantenha os fundos em um pool blindado e envie de um pool blindado para outro sempre que puder.

## Orchard para Ironwood

Orchard está fechado para novos depósitos, e o valor que já estava nele é transferido para Ironwood pela catraca. Você pode acompanhar os totais em [ironwood.live](https://ironwood.live/).

O que isso significa para você:

1. **As novas atividades blindadas** vão automaticamente para Ironwood. Você não precisa fazer nada.
2. **Os fundos existentes em Orchard** precisam ser migrados. As carteiras compatíveis com Ironwood fazem isso por você, geralmente em etapas.
3. **Sapling não é afetado.** Apenas Orchard foi fechado.
4. **A catraca contabiliza cada transferência**, o que demonstra que nenhuma moeda foi criada durante o processo.

> **Uma ressalva sobre privacidade.** A catraca publica o *valor* transferido entre pools, junto com a altura do bloco. O remetente e o destinatário permanecem ocultos, mas um valor incomum pode ser associado a você. Por isso, as carteiras fazem a migração em etapas, usando valores padrão em vez de transferir o saldo todo de uma vez, de forma identificável. Deixe sua carteira definir o ritmo e considere usar Tor ou uma VPN para que seu endereço IP não seja associado aos valores que você transfere.

Consulte [A catraca](/zcash-tech/the-turnstile) para saber como funciona a contabilidade.

## Erros comuns

- **Enviar de um endereço t para outro endereço t.** É totalmente público. Faça a blindagem dos fundos primeiro.
- **Achar que Orchard ainda aceita fundos.** Ele é apenas para gastos desde 28 jul 2026. O valor pode sair, mas nada novo pode entrar.
- **Confundir Sapling com endereços unificados.** Os endereços Sapling começam com `zs`. Os endereços unificados começam com `u1` e reúnem vários receptores, então o pool que recebe seu pagamento depende dos receptores incluídos no endereço.
- **Deixar fundos em Sprout.** Transfira-os para um pool mais recente.
- **Esperar que uma migração seja invisível.** O valor transferido pela catraca é público, embora o remetente e o destinatário não sejam.
- **Achar que a blindagem é totalmente privada.** O ato de blindar fica visível on-chain. O que acontece depois dentro do pool blindado não fica.

## Páginas relacionadas

- [Ironwood](/zcash-tech/ironwood): a atualização que criou o pool mais recente
- [A catraca](/zcash-tech/the-turnstile): como é auditada a movimentação de valor entre pools
- [Carteiras](/using-zcash/wallets): quais carteiras têm suporte a quais pools
- [Transações](/using-zcash/transactions): como enviar transações blindadas
- [Como comprar ZEC](/using-zcash/buying-zec): como adquirir ZEC antes de usá-lo nos pools
- [zk-SNARKs](/zcash-tech/zk-snarks): a criptografia por trás dos pools blindados
- [Zcash Fundamentos](/start-here/what-is-zec-and-zcash): contexto sobre a privacidade do Zcash
