<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/zk_SNARKS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# zk-SNARKs

Uma zk-SNARK é uma prova curta de que uma afirmação é verdadeira. Qualquer pessoa pode verificá-la rapidamente, e ela não revela nada além de que a afirmação é válida. Zcash usa essas provas para que a rede possa verificar uma transação protegida sem saber quem a enviou, quem a recebeu ou quanto foi transferido.

## Em resumo

- **zk-SNARK** significa Argumento de Conhecimento Sucinto, Não Interativo e de Conhecimento Zero.
- Permite provar que você sabe algo sem revelar o que sabe. “Sucinto” significa que a prova é pequena e rápida de verificar.
- Em Zcash, a prova mostra que uma transação protegida é válida (as moedas existem, você pode gastá-las e os valores estão equilibrados) sem revelar os detalhes.
- Cada pool Zcash tem seu próprio sistema de provas. Sprout começou com BCTV14, e Sapling usa Groth16; ambos exigem uma configuração confiável. Orchard usa Halo 2, que não exige nenhuma.
- Um sistema de provas ainda pode conter erros. Em 2026, foi encontrada e corrigida uma restrição ausente no circuito Orchard; Orchard está limitado a gastos desde Ironwood (NU6.3).

---

## Visual / Analogia

### O Sudoku resolvido

Digamos que você afirme ter resolvido um Sudoku muito difícil. Você poderia mostrar a grade preenchida, mas então o verificador aprenderia sua solução e poderia copiá-la. Uma prova de conhecimento zero é como entregar ao verificador um recibo curto que o convence de que existe uma solução válida, enquanto a grade em si permanece oculta.

As provas reais são matemáticas, não feitas em papel, mas a ideia é a mesma. A rede Zcash é o verificador, e a “solução” são os dados privados da sua transação.

## O que a prova demonstra em uma transação Zcash

Quando você envia ZEC protegidos, sua carteira cria uma prova no seu dispositivo e a anexa à transação. Cada nó verifica a prova, que os convence de que:

- as moedas que você gasta existem no pool,
- você está autorizado a gastá-las,
- as mesmas moedas não são gastas duas vezes,
- os valores de entrada e saída estão equilibrados.

Os nós não aprendem nenhum dos detalhes subjacentes. A prova não é criptografia: o conteúdo de um pagamento, incluindo seu memorando, é criptografado separadamente para o destinatário.

## Prode sistemas por pool

| Pool | Prodo sistema | Configuração confiável |
|--|--|--|
| Sprout | BCTV14 no lançamento, Groth16 posteriormente | Sim, de uma cerimônia de 2016 |
| Sapling | Groth16 | Sim, de uma cerimônia multipartidária |
| Orchard | Halo 2 | Não |
| Ironwood | Usa o protocolo Orchard ([ZIP 258](https://zips.z.cash/zip-0258)) | Consulte a página [Pau-ferro](/zcash-tech/ironwood) |

Uma configuração confiável produz aleatoriedade secreta que precisa ser destruída. Se alguém a guardasse, poderia forjar provas, ou seja, criar moedas do nada. Isso não revelaria os dados privados de ninguém. Halo 2 eliminou essa dependência, que é o principal motivo pelo qual Orchard foi criado com base nele. Sprout é um pool legado; consulte [Sprout](/zcash-tech/sprout) e [Sapling](/zcash-tech/sapling) para ver os designs mais antigos.

### O que aconteceu em 2026

A ausência de uma configuração confiável não significa ausência de erros. Em maio de 2026, pesquisadores encontraram uma restrição ausente no circuito Orchard (CVE-2026-54496), que, em teoria, poderia permitir que um provador desonesto forjasse uma prova. [NU6.2](/zcash-tech/nu6-2) corrigiu o problema, e não há relatos de evidências de exploração. Mais tarde, [Ironwood (NU6.3)](/zcash-tech/ironwood) tornou Orchard limitado a gastos. Em julho de 2026, a zkSecurity publicou uma [auditoria do código fixo do Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/) (orchard 0.14.0 e halo2_gadgets 0.5.0), encomendada pela Fundação Tachyon. O relatório afirma que suas descobertas não afetam a segurança do protocolo Orchard implantado. A página [Halo](/zcash-tech/halo) apresenta a cronologia completa.
## Erros comuns

| Crença comum | O que acontece de fato |
|--|--|
| "Uma zk-SNARK torna privada toda transação Zcash." | A prova protege as transações blindadas. Uma transação que envolve um endereço transparente ainda revela essas partes. |
| "Todos os pools Zcash usam as mesmas provas." | Sprout começou com BCTV14, Sapling usa Groth16 e Orchard usa Halo 2. |
| "Sem uma configuração confiável, o sistema não pode ter bugs." | Isso remove apenas um risco. O bug de circuito de Orchard de 2026 mostra que os circuitos ainda podem ter falhas. |
| "A prova é o que oculta meu pagamento." | A prova demonstra a validade. O conteúdo do pagamento é ocultado pela criptografia e pelo projeto da nota. |
| "Uma prova de conhecimento zero pode ser revertida para recuperar os dados." | Ela é construída de modo a não revelar nada além da veracidade da afirmação. |

---

## Aprofundamento: como funcionam zk-SNARKs

As seções abaixo abordam a teoria por trás das provas. Você não precisa delas para usar Zcash.

### Proovas que podem ser verificadas rapidamente

Uma prova é uma afirmação acompanhada de uma sequência de passos que permite a qualquer pessoa confirmar que ela é verdadeira. A matemática funciona assim: qualquer pessoa pode verificar de forma independente que os ângulos de um triângulo somam 180 graus, desempenhando o papel de verificador. Na criptografia, tanto o provador quanto o verificador são algoritmos.

A ciência da computação chama de **provas NP** as provas que podem ser verificadas de forma eficiente. A ideia é que existe uma solução, e o provador a entrega para que o verificador a confira em tempo polinomial. Um sistema de provas desse tipo tem duas propriedades:

- **Completude:** uma afirmação verdadeira tem uma prova, e um provador honesto consegue fazer com que ela seja aceita.
- **Solidez:** uma afirmação falsa não tem prova. Nenhum provador desonesto consegue convencer o verificador de algo falso.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-np-proof.svg" alt="A prover sends a witness w for a claim x to a verifier, who runs a check and accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

### Interação e aleatoriedade

Em vez de ler uma única prova, o verificador pode conversar com o provador ao longo de várias rodadas. As perguntas do verificador são aleatórias, então o provador precisa ser capaz de responder corretamente a todas as perguntas possíveis. Com interação e aleatoriedade em conjunto, um verificador que executa apenas em tempo polinomial probabilístico pode ser convencido de afirmações que uma única prova NP não poderia estabelecer de forma eficiente.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-interactive-proof.svg" alt="A prover and a verifier exchange several rounds of answers and questions, then the verifier accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

| Tipo de afirmação | Significado | Uma prova NP | Prova interativa |
|--|--|--|--|
| NP | Existe uma solução | Sim | Sim |
| co-NP | Não existe solução | Não se acredita ser possível | Sim |
| #P | Contar quantas soluções existem | Não se acredita ser possível | Sim |
| PSPACE | Afirmações alternadas | Não se acredita ser possível | Sim |

### O que significa conhecimento zero

Um protocolo é de conhecimento zero se o verificador não aprende nada com a interação além do fato de que a afirmação é verdadeira. O que o verificador poderia calcular depois, já poderia calcular antes: as rodadas de mensagens não aumentaram seu poder.

Os criptógrafos formalizam isso com um **simulador**, um algoritmo que não conhece o segredo, mas ainda consegue produzir transcrições que parecem uma conversa real entre provador e verificador. As duas visões, real e simulada, são **computacionalmente indistinguíveis** se nenhum algoritmo eficiente que receba muitas amostras conseguir distingui-las melhor do que por adivinhação. Em outras palavras, a probabilidade de escolher a correta continua sendo 1/2, mais uma quantidade pequena demais para importar.

Os protocolos interativos são mais úteis quando há um único verificador, como um auditor fiscal em uma prova de conhecimento zero de impostos.

### O que é um SNARK?

Um **SNARK** é um argumento sucinto não interativo de conhecimento: uma prova curta de que uma afirmação é verdadeira, rápida de verificar e enviada em uma única mensagem do provador ao verificador, que então aceita ou rejeita. Um **zk-SNARK** acrescenta conhecimento zero, de modo que a prova não revela nada sobre os dados secretos.

Por exemplo, a afirmação "Eu conheço uma mensagem m tal que SHA256(m) é igual a um determinado valor" pode ser provada sem revelar m.

### De um cálculo a uma prova

Um SNARK começa transformando a afirmação em um problema de **polinômios**. Um polinômio é uma soma de termos compostos por constantes, variáveis e expoentes de variáveis, como 3x² + 8x + 17. O próprio cálculo é escrito como um **circuito aritmético**: um grafo acíclico direcionado em que cada nó realiza uma adição ou multiplicação, como um circuito booleano transporta bits em seus fios, mas com números em vez disso.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-arithmetic-circuit.svg" alt="An arithmetic circuit: inputs a and b feed an addition gate, whose output and input c feed a multiplication gate that outputs c times a plus b" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Neste exemplo, o provador quer convencer o verificador de que conhece valores para a, b e c que satisfazem o circuito.

1. **Compromissos.** O provador coloca todos os valores do circuito, privados e públicos, em um compromisso. Um compromisso oculta suas entradas usando uma função cuja saída não pode ser revertida. Uma função hash como SHA-256 é um exemplo do que um esquema de compromisso pode usar. O provador envia os compromissos ao verificador, que não consegue recuperar os valores originais a partir deles, e então demonstra conhecer o valor em cada nó.
2. **Não interação.** A transformação Fiat-Shamir elimina a troca de mensagens. O provador gera os desafios aleatórios que o verificador teria enviado executando uma função hash criptográfica, que atua como um oráculo aleatório. O provador pode então enviar uma única mensagem para o verificador conferir.
3. **Blocos de construção para circuitos gerais.** Um SNARK para qualquer circuito precisa de dois elementos. Um *esquema de compromisso funcional* permite que o provador assuma um compromisso com um polinômio usando uma string curta, que o verificador pode usar para confirmar avaliações declaradas desse polinômio. Um *oráculo interativo polinomial* permite que o verificador peça ao provador que abra os compromissos nos pontos que escolher e verifica se a identidade vale entre eles.

### Configuração

Um procedimento de configuração ajuda o verificador resumindo um circuito e produzindo parâmetros públicos. Há três tipos:

| Configuração | Como funciona | Exemplos |
|--|--|--|
| Configuração confiável por circuito | Executada uma vez para cada circuito. A aleatoriedade secreta (a string de referência comum) deve ser mantida em segredo e destruída. Se alguém a guardar, um provador desonesto poderá provar afirmações falsas. | [Groth16](https://eprint.iacr.org/2016/260) |
| Configuração confiável, mas universal | A configuração confiável é executada apenas uma vez e pode então ser usada para pré-processar muitos circuitos. | [Sonic](https://www.youtube.com/watch?v=oTRAg6Km1os), [Marlin](https://www.youtube.com/watch?v=bJDLf8KLdL0), [PLONK](https://eprint.iacr.org/2019/953) |
| Configuração transparente (sem configuração confiável) | O pré-processamento não usa nenhuma aleatoriedade secreta. | [ESCURO](https://eprint.iacr.org/2019/1229), [Halo](https://eprint.iacr.org/archive/2019/1021/20200218:011907), [STARK](https://www.youtube.com/watch?v=wFZ_YIetK1o) |

Groth16 tem provas muito curtas que podem ser verificadas rapidamente, mas requer uma configuração confiável. Os sistemas transparentes dispensam uma configuração confiável, ao custo de provas um pouco mais longas ou de um provador que pode levar mais tempo para ser executado.

SNARKs são úteis quando muitos verificadores precisam conferir a mesma prova, como em uma blockchain como Zcash: os nós validadores não precisam interagir com o provador em várias rodadas para cada prova.

## Como zk-SNARKs são usados em Zcash?

As provas de conhecimento zero impõem um comportamento honesto em um protocolo sem revelar nenhuma informação. Zcash é uma blockchain pública, então todos os nós precisam poder verificar as regras. As provas permitem que os nós verifiquem se uma transação privada segue as regras de consenso sem saber mais nada sobre ela.

[Vídeo explicativo](https://www.youtube.com/watch?v=Kx4cIkCY2EA): nesta palestra, Ariel Gabizon descreve a árvore de compromissos de notas de Zcash, a avaliação cega de polinômios e os desafios ocultos homomorficamente, além de como são implementados na rede.

Leia [Livro do Halo 2](https://zcash.github.io/halo2/index.html) para saber mais.

---

## Para aprender mais

- [Auditoria do Zcash: Orchard (zkSecurity, julho de 2026)](https://reports.zksecurity.xyz/reports/zcash-orchard/)
- [Bibliografia de Conhecimento Zero - a16z Crypto](https://a16zcrypto.com/zero-knowledge-canon/)
- [zkSNARKs com Hanh Huynh Huu](https://www.youtube.com/watch?v=zXF-BDohZjk)
- [Zcash: Halo 2 e SNARKs sem configurações confiáveis - Sean Bowe no Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Provas de conhecimento zero com Avi Wigderson - Numberphile](https://youtu.be/5ovdoxnfFVc)
- [Provas Interativas de Conhecimento Zero - artigo da Chainlink](https://blog.chain.link/interactive-zero-knowledge-proofs/)
- [Aula 1: Introdução e História das ZKP - zklearning.org](https://www.youtube.com/watch?v=uchjTIlPzFo)
- [Explicação Simples de Circuitos Aritméticos - Medium](https://medium.com/web3studio/simple-explanations-of-arithmetic-circuits-and-zero-knowledge-proofs-806e59a79785)
- [A escalabilidade é entediante, a privacidade está morta: provas de conhecimento zero, para que servem?](https://www.youtube.com/watch?v=AX7eAzfSB6w)

---

## Páginas relacionadas

- [Halo](/zcash-tech/halo) - o sistema de provas por trás de Orchard, sem configuração confiável
- [Pools blindados](/using-zcash/shielded-pools) - como os pools usam essas provas
- [Ironwood](/zcash-tech/ironwood) - por que Orchard agora serve apenas para gastos
- [Sapling](/zcash-tech/sapling) - o pool Groth16 e sua cerimônia de configuração
- [Segurança pós-quântica no Zcash](/zcash-tech/post-quantum-security) - como os riscos quânticos futuros se relacionam com a criptografia Zcash
- [Ativos Protegidos do Zcash](/zcash-tech/zcash-shielded-assets) - ativos propostos sobre o protocolo Orchard
- [Quem pode ver seu pagamento em Zcash?](/start-here/who-can-see-your-zcash-payment) - o que permanece público e o que a proteção oculta