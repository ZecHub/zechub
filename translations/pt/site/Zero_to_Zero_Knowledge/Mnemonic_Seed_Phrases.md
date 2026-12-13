# Zero to Zero Knowledge: Frases mnemônicas da seed

**Série:** [Do Zero ao Conhecimento Zero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Uma frase-semente mnemônica, também chamada de frase de recuperação, é uma lista de palavras que codifica o segredo a partir do qual uma carteira deriva todas as suas chaves. Quem tiver a frase controla os fundos, e é por isso que ela é a base da autocustódia. Esta página explica como uma frase é gerada, como ela se transforma em chaves e endereços e como guardá-la com segurança.

## O que é uma frase-semente

A maioria das carteiras segue o padrão **BIP-39**. Uma frase começa com dados aleatórios, chamados de entropia. Quanto maior a entropia, mais forte é a frase:

| Entropia | Soma de verificação | Palavras |
|---|---|---|
| 128 bits | 4 bits | 12 |
| 256 bits | 8 bits | 24 |

O BIP-39 também define comprimentos intermediários. Muitas carteiras Zcash usam 24 palavras; confira sua carteira para saber qual comprimento ela criou.

## Como é gerada uma frase de 12 palavras

1. **Gerar entropia.** A carteira produz 128 bits a partir de uma fonte aleatória segura.
2. **Adicionar uma soma de verificação.** Ela calcula o hash da entropia com SHA-256 e acrescenta os primeiros 4 bits do hash. A soma de verificação permite que uma carteira detecte a maioria dos erros de digitação ao restaurar.
3. **Dividir em grupos de 11 bits.** Os 132 bits (128 + 4) são divididos em doze grupos de 11 bits.
4. **Mapear para palavras.** Cada grupo é um número de 0 a 2047, que seleciona uma palavra da lista de palavras BIP-39, com exatamente 2.048 palavras. Existem listas de palavras em vários idiomas.

O resultado é uma frase legível por humanos, que pode ser anotada e digitada novamente.

## Da frase à seed e aos endereços

1. **Da frase à seed.** O BIP-39 expande a frase para uma seed de 64 bytes (512 bits) com PBKDF2 (HMAC-SHA512, 2.048 iterações). Uma frase-senha opcional pode ser combinada; uma frase-senha diferente produz uma carteira completamente diferente.
2. **Da seed à chave mestra.** Para Zcash, ZIP 32 deriva uma chave mestra e um código de cadeia a partir da seed usando BLAKE2b. O código de cadeia permite que a carteira derive chaves-filhas em uma hierarquia.
3. **Das chaves aos endereços.** A partir de cada chave de gasto, uma carteira deriva as chaves de visualização correspondentes e quantos endereços de pagamento forem necessários.

A geração de chaves é determinística: a mesma frase sempre produz as mesmas chaves, na mesma ordem. É isso que torna possível a recuperação em qualquer carteira compatível.

## Recursos específicos de Zcash

ZIP 32 define a derivação hierárquica de chaves para os pools protegidos de Zcash. Como as chaves são derivadas em uma árvore, a autoridade de **visualização** e de **gasto** pode ser delegada separadamente para parte da árvore sem expor a seed mestra. A partir de uma chave de gasto, a carteira deriva:

- uma **chave de visualização completa**, que vê transações recebidas e enviadas,
- uma **chave de visualização de entrada**, que vê apenas transações recebidas,
- um conjunto de **endereços de pagamento** para os pools Sapling e Orchard.

As carteiras também derivam endereços *internos* para suas próprias operações, como receber troco ou proteger automaticamente fundos transparentes, separados dos endereços que você fornece a quem envia pagamentos.

## Aniversário da carteira

Uma carteira Zcash precisa examinar a blockchain para encontrar suas notas. A **altura de aniversário** é o bloco em que a carteira foi criada. Guarde essa informação junto com a frase: restaurar com o aniversário correto evita examinar toda a cadeia, e restaurar com um aniversário muito recente pode fazer com que fundos não sejam encontrados.

## Como guardar uma frase-semente com segurança

- **Anote-a em papel ou metal** e guarde-a offline, em mais de um lugar seguro.
- **Nunca a compartilhe**, digite-a em um site ou envie-a em uma mensagem. Nenhuma equipe de carteira ou agente de suporte precisa dela.
- **Nunca a guarde** em uma foto, um aplicativo de notas ou armazenamento na nuvem.
- **Teste o backup** restaurando-o em uma nova carteira com uma pequena quantia antes de depender dele.
- **ProProteja a frase-senha** separadamente, se você usar uma; perdê-la significa perder os fundos.

## Leitura adicional

- [ZIP 32: Carteiras determinísticas hierárquicas blindadas](https://zips.z.cash/zip-0032)
- [Especificação do Protocolo Zcash](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Código mnemônico para geração de chaves determinísticas](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Recuperação de fundos](/using-zcash/recovering-funds)
- [Do zero ao conhecimento zero](/zero-to-zero-knowledge/zero-to-zero-knowledge): a série completa