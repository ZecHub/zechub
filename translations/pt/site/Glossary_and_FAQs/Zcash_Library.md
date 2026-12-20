# Zcash Biblioteca

Um glossário abrangente de termos, conceitos e recursos importantes relacionados ao Zcash. Esta é a biblioteca central para consultar termos de notas de versão, tópicos de fóruns ou registros de alterações de carteiras.

<LibraryTools letters="A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z" />


## A

| Termo | Definição |
|------|-----------|
| Ações | Em vez de criar várias provas individuais para cada gasto e saída, o protocolo Orchard as combina em uma única ação. |
| Endereços | O Zcash tem endereços blindados (zaddr) e transparentes (taddr). Os endereços unificados (UA) agrupam vários tipos de receptor para que uma carteira de envio possa escolher aquele que é compatível com os dois lados. Especificado em [ZIP 316](https://zips.z.cash/zip-0316). [Endereços unificados](/zcash-tech/unified-addresses) |
| Chamada do Arborist | Uma chamada quinzenal que aborda atualizações de desenvolvimento e pesquisa do protocolo Zcash. Realizada no Fórum da Comunidade Zcash e no Discord. [Notas da reunião](https://github.com/ZcashCommunityGrants/arboretum-notes) / [Anúncios do fórum](https://forum.zcashcommunity.com) |
| Blindagem automática | Permite que usuários (mais especificamente, suas carteiras) movam automaticamente fundos de um endereço transparente para o pool ZEC blindado mais recente. |

## B

| Termo | Definição |
|------|-----------|
| Benchmarking | Mineradores podem enviar métricas sobre a eficiência de vários hardwares usados para minerar Zcash. [Veja aqui](https://zcashbenchmarks.info) |
| Bloco | Um bloco é um registro na blockchain Zcash que contém um conjunto de transações enviadas pela rede. Em média, um novo bloco é acrescentado à blockchain aproximadamente a cada 25 segundos (75 segundos antes da ativação de NU7, em novembro de 2026). |
| Explorador de blocos | Uma ferramenta online para consultar todas as transações, passadas e atuais, na blockchain. [Zcash Explorador de blocos](https://zcashexplorer.app/) |
| Blogs | [ZODL Blog (anteriormente Electric Coin Co)](https://zodl.com/blog/) / [Zcash Foundation Blog](https://zfnd.org/blog/) / [ZecHub Newsletter](https://zechub.substack.com/) |
| Blossom | A 3ª grande atualização da rede do Zcash. [Mais informações](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#blossom) |

## C

| Termo | Definição |
|------|-----------|
| Canopy | A 5ª grande atualização da rede do Zcash. [Mais informações](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#canopy) |
| Esquema de compromisso | Permite que quem faz um compromisso se comprometa com um polinômio por meio de uma string curta, que pode ser usada por um verificador para confirmar as avaliações alegadas do polinômio comprometido. É útil para reduzir os custos de comunicação no protocolo Zcash. |
| Comunidade | [Fórum oficial da comunidade Zcash](https://forum.zcashcommunity.com) / [Zcash Comunidade Discord](https://discord.com/channels/669694001464737815/669694001921654794) / [Zcash P&D Discord](https://discord.com/invite/6AK7keWFaK) / [Reddit](https://www.reddit.com/r/zec/) / [Telegram](https://t.me/Zcash_Community) / [X](https://x.com/zcash) |
| Crosslink | Um projeto de consenso híbrido proposto que executaria proof of stake junto com o proof of work existente do Zcash. Shielded Labs lidera o trabalho e mantém uma rede de testes, a Feature Net, no repositório `crosslink_monolith`. O repositório do protótipo anterior `zebra-crosslink` foi desativado em novembro de 2026. Crosslink não faz parte do Zcash atualmente. [Protocolo Crosslink](/zcash-tech/crosslink-protocol) |
| CrossPay | Um recurso da carteira ZODL que permite gastar ZEC blindado enquanto o destinatário recebe o pagamento no ativo e na chain de sua preferência, por meio de NEAR Intents, em vez de uma corretora centralizada. |
| Cypherpunk Zero | Um universo criativo e esforço colaborativo entre ECC, o ilustrador Stranger Wolf, Mighty Jaxx e parceiros selecionados do ecossistema. [Cypherpunk Zero nas redes sociais](https://x.com/cypherpunkZero) / [OpenSea Coleção](https://opensea.io/collection/cypherpunk-zero) |

## D

| Termo | Definição |
|------|-----------|
| DeFi | Projetos que integram ZEC à DeFi: [Maya Protocol](https://www.mayaprotocol.com/ecosystem#user-interfaces/) / [NEAR Intents](https://near-intents.org/) / [ZenRock](https://app.zenrocklabs.io/) / [ShapeShift](https://app.shapeshift.com/) / [LeoDex](https://leodex.io/) / [THORSwap](https://app.thorswap.finance/) |
| Desblindagem | Refere-se a uma transação enviada de um zaddr (endereço blindado) para um taddr (endereço transparente). A origem da transação não fica visível, mas os fundos entram em um pool de valor visível publicamente. |
| Recursos para desenvolvedores | [Recursos para desenvolvedores](https://www.zcashcommunity.com/developers/) |
| Documentação | [Documentação oficial](https://zcash.readthedocs.io/en/latest/) |

## E

| Termo | Definição |
|------|-----------|
| ECC | A Electric Coin Company, equipe que lançou o protocolo Zcash, anteriormente conhecida como Zcash Company. Toda a sua equipe de engenharia se demitiu em janeiro de 2026 após uma disputa de governança com o conselho da Bootstrap e, em seguida, formou a ZODL. |
| ECDSA | O algoritmo de assinatura digital de curva elíptica é um esquema de assinatura digital criptograficamente seguro. O algoritmo de assinatura/verificação ECDSA depende da multiplicação de pontos em curvas elípticas. |
| Educação | Vídeos educativos que explicam Zcash [aqui](https://www.zcashcommunity.com/zcash-education/) |
| Memorandos criptografados | Um campo adicional para transações enviadas a endereços blindados, visível ao destinatário de um pagamento. O memorando criptografado é visível apenas para o remetente e o destinatário. |
| Equihash | O algoritmo de mineração proof-of-work com foco em memória usado no Zcash. |
| Eventos | O calendário de eventos relacionados ao Zcash pode ser consultado em [Luma](https://luma.com/zcash) e [Zcash Foundation](https://zfnd.org/zf-events/) |
| Corretoras | [Lista de corretoras que oferecem suporte ao Zcash](https://z.cash/exchanges/) |

## F

| Termo | Definição |
|------|-----------|
| Fiat-Shamir | Uma técnica para transformar uma prova interativa de conhecimento em uma assinatura digital baseada nela. Assim, é possível provar publicamente um fato (por exemplo, o conhecimento de um segredo) sem revelar as informações subjacentes. |
| Verificação formal | Provar matematicamente que um sistema se comporta exatamente como especificado, em vez de depender apenas de testes. O circuito de ação Ironwood foi verificado dessa forma por colaboradores da zkSecurity e da ZODL usando o provador de teoremas Lean, para demonstrar a ausência de falhas de solidez. |
| Recompensa dos fundadores | A parcela original de 20 por cento de cada recompensa de bloco destinada aos fundadores, ECC e Zcash Foundation. Ela terminou no primeiro halving, em novembro de 2020, e foi substituída pelo Fundo de Desenvolvimento, cuja parcela atualmente é Zcash Community Grants, e pelo cofre do Fundo de Desenvolvimento Diferido (consulte NU6). |
| Free2Z | Uma ferramenta para conteúdo anônimo e doações privadas, viabilizada por Zcash. [Free2Z](https://free2z.com) |
| FROST | Esquema de assinatura limiar Schnorr otimizado para rodadas flexíveis. [Artigo de pesquisa](https://eprint.iacr.org/2020/852) |

## G

| Termo | Definição |
|------|-----------|
| Governança | As decisões do processo ZIP são registradas na especificação Zcash, assim como no software que executa a rede. As mudanças são ratificadas on-chain quando a maioria da rede adota a atualização e ela não rompe o consenso. [Histórico completo do protocolo](https://zfnd.org/protocol-agreements-and-major-decisions/) |

## H

| Termo | Definição |
|------|-----------|
| Halo | Permite atualizações de circuitos sem a necessidade de configurações confiáveis, tornando o protocolo blindado Zcash mais adaptável a melhorias e extensões futuras. [Explicação técnica](https://z.cash/learn/what-is-halo-for-zcash/) |
| Carteira HD | Carteiras determinísticas hierárquicas geram uma série de pares de chaves a partir de uma única seed, oferecendo praticidade e facilidade de gerenciamento, além de segurança de alto nível. |
| Heartwood | A 4ª grande atualização da rede do Zcash. [Mais informações](https://z.cash/upgrade/heartwood/) |

## I

| Termo | Definição |
|------|-----------|
| Índice | O índice ZCX da CoinDesk representa uma cotação spot em tempo real, equivalente em USD, do Zcash. [Índice de preços](https://www.coindesk.com/indices/zcx/) |
| Integrações | Você pode aceitar Zcash payments por meio de vários provedores terceirizados. [Processadores de pagamento](/using-zcash/payment-processors) |
| Sistema de prova interativa | Uma máquina abstrata que modela a computação como a troca de mensagens entre duas partes: um provador e um verificador. |
| Investimento | Há diversas opções financeiras disponíveis para investidores institucionais ou escritórios familiares que desejam ter exposição ao Zcash. [Lista completa](https://z.cash/investors/) |
| Ironwood | Atualização da rede NU6.3, ativa na mainnet desde o bloco 3.428.143, em 28 de julho de 2026. Ironwood adiciona um novo pool blindado baseado no circuito Orchard corrigido e sela o pool Orchard original, para que qualquer pessoa possa verificar se a oferta em circulação é legítima. Suas regras de consenso estão especificadas em [ZIP 258](https://zips.z.cash/zip-0258). [Ironwood](/zcash-tech/ironwood) |

## J

| Termo | Definição |
|------|-----------|
| JubJub | Uma curva elíptica projetada para ser implementada de forma eficiente em circuitos zk-SNARK. |

## K

| Termo | Definição |
|------|-----------|
| Carteira Keystone | Uma carteira de hardware isolada da rede, com suporte nativo a Zcash (blindado Orchard), compatível com ZODL para assinatura offline. [Keystone](https://keyst.one) |

## L

| Termo | Definição |
|------|-----------|
| Camada 1 | Refere-se a uma rede base e à infraestrutura subjacente. Blockchains de camada 1 podem validar e finalizar transações sem precisar de outra rede. Zcash é uma blockchain L1. |
| librustzcash | Um espaço de trabalho Rust que contém todos os crates e dependências para trabalhar com Zcash. [repositório](https://github.com/zcash/librustzcash) |
| lightwalletd | Um servidor sem estado que fornece informações da blockchain a light clients. [lightwalletd](https://zcash.readthedocs.io/en/latest/rtd_pages/lightclient_support.html) |

## M

| Termo | Definição |
|------|-----------|
| Métricas | As métricas da rede estão disponíveis [aqui](https://tokenterminal.com/explorer/projects/zcash/metrics/all) |
| Metadados | Dados gerados junto com uma transação Zcash do usuário. Podem incluir a altura do bloco, a versão da transação ou a altura de expiração etc. |
| SDK para dispositivos móveis | Um SDK leve que conecta Android ao Zcash, permitindo que aplicativos Android de terceiros enviem e recebam transações blindadas. [GitHub](https://github.com/zcash/zcash-android-wallet-sdk) |
| Mineração | O processo em que, para cada bloco, nós da rede Zcash competem realizando cálculos matemáticos complexos para encontrar uma solução com base em uma dificuldade que se ajusta automaticamente. [Guia](https://z.cash/mining-zcash/) |
| Mult assinatura | Um endereço que exige assinaturas de várias chaves privadas para gastar fundos. Scripts nativos de multisig funcionam apenas com endereços transparentes. A assinatura limiar blindada está sendo desenvolvida com FROST. |

## N

| Termo | Definição |
|------|-----------|
| Mecanismo de sustentabilidade da rede (NSM) | Uma proposta de Shielded Labs para queimar uma parcela das taxas de transação, evitando que o orçamento de segurança de longo prazo do protocolo dependa inteiramente da emissão. Especificada em ZIP 234, em análise em 2026. |
| Nighthawk | Uma antiga carteira móvel Zcash da Nighthawk Apps. Suas carteiras Zcash não recebem mais manutenção, e a Nighthawk Wallet 3.0 foi criada para DarkFi. Para mover fundos de uma seed antiga da Nighthawk, consulte [Recuperação de fundos](/using-zcash/recovering-funds). |
| Carteira Noir | Uma carteira de extensão para navegador Zcash com suporte da Zcash Community Grants, criada para conectar ZEC blindado diretamente a aplicativos de navegador, sem depender de códigos QR e transferências manuais. [zknoir.com](https://www.zknoir.com/) |
| NU5 | A 6ª grande atualização da rede do Zcash, que introduz o pool blindado Orchard e os endereços unificados. [Mais informações](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu5) |
| NU6 | A 7ª grande atualização da rede do Zcash, que ajustou o subsídio de bloco para financiar o programa Zcash Community Grants e o cofre do Fundo de Desenvolvimento Diferido. Ativada no fim de 2024. [Mais informações](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu6) |
| NU7 | A atualização da rede posterior a Ironwood, ativada na mainnet na altura 3.543.405, em 6 de novembro de 2026 (UTC). Segundo [ZIP 259](https://zips.z.cash/zip-0259), ela traz blocos de 25 segundos (ZIP 218), o Mecanismo de sustentabilidade da rede com reciclagem de taxas (ZIPs 235 e 237) e o fim das transações da versão 4, que torna os fundos de Sprout impossíveis de gastar (ZIP 2003). Ela não adiciona um novo formato de transação; Tachyon e os ativos blindados Zcash não fazem parte dela. |

## O

| Termo | Definição |
|------|-----------|
| Sincronização oblivious | Um método em desenvolvimento no Projeto Tachyon que permite que uma carteira solicite os dados necessários a um servidor não confiável sem revelar quais notes está consultando. O servidor nunca descobre seus nulificadores, pois o protocolo faz com que eles evoluam de forma não vinculável. [Texto explicativo](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Orchard | O pool blindado introduzido em NU5. Ironwood o selou depois que uma falha de solidez foi encontrada, então você não pode mais enviar nem receber dentro de Orchard. Os fundos só podem sair pela catraca. [Pools blindados](/using-zcash/shielded-pools) |
| Overwinter | A 1ª atualização da rede do Zcash. [Mais informações](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#overwinter) |

## P

| Termo | Definição |
|------|-----------|
| Pagamentos | É possível usar Zcash para compras do dia a dia por meio de vários provedores de pagamento. [Aplicativos de pagamento](https://z.cash/pay-with-zcash/) |
| PCD (dados com prova) | Uma primitiva em que os dados vêm acompanhados de uma prova de sua própria correção; assim, combinar dados também combina as provas. O Projeto Tachyon reconstrói o protocolo blindado em torno de PCD, permitindo que cada carteira carregue uma prova recursiva de que seu próprio saldo está correto, em vez de reexaminar a chain. A implementação Zcash é [Ragu](https://github.com/tachyon-zcash/ragu), que segue Halo e não precisa de configuração confiável. |
| Rede ponto a ponto | Redes P2P se baseiam no conceito de descentralização. São a arquitetura fundamental da tecnologia blockchain. |
| PIR (recuperação privada de informações) | Técnicas que permitem buscar um registro em um servidor sem que ele saiba qual registro você solicitou. Está sendo pesquisada ativamente para o Zcash como uma forma de carteiras leves recuperarem o que precisam sem revelar o que estão procurando. |
| Podcast | [Radiolab (Cerimônia Zcash)](https://archive.org/details/radiolab_podcast17crypto_zcash_ceremony) / [RealVisionFinance](https://www.youtube.com/watch?v=ibA_4kwd_YI) / [EthDenver](https://www.youtube.com/watch?v=t62isi58XcQ) / [UpOnlyPodcast](https://www.youtube.com/watch?v=AjC9T938o3Q) / [Zcast em espanhol](https://www.youtube.com/@ZcastEsp) |

## Q

| Termo | Definição |
|------|-----------|
| QR Code | Um código legível por máquina usado para codificar endereços Zcash para facilitar a leitura. Unified Addresses (UAs) geralmente são compartilhados por meio de códigos QR em carteiras Zcash modernas. |
| Recuperabilidade quântica | Uma propriedade das notes Ironwood, especificada em [ZIP 2005](https://zips.z.cash/zip-2005), que mantém recuperável o registro on-chain de uma moeda caso um computador quântico futuro quebre a criptografia que a protege hoje. É um caminho de recuperação, não uma resistência quântica, e se aplica a notes Ironwood, não a fundos Sprout, Sapling ou Orchard existentes. |

## R

| Termo | Definição |
|------|-----------|
| Frase de recuperação | Uma sequência de 12 ou 24 palavras usada para fazer backup e restaurar uma carteira. Na Zcash, essa frase regenera as chaves de gastos e de visualização, sendo essencial para recuperar fundos e garantir a segurança. |

## S

| Termo | Definição |
|------|-----------|
| Sapling | Uma grande atualização da rede que introduziu melhorias significativas de eficiência para transações blindadas e abriu caminho para a adoção em dispositivos móveis. Ativada no bloco 419200. |
| Divulgação seletiva | Permite que o proprietário de um endereço blindado compartilhe seletivamente chaves de visualização ou divulgações de pagamento com terceiros, mantendo os dados privados para todas as outras pessoas. |
| Endereço blindado | Também chamado de zaddr. Começa com z. Oculta o remetente, o destinatário, o valor e o memorando usando zk-SNARKs. |
| Shielded Labs | Uma organização independente que trabalha na economia do protocolo e no consenso do Zcash. Atualmente lidera Crosslink e o Network Sustainability Mechanism. [GitHub](https://github.com/ShieldedLabs) |
| Transação blindada | Uma transação realizada exclusivamente entre endereços blindados. Totalmente privada na blockchain. |
| Sol/s | Soluções por segundo: mede o desempenho da mineração de Equihash. |
| Chave de gastos | A chave privada que permite gastar fundos de um endereço blindado (também permite ver o saldo e o histórico). |
| Sprout | A versão original do protocolo blindado do Zcash (lançada em 2016). |

## T

| Termo | Definição |
|------|-----------|
| Tachyon | O programa de escalabilidade do Zcash. Não faz parte do NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) e não tem data de ativação. Ele afasta as carteiras da leitura de cada bloco e as direciona para um estado de carteira com provas, sincronização oblivious e estado de nó podável, com o objetivo de alcançar milhares de transações blindadas por segundo. [Site do projeto](https://tachyon.z.cash/overview/) |
| TAZ | Zcash de testnet (moeda de teste sem valor). |
| Testnet | Uma blockchain separada para testar atualizações e recursos antes da mainnet. |
| Camada de finalização posterior (TFL) | Pesquisa sobre a adição de uma camada de finalização após a chain de proof-of-work do Zcash, para que blocos recentes possam ser finalizados sem substituir a mineração. O Crosslink é o design que surgiu dessa pesquisa. |
| Transação | Um pagamento entre usuários, enviado à rede e confirmado posteriormente em um bloco. |
| Expiração da transação | Um limite de altura de bloco que determina quando um pagamento ainda não minerado pode ser incluído. Um pagamento comum com altura de expiração N diferente de zero pode ser minerado no bloco N ou antes, mas não no N+1. A altura 0 desativa a expiração. Isso não é um temporizador de reembolso automático. [ZIP 203](https://zips.z.cash/zip-0203) |
| Taxa de transação | Calculada pela carteira com base nas ações lógicas da transação ([ZIP 317](https://zips.z.cash/zip-0317)). Desde o bloco 3.590.000 da Mainnet (19 de novembro de 2026), ela é de 1.000 zatoshis por ação, ou pelo menos 0,00002 ZEC ([ZIP 2009](https://zips.z.cash/zip-2009)); antes disso, era de 5.000 por ação e pelo menos 0,0001 ZEC. Os nós podem se recusar a retransmitir uma transação que pague menos. [Mais informações](/using-zcash/transactions#zcash-fees) |
| Endereço transparente | Também chamado de taddr. Começa com t. Totalmente público (como o Bitcoin). |
| Transação transparente | Uma transação realizada exclusivamente entre endereços transparentes: tudo fica visível publicamente. |
| Catraca | A regra contábil que acompanha quanto valor entra e sai de cada pool blindado, para que nenhum pool libere mais do que recebeu. Usada em todas as transições entre pools ao longo da história do Zcash e atualmente protegendo a migração de Orchard para Ironwood. [Mais informações](/zcash-tech/the-turnstile) |

## U

| Termo | Definição |
|------|-----------|
| Unified Address | Formato moderno de endereço (introduzido em NU5) que funciona tanto para pagamentos transparentes quanto blindados em uma única string. |
| Ativação de atualização | A altura de bloco específica em que uma atualização da rede (por exemplo, NU5, NU6) é ativada automaticamente. |

## V

| Termo | Definição |
|------|-----------|
| Viewing Key | Uma chave privada que permite ver o saldo e o histórico de transações de um endereço blindado, sem poder gastar os fundos. |

## W

| Termo | Definição |
|------|-----------|
| Carteira | Software ou hardware que armazena chaves privadas e permite enviar e receber ZEC. Entre as carteiras ativas estão ZODL (iOS/Android), Zingo! (dispositivos móveis/computadores), Zkool (dispositivos móveis/computadores), Zallet (carteira de nó integral, em versão beta) e Keystone (hardware). Para ver a lista completa, consulte [Zcash Carteiras do ecossistema](https://z.cash/ecosystem/?wallets=#tag-wallets) |
| WebZjs | O primeiro SDK de JavaScript para Zcash, criado por ChainSafe para ambientes de navegador. Ele é a base do Shielded Wallet snap da Zcash, que levou pagamentos blindados do ZEC para o MetaMask. |

## X

| Termo | Definição |
|------|-----------|

## Y

| Termo | Definição |
|------|-----------|
| YWallet | Uma carteira Zcash com foco em privacidade que oferece suporte a Orchard, Sapling e endereços transparentes, conhecida pela sincronização rápida. Não é mais mantida: seu desenvolvedor confirmou que ela não será atualizada para Ironwood e, por isso, não consegue mais acompanhar a rede. Zkool, do mesmo desenvolvedor, é a sucessora mantida. |

## Z

| Termo | Definição |
|------|-----------|
| Zcash | Criptomoeda com foco em privacidade que usa zk-SNARKs. Conecta pagamentos transparentes (no estilo do Bitcoin) e totalmente blindados. |
| Zcash Foundation | Organização independente sem fins lucrativos que apoia o ecossistema do Zcash, financia o desenvolvimento e promove a privacidade. |
| Rede do Zcash | Rede ponto a ponto de nós que valida transações e mantém a blockchain. |
| ZEC | O código oficial da moeda do Zcash. |
| Pilha Z3 | Os três programas que, juntos, substituem o zcashd: Zebra para o nó, Zaino para a indexação e Zallet para a carteira. [Pilha Z3](/zcash-tech/z3-stack) |
| Zerocash | O protocolo acadêmico (2014) no qual o Zcash se baseia. |
| Zaino | Um indexador que fornece dados da carteira a partir de um nó Zebra, escrito em Rust por Zingo Labs. Ele assume o trabalho de indexação que o zcashd fazia para carteiras light. [Zaino](/zcash-tech/zaino) |
| Zakura | Um nó integral Zcash independente, desenvolvido para escalar e liderado por Sean Bowe e Dev Ojha. Ele sincroniza mais rápido, poda blocos nativamente e pode executar zcashd sobre si mesmo para softwares que ainda dependem dele. [Zakura nó](/zcash-tech/zakura-node) |
| Zallet | A carteira que substitui a carteira zcashd. Migre uma carteira `wallet.dat` existente em vez de começar do zero. [Zallet](/zcash-tech/zallet) e o guia rápido de referência do [Zallet](/using-zcash/zallet-quick-reference-guide) |
| Zebra | O nó integral que substitui o zcashd, mantido pela Zcash Foundation. Use-o se precisar de um nó validador. [Zebra nó integral](/zcash-tech/zebra-full-node) |
| zcashd | O nó integral e a carteira originais do Zcash, agora descontinuados. A versão 6.20.0 encerrou a própria execução no bloco 3417100, em 18 de julho de 2026, e nunca teve suporte ao NU6.3. Use a pilha Z3 ou Zakura. [Guia de migração](/guides/migration-guide-zcashd-to-zebrad-zallet) |
| ZIP | Proposta de melhoria do Zcash: o processo de governança da comunidade usado para propor e ratificar mudanças no protocolo. [ZIP Repositório](https://github.com/zcash/zips) |
| ZODL | Laboratório de desenvolvimento aberto do Zcash. A organização independente foi fundada no início de 2026 por Josh Swihart e pela antiga equipe de engenharia do Electric Coin Company, depois que eles pediram demissão devido a uma disputa de governança com o Bootstrap. Ela arrecadou mais de US$ 25 milhões em financiamento seed em março de 2026 e mantém a carteira ZODL, renomeada de Zashi em fevereiro de 2026. [zodl.com](https://zodl.com) |
| zk-SNARKs | Argumentos sucintos não interativos de conhecimento zero: a criptografia que viabiliza as transações blindadas do Zcash. Permite provar uma afirmação (por exemplo, um gasto válido) sem revelar nenhuma informação secreta. |
| ZSA (ativos blindados do Zcash) | Tokens emitidos por usuários que herdam a privacidade blindada do Zcash, permitindo que ativos além do ZEC circulem em privado na rede. Especificado em [ZIP 226](https://zips.z.cash/zip-0226). Não faz parte do NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) e não tem data de ativação. |

---

**Última atualização:** outubro de 2026
**Quer contribuir?** [Edite esta página no GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/Zcash_Library.md)
