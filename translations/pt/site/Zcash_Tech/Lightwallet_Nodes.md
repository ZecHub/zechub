<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>


# Nós de carteiras leves do Zcash

## Resumo

* A maioria das pessoas usa Zcash por meio de uma carteira leve, que não baixa a blockchain inteira. Em vez disso, ela se comunica com um servidor que já fez esse trabalho.
* Vários servidores de código aberto implementam o protocolo de carteira leve (`CompactTxStreamer` / ZIP-307):
  - **lightwalletd** (original, em Go) — histórico mais longo; a versão 0.7.0 (dezembro de 2026) adiciona suporte a NU8 / endereços transparentes pós-quânticos.
  - **Zaino** (`zainod`, Rust) — indexador criado para o mundo pós-zcashd; substituto direto de lightwalletd, mantido atualmente pela Umbriel Systems Ltd.
  - **ztreamer** (Rust, Zcash Labs) — indexador de alto desempenho que alimenta a rede pública [fastz.cash](https://fastz.cash); oferece suporte a Zakura integrado ou remoto.
  - **zingod** (Zingo Labs) — indexador de alto desempenho para produção; endpoint público em `zec.global`.
  - **Zinder** (Zcash Foundation, alfa) — indexador auto-hospedado com um adaptador compatível com lightwalletd e uma API própria mais abrangente.
  - **zero-indexer** (Shielded Labs) — front-end especializado com atestação que agrupa e embaralha transações na fronteira dos pools (catraca) para oferecer privacidade extra.
  - Outros (experimentais ou em estágio inicial): CompactTxStreamer nativo de zebrad, lightwalletd-rs.
* Suas chaves nunca saem do seu dispositivo, e o servidor não pode gastar seus fundos nem ler os valores e memorandos dentro de transações totalmente blindadas.
* O que o servidor tem boas condições de descobrir é o seu endereço IP e o horário da sua atividade — as transações blindadas protegem o que vai para a blockchain, não a sua conexão com o servidor.
* Tor remove o identificador de IP; ele está disponível em carteiras construídas sobre `zcash_client_backend`, e em ZODL é uma opção em Configurações avançadas.
* ZODL para Android (3.20.0 e versões posteriores) também oculta seu IP por padrão com uma conexão privada por meio de [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http): um relay vê seu IP, mas não suas solicitações, e o gateway de ZODL vê suas solicitações, mas não seu IP.
* Você pode mudar o servidor que sua carteira usa ou executar o seu próprio. Todos os servidores acima são de código aberto e leem de um nó integral (Zebra ou Zakura).

## Explicação principal

A maioria das pessoas usa o Zcash por meio de uma carteira leve, que não baixa a blockchain inteira. Em vez disso, ela se comunica com um servidor que já fez esse trabalho. Esta página explica o que são esses servidores, o que eles podem e não podem ver sobre você, como rotear sua conexão pelo Tor e como mudar o servidor que a sua carteira usa.

Hoje, vários softwares costumam atender carteiras leves. O **lightwalletd** é o serviço original, escrito em Go. O **Zaino** é um indexador mais recente escrito em Rust, criado como parte do trabalho de descontinuação do zcashd. **ztreamer** é um indexador Rust de alto desempenho, desenvolvido por Zcash Labs, que alimenta a rede pública fastz.cash. **zingod** é um indexador de produção da Zingo Labs. **Zinder** é o indexador auto-hospedado do Zcash Foundation (alfa). **zero-indexer** é um front-end especializado em privacidade da Shielded Labs para transações na fronteira entre pools. Também existem opções experimentais e em estágio inicial (zebrad CompactTxStreamer nativo, lightwalletd-rs).

### O que faz um servidor de carteira leve

Um servidor de carteira leve fica entre a sua carteira e a blockchain do Zcash e oferece a ela uma visão da chain que economiza banda. Ele faz três coisas por você.

Ele fornece blocos compactos. Em vez de blocos inteiros, ele envia uma forma compacta que traz apenas o que a carteira precisa para detectar um pagamento ao seu endereço blindado, detectar um gasto das suas notes e atualizar suas testemunhas.

Ele retransmite suas transações. Quando você envia, sua carteira entrega a transação pronta ao servidor, que a transmite para a rede.

Ele responde a consultas sobre a chain, como a altura atual e as informações de taxa de que a sua carteira precisa.

Sua carteira continua fazendo o trabalho privado localmente. Ela guarda suas chaves, faz a decriptação de teste dos blocos para encontrar suas notes e monta e assina as transações no seu dispositivo.

### O que o servidor pode e não pode ver

É fácil se enganar nesta parte. Suas chaves nunca saem do seu dispositivo, mas isso não significa que o servidor não descubra nada sobre você.

A referência aqui é o [Zcash modelo de ameaças do app de carteira](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html), que vale a pena ler por inteiro se esse assunto importa para você. Ele descreve vários tipos de adversário. O que importa para esta página é um adversário capaz de observar o tráfego entre a sua carteira e a internet, e entre o servidor e a internet. Quem opera o servidor já está, por natureza, em parte dessa posição, porque a sua carteira se conecta diretamente a ele.

Comece pelo que está protegido. Contra todos os adversários do modelo, inclusive um que tenha comprometido o servidor, ele "não consegue descobrir nenhum material criptográfico de chave do usuário (chaves de gastos, chaves de visualização, frase semente etc.)", não pode roubar seus fundos e não pode fazer você enviar fundos que não pretendia enviar. Os valores e memorandos dentro de transações totalmente blindadas continuam criptografados.

Depois vem o que não está protegido. O modelo de ameaças lista estas fraquezas conhecidas diante de um adversário que observa o tráfego:

| Fraqueza | Como |
|:--|:--|
| Saber quem você é | "O adversário conhece o endereço IP do usuário, o que pode levá-lo à identidade real do usuário" |
| Saber aproximadamente onde você está | Consultando seu IP "em um banco de dados de geolocalização para estimar sua localização" |
| Saber que e quando você enviou ou recebeu uma transação blindada | O envio "usa mais banda, o que é visível mesmo com a conexão criptografada". O modelo observa que o ato de enviar e receber é visível para o próprio servidor |
| Contar quantas transações você fez ao longo do tempo | Os mesmos padrões de banda, observados por um período mais longo |
| Identificar padrões de pagamentos recorrentes | Observando quando a atividade acontece |
| Descobrir se um endereço é seu | Um adversário que já conhece um endereço "poderia enviar fundos para esse endereço e observar se há picos de banda" causados pela sua carteira ao buscá-lo |

O modelo também observa que o caso comum pressupõe "uma relação de confiança entre o usuário e o operador do servidor lightwalletd".

Então o resumo honesto é este. Um servidor de carteira leve não pode gastar seu dinheiro e não consegue ler os valores nem os memorandos das suas transações blindadas. O que ele tem boas condições de descobrir é o seu endereço IP e o horário da sua atividade, e esses dois dados juntos podem dizer muito sobre uma pessoa. As transações blindadas protegem o que vai para a blockchain. Sozinhas, elas não escondem a sua conexão com o servidor.

## Visual / analogia

Pense em uma biblioteca pública que guarda todos os jornais já impressos. Um nó integral é um leitor que leva o acervo inteiro para casa. Uma carteira leve é um leitor que, em vez disso, pede à bibliotecária um resumo diário: uma folha fina com o suficiente para perceber se algo diz respeito a ele.

O resumo vem lacrado: a bibliotecária o monta sem conseguir ler quais itens importam para você, e você o abre em casa com a sua própria chave. Esse é o bloco compacto, e a abertura é a decriptação de teste no seu dispositivo.

Mas a bibliotecária ainda vê qual leitor entrou, a que horas e qual a espessura do pacote que ele levou. Esse é o endereço IP e o horário, visíveis do balcão, por mais bem lacrado que esteja o envelope. O Tor equivale a mandar um mensageiro anônimo: a bibliotecária continua entregando o mesmo pacote, mas já não sabe para a casa de quem ele vai.

## Aprofundamento

### Roteamento pelo Tor

O Tor quebra a ligação entre o seu endereço IP e o tráfego da sua carteira, o que remove o identificador mais forte da tabela acima.

O suporte existe nas bibliotecas Rust sobre as quais muitas carteiras Zcash são construídas. O zcash_client_backend inclui um módulo Tor construído sobre o [Arti](https://tpo.pages.torproject.net/core/arti/), a implementação em Rust do Tor, para que uma carteira possa rotear a sincronização, a transmissão de transações e as consultas de preço pelo Tor sem precisar incluir um cliente Tor separado.

Os desenvolvedores do Zaino apresentam o mesmo argumento, citando diretamente o modelo de ameaças: existe "a necessidade de usar protocolos de transporte anônimos (como Nym ou Tor) para ocultar a identidade dos clientes diante dos servidores de indexação do Zcash".

Na **ZODL**, o Tor é uma opção em Configurações avançadas. As notas de versão da carteira orientam os usuários para o modo de conexão manual "além de ativar o Tor em Configurações avançadas" caso "prefiram reduzir a exposição de metadados", e o app oferece ativar o Tor antes de você restaurar uma carteira, que é o momento em que um IP novo ficaria ligado a todo o histórico de uma carteira.

Duas ressalvas. O Tor esconde seu IP do servidor, mas não muda o que o servidor descobre a partir das solicitações que você faz. Além disso, o roteamento onion adiciona latência, então a sincronização demora mais. Rodar o seu próprio servidor resolve a questão da confiança de outra forma, já que o operador passa a ser você.

### Conexão privada via OHTTP

Desde a versão 3.20.0 (novembro de 2026), ZODL para Android se conecta aos servidores por meio de [Oblivious HTTP](/zcash-tech/oblivious-http) por padrão. A carteira sela cada solicitação para o gateway OHTTP de ZODL e a envia por um relay operado por um operador independente. O relay vê seu endereço IP, mas não a solicitação; o gateway e o lightwalletd por trás dele veem a solicitação, mas apenas o endereço do relay. Isso só protege você enquanto os operadores do relay e do gateway não combinarem seus registros, e cobre os próprios servidores de ZODL, não um servidor personalizado que você escolher.

### Servidores atuais de light wallet

Todas elas implementam (ou têm como objetivo implementar) o mesmo serviço gRPC definido no repositório [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol), ou ficam à frente de um deles. Uma carteira que funciona com uma geralmente funciona com as outras; as diferenças estão no desempenho, nos recursos, na maturidade, nos extras de privacidade e na forma como obtêm dados da chain.

| Servidor | Status (dez. 2026) | Backend | Observações |
|:--|:--|:--|:--|
| **lightwalletd** | Produção | JSON-RPC → Zebra / Zakura | Implementação original em Go. A v0.7.0 (dezembro de 2026) adiciona suporte a NU8 (endereços transparentes PQ, análise de ZIP 248 v7). Porta padrão `:9067`. |
| **Zaino** (`zainod`) | Pronto para produção | JSON-RPC ou estado Zebra no mesmo host | Indexador Rust da equipe Zingo. Versões recentes em torno da 0.11.0. Suporte a NU7 disponível na branch `feat/nu7`. TLS obrigatório por padrão. Substituto direto para lightwalletd. |
| **ztreamer** | Produção (fastz.cash) | Zakura incorporado ou remoto | Indexador Rust de alto desempenho da Zcash Labs. A v0.2 ou posterior adiciona modo remoto (sincronização a partir de snapshot, peer ou Zakura remoto) e CompactTxStreamer P2P. Alimenta a rede regional [fastz.cash](https://fastz.cash). |
| **zingod** | Produção | Validadores + índices locais | Indexador Zingo Labs. Alto throughput, pronto para NU7. Endpoint público `zec.global`. Mesmo protocolo que lightwalletd. |
| **Zinder** | Inicial / alfa | Índice próprio + adaptador | Indexador Zcash Foundation auto-hospedado. Fala CompactTxStreamer por meio de um adaptador de compatibilidade (e tem sua própria API WalletQuery mais completa). Lê de Zebra ou Zakura. Endpoints TLS públicos disponíveis. |
| **zero-indexer** | Produção especializada | Shim diante de um servidor light-wallet existente | Front-end atestado Shielded Labs. Agrupa e embaralha transações nos limites do pool (catraca) (migrações Orchard e Sapling) para dificultar que o operador associe um IP a um valor revelado. Endereço de servidor substituto direto para carteiras compatíveis. |
| **zebrad nativo** | Experimental | No próprio processo | CompactTxStreamer dentro do próprio Zebra (integrado em meados de 2026). Apenas texto simples, sem TLS. Adequado para loopback / desenvolvimento; não deve ser exposto publicamente. |
| **lightwalletd-rs** | Beta | JSON-RPC de zebrad ou estado no mesmo host | Reescrita em Rust. TLS por padrão. Não auditado; hospedagem pública limitada. |

**NU8 note (ativada em 17 de dezembro de 2026 no bloco 3.685.000):** Os servidores e as carteiras precisam de atualizações para lidar com endereços transparentes pós-quânticos e o novo formato de transação. lightwalletd 0.7.0 é a atualização de referência; outros servidores estão acompanhando-a.

### Zaino, o indexador em Rust

[Zaino](/zcash-tech/zaino) é um indexador escrito em Rust pela equipe Zingo, desenvolvido para substituir lightwalletd como parte do trabalho de descontinuação de zcashd. Ele atende light clients, clientes completos e exploradores de blocos, lendo dados da chain mantidos por um validador completo Zebra ou Zakura.

Está em desenvolvimento ativo. Versões recentes (por volta da 0.11.0) melhoram a concorrência e adicionam recursos como `GetStandardFee`. O suporte a NU7 está disponível no branch `feat/nu7`. O objetivo é manter a compatibilidade retroativa com lightwalletd sempre que possível, para que as carteiras possam se conectar a ele sem serem reescritas. O TLS é obrigatório por padrão, a menos que seja desativado explicitamente.

O Zaino tem uma página própria com diagramas de arquitetura, então esta página trata apenas do seu papel como servidor de carteira leve.

### ztreamer e fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) é um indexador Zcash de alto desempenho e um servidor de carteira leve escrito em Rust por Zcash Labs. Ele foi projetado para oferecer baixa latência e alta capacidade de processamento e alimenta a rede pública de indexadores [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) (anunciada em 19 de novembro de 2026).

O fastz.cash opera servidores de borda regionais (atualmente em Frankfurt, Londres, Virgínia, Oregon, São Paulo, Singapura e Osaka). Cada região tem seu próprio nó integral e índice local do ztreamer. O TLS termina no nó. O tempo mediano medido até a primeira resposta para uma chamada GetLatestBlock foi de aproximadamente 35 ms no mundo todo. A sincronização por intervalo de blocos é relatada como até ~3× mais rápida do que a lightwalletd recente, com uma pequena ocupação de espaço pelo índice (~18 GB), o que torna viável adicionar outros locais de borda.

Status e endpoint mais próximo: [status.fastz.cash](https://status.fastz.cash).

**Nota de privacidade:** o fastz.cash também executa o serviço wallet-pir de Valar Group. Os usuários de Vizor podem usá-lo hoje para consultas privadas de sincronização que reduzem os metadados que o servidor obtém sobre quais notes ou intervalos estão sendo solicitados. Essa é uma camada adicional de privacidade sobre o modelo de ameaças habitual de carteiras leves descrito acima; ela não substitui Tor nem a escolha do operador.

O ztreamer é de código aberto e pode ser executado de forma independente (nó Zakura integrado ou modo remoto — sincronização a partir de um snapshot, de outro peer ztreamer ou de um nó Zakura remoto). Assim como lightwalletd e Zaino, ele oferece o protocolo light-wallet por gRPC. Está em desenvolvimento ativo e é voltado tanto para infraestrutura de produção quanto para servir como campo de testes para futuras melhorias no protocolo light-wallet. A versão v0.2+ adicionou o modo remoto e suporte a CompactTxStreamer P2P.

### zingod

[zingod](https://zingolabs.org/zingod/) é um indexador de produção da Zingo Labs. Ele segue um ou mais validadores confiáveis (Zebra ou Zakura), cria seus próprios índices e oferece o serviço gRPC padrão CompactTxStreamer. Ele tem alta capacidade de processamento e está pronto para NU7. O endpoint público é `zec.global` (status em [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder) é um indexador Zcash auto-hospedado, escrito em Rust e publicado pela Zcash Foundation. Ele lê a chain uma vez a partir de um nó integral Zebra ou Zakura, armazena uma visão consistente dela (fixada em uma "epoch") e fornece essa visão a várias carteiras, aplicativos e exploradores ao mesmo tempo.

Duas formas de se conectar:

- Um adaptador compatível com lightwalletd que se comunica por `CompactTxStreamer`, para que carteiras leves existentes possam apontar para ele sem alterações no código.
- A API gRPC `WalletQuery` mais completa do próprio Zinder, para clientes que querem mais recursos.

Atualmente, está em fase alfa. A API nativa, a organização do armazenamento e a topologia de implantação ainda estão evoluindo. A Zcash Foundation mantém endpoints TLS públicos tanto para o adaptador quanto para a API nativa. As chaves e a varredura blindada permanecem na carteira.

Consulte a página dedicada [Zinder](/zcash-tech/zinder) para ver a arquitetura, os requisitos (nó de arquivo, versões específicas de Zebra/Zakura) e as instruções de configuração.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer) é um front-end especializado com atestação, desenvolvido por [Shielded Labs](https://shieldedlabs.net). Ele não substitui um servidor de light client de uso geral. Ele fica na frente de um servidor de light client existente e foi projetado para o problema específico de privacidade das transações na fronteira entre pools (“catraca”).

Quando uma note blindada cruza o limite de um pool (por exemplo, ao migrar para fora de Orchard ou Sapling), o valor fica visível on-chain por definição, para que a catraca possa ser verificada. Portanto, o operador de um servidor comum de light wallet pode associar o endereço IP que enviou a transação a esse valor revelado. O zero-indexer reduz essa associação:

- Um **shim** pequeno (executado em um enclave atestado) fica na frente de um servidor comum de carteira leve.
- O shim encaminha as transações que cruzam os limites do pool para um **hub**.
- A cada ~60 blocos (~25 minutos), o hub verifica e publica o lote embaralhado.
- As consultas de transações também passam pelo hub, para que o operador não consiga observar facilmente uma carteira buscando a transação que acabou de enviar.

Uma camada de compatibilidade sem indexador implementa o mesmo protocolo de light wallet (ZIP-307), então, para carteiras que oferecem suporte a ele, a mudança consiste apenas em usar outro endereço de servidor. Exemplos públicos incluem `zero.zec.rocks:443` e `shield.fastz.cash:443`. O status da atestação é publicado em [ZecBlock](https://zecblock.com/network/attestations).

É mais relevante se você estiver migrando fundos entre pools e quiser proteção adicional contra a possibilidade de o operador associar seu IP ao valor revelado. Para sincronizações e envios blindados comuns, é opcional.

### Rodando o seu próprio

A opção mais segura é operar seu próprio servidor, o que elimina completamente a questão da confiança. Os principais servidores de código aberto são:

- [lightwalletd](https://github.com/zcash/lightwalletd) (Go)
- [Zaino](https://github.com/zingolabs/zaino) (Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [zingod](https://zingolabs.org/zingod/) (Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, alfa)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, interface especializada)

Eles leem de um nó validador integral, então você também vai querer [Zebra](/zcash-tech/zebra-full-node) ou Zakura. Pilhas típicas:

- Zebra ou Zakura + lightwalletd
- Zebra ou Zakura + Zaino
- Zakura (integrado ou remoto) + ztreamer
- Zebra ou Zakura + zingod
- Zebra ou Zakura + Zinder (com seu adaptador lightwalletd)
- Servidor light-wallet existente + camada intermediária zero-indexer (para privacidade da catraca)

Os servidores zec.rocks são implantados com [Zcash Stack](/guides/zcash-stack), um chart Helm de código aberto e um kit Compose Docker que executa Zebra e lightwalletd (ou Zaino) juntos.

## Implicações práticas

### Lista de servidores

O painel da [hosh.zec.rocks](https://hosh.zec.rocks/zec) acompanha servidores públicos e seu estado, e é onde você pode verificar o que está realmente no ar. [status.zec.rocks](https://status.zec.rocks/) mostra o status dos serviços. Para a rede fastz.cash, consulte [status.fastz.cash](https://status.fastz.cash). Para o zingod, consulte [status.zec.global](https://status.zec.global).

Servidores listados em painéis públicos no momento da redação:

| Servidor | Observações |
|:--|:--|
| zec.rocks:443 | Os endpoints regionais estão listados ao lado dele em na.zec.rocks, eu.zec.rocks, ap.zec.rocks e sa.zec.rocks |
| zec-node.cakewallet.com:443 | No domínio de Cake Wallet |
| zec.0xrpc.io:443 | Operado pela 0xRPC, que oferece endpoints públicos gratuitos para várias chains e pede doações para cobrir a capacidade |
| zaino.unsafe.zec.rocks:443 | Uma instância de Zaino. Observe o nome do host e trate-o como experimental |
| testnet.zec.rocks:443 | Testnet, com uma instância de testnet de Zaino listada em zaino.testnet.unsafe.zec.rocks |
<<<<<<< Updated upstream
| rpc.fastz.cash | Rede pública ztreamer de Zcash Labs. Consulte status.fastz.cash para ver os endpoints regionais e o status. |
| zec.global | Endpoint público de zingod de Zingo Labs. Consulte status.zec.global. |
| zero.zec.rocks:443 | zero-indexer (Shielded Labs). Sincronize como de costume; as transações de catraca Orchard/Sapling vão para um hub compartilhado, que as publica em lotes e embaralhadas. Status da atestação em [ZecBlock](https://zecblock.com/network/attestations). |
| shield.fastz.cash:443 | Servidor zero-indexer de Zcash Labs, com o mesmo design de zero.zec.rocks. |
=======
| rpc.fastz.cash | Rede pública ztreamer operada por Zcash Labs. Consulte status.fastz.cash para ver os endpoints regionais e o status. |
| zero.zec.rocks:443 | Executa [zero-indexer](https://github.com/ShieldedLabs/zero-indexer): sincronize normalmente; as transações Orchard vão para um hub compartilhado que as publica. Status da atestação em [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Servidor zero-indexer de Zcash Labs, com o mesmo design de zero.zec.rocks |
>>>>>>> Stashed changes

Confira os painéis em vez de confiar nesta lista. Os operadores vêm e vão, e uma página como esta fica desatualizada.

### Mudando o servidor na sua carteira

Vale a pena se você quer escolher um operador de confiança, distribuir sua atividade entre operadores ou apontar para o seu próprio servidor.

Os caminhos de menu abaixo estavam corretos quando esta página foi atualizada, mas as interfaces das carteiras mudam, então trate-os como uma dica e não como um caminho exato. Procure por Configurações avançadas ou por uma opção de servidor.

#### ZODL

Antes chamada Zashi. Clique na engrenagem no canto superior direito e depois em Configurações avançadas. O Tor fica na mesma tela. A ZODL também oferece um atalho Trocar servidor quando uma falha de sincronização é causada por um servidor desatualizado.

No Android desde a versão 3.20.0, a tela do servidor tem três modos de conexão: **Privado** (servidores de ZODL por OHTTP, o padrão), **Público** (o servidor público mais rápido, selecionado automaticamente) e **Manual** (um servidor escolhido por você, incluindo um servidor personalizado). Um servidor personalizado configurado antes da atualização continua como estava.

#### Zkool

O sucessor de Ywallet, do mesmo desenvolvedor (Ywallet não é mais mantido e não consegue acompanhar a rede depois de Ironwood). O ícone de engrenagem (Abrir configurações) na parte superior da tela de contas e, em seguida, o campo Servidor light node. O botão de lista ao lado permite escolher entre servidores conhecidos, e a opção Direct / Tor / Nym / Proxy logo abaixo define como a carteira se conecta.

#### Zingo

Abra o menu no canto superior esquerdo, depois Configurações, e role a tela para baixo.

![Configurações de servidor do Zingo](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

Abra o menu no canto superior esquerdo, depois Configurações e então Avançado.

![Configurações de servidor do eZcash](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

Essas capturas de tela foram feitas em março de 2025, e os apps lançaram novas versões desde então, então os botões podem ter mudado de lugar.

## Erros comuns

**Achar que o servidor pode ler suas transações**. Ele não pode. Suas chaves ficam no seu dispositivo, e os valores e memorandos dentro de transações totalmente blindadas continuam criptografados, mesmo diante de um adversário que tenha comprometido o servidor.

**Entender "blindado" como "conexão anônima"**. As transações blindadas protegem o que vai para a blockchain. Seu endereço IP e o horário da sua atividade são uma camada separada, e essa camada é exatamente o que o servidor vê.

**Supor que o Tor remove todos os rastros**. O Tor esconde seu IP do servidor, mas não muda o que o servidor descobre a partir das solicitações que você faz, e adiciona latência à sincronização.

**Confiar em uma lista de servidores em uma página wiki**. Operadores vão e vêm. Confira [hosh.zec.rocks](https://hosh.zec.rocks/zec) e [status.fastz.cash](https://status.fastz.cash) para saber o que está realmente funcionando antes de apontar sua carteira para qualquer coisa.

## Resumo

As carteiras leves dão acesso à pool blindada sem ocupar espaço em disco, o que é uma boa troca. Só tenha clareza sobre o que você está trocando. O servidor não pode pegar seus fundos nem ler seus valores blindados, mas tem boas condições de ver seu endereço IP e quando você faz transações. Use o roteamento pelo Tor, escolha seu operador com cuidado ou rode o seu próprio servidor.

## Páginas relacionadas

- [Quem Pode Ver Seu Zcash Payment](/start-here/who-can-see-your-zcash-payment) — a perspectiva para iniciantes sobre a mesma questão.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — como a conexão privada de ZODL oculta seu endereço IP dos servidores e como ela se compara à de Tor.
- [O que um explorador de blocos pode ver](/zcash-tech/what-a-block-explorer-can-see) — o que fica visível on-chain, em oposição ao que fica visível no servidor.
- [Zaino](/zcash-tech/zaino) — diagramas de arquitetura e a função mais ampla do indexador Rust.
- [Zinder](/zcash-tech/zinder) — o indexador alfa do Zcash Foundation, que atende carteiras leves por meio de um adaptador compatível com lightwalletd.
- [Zebra Nó integral](/zcash-tech/zebra-full-node) — o validador do qual um servidor de carteira leve lê os dados.
- [Zakura Nó](/zcash-tech/zakura-node) — nó integral alternativo (derivado de Zebra, com poda e snapshots).
- [Zcash Sincronização da carteira](/zcash-tech/zcash-wallet-syncing) — como os blocos compactos enviados por um servidor são processados pela sua carteira.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — indexador Rust de alto desempenho usado pela rede fastz.cash.
- [zingod](https://zingolabs.org/zingod/) — indexador de produção Zingo Labs.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — front-end atestado Shielded Labs para migrações privadas entre pools.

**Última atualização:** dez de 2026
