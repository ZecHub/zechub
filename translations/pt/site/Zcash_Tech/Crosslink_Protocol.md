<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Protocolo Crosslink

Crosslink é uma proposta de design para a próxima etapa do consenso do Zcash: um modelo híbrido de Proof-of-Work (PoW) e Proof-of-Stake (PoS). Os mineradores continuam produzindo blocos, e um grupo de validadores com staking adiciona uma segunda camada que finaliza os blocos. O desenvolvimento é feito por Shielded Labs.

> **Status:** Crosslink é uma proposta. Não está ativo na mainnet do Zcash e teria que passar primeiro pelo processo padrão de governança da Zcash. Hoje, ele funciona na Shielded Labs Feature Net, uma rede pública de testes.

## Em resumo

| | |
|---|---|
| **O que é** | Um design híbrido de PoW/PoS que combina PoW com um protocolo Byzantine Fault Tolerance (BFT) |
| **Principal garantia** | Finalidade garantida enquanto PoW ou PoS continuar seguro |
| **Dois ledgers** | Um ledger finalizado (`LOG_fin`) e um ledger de menor latência (`LOG_ba`) |
| **Modo de segurança** | O Safety Mode pausa a atividade econômica se a finalidade ficar muito atrasada |
| **Divisão das recompensas (proposta atual)** | 40% para mineradores / 40% para PoS (36% para participantes do staking, 4% para finalizadores) / 20% para o Dev Fund |
| **Quem desenvolve** | Shielded Labs, com parceiros como ZODL |
| **Onde funciona** | Crosslink Feature Net (rede de testes) |

## Por que um design híbrido

- **Menor dependência de hardware de mineração.** O staking permite que mais detentores de moedas ajudem a proteger a rede, em vez de depender apenas de operadores de ASIC especializados.
- **Mais segurança.** Os validadores com staking adicionam proteção contra reorganizações da chain e ataques de 51%.
- **Menor consumo de energia.** Parte da segurança passa da computação para o staking.
- **Um caminho gradual.** Um modelo híbrido é um primeiro passo rumo ao PoS puro. Ele permite que mineração e staking coexistam e limita os riscos enquanto a participação em staking e a confiança dos validadores crescem. O Ethereum adotou uma abordagem semelhante em produção.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Como funciona

Crosslink oferece ao Zcash duas visões da mesma chain:

- **Ledger finalizado (`LOG_fin`).** Quando um bloco entra nele, não volta atrás, desde que o protocolo BFT ou a chain PoW continue segura. Ele continua funcionando mesmo durante partições da rede, com uma latência um pouco maior que o dobro da blockchain atual do Zcash para confirmações equivalentes.
- **Ledger de menor latência (`LOG_ba`).** A visão rápida. Ele estende o ledger finalizado em no máximo *L* blocos, e sua segurança e latência não são piores que as atuais do Zcash. No design simplificado Crosslink 2*, ele é uma chain PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizadores.** Validadores chamados finalizadores aprovam blocos com base no ZEC em staking. Os participantes do staking delegam moedas a um finalizador, e os finalizadores com mais staking votam para finalizar os blocos. Documentos mais antigos os chamam de notários. As primeiras fases usam um conjunto fixo, e as fases posteriores os elegem por staking.

**Crosslink 2.** Esse design simplificado unifica os proponentes BFT com os mineradores. Isso significa menos mudanças estruturais e permite uma camada BFT "fictícia", o que facilita a criação de protótipos e a implantação.

### Modo de segurança

Se o ledger finalizado ficar mais de *L* blocos atrás do ledger de menor latência, o Crosslink entra no **Safety Mode**. A produção de blocos PoW continua, mantendo a segurança básica, mas a atividade econômica é pausada até que a finalidade se recupere. Isso impede que o ledger rápido avance muito além do que está finalizado e permite a recuperação de eventos excepcionais, como um grande ataque.

## Uma analogia

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Um serviço de encomendas emite dois documentos para uma entrega. A **leitura de rastreamento** aparece rapidamente e às vezes é corrigida. O **comprovante de entrega assinado** chega mais tarde, mas, depois que existe, ninguém o contesta. O ledger de menor latência é a leitura, e o ledger finalizado é o comprovante. O Safety Mode é o depósito se recusando a pagar com base apenas nas leituras enquanto os comprovantes assinados deixam de chegar.

## Situação do Crosslink

Crosslink ainda é uma proposta. O FAQ do Shielded Labs' [Crosslink](https://shieldedlabs.net/crosslink-faq/) diz que ele "teria que passar pelo processo padrão de governança do Zcash" antes de poder ser ativado na mainnet.

O que existe hoje é o **Feature Net**: uma rede de testes operada por Shielded Labs, com sua própria moeda de teste, cTAZ, na qual qualquer pessoa pode minerar, participar do staking e operar um finalizador. [Versão 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), lançada em 1º de outubro de 2026, começou como proof-of-work simples e ativou o Crosslink em etapas: staking a partir do bloco 20.736, o primeiro conjunto de finalizadores definido no bloco 34.560 e finalidade BFT a partir do bloco 36.288. As versões posteriores atualizam a mesma rede: [versão 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) na altura PoW 55.296, [versão 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 de novembro de 2026) na altura 165.000 e [versão 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 de novembro de 2026) no bloco 189.000. As versões [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 de novembro), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 de dezembro), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 de dezembro) e [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 de dezembro de 2026) vieram depois na mesma rede, sem novas alturas de atualização, e cada uma consegue se comunicar com nós da versão anterior. A versão 22 atualiza o banco de dados do nó na primeira inicialização, então faça um backup antes de atualizar. Ela para no bloco 342.376, por volta de 7 de janeiro de 2027. A partir da [versão 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), cada versão para de funcionar duas semanas após o lançamento; por isso, use sempre a [versão mais recente](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Alguns pontos desta página mudaram desde que ela foi escrita:

- **A função chamada de notário aqui é chamada de finalizador** no software e nas notas de lançamento do Shielded Labs. Os participantes do staking delegam moedas a um finalizador, e os finalizadores com mais staking votam para finalizar os blocos.
- **O código mudou de lugar.** O repositório zebra-crosslink foi encerrado em 12 de novembro de 2026. Os lançamentos do Feature Net vêm de [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), e o design está documentado no livro [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **O staking usa o pool Ironwood.** O FAQ do [Crosslink](https://shieldedlabs.net/crosslink-faq/) ainda diz que os detentores fazem staking a partir de Orchard, mas Orchard só permite gastos desde a ativação de [Ironwood](/zcash-tech/ironwood), e Shielded Labs confirmou que agora o staking é feito a partir de Ironwood. Os participantes do staking revelam apenas o tamanho de sua participação, arredondado para potências de 10.
- **A divisão das recompensas está definida na proposta atual**, e não é implementada gradualmente: 40% para mineradores, 40% para recompensas de proof-of-stake (divididos em 90/10 entre participantes do staking e finalizadores, ou seja, 36% e 4%) e 20% para o Dev Fund. Nenhuma moeda nova é criada.
- **O tempo até a finalidade ainda não foi decidido.** Algo como 10 blocos é um exemplo razoável, mas o Shielded Labs não definiu um número. O Crosslink foi criado primeiro como mecanismo de segurança; uma finalidade mais rápida é bem-vinda, mas secundária.
- **Os usuários lidam com finalizadores que se comportam mal.** O design depende de slashing ativado pelos usuários: eles podem coordenar um hard fork que queime todo o staking delegado a um finalizador que se comporta mal, de modo que os participantes do staking compartilhem a responsabilidade pelo finalizador que escolheram. O Shielded Labs elaborou um recurso em seu software para facilitar essa coordenação.

Esses pontos foram verificados com Shielded Labs em dezembro de 2026 e também estão explicados em [um texto de esclarecimento no fórum, revisado por Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102).

Para experimentar, siga o guia [Crosslink Feature Net](/guides/crosslink-feature-net). Para acompanhar a rede sem executar nada, abra a aba Crosslink em [ZecHub Ferramentas](https://zechub.wiki/tools?tool=crosslink).

## O que isso significa para os mineradores

Na proposta atual, os mineradores receberiam 40% da recompensa de cada bloco, outros 40% iriam para recompensas de proof-of-stake (36% para participantes do staking, 4% para finalizadores) e 20% para o Dev Fund. As recompensas vêm da emissão existente, então o limite de 21 milhões não muda. Os mineradores continuam produzindo blocos. Qualquer pessoa, inclusive mineradores, também pode fazer staking de ZEC ou operar um finalizador. O PoW não desaparece: mesmo no Safety Mode, a mineração continua.

## Erros comuns

- **Achar que já está ativo.** É uma proposta com uma rede de testes, não uma regra da mainnet.
- **Supor que PoS substitui a mineração.** É um modelo híbrido. A produção de blocos PoW continua junto com a validação por staking.
- **Interpretar finalidade como confirmação mais rápida.** A finalidade acrescenta proteção contra reversões, não velocidade. O ledger de menor latência é a visão rápida.
- **Confundir os dois ledgers.** `LOG_ba` não é uma chain separada: ele estende o ledger finalizado em no máximo *L* blocos.

## Páginas relacionadas

- [Crosslink Feature Net](/guides/crosslink-feature-net): Instale o aplicativo para desktop, faça staking com um finalizador e confira sua posição.
- [Zebra Nó integral](/zcash-tech/zebra-full-node): o cliente no qual o Crosslink 2* está planejado para ser integrado.
- [Nós integrais](/zcash-tech/full-nodes): Como os nós validam as regras de consenso atualmente.
- [Atualizações da rede](/start-here/network-upgrades): Como as mudanças nas regras de consenso chegam à rede.
- [Zcash Política monetária](/start-here/zcash-monetary-policy): A estrutura de recompensas por bloco que o Crosslink redistribuiria.

## Recursos

- [Crosslink: Feature Net com incentivos (Zcash Fórum da comunidade)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink no Shielded Labs](https://shieldedlabs.net/crosslink/) e os lançamentos do [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [O livro Crosslink](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
