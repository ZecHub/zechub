# Zcash Testnet

## TL;DR

- A **Testnet** é uma Zcash blockchain separada, com as mesmas regras da Mainnet, usada para experimentar software e atualizações da rede sem arriscar dinheiro.
- Suas moedas são **TAZ**. Elas não têm valor e não podem ser trocadas por ZEC.
- As atualizações são testadas na Testnet antes de serem ativadas na Mainnet.
- Você precisa de uma carteira ou nó da Testnet e de uma torneira para obter TAZ. [Zkool](/using-zcash/wallets) e Zingo! listam o suporte à Testnet na página Carteiras.
- Não envie ZEC reais para um endereço da Testnet. As duas redes são separadas.

## O que é a Testnet do Zcash?

A **Testnet do Zcash** é uma blockchain paralela à rede principal real do Zcash (Mainnet), que replica exatamente o protocolo, as regras e a lógica das transações — mas com duas diferenças importantes:

1. **As moedas não têm valor monetário real** — elas são chamadas de **TAZ**, não de ZEC, e são usadas apenas para testes.  
2. **As atualizações da rede, as ferramentas e o software são testados primeiro aqui**, antes da implantação na blockchain real do Zcash.  

Em outras palavras, a Testnet é como um **ambiente experimental ou sandbox**, onde desenvolvedores, auditores e criadores podem testar ideias sem arriscar dinheiro real.


## Por que a Testnet existe?

A Testnet é crucial para o desenvolvimento de blockchain porque **blockchains reais como Zcash são imutáveis** — depois que as transações são confirmadas na rede principal, não podem ser desfeitas. A Testnet oferece uma **réplica segura** para experimentar, testar e depurar recursos antes de implantá-los na Mainnet.

### Usos da Testnet

#### 1. Desenvolvimento de software e integração

Desenvolvedores que criam carteiras, exchanges, software de mineração ou ferramentas de privacidade podem testá-los com segurança na Testnet. Entre os recursos estão:

- Enviar e receber transações  
- Minerar novos blocos com moedas TAZ de valor zero  
- Criar interfaces de usuário e APIs  
- Testar recursos de privacidade das transações (transparentes ou protegidas)  

**Exemplo:**  
Ferramentas como [0](https://github.com/QED-it/zcash_tx_tool) usam a Testnet para gerar transações e testar funcionalidades de ativos protegidos Zcash.  

**Cenário do mundo real:**  
Um desenvolvedor de carteiras pode conectar o software a um endpoint RPC da Testnet e simular todo o ciclo de vida — criar endereços, enviar transações protegidas e validar saldos — antes de entrar em produção na Mainnet.

#### 2. Teste de atualizações da rede

O Zcash atualiza periodicamente seu protocolo central (por exemplo, NU6.3, Ironwood e NU7). A Testnet ativa as novas atualizações **antes da Mainnet**, permitindo que desenvolvedores e a comunidade identifiquem e corrijam bugs.

**Exemplo:**  
Uma nova regra de consenso ou tipo de transação é disponibilizado primeiro na Testnet. Após testes bem-sucedidos, é ativado na Mainnet em uma altura de bloco predeterminada.

#### 3. Teste de implementações de nós

O nó mantido pelo Zcash é **Zebra** (o nó baseado em Rust mantido pelo Zcash Foundation) e a carteira mantida é [Zallet](https://github.com/zcash/zallet). `zcashd`, a implementação original do nó, chegou ao fim automático do suporte em 18 July 2026 e não é mais mantida — consulte [Guia de migração do zcashd para Zebra e Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). A Testnet permite testar nós em condições reais, sem risco financeiro.

Desenvolvedores de nós podem:

- Validar a propagação de blocos  
- Testar interfaces RPC  
- Observar o comportamento dos nós sob carga  
- Testar as interações com o software de mineração  

#### 4. Aprendizado e educação

Iniciantes podem aprender recursos do Zcash, como mineração, criação de transações protegidas e uso de Endereços Unificados.  
Tutoriais e documentação da comunidade dão acesso a **torneiras da Testnet, exploradores e guias**.
## Casos de uso reais da Testnet

### 1. Testes de desenvolvimento (carteira/aplicativo)

- Conecte-se à Zcash Testnet  
- Solicite TAZ em uma torneira  
- Envie transações protegidas  
- Verifique a privacidade e a estabilidade da interface  

Nenhum ZEC real é perdido, mesmo que ocorram erros.

### 2. Testes de integração com exchanges

- Execute um nó da Testnet  
- Use endpoints JSON-RPC de Zebrad para processar transações  
- Teste a lógica automatizada de depósitos e saques  

Garante um código de produção seguro e evita perdas financeiras.

### 3. Testes de configuração de mineração

- Use modelos de mineração  
- Teste a validação de blocos  
- Observe as recompensas de mineração (somente TAZ)  
- Ajuste o desempenho da mineração  

Evita períodos de inatividade ou perda de ganhos ao migrar para a Mainnet.

### 4. Pesquisa acadêmica / de Protocolo

Pesquisadores podem testar inovações como **verificação sem estado**, **otimização de provas de conhecimento zero** ou outros experimentos de protocolo usando a Testnet.  
Usuários avançados também podem executar **Testnets personalizadas ou ambientes regtest** para experimentos especializados.


## Principais diferenças entre Mainnet e Testnet

| Recurso               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Valor das moedas      | Real ZEC         | TAZ (sem valor monetário)  |
| Risco                 | Risco financeiro | Segura para testes       |
| Atualizações de Protocolo | Produção       | Ativação antecipada      |
| Recompensas de mineração | Emissão real    | Somente recompensas de teste |
| Utilidade da rede     | Transações ativas| Testes e desenvolvimento |

## Equívocos comuns

- **As moedas da Testnet valem alguma coisa** -> Falso, TAZ não têm valor.  
- **Perder moedas da Testnet importa** -> Falso, nenhum valor real é perdido.  
- **Testnet e Mainnet são idênticas** -> Falso. A Testnet pode ser redefinida e não é protegida economicamente como a Mainnet.

---

## O que é TAZ?

**TAZ** é a versão para Testnet das moedas Zcash:  

- Não é dinheiro real; não pode ser trocado por ZEC nem por moeda fiduciária  
- Usado para testes, desenvolvimento e aprendizado  
- Segue todas as regras de Zcash: pode ser enviado, minerado e usado em endereços protegidos  

**Exemplo:**  
Um desenvolvedor pode enviar 100 TAZ de um endereço da Testnet para outro para testar um recurso de carteira sem arriscar ZEC real.  

Pense em TAZ como **“dinheiro de brincadeira” para a Testnet Zcash**.
## O que são faucets?

Um **faucet** é um serviço que fornece moedas TAZ gratuitas para testes:

- Geralmente, sites ou APIs  
- Os usuários fornecem um endereço Testnet; o faucet envia uma pequena quantia de TAZ  
- Evita a necessidade de minerar TAZ manualmente  

**Exemplo:**  
1. Acesse um faucet Testnet (por exemplo, [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/))  
2. Insira seu endereço Testnet  
3. Solicite TAZ  
4. Receba TAZ quando a transação for confirmada e comece a testar  

Faucets aparecem e desaparecem. A página [Torneiras](/using-zcash/faucets) lista aqueles que a wiki conhece.

**Por que isso importa:**  
- Testes seguros sem arriscar ZEC  
- Acessibilidade para iniciantes e desenvolvedores  
- Prototipagem rápida de carteiras, exchanges e aplicativos



## Carteiras Zkool e Zingo!

### Zkool

- Carteira com várias contas para usuários avançados de Zcash  
- Oferece suporte a frases-semente, chaves de visualização e endereços transparentes e protegidos  
- Pode se conectar à Mainnet, Testnet ou Regtest por meio de nós completos ou servidores lightwallet

### Zingo!

- Carteira para dispositivos móveis com foco em privacidade e simplicidade  
- Oferece suporte a endereços protegidos e unificados  
- Lista o suporte à Testnet na página [Carteiras](/using-zcash/wallets)

## Como habilitar a Testnet nas carteiras

### Carteira Zkool

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Zkool Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**Dicas:**  
- A carteira pode reiniciar ao alternar entre redes  
- As contas ZEC da Mainnet não são afetadas  
- Use um servidor lightwallet Testnet, se solicitado

### Carteira Zingo!

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Zingo Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


Uma vez habilitadas, as carteiras podem enviar e receber TAZ, testar transações protegidas e experimentar com segurança.


## Depois de habilitar a Testnet

- As transações se comportam como na Mainnet, mas com TAZ de valor zero  
- É possível testar transações protegidas, vários endereços e recursos de privacidade  
- Desenvolvedores podem depurar e testar recursos sem arriscar ZEC reais


## Resumo rápido

- A **Testnet Zcash** é um ambiente seguro e isolado para desenvolver, testar e experimentar  
- Casos de uso: testes para desenvolvedores, testes de nós, integração com exchanges, pesquisa e educação  
- São usadas **moedas TAZ** em vez de ZEC, e elas não têm valor real  
- A Testnet é essencial antes de implantar recursos na Mainnet

## Páginas relacionadas

- [Torneiras](/using-zcash/faucets): onde obter TAZ
- [Carteiras](/using-zcash/wallets): carteiras com suporte à Testnet
- [Nó completo Zebra](/zcash-tech/zebra-full-node): o nó a executar para a Testnet
- [Atualizações da Rede Zcash](/start-here/network-upgrades): o que é testado antes da Mainnet