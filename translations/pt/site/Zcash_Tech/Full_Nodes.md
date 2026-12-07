<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Nós completos

Um nó completo mantém uma cópia completa da blockchain Zcash e verifica cada novo bloco e transação em relação às regras de consenso. Executar seu próprio nó significa verificar a cadeia por conta própria, em vez de confiar no servidor de outra pessoa.

## Em resumo

<FaqGlance items='[{"label":"Zebra · Recommended","text":"Zcash Foundation, written in Rust. Independent implementation. Wallet is separate (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternative","text":"Valar Group with Project Tachyon. Consensus-compatible fork of Zebra, wallet separate.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Retired","text":"Electric Coin Company. Original implementation with the wallet built in. Halted on 18 July 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **Qual usar:** instale Zebra (`zebrad`) hoje. zcashd foi descontinuado: a parada por fim do suporte ocorreu em 18 de julho de 2026, na altura do bloco 3417100, e esses nós não iniciam mais. O nó e a carteira agora são programas separados, e Zallet se conecta a um nó e armazena as chaves.

## Sincronização e requisitos

| | Zebra | Zakura |
|---|---|---|
| **Versão mais recente** | 7.0.0 (30 de out. de 2026) | 1.8.3 (5 de nov. de 2026) |
| **Sincronização inicial** | Desde o bloco gênese, cerca de 20 horas, segundo a comparação do próprio Zakura | Cerca de 5x mais rápido, segundo Zakura |
| **Início rápido** | Nenhum | Instantâneos da cadeia: arquivo em cerca de 37 minutos, podado em menos de 2 minutos |
| **Disco (mainnet)** | Cerca de 300 GB e aumentando | Cerca de 11 GB com um instantâneo podado |
| **Hardware** | Recomendados 4 núcleos e 16 GB de RAM (mínimo de 2 núcleos e 4 GB) | Consulte [guia de download](https://zakura.com/download/) |
| **Portas** | 8233 para mainnet, 18233 para testnet | Mesmas portas de protocolo |
| **Mais informações** | [Nó completo Zebra](/zcash-tech/zebra-full-node) | [Nó Zakura](/zcash-tech/zakura-node) |

As velocidades de sincronização e os tempos dos instantâneos para Zakura são dados fornecidos pelo próprio projeto, não resultados de testes independentes.

> **Atualização NU7:** NU7 foi ativado na mainnet em 6 de novembro de 2026, na altura do bloco 3,543,405, e Zebra 7.0.0 oferece suporte a ele. Os nós da mainnet precisam executar uma versão compatível com NU7 para acompanhar a cadeia de consenso. A versão 7 do Zebra também atualiza o formato do banco de dados de v28 para v29 na primeira inicialização, sem exigir nova sincronização, mas o Zebra 6.x não consegue ler v29, então reverter para uma versão anterior exige uma sincronização completa. Faça backup do diretório `state/v28` antes de atualizar. Consulte [Lançamentos do Zebra](https://github.com/ZcashFoundation/zebra/releases) para ver a versão atual.

## O que um nó completo faz

Um nó completo executa uma cópia completa de uma blockchain e dá acesso aos recursos do protocolo. Ele mantém um registro completo de cada transação desde o bloco gênese, para que possa verificar a validade de novas transações e blocos à medida que são adicionados.

## As implementações

### Zebra

Zebra é um nó completo independente e pronto para produção, criado pela Zcash Foundation e escrito em Rust. Ele valida blocos e transações, participa da rede ponto a ponto e disponibiliza uma interface RPC para aplicativos.

A carteira é um componente separado: [Zallet](https://github.com/zcash/zallet) se conecta a um nó Zebra e gerencia chaves e saldos. Isso substitui zcashd, que reunia o nó e a carteira em um único processo.

Para atender carteiras leves protegidas, o nó é executado junto a um indexador: o já consolidado [lightwalletd](https://github.com/zcash/lightwalletd) ou o mais recente [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [O Livro do Zebra](https://zebra.zfnd.org), para instruções de configuração
- [Nó completo do Zebra](/zcash-tech/zebra-full-node): etapas de instalação, configuração e requisitos de hardware

### Zakura

Zakura é um segundo nó completo compatível com o consenso, derivado de Zebra e desenvolvido por Valar Group em conjunto com Project Tachyon. Ele segue as mesmas regras de protocolo e adiciona sincronização mais rápida, poda de blocos e uma camada de compatibilidade RPC do zcashd. Consulte [Nó Zakura](/zcash-tech/zakura-node).

### zcashd (descontinuado)

> **zcashd foi descontinuado.** O [anunciou a descontinuação](https://z.cash/support/zcashd-deprecation/) de Electric Coin Company. A parada automática por fim do suporte ocorreu em 18 de julho de 2026, na altura do bloco 3417100: todos os nós zcashd 6.20.0 sem modificações foram desligados nessa altura e se recusam a reiniciar, e o software não oferece suporte a NU6.3. Use Zebra. Se você tiver um `wallet.dat` de zcashd, siga as instruções em [Guia de migração: zcashd para zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd era o nó completo original de Zcash, desenvolvido e mantido pela Electric Coin Company, e disponibilizava suas funções para aplicativos por meio de uma interface RPC. [lightwalletd](https://github.com/zcash/lightwalletd) é um exemplo de aplicativo criado com base em um nó completo, para que desenvolvedores possam oferecer carteiras leves protegidas e compatíveis com dispositivos móveis sem se comunicar diretamente com o nó. Referência: [O livro do zcashd](https://zcash.github.io/zcash/).

## Por que executar seu próprio nó

- **Saúde da rede.** Cada nó contribui para a descentralização, ajuda a evitar o controle por agentes mal-intencionados e mantém a rede resiliente a algumas formas de interrupção. Os semeadores DNS disponibilizam uma lista de nós confiáveis para que as transações possam se propagar.
- **Verificação independente.** Você verifica cada transação e bloco por conta própria, evitando alguns riscos à privacidade de usar um serviço de terceiros para fazer essa verificação por você.
- **Conexões privadas.** Seu próprio nó pode se conectar à rede por meio do [Tor](https://zcash.github.io/zcash/user/tor.html), e outros usuários podem então acessar seu nó de forma privada pelo endereço .onion dele.
- **Mineração.** Os mineradores precisam de um nó completo para as chamadas RPC de mineração, como `getblocktemplate` e `getmininginfo`. Consulte [O Guia de Mineração](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) ou a página do Fórum da Comunidade sobre [Mineradores de Zcash](https://forum.zcashcommunity.com/c/mining/13).
- **Dados da rede.** Exemplos de plataformas: [Explorador de blocos do Zcash](https://mainnet.zcashexplorer.app) e [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). Você também pode ajudar executando testes, propondo melhorias e fornecendo métricas.

## Erros comuns

- Compilar ou instalar zcashd esperando obter um nó funcional. zcashd parou na altura de descontinuação e não será reiniciado.
- Executar um nó e presumir que sua carteira móvel agora o utiliza. Uma carteira leve continua se comunicando com o servidor para o qual está configurada até que você a direcione ao seu próprio nó. Consulte [Nós de carteiras leves](/zcash-tech/lightwallet-nodes).
- Executar apenas `zebrad` e esperar que as carteiras leves se conectem. O nó precisa ter um indexador ao lado, seja lightwalletd ou [Zaino](/zcash-tech/zaino).
- Procurar RPCs da carteira no nó. As chaves e os saldos passaram para Zallet.

## Páginas relacionadas

- [Nó completo Zebra](/zcash-tech/zebra-full-node) - instalar, configurar e executar o nó recomendado
- [Nó Zakura](/zcash-tech/zakura-node) - a segunda implementação de nó, derivada de Zebra
- [Nós de carteira leve](/zcash-tech/lightwallet-nodes) - os servidores consultados pelas carteiras leves
- [Zaino](/zcash-tech/zaino) - o indexador Rust que atende carteiras leves
- [Zinder](/zcash-tech/zinder) - o indexador alfa de Zcash Foundation para Zebra e Zakura
- [Executando serviços do Zcash no NixOS](/guides/zcash-nixos) - Zebra, Zakura e os indexadores como serviços NixOS isolados com zcash.nix
- [Sincronização da carteira Zcash](/zcash-tech/zcash-wallet-syncing) - por que a sincronização funciona da maneira como funciona

## Para saber mais

- [Documentação de suporte](https://zcash.readthedocs.io/en/latest/)
- [Servidor do Discord](https://discord.gg/zcash) ou entre em contato pelo [X](https://X.com/ZecHub)