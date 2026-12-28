# Zero to Zero Knowledge: Frases semente mnemônicas

**Série:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Uma frase semente mnemônica, também chamada de frase de recuperação, é uma lista de palavras que codifica o segredo a partir do qual uma carteira deriva todas as suas chaves. Quem tiver a frase controla os fundos, por isso ela é a base da autocustódia. Esta página explica como uma frase é gerada, como ela se transforma em chaves e endereços e como mantê-la em segurança.

## O que é uma frase semente

A maioria das carteiras segue o padrão **BIP-39**. Uma frase começa com dados aleatórios, chamados de entropia. Quanto maior a entropia, mais forte é a frase:

| Entropia | Soma de verificação | Palavras |
|---|---|---|
| 128 bits | 4 bits | 12 |
| 256 bits | 8 bits | 24 |

O BIP-39 também define comprimentos intermediários. Muitas carteiras Zcash usam 24 palavras; confira sua carteira para saber qual comprimento ela gerou.

## Como uma frase de 12 palavras é gerada

1. **Gere entropia.** A carteira produz 128 bits a partir de uma fonte aleatória segura.
2. **Adicione uma soma de verificação.** Ela calcula o hash da entropia com SHA-256 e acrescenta os 4 primeiros bits do hash. A soma de verificação permite que uma carteira detecte a maioria dos erros de digitação durante a restauração.
3. **Divida em grupos de 11 bits.** Os 132 bits (128 + 4) são divididos em doze grupos de 11 bits.
4. **Associe os grupos a palavras.** Cada grupo é um número de 0 a 2047, que seleciona uma palavra da lista de palavras BIP-39, composta exatamente por 2.048 palavras. Há listas de palavras em vários idiomas.

O resultado é uma frase legível por pessoas, que pode ser anotada e digitada novamente.

## Da frase à seed e aos endereços

1. **Da frase à seed.** O BIP-39 expande a frase em uma seed de 64 bytes (512 bits) com PBKDF2 (HMAC-SHA512, 2.048 rodadas). Uma frase-senha opcional pode ser combinada à seed; uma frase-senha diferente gera uma carteira completamente diferente.
2. **Da seed à chave mestra.** Para Zcash, ZIP 32 deriva uma chave mestra e um código de chain a partir da seed usando BLAKE2b. O código de chain permite que a carteira derive chaves filhas em uma hierarquia.
3. **Das chaves aos endereços.** A partir de cada chave de gastos, uma carteira deriva as chaves de visualização correspondentes e quantos endereços de pagamento forem necessários.

A geração de chaves é determinística: a mesma frase sempre produz as mesmas chaves, na mesma ordem. Isso torna possível recuperar a carteira em qualquer carteira compatível.

## Recursos específicos de Zcash

ZIP 32 define a derivação hierárquica de chaves para os pools blindados de Zcash. Como as chaves são derivadas em uma árvore, a autoridade de **visualização** e de **gastos** pode ser delegada separadamente para parte da árvore sem expor a seed mestra. A partir de uma chave de gastos, a carteira deriva:

- uma **Full Viewing Key**, que permite ver transações recebidas e enviadas,
- uma **Incoming Viewing Key**, que permite ver apenas transações recebidas,
- um conjunto de **endereços de pagamento** para os pools Sapling e Orchard.

As carteiras também derivam endereços *internos* para suas próprias operações, como receber troco ou blindar fundos transparentes automaticamente, separados dos endereços que você fornece a quem envia fundos.

## Altura de criação da carteira

Uma carteira Zcash precisa escanear a blockchain para encontrar suas notes. A **altura de criação** é o bloco em que a carteira foi criada. Guarde essa informação junto com a frase: restaurar com a altura correta evita escanear a chain inteira, e usar uma altura posterior à correta pode fazer com que alguns fundos não sejam encontrados.

## Como manter uma frase semente em segurança

- **Anote em papel ou metal** e guarde offline, em mais de um lugar seguro.
- **Nunca compartilhe**, digite em um site ou envie em uma mensagem. Nenhuma equipe de carteira ou agente de suporte precisa dela.
- **Nunca guarde** em uma foto, aplicativo de notas ou armazenamento em nuvem.
- **Teste o backup** restaurando em uma nova carteira com um valor pequeno antes de confiar nele.
- **Proteja a frase-senha** separadamente, se você usar uma; perdê-la significa perder os fundos.

## Para saber mais

- [ZIP 32: Carteiras determinísticas hierárquicas blindadas](https://zips.z.cash/zip-0032)
- [Zcash Especificação do protocolo](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Código mnemônico para gerar chaves determinísticas](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Recuperação de fundos](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): a série completa
