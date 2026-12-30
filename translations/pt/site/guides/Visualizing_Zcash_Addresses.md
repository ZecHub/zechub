[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md)

# Visualizando endereços Zcash

## Resumo

- O prefixo indica o tipo de endereço: `t1` é transparente, `zs` é Sapling e `u1` é unificado.
- Um endereço unificado (UA) contém um ou mais receivers. Quanto mais receivers, mais longo é o endereço e mais denso é o código QR.
- Os cinco endereços unificados desta página parecem não ter relação entre si, mas usam combinações diferentes dos mesmos três receivers.
- Não é possível saber quais receivers um endereço `u1` contém apenas olhando para ele. O software precisa decodificá-lo.
- Não existe um endereço Ironwood separado. Agora, as carteiras enviam pagamentos para um receiver Orchard ao pool Ironwood, e os endereços unificados existentes continuam funcionando.
- Os endereços aqui são exemplos. Não envie ZEC para eles.

## Explicação principal

Zcash oferece transações [transações](/using-zcash/transactions) transparentes, blindadas e mistas. Uma transação totalmente blindada dentro de um único pool oculta o remetente, o destinatário e o valor. Transações que envolvem endereços transparentes revelam parte ou todas essas informações, e a movimentação de fundos entre pools blindados revela o valor.

Um endereço unificado, definido em [ZIP 316](https://zips.z.cash/zip-0316), pode conter receivers transparentes e blindados. Um receiver é a parte de um endereço que informa à carteira como fazer um pagamento para você usando um protocolo específico.

### Três tipos principais de endereço

#### Transparente

![QR code of a transparent address that starts with t1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

35 caracteres:

`t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu`

#### Sapling

![QR code of a Sapling address that starts with zs1](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

78 caracteres:

`zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53`

#### Unificado, com os três receivers

![QR code of a unified address with transparent, Sapling, and Orchard receivers](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)

213 caracteres:

`u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs`

Um código QR precisa de mais módulos (os pequenos quadrados) para armazenar um endereço mais longo. No mesmo tamanho impresso, cada quadrado fica menor.

Orchard e Ironwood não têm formatos de endereço próprios. Um receiver Orchard sempre fica dentro de um endereço unificado, e os pagamentos para ele agora chegam ao pool Ironwood.

### Os mesmos receivers em combinações diferentes

Uma carteira pode escolher quais receivers incluir. Os quatro endereços abaixo reutilizam receivers do endereço de 213 caracteres acima.

#### Transparente e Sapling

![QR code of a unified address with transparent and Sapling receivers](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

141 caracteres:

`u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e`

#### Transparente e Orchard

![QR code of a unified address with transparent and Orchard receivers](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

141 caracteres:

`u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws`

#### Sapling e Orchard

![QR code of a unified address with Sapling and Orchard receivers](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

178 caracteres:

`u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc`

#### Apenas Orchard

![QR code of a unified address with only an Orchard receiver](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

106 caracteres:

`u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa`

### Comparação dos sete tipos

| Tipo de endereço | Transparente | Sapling | Orchard | Caracteres |
|---|---|---|---|---|
| Transparente | Sim | Não | Não | 35 |
| Sapling | Não | Sim | Não | 78 |
| Unificado | Sim | Sim | Sim | 213 |
| Unificado | Sim | Sim | Não | 141 |
| Unificado | Sim | Não | Sim | 141 |
| Unificado | Não | Sim | Sim | 178 |
| Unificado | Não | Não | Sim | 106 |

Dois dos endereços unificados têm o mesmo comprimento porque os receivers Sapling e Orchard têm o mesmo tamanho: 43 bytes cada. Um receiver transparente ocupa 20 bytes.

Os endereços independentes também correspondem. Decodifique o endereço de 213 caracteres e você encontrará os mesmos receivers transparentes e Sapling que os endereços `t1` e `zs1` codificam.

### Onde o pagamento chega desde Ironwood

A carteira do remetente usa o melhor receiver compatível: primeiro Orchard, depois Sapling e, por último, o transparente. Duas atualizações em 2026 mudaram o pool que recebe os fundos:

| Receiver | Onde um novo pagamento chega |
|---|---|
| Orchard | Ao pool Ironwood, desde NU6.3, em 28 de julho de 2026 ([ZIP 326](https://zips.z.cash/zip-0326)) |
| Sapling | Ao pool Sapling, mas somente a partir de fundos que já estejam nele, desde NU8, em 17 de dezembro de 2026 ([ZIP 219](https://zips.z.cash/zip-0219)) |
| Transparente | Ao pool transparente, onde o pagamento é público |

[Ironwood](/zcash-tech/ironwood) é o principal pool blindado atual. O formato dos endereços não mudou ([ZIP 229](https://zips.z.cash/zip-0229)), então os exemplos desta página, criados antes da atualização, continuam válidos.

- **Se o seu endereço unificado tiver um receiver Orchard,** você pode continuar usando-o. Mantenha sua carteira atualizada para que ela encontre os pagamentos que chegam em Ironwood.
- **Se ele tiver apenas receivers transparentes e Sapling,** não poderá receber um pagamento blindado com fundos Ironwood. Obtenha um novo endereço com um receiver Orchard em uma carteira atualizada. ZIP 219 também recomenda que as carteiras deixem os receivers Sapling fora dos novos endereços unificados.

O pool Orchard mais antigo só permite gastar fundos. Se sua carteira ainda mostrar fundos nele, use a opção de migração para movê-los para Ironwood. O valor movimentado é público.

### Por que endereços parecidos parecem tão diferentes

Antes de um endereço unificado ser convertido em texto, seu conteúdo passa por uma etapa de embaralhamento chamada F4Jumble. Uma pequena mudança no conteúdo altera toda a string. Por isso, os cinco exemplos não têm nada em comum depois de `u1`, embora compartilhem receivers.

O embaralhamento não oculta nada. Qualquer pessoa pode decodificar um endereço unificado e ler seus receivers. Se você der a duas pessoas endereços que compartilham um receiver, elas poderão compará-los e descobrir que ambos pertencem a você. Peça à sua carteira que gere um endereço novo, com receivers novos, para cada pessoa.

Para ver as etapas de decodificação, consulte [Endereço unificado (ZIP 316) Validação](/zcash-tech/unified-addresses).

## Visualização / analogia

Imagine um chaveiro com até três chaves, selado dentro de uma caixa opaca. Pelo tamanho da caixa, você pode tentar adivinhar quantas chaves há dentro, mas não consegue ver quais são. Duas caixas podem parecer completamente diferentes e ainda conter uma cópia da mesma chave.

A caixa é o endereço unificado, e as chaves são seus receivers.

## Erros comuns

- **Julgar a privacidade pelo prefixo `u1`.** O endereço pode incluir um receiver transparente, e um pagamento para esse receiver é público.
- **Achar que strings diferentes significam carteiras diferentes.** Endereços unificados que parecem não ter relação entre si podem conter os mesmos receivers.
- **Procurar um endereço Ironwood.** Ironwood usa o receiver Orchard dentro de um endereço unificado. Um endereço `u1` tem a mesma aparência de antes da atualização.

## Recursos

- [ZIP 316: Endereços unificados e chaves de visualização unificadas](https://zips.z.cash/zip-0316)
- [ZIP 229: Formato de transação da versão 6](https://zips.z.cash/zip-0229), sobre Ironwood e formatos de endereço
- [ZIP 326: Consequências de NU6.3 para carteiras](https://zips.z.cash/zip-0326) (rascunho)
- [ZIP 219: Desativação da adição de novos valores ao pool de valor da chain Sapling](https://zips.z.cash/zip-0219) (rascunho, ativo na Mainnet desde NU8)
- [Orchard notas de design: chaves e endereços](https://zcash.github.io/orchard/design/keys.html)
- [Privacidade das transações](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e), por Hanh Huynh Huu, 2022

## Páginas relacionadas

- [Endereços unificados](/using-zcash/unified-addresses): como usar um endereço unificado no dia a dia.
- [Endereços unificados (técnico)](/zcash-tech/unified-addresses): como o formato é codificado e verificado.
- [Zcash Endereços](/zero-to-zero-knowledge/zcash-addresses): uma introdução aos tipos de endereço para iniciantes.
- [Ironwood](/zcash-tech/ironwood): o principal pool blindado atual e por que ele foi criado.
- [Pools blindados](/using-zcash/shielded-pools): para que serve cada pool e qual é seu status atual.
- [Orchard](/zcash-tech/orchard): o protocolo por trás do receiver Orchard.
