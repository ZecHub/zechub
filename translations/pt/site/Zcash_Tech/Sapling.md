<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sapling

Sapling entrou em operação na rede principal de Zcash no bloco 419,200 (29 de outubro de 2018, 02:15 UTC).

> **Registro histórico.** Esta página descreve Sapling como era quando foi ativado em 29 de outubro de 2018. Atualizações posteriores da rede podem ter alterado essas regras. Para ver o estado atual, consulte [Atualizações da Rede](/start-here/network-upgrades).

Sapling foi a segunda grande atualização da rede Zcash, ativada no segundo aniversário de Zcash. Foi uma bifurcação rígida de consenso que reconstruiu a forma como as transações protegidas (privadas) são montadas. A implantação é definida por ZIP 205, as novas regras de assinatura de transações por ZIP 243, e ambas se baseiam em ZIP 200, o mecanismo de atualização da rede. Todos os detalhes estão na especificação Zcash Protocol. Electric Coin Company desenvolveu a atualização e lançou a primeira versão com suporte a ela, zcashd 2.0.0, em agosto de 2018. Na cadeia, a rede identifica as regras de Sapling por seu ID de ramificação de consenso.

## Em resumo

| | |
|---|---|
| **Ativação** | Bloco 419,200 da rede principal, 29 de outubro de 2018, 02:15 UTC |
| **Também chamada de** | Atualização de rede 2, segunda atualização de rede de Zcash |
| **Implantada por** | [ZIP 205](https://zips.z.cash/zip-0205), com [ZIP 243](https://zips.z.cash/zip-0243) para assinaturas de transações; lançada em zcashd 2.0.0 (agosto de 2018) |
| **ID da ramificação de consenso** | 76b809bb |
| **Principais mudanças** | Circuitos Spend e Output, endereços diversificados, chaves de visualização, geração de provas separada da assinatura |
| **Custo por transação protegida** | Alguns segundos e cerca de 40 MB de memória, segundo Electric Coin Company |
| **Configuração confiável** | Cerimônia multipartidária em duas fases (Powers of Tau, depois o MPC de Sapling) |

## Por que isso importa

Antes de Sapling, fazer um pagamento realmente privado significava esperar minutos enquanto o computador processava gigabytes de memória para gerar a prova. Isso era lento demais e exigia recursos demais para a maioria das pessoas, então muitos usuários, corretoras e lojas deixavam de usar transações protegidas e enviavam ZEC às claras. Sapling reduziu o trabalho a alguns segundos e cerca de 40 megabytes de memória. Essa única mudança tornou prático usar ZEC protegida no dia a dia, em celulares comuns e em carteiras de hardware.

## Analogia visual

Sprout era um mensageiro particular que atravessava o país a pé, levando cada carta — perfeitamente privado, mas lento e exaustivo. Sapling transformou o mesmo mensageiro em um ciclista com uma mochila leve: ainda privado, mas rápido o bastante para entregas do dia a dia. E as novas chaves de visualização são como dar a um auditor uma janela nítida para consultar o livro de registros do mensageiro, sem jamais entregar as chaves da carga.
## O que mudou

O ponto central de Sapling é uma maneira mais rápida de construir a prova de conhecimento zero que mantém privada uma transação protegida. O design original de Sprout usava um único circuito de geração de provas (o circuito JoinSplit), que era lento e consumia muita memória. Sapling o substituiu por dois circuitos criados para fins específicos, um circuito Spend e um circuito Output, descritos na Especificação do Zcash Protocolo. O resultado é uma grande redução de custo. De acordo com Electric Coin Company, uma transação protegida pode ser construída em apenas alguns segundos, usando cerca de 40 megabytes de memória. A referência anterior a Sapling Sprout era muito mais exigente: da ordem de minutos e vários gigabytes de memória (os valores do lado de Sprout são aproximados, e esta página não fornece uma fonte exata para eles).

![Custo de transação protegida: Sprout versus Sapling](/content-images/sapling-before-after-a045b0b48f.webp)

## Novas chaves

Sapling também introduziu um novo conjunto de endereços e chaves protegidos. Uma chave pode derivar muitos endereços diversificados, que são endereços de pagamento separados que um observador externo não consegue vincular uns aos outros. Sapling também adicionou chaves de visualização: uma chave de visualização completa ou de entrada permite compartilhar a capacidade de ver os detalhes das transações de uma carteira sem conceder a capacidade de gastar os fundos dela. Isso é útil para auditoria, contabilidade ou simplesmente para comprovar que um pagamento foi feito.

Uma mudança relacionada é que Sapling separou a tarefa de construir a prova da tarefa de assinar a transação. O dispositivo que constrói a prova de conhecimento zero não precisa mais ser o dispositivo que detém a autoridade para gastar. Essa dissociação permite que uma carteira de hardware mantenha sua chave de gasto isolada enquanto um dispositivo separado realiza o trabalho mais pesado de geração da prova.

![O dispositivo que gera a prova a entrega a um dispositivo de assinatura separado](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## A configuração confiável

Os circuitos de Sapling dependem de um conjunto de parâmetros públicos que precisavam ser gerados cuidadosamente. Se uma única parte os tivesse produzido sozinha e mantido os dados secretos restantes (o “lixo tóxico”), essa parte poderia ter forjado provas. Para evitar isso, os parâmetros foram gerados em uma cerimônia multiparticipante de duas fases. A Fase 1, chamada Powers of Tau, era independente dos circuitos, ou seja, não estava vinculada aos circuitos específicos de Sapling. A Fase 2, o MPC de Sapling, era específica dos circuitos. Cada fase permanece segura desde que pelo menos um participante tenha sido honesto e destruído seu lixo tóxico; portanto, a cerimônia só falha se todos os participantes conspirarem.
## Como foi ativado

Sapling veio depois de Overwinter, a atualização de junho de 2018 que preparou o mecanismo de atualização da rede. Electric Coin Company definiu a altura de ativação da mainnet em zcashd 2.0.0, lançada em agosto de 2018, e a rede passou a seguir as regras de Sapling quando o bloco 419,200 foi minerado. Na blockchain, esse momento é marcado pelo ID de ramificação do consenso Sapling.

![Linha do tempo do lançamento do Zcash até a ativação do Sapling](/content-images/sapling-timeline-6cad184c30.webp)

## Erros comuns

- **Presumir que os pagamentos protegidos sempre puderam ser usados.** Antes de Sapling, a construção de provas levava minutos e exigia gigabytes de memória, então a maioria dos usuários, exchanges e lojas ignorava completamente as transações protegidas.
- **Afirmar que os endereços de Sapling são iguais aos de Sprout.** Sapling introduziu seus próprios tipos de endereço e chave (além de endereços diversificados e chaves de visualização); as chaves de Sprout não são compatíveis com os endereços de Sapling.
- **Acreditar que a configuração confiável era “o segredo de uma empresa”.** Foi uma cerimônia multiparticipante: as provas só poderiam ser falsificadas se todos os participantes conspirassem.
- **Pensar que Sapling alterou a emissão ou os saldos.** Ele mudou a forma como as transações protegidas são construídas — nenhum valor de ZEC foi afetado.
- **Presumir que a geração de provas e a assinatura precisam ocorrer no mesmo dispositivo.** A separação de Sapling é justamente o que permite que as carteiras de hardware mantenham as chaves de gasto isoladas enquanto outro dispositivo gera as provas.


## O que veio depois

Duas atualizações posteriores alteraram os pools protegidos em torno de Sapling:

- **Canopy (18 de novembro de 2020)** impediu que novos valores entrassem no pool mais antigo de Sprout. Consulte [Canopy](/zcash-tech/canopy).
- **NU5 (31 de maio de 2022)** adicionou o pool Orchard, que não precisa de uma configuração confiável, e os Endereços Unificados, que podem conter receptores de Sapling e Orchard juntos. Consulte [NU5](/zcash-tech/nu5).

A página [Halo](/zcash-tech/halo) explica o sistema de provas por trás de Orchard.

## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Transação protegida | Uma transação privada de Zcash que oculta o remetente, o destinatário e o valor. |
| Sprout | O protocolo protegido original com o qual Zcash foi lançado, mais lento e mais pesado que Sapling. |
| Circuitos de gasto e saída | Os dois novos circuitos de geração de provas de Sapling que substituíram o circuito JoinSplit único de Sprout. |
| Endereço diversificado | Um entre muitos endereços de pagamento não vinculáveis que podem ser derivados de uma única chave. |
| Viewing Key | Uma chave que permite que alguém veja as transações de uma carteira sem poder gastar os fundos dela. |
| ID de ramificação do consenso | Um código curto que informa à rede quais regras de atualização uma transação segue. |
## Perguntas comuns

<FaqItem q="Did Sapling change how much ZEC I own?">

Não. Sapling mudou a forma como as transações protegidas são criadas, não a quantidade de ZEC que alguém possui nem a oferta total. Seu saldo não foi afetado.

</FaqItem>

<FaqItem q="Is my ZEC still private after Sapling?">

Sim, e são mais utilizáveis. Sapling manteve a forte privacidade das transações protegidas e fez com que fossem rápidas e baratas o suficiente para serem realmente usadas. Os fundos protegidos continuam ocultos da mesma forma.

</FaqItem>

<FaqItem q="Do I have to do anything?">

Você, como titular, não precisa fazer nada. Sapling foi uma atualização da rede adotada pelos softwares de carteiras e nós. As carteiras modernas já oferecem suporte a endereços Sapling.

</FaqItem>

<FaqItem q="What is the difference between Sprout and Sapling?">

Sprout foi o primeiro protocolo protegido e usava um único circuito de prova lento e que consumia muita memória. Sapling substituiu-o por circuitos Spend e Output mais rápidos, adicionou chaves de visualização e endereços diversificados e tornou as transações protegidas leves o suficiente para celulares e carteiras de hardware.

</FaqItem>

<FaqItem q="Why do some sources say October 28 and others October 29?">

A altura de ativação foi definida com antecedência para que a mudança ocorresse em 28 de outubro de 2018. O bloco que de fato acionou a mudança, o bloco 419,200, foi minerado nas primeiras horas de 29 de outubro UTC. Em muitos fusos horários locais, ainda era 28 de outubro. De qualquer forma, é o mesmo bloco e o mesmo momento.

</FaqItem>

<FaqItem q="What is a viewing key?">

Uma chave de visualização permite compartilhar acesso de leitura a uma carteira protegida. Alguém com uma chave de visualização completa ou de entrada pode ver os detalhes das transações da carteira, mas não pode gastar os fundos. Veja [Chaves de visualização](/zcash-tech/viewing-keys) para saber mais.

</FaqItem>

## Confira sua compreensão

**No Sprout, por que tantas pessoas evitavam transações protegidas e como Sapling resolveu esse problema?**

No Sprout, criar uma transação protegida levava minutos e usava gigabytes de memória, tornando-a lenta e pesada demais para a maioria dos usuários, exchanges e lojas. Sapling introduziu circuitos Spend e Output mais rápidos, que reduziram o trabalho a alguns segundos e cerca de 40 megabytes, tornando as transações protegidas práticas em celulares e carteiras de hardware do dia a dia.

## Recursos

- - [ZIP 205: Implantação da atualização da rede Sapling](https://zips.z.cash/zip-0205)
- - [ZIP 243: Validação de Assinatura de Transação para Sapling](https://zips.z.cash/zip-0243)
- - [Página da atualização Sapling do Zcash](https://z.cash/upgrade/sapling/)
- - [Electric Coin Company: anúncio do Sapling](https://electriccoin.co/blog/sapling/)
- - [Electric Coin Company: Anunciando o MPC do Sapling](https://electriccoin.co/blog/sapling-mpc/)

## Veja também

- - [Pools protegidos](/using-zcash/shielded-pools)
- - [Chaves de visualização](/zcash-tech/viewing-keys)
- - [zk-SNARKs](/zcash-tech/zk-snarks)
- - [Atualizações da Rede Zcash](/start-here/network-upgrades)
- - [Carteiras](/using-zcash/wallets)
- - [Electric Coin Company](/zcash-organizations/electric-coin-company)

## Páginas relacionadas

- [Chaves de visualização](./Viewing_Keys.md) — o recurso de compartilhamento para auditoria introduzido por Sapling
- [Sprout](./Sprout.md) — o protocolo protegido original substituído por Sapling
- [Blossom](./Blossom.md) — a próxima atualização da série (sincronização dos blocos, não criptografia)
- [zk_SNARKS](./zk_SNARKS.md) — a tecnologia de conhecimento zero por trás dos circuitos

---

Série: [Índice de atualizações da rede](/start-here/network-upgrades) · Anterior: [Overwinter](/zcash-tech/overwinter) · Próximo: [Blossom](/zcash-tech/blossom)