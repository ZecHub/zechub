# Zcash Biblioteca

Um glossário abrangente de termos-chave, conceitos e recursos relacionados a Zcash. Esta é a biblioteca única para consultar termos das notas de lançamento, discussões em fóruns ou registros de alterações de carteiras.

<LibraryTools letters="A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z" />


## A

| Termo | Definição |
|------|-----------|
| Ações | Em vez de criar várias provas individuais para cada Gasto e Saída, o protocolo Orchard os combina em uma única Ação. |
| Endereços | Zcash tem endereços protegidos (zaddr) e transparentes (taddr). Os endereços unificados (UA) agrupam vários tipos de destinatário para que uma carteira de envio possa escolher o melhor tipo compatível com ambas as partes. Especificado em [ZIP 316](https://zips.z.cash/zip-0316). [Endereços unificados](/zcash-tech/unified-addresses) |
| Chamada Arborist | Uma chamada quinzenal que aborda atualizações sobre o desenvolvimento do protocolo Zcash e pesquisas. Realizada no Fórum da Comunidade Zcash e em Discord. [Notas da reunião](https://github.com/ZcashCommunityGrants/arboretum-notes) / [Anúncios do Fórum](https://forum.zcashcommunity.com) |
| Proteção automática | Permite que os usuários (mais especificamente, suas carteiras) movam fundos automaticamente de um endereço transparente para o pool ZEC protegido mais recente. |

## B

| Termo | Definição |
|------|-----------|
| Avaliação de desempenho | Os mineradores podem enviar métricas sobre a eficiência de vários equipamentos usados para minerar Zcash. [Veja aqui](https://zcashbenchmarks.info) |
| Bloco | Um bloco é um registro na blockchain Zcash que contém um conjunto de transações enviadas pela rede. Em média, aproximadamente a cada 25 segundos, um novo bloco é acrescentado à blockchain (75 segundos antes de NU7 ser ativado em novembro de 2026). |
| Explorador de blocos | Uma ferramenta online para visualizar todas as transações, passadas e atuais, na blockchain. [Explorador de Blocos do Zcash](https://zcashexplorer.app/) |
| Blogs | [Blog da ZODL (anteriormente Electric Coin Co)](https://zodl.com/blog/) / [Blog da Fundação Zcash](https://zfnd.org/blog/) / [Boletim informativo da ZecHub](https://zechub.substack.com/) |
| Blossom | A 3ª grande atualização da rede para Zcash. [Mais informações](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#blossom) |

## C

| Termo | Definição |
|------|-----------|
| Canopy | A 5ª grande atualização da rede para Zcash. [Mais informações](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#canopy) |
| Esquema de compromisso | Permite que quem faz o compromisso se comprometa com um polinômio usando uma string curta que pode ser usada por um verificador para confirmar as avaliações alegadas do polinômio comprometido. Útil para reduzir os custos de comunicação no protocolo Zcash. |
| Comunidade | [O Fórum Oficial da Comunidade Zcash](https://forum.zcashcommunity.com) / [Discord da Comunidade Zcash](https://discord.com/channels/669694001464737815/669694001921654794) / [Discord de P&D da Zcash](https://discord.com/invite/6AK7keWFaK) / [Reddit](https://www.reddit.com/r/zec/) / [Telegram](https://t.me/Zcash_Community) / [X](https://x.com/zcash) |
| Crosslink | Um projeto de consenso híbrido proposto que executaria prova de participação junto com a prova de trabalho existente de Zcash. Shielded Labs lidera o trabalho e opera uma rede de teste, a Feature Net, a partir do repositório `crosslink_monolith`. O repositório do protótipo anterior `zebra-crosslink` foi desativado em novembro de 2026. Crosslink não faz parte de Zcash atualmente. [Protocolo Crosslink](/zcash-tech/crosslink-protocol) |
| CrossPay | Um recurso da carteira ZODL que permite gastar ZEC protegidos enquanto o destinatário recebe o pagamento no ativo e na blockchain de sua preferência, encaminhado por NEAR Intents em vez de uma corretora centralizada. |
| Cypherpunk Zero | Um universo criativo e esforço colaborativo entre ECC, o ilustrador Stranger Wolf, Mighty Jaxx e parceiros selecionados do ecossistema. [Social do Cypherpunk Zero](https://x.com/cypherpunkZero) / [Coleção da OpenSea](https://opensea.io/collection/cypherpunk-zero) |
## D

| Termo | Definição |
|------|-----------|
| DeFi | Projetos que integram ZEC à DeFi: [Protocolo Maya](https://www.mayaprotocol.com/ecosystem#user-interfaces/) / [Intenções da NEAR](https://near-intents.org/) / [ZenRock](https://app.zenrocklabs.io/) / [ShapeShift](https://app.shapeshift.com/) / [LeoDex](https://leodex.io/) / [THORSwap](https://app.thorswap.finance/) |
| Desblindagem | Refere-se a uma transação enviada de um zaddr (endereço blindado) para um taddr (endereço transparente). A origem da transação não é visível, mas os fundos entram em um pool de valores publicamente visível. |
| Recursos para desenvolvedores | [Recursos para desenvolvedores](https://www.zcashcommunity.com/developers/) |
| Documentação | [Documentação oficial](https://zcash.readthedocs.io/en/latest/) |

## E

| Termo | Definição |
|------|-----------|
| ECC | A Electric Coin Company, a equipe que lançou o protocolo Zcash, anteriormente conhecida como Zcash Company. Toda a sua equipe de engenharia pediu demissão em janeiro de 2026 após uma disputa de governança com o conselho da Bootstrap, e depois fundou a ZODL. |
| ECDSA | O Algoritmo de Assinatura Digital de Curva Elíptica é um esquema de assinatura digital criptograficamente seguro. O algoritmo de assinatura/verificação ECDSA depende da multiplicação de pontos em curvas elípticas. |
| Educação | Vídeos voltados ao aprendizado que explicam Zcash [aqui](https://www.zcashcommunity.com/zcash-education/) |
| Memorandos criptografados | Um campo adicional para transações enviadas a endereços blindados, visível ao destinatário de um pagamento. O memorando criptografado é visível apenas para o remetente e o destinatário. |
| Equihash | O algoritmo de mineração de prova de trabalho orientado à memória usado em Zcash. |
| Eventos | O calendário de eventos relacionados a Zcash pode ser consultado em [Luma](https://luma.com/zcash) e [Fundação Zcash](https://zfnd.org/zf-events/) |
| Corretoras | [Lista de corretoras que oferecem suporte ao Zcash](https://z.cash/exchanges/) |

## F

| Termo | Definição |
|------|-----------|
| Fiat-Shamir | Uma técnica para obter uma prova interativa de conhecimento e criar uma assinatura digital com base nela. Dessa forma, um fato (por exemplo, o conhecimento de um segredo) pode ser provado publicamente sem revelar as informações subjacentes. |
| Verificação formal | Provando matematicamente que um sistema se comporta exatamente conforme especificado, em vez de depender apenas de testes. O circuito Action Ironwood foi verificado dessa maneira por colaboradores da zkSecurity e da ZODL usando o provador de teoremas Lean, para demonstrar a ausência de falhas de solidez. |
| Recompensa dos fundadores | A parcela original de 20 por cento de cada recompensa de bloco que ia para os fundadores, ECC e a Zcash Foundation. Ela terminou no primeiro halving, em novembro de 2020, e foi substituída pelo Fundo de Desenvolvimento, que hoje é a parcela Zcash Community Grants e o cofre do Fundo de Desenvolvimento Diferido (veja NU6). |
| Free2Z | Uma ferramenta para conteúdo anônimo e doações privadas, desenvolvida com Zcash. [Free2Z](https://free2z.com) |
| FROST | Esquema flexível de assinatura de limiar otimizado para rodadas Schnorr. [Artigo de pesquisa](https://eprint.iacr.org/2020/852) |
## G

| Termo | Definição |
|------|-----------|
| Governança | As decisões do processo ZIP são registradas na especificação Zcash, bem como no software que executa a rede. As mudanças são ratificadas on-chain quando a maioria da rede adota a atualização e ela não rompe o consenso. [Histórico completo do protocolo](https://zfnd.org/protocol-agreements-and-major-decisions/) |

## H

| Termo | Definição |
|------|-----------|
| Halo | Permite atualizações de circuitos sem a necessidade de configurações confiáveis, tornando o protocolo protegido Zcash mais ágil para melhorias e extensões futuras. [Explicação técnica](https://z.cash/learn/what-is-halo-for-zcash/) |
| Carteira HD | Carteiras determinísticas hierárquicas geram uma série de pares de chaves a partir de uma única semente, oferecendo conveniência e facilidade de gerenciamento, além de segurança de alto nível. |
| Heartwood | A 4ª grande atualização de rede de Zcash. [Mais informações](https://z.cash/upgrade/heartwood/) |

## I

| Termo | Definição |
|------|-----------|
| Índice | O Índice ZCX da CoinDesk representa uma taxa à vista equivalente em USD, em tempo real, para Zcash. [Índice de Preços](https://www.coindesk.com/indices/zcx/) |
| Integrações | Você pode aceitar Zcash payments por meio de diversos provedores de 3ª parte. [Processadores de pagamento](/using-zcash/payment-processors) |
| Sistema Interativo Prodo | Uma máquina abstrata que modela a computação como a troca de mensagens entre duas partes: um provador e um verificador. |
| Investimento | Há várias opções financeiras disponíveis para investidores institucionais ou escritórios familiares que desejam obter exposição a Zcash. [Lista completa](https://z.cash/investors/) |
| Ironwood | Atualização de rede NU6.3, ativa na mainnet desde o bloco 3,428,143 em 28 de julho de 2026. Ironwood adiciona um novo pool protegido, construído com base no circuito Orchard corrigido, e lacra o pool Orchard original, para que qualquer pessoa possa verificar se a oferta em circulação é íntegra. Suas regras de consenso estão especificadas em [ZIP 258](https://zips.z.cash/zip-0258). [Ironwood](/zcash-tech/ironwood) |

## J

| Termo | Definição |
|------|-----------|
| JubJub | Uma curva elíptica projetada para ser implementada com eficiência em circuitos zk-SNARK. |

## K

| Termo | Definição |
|------|-----------|
| Carteira Keystone | Uma carteira de hardware isolada da rede, com suporte nativo a Zcash (protegido por Orchard), compatível com ZODL para assinatura a frio. [Keystone](https://keyst.one) |

## L

| Termo | Definição |
|------|-----------|
| Camada 1 | Refere-se a uma rede base e à infraestrutura subjacente. Blockchains de camada 1 podem validar e finalizar transações sem a necessidade de outra rede. Zcash é uma blockchain L1. |
| librustzcash | Um espaço de trabalho Rust que contém todos os crates e dependências para trabalhar com Zcash. [repositório](https://github.com/zcash/librustzcash) |
| lightwalletd | Um servidor sem estado que fornece informações da blockchain a clientes leves. [lightwalletd](https://zcash.readthedocs.io/en/latest/rtd_pages/lightclient_support.html) |
## M

| Termo | Definição |
|------|-----------|
| Métricas | As métricas da rede estão disponíveis [aqui](https://tokenterminal.com/explorer/projects/zcash/metrics/all) |
| Metadados | Dados gerados junto com uma transação de Zcash. Isso pode incluir a altura do bloco, a versão da transação ou a altura de expiração etc. |
| SDK móvel | Um SDK leve que conecta Android a Zcash, permitindo que aplicativos de Android de terceiros enviem e recebam transações protegidas. [GitHub](https://github.com/zcash/zcash-android-wallet-sdk) |
| Mineração | O processo em que, para cada bloco, os nós da rede Zcash competem realizando cálculos matemáticos complexos para encontrar uma solução com base em uma dificuldade que se ajusta automaticamente. [Guia](https://z.cash/mining-zcash/) |
| Assinatura múltipla | Um endereço que exige assinaturas de várias chaves privadas para gastar fundos. Scripts multisig nativos funcionam apenas com endereços transparentes. A assinatura de limiar protegida está sendo desenvolvida com FROST. |

## N

| Termo | Definição |
|------|-----------|
| Mecanismo de Sustentabilidade da Rede (NSM) | Uma proposta de Shielded Labs para queimar uma parte das taxas de transação, de modo que o orçamento de segurança de longo prazo do protocolo não dependa inteiramente da emissão. Especificado em ZIP 234, em análise em 2026. |
| Nighthawk | Uma antiga carteira móvel de Zcash da Nighthawk Apps. Suas carteiras de Zcash não recebem mais manutenção, e a Nighthawk Wallet 3.0 foi desenvolvida para DarkFi. Para mover fundos de uma seed antiga do Nighthawk, consulte [Recuperação de fundos](/using-zcash/recovering-funds). |
| Carteira Noir | Uma carteira de extensão para navegador de Zcash, compatível com Zcash Community Grants, desenvolvida para conectar diretamente ativos protegidos de ZEC a aplicativos de navegador, em vez de depender de códigos QR e transferências manuais. [zknoir.com](https://www.zknoir.com/) |
| NU5 | A 6ª Grande Atualização de Rede para Zcash, que introduziu o pool protegido Orchard e os Endereços Unificados. [Mais informações](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu5) |
| NU6 | A 7ª Grande Atualização de Rede para Zcash, que ajustou o subsídio por bloco para financiar o programa Zcash Community Grants e o cofre de bloqueio do Fundo de Desenvolvimento Diferido. Ativada no final de 2024. [Mais informações](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu6) |
| NU7 | A atualização de rede posterior a Ironwood, ativada na mainnet na altura 3,543,405 em 6 de novembro de 2026 (UTC). Segundo [ZIP 259](https://zips.z.cash/zip-0259), ela traz blocos de 25 segundos (ZIP 218), o Mecanismo de Sustentabilidade da Rede com reciclagem de taxas (ZIPs 235 e 237) e o fim das transações da versão 4, o que deixa os fundos de Sprout impossíveis de gastar (ZIP 2003). Ela não adiciona nenhum formato de transação novo; Tachyon e Ativos Protegidos de Zcash não fazem parte dela. |
## O

| Termo | Definição |
|------|-----------|
| Sincronização Oblivious | Um método em desenvolvimento no Projeto Tachyon que permite que uma carteira solicite de um servidor não confiável os dados de que precisa, sem revelar quais notas está consultando. O servidor nunca fica sabendo dos seus nulificadores, porque o protocolo faz com que eles evoluam de maneira não vinculável. [Relatório](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Orchard | O pool blindado introduzido no NU5. O Ironwood o selou depois que uma falha de soundness foi encontrada, então você não pode mais enviar nem receber dentro do Orchard. Os fundos só saem pela catraca. [Pools protegidos](/using-zcash/shielded-pools) |
| Overwinter | A 1ª atualização de rede do Zcash. [Mais informações](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#overwinter) |

## P

| Termo | Definição |
|------|-----------|
| Pagamentos | É possível usar Zcash para compras do dia a dia por meio de diversos provedores de pagamento. [Aplicativos de pagamento](https://z.cash/pay-with-zcash/) |
| PCD (Prode Transporte de Dados) | Uma primitiva em que os dados viajam acompanhados de uma prova da sua própria correção, de modo que combinar dados também combina as provas. O Projeto Tachyon reconstrói o protocolo blindado em torno de PCD, permitindo que cada carteira carregue uma prova recursiva de que seu próprio saldo está correto, em vez de reexaminar a cadeia. A implementação do Zcash é [Ragu](https://github.com/tachyon-zcash/ragu), que segue Halo e não precisa de uma configuração confiável. |
| Rede ponto a ponto | As redes P2P se baseiam no conceito de descentralização. A arquitetura fundamental da tecnologia blockchain. |
| PIR (Recuperação Privada de Informações) | Técnicas que permitem buscar um registro em um servidor sem que ele saiba qual registro você solicitou. Está sendo pesquisada ativamente para o Zcash como forma de permitir que carteiras leves recuperem o que precisam sem revelar o que estão procurando. |
| Podcast | [Radiolab (Cerimônia do Zcash)](https://archive.org/details/radiolab_podcast17crypto_zcash_ceremony) / [RealVisionFinance](https://www.youtube.com/watch?v=ibA_4kwd_YI) / [EthDenver](https://www.youtube.com/watch?v=t62isi58XcQ) / [Podcast UpOnly](https://www.youtube.com/watch?v=AjC9T938o3Q) / [Zcast em Espanhol](https://www.youtube.com/@ZcastEsp) |

## Q

| Termo | Definição |
|------|-----------|
| Código QR | Um código legível por máquina usado para codificar endereços Zcash para facilitar a leitura. Os Endereços Unificados (UAs) geralmente são compartilhados por códigos QR nas carteiras Zcash modernas. |
| Recuperabilidade Quântica | Uma propriedade das notas Ironwood, especificada em [ZIP 2005](https://zips.z.cash/zip-2005), que mantém recuperável o registro on-chain de uma moeda caso um computador quântico futuro quebre a criptografia que a protege hoje. É uma via de recuperação, não uma resistência quântica, e aplica-se às notas Ironwood, não aos fundos Sprout, Sapling ou Orchard existentes. |
## R

| Termo | Definição |
|------|-----------|
| Frase de recuperação | Uma sequência de 12 ou 24 palavras usada para fazer backup e restaurar uma carteira. No Zcash, essa frase regenera as chaves de gasto e de visualização, tornando-a fundamental para a recuperação de fundos e a segurança. |

## S

| Termo | Definição |
|------|-----------|
| Sapling | Uma grande atualização da rede que introduziu melhorias significativas de eficiência para transações protegidas e abriu caminho para a adoção em dispositivos móveis. Ativada no bloco 419200. |
| Divulgação seletiva | Permite que o proprietário de um endereço protegido compartilhe seletivamente chaves de visualização ou divulgações de pagamento com terceiros, mantendo os dados privados para todos os demais. |
| Endereço protegido | Também chamado de zaddr. Começa com z. Oculta o remetente, o destinatário, o valor e o memo usando zk-SNARKs. |
| Shielded Labs | Uma organização independente que trabalha na economia e no consenso do protocolo Zcash. Atualmente lidera Crosslink e o Mecanismo de Sustentabilidade da Rede. [GitHub](https://github.com/ShieldedLabs) |
| Transação protegida | Uma transação exclusivamente entre endereços protegidos. Totalmente privada na blockchain. |
| Sol/s | Soluções por segundo - mede o desempenho da mineração de Equihash. |
| Chave de gasto | A chave privada que permite gastar de um endereço protegido (também permite visualizar o saldo e o histórico). |
| Sprout | A versão original do protocolo protegido de Zcash (lançada em 2016). |

## T

| Termo | Definição |
|------|-----------|
| Tachyon | O programa de escalabilidade do Zcash. Não faz parte do NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) e não tem data de ativação. Ele faz com que as carteiras deixem de examinar cada bloco e passem a usar um estado de carteira acompanhado de provas, sincronização obliviosa e estado de nó podável, com o objetivo de alcançar uma capacidade de processamento de transações protegidas na casa dos milhares de transações por segundo. [Site do projeto](https://tachyon.z.cash/overview/) |
| TAZ | Zcash de testnet (moeda de teste sem valor). |
| Testnet | Uma blockchain separada para testar atualizações e recursos antes da mainnet. |
| Camada de finalização posterior (TFL) | Pesquisa sobre a adição de uma camada de finalização após a cadeia de prova de trabalho do Zcash, para que blocos recentes possam ser finalizados sem substituir a mineração. O Crosslink é o projeto resultante dessa pesquisa. |
| Transação | Um pagamento entre usuários, enviado à rede e eventualmente confirmado em um bloco. |
| Expiração da transação | Um limite de altura do bloco que determina até quando um pagamento não minerado pode ser incluído. Um pagamento comum com altura de expiração não nula N pode ser minerado no bloco N ou antes, mas não no N+1. Uma altura de 0 desativa a expiração. Isso não é um temporizador de reembolso automático. [ZIP 203](https://zips.z.cash/zip-0203) |
| Taxa de transação | A taxa padrão é 0.0001 ZEC. Taxas mais altas têm prioridade; taxas muito baixas podem causar atrasos ou expiração. |
| Endereço transparente | Também chamado de taddr. Começa com t. Totalmente público (como o Bitcoin). |
| Transação transparente | Uma transação exclusivamente entre endereços transparentes - tudo é publicamente visível. |
| Torniquete | A regra contábil que acompanha quanto valor entra e sai de cada pool protegido, para que nenhum pool possa liberar mais do que recebeu. Usada em cada transição entre pools ao longo da história do Zcash e, atualmente, protege a migração de Orchard para Ironwood. [Mais informações](/zcash-tech/the-turnstile) |
## U

| Termo | Definição |
|------|-----------|
| Endereço Unificado | Formato moderno de endereço (introduzido em NU5) que funciona tanto para pagamentos transparentes quanto blindados em uma única sequência. |
| Ativação da atualização | A altura de bloco específica em que uma atualização da rede (por exemplo, NU5, NU6) é ativada automaticamente. |

## V

| Termo | Definição |
|------|-----------|
| Viewing Key | Uma chave privada que permite ver o saldo e o histórico de transações de um endereço blindado sem permitir gastar os fundos. |

## W

| Termo | Definição |
|------|-----------|
| Carteira | Software ou hardware que armazena chaves privadas e permite enviar/receber ZEC. As carteiras ativas incluem ZODL (iOS/Android), Zingo! (dispositivos móveis/computadores), Zkool (dispositivos móveis/computadores), Zallet (carteira de nó completo, em beta) e Keystone (hardware). Para ver a lista completa, consulte [Carteiras do ecossistema Zcash](https://z.cash/ecosystem/?wallets=#tag-wallets) |
| WebZjs | O primeiro SDK JavaScript para Zcash, desenvolvido por ChainSafe para ambientes de navegador. Ele é a base do snap Shielded Wallet da Zcash, que levou ZEC blindado à MetaMask. |

## X

| Termo | Definição |
|------|-----------|

## Y

| Termo | Definição |
|------|-----------|
| YWallet | Uma carteira Zcash com foco em privacidade, compatível com Orchard, Sapling e endereços transparentes, conhecida pela sincronização rápida. Não é mais mantida: seu desenvolvedor confirmou que ela não será atualizada para Ironwood, portanto, não consegue mais acompanhar a rede. Zkool, do mesmo desenvolvedor, é o sucessor mantido. |

## Z

| Termo | Definição |
|------|-----------|
| Zcash | Criptomoeda com foco em privacidade que usa zk-SNARKs. Combina pagamentos transparentes (no estilo do Bitcoin) e totalmente blindados. |
| Zcash Foundation | Organização independente sem fins lucrativos que apoia o ecossistema Zcash, financia o desenvolvimento e promove a privacidade. |
| Rede Zcash | Rede ponto a ponto de nós que valida transações e mantém a blockchain. |
| ZEC | O código oficial da moeda para Zcash. |
| Pilha Z3 | Os três programas que juntos substituem zcashd: Zebra para o nó, Zaino para indexação, Zallet para a carteira. [Pilha Z3](/zcash-tech/z3-stack) |
| Zerocash | O protocolo acadêmico (2014) no qual Zcash se baseia. |
| Zaino | Um indexador que fornece dados de carteira de um nó Zebra, escrito em Rust por Zingo Labs. Ele assume o trabalho de indexação que zcashd fazia para carteiras leves. [Zaino](/zcash-tech/zaino) |
| Zakura | Um nó completo Zcash separado, desenvolvido para escalar, liderado por Sean Bowe e Dev Ojha. Ele sincroniza mais rápido, poda blocos nativamente e pode executar zcashd sobre si mesmo para softwares que ainda dependem dele. [Nó Zakura](/zcash-tech/zakura-node) |
| Zallet | A carteira que substitui a carteira zcashd. Transfira uma `wallet.dat` existente em vez de começar do zero. [Zallet](/zcash-tech/zallet) e o [Referência rápida do Zallet](/using-zcash/zallet-quick-reference-guide) |
| Zebra | O nó completo que substitui zcashd, mantido pela Zcash Foundation. Execute-o se precisar de um nó validador. [Nó completo Zebra](/zcash-tech/zebra-full-node) |
| zcashd | O nó completo e a carteira originais de Zcash, agora descontinuados. A versão 6.20.0 encerrou a própria operação no bloco 3417100 em 18 de julho de 2026 e nunca teve suporte a NU6.3. Em vez disso, execute a pilha Z3 ou Zakura. [Guia de migração](/guides/migration-guide-zcashd-to-zebrad-zallet) |
| ZIP | Proposta de Melhoria do Zcash — o processo de governança da comunidade usado para propor e ratificar mudanças no protocolo. [Repositório de ZIPs](https://github.com/zcash/zips) |
| ZODL | Laboratório Independente de Desenvolvimento Zcash. A organização independente fundada no início de 2026 por Josh Swihart e pela ex-equipe de engenharia da Electric Coin Company, após sua saída em razão de uma disputa de governança com Bootstrap. Arrecadou mais de $25 milhões em financiamento inicial em março de 2026 e mantém a carteira ZODL, renomeada de Zashi em fevereiro de 2026. [zodl.com](https://zodl.com) |
| zk-SNARKs | Argumentos Sucintos Não Interativos de Conhecimento de Conhecimento Zero — a criptografia que viabiliza transações blindadas de Zcash. Permite provar uma afirmação (por exemplo, um gasto válido) sem revelar nenhuma informação secreta. |
| ZSA (Ativos Blindados de Zcash) | Tokens emitidos por usuários que herdam a privacidade blindada de Zcash, permitindo que ativos diferentes de ZEC circulem privadamente na rede. Especificados em [ZIP 226](https://zips.z.cash/zip-0226). Não fazem parte de NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) e não têm data de ativação. |

---

**Última atualização:** outubro de 2026
**Quer contribuir?** [Editar esta página no GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/Zcash_Library.md)