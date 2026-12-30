[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# Validação de Unified Address (ZIP 316)

## Resumo

- Um endereço unificado (UA) é uma única string que contém um ou mais receptores: transparente, Sapling ou Orchard.
- A decodificação tem quatro etapas: Bech32m, F4Jumble inverso, uma verificação de preenchimento e a análise dos receptores.
- Uma string que pode ser decodificada ainda pode ser inválida. ZIP 316 lista regras que todo software consumidor precisa aplicar.
- Endereços que começam com `u1` seguem Revision 0 de ZIP 316, que está Ativo. Revision 2 adiciona os prefixos `zu` e `tu` e ainda é um Draft em dezembro de 2026.
- Não existe um tipo de receptor Ironwood. Desde NU6.3, as carteiras enviam pagamentos destinados a um receptor Orchard para o pool Ironwood.

## Explicação principal

Este é um guia de aprendizado. Ele não inclui um decodificador nem uma biblioteca de pagamentos. Para qualquer aplicação que lide com fundos reais, siga [ZIP 316](https://zips.z.cash/zip-0316) e use as implementações mantidas indicadas abaixo.

### Por que decodificar Bech32m não basta

Uma UA é escrita em Bech32m, mas os bytes contidos nela estão embaralhados. Antes da codificação, ZIP 316 aplica uma transformação reversível chamada **F4Jumble** a todo o payload. Qualquer alteração no payload afeta tudo.

Isso protege contra dois ataques. Em um deles, um invasor cria um endereço cujos primeiros e últimos caracteres correspondem aos seus. No outro, um invasor altera seu endereço para que ele ainda possa ser decodificado, mas perca o receptor blindado. F4Jumble torna os dois ataques muito mais custosos.

A proteção só funciona se o seu software executar todas as etapas de decodificação e verificações.

### Etapa 1: decodifique Bech32m e verifique a rede

- Leia a parte legível por humanos (HRP), o texto antes do último `1`. Para Revision 0, ela é `u` na Mainnet e `utest` na Testnet. Os endereços da Mainnet começam com `u1`.
- Verifique a soma de verificação Bech32m. Rejeite strings cuja soma de verificação só seja válida como Bech32.
- Rejeite strings que misturem letras maiúsculas e minúsculas.
- Desative o limite de 90 caracteres do padrão Bech32 original, pois as UAs geralmente são mais longas.
- Converta os valores de 5 bits em bytes de 8 bits. Quaisquer bits restantes devem ser zero, com no máximo quatro bits restantes.

### Etapa 2: inverta F4Jumble

F4Jumble é uma construção Feistel de 4 rodadas baseada na função hash BLAKE2b.

- **Comprimento da entrada:** ZIP 316 aceita de 38 a 4.194.368 bytes. Revision 0 originalmente definiu o mínimo como 48 bytes; qualquer um dos mínimos é permitido para um endereço Revision 0.
- **Divisão:** a parte esquerda tem `min(64, floor(length / 2))` bytes; a parte direita é o restante.
- **Funções hash:** G e H usam os prefixos de personalização `UA_F4Jumble_G` e `UA_F4Jumble_H`, seguidos pelo número da rodada e, para G, por um contador de blocos.
- **Ordem:** a codificação executa G(0), H(0), G(1), H(1). A decodificação executa H(1), G(1), H(0), G(0).

### Etapa 3: verifique e remova o preenchimento

Antes de embaralhar, o codificador adiciona 16 bytes ao final: o HRP em ASCII minúsculo, preenchido com bytes zero.

- Compare os últimos 16 bytes com o preenchimento esperado para o HRP da etapa 1.
- Se forem diferentes, rejeite o endereço; se forem iguais, remova-os.

### Etapa 4: analise os itens

Os bytes restantes formam uma lista de itens `(typecode, length, content)`. O typecode e o comprimento são inteiros compactSize que ocupam um byte quando os valores são pequenos. Ambos devem ser no máximo `0x2000000`. Rejeite valores maiores.

| Typecode | Receptor | Comprimento do conteúdo |
|---|---|---|
| `0x00` | Transparente (P2PKH) | 20 bytes |
| `0x01` | Transparente (P2SH) | 20 bytes |
| `0x02` | Sapling | 43 bytes |
| `0x03` | Orchard | 43 bytes |

Verifique se o comprimento de cada receptor conhecido corresponde ao da tabela. Rejeite itens truncados e bytes extras no final.

### Qual receptor usar para o pagamento

O remetente precisa usar o tipo de receptor de maior preferência que seja compatível: Orchard, depois Sapling e, por último, o transparente. ZIP 316 não permite que usuários alterem essa ordem, exceto em experimentos nos quais tenham optado por participar.

Duas atualizações da rede afetam o que acontece em seguida:

- **NU6.3 (28 de julho de 2026).** Um pagamento para um receptor Orchard externo precisa ir para o pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)). O formato do endereço não mudou.
- **NU8 (17 de dezembro de 2026).** Nenhum valor novo pode entrar no pool Sapling, então as carteiras só podem financiar uma saída Sapling com notes Sapling. As carteiras também devem parar de incluir receptores Sapling em novas UAs ([ZIP 219](https://zips.z.cash/zip-0219)).

### Regras para rejeitar endereços `u1`

Rejeite o endereço inteiro se qualquer uma destas condições for verdadeira:

- **Nenhum receptor blindado.** Um endereço Revision 0 precisa ter pelo menos um receptor Sapling ou Orchard. Um item não reconhecido não conta.
- **Typecodes duplicados.** Cada typecode pode aparecer apenas uma vez.
- **Ordem incorreta.** Os itens precisam estar em ordem crescente de typecode.
- **Dois receptores transparentes.** Um endereço pode conter P2PKH ou P2SH, mas não ambos.
- **Conteúdo inválido.** Cada receptor reconhecido precisa ser válido de acordo com as próprias regras de codificação.
- **Estrutura inválida.** Isso inclui preenchimento incorreto, comprimento errado, itens truncados e bytes extras no final.
- **Um typecode de compreensão obrigatória.** Itens de `0xE0` a `0xFC` não são permitidos em um endereço Revision 0, mesmo que o seu software saiba o que significam.

Ignore outros itens que você não reconhecer. Essa regra permite que carteiras mais antigas leiam endereços que contenham tipos de receptor mais novos.

### Itens de metadados

Typecodes de `0xC0` a `0xFC` são reservados para metadados, ou seja, informações que não são receptores. O remetente nunca deve escolher um item de metadados como destino do pagamento.

| Typecode | Significado | O que fazer em um endereço |
|---|---|---|
| `0xC0` | Altura de aniversário, somente para viewing keys | Ignorar |
| `0xC1`, `0xC2` | Dados de derivação de chave, somente para full viewing keys | Ignorar |
| `0xC3` a `0xDF` | Não atribuídos | Ignorar |
| `0xE0` | Altura de expiração do endereço | Somente Revision 2: aplicar ou rejeitar o endereço |
| `0xE1` | Horário de expiração do endereço | Somente Revision 2: aplicar ou rejeitar o endereço |
| `0xE2` | Mapeamento de índice pós-quântico, somente para viewing keys | Não permitido em endereços |
| `0xE3` a `0xFC` | Não atribuídos | Rejeitar o endereço |

### O que muda em Revision 2

Revision 2 de ZIP 316 é um Draft, então os detalhes podem mudar. Revision 1 foi retirado.

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| Prefixo da Mainnet | `u1` | `zu1` | `tu1` |
| Receptores transparentes | Opcionais | Não permitidos | Permitidos |
| Receptor blindado obrigatório | Sim | Na prática, sim | Não |
| Metadados de expiração | Não permitidos | Permitidos | Permitidos |

Os novos prefixos permitem que uma pessoa veja pelas primeiras letras se um endereço pode receber fundos transparentes.

NU8 também introduziu saídas transparentes protegidas por assinaturas pós-quânticas (PQ). [ZIP 273](https://zips.z.cash/zip-0273), também um Draft, atribui a elas o typecode de receptor provisório `0x04`, com 33 bytes de conteúdo. Os produtores só podem incluí-lo em um endereço `tu`, sozinho ou junto com um receptor Orchard. Para endereços de limite (multisignature) ZIP 48, o receptor PQ precisa ser o único receptor.

### Recomendações para desenvolvedores

- **Use bibliotecas mantidas para fundos reais.** Para um aplicativo web, considere compilar o crate Rust `zcash_address` para WebAssembly em vez de escrever um decodificador em JavaScript.
- **Compare os receptores decodificados.** Duas strings de UA diferentes podem compartilhar um receptor, então comparar apenas as strings pode não identificar uma correspondência.
- **Exiba uma parte suficiente do endereço.** Se você abreviar uma UA na tela, ZIP 316 exige pelo menos os primeiros 20 caracteres.
- **Teste com os vetores oficiais.** Trate um parser escrito por você como um projeto de estudo até que ele passe nesses testes.

### Glossário

| Termo | Significado |
|---|---|
| Unified address (UA) | Uma única string de endereço que contém um ou mais receptores |
| Receiver | Os dados necessários para pagar alguém usando um protocolo específico |
| Item | Uma entrada em uma UA: um receptor ou um trecho de metadados |
| Typecode | O número que identifica o tipo de um item |
| Consumer | Software que lê um endereço, como uma carteira que envia pagamentos |
| Producer | Software que cria um endereço |
| HRP | Parte legível por humanos, o prefixo que identifica o tipo de endereço e a rede |
| Bech32m | A codificação de texto usada para strings de UA |
| F4Jumble | A etapa reversível de embaralhamento que protege uma UA contra adulteração |
| Malleability | A possibilidade de alterar um endereço e transformá-lo em outro endereço válido sem as chaves do proprietário |

## Visual / analogia

Imagine uma UA como um envelope lacrado com vários cartões identificados dentro. Cada cartão é uma maneira diferente de pagar a mesma pessoa.

Para usá-la, abra o envelope (Bech32m), coloque o conteúdo embaralhado na ordem correta (F4Jumble), verifique o lacre (o preenchimento) e leia os cartões (os receptores). Se o lacre estiver rompido ou um cartão aparecer duas vezes, rejeite o envelope inteiro.

## Erros comuns

- **Parar depois de Bech32m.** Uma soma de verificação válida não diz nada sobre os receptores contidos no endereço.
- **Tratar a ordem dos typecodes como ordem de pagamento.** Os itens são armazenados do menor para o maior typecode. A preferência de pagamento é uma lista separada que começa com Orchard.
- **Procurar um receptor Ironwood.** O receptor Orchard (`0x03`) abrange os dois pools porque um receptor pertence ao protocolo.
- **Aplicar as regras de Revision 2 a um endereço `u1`.** Os metadados de expiração só são válidos com os prefixos `zu` e `tu`.

## Recursos

- [ZIP 316: Endereços unificados e chaves de visualização unificadas](https://zips.z.cash/zip-0316)
- O crate [`zcash_address`](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) e seus [vetores de teste de endereço unificado](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)
- O crate [`f4jumble`](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) e seus [vetores de teste](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
- [ZIP 326: Consequências de NU6.3 para carteiras](https://zips.z.cash/zip-0326) (Draft)
- [ZIP 219: Desativação da adição de novos valores ao pool de valor da chain Sapling](https://zips.z.cash/zip-0219) (Draft; ativo na Mainnet desde NU8)
- [ZIP 273: Protocolo transparente pós-quântico](https://zips.z.cash/zip-0273) (Draft; ativo na Mainnet desde NU8)

## Páginas relacionadas

- [Endereços unificados](/using-zcash/unified-addresses): o guia para usuários, sem os detalhes de codificação.
- [Zcash Endereços](/zero-to-zero-knowledge/zcash-addresses): uma introdução aos tipos de endereço para iniciantes.
- [Visualizando endereços Zcash](/guides/visualizing-zcash-addresses): exemplos de UAs com diferentes receptores.
- [Chaves de visualização](/zcash-tech/viewing-keys): as chaves que compartilham a codificação ZIP 316.
- [Orchard](/zcash-tech/orchard): o protocolo por trás do receptor `0x03`.
- [Ironwood](/zcash-tech/ironwood): o pool que agora recebe esses pagamentos.
- [NU8](/zcash-tech/nu8): a atualização que impediu a entrada de novos valores em Sapling.
