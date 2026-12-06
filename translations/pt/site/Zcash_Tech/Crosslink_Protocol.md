<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Protocolo Crosslink

Crosslink é uma proposta de design para a próxima etapa do consenso de Zcash: um híbrido de Prova de Trabalho (PoW) e Prova de Participação (PoS). Os mineradores continuam produzindo blocos, e um grupo de validadores com stake adiciona uma segunda camada que finaliza os blocos. O desenvolvimento é feito por Shielded Labs.

> **Status:** Crosslink é uma proposta. Não está ativo na mainnet de Zcash e teria de passar primeiro pelo processo padrão de governança de Zcash. Atualmente, ele funciona na Feature Net de Shielded Labs, uma rede pública de testes.

## Visão geral

| | |
|---|---|
| **O que é** | Um design híbrido de PoW/PoS que combina PoW com um protocolo de tolerância a falhas bizantinas (BFT) |
| **Principal garantia** | Finalização garantida, desde que PoW ou PoS permaneça seguro |
| **Dois livros-razão** | Um livro-razão finalizado (`LOG_fin`) e um livro-razão de menor latência (`LOG_ba`) |
| **Modo de segurança** | O Modo de Segurança pausa a atividade econômica se a finalização ficar muito para trás |
| **Quem o desenvolve** | Shielded Labs, com parceiros como ZODL |
| **Onde funciona** | A Crosslink Feature Net (rede de testes) |

## Por que um design híbrido

- **Menor dependência de hardware de mineração.** O staking permite que mais detentores de moedas ajudem a proteger a rede, em vez de depender apenas de operadores de ASICs especializados.
- **Segurança mais forte.** Os validadores com stake acrescentam proteção contra reorganizações da cadeia e ataques de 51%.
- **Menor consumo de energia.** Parte da segurança passa da computação para o stake.
- **Um caminho gradual.** Um sistema híbrido é o primeiro passo rumo ao PoS puro. Ele permite que mineração e staking coexistam e limita os riscos enquanto o stake dos validadores e a confiança crescem. O Ethereum adotou uma abordagem semelhante em produção.

![imagem](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Como funciona

Crosslink oferece a Zcash duas visões da mesma cadeia:

- **Livro-razão finalizado (`LOG_fin`).** Depois que um bloco entra nele, não haverá reversão, desde que o protocolo BFT ou a cadeia PoW permaneça seguro. Ele continua ativo mesmo durante partições de rede, com uma latência um pouco mais que o dobro da blockchain atual de Zcash para confirmações equivalentes.
- **Livro-razão de menor latência (`LOG_ba`).** A visão rápida. Ele estende o livro-razão finalizado em no máximo *L* blocos, e sua segurança e latência não são piores que as de Zcash atualmente. No design simplificado Crosslink 2*, ele é uma cadeia PoW.

![imagem](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizadores.** Validadores chamados finalizadores aprovam blocos com base em ZEC em stake. Os participantes delegam moedas a um finalizador, e os finalizadores com mais stake votam para finalizar blocos. Documentos mais antigos os chamam de notários. As fases iniciais usam um conjunto fixo; nas fases posteriores, eles são eleitos por stake.

**Crosslink 2.** Este design simplificado unifica os proponentes BFT com os mineradores. Isso significa menos mudanças estruturais e permite uma camada BFT “fictícia”, o que facilita a criação de protótipos e a implantação.

### Modo de Segurança

Se o livro-razão finalizado ficar mais de *L* blocos atrás do livro-razão de menor latência, Crosslink entra no **Modo de Segurança**. A produção de blocos PoW continua, mantendo a segurança básica, mas a atividade econômica é pausada até que a finalização se recupere. Isso protege contra a possibilidade de o livro-razão rápido avançar muito além do que está finalizado e ajuda na recuperação de eventos excepcionais, como um ataque de grande escala.

## Uma analogia

![imagem](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Um serviço de entregas emite dois documentos para uma entrega. A **leitura de rastreamento** aparece rapidamente e é corrigida de vez em quando. O **comprovante de entrega assinado** chega mais tarde, mas, depois que existe, ninguém o contesta. O livro-razão de menor latência é a leitura e o livro-razão finalizado é o comprovante. No Modo de Segurança, o depósito se recusa a pagar com base apenas nas leituras enquanto os comprovantes assinados deixam de chegar.

## Situação de Crosslink

Crosslink ainda é uma proposta. Shielded Labs' [Perguntas frequentes sobre Crosslink](https://shieldedlabs.net/crosslink-faq/) diz que ela “teria de passar pelo processo padrão de governança de Zcash” antes de poder ser ativada na mainnet.

O que existe hoje é a **Feature Net**: uma rede de testes operada por Shielded Labs, com sua própria moeda de teste, cTAZ, na qual qualquer pessoa pode minerar, fazer staking e operar um finalizador. Ela é baseada no repositório GitHub [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), que inclui librustzcash,, e novas versões numeradas são lançadas a cada poucas semanas. A versão 16 era a versão estável mais recente em 2 November 2026, e a versão 17 estava em pré-lançamento em 5 November, com uma atualização de rede Feature Net programada.

Cada versão começa como prova de trabalho simples e ativa Crosslink em etapas: primeiro o staking, depois o primeiro conjunto de finalizadores e, por fim, a finalização BFT. As alturas exatas dos blocos mudam de uma versão para outra, então leia as notas da versão antes de participar.

Ativar Crosslink na mainnet também exigiria mudanças de consenso (definir a distribuição de stake e atualizar as regras da rede para o consenso híbrido), uma estrutura de recompensas reformulada e uma implantação em fases. O protótipo anterior está em [repositório zebra-crosslink](https://github.com/ShieldedLabs/zebra-crosslink) e [seu livro](https://shieldedlabs.github.io/zebra-crosslink/). O design atual está em [Livro de links cruzados](https://shieldedlabs.github.io/crosslink_book/).

Para experimentar, siga o guia [Rede de funcionalidades Crosslink](/guides/crosslink-feature-net). Para acompanhar a rede sem executar nada, abra a aba Crosslink em [Ferramentas do ZecHub](https://zechub.wiki/tools?tool=crosslink).

## O que isso significa para os mineradores

Com o tempo, uma parcela crescente da recompensa por bloco iria para os participantes com stake, reduzindo os ganhos dos mineradores PoW. O design introduz isso gradualmente, dando aos mineradores tempo para se adaptarem, por exemplo, fazendo staking ou assumindo outras funções na rede. O PoW não desaparece: mesmo no Modo de Segurança, a mineração continua.

## Erros comuns

- **Tratar como se já estivesse ativo.** É uma proposta com uma rede de testes, não uma regra da mainnet.
- **Presumir que o PoS substitui a mineração.** É um sistema híbrido. A produção de blocos PoW continua junto com a validação com stake.
- **Interpretar a finalização como confirmações mais rápidas.** A finalização acrescenta proteção contra reversões, não velocidade. O livro-razão de menor latência é a visão rápida.
- **Confundir os dois livros-razão.** `LOG_ba` não é uma cadeia separada: ele estende o livro-razão finalizado em no máximo *L* blocos.

## Páginas relacionadas

- [Rede de funcionalidades Crosslink](/guides/crosslink-feature-net): instale o aplicativo para desktop, faça staking com um finalizador e confira sua posição.
- [Nó completo Zebra](/zcash-tech/zebra-full-node): o cliente Crosslink 2* está planejado para ser integrado a.
- [Nós completos](/zcash-tech/full-nodes): como os nós validam hoje as regras de consenso.
- [Atualizações da Rede](/start-here/network-upgrades): como as mudanças nas regras de consenso chegam à rede.
- [Política Monetária do Zcash](/start-here/zcash-monetary-policy): a estrutura de recompensas por bloco que Crosslink redistribuiria.

## Recursos

- [Crosslink: Rede de Funcionalidades Incentivada (Fórum da Comunidade Zcash)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Link cruzado na Shielded Labs](https://shieldedlabs.net/crosslink/) e o [Lançamentos da Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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