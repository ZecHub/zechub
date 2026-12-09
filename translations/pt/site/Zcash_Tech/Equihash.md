<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Equihash

> Equihash é o quebra-cabeça de prova de trabalho Zcash que os mineradores resolvem para produzir blocos. Zcash o utiliza com os parâmetros n = 200 e k = 9 desde o lançamento da chain, em outubro de 2016.

O que você vai aprender: qual quebra-cabeça um minerador de Equihash realmente resolve, por que resolvê-lo exige muita memória enquanto verificá-lo exige quase nenhuma, onde a solução fica em um bloco, como a dificuldade mantém a produção de blocos a cada 25 segundos e como terminou o debate de 2018 sobre hardware de mineração.

Equihash é uma prova de trabalho que exige muita memória, projetada por Alex Biryukov e Dmitry Khovratovich, da Universidade de Luxemburgo, e apresentada no simpósio NDSS em fevereiro de 2016. Ela se baseia no problema generalizado do aniversário: de uma longa lista de strings pseudoaleatórias, encontrar um pequeno grupo delas cujo XOR seja zero. Os desenvolvedores de Zcash a adicionaram à versão alfa da testnet em abril de 2016, substituindo a prova de trabalho SHA-256d usada pelo Bitcoin. A [especificação do protocolo](https://zips.z.cash/protocol/protocol.pdf) resume a intenção: Zcash "tentou resolver o problema da centralização da mineração usando o algoritmo de prova de trabalho que exige muita memória Equihash."

Por que isso importa. A prova de trabalho torna cara a reescrita do histórico de Zcash. Cada bloco precisa conter uma solução Equihash válida, e os nós seguem a chain válida com mais trabalho acumulado. A escolha do quebra-cabeça também determina qual hardware pode minerar, por isso Equihash esteve no centro de um dos maiores debates da comunidade.

## Resumo

- **O que é:** uma prova de trabalho que exige muita memória e se baseia no problema generalizado do aniversário ([Biryukov e Khovratovich, 2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)).
- **A versão de Zcash:** n = 200 e k = 9 na Mainnet e na Testnet. Uma solução contém 512 posições em uma lista de 2.097.152 strings de 200 bits cada, geradas com BLAKE2b a partir do cabeçalho do bloco.
- **Assimetria por design:** os programas de resolução do desafio de mineração de Zcash em 2016 precisavam de pelo menos 144 MiB de RAM para encontrar quase todas as soluções, e cada execução encontra em média cerca de 1,88 solução. Um nó verifica uma solução recalculando apenas 512 strings.
- **Verificação do bloco:** a solução de 1.344 bytes entra no cabeçalho do bloco, e o hash SHA-256d do cabeçalho inteiro precisa ser menor ou igual ao alvo codificado em `nBits`.
- **Dificuldade:** recalculada após cada bloco. Desde [NU7](./NU7.md), o objetivo é produzir um bloco a cada 25 segundos, com uma média calculada sobre os últimos 102 blocos.
- **ASICs:** o hardware de mineração Equihash chegou em 2018. Na época, um painel comunitário organizado pela Zcash Foundation votou contra priorizar a resistência a ASICs, e Zcash nunca mudou sua prova de trabalho.
- **O que vem pela frente:** [Crosslink](./Crosslink_Protocol.md), uma proposta da Shielded Labs, adicionaria finalização por prova de participação, mas manteria a mineração por prova de trabalho. Ela não está ativa na Mainnet.

## Analogia visual

Imagine que você recebe cerca de 2 milhões de cartas, cada uma impressa com um padrão aleatório de 200 símbolos que depende do bloco que você quer minerar. Sua tarefa é encontrar 512 cartas cujos padrões se anulem completamente quando você as empilha. O método prático é trabalhar por rodadas: emparelhar cartas cujos primeiros 20 símbolos correspondem, depois emparelhar esses pares pelos 20 símbolos seguintes, e assim por diante, em um total de nove rodadas. Você precisa de uma mesa bem grande para espalhar as cartas, e essa mesa representa a memória. Quem confere sua resposta não precisa de mesa nenhuma: você entrega os números das 512 cartas, a pessoa imprime somente essas cartas e verifica se os padrões se anulam e se os pares foram formados na ordem correta.

## Como um minerador encontra uma solução

As regras estão nas seções 7.7.1 e 5.4.1.11 da [especificação do protocolo](https://zips.z.cash/protocol/protocol.pdf).

1. **Use o cabeçalho sem a solução.** A entrada é a versão do bloco, o hash do bloco anterior, a raiz de Merkle, o hash dos compromissos do bloco, o horário, `nBits` e um nonce de 32 bytes.
2. **Gere a lista.** BLAKE2b, personalizado com `ZcashPoW` e os valores de n e k, é aplicado a essa entrada mais um contador. Cada chamada produz 50 bytes, que correspondem a duas strings de 200 bits. Portanto, 1.048.576 chamadas geram a lista completa de 2.097.152 strings.
3. **Procure na lista.** Encontre 512 posições diferentes na lista cujas strings tenham XOR igual a zero. Equihash acrescenta regras chamadas vinculação do algoritmo: dentro da solução, cada grupo alinhado de 2, 4, 8 e assim por diante, até 256 strings, já precisa ter um XOR cujo valor comece com 20, 40, 60 e assim por diante, até 160 bits zero; as duas metades de cada grupo também precisam estar em uma ordem fixa. Os designers acrescentaram essas regras para impedir que outros métodos produzam várias soluções extras da mesma lista a baixo custo e para que um conjunto de posições não possa ser enviado novamente em uma ordem diferente.
4. **Empacote a solução.** Cada posição é escrita como um número de 21 bits. 512 vezes 21 bits equivalem a 1.344 bytes.
5. **Teste a dificuldade.** Coloque a solução no cabeçalho e calcule o hash do cabeçalho inteiro com SHA-256d. Se o resultado for menor ou igual ao alvo, o bloco passa na verificação de prova de trabalho. Caso contrário, altere o nonce e comece de novo. Cada execução encontra em média cerca de 1,88 solução válida ([Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)), e cada uma é testada separadamente contra o alvo.

## Onde a solução fica em um bloco

O cabeçalho de um bloco Zcash segue o formato do Bitcoin, com um campo extra de compromisso, um nonce maior e a solução Equihash adicionada (especificação do protocolo, seção 7.6).

| Campo | Bytes | O que contém |
|---|---|---|
| `nVersion` | 4 | Versão do bloco, atualmente 4 |
| `hashPrevBlock` | 32 | Hash SHA-256d do cabeçalho do bloco anterior |
| `hashMerkleRoot` | 32 | Raiz Merkle das transações do bloco |
| `hashBlockCommitments` | 32 | Desde NU5, um hash da raiz do histórico da chain e da raiz dos dados de autorização das transações ([ZIP 244](https://zips.z.cash/zip-0244)); atualizações anteriores usavam o campo para outras raízes |
| `nTime` | 4 | Registro de data e hora, em formato Unix |
| `nBits` | 4 | O alvo em formato compacto, igual ao formato do Bitcoin |
| `nNonce` | 32 | Campo livre que o minerador altera a cada tentativa (4 bytes no Bitcoin) |
| `solutionSize` | 3 | Sempre 1.344 |
| `solution` | 1.344 | A solução Equihash |

Isso totaliza 1.487 bytes por cabeçalho. O campo de tamanho precisa usar a codificação mais curta possível. A especificação explica o motivo: caso contrário, um minerador poderia testar várias codificações da mesma solução contra o alvo em vez de apenas uma.

## Por que resolver exige memória, mas verificar não

- **Resolução.** O método rodada a rodada (algoritmo de Wagner) mantém toda a lista e as combinações que constrói na memória, além de ordená-las em cada rodada. Uma [análise publicada por Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) em novembro de 2016, financiada pela empresa Zcash, concluiu que os programas enviados ao [desafio de minerador de código aberto](https://zodl.com/open-source-miner-winners/) de Zcash precisavam de pelo menos 144 MiB para encontrar quase todas as soluções com eficiência, e que uma versão limitada a 128 MiB ainda poderia encontrar 97% delas.
- **Verificação.** Um nó recalcula apenas as 512 strings indicadas na solução e verifica as regras de XOR e de ordenação. O artigo Equihash chama a verificação de "instantânea", já que ela precisa de apenas um hash por string da solução: 512 para Zcash.
- **Mais memória não significa mais velocidade.** Acima do mínimo, a memória adicional ajuda pouco, principalmente permitindo que uma máquina execute várias instâncias do programa de resolução ao mesmo tempo (Openwall).
- **Uma heurística, não uma prova.** Os designers de Equihash argumentaram que usar menos memória exige muito mais computação. Uma [nota de 2017](https://doi.org/10.1145/3140649.3140652), de Leo Alcock e Ling Ren, apontou que não se conhece nenhum limite para essa compensação, disse que as conclusões não revelam nenhuma ameaça imediata e concluiu que Equihash deve ser tratado como um esquema heurístico sem garantias de segurança comprovadas formalmente.

## Dificuldade e intervalo entre blocos

Ao contrário do Bitcoin, Zcash recalcula o alvo e, portanto, a dificuldade após cada bloco. A regra se baseia em DigiShield v3/v4, com simplificações (especificação do protocolo, seção 7.7.3):

1. Calcule a média dos alvos dos últimos 102 blocos (17 antes de NU7).
2. Meça quanto tempo esses blocos levaram, usando a mediana dos registros de data e hora de 11 blocos em cada extremidade da janela, em vez de registros individuais.
3. Atenue a diferença em relação ao tempo esperado: apenas um quarto dela é considerado.
4. Limite o resultado a entre 84% e 132% do tempo esperado. Portanto, o novo alvo pode ficar no máximo 16% abaixo ou 32% acima do alvo médio.
5. Ajuste o alvo médio pela proporção entre o tempo medido e o esperado, sem nunca ultrapassar o alvo mais fácil permitido pelas regras.

O intervalo esperado entre blocos mudou duas vezes:

| Desde | Intervalo-alvo | Janela de cálculo da média |
|---|---|---|
| Lançamento, outubro de 2016 | 150 segundos | 17 blocos (2.550 segundos) |
| [Blossom](./Blossom.md), bloco 653.600, dezembro de 2019 ([ZIP 208](https://zips.z.cash/zip-0208)) | 75 segundos | 17 blocos (1.275 segundos) |
| [NU7](./NU7.md), bloco 3.543.405, novembro de 2026 ([ZIP 218](https://zips.z.cash/zip-0218)) | 25 segundos | 102 blocos (2.550 segundos) |

[ZIP 218](https://zips.z.cash/zip-0218) ampliou a janela para 102 blocos, de modo que a dificuldade seja suavizada novamente ao longo de 2.550 segundos de tempo real, como no lançamento. A atualização apresenta dois motivos: não facilitar ataques de manipulação da dificuldade e reduzir oscilações de curto prazo nos intervalos entre blocos.

Outras regras importantes para os mineradores:

- **Registros de data e hora:** o horário de um bloco precisa ser posterior à mediana dos horários dos 11 blocos anteriores e não pode estar mais de 90 minutos à frente dela. Os nós também recusam blocos com data e hora mais de duas horas adiantadas em relação ao próprio relógio.
- **Somente na Testnet:** um bloco da Testnet cujo horário esteja mais de 450 segundos depois do bloco anterior pode ser minerado com dificuldade mínima. A Mainnet não tem essa regra.
- **A melhor chain:** cada bloco conta como trabalho em proporção inversa ao seu alvo, e os nós seguem a chain válida com o maior trabalho total.

## Mineração na prática

- **Pools** se comunicam com os mineradores usando a versão Zcash do protocolo Stratum, [ZIP 301](https://zips.z.cash/zip-0301). A pool fixa a primeira parte do nonce de 32 bytes de cada conexão para que os mineradores não repitam o trabalho uns dos outros, e o minerador varia o restante. A pool envia um alvo com `mining.set_target`, e o minerador envia cada solução que o atinge com `mining.submit`. Essas submissões são as shares que a pool contabiliza ao pagar os mineradores.
- **Taxa de hash** é contada em soluções por segundo (Sol/s) e seus múltiplos, como kSol/s. Ela não pode ser comparada às taxas de hashes por segundo usadas pelas moedas SHA-256.
- **Hardware:** GPUs e CPUs ainda podem executar programas de resolução Equihash, mas competem com ASICs Equihash na mesma rede. O [ZcashGuia de mineração](/using-zcash/zcash-mining-guide) aborda hardware, pools e rentabilidade.

## ASICs e o debate de 2018

- **Abril de 2016:** a publicação da Zcash Company, [Por que Equihash?](https://zodl.com/why-equihash/), dizia que a empresa considerava improvável haver ASICs com boa relação custo-benefício "no futuro previsível" e que talvez mudasse a prova de trabalho novamente caso encontrasse uma falha em Equihash.
- **Novembro de 2016:** a análise [Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) observou que Equihash exige muita memória, mas não de forma sequencial, e previu que hardware de mineração personalizado surgiria "se/quando houvesse incentivo percebido suficiente".
- **Maio de 2018:** Bitmain [anunciou](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash) o Antminer Z9 mini, um ASIC para Equihash, com envio previsto para junho. A [Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/) disse que pesquisaria a resistência a ASICs e prepararia uma ZIP caso concluísse que isso era necessário. A Zcash Company [disse](https://zodl.com/zcash-company-statement-on-asics/) que não estava assumindo uma posição técnica enquanto enviava Overwinter e Sapling, mas consideraria uma atualização que passasse pelo processo ZIP.
- **Junho de 2018:** em Zcon0, em Montreal, um painel de governança comunitária organizado pela Zcash Foundation votou 45 a 19 contra priorizar a resistência a ASICs e 38 a 26 a favor de pesquisar opções de longo prazo ([CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)).
- **O resultado:** nenhuma mudança. A especificação atual do protocolo ainda define n = 200 e k = 9. Outras moedas que reutilizaram os parâmetros de Zcash fizeram suas próprias escolhas: Bitcoin Gold, por exemplo, [anunciou em junho de 2018](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/) que migraria para Equihash com n = 144 e k = 5.

## Equihash e o futuro de Zcash

- **NU7 deixou o quebra-cabeça como estava.** Para os mineradores, a atualização mudou o intervalo entre blocos, a janela de cálculo da média, o subsídio do bloco e a forma como as taxas são divididas. Os parâmetros Equihash permaneceram iguais.
- **Crosslink mantém a mineração.** O FAQ [Crosslink de Shielded Labs](https://shieldedlabs.net/crosslink-faq/) diz que Zcash "continua sendo uma blockchain de prova de trabalho" por design: os mineradores ainda produzem blocos, e finalizadores respaldados por ZEC em staking acrescentam uma camada de finalização ao lado deles. Crosslink ainda é uma proposta. Seria necessário um ZIP, além de forte apoio da comunidade e dos detentores de moedas, antes que ela pudesse fazer parte de uma atualização da rede.

## Erros comuns

- **"Equihash é uma função hash."** É um quebra-cabeça de prova de trabalho. Ele usa BLAKE2b para criar sua lista, e a verificação final de dificuldade usa SHA-256d.
- **"Equihash não pode ser minerado com ASICs."** Pode, sim. ASICs Equihash são vendidos desde 2018.
- **"Mais RAM significa mais taxa de hash."** Somente até a quantidade necessária para o programa de resolução. Depois disso, memória adicional serve principalmente para executar mais instâncias do programa.
- **"Sol/s é igual a H/s."** Não. Sol/s conta soluções Equihash, e cada execução do programa de resolução encontra cerca de duas.
- **"NU7 mudou o algoritmo de mineração."** Não. O ajuste de dificuldade reduziu o trabalho por bloco para atingir intervalos de 25 segundos, mas os mineradores resolvem o mesmo quebra-cabeça.
- **"Crosslink substituirá os mineradores."** Não, segundo seus designers. Ele acrescenta finalização à prova de trabalho.

## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Prova de trabalho (PoW) | Um quebra-cabeça difícil de resolver e fácil de verificar, usado para decidir quem adiciona o próximo bloco |
| Equihash | A prova de trabalho que exige muita memória usada por Zcash, com n = 200 e k = 9 |
| Problema generalizado do aniversário | Encontrar várias strings em uma lista cujo XOR seja zero; o problema matemático no qual Equihash se baseia |
| Algoritmo de Wagner | O método rodada a rodada para resolver o problema generalizado do aniversário |
| Vinculação do algoritmo | Regras extras de Equihash que só aceitam soluções com o formato produzido pelo método rodada a rodada |
| Nonce | Um campo de 32 bytes do cabeçalho que o minerador altera entre tentativas |
| Alvo | O número que o hash do cabeçalho não pode ultrapassar; um alvo menor significa dificuldade maior |
| `nBits` | A codificação compacta do alvo armazenada no cabeçalho de cada bloco |
| Intervalo-alvo dos blocos | O intervalo médio entre blocos que a dificuldade tenta alcançar: 25 segundos desde NU7 |
| Sol/s | Soluções por segundo, a unidade da taxa de hash de Equihash |
| Stratum | O protocolo usado por pools e mineradores para compartilhar trabalho ([ZIP 301](https://zips.z.cash/zip-0301)) |
| ASIC | Um chip desenvolvido para uma única tarefa; neste caso, resolver Equihash |

## Perguntas frequentes

**Zcash já mudou sua prova de trabalho?** Não. Os parâmetros n = 200 e k = 9 são usados desde o lançamento. Blossom e NU7 mudaram a frequência de produção dos blocos, não o quebra-cabeça.

**Por que o cabeçalho de um bloco Zcash é muito maior que o do Bitcoin?** Principalmente por causa da solução Equihash de 1.344 bytes e do nonce de 32 bytes, em vez de 4 bytes.

**Por que às vezes os blocos da Testnet são encontrados com quase nenhum trabalho?** A Testnet aceita um bloco com dificuldade mínima quando seu horário está mais de 450 segundos depois do bloco anterior. A Mainnet não aceita.

**Posso minerar Zcash com uma placa de vídeo?** Você pode executar um programa de resolução em GPU, mas compete com ASICs na mesma rede. Leia o [ZcashGuia de mineração](/using-zcash/zcash-mining-guide) e verifique a rentabilidade antes.

**Equihash afeta minha privacidade?** Não. A prova de trabalho protege a produção de blocos. O que uma transação revela depende dos pools blindados e dos tipos de endereço que ela usa; consulte [Quem pode ver seu pagamento Zcash (Zcash payment)](/start-here/who-can-see-your-zcash-payment).

## Teste seus conhecimentos

1. Quantas posições da lista há em uma solução Zcash Equihash e por que ela ocupa 1.344 bytes?
2. Quais são as duas verificações que a prova de trabalho de um bloco precisa passar?
3. Por que NU7 aumentou a janela de cálculo da média de 17 para 102 blocos?
4. O que o painel comunitário de junho de 2018 decidiu sobre a resistência a ASICs?

Respostas: (1) 512 posições de 21 bits cada; 512 × 21 bits = 1.344 bytes; (2) a solução precisa ser uma solução Equihash válida, e o hash SHA-256d do cabeçalho inteiro precisa ser menor ou igual ao alvo; (3) para suavizar a dificuldade ao longo de 2.550 segundos de tempo real, com intervalos de 25 segundos, dificultando a manipulação da dificuldade e reduzindo as oscilações nos intervalos entre blocos; (4) o painel votou 45 a 19 contra priorizar a resistência a ASICs, e Zcash manteve Equihash.

### Recursos

[Equihash: Prova de trabalho assimétrica baseada no problema generalizado do aniversário (NDSS 2016)](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf), versão completa no [Cryptology ePrint Archive](https://eprint.iacr.org/2015/946)

[Zcash Especificação do protocolo, seções 7.6 e 7.7](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301: Protocolo Stratum Zcash](https://zips.z.cash/zip-0301)

[ZIP 208: Intervalo-alvo mais curto entre blocos](https://zips.z.cash/zip-0208)

[ZIP 218: Intervalo-alvo de 25 segundos entre blocos](https://zips.z.cash/zip-0218)

[Novo lançamento alfa: Equihash e recompensa dos fundadores (abril de 2016)](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[Por que Equihash? (abril de 2016)](https://zodl.com/why-equihash/)

[Uma análise do uso de Equihash por Zcash na prova de trabalho (Openwall, novembro de 2016)](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[Anúncio dos vencedores do desafio de minerador de código aberto (dezembro de 2016)](https://zodl.com/open-source-miner-winners/)

[Uma nota sobre a segurança de Equihash (2017)](https://doi.org/10.1145/3140649.3140652)

[Bitmain ASIC de criptomoedas mais recente pode minerar Zcash (CoinDesk, maio de 2018)](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[O papel de Zcash Foundation no debate sobre resistência a ASICs de Zcash (maio de 2018, arquivado)](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Zcash Comunicado da empresa sobre ASICs (maio de 2018)](https://zodl.com/zcash-company-statement-on-asics/)

[Zcash vota contra a resistência a ASICs, beneficiando grandes mineradores (CoinDesk, junho de 2018)](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[Perguntas frequentes de Crosslink (Shielded Labs)](https://shieldedlabs.net/crosslink-faq/)

## Páginas relacionadas

| Página | Por que ela está relacionada |
|---|---|
| [ZcashGuia de mineração](/using-zcash/zcash-mining-guide) | como conectar hardware de mineração a uma pool |
| [ZcashPools de mineração](/using-zcash/zcash-mining-pools) | pools que aceitam mineradores de Equihash |
| [NU7](./NU7.md) | a atualização que reduziu o intervalo entre blocos para 25 segundos |
| [Blossom](./Blossom.md) | a atualização que reduziu o intervalo entre blocos de 150 para 75 segundos |
| [O que os blocos de 25 segundos realmente mudam](/research/what-25-second-blocks-actually-change) | a janela de dificuldade e os blocos obsoletos após NU7 |
| [CrosslinkProtocolo](./Crosslink_Protocol.md) | a camada de finalização proposta que ficaria ao lado da prova de trabalho |
| [Funções hash](/zero-to-zero-knowledge/hash-functions) | BLAKE2b, SHA-256 e as outras funções hash por trás de Zcash |
