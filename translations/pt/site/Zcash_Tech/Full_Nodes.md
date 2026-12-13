<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Nós integrais

Um nó integral mantém uma cópia completa da blockchain Zcash e verifica cada novo bloco e transação de acordo com as regras de consenso. Ao executar o seu próprio nó, você verifica a chain por conta própria, em vez de confiar no servidor de outra pessoa.

## Em resumo

<FaqGlance items='[{"label":"Zebra · Recomendado","text":"Zcash Foundation, escrito em Rust. Implementação independente. A carteira é separada (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternativa","text":"Valar Group com o Projeto Tachyon. Fork compatível com o consenso de Zebra, carteira separada.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Aposentado","text":"Electric Coin Company. Implementação original com a carteira integrada. Foi encerrado em 18 de julho de 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Qual usar:** instale Zebra (`zebrad`) hoje. zcashd foi descontinuado: o encerramento por fim do suporte ocorreu em 18 de julho de 2026, na altura de bloco 3417100, e esses nós não iniciam mais. O nó e a carteira agora são programas separados, e Zallet é executado com um nó e guarda as chaves.

## Sincronização e requisitos

| | Zebra | Zakura |
|---|---|---|
| **Versão mais recente** | 7.0.0 (30 out 2026) | 1.8.3 (5 nov 2026) |
| **Sincronização inicial** | Desde o bloco gênese, cerca de 20 horas, segundo a comparação da própria Zakura | Cerca de 5 vezes mais rápida, segundo Zakura |
| **Início rápido** | Nenhum | Snapshots da chain: cerca de 37 minutos para o arquivo, menos de 2 minutos para a versão podada |
| **Disco (mainnet)** | Cerca de 300 GB e aumentando | Cerca de 11 GB com um snapshot podado |
| **Hardware** | Recomenda-se 4 núcleos e 16 GB de RAM (mínimo de 2 núcleos e 4 GB) | Consulte o [guia de download](https://zakura.com/download/) |
| **Portas** | 8233 para mainnet, 18233 para testnet | Mesmas portas de protocolo |
| **Mais informações** | [Zebra Nó integral](/zcash-tech/zebra-full-node) | [Zakura Nó](/zcash-tech/zakura-node) |

As velocidades de sincronização e os tempos dos snapshots de Zakura são números informados pelo próprio projeto, não resultados de testes independentes.

> **Atualização NU7:** NU7 foi ativado na mainnet em 6 de novembro de 2026, na altura de bloco 3.543.405, e Zebra 7.0.0 oferece suporte a ele. Os nós da mainnet precisam executar uma versão compatível com NU7 para acompanhar a chain de consenso. Zebra 7 também atualiza o formato do banco de dados de v28 para v29 na primeira inicialização, sem ressincronização, mas Zebra 6.x não consegue ler a v29; portanto, voltar para uma versão anterior exige uma ressincronização completa. Faça backup do diretório `state/v28` antes de atualizar. Consulte os lançamentos de [Zebra](https://github.com/ZcashFoundation/zebra/releases) para ver a versão atual.

## O que um nó integral faz

Um nó integral executa uma cópia completa de uma blockchain e dá acesso aos recursos do protocolo. Ele mantém um registro completo de cada transação desde o bloco gênese, o que permite verificar a validade de novas transações e blocos à medida que são adicionados.

## As implementações

### Zebra

Zebra é um nó integral independente, pronto para produção, criado pela Zcash Foundation e escrito em Rust. Ele valida blocos e transações, participa da rede ponto a ponto e oferece uma interface RPC para aplicativos.

A carteira é um componente separado: [Zallet](https://github.com/zcash/zallet) é executado com um nó Zebra e gerencia chaves e saldos. Isso substitui zcashd, que agrupava o nó e a carteira em um único processo.

Para atender carteiras leves blindadas, o nó é executado junto a um indexador: o já estabelecido [lightwalletd](https://github.com/zcash/lightwalletd) ou o mais recente [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [O livro do Zebra](https://zebra.zfnd.org), com instruções de configuração
- [Zebra Nó integral](/zcash-tech/zebra-full-node): etapas de instalação, configuração e requisitos de hardware

### Zakura

Zakura é um segundo nó integral compatível com o consenso, derivado de Zebra e desenvolvido por Valar Group junto com o Projeto Tachyon. Ele segue as mesmas regras de protocolo e adiciona sincronização mais rápida, poda de blocos e uma camada de compatibilidade RPC zcashd. Consulte [Zakura Nó](/zcash-tech/zakura-node).

### zcashd (aposentado)

> **zcashd foi descontinuado.** A Electric Coin Company [anunciou a descontinuação](https://z.cash/support/zcashd-deprecation/). O encerramento automático por fim do suporte ocorreu em 18 de julho de 2026, na altura de bloco 3417100: todos os nós zcashd 6.20.0 sem modificações foram encerrados nessa altura e se recusam a reiniciar, e o software não oferece suporte a NU6.3. Use Zebra. Se você tem uma zcashd `wallet.dat`, siga o [Guia de migração: zcashd para zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd era o nó integral original do Zcash, desenvolvido e mantido pela Electric Coin Company, e disponibilizava suas funções para aplicativos por meio de uma interface RPC. [lightwalletd](https://github.com/zcash/lightwalletd) é um exemplo de aplicativo criado sobre um nó integral para que desenvolvedores possam oferecer carteiras leves blindadas e compatíveis com celulares sem se comunicar diretamente com o nó. Referência: [o livro do zcashd](https://zcash.github.io/zcash/).

## Por que executar seu próprio nó

- **Saúde da rede.** Cada nó apoia a descentralização, ajuda a impedir o controle adversarial e mantém a rede resiliente a algumas formas de interrupção. Os servidores de DNS seed divulgam uma lista de nós confiáveis para que as transações possam se propagar.
- **Verificação independente.** Você verifica cada transação e bloco por conta própria, evitando alguns riscos à privacidade de usar um serviço de terceiros para fazer essa verificação.
- **Conexões privadas.** Seu próprio nó pode se conectar à rede por meio de [Tor](https://zcash.github.io/zcash/user/tor.html), e outros usuários podem então acessar seu nó com privacidade pelo endereço .onion dele.
- **Mineração.** Mineradores precisam de um nó integral para as RPCs de mineração, como `getblocktemplate` e `getmininginfo`. Consulte [O guia de mineração](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) ou a página do Fórum da comunidade para [Zcash Mineradores](https://forum.zcashcommunity.com/c/mining/13).
- **Dados da rede.** Exemplos de plataformas: [Zcash Explorador de blocos](https://mainnet.zcashexplorer.app) e [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Você também pode ajudar executando testes, propondo melhorias e fornecendo métricas.

## Erros comuns

- Compilar ou instalar zcashd e esperar que o nó funcione. zcashd foi encerrado na altura de descontinuação e não vai reiniciar.
- Executar um nó e presumir que sua carteira móvel agora o utiliza. Uma carteira leve continua se comunicando com o servidor para o qual está configurada até você apontá-la para o seu. Consulte [Nós de carteiras leves](/zcash-tech/lightwallet-nodes).
- Executar apenas `zebrad` e esperar que carteiras leves se conectem. O nó precisa de um indexador junto a ele: lightwalletd ou [Zaino](/zcash-tech/zaino).
- Procurar RPCs de carteira no nó. As chaves e os saldos passaram para Zallet.

## Páginas relacionadas

- [Zebra Nó integral](/zcash-tech/zebra-full-node) - instalar, configurar e executar o nó recomendado
- [Zakura Nó](/zcash-tech/zakura-node) - a segunda implementação de nó, derivada de Zebra
- [Nós de carteiras leves](/zcash-tech/lightwallet-nodes) - os servidores consultados pelas carteiras leves
- [Zaino](/zcash-tech/zaino) - o indexador Rust que atende carteiras leves
- [Zinder](/zcash-tech/zinder) - o indexador alfa do Zcash Foundation para Zebra e Zakura
- [Executando serviços Zcash no NixOS](/guides/zcash-nixos) - Zebra, Zakura e os indexadores como serviços NixOS isolados com zcash.nix
- [Zcash Sincronização da carteira](/zcash-tech/zcash-wallet-syncing) - por que a sincronização funciona dessa maneira

## Para saber mais

- [Documentação de suporte](https://zcash.readthedocs.io/en/latest/)
- [servidor Discord](https://discord.gg/zcash) ou entre em contato pelo [X](https://X.com/ZecHub)
