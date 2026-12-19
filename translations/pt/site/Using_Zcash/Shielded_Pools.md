<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Pools de valor

## TL;DR

- Zcash tem **cinco pools de valor**: Transparent, Sprout, Sapling, Orchard e Ironwood.
- **Ironwood** é o pool protegido mais recente. Foi ativado com NU6.3 em 28 July 2026 no bloco 3,428,143, e o novo valor protegido vai para ele.
- **Orchard** é **somente para gastos**: nenhum valor novo pode entrar nele, e os fundos que já estão lá podem ser gastos e migrados para Ironwood.
- **Sapling** (endereços que começam com `zs`) ainda é aceito e amplamente compatível.
- **Sprout** é o pool protegido original, de 2016. As carteiras mais recentes se concentram em Sapling e Ironwood.
- Os endereços **Transparent** (`t...`) funcionam como os do Bitcoin: tudo é público.
- A movimentação de valor entre pools é pública e contabilizada pela catraca. Os pagamentos mais privados permanecem dentro de um pool protegido.

## O que é um pool de valor?

Zcash mantém fundos em sistemas contábeis separados chamados **pools de valor**. Cada pool tem suas próprias regras criptográficas e propriedades de privacidade. O protocolo acompanha o valor existente em cada pool e verifica todas as movimentações entre eles, para que um bug em um pool não possa criar moedas em outro.

| Pool | Privacidade | Observações |
| --- | --- | --- |
| Transparent | Nenhuma | Público, como o Bitcoin. Os endereços começam com `t`. |
| Sprout | Protegida | O pool original, lançado em 28 October 2016. |
| Sapling | Protegida | Introduzido em 28 October 2018. Os endereços começam com `zs`. |
| Orchard | Protegida | Ativado em 31 May 2022 com NU5. Somente para gastos após Ironwood. |
| Ironwood | Protegida | Ativado em 28 July 2026 com NU6.3. É para onde vai o novo valor protegido. |

Você raramente escolhe um pool por conta própria. Um **endereço unificado** (`u1...`) reúne vários receptores, e sua carteira escolhe o pool adequado para cada pagamento.

![imagem1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Fig 1: Os três pools protegidos (Sprout, Sapling e Orchard) até 29 October 2025, antes da ativação de Ironwood

## Os pools

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood foi ativado em 28 July 2026 no bloco 3,428,143 como parte da atualização de rede NU6.3.

Ele existe porque uma vulnerabilidade foi encontrada no sistema de provas de Orchard em May 2026. Não há evidências de que ela tenha sido explorada, mas a falha significava que as provas, por si só, não podiam demonstrar que a oferta protegida estava íntegra. Em vez de corrigir o pool existente, a rede criou um novo pool com um circuito corrigido e transferiu o valor por uma catraca que contabiliza publicamente cada moeda. Essa contabilização restabelece a garantia de que a oferta protegida tem cobertura total.

Ironwood reutiliza o modelo Action de Orchard e as provas Halo 2, por isso funciona da mesma forma no uso diário. Há duas novidades:

- As transações usam o formato v6.
- As notas de Ironwood são **recuperáveis após um ataque quântico** sob [ZIP 2005](https://zips.z.cash/zip-2005): o registro de uma moeda na blockchain continua recuperável se um computador quântico futuro quebrar a criptografia atual. Esse é um caminho de recuperação, não uma resistência quântica, e não se aplica aos pools mais antigos.

Você não precisa de um endereço novo. Consulte [Ironwood](/zcash-tech/ironwood) para saber sobre a atualização em si.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![imagem2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Fig 2: O pool Orchard até 29 October 2025, antes da ativação de Ironwood

Orchard foi ativado em 31 May 2022 com a atualização de rede NU5. Ele introduziu um protocolo protegido sem configuração confiável, baseado em **Actions** em vez de entradas e saídas protegidas separadas, e tornou-se o principal pool usado por endereços unificados.

Desde a ativação de Ironwood, **Orchard é somente para gastos**. Nenhum valor novo pode entrar nele. Os fundos que já estão lá ainda podem ser gastos e passam para Ironwood pela catraca. As carteiras cuidam dessa movimentação, e a maioria permite controlar o ritmo. Cada movimentação para fora de Orchard exibe seu valor na blockchain; portanto, a forma como uma carteira divide e programa as movimentações é importante para a privacidade.

Se você tem fundos em Orchard, consulte [Ironwood](/zcash-tech/ironwood) para saber o que a migração significa na prática.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Fig 3: O pool Sapling até 29 October 2025, antes da ativação de Ironwood

[Sapling](https://z.cash/upgrade/sapling) foi introduzido em 28 October 2018. Ele tornou as transações protegidas rápidas o bastante para o uso cotidiano, enquanto as transações Sprout eram lentas e exigiam muito trabalho para serem criadas.

O que Sapling acrescentou:

- Criação muito mais rápida de transações protegidas.
- Chaves de visualização, para que você possa mostrar a atividade de entrada e saída sem expor sua chave de gasto.
- Chaves separadas que permitem que carteiras de hardware assinem transações protegidas.

Os endereços Sapling começam com `zs`. Sapling não é afetado pelo fato de Orchard ser somente para gastos: ele ainda aceita fundos, e as carteiras protegidas são compatíveis com ele.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![imagem 4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Fig 4: O pool Sprout até 29 October 2025, antes da ativação de Ironwood

Sprout foi o primeiro protocolo aberto e sem permissão de privacidade com conhecimento zero. Foi lançado em 28 October 2016, e seus endereços começam com `zc`. O nome ressaltava que o software era novo e ainda estava em desenvolvimento.

Sprout também foi o pool usado durante [período de mineração com início lento](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), que moldou a forma como ZEC foi distribuído inicialmente.

Com o crescimento do uso protegido, Sprout mostrou-se lento e limitado em termos de privacidade e escalabilidade, o que levou à atualização Sapling. Se você ainda tem fundos em Sprout, transfira-os para um pool mais recente usando uma carteira compatível.

<h3 id="transparent" class="text-3xl font-bold my-4">Transparent</h3>

![imagem5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Fig 5: O pool Transparent até 29 October 2025, antes da ativação de Ironwood

O pool Transparent não é privado. Seus endereços começam com `t`, e as transações funcionam como as do Bitcoin: compatibilidade com múltiplas assinaturas, endereços públicos e todos os remetentes, destinatários e valores visíveis na blockchain.

Muitas corretoras centralizadas usam endereços Transparent para depósitos e saques de ZEC, então um pagamento que envolva um desses endereços é público nesse lado. A criação de transações protegidas exige mais computação do que a de transações Transparent, e é por isso que alguns serviços ainda escolhem endereços Transparent.
## Movimentação de valor entre pools

| Movimentação | Nome | Privacidade |
| --- | --- | --- |
| De protegido para protegido | z para z | A opção mais privada. O remetente, o destinatário e o valor permanecem ocultos. |
| De protegido para transparente | Desproteção | O valor e o destinatário transparente ficam visíveis na blockchain. |
| De transparente para protegido | Proteção | O lado transparente fica visível, assim como o valor movimentado. |
| De transparente para transparente | t para t | Totalmente público. |

Para ter mais privacidade, mantenha os fundos em um pool protegido e, sempre que possível, envie de protegido para protegido.

## Orchard para Ironwood

Orchard está fechado para novos depósitos, e o valor que já estava nele é transferido para Ironwood pela catraca. Você pode acompanhar os totais em [ironwood.live](https://ironwood.live/).

O que isso significa para você:

1. **Novas atividades protegidas** são direcionadas automaticamente para Ironwood. Você não precisa fazer nada.
2. **Os fundos existentes em Orchard** precisam migrar. As carteiras compatíveis com Ironwood fazem isso por você, geralmente em etapas.
3. **Sapling não é afetado.** Apenas Orchard foi fechado.
4. **A catraca contabiliza cada passagem**, o que demonstra que nenhuma moeda foi criada ao longo do processo.

> **Uma ressalva de privacidade.** A catraca publica o *valor* que passa entre pools, junto com a altura do bloco. O remetente e o destinatário permanecem ocultos, mas um valor distinto pode ser associado a você. Por isso, as carteiras fazem a migração em etapas, usando denominações padrão em vez de transferir o saldo inteiro de uma só vez, de forma reconhecível. Deixe sua carteira definir o ritmo e considere usar Tor ou uma VPN para que seu endereço IP não fique associado aos valores que você movimenta.

Consulte [A Catraca](/zcash-tech/the-turnstile) para saber como funciona a contabilização.

## Erros comuns

- **Enviar de um endereço t para outro endereço t.** É totalmente público. Proteja os fundos primeiro.
- **Supor que Orchard ainda aceita fundos.** Desde 28 July 2026, ele permite apenas gastos. O valor pode sair, mas nada novo pode entrar.
- **Confundir Sapling com endereços unificados.** Os endereços Sapling começam com `zs`. Os endereços unificados começam com `u1` e agrupam vários destinatários; por isso, o pool em que seu pagamento chega depende dos destinatários incluídos no endereço.
- **Deixar fundos em Sprout.** Transfira-os para um pool mais recente.
- **Esperar que uma migração seja invisível.** O valor que passa pela catraca é público, embora o remetente e o destinatário não sejam.
- **Supor que a proteção é totalmente privada.** O ato de proteger é visível na blockchain. O que acontece depois dentro do pool protegido não é.
## Páginas relacionadas

- [Ironwood](/zcash-tech/ironwood): a atualização que criou o pool mais recente
- [A Catraca](/zcash-tech/the-turnstile): como é auditado o valor que se move entre pools
- [Carteiras](/using-zcash/wallets): quais carteiras oferecem suporte a quais pools
- [Transações](/using-zcash/transactions): como enviar transações blindadas
- [Comprar ZEC](/using-zcash/buying-zec): adquirir ZEC antes de usá-lo em pools
- [zk-SNARKs](/zcash-tech/zk-snarks): a criptografia por trás dos pools blindados
- [Fundamentos do Zcash](/start-here/what-is-zec-and-zcash): contexto sobre a privacidade de Zcash