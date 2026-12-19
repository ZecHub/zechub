<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Guia de mineração: ingressar em uma pool de mineração com hardware próprio

Aponte seu ASIC Equihash (ou GPU para hobby) para uma pool, compartilhe o trabalho com outros mineradores e receba pagamentos ZEC regulares, em vez de esperar anos por um bloco solo.

> **Leitura complementar**  
> Para um guia de campo complementar, com foco em privacidade e que aborda mineração em casa (incluindo energia de 240 V e reaproveitamento de calor), pools sem conta / sem KYC, pagamentos protegidos, mineração hospedada e aluguel de hashrate, consulte [minezec.org](https://minezec.org/). É um recurso independente da comunidade.

## Em resumo

* Zcash usa prova de trabalho [Equihash](/zcash-tech/equihash). Os ASICs dominam a rede, então as GPUs são principalmente para hobby e testes.
* A mineração solo raramente encontra um bloco em instalações pequenas. Uma pool combina o hashrate e paga a você uma parte de cada bloco que encontra.
* Você precisa de três coisas: um endereço de carteira Zcash para receber pagamentos, hardware de mineração e software de mineração (ou o painel integrado do ASIC).
* Prefira endereços unificados (`u1…`) para pagamentos protegidos, quando a pool oferecer suporte. Proteja prontamente os pagamentos transparentes.
* As pools diferem quanto à taxa (normalmente 0–3%), ao método de pagamento (PPLNS, PPS+, TIDES etc.), ao pagamento mínimo, ao suporte a pagamentos protegidos e à localização do servidor.
* Verifique a rentabilidade primeiro: o preço da eletricidade, o custo do hardware e o preço de ZEC determinam se a mineração realmente compensa.
* Opção avançada: execute seu próprio nó Zebra e minere usando sua RPC `getblocktemplate`.

## Explicação principal

A mineração é como novos blocos de Zcash são criados. Os mineradores competem para resolver um quebra-cabeça Equihash; a primeira solução válida adiciona o próximo bloco e rende a recompensa do bloco. Quanto mais hashrate você contribuir, maior será a frequência com que vencerá, mas, diante da rede atual, uma única instalação doméstica quase nunca venceria por conta própria.

Uma pool de mineração resolve esse problema. A pool distribui a cada minerador partes menores do trabalho, chamadas shares. Cada share aceita comprova que você contribuiu com hashrate. Quando alguém na pool encontra um bloco, a recompensa é dividida de acordo com as shares, e você recebe o pagamento automaticamente quando seu saldo ultrapassa o mínimo da pool.

A configuração tem cinco partes, explicadas passo a passo abaixo:

1. Um endereço de carteira para receber pagamentos.
2. Hardware: principalmente um ASIC Equihash (GPUs apenas para hobby/testes).
3. Uma pool (há opções com ou sem conta).
4. Software de mineração apontado para o servidor Stratum da pool, usando `YOUR_ADDRESS.WORKER_NAME` como nome de usuário.
5. Monitoramento: shares aceitas, hashrate, temperatura e saldo não pago.
## Introdução

Zcash (ZEC) é uma criptomoeda focada em privacidade que usa o algoritmo de prova de trabalho Equihash para mineração. Minerar Zcash envolve usar poder computacional para resolver problemas matemáticos complexos, validar transações e proteger a rede em troca de recompensas ZEC. Devido à alta dificuldade da rede, a mineração solo não é recomendada para a maioria dos usuários. Participar de um pool de mineração é a melhor maneira de obter recompensas consistentes, combinando seu poder de hash com o de outros mineradores.

Este guia se concentra na mineração de Zcash usando hardware pessoal. ASICs são muito mais eficientes do que GPUs. Verifique a rentabilidade com uma ferramenta como [O que minerar](https://whattomine.com/) ou [calculadora do minezec.org](https://minezec.org/calculator/), pois os custos de eletricidade, os preços do hardware e o preço de ZEC alteram o resultado. A mineração pode não ser rentável para todos; pesquise as regulamentações locais e as tarifas de energia.

### Tempo de bloco e recompensas

NU7 ativou o ZIP 218, que reduz o tempo-alvo de bloco de 75 segundos para 25 segundos (3,456 blocos por dia) e define o subsídio de bloco em 0.52083333 ZEC. Do subsídio, 80% vai para o minerador (~0.4167 ZEC), 12% para um fundo controlado por detentores de moedas e 8% para Zcash Community Grants. A emissão diária permanece aproximadamente igual à de antes do NU7, pois os blocos são gerados três vezes mais frequentemente. O intervalo entre halvings é de 5,040,000 blocos. Consulte [Política monetária do Zcash](/zcash-tech/zcash-monetary-policy) para ver o cronograma completo.

Para um minerador, isso significa que os blocos e as shares do pool chegam com mais frequência, cada um com uma recompensa menor. Sua participação esperada na recompensa diária ainda depende da sua taxa de hash em comparação com a da rede inteira.

## Requisitos

### Hardware

**Mineração com ASIC (recomendada):**

- ASICs compatíveis com Equihash, como o Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) ou modelos anteriores da série Z15.
- Os ASICs Equihash atuais de tamanho normal geralmente exigem um circuito dedicado de 200–240 V (semelhante a uma tomada para secadora). Planeje a carga contínua e uma instalação elétrica adequada.
- Essas máquinas são barulhentas (~75 dB) e produzem muito calor. São adequadas para espaços dedicados, como uma garagem, uma oficina ou áreas externas. Nos meses mais frios, o calor pode ser reaproveitado para aquecer ambientes.
- Compre de fontes confiáveis. Unidades domésticas emergentes, menores e de menor potência estão em desenvolvimento; verifique as especificações antes da compra.

**Mineração com GPU (apenas para hobby/testes):**

- GPUs NVIDIA ou AMD com pelo menos 4 GB de VRAM (por exemplo, RTX 3060 ou similar).
- Muito menos eficientes do que ASICs. Rigs com várias GPUs podem alcançar taxas de hash modestas, mas não são competitivos em termos de rentabilidade.
- Exige uma placa-mãe adequada, uma fonte de alimentação suficiente e bom resfriamento.

**Geral:** Internet estável e um computador para configuração/monitoramento. Os ASICs dominam a rede.

### Software

- **Sistema operacional:** Windows 10/11 ou Linux (Ubuntu recomendado para maior estabilidade).
- **Software de mineração:**
  - Para ASICs: use o firmware/painel integrado do fabricante (por exemplo, a interface web de Bitmain).
  - Para GPUs: lolMiner (compatível com AMD/NVIDIA), GMiner ou miniZ (focado em NVIDIA). Baixe dos repositórios oficiais de GitHub (por exemplo, github.com/Lolliedieb/lolMiner-releases).
- **Carteira:** uma carteira de Zcash para receber os pagamentos. Recomendadas:
  - Protegidas/unificadas: ZODL Wallet, Zingo (móvel/desktop), Zkool (móvel/desktop).
  - Prefira um endereço unificado (`u1…`) para pagamentos protegidos, quando o pool for compatível.
  - Endereços transparentes (`t1…`) são mais simples, mas menos privados — proteja os fundos assim que possível.
  - Baixe de [carteiras](/using-zcash/wallets). Faça backup da frase-semente em segurança.

### Outros

- **Electricidade:** calcule os custos com cuidado. Uma Z15 Pro consome ~2.8 kW continuamente.
- **Antivírus:** desative durante a configuração, pois pode sinalizar os mineradores como ameaças.
- **Observações sobre privacidade:** moedas recém-mineradas não têm histórico de compra na blockchain. Ainda podem existir sinais externos à blockchain (registros de compra de hardware, contas de energia, endereço IP usado para acessar o pool). Se possível, prefira pools que não exijam conta e pagamentos protegidos.
## Guia passo a passo para ingressar em um pool de mineração

### Etapa 1: Configure sua carteira Zcash

1. Baixe e instale uma carteira pelo site oficial da Zcash [carteiras](/using-zcash/wallets).
2. Crie uma nova carteira e faça backup da sua frase-semente em um local seguro.
3. Gere um endereço de recebimento. Prefira um endereço unificado (`u1…`) para receber pagamentos protegidos, se o pool oferecer suporte. Anote-o.
4. Se usar um endereço transparente (`t1…`), use-o apenas para mineração e proteja os fundos prontamente.

### Etapa 2: Prepare seu hardware

**Para ASICs:**

1. Conecte o ASIC a um circuito elétrico adequado de 200–240 V e à Ethernet.
2. Encontre o endereço IP usando um scanner de rede ou a ferramenta do fabricante.
3. Acesse o painel web (as credenciais padrão costumam ser root/root — altere-as).

**Para GPUs (somente para hobby):**

1. Instale as GPUs no PC e atualize os drivers (NVIDIA: Experience da GeForce; AMD: Radeon Software).
2. Faça overclock se tiver experiência (use o MSI Afterburner para garantir estabilidade; mire em +100-200 de clock do núcleo e -500 de memória para obter eficiência).

> **Aviso:** Garanta ventilação adequada. A mineração gera bastante calor. Comece com pouco para testar.

### Etapa 3: Escolha um pool de mineração e ingresse nele

Os pools de mineração distribuem o trabalho e compartilham as recompensas com base no hashrate que você contribui. Escolha com base nas taxas (normalmente 0–3%), no método de pagamento, no pagamento mínimo, no suporte a endereços protegidos/unificados, na localização do servidor (baixa latência), na confiabilidade e na necessidade de criar uma conta ou passar por KYC.

**Pools usados pela comunidade.** As taxas, os pagamentos mínimos e as regras podem mudar — confirme essas informações no site de cada pool:

- **2Miners** (zec.2miners.com): taxa de ~1%, PPLNS (há opção solo), não exige cadastro.
- **F2Pool** (zec.f2pool.com): modelo no estilo PPS+, suporte a várias moedas.
- **ViaBTC** (zec.viabtc.com): opções PPS+/PPLNS, servidores globais.
- **AntPool** (zec.antpool.com): associado à Bitmain, adequado para ASICs.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool de mineração Profissional de Zcash da Foundry Digital. Usa pagamentos PPLNS, oferece acompanhamento transparente das recompensas e suporte de nível empresarial. Mais adequado para mineradores institucionais e de ASICs em larga escala; exige verificação de conta.
- **Luxor**: pool estabelecido com opções de FPPS.
- **Sovright** (mining.sovright.com): pool de Zcash baseado em Stratum V2, operado como testnet pública. Ainda não há pagamentos reais em ZEC, então considere-o uma forma de testar sua configuração, não uma fonte de renda. Consulte a seção específica abaixo para mais detalhes.
- Outros: Kryptex Pool, Sluicey e opções menores que não exigem conta.

Para consultar um diretório voltado à privacidade que lista primeiro os pools sem conta / sem KYC (incluindo opções com coinbase protegida ou pagamentos `u1`), consulte [minezec.org/pools](https://minezec.org/pools/). Quando for viável, prefira pools menores para apoiar a descentralização. Verifique sempre os endpoints stratum, as taxas e as regras de pagamento atuais no site do próprio pool.

1. Acesse o site do pool (ou anote o endereço stratum para pools que não exigem conta).
2. Crie uma conta, se necessário, ou simplesmente use o endereço da sua carteira.
3. Adicione o endereço da sua carteira Zcash para receber pagamentos.
4. Anote o servidor stratum e a porta do pool para sua região.

### Etapa 4: Instale e configure o software de mineração

**Para ASICs (exemplo: Bitmain Antminer):**

1. Faça login no painel web.
2. Acesse Miner Configuration.
3. Adicione os detalhes do pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (ou o endpoint recomendado pelo pool)
   - Nome de usuário: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Senha: `x` (ou conforme especificado pelo pool)
4. Salve e reinicie o minerador.

**Para GPUs (exemplo: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Substitua `YOUR_WALLET_ADDRESS` pelo seu endereço ZEC e defina um nome de worker. Use servidores regionais quando disponíveis (por exemplo, `eu.zec.2miners.com:1010`).

**Para outros softwares (por exemplo, GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Teste:** Execute por 10–15 minutos; verifique no console se há shares aceitas e qual é o hashrate.

### Etapa 5: Comece a minerar e monitore

1. Inicie o minerador: ele se conectará ao pool e começará a enviar shares.
2. Monitore por meio de:
   - Painel do pool (pesquise pelo endereço da carteira nos pools que não exigem conta): hashrate, saldo não pago e estatísticas.
   - Console do software ou painel do ASIC: erros, temperatura (mantenha-a dentro dos limites do fabricante).
   - Ferramentas: use HiveOS ou o sistema operacional SimpleMining para gerenciar rigs remotamente.
3. Pagamentos: a maioria dos pools paga automaticamente quando você atinge o mínimo (por exemplo, 0.05 ZEC). Consulte as regras do pool.

### Monitoramento do pool Foundry Zcash

Para usuários do pool Foundry Zcash:

- Monitore o desempenho do minerador pelo painel do pool Foundry.
- Verifique:
  - Workers ativos
  - Hashrate informado
  - Shares aceitas
  - Recompensas estimadas
  - Status dos pagamentos

Como Foundry usa um modelo de recompensa PPLNS, as recompensas de mineração dependem das shares contribuídas durante a janela de recompensa do pool, e não apenas do hashrate instantâneo.

Práticas recomendadas de monitoramento:

- Compare o hashrate do painel do ASIC com o hashrate informado por Foundry.
- Investigue shares rejeitadas, shares obsoletas ou instabilidade da conexão.
- Mantenha uma conexão de rede estável, pois o tempo de inatividade reduz as shares enviadas e as recompensas potenciais.
## Outras formas de obter taxa de hash

- **Mineração hospedada:** você é dono da máquina; uma instalação cuida da energia, do resfriamento e, muitas vezes, dos reparos. Você ainda escolhe o pool e o endereço de pagamento. Consulte [mineração hospedada no minezec.org](https://minezec.org/hosting/).
- **Aluguel de taxa de hash:** alugue Equihash de taxa de hash em um marketplace e direcione-o para um pool. Não é preciso alojar hardware, mas os custos podem superar os ganhos e os preços variam. Consulte [aluguel de hashrate da minezec.org](https://minezec.org/rental/).

## Sovright: Pool de testnet e rede de retransmissão

Sovright (sovright.com) opera um pool de mineração V2 Stratum e uma rede separada de retransmissão de blocos. Eles desempenham funções diferentes, então são abordados separadamente abaixo.

### Pool de mineração (mining.sovright.com)

O pool de Sovright opera em uma testnet pública Zcash (NU6, V2 Stratum), não na mainnet. A testnet não paga ZEC reais. Use-a para testar a configuração do seu minerador, não para ganhar.

- Não é necessário ter uma conta para começar. Direcione um minerador de CPU ou ASIC Equihash para o pool e suas shares aparecerão em um painel em tempo real.
- Sovright também publica um proxy V2 Stratum de código aberto para mineradores que queiram escolher seus próprios modelos de bloco em vez de simplesmente aceitar os trabalhos do pool:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Direcione seu minerador para o proxy, em vez de diretamente para o pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  usando um nome de worker como `yourname.rig1`.

- A página de transparência de Sovright declara uma política de “incluir tudo” para transações protegidas, ao contrário de alguns pools que as filtram. Cada bloco recebe um atestado assinado para que a política possa ser verificada de forma independente.
- Crie uma conta em mining.sovright.com (Google ou entre por e-mail) para acompanhar seus próprios workers em vez dos dados de exemplo do painel.

### Rede de retransmissão (relay.sovright.com)

Separadamente, Sovright opera uma rede pública de retransmissão de blocos na mainnet Zcash. Quando um pool encontra um bloco, a rapidez com que esse bloco chega ao restante da rede determina a frequência com que ele se torna órfão, ou seja, perde a corrida de propagação e a recompensa correspondente é perdida. A rede de retransmissão encaminha blocos por quatro regiões usando retransmissão compacta de blocos com correção de erros direta.

O painel público mostra o efeito em tempo real: as regiões conectadas à rede de retransmissão veem novos blocos em bem menos da metade do tempo que a disseminação simples ponto a ponto leva, e o painel acompanha a taxa de blocos órfãos da rede em tempo real.

Essa é uma infraestrutura para operadores de pools, não para mineradores individuais. O repositório de código aberto mining-infra de Sovright documenta um gateway de retransmissão submitblock para propagar os blocos encontrados pela malha mais rapidamente do que com P2P nativo. Para se conectar, entre em contato diretamente com Sovright (support@sovright.com) para obter os endereços dos peers da rede de retransmissão e uma chave de autenticação.
## Mineração usando seu próprio nó Zebra

Tudo acima direciona seu minerador para o pool de outra pessoa. A outra opção é executar um nó você mesmo e fazer com que seu software de mineração peça trabalho a ele. Como zcashd foi desativado em 18 de julho de 2026, isso significa [Zebra](/zcash-tech/zebra-full-node), o nó abordado nesta seção.

A função de Zebra é pequena e específica: ele cria modelos de blocos e aceita blocos resolvidos por meio de sua interface RPC. O hashing é feito pelo software de mineração, e dividir as recompensas entre vários mineradores é tarefa do software do pool. Se a mineração solo chegará a encontrar um bloco depende da sua participação na taxa de hash da rede, que esta seção não tenta estimar. Por isso, a introdução desta página não recomenda a mineração solo para a maioria dos usuários.

As etapas seguem duas páginas do Livro do Zebra, [Mineração de Zcash com o Zebra](https://zebra.zfnd.org/user/mining.html) e [Mineração com Zebra no Docker](https://zebra.zfnd.org/user/mining-docker.html), conforme estavam em 8 de outubro de 2026. Os nomes das chaves e os valores padrão mudam entre versões, então consulte o Livro antes de confiar em algum deles.

### Defina o endereço que recebe a recompensa

Crie um arquivo de configuração com as definições padrão e, em seguida, edite-o:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

É necessário um endereço de minerador ([Livro: endereço do minerador](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra aceita um endereço transparente P2PKH ou P2SH, um endereço Sapling ou um Endereço Unificado. Para um Endereço Unificado com mais de um receptor, o Livro diz que Zebra paga a um único receptor, “dando preferência a Orchard, depois a Sapling e, em seguida, a um transparente”.

Duas chaves opcionais ficam na mesma seção `[mining]`:

| Chave | O que faz | Limite |
|---|---|---|
| `extra_coinbase_data` | Adiciona uma tag pública, como o nome de um pool, à entrada coinbase de cada bloco que você minera, após o próprio marcador de Zebra ([Livro](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Acima disso, “Zebra se recusa a iniciar” |
| `miner_memo` | Anexa um memo protegido à saída da recompensa. Ao contrário de `extra_coinbase_data`, ele não é público: só alguém com uma chave de visualização do endereço receptor pode lê-lo ([Livro](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Só funciona quando a recompensa vai para um receptor protegido. Com um endereço transparente, “não tem efeito algum, sem aviso” |

### Abra a porta RPC

O software de mineração se comunica com Zebra por JSON-RPC, que permanece desativado até que você forneça um endereço para escutar ([Livro: seção de RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 é a porta RPC padrão na Mainnet. `127.0.0.1` mantém a porta acessível somente a partir da mesma máquina.

Desde a versão 2.0.0 de Zebra, um cookie protege a porta RPC, usando um método semelhante ao usado por zcashd. Zebra grava o cookie quando o endpoint RPC é iniciado e o apaga ao encerrar. Por padrão, o arquivo fica no diretório de cache de Zebra, por exemplo, `/home/user/.cache/zebra/.cookie` no Linux, e contém uma linha:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` muda o local do arquivo. `rpc.enable_cookie_auth = false` desativa a verificação e, com ela, a única autenticação da porta RPC: qualquer coisa que consiga acessar a porta poderá fazer chamadas.

### Inicie Zebra e deixe-o sincronizar

```bash
zebrad
```

Zebra lê a configuração do local padrão. Passe `-c /path/to/zebrad.toml` para usar outro arquivo. Aguarde a conclusão da sincronização. Quando ela terminar, o log mostrará `sync_percent=100.000%` ([Livro: Executando o Zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Nó completo Zebra](/zcash-tech/zebra-full-node) aborda o hardware e o espaço em disco.

### Verifique com getblocktemplate

`getblocktemplate` é a chamada que o software de mineração faz para obter trabalho, então também é o teste mais rápido ([Livro: Testando a configuração](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Substitua `__cookie__:PASSWORD` pelo conteúdo do seu arquivo de cookie:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Uma configuração funcional retorna um objeto `result` com os campos necessários ao minerador, entre eles `previousblockhash`, `coinbasetxn`, `target` e `height`. Se você definiu `extra_coinbase_data`, o Livro explica como encontrar sua tag em `coinbasetxn.data`.

### Direcione seu software de mineração para ele

Informe ao seu software de mineração ou de pool o endpoint RPC, `127.0.0.1:8232`, e o nome de usuário e a senha do cookie. O Livro diz que Zebra “é compatível com os métodos RPC necessários para executar a maioria dos softwares de pool de mineração” ([Livro: Executar um pool de mineração](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Duas observações do Livro antes de escolher o software:

- **s-nomp serve apenas para testes.** O Livro chama a configuração de s-nomp de “experimental” e diz que s-nomp “não é compatível com NU5, portanto algumas funções de mineração estão desativadas”. Sua [Guia da Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) acrescenta que s-nomp “não foi atualizado oficialmente para NU5 nem para atualizações de rede posteriores” e indica aos mineradores de produção um software de pool compatível com as atualizações atuais.
- **Zebra inclui uma stack pronta.** O repositório Zebra contém uma configuração do Compose de Docker em [46](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) que inicia Zebra junto com um pool de mineração e, se você solicitar, um minerador de CPU. O pool incluído é s-nomp e ele inicia na Testnet, a menos que você altere essa configuração, então considere-o uma forma de conhecer as partes envolvidas.

### O caminho de Docker

O caminho mais curto do Livro é a imagem de `zfnd/zebra` Docker, com o endereço e a porta RPC passados como variáveis de ambiente ([Livro: Mineração com Zebra no Docker](https://zebra.zfnd.org/user/mining-docker.html)). O comando abaixo é o do Livro com uma alteração: ele publica a porta RPC apenas no endereço de loopback do host, para que outras máquinas não consigam acessá-la.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Isso inicia um nó da Mainnet, publica a porta P2P (8233) no host Docker e torna a porta RPC (8232) acessível somente pelo próprio host. Exiba o cookie com:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Mantenha `0.0.0.0` em `ZEBRA_RPC__LISTEN_ADDR`.** Esse é o endereço em que Zebra escuta dentro do contêiner. Docker encaminha uma porta publicada para a própria interface de rede do contêiner, então um Zebra que esteja escutando em `127.0.0.1` dentro do contêiner não receberia a conexão, nem mesmo do host. O `127.0.0.1:` antes de `-p` é o que mantém a porta fora da rede.
- **O comando do Livro** publica a porta RPC com `-p 8232:8232`, o que a abre em todas as interfaces de rede do host.
- **Para praticar na Testnet**, adicione `-e ZEBRA_NETWORK__NETWORK="Testnet"`, defina `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publique `-p 18233:18233` e `-p 127.0.0.1:18232:18232` e informe um endereço da Testnet. Um endereço da Mainnet impede Zebra de iniciar na Testnet, e vice-versa.

Pagar os mineradores e cuidar da carteira estão fora do escopo desta seção. Para a parte da carteira, consulte [Zallet](/zcash-tech/zallet).
## Dicas e práticas recomendadas

- **ProRentabilidade:** Use calculadoras (WhatToMine, [calculadora do minezec.org](https://minezec.org/calculator/)). Os valores mudam conforme o preço do ZEC, a taxa de hash da rede e as tarifas de eletricidade. Uma Z15 Pro é a máquina de referência atual para estimativas.
- **Privacidade:** Prefira endereços unificados (`u1…`) e pools sem conta. Blinde os pagamentos transparentes prontamente. Evite reutilizar endereços.
- **Segurança:** Use senhas fortes; ative a autenticação de 2 fatores (2FA) em pools e carteiras. Nunca compartilhe chaves privadas. Altere as credenciais padrão do ASIC.
- **Solução de problemas:** Se não houver shares, verifique o firewall, o antivírus ou se a configuração está incorreta. Participe de fóruns como [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ou Reddit r/zec.
- **Monitoramento:** Compare a taxa de hash exibida no painel do ASIC com a taxa de hash informada pelo pool. Investigue shares rejeitadas ou obsoletas. Mantenha uma conexão estável.
- **Meio ambiente:** A mineração consome energia; se possível, use fontes renováveis. A reutilização do calor pode compensar parte dos custos em climas mais frios.
- **Atualizações:** Zcash continua evoluindo. Consulte fontes oficiais para acompanhar mudanças na rede.

## Páginas relacionadas

- [Pools de mineração do Zcash](/using-zcash/zcash-mining-pools) — listas e comparações de pools
- [Política Monetária do Zcash](/zcash-tech/zcash-monetary-policy) — recompensas de bloco e emissão
- [Carteiras](/using-zcash/wallets) — escolha uma carteira para receber pagamentos
- [Nó completo Zebra](/zcash-tech/zebra-full-node) — execute seu próprio nó
- [minezec.org](https://minezec.org/) — guia prático de mineração com foco em privacidade (em casa, hospedada, alugada, pools sem conta)