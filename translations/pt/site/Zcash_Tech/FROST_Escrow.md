<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# FROST Custódia em garantia 2 de 3

A custódia em garantia permite que duas pessoas que não confiam uma na outra negociem: o dinheiro do comprador fica bloqueado até que o acordo seja concluído, e uma terceira parte neutra resolve disputas. Com [FROST](FROST.md), isso funciona no Zcash como uma transação blindada comum.

## A configuração

O comprador, o vendedor e um árbitro criam um grupo FROST com um limiar de 2 de 3. Cada um detém uma parte da chave de autorização de gasto; ninguém detém a chave inteira. O endereço do grupo é um endereço blindado normal, e os novos fundos enviados para ele vão para o pool [Ironwood](Ironwood.md), ativo desde NU6.3. O pool Orchard não aceita mais novos valores ([ZIP 258](https://zips.z.cash/zip-0258)). O comprador envia o pagamento para o endereço usando uma carteira compatível com Ironwood.

FROST divide apenas a chave de autorização de gasto ([ZIP 312](https://zips.z.cash/zip-0312)). As outras partes da chave por trás do endereço, `nk` e `rivk`, não são divididas. [ZIP 2005](https://zips.z.cash/zip-2005) faz o grupo combinar em particular um segredo `sk` e derivar essas partes a partir dele, o que também preserva o caminho de recuperação quântica do Ironwood. Assim, cada membro, inclusive o árbitro, detém a chave de visualização completa da custódia em garantia.

Use um novo grupo e endereço para cada negociação, para que uma parte da chave e sua chave de visualização revelem ou movimentem apenas uma negociação.

## Três formas de pagar

| Caso | Quem assina | Resultado |
|---|---|---|
| A negociação ocorre sem problemas | comprador + vendedor | o vendedor recebe o pagamento; o árbitro não precisa assinar |
| Disputa, o vendedor não entregou | comprador + árbitro | o comprador recebe o reembolso |
| Disputa, entrega comprovada | vendedor + árbitro | o vendedor recebe o pagamento |

Nenhuma parte consegue movimentar os fundos sozinha, nem mesmo o árbitro.

## O que cada parte vê

- **Comprador e vendedor:** com a chave de visualização completa da custódia em garantia, o depósito, qualquer memorando associado, o saldo e o pagamento enviado. Além disso, a transação (PCZT) que precisam assinar.
- **Árbitro:** as mesmas informações. Sua chave de visualização mostra o depósito, qualquer memorando, o saldo e o pagamento enviado, mesmo quando não há disputa. Em uma disputa, também vê as evidências que as partes decidem enviar. Não vê nada sobre os outros fundos das partes, porque o endereço da custódia em garantia é novo e usado para apenas uma negociação.
- **A chain:** um depósito blindado e um pagamento blindado. Uma assinatura FROST é verificada como uma assinatura comum de autorização de gasto de um único signatário, portanto a chain não revela que se tratava de uma custódia em garantia nem que houve uma disputa. Se o comprador pagar com fundos Orchard, o valor que passa para Ironwood é público ([ZIP 318](https://zips.z.cash/zip-0318), rascunho; [ZecHub: Ironwood](Ironwood.md)).

## Quando o árbitro assina

Somente após uma disputa, e apenas o pagamento que decidiu autorizar. Antes de liberar sua parte da chave, quem assina com cuidado verifica a própria transação, e não apenas o hash que lhe pedem para assinar:

1. Recalcula o sighash a partir de PCZT e assina apenas esse hash. ZIP 312 exige que os signatários verifiquem se o hash corresponde à transação.
2. O endereço combinado recebe exatamente o valor acordado.
3. A taxa é a taxa convencional de [ZIP 317](https://zips.z.cash/zip-0317) para essa transação.
4. Cada note gasto pertence ao endereço da custódia em garantia.
5. Não há outras saídas, exceto o troco enviado de volta ao endereço da custódia em garantia.
6. A transação tem uma altura de expiração, para que uma transação assinada que nunca seja minerada deixe de ser válida.

O árbitro recusa qualquer outra coisa. A Zcash Foundation da `frost-client` mostra ao signatário apenas a mensagem codificada em hexadecimal que deve aprovar ([source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)), então essas verificações exigem uma ferramenta que leia a PCZT.

Como opção, o árbitro pode assinar sua decisão (quem recebe o pagamento, quanto e por quê) e enviá-la somente ao comprador e ao vendedor. Se o memorando do pagamento incluir o hash da decisão, o vencedor poderá depois vincular a decisão à transação. Publicar a decisão não é o padrão, pois uma decisão pública revelaria que houve uma disputa.

## Limitações a conhecer

- **Conluio:** quaisquer dois signatários podem enviar os fundos para qualquer lugar. O árbitro e uma das partes podem enganar a outra. Escolha um árbitro que tenha algo a perder e mantenha as negociações em valores que correspondam ao nível de confiança.
- **Geração de chaves:** use a geração distribuída de chaves (DKG) sempre que possível. Com um distribuidor confiável, ele vê todas as partes da chave.
- **Disponibilidade:** se duas partes desaparecerem, os fundos ficam presos. As notes blindadas não têm scripts, portanto não há reembolso por timelock, como "depois do bloco N, só o comprador pode gastar". A altura de expiração de uma transação ([ZIP 203](https://zips.z.cash/zip-0203)) apenas invalida uma transação não minerada depois dessa altura; ela nunca devolve os fundos. O lock time também não ajuda: ele só vincula a transação por meio dos números de sequência das entradas transparentes, então uma transação sem entradas transparentes é final, qualquer que seja seu lock time (consulte `IsFinalTx` em [zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780) e `Transaction::lock_time` em [Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152)).
- **Backups:** cada parte faz backup da parte de sua chave, do pacote de chave pública do grupo e do material da chave de visualização: `sk` em ZIP 2005, ou pelo menos a chave de visualização completa (`ak`, `nk`, `rivk`). O pacote de chave pública contém apenas a chave do grupo e as partes de verificação dos signatários. `nk` e `rivk` não podem ser reconstruídas a partir dele e, sem elas, ninguém consegue encontrar ou gastar as notes da custódia em garantia. A chave de visualização completa basta para encontrar e gastar as notes atualmente, mas não preserva o caminho de recuperação quântica de ZIP 2005, que precisa de `sk` (ou `qsk`). Quando a chave de visualização vem de `zcash-sign` (como na demonstração de predgeAI abaixo), não é possível recalculá-la a partir da chave do grupo, então faça backup dela. O reparo de partes da chave é um recurso das bibliotecas FROST de Zcash Foundation, não das ferramentas de linha de comando: `frost-core` tem um [protocolo de reparo](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html) em que dois signatários ajudam um terceiro a reconstruir uma parte perdida, e a ciphersuite RedPallas em `reddsa`, usada pelas ferramentas, disponibiliza esse recurso ([`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)). `frost-client` e `zcash-sign` não têm um comando para isso. Perder duas partes da chave significa perder os fundos.

## Implementações

- **[Zcash Foundation ferramentas FROST](https://github.com/ZcashFoundation/frost-tools)** (MIT ou Apache-2.0): ferramentas de linha de comando para demonstração: `frost-client` para geração de chaves e assinatura, `frostd` para retransmitir mensagens entre participantes e `zcash-sign` para adicionar uma assinatura FROST a uma Orchard ou Ironwood PCZT. A assinatura de Ironwood (v6) foi adicionada em [frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593). Em uma rede onde NU7 está ativo, como a testnet atual, `zcash-sign` de `main` ([53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf)) não consegue assinar: suas dependências fixadas não reconhecem o ID de branch de consenso NU7 ([frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)). A demonstração de predgeAI abaixo assina na testnet com esse commit e um [patch local](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch) que a atualiza para a revisão librustzcash usada por `zcash-devtool` (`eb38d7a`). Apenas `sign` funciona nessa compilação, então as chaves ainda vêm do `zcash-sign` sem patch. Observação: a geração atual de chaves de `zcash-sign` não produz chaves ZIP 2005 (`use_qsk`), então as notes recebidas com essas chaves perdem o caminho de recuperação quântica: ela cria a chave de visualização usando o construtor [`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed`](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22) de Orchard (consulte [frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591)).
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)** (MIT): um protótipo de signatário FROST 2 de 3 para Ironwood, com chaves ZIP 2005 e um co-signatário que verifica a própria PCZT. Inclui uma [especificação preliminar de protocolo QR](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md) (iniciada em [58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7)) e [casos de adulteração](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper) (adicionados em [8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9)): um formato preliminar que outros co-signatários podem adotar para testar se recusam PCZTs adulteradas. Até agora, apenas os próprios casos de frost-zec foram integrados. Protótipo: as partes das chaves e `sk` são armazenados sem criptografia, então use apenas pequenas quantias. Divulgação: frost-zec é escrito e mantido por Khadim (OpenPGP-Wallet). Predge, que executa a demonstração de predgeAI abaixo, não é seu autor; o autor listou Predge como mantenedor dos casos de adulteração ([frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)), e Predge está preparando um caso para eles.
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)** (MIT): uma demonstração na testnet com distribuidor confiável desta custódia em garantia 2 de 3, com decisões do árbitro assinadas e um transporte de mensagens simulado. A demonstração é executada por Predge. Não use com fundos reais.

## Leitura complementar

- [ZecHub: FROST](FROST.md)
- [ZecHub: FROST e Custódia por limiar](FROST_Threshold_Custody.md)
- [ZecHub: Ironwood](Ironwood.md)
- [ZIP 312: FROST para Multissinaturas de autorização de gasto](https://zips.z.cash/zip-0312)
- [ZIP 2005: Ironwood Recuperabilidade quântica](https://zips.z.cash/zip-2005) (seção "Uso com FROST")
- [Zcash Foundation livro FROST: Zcash detalhes técnicos](https://frost.zfnd.org/zcash/technical-details.html) (derivação de chaves e backups)
