<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Votação protegida de detentores de moedas

> Em agosto de 2026, Zcash realizou uma consulta entre detentores de moedas na qual as cédulas permaneceram criptografadas e apenas os totais finais foram revelados, usando um protocolo de votação protegida desenvolvido por Valar Group.

O que você aprenderá: como uma votação pode ser ponderada de acordo com a quantidade de ZEC que você possui, permanecer privada e ainda assim ser contabilizada corretamente, sem que ninguém descubra como você votou ou quanto possui.

A votação protegida de detentores de moedas permite que detentores de Zcash votem em questões do ecossistema usando seus ZEC protegidos. Ninguém descobre em que cada indivíduo votou nem quanto ZEC possui, mas qualquer pessoa pode auditar se os totais estão corretos. Ela funciona em uma cadeia de votação dedicada, desenvolvida por Valar Group, separada da mainnet de Zcash, para que seus fundos reais nunca sejam movimentados. Para saber como Zcash toma decisões de forma mais ampla, consulte [Visão geral do financiamento e da governança da Zcash](/zcash-community/zcash-governance). Esta página trata apenas do protocolo criptográfico de votação.

É novo em Zcash? Comece por [O que são ZEC e Zcash](/start-here/what-is-zec-and-zcash), [Pools protegidos](/using-zcash/shielded-pools) e [zk-SNARKs](/zcash-tech/zk-snarks) e depois volte aqui.

![Fluxo de votação protegida: um eleitor comprova seu saldo de Ironwood em um snapshot, envia uma cédula criptografada dividida em partes, que são contabilizadas homomorficamente e, em seguida, descriptografadas por limiar para revelar apenas os totais](/content-images/shielded-voting-flow.webp)

## Em resumo

<FaqGlance items='[{"label":"What it is","text":"A private, stake-weighted poll of shielded ZEC holders"},{"label":"Weight","text":"One Ironwood ZEC at the snapshot block equals one vote"},{"label":"Built by","text":"Valar Group, on a separate voting chain"},{"label":"NU7 poll","text":"NU7 scope poll, results published in September 2026"}]' />

## Resultados da consulta de NU7

A consulta de NU7 foi encerrada em 14 de setembro de 2026. De acordo com [CoinDesk](https://www.coindesk.com/tech/2026/09/16/zcash-holders-overwhelmingly-back-faster-transactions-and-bitcoin-style-halvings), cerca de 2.4 milhões de ZEC participaram, aproximadamente dois terços dos 3.6 milhões de ZEC elegíveis no momento do snapshot. Esse valor está bem acima do quórum de 1,000,000 ZEC.

| Pergunta | Resultado |
|---|---|
| Tempo de bloco | 99.9% apoiaram a redução de 75 para 25 segundos |
| Halvings | 98.9% votaram por manter os halvings no estilo do Bitcoin, em vez de uma curva de emissão mais gradual |
| Reemissão de taxas (Mecanismo de Sustentabilidade da Rede) | 96.6% votaram por adiar a reemissão das taxas coletadas até fevereiro de 2031 |
| Cronograma de NU7 | Cerca de 99.3% votaram por lançar NU7 o mais rápido possível, descartando qualquer funcionalidade que não estivesse pronta até o prazo de 30 de setembro |
| Sprout | Os eleitores apoiaram a desativação das transações Sprout (nenhuma porcentagem foi informada) |

[Descriptografar](https://decrypt.co/378460/zcash-closes-on-1400-after-coinholders-vote-to-keep-bitcoin-style-halvings) relata os mesmos resultados e observa que os painéis consultivos preferiam que a reemissão de taxas começasse mais cedo. NU7 foi ativada em 6 de novembro de 2026, com blocos-alvo de 25 segundos e uma divisão das taxas de transação que alimenta uma reserva a partir de aproximadamente fevereiro de 2031 ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)). Consulte [NU7](/start-here/network-upgrades) para saber mais sobre a própria atualização.

## Por que a votação privada é difícil

Uma boa votação entre detentores de moedas exige quatro coisas ao mesmo tempo, e as maneiras mais óbvias de obtê-las entram em conflito.

1. Ponderar pela participação, para que possuir mais ZEC tenha mais peso.
2. Privacidade da escolha, para que ninguém descubra em que você votou.
3. Privacidade do saldo, para que ninguém descubra quanto ZEC você possui.
4. Uma contagem correta e auditável, que qualquer pessoa possa verificar.

Para ponderar pela participação, parece ser necessário conhecer o saldo de todos. Para contar as cédulas, parece ser necessário abri-las. Fazer qualquer uma dessas coisas da maneira ingênua expõe exatamente as informações privadas que um [pool blindado](/using-zcash/shielded-pools) existe para proteger, e votações anteriores entre detentores de moedas expuseram informações sobre saldos por esse motivo. A votação protegida resolve essa tensão com as mesmas ferramentas que viabilizam pagamentos protegidos: [provas de conhecimento zero](/zcash-tech/zk-snarks), nullifiers e criptografia.
## A intuição: uma urna que faz a própria contagem

> Um torniquete permite contar o que passa por um cofre bancário sem olhar lá dentro. Uma urna blindada vai um passo além: soma votos lacrados sem nunca abri-los.

Imagine uma urna com três poderes incomuns. Ela pode somar um envelope lacrado a um total em andamento sem abri-lo. Mais tarde, um grupo de autoridades, sem que nenhuma delas detenha a chave sozinha, revela apenas os totais finais. E, antes de poder depositar um envelope, você prova discretamente que detinha ZEC em um momento fixo no passado e que ainda não votou, sem mostrar quais moedas são suas. Tudo o que vem abaixo descreve como essa urna é de fato construída.

## Elegibilidade e o snapshot

Uma rodada de votação define uma altura de snapshot, um único bloco da mainnet Zcash, e seu peso é o saldo blindado disponível no pool [Ironwood](/zcash-tech/ironwood) nesse bloco. A regra é simplesmente: cada Ironwood ZEC no snapshot equivale a um voto. Para a enquete sobre o escopo de NU7, o snapshot foi o bloco 3,459,350 da mainnet, por volta de August 24, 2026 às 19:00 UTC, com a votação aberta até September 14, 2026 às 19:00 UTC. Apenas fundos blindados disponíveis contam, então o ZEC transparente não participa.

1. Seus fundos nunca se movem nem ficam bloqueados. A elegibilidade é definida no snapshot, então você pode gastar ou mover ZEC imediatamente depois, sem afetar seu voto.
2. Não há etapa de registro. Basta uma altura de snapshot, o que mantém o processo simples e evita revelar quem pretende votar.

## Provando seu saldo sem revelá-lo

Ao votar, sua carteira produz uma prova de conhecimento zero de que, no snapshot, você controlava alguma nota blindada não gasta ZEC. Ela comprova à estrutura privada de contagem que o saldo é válido e qual é seu valor, mas não revela notas nem gera uma transação na mainnet Zcash.

Essa prova cria um crédito de votação na cadeia de votação igual ao seu saldo no snapshot, pertencente a uma nova chave de votação que sua carteira gera apenas para esta rodada. Como a chave é nova e não está vinculada aos seus endereços Zcash, nada na cadeia de votação pode ser associado às suas notas reais. Por construção, sua identidade na cadeia e sua cédula são desvinculadas.
## Prevenindo a votação dupla, de forma privada

Para impedir que alguém vote duas vezes com as mesmas moedas, o sistema precisa confirmar que as notas que compõem seu saldo não haviam sido gastas no snapshot. Na mainnet, isso é feito revelando o nullifier de uma nota, seu marcador exclusivo de gasto, que os nós completos verificam para detectar reutilizações. Mas revelar seu nullifier aqui vincularia seu voto diretamente às suas notas.

![Prevenção privada de voto duplo: em vez de revelar um nullificador, a carteira usa Recuperação Privada de Informação para buscar material de prova enquanto oculta qual nullificador consultou e, em seguida, prova que a nota não foi gasta](/content-images/shielded-voting-pir.webp)

Assim, o protocolo prova o contrário de forma privada. Ele cria uma lista de todos os nullifiers já usados no momento do snapshot, e sua carteira prova em conhecimento zero que o nullifier da sua nota não está nessa lista, mostrando que a nota não foi gasta sem revelar de qual nota se trata.

Resta um problema. Buscar de um servidor o trecho necessário dessa lista revelaria seu nullifier ao servidor, e a lista completa é grande. [Recuperação Privada de Informação](/zcash-tech/private-information-retrieval) (PIR) resolve os dois problemas: sua carteira busca exatamente os dados de que precisa, ocultando criptograficamente quais dados solicitou. O resultado é verificado em relação a um resumo publicado da lista de nullifiers, para que um servidor desonesto não possa forjar um resultado falso.

## Depositando um voto criptografado

Para cada pergunta, sua carteira faz três coisas.

1. Ela criptografa o peso do seu voto para o comitê de apuração usando criptografia homomórfica, um tipo de criptografia cujos textos cifrados podem ser somados sem serem decifrados. É isso que permite à urna totalizar votos que não consegue ler.
2. Ela divide seu voto em 16 partes separadas, para que até mesmo um comitê totalmente conivente tenha dificuldade para reconstituir quanto qualquer pessoa votou.
3. Ela envia essas partes em horários aleatórios, por meio de vários servidores, para que um observador não consiga deduzir, pela hora de chegada, que as partes pertencem ao mesmo eleitor.

Cada parte traz sua própria prova de conhecimento zero de que é uma parte legítima de um voto válido, para que ninguém possa acrescentar votos sem respaldo. As partes verificadas são somadas homomorficamente ao total acumulado criptografado da resposta escolhida.

## Apurando os votos sem abrir nenhum voto

A apuração é realizada por uma autoridade eleitoral distribuída: pelo menos 10 validadores da cadeia de votação, nenhum dos quais pode decifrar nada individualmente. No início de uma rodada, eles realizam em conjunto uma cerimônia de geração de chaves que produz uma chave de criptografia cuja chave de decifragem correspondente é dividida entre todos eles e nunca reunida em um só lugar.

> Nenhum funcionário detém a chave sozinho. A urna só abre quando dois terços deles juntam suas chaves, e, mesmo assim, ela revela apenas os totais.

Quando a rodada se encerra, os totais criptografados já existem, graças à soma homomórfica descrita acima. Cada validador publica uma decifragem parcial, acompanhada de uma prova de que a decifragem foi feita corretamente. Quando pelo menos dois terços tiverem contribuído, suas partes são combinadas para formar a contagem final em texto claro de cada pergunta, e nada mais é decifrado. Qualquer nó completo pode então verificar a prova combinada de correção, para que o público possa verificar a apuração sem confiar nos validadores.
## Quem o executa e o que não pode fazer

O design separa duas funções para que nenhum grupo tenha poder demais.

![Separação de poderes: uma multisig de coordenadores determina quais perguntas são exibidas, mas não pode ver os votos, enquanto um conjunto de validadores faz a contagem, mas não pode ler cédulas individuais nem falsificar a apuração](/content-images/shielded-voting-roles.webp)

A multisig de coordenação é um grupo 2-de-5 com representantes de Projeto Tachyon, [Fundação Zcash](/zcash-organizations/zcash-foundation), ZODL, [Shielded Labs](/zcash-organizations/shielded-labs) e Valar Group. Ela decide quais perguntas chegam à cadeia e atesta a chave de criptografia de cada rodada, mas não pode ver, alterar nem bloquear votos individuais. Qualquer pessoa que discorde das perguntas pode executar sua própria cadeia de votação, já que o software é aberto e não exige permissão.

Os validadores são os nós — pelo menos 10 — que detêm a chave de descriptografia dividida e realizam a descriptografia limiar. Eles não podem descriptografar cédulas individuais nem fabricar uma apuração falsa, porque cada descriptografia vem acompanhada de uma prova pública de correção.

## Para que serve o quórum

Os organizadores definem um limiar de participação: os resultados da consulta só são considerados representativos dos detentores de moedas se pelo menos 1,000,000 ZEC participar de pelo menos uma pergunta, incluindo abstenções. O quórum não decide nenhuma pergunta e não é aplicado a cada pergunta. É uma única verificação da consulta como um todo, de modo que um resultado só é levado a sério quando uma quantidade substancial de ZEC participa. Abaixo desse nível, o resultado não é considerado um sinal significativo.

## O que este protocolo não protege

Ter clareza sobre os limites faz parte da compreensão do design.

1. É um sinal, não uma decisão vinculante. Uma consulta aos detentores de moedas mede a opinião ponderada pela participação e alimenta o processo normal de Zcash — [processo de governança](/zcash-community/zcash-governance) — em vez de substituí-lo.
2. É ponderado por moedas, portanto a influência acompanha as posses. Uma menor fricção pode aumentar a participação, mas não altera a concentração de ZEC.
3. A agenda é definida pela multisig de coordenação, que escolhe quais perguntas aparecem. Ela não pode tocar nos votos, e qualquer pessoa pode executar uma cadeia concorrente, mas a definição da agenda continua sendo um ponto de influência.
4. A contagem exige que os validadores estejam on-line. Produzir a apuração exige a cooperação de pelo menos dois terços deles, portanto uma grande interrupção ou uma recusa coordenada pode atrasar o resultado.
5. A privacidade do saldo diante de conluio total é uma defesa em profundidade, não um teorema. Se todo o comitê reconstruísse a chave em segredo, a divisão da chave em partes e o envio temporizado seriam o que protegeria seu saldo, e os designers reconhecem que essas medidas são mais fracas diante de conluio. A análise sofisticada do tráfego é um risco residual.
6. Há mais componentes móveis do que no design antigo. Servidores PIR, servidores de envio, uma nova chave de votação e provas em várias etapas são, cada um, um ponto em que podem surgir bugs ou configurações incorretas. O sistema é de código aberto e algumas partes foram auditadas de forma independente, o que gerencia esse risco, mas não o elimina.

O que ele protege, de forma robusta e verificável, são as duas coisas mais importantes: seu voto não pode ser associado à sua identidade, e somente os totais finais são revelados.
## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Cadeia de votação | Uma blockchain separada, criada por Valar Group, que executa a votação; suas notas Zcash nunca são transferidas para ela |
| Altura do bloco de Snapsnapshot | O bloco da rede principal cujos saldos determinam o peso dos votos (bloco 3,459,350 para a consulta NU7) |
| Nulificador | Marcador único de gasto de uma nota; revelá-lo associaria uma cédula a uma nota, por isso a votação prova o não pertencimento |
| Recuperação Privada de Informação (PIR) | Obter dados de um servidor ocultando quais dados você solicitou |
| Criptografia homomórfica | Criptografia cujos textos cifrados podem ser somados sem serem decifrados |
| Multisig do coordenador | O grupo 2 de 5 que autoriza as perguntas e a chave da rodada, mas não pode ver nem alterar os votos |
| Autoridade eleitoral | Os 10 ou mais validadores que detêm conjuntamente a chave de descriptografia dividida e revelam apenas a contagem final |
| Descriptografia limiar | Recuperar um resultado somente quando um número suficiente de detentores de partes da chave — neste caso, dois terços — coopera |
| Quórum | A participação mínima de 1,000,000 ZEC para que a consulta seja considerada representativa |

## Perguntas frequentes

<FaqItem q="Do my coins move or get locked when I vote?">

Não. A elegibilidade é determinada no bloco de snapshot, então seu ZEC permanece onde está e pode ser gasto. A votação gera provas em uma cadeia separada, não uma transação Zcash.

</FaqItem>

<FaqItem q="Can anyone tell how I voted or how much I hold?">

Não. As cédulas são criptografadas e apenas os totais agregados são decifrados. Seu voto não pode ser associado à sua identidade, e seu saldo é dividido em 16 partes com liberação programada para protegê-lo até mesmo contra uma comissão conivente.

</FaqItem>

<FaqItem q="What stops someone voting twice, or voting with coins they do not have?">

Cada cédula inclui provas de conhecimento zero de que é respaldada por um saldo real e não gasto no snapshot, e uma prova de não pertencimento baseada em PIR mostra que a nota subjacente ainda não havia sido gasta, sem revelar qual nota é.

</FaqItem>

<FaqItem q="Who counts the votes?">

Um conjunto distribuído de pelo menos 10 validadores, nenhum dos quais consegue decifrar nada sozinho. Dois terços precisam cooperar para revelar os totais, e cada descriptografia vem acompanhada de uma prova pública de correção.

</FaqItem>

<FaqItem q="Is the result binding?">

É um indicador do sentimento dos detentores de moedas, ponderado pela participação. Ele informa a governança normal de Zcash, em vez de implementar uma mudança automaticamente.

</FaqItem>

<FaqItem q="Can I run or audit this myself?">

Sim. O software da cadeia de votação, os circuitos, o sistema PIR e um auditor da apuração são todos publicados por Valar Group para que qualquer pessoa possa inspecioná-los e executá-los.

</FaqItem>
## Verifique sua compreensão

**Se cada cédula é criptografada e cada eleitor é anônimo, como alguém pode ter certeza de que os totais publicados estão corretos e de que ninguém votou duas vezes?**

Três provas fazem esse trabalho. Cada cédula contém uma prova de conhecimento zero de que é respaldada por um saldo real no snapshot, então votos sem respaldo não são contabilizados. Uma prova de não pertencimento baseada em PIR demonstra que a nota por trás dela não foi gasta, impedindo votos duplicados sem revelar a nota. E, quando os validadores descriptografam os totais, cada um publica uma prova de correção, para que qualquer nó completo possa confirmar que os números finais foram descriptografados honestamente a partir das cédulas criptografadas.

## Recursos

- [Anúncio da votação dos detentores de moedas do NU7 (Valar Group e Project Tachyon)](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - a publicação no fórum que define o escopo da votação, a altura do snapshot e o cronograma
- [A cadeia de votação dos detentores de moedas: projeto técnico](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - a descrição do protocolo na qual esta página se baseia
- [Documentação sobre votação protegida do Valar Group](https://valargroup.gitbook.io/shielded-vote-docs) - a referência mantida para a cadeia de votação
- [Código de votação e auditorias do Valar Group (GitHub)](https://github.com/valargroup/vote-sdk) - a implementação de código aberto e suas auditorias

## Páginas relacionadas

- [Recuperação Privada de Informação](/zcash-tech/private-information-retrieval) - a técnica de prova de não pertencimento por trás da prevenção de votos duplos com preservação da privacidade
- [Ironwood](/zcash-tech/ironwood) - o pool protegido cujos saldos determinam o peso dos votos
- [zk-SNARKs](/zcash-tech/zk-snarks) - o sistema de provas por trás das provas de saldo e de elegibilidade
- [Pools protegidos](/using-zcash/shielded-pools) - o que é um saldo protegido e por que ele permanece oculto
- [Visão geral do financiamento e da governança da Zcash](/zcash-community/zcash-governance) - como esse sinal de opinião alimenta o processo decisório mais amplo de Zcash
- [Shielded Labs](/zcash-organizations/shielded-labs) - um dos cinco membros da multisig do coordenador