# Zero to Zero Knowledge: Funções hash

**Série:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Esta série aborda os elementos fundamentais por trás dos protocolos que preservam a privacidade. A parte 1 é sobre a função hash, uma ferramenta básica da criptografia que as blockchains usam para vincular blocos, registrar compromissos com dados e derivar chaves. As páginas seguintes da série se baseiam nas propriedades descritas aqui.

## O que uma função hash faz

Uma função hash recebe uma entrada de qualquer tamanho e produz uma saída de tamanho fixo.

| Termo | Significado |
|---|---|
| Mensagem | A entrada a ser processada |
| Função hash | O algoritmo que processa a entrada |
| Valor hash (resumo) | A saída de tamanho fixo |

Altere um caractere da entrada e a saída muda completamente. Você pode experimentar com uma [ferramenta de hash online](https://cryptii.com/pipes/hash-function): digite qualquer texto e compare as saídas de diferentes algoritmos.

## Propriedades de uma função hash criptográfica

| Propriedade | Significado |
|---|---|
| Determinística | A mesma entrada sempre produz a mesma saída |
| Resistente a pré-imagem (unidirecional) | Dado um valor hash, é inviável encontrar uma entrada que o produza |
| Resistente a segunda pré-imagem | Dada uma entrada, é inviável encontrar outra entrada com o mesmo hash |
| Resistente a colisões | É inviável encontrar duas entradas diferentes com o mesmo hash |

As funções hash reais são avaliadas por essas propriedades. Quando uma função deixa de atender a uma delas na prática, ela não deve ser usada para segurança.

## Funções hash comuns

| Função | Observações |
|---|---|
| SHA-256 (família SHA-2) | Usada pelo Bitcoin; amplamente adotada |
| SHA-3 (Keccak) | O padrão mais recente do NIST, desenvolvido de forma diferente do SHA-2 |
| BLAKE2b | Rápida e segura. Zcash usa essa função, por exemplo, na derivação de chaves [ZIP 32](https://zips.z.cash/zip-0032) e nos identificadores de transação [ZIP 244](https://zips.z.cash/zip-0244). Consulte [blake2.net](https://www.blake2.net) |
| MD5 | **Quebrada.** Existem colisões práticas, portanto não deve ser usada para segurança. Sobrevive apenas como uma soma de verificação rápida, sem finalidade de segurança |

## Onde as funções hash são usadas

### Verificações de integridade

Uma soma de verificação permite confirmar que um arquivo não foi alterado nem corrompido. Ao baixar o software da carteira, comparar o hash publicado com o hash do seu arquivo mostra se eles correspondem.

### Árvores Merkle

Uma árvore Merkle (hash) associa a cada folha o hash de um bloco de dados e a cada ramo o hash dos nós filhos. A raiz é um compromisso compacto com todos os dados: é possível provar que qualquer folha pertence a ela por meio de um caminho curto de hashes. As árvores Merkle permitem que os pares de uma rede verifiquem se os dados recebidos não foram alterados.

### A árvore de compromissos de note do Zcash

Os pools blindados mantêm os compromissos de suas notes em uma árvore Merkle. Quem gasta prova, com uma prova de conhecimento zero, que sua note é uma folha da árvore sem revelar qual. A árvore é construída com hashes que são baratos de verificar dentro das provas: hashes Pedersen em Sapling e Sinsemilla em Orchard. A privacidade vem dos compromissos e da prova; a árvore é aquilo contra o qual a prova é verificada.

### Hashes de bloco

Nas chains no estilo Bitcoin, o cabeçalho de cada bloco contém o hash do bloco anterior, a raiz Merkle das transações do bloco, um timestamp, o alvo de dificuldade e um nonce. O cabeçalho é processado com SHA-256 duplo. Alterar qualquer bloco anterior mudaria todos os hashes posteriores, o que torna a chain imutável na prática.

### Prova de trabalho: Equihash

A mineração de Zcash usa Equihash, um algoritmo de prova de trabalho com uso intensivo de memória, baseado no problema generalizado do aniversário. Consulte [Equihash](/zcash-tech/equihash) para entender como o desafio funciona e como Zcash o utiliza. Consulte [Equihash: Prova de trabalho assimétrica baseada no problema generalizado do aniversário](https://eprint.iacr.org/2015/946).

## Para saber mais

- [Função hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): a série completa
