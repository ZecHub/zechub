# Zero to Zero Knowledge: Funções hash

**Série:** [Do Zero ao Conhecimento Zero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Esta série aborda os elementos básicos por trás dos protocolos que preservam a privacidade. A parte 1 trata da função hash, uma ferramenta básica da criptografia que as blockchains usam para vincular blocos, assumir compromissos com dados e derivar chaves. As páginas posteriores da série dependem das propriedades descritas aqui.

## O que uma função hash faz

Uma função hash recebe uma entrada de qualquer tamanho e produz uma saída de tamanho fixo.

| Termo | Significado |
|---|---|
| Mensagem | A entrada a ser processada pela função hash |
| Função hash | O algoritmo que processa a entrada |
| Valor hash (resumo) | A saída de tamanho fixo |

Altere um único caractere da entrada e a saída mudará completamente. Você pode testar isso com uma [ferramenta de hash online](https://cryptii.com/pipes/hash-function): insira qualquer texto e compare a saída de diferentes algoritmos.

## Propriedades de uma função hash criptográfica

| Propriedade | Significado |
|---|---|
| Determinística | A mesma entrada sempre produz a mesma saída |
| Resistente à pré-imagem (unidirecional) | Dado um valor hash, é inviável encontrar uma entrada que o produza |
| Resistente à segunda pré-imagem | Dada uma entrada, é inviável encontrar outra entrada com o mesmo hash |
| Resistente a colisões | É inviável encontrar duas entradas diferentes quaisquer com o mesmo hash |

As funções hash reais são avaliadas com base nessas propriedades. Quando uma função deixa de cumprir uma delas na prática, ela não deve ser usada para segurança.

## Funções hash comuns

| Função | Observações |
|---|---|
| SHA-256 (família SHA-2) | Usada pelo Bitcoin; amplamente implementada |
| SHA-3 (Keccak) | O padrão mais recente do NIST, desenvolvido de forma diferente do SHA-2 |
| BLAKE2b | Rápida e segura. Zcash a usa, por exemplo, na derivação de chaves [ZIP 32](https://zips.z.cash/zip-0032) e em identificadores de transações [ZIP 244](https://zips.z.cash/zip-0244). Consulte [blake2.net](https://www.blake2.net) |
| MD5 | **Quebrada.** Existem colisões práticas, portanto não deve ser usada para segurança. Sobrevive apenas como uma soma de verificação rápida, sem finalidade de segurança |

## Onde as funções hash são usadas

### Verificações de integridade

Uma soma de verificação permite confirmar que um arquivo não foi alterado nem corrompido. Ao baixar um software de carteira, comparar o hash publicado com o hash do seu arquivo mostra se eles correspondem.

### Árvores Merkle

Uma árvore Merkle (hash) identifica cada folha com o hash de um bloco de dados e cada ramo com o hash de seus filhos. A raiz é um compromisso curto com todos os dados: é possível provar que qualquer folha pertence a ela com um caminho curto de hashes. As árvores Merkle permitem que os participantes de uma rede verifiquem se os dados recebidos não foram alterados.

### A árvore de compromissos de notas Zcash

Os pools protegidos mantêm os compromissos de suas notas em uma árvore Merkle. Quem gasta prova, com uma prova de conhecimento zero, que sua nota é uma folha da árvore sem revelar qual delas. A árvore é construída com hashes projetados para serem baratos de verificar dentro das provas: hashes Pedersen em Sapling e Sinsemilla em Orchard. A privacidade vem dos compromissos e da prova; a árvore é aquilo contra o qual a prova é verificada.

### Hashes de blocos

Em cadeias no estilo do Bitcoin, cada cabeçalho de bloco contém o hash do bloco anterior, a raiz Merkle das transações do bloco, um registro de data e hora, o alvo de dificuldade e um nonce. O cabeçalho é processado com SHA-256 duplo. Alterar qualquer bloco anterior mudaria todos os hashes posteriores, o que torna a cadeia imutável na prática.

### Prova de trabalho: Equihash

A mineração de Zcash usa Equihash, um algoritmo de prova de trabalho com uso intensivo de memória, baseado no problema generalizado do aniversário. Consulte [Equihash: Prova de Trabalho Assimétrica Baseada no Problema Generalizado do Aniversário](https://eprint.iacr.org/2015/946).

## Leitura complementar

- [Função hash (Wikipédia)](https://en.wikipedia.org/wiki/Hash_function)
- [Do zero ao conhecimento zero](/zero-to-zero-knowledge/zero-to-zero-knowledge): a série completa