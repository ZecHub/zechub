<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Protocolo Crosslink

Crosslink é uma proposta de design para a próxima etapa do consenso do Zcash: um modelo híbrido de Proof-of-Work (PoW) e Proof-of-Stake (PoS). Os mineradores continuam produzindo blocos, e um grupo de validadores com staking adiciona uma segunda camada que finaliza os blocos. O desenvolvimento é feito por Shielded Labs.

> **Status:** Crosslink é uma proposta. Não está ativo na mainnet do Zcash e precisaria passar primeiro pelo processo padrão de governança do Zcash. Hoje, ele funciona na Shielded Labs Feature Net, uma rede pública de testes.

## Visão geral

| | |
|---|---|
| **O que é** | Um design híbrido de PoW/PoS que combina PoW com um protocolo de tolerância a falhas bizantinas (BFT) |
| **Principal garantia** | Finalidade assegurada enquanto PoW ou PoS continuar seguro |
| **Dois ledgers** | Um ledger finalizado (`LOG_fin`) e um ledger de menor latência (`LOG_ba`) |
| **Modo de segurança** | O Safety Mode pausa a atividade econômica se a finalidade ficar muito atrasada |
| **Divisão das recompensas (proposta atual)** | 40% para mineradores / 40% para PoS (36% para quem faz staking, 4% para finalizadores) / 20% para o Dev Fund |
| **Quem desenvolve** | Shielded Labs, com parceiros como ZODL |
| **Onde funciona** | A Crosslink Feature Net (rede de testes) |

## Por que usar um design híbrido

- **Menor dependência de hardware de mineração.** O staking permite que mais detentores de moedas ajudem a proteger a rede, em vez de depender apenas de operadores de ASICs especializados.
- **Mais segurança.** Os validadores com staking protegem contra reorganizações da chain e ataques de 51%.
- **Menor consumo de energia.** Parte da segurança passa da computação para o staking.
- **Um caminho gradual.** Um modelo híbrido é o primeiro passo em direção ao PoS puro. Ele permite que mineração e staking coexistam e limita os riscos enquanto o staking dos validadores e a confiança crescem. O Ethereum usa uma abordagem semelhante em produção.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Como funciona

Crosslink oferece ao Zcash duas visões da mesma chain:

- **Ledger finalizado (`LOG_fin`).** Depois que um bloco entra nele, não haverá reversão, desde que o protocolo BFT ou a chain PoW continue segura. Ele continua ativo mesmo durante partições da rede, com latência pouco mais que o dobro da blockchain atual do Zcash para confirmações equivalentes.
- **Ledger de menor latência (`LOG_ba`).** A visão rápida. Ele estende o ledger finalizado em no máximo *L* blocos, e sua segurança e latência são tão boas quanto as atuais do Zcash. No design simplificado Crosslink 2*, ele é uma chain PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizadores.** Validadores chamados finalizadores aprovam blocos com base no ZEC em staking. Quem faz staking delega moedas a um finalizador, e os finalizadores com mais staking votam para finalizar blocos. Documentos mais antigos os chamam de notários. As primeiras fases usam um conjunto fixo, e as fases posteriores os elegem com base no staking.

**Crosslink 2.** Esse design simplificado unifica os propositores BFT com os mineradores. Isso significa menos mudanças estruturais e permite uma camada BFT "fictícia", o que facilita a criação de protótipos e a implantação.

### Safety Mode

Se o ledger finalizado ficar mais de *L* blocos atrás do ledger de menor latência, o Crosslink entra no **Safety Mode**. A produção de blocos PoW continua, mantendo a segurança básica, mas a atividade econômica pausa até que a finalidade se atualize. Isso impede que o ledger rápido avance muito além do que está finalizado e ajuda na recuperação de eventos excepcionais, como um ataque de grandes proporções.

## Uma analogia

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Um serviço de entregas emite dois documentos para uma entrega. A **leitura de rastreamento** aparece rapidamente e, às vezes, é corrigida. O **comprovante de entrega assinado** chega mais tarde, mas, depois de emitido, ninguém o contesta. O ledger de menor latência é a leitura, e o ledger finalizado é o comprovante. No Safety Mode, o depósito se recusa a pagar apenas com base nas leituras enquanto os comprovantes assinados não chegam.

## Situação do Crosslink

Crosslink ainda é uma proposta. O FAQ do Shielded Labs [CrosslinkFAQ](https://shieldedlabs.net/crosslink-faq/) diz que ele "precisaria passar pelo processo padrão de governança do Zcash" antes de poder ser ativado na mainnet.

O que existe hoje é a **Feature Net**: uma rede de testes operada pelo Shielded Labs, com sua própria moeda de teste, cTAZ, em que qualquer pessoa pode minerar, fazer staking e operar um finalizador. A [Versão 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), lançada em 1º de outubro de 2026, começou como uma rede simples de proof-of-work e ativou o Crosslink por etapas: staking a partir do bloco 20.736, o primeiro conjunto de finalizadores definido no bloco 34.560 e finalidade BFT a partir do bloco 36.288. Lançamentos posteriores atualizam a mesma rede: [versão 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) na altura PoW 55.296, [versão 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 de novembro de 2026) na altura 165.000 e [versão 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 de novembro de 2026) no bloco 189.000. As versões [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 de novembro), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 de dezembro), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 de dezembro) e [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 de dezembro de 2026) vieram em seguida na mesma rede, sem novas alturas de atualização, e cada uma consegue se comunicar com nós da versão anterior. A versão 22 atualiza o banco de dados do nó na primeira inicialização, então faça um backup antes de atualizar. Ela para no bloco 342.376, por volta de 7 de janeiro de 2027. A partir da [versão 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), cada versão para de funcionar duas semanas após o lançamento. Por isso, use sempre a [versão mais recente](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Alguns pontos desta página mudaram desde que ela foi escrita:

- **O papel chamado de notário aqui é chamado de finalizador** no software e nas notas de lançamento do Shielded Labs. Quem faz staking delega moedas a um finalizador, e os finalizadores com mais staking votam para finalizar blocos.
- **O código foi movido.** O repositório zebra-crosslink foi desativado em 12 de novembro de 2026. Os lançamentos do Feature Net vêm de [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), e o design está documentado no livro do [Crosslinkbook](https://shieldedlabs.github.io/crosslink_book/).
- **O staking usa o pool Ironwood.** O FAQ do [CrosslinkFAQ](https://shieldedlabs.net/crosslink-faq/) ainda diz que os detentores fazem staking a partir do Orchard, mas o Orchard só permite gastos desde que a [Ironwood](/zcash-tech/ironwood) foi ativada, e o Shielded Labs confirmou que agora o staking é feito a partir do Ironwood. Quem faz staking revela apenas o tamanho da sua participação, arredondado para potências de 10.
- **A divisão das recompensas está definida na proposta atual**, e não é introduzida gradualmente: 40% para mineradores, 40% para recompensas de proof-of-stake (divididos na proporção de 90/10 entre quem faz staking e os finalizadores, ou seja, 36% e 4%) e 20% para o Dev Fund. Nenhuma moeda nova é criada.
- **O prazo para a finalidade ainda não foi decidido.** Algo em torno de 10 blocos é um exemplo razoável, mas o Shielded Labs ainda não definiu um número. O Crosslink foi criado primeiro como mecanismo de segurança; uma finalidade mais rápida é bem-vinda, mas secundária.
- **Os finalizadores que se comportam mal são tratados pelos usuários.** O design depende de slashing ativado pelos usuários: eles podem coordenar um hard fork que queime todo o staking delegado a um finalizador que se comporte mal, de modo que quem faz staking compartilhe a responsabilidade pelo finalizador escolhido. O Shielded Labs elaborou um recurso no software para facilitar essa coordenação.

Esses pontos foram verificados com Shielded Labs em dezembro de 2026 e também estão abordados em [uma explicação no fórum analisada por Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102).

Para experimentar, siga o guia de [Crosslink Feature Net](/guides/crosslink-feature-net). Para acompanhar a rede sem executar nada, abra a aba Crosslink em [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink).

## O que isso significa para os mineradores

Na proposta atual, os mineradores receberiam 40% da recompensa de cada bloco; outros 40% iriam para recompensas de proof-of-stake (36% para quem faz staking e 4% para finalizadores), e 20% para o Dev Fund. As recompensas vêm da emissão existente, então o limite de 21 milhões não muda. Os mineradores continuam produzindo blocos. Qualquer pessoa, inclusive mineradores, também pode fazer staking de ZEC ou operar um finalizador. O PoW não desaparece: mesmo no Safety Mode, a mineração continua.

## Erros comuns

- **Achar que já está ativo.** É uma proposta com uma rede de testes, não uma regra da mainnet.
- **Presumir que o PoS substitui a mineração.** É um modelo híbrido. A produção de blocos PoW continua junto com a validação por staking.
- **Entender a finalidade como uma confirmação mais rápida.** A finalidade acrescenta proteção contra reversões, não velocidade. O ledger de menor latência é a visão rápida.
- **Confundir os dois ledgers.** `LOG_ba` não é uma chain separada: ele estende o ledger finalizado em até *L* blocos.

## Páginas relacionadas

- [Crosslink Feature Net](/guides/crosslink-feature-net): instale o aplicativo para desktop, faça staking com um finalizador e confira sua posição.
- [Zebra Nó integral](/zcash-tech/zebra-full-node): o cliente Crosslink 2* está planejado para ser integrado a ele.
- [Nós integrais](/zcash-tech/full-nodes): como os nós validam as regras de consenso hoje.
- [Atualizações da rede](/start-here/network-upgrades): como as mudanças nas regras de consenso chegam à rede.
- [Zcash Política monetária](/start-here/zcash-monetary-policy): a estrutura de recompensas por bloco que o Crosslink redistribuiria.

## Recursos

- [Crosslink: Incentivized Feature Net (Zcash Fórum da comunidade)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink em Shielded Labs](https://shieldedlabs.net/crosslink/) e os lançamentos do [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [O livro do Crosslink](https://shieldedlabs.github.io/crosslink_book/)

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
