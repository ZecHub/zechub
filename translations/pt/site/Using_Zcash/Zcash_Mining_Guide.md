<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Guia de mineração: como entrar em um pool de mineração com hardware próprio

Aponte seu Equihash ASIC (ou GPU para hobby) para um pool, compartilhe o trabalho com outros mineradores e receba ZEC pagamentos regulares em vez de esperar anos por um bloco solo.

> **Leia também**  
> Para um guia complementar com foco em privacidade sobre mineração em casa (incluindo energia de 240 V e reaproveitamento de calor), pools sem conta e sem KYC, pagamentos blindados, mineração hospedada e aluguel de hashrate, consulte [minezec.org](https://minezec.org/). É um recurso independente da comunidade.

## Em resumo

* Zcash usa [Equihash](/zcash-tech/equihash) prova de trabalho. ASICs dominam a rede, então GPUs são usadas principalmente por entusiastas e para testes.
* A mineração solo raramente encontra um bloco em configurações pequenas. Um pool combina o hashrate e paga a você uma parte de cada bloco que encontra.
* Você precisa de três coisas: um endereço de Zcash carteira para receber pagamentos, hardware de mineração e software de mineração (ou o painel integrado do ASIC).
* Prefira endereços unificados (`u1…`) para pagamentos blindados quando o pool oferecer suporte. Blinde os pagamentos transparentes assim que possível.
* Os pools variam quanto à taxa (normalmente de 0% a 3%), ao método de pagamento (PPLNS, PPS+, TIDES etc.), ao pagamento mínimo, ao suporte a endereços blindados e à localização do servidor.
* Verifique primeiro a rentabilidade: o preço da eletricidade, o custo do hardware e o preço do ZEC determinam se a mineração compensa.
* Opção avançada: execute seu próprio nó Zebra e minere usando a RPC dele, `getblocktemplate`.

## Explicação básica

A mineração é como novos blocos Zcash são criados. Os mineradores competem para resolver um quebra-cabeça de Equihash; a primeira solução válida adiciona o próximo bloco e recebe a recompensa do bloco. Quanto mais hashrate você contribui, maior a frequência com que vence, mas, diante da rede atual, uma única máquina doméstica quase nunca venceria por conta própria.

Um pool de mineração resolve esse problema. O pool distribui aos mineradores partes menores do trabalho, chamadas shares. Cada share aceita comprova que você contribuiu com hashrate. Quando alguém no pool encontra um bloco, a recompensa é dividida de acordo com as shares, e você recebe o pagamento automaticamente quando seu saldo ultrapassa o mínimo do pool.

A configuração tem cinco partes, explicadas passo a passo abaixo:

1. Um endereço de carteira para receber pagamentos.
2. Hardware: principalmente um ASIC Equihash (GPUs apenas para hobby e testes).
3. Um pool (há opções com e sem conta).
4. Software de mineração apontado para o servidor stratum do pool, usando `YOUR_ADDRESS.WORKER_NAME` como nome de usuário.
5. Monitoramento: shares aceitas, hashrate, temperatura e saldo não pago.

## Introdução

Zcash (ZEC) é uma criptomoeda com foco em privacidade que usa o algoritmo de prova de trabalho Equihash para mineração. A mineração de Zcash envolve o uso de poder computacional para resolver problemas matemáticos complexos, validar transações e proteger a rede em troca de recompensas ZEC. Devido à alta dificuldade da rede, a mineração solo não é recomendada para a maioria dos usuários. Entrar em um pool de mineração é a melhor maneira de obter recompensas regulares, combinando seu poder de hash com o de outras pessoas.

Este guia se concentra na mineração de Zcash com hardware próprio. ASICs são muito mais eficientes que GPUs. Verifique a rentabilidade com uma ferramenta como [WhatToMine](https://whattomine.com/) ou a calculadora de [minezec.org](https://minezec.org/calculator/), pois os custos de eletricidade, os preços do hardware e o preço do ZEC alteram o resultado. A mineração pode não ser rentável para todos; pesquise as regulamentações locais e as tarifas de energia.

### Tempo de bloco e recompensas

NU7 ativou ZIP 218, que reduz o tempo-alvo de bloco de 75 segundos para 25 segundos (3.456 blocos por dia) e define o subsídio do bloco em 0,52083333 ZEC. Desse subsídio, 80% vai para o minerador (~0,4167 ZEC), 12% para um fundo controlado por detentores de moedas e 8% para Zcash Community Grants. A emissão diária continua aproximadamente igual à de antes de NU7, pois os blocos chegam três vezes mais rápido. O intervalo do halving é de 5.040.000 blocos. Consulte [Zcash Política monetária](/zcash-tech/zcash-monetary-policy) para ver o cronograma completo.

Para um minerador, isso significa que os blocos e as shares do pool chegam com mais frequência, cada um com uma recompensa menor. Sua parcela esperada da recompensa diária ainda depende do seu hashrate em comparação com o da rede inteira.

## Requisitos

### Hardware

**Mineração com ASIC (recomendada):**

- ASICs compatíveis com Equihash, como o Bitmain Antminer Z15 Pro (~840 kSol/s, ~2.780 W) ou unidades anteriores da série Z15.
- Os ASICs Equihash atuais de tamanho normal normalmente exigem um circuito dedicado de 200–240 V (semelhante a uma tomada para secadora). Planeje a carga contínua e a instalação elétrica adequada.
- Essas máquinas são barulhentas (~75 dB) e produzem bastante calor. São adequadas para espaços dedicados, como garagem, oficina ou área externa. Nos meses mais frios, o calor pode ser reaproveitado para aquecer o ambiente.
- Compre de fontes confiáveis. Há unidades domésticas menores e de menor consumo em desenvolvimento; verifique as especificações antes da compra.

**Mineração com GPU (apenas para hobby e testes):**

- GPUs NVIDIA ou AMD com pelo menos 4 GB de VRAM (por exemplo, RTX 3060 ou similar).
- São muito menos eficientes que ASICs. Equipamentos com várias GPUs podem alcançar hashrates modestos, mas não são competitivos em termos de rentabilidade.
- Exige uma placa-mãe adequada, uma fonte de alimentação suficiente e bom resfriamento.

**Geral:** Conexão estável à internet e um computador para configuração e monitoramento. ASICs dominam a rede.

### Software

- **Sistema operacional:** Windows 10/11 ou Linux (Ubuntu recomendado pela estabilidade).
- **Software de mineração:**
  - Para ASICs: Use o firmware/painel integrado do fabricante (por exemplo, a interface web do Bitmain).
  - Para GPUs: lolMiner (compatível com AMD/NVIDIA), GMiner ou miniZ (voltado para NVIDIA). Baixe dos repositórios oficiais do GitHub (por exemplo, github.com/Lolliedieb/lolMiner-releases).
- **Carteira:** Uma carteira Zcash para receber pagamentos. Opções recomendadas:
  - Blindada/unificada: ZODL Wallet, Zingo (celular/computador), Zkool (celular/computador).
  - Prefira um endereço unificado (`u1…`) para pagamentos blindados quando o pool oferecer suporte.
  - Endereços transparentes (`t1…`) são mais simples, mas oferecem menos privacidade — blinde os fundos assim que possível.
  - Baixe em [wallets](/using-zcash/wallets). Faça backup da sua frase semente em um local seguro.

### Outros

- **Eletricidade:** Calcule os custos com cuidado. Um Z15 Pro consome ~2,8 kW continuamente.
- **Antivírus:** Desative durante a configuração, pois pode sinalizar os mineradores como ameaças.
- **Observações sobre privacidade:** Moedas recém-mineradas não têm histórico de compra on-chain. Ainda podem existir sinais off-chain (registros de compra do hardware, contas de energia e endereço IP usado para acessar o pool). Prefira pools sem conta e pagamentos blindados quando for prático.

## Guia passo a passo para entrar em um pool de mineração

### Etapa 1: Configure sua carteira Zcash

1. Baixe e instale uma carteira pelo site oficial do Zcash [wallets](/using-zcash/wallets).
2. Crie uma carteira nova e faça backup da sua frase semente em um local seguro.
3. Gere um endereço para receber pagamentos. Prefira um endereço unificado (`u1…`) para pagamentos blindados, se o pool oferecer suporte. Anote-o.
4. Se usar um endereço transparente (`t1…`), use-o apenas para mineração e blinde os fundos assim que possível.

### Etapa 2: Prepare seu hardware

**Para ASICs:**

1. Conecte o ASIC a um circuito de energia adequado de 200–240 V e à Ethernet.
2. Encontre o endereço IP usando um scanner de rede ou a ferramenta do fabricante.
3. Acesse o painel web (as credenciais padrão costumam ser root/root — altere-as).

**Para GPUs (apenas para hobby):**

1. Instale as GPUs no PC e atualize os drivers (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Faça overclock se tiver experiência (use MSI Afterburner para garantir estabilidade; tente +100-200 no clock do núcleo e -500 na memória para obter eficiência).

> **Aviso:** Garanta uma ventilação adequada. A mineração gera bastante calor. Comece em pequena escala para testar.

### Etapa 3: Escolha um pool de mineração e entre nele

Os pools de mineração distribuem o trabalho e compartilham as recompensas de acordo com o hashrate que você contribui. Escolha com base nas taxas (normalmente de 0% a 3%), no método de pagamento, no pagamento mínimo, no suporte a endereços blindados/unificados, na localização do servidor (baixa latência), na confiabilidade e na exigência de conta ou KYC.

**Pools usados pela comunidade.** As taxas, os limites mínimos de pagamento e as regras mudam — confirme essas informações no site de cada pool:

- **2Miners** (zec.2miners.com): taxa de ~1%, PPLNS (há uma opção solo disponível), sem necessidade de cadastro.
- **F2Pool** (zec.f2pool.com): modelo no estilo PPS+, suporte a várias moedas.
- **ViaBTC** (zec.viabtc.com): opções de PPS+/PPLNS, servidores globais.
- **AntPool** (zec.antpool.com): associado a Bitmain, adequado para ASICs.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): pool profissional de mineração Zcash da Foundry Digital. Usa pagamentos PPLNS e oferece acompanhamento transparente das recompensas e suporte de nível empresarial. Mais indicado para mineradores institucionais e operações de grande escala com ASICs; exige verificação da conta.
- **Luxor**: pool consolidado com opções FPPS.
- **Sovright** (mining.sovright.com): um pool Zcash baseado em Stratum V2, operado como testnet pública. Ainda não há pagamentos ZEC reais; use-o para testar sua configuração, não como fonte de renda. Consulte a seção dedicada abaixo para mais detalhes.
- Outros: Kryptex Pool, Sluicey e opções menores sem conta.

Para consultar um diretório voltado à privacidade que lista primeiro pools sem conta e sem KYC (incluindo opções com coinbase blindada ou pagamentos `u1`), acesse [minezec.org/pools](https://minezec.org/pools/). Quando for prático, prefira pools menores para apoiar a descentralização. Sempre confirme os endereços stratum atuais, as taxas e as regras de pagamento no site do próprio pool.

1. Acesse o site do pool (ou anote o endereço stratum, caso escolha um pool sem conta).
2. Crie uma conta, se necessário, ou simplesmente use o endereço da sua carteira.
3. Adicione o endereço da carteira Zcash para receber pagamentos.
4. Anote o servidor stratum e a porta do pool para sua região.

### Etapa 4: Instale e configure o software de mineração

**Para ASICs (exemplo: Bitmain Antminer):**

1. Acesse o painel web.
2. Vá até Miner Configuration.
3. Adicione os dados do pool:
   - URL: `stratum+tcp://zec.2miners.com:1010` (ou o endereço recomendado pelo pool)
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
   - Painel do pool (pesquise pelo endereço da carteira em pools sem conta): hashrate, saldo não pago e estatísticas.
   - Console do software ou painel do ASIC: erros e temperatura (mantenha-a dentro dos limites do fabricante).
   - Ferramentas: Use HiveOS ou um sistema operacional SimpleMining para gerenciar máquinas remotamente.
3. Pagamentos: A maioria dos pools paga automaticamente quando você atinge o mínimo (por exemplo, 0,05 ZEC). Consulte as regras do pool.

### Monitoramento do pool Foundry Zcash

Para usuários do pool Foundry Zcash:

- Monitore o desempenho do minerador pelo painel do pool Foundry.
- Verifique:
  - Workers ativos
  - Hashrate informado
  - Shares aceitas
  - Recompensas estimadas
  - Status do pagamento

Como Foundry usa um modelo de recompensa PPLNS, as recompensas de mineração dependem das shares contribuídas durante a janela de recompensa do pool, e não apenas do hashrate instantâneo.

Práticas de monitoramento recomendadas:

- Compare o hashrate informado pelo painel do ASIC com o hashrate informado por Foundry.
- Investigue shares rejeitadas ou obsoletas e instabilidade da conexão.
- Mantenha uma conexão de rede estável, pois o tempo de inatividade reduz o número de shares enviadas e as recompensas potenciais.

## Outras maneiras de obter hashrate

- **Mineração hospedada:** Você é dono da máquina; uma instalação cuida da energia, do resfriamento e, muitas vezes, dos reparos. Você ainda escolhe o pool e o endereço de pagamento. Consulte [mineração hospedada minezec.org](https://minezec.org/hosting/).
- **Aluguel de hashrate:** Alugue hashrate Equihash em um marketplace e aponte-o para um pool. Você não precisa manter o hardware em casa, mas os custos podem superar os ganhos e os preços variam. Consulte [aluguel de hashrate minezec.org](https://minezec.org/rental/).

## Sovright: pool de testnet e rede de retransmissão

Sovright (sovright.com) opera um pool de mineração Stratum V2 e uma rede separada de retransmissão de blocos. Eles têm funções diferentes, por isso são apresentados em seções separadas abaixo.

### Pool de mineração (mining.sovright.com)

O pool de Sovright funciona em uma testnet pública Zcash (NU6, Stratum V2), não na mainnet. A testnet não paga ZEC reais. Use-a para testar a configuração do minerador, não para ganhar dinheiro.

- Não é necessário ter conta para começar. Aponte um minerador de CPU ou ASIC Equihash para o pool e suas shares aparecerão em um painel ao vivo.
- Sovright também publica um proxy Stratum V2 de código aberto para mineradores que querem escolher seus próprios modelos de bloco, em vez de apenas receber os trabalhos do pool:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Aponte seu minerador para o proxy em vez de se conectar diretamente ao pool:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  usando um nome de worker como `yourname.rig1`.

- A página de transparência de Sovright declara uma política de "incluir tudo" para transações blindadas, ao contrário de alguns pools que as filtram. Cada bloco recebe uma atestação assinada para que essa política possa ser verificada de forma independente.
- Crie uma conta em mining.sovright.com (Google ou acesso por e-mail) para acompanhar seus próprios workers em vez de usar os dados de exemplo do painel.

### Rede de retransmissão (relay.sovright.com)

Sovright também opera uma rede pública de retransmissão de blocos na mainnet Zcash. Quando um pool encontra um bloco, a velocidade com que esse bloco chega ao restante da rede determina a frequência com que ele se torna órfão — ou seja, perde a corrida de propagação e também a recompensa. A rede retransmite blocos entre quatro regiões usando retransmissão compacta de blocos com correção de erros direta.

O painel público mostra o efeito ao vivo: as regiões conectadas à rede de retransmissão recebem novos blocos em bem menos da metade do tempo que a propagação simples entre pares leva, e o painel acompanha a taxa de blocos órfãos da rede em tempo real.

Essa infraestrutura destina-se a operadores de pools, não a mineradores individuais. O repositório de código aberto de infraestrutura de mineração de Sovright documenta um gateway de retransmissão submitblock para enviar os blocos encontrados à rede mesh mais rápido do que pelo P2P nativo. Para se conectar, entre em contato diretamente com Sovright (support@sovright.com) para obter os endereços dos pares da rede de retransmissão e uma chave de autenticação.

## Mineração com seu próprio nó Zebra

Tudo acima direciona seu minerador para o pool de outra pessoa. A outra opção é executar um nó por conta própria e fazer com que seu software de mineração solicite trabalho a ele. Como zcashd foi desativado em 18 de julho de 2026, isso significa [Zebra](/zcash-tech/zebra-full-node), o nó abordado nesta seção.

A função de Zebra é pequena e específica: ele cria modelos de bloco e aceita blocos resolvidos por meio da interface RPC. O software de mineração faz o hashing, e o software de pool é responsável por dividir as recompensas entre vários mineradores. A possibilidade de encontrar um bloco minerando sozinho depende da sua participação no poder de hash da rede, algo que esta seção não tenta estimar. Por isso, a introdução desta página não recomenda a mineração solo para a maioria dos usuários.

As etapas seguem duas páginas do Book Zebra, [Mineração Zcash com Zebra](https://zebra.zfnd.org/user/mining.html) e [Mineração com Zebra em Docker](https://zebra.zfnd.org/user/mining-docker.html), conforme estavam em 8 de outubro de 2026. Os nomes das chaves e os valores padrão mudam entre versões, então consulte o Book antes de confiar neles.

### Defina o endereço que recebe a recompensa

Crie um arquivo de configuração com as definições padrão e edite-o:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

É necessário informar um endereço de minerador ([Book: endereço do minerador](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra aceita um endereço transparente P2PKH ou P2SH, um endereço Sapling ou um Unified Address. Para um Unified Address com mais de um receptor, o Book diz que Zebra paga para um único receptor, "dando preferência a Orchard, depois a Sapling e, por fim, ao transparente".

Duas chaves opcionais ficam na mesma seção `[mining]`:

| Chave | O que faz | Limite |
|---|---|---|
| `extra_coinbase_data` | Adiciona uma tag pública, como o nome de um pool, à entrada coinbase de cada bloco que você minera, depois do marcador próprio de Zebra ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Acima desse limite, "Zebra se recusa a iniciar" |
| `miner_memo` | Anexa um memorando blindado à saída da recompensa. Ao contrário de `extra_coinbase_data`, ele não é público: somente alguém com uma chave de visualização do endereço de recebimento pode lê-lo ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. Só funciona quando a recompensa vai para um receptor blindado. Com um endereço transparente, "não tem efeito, sem aviso" |

### Abra a porta RPC

O software de mineração se comunica com Zebra por JSON-RPC, que fica desativado até você fornecer um endereço de escuta ([Book: seção RPC](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 é a porta RPC padrão na Mainnet. `127.0.0.1` mantém a porta acessível apenas pela mesma máquina.

Desde a versão Zebra 2.0.0, um cookie protege a porta RPC, usando um método semelhante ao utilizado por zcashd. Zebra grava o cookie quando o endpoint RPC é iniciado e o exclui ao encerrar. Por padrão, o arquivo fica no diretório de cache de Zebra, por exemplo, `/home/user/.cache/zebra/.cookie` em Linux, e contém uma linha:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` move o arquivo. `rpc.enable_cookie_auth = false` desativa a verificação e, com ela, a única autenticação da porta RPC: qualquer coisa que consiga acessar a porta poderá chamá-la.

### Inicie Zebra e aguarde a sincronização

```bash
zebrad
```

Zebra lê a configuração do local padrão. Passe `-c /path/to/zebrad.toml` para usar outro arquivo. Aguarde a conclusão da sincronização. O registro mostra `sync_percent=100.000%` quando ela termina ([Book: executando o Zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) aborda os requisitos de hardware e espaço em disco.

### Verifique com getblocktemplate

`getblocktemplate` é a chamada que o software de mineração faz para obter trabalho, então também é o teste mais rápido ([Book: testando a configuração](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Coloque o conteúdo do seu arquivo de cookie no lugar de `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

Uma configuração funcional retorna um objeto `result` com os campos necessários ao minerador, entre eles `previousblockhash`, `coinbasetxn`, `target` e `height`. Se você definir `extra_coinbase_data`, o Book explica como encontrar sua tag em `coinbasetxn.data`.

### Conecte seu software de mineração

Informe ao seu software de mineração ou de pool o endpoint RPC, `127.0.0.1:8232`, e o nome de usuário e a senha do cookie. O Book diz que Zebra "oferece suporte aos métodos RPC necessários para executar a maioria dos softwares de pool de mineração" ([Book: execute um pool de mineração](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Duas observações do Book antes de escolher o software:

- **O s-nomp serve apenas para testes.** O Book descreve a configuração do s-nomp como "experimental" e diz que o s-nomp "não é compatível com NU5, então algumas funções de mineração ficam desativadas". O guia de [Testnet](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) acrescenta que o s-nomp "não foi atualizado oficialmente para NU5 nem para atualizações da rede posteriores" e recomenda aos mineradores que operam em produção um software de pool compatível com as atualizações atuais.
- **Zebra inclui uma pilha pronta para uso.** O repositório Zebra tem uma configuração Compose de Docker em [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) que inicia Zebra junto com um pool de mineração e, se você solicitar, um minerador de CPU. O pool incluído é o s-nomp e ele inicia na Testnet, a menos que você altere essa configuração, então use-o para aprender como as partes se conectam.

### O caminho com Docker

O caminho mais curto do Book é usar a imagem `zfnd/zebra` Docker, passando o endereço e a porta RPC como variáveis de ambiente ([Book: mineração com Zebra em Docker](https://zebra.zfnd.org/user/mining-docker.html)). O comando abaixo é o do Book com uma alteração: ele publica a porta RPC apenas no endereço de loopback do host, impedindo o acesso por outras máquinas.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Isso inicia um nó Mainnet, publica a porta P2P (8233) no host Docker e deixa a porta RPC (8232) acessível apenas pelo próprio host. Exiba o cookie com:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Mantenha `0.0.0.0` em `ZEBRA_RPC__LISTEN_ADDR`.** Esse é o endereço em que Zebra escuta dentro do contêiner. Docker encaminha uma porta publicada para a própria interface de rede do contêiner, então um Zebra que escute em `127.0.0.1` dentro do contêiner não receberá a conexão, nem mesmo do host. O `127.0.0.1:` antes de `-p` é o que mantém a porta fora da rede.
- **O comando do Book** publica a porta RPC com `-p 8232:8232`, abrindo-a em todas as interfaces de rede do host.
- **Para praticar na Testnet**, adicione `-e ZEBRA_NETWORK__NETWORK="Testnet"`, defina `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publique `-p 18233:18233` e `-p 127.0.0.1:18232:18232` e informe um endereço da Testnet. Um endereço Mainnet impede que Zebra inicie na Testnet, e o mesmo acontece na situação inversa.

O pagamento aos mineradores e o gerenciamento da carteira estão fora do escopo desta seção. Para a parte da carteira, consulte [Zallet](/zcash-tech/zallet).

## Dicas e boas práticas

- **Lucratividade:** Use calculadoras (WhatToMine, [calculadora minezec.org](https://minezec.org/calculator/)). Os valores mudam conforme o preço do ZEC, o poder de hash da rede e as tarifas de eletricidade. Um Z15 Pro é a máquina de referência atual para estimativas.
- **Privacidade:** Prefira endereços unificados (`u1…`) e pools sem exigência de conta. Transfira prontamente os pagamentos transparentes para endereços blindados. Evite reutilizar endereços.
- **Segurança:** Use senhas fortes; ative a autenticação de dois fatores nos pools e nas carteiras. Nunca compartilhe chaves privadas. Altere as credenciais padrão do ASIC.
- **Solução de problemas:** Se não houver shares, verifique o firewall, o antivírus ou se a configuração está errada. Participe de fóruns como [forum.zcashcommunity.com](https://forum.zcashcommunity.com) ou Reddit r/zec.
- **Monitoramento:** Compare o poder de hash exibido no painel do ASIC com o informado pelo pool. Investigue shares rejeitadas ou obsoletas. Mantenha uma conexão estável.
- **Meio ambiente:** A mineração consome energia; use fontes renováveis, se possível. Em climas mais frios, o reaproveitamento do calor pode compensar parte dos custos.
- **Atualizações:** Zcash continua evoluindo. Consulte fontes oficiais para acompanhar as mudanças na rede.

## Páginas relacionadas

- [Zcash Pools de mineração](/using-zcash/zcash-mining-pools) — listas e comparações de pools
- [Zcash Política monetária](/zcash-tech/zcash-monetary-policy) — recompensas por bloco e emissão
- [Carteiras](/using-zcash/wallets) — escolha uma carteira para receber pagamentos
- [Zebra Nó integral](/zcash-tech/zebra-full-node) — execute seu próprio nó
- [minezec.org](https://minezec.org/) — guia de mineração com foco em privacidade (em casa, hospedada, por aluguel e pools sem exigência de conta)
