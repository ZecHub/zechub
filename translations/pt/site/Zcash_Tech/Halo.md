<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Halo

Halo é uma forma de provar que um cálculo foi feito corretamente sem revelar os dados por trás dele e sem uma cerimônia secreta para configurar o sistema. Sean Bowe descobriu-o em Electric Coin Company, e sua implementação de produção, Halo 2, é o sistema de provas do pool blindado Orchard de Zcash.

## Em resumo

- Halo é um sistema de provas de conhecimento zero (zk-SNARK) que não precisa de uma configuração confiável e oferece suporte à recursão.
- Sean Bowe descobriu-o ([Artigo Halo](https://eprint.iacr.org/2019/1021.pdf)); Halo 2 é a implementação Rust.
- Zcash usa Halo 2 no pool Orchard, ativado com NU5 em May 31, 2022 (somente para gastos desde Ironwood, NU6.3).
- Código aberto sob [MIT e Apache 2.0](https://github.com/zcash/halo2#readme).

## O que aconteceu em 2026

Halo 2 teve seu primeiro incidente de segurança grave em 2026. Em May 29, pesquisadores encontraram uma falha de solidez no circuito Orchard: uma restrição ausente no componente que faz a multiplicação escalar de base variável (CVE-2026-54496). Em teoria, ela permitia que um provador desonesto forjasse uma prova aparentemente válida, o que poderia ter criado ou roubado valor dentro do pool Orchard. A falha existia desde que NU5 foi ativado em 2022. Não há evidências de que ela tenha sido explorada.

- **June 2:** uma bifurcação suave emergencial pausou as transações Orchard.
- **June 3:** [NU6.2](/zcash-tech/nu6-2) corrigiu o circuito (`halo2_gadgets` 0.5.0 e `orchard` 0.14.0) e reativou Orchard.
- **July 28:** [Ironwood (NU6.3)](/zcash-tech/ironwood) adicionou um novo pool, e Orchard passou a ser somente para gastos.

O comunicado publicado descreve uma restrição ausente em um componente do circuito. Também observa que o dano foi limitado pela catraca, que restringe quanto valor pode sair de um pool. Em julho de 2026, a zkSecurity publicou uma [auditoria do código corrigido](https://reports.zksecurity.xyz/reports/zcash-orchard/) (orchard 0.14.0 e halo2_gadgets 0.5.0), encomendada pela Tachyon Foundation, e seu relatório declara que suas conclusões não afetam a segurança do protocolo Orchard implantado.

## Por que Halo é importante

### Sem configuração confiável

Os pools Zcash anteriores usavam sistemas de provas (BCTV14 para Sprout, Groth16 para Sapling) que precisavam de uma cerimônia única para criar parâmetros públicos. Se o segredo por trás desses parâmetros, o “lixo tóxico”, fosse mantido, alguém poderia forjar provas. As cerimônias foram conduzidas com cuidado, mas ainda assim pediam que todos confiassem que o segredo havia sido destruído.

Halo elimina essa etapa. Não há cerimônia nem segredo, portanto não há nada a destruir nem risco de repetir o processo na próxima atualização.

### Recursão

A composição recursiva de provas significa que uma prova pode atestar outras provas, de modo que uma grande quantidade de trabalho verificado se reduz a uma pequena prova, rápida de verificar. Antes de Halo, isso exigia uma configuração confiável ou muita computação.

A técnica fundamental de Halo é a **amortização aninhada**: ela combina repetidamente várias instâncias de problemas difíceis ao longo de ciclos de curvas elípticas, para que as provas possam raciocinar sobre si mesmas com eficiência.

Uma forma de imaginá-la: cada novo selo certifica a pilha de selos abaixo dele, então basta verificar o último para confiar na pilha inteira.

## Como funciona Halo 2

Halo 2 transforma a ideia de Halo em uma biblioteca Rust prática, construída a partir de três partes:

1. **Um esquema de compromisso polinomial** (o argumento de produto interno). Ele permite que um provador se comprometa com um polinômio usando um valor curto e, mais tarde, prove o resultado da avaliação do polinômio em pontos escolhidos pelo verificador.
2. **Um sistema de provas no estilo PLONK.** Ele oferece aos projetistas bastante flexibilidade para criar implementações eficientes conforme as necessidades de uma aplicação.
3. **Um esquema de acumulação.** Cada nova prova é adicionada a um objeto chamado acumulador, e cada adição leva em conta o estado anterior. Verificar o acumulador atual verifica, por indução, todas as provas anteriores.

![Enigma do Halo: como provas repetidas se condensam em uma só](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Acumulação: cada nova prova é incorporada ao acumulador que contém todas as verificações anteriores](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Onde Halo é usado

**Zcash.** O pool blindado Orchard usa Halo 2. [Projeto Tachyon](/zcash-tech/project-tachyon) baseia-se em dados acompanhados de provas, uma técnica que a recursão de Halo tornou prática, para escalar a verificação.

**Outros projetos.** Halo 2 é código aberto sob MIT e Apache 2.0, então qualquer pessoa pode usá-lo como base. Em 2021, Electric Coin Company anunciou um acordo com a Protocol Labs, a Filecoin Foundation e a Ethereum Foundation para explorar pesquisa e desenvolvimento de Halo ([anúncio](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)). Esta página não lista quais projetos o utilizam atualmente.

## Erros comuns

| Crença comum | O que acontece de fato |
| --- | --- |
| "Halo é uma atualização futura pela qual Zcash está esperando." | Orchard funciona com Halo 2 desde NU5 em 2022. |
| "A falha de Orchard de 2026 era um defeito no próprio Halo." | O comunicado descreve uma restrição ausente em um componente do circuito Orchard. Ela foi corrigida em NU6.2, e não há evidências de que tenha sido explorada. |
| "Halo 2 e o artigo sobre Halo são a mesma coisa." | O artigo descreve a amortização aninhada. Halo 2 é a implementação Rust, com um esquema de acumulação e aritmética no estilo PLONK. |

## Páginas relacionadas

- [zk-SNARKs](/zcash-tech/zk-snarks): a tecnologia geral à qual Halo pertence
- [NU6.2](/zcash-tech/nu6-2) e [Ironwood](/zcash-tech/ironwood): a correção e o novo pool após a falha Orchard
- [A catraca](/zcash-tech/the-turnstile): como o valor se move entre pools sob auditoria
- [Projeto Tachyon](/zcash-tech/project-tachyon): trabalho de escalabilidade baseado em dados acompanhados de provas
- [Ativos protegidos do Zcash](/zcash-tech/zcash-shielded-assets): uma extensão de Orchard

## Para saber mais

- [Explicação técnica: Halo no Zcash](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)
- [Texto explicativo de Sean Bowe na Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Uma introdução a ZKP e Halo 2, Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Halo 2 com Daira e str4d, ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [Visão geral do PLONK](https://www.youtube.com/watch?v=P1JeN30RdwQ)

**Documentação**

- [O livro do Halo 2](https://zcash.github.io/halo2/)
- [Halo 2 no GitHub](https://github.com/zcash/halo2)
- [Recursos do Halo 2](https://github.com/mhchia/awesome-halo2)
- [Aviso de segurança GHSA-2x4w-pxqw-58v9](https://github.com/zcash/orchard/releases/tag/0.14.0), nas notas de lançamento do orchard 0.14.0
- [Auditoria do Zcash: Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/), zkSecurity, julho de 2026