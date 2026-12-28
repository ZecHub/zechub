# Zcash Testnet

## Resumo

- O **Testnet** é uma blockchain Zcash separada, com as mesmas regras da Mainnet, usada para experimentar software e atualizações da rede sem arriscar dinheiro.
- Suas moedas são **TAZ**. Elas não têm valor e não podem ser trocadas por ZEC.
- As atualizações são testadas no Testnet antes de serem ativadas na Mainnet.
- Você precisa de uma carteira ou de um nó do Testnet e de um faucet para obter TAZ. [Zkool](/using-zcash/wallets) e Zingo! listam o suporte ao Testnet na página Wallets.
- Não envie ZEC reais para um endereço do Testnet. As duas redes são separadas.

## O que é o Testnet do Zcash?

O **Testnet do Zcash** é uma blockchain paralela à rede principal real do Zcash (Mainnet), que replica exatamente o protocolo, as regras e a lógica das transações, mas com duas diferenças principais:

1. **As moedas não têm valor monetário real** — elas são chamadas de **TAZ**, não de ZEC, e são usadas apenas para testes.  
2. **As atualizações da rede, as ferramentas e o software são testados aqui primeiro**, antes da implantação na blockchain real do Zcash.  

Em outras palavras, o Testnet é como um **ambiente de testes ou experimental**, onde desenvolvedores, auditores e construtores podem experimentar ideias sem arriscar dinheiro real.


## Por que o Testnet existe?

O Testnet é essencial para o desenvolvimento de blockchain porque **blockchains reais como Zcash são imutáveis** — depois que as transações são confirmadas na rede principal, elas não podem ser desfeitas. O Testnet oferece uma **réplica segura** para experimentar, testar e depurar recursos antes de implantá-los na Mainnet.

### Usos do Testnet

#### 1. Desenvolvimento e integração de software

Desenvolvedores que criam carteiras, corretoras, software de mineração ou ferramentas de privacidade podem testá-los com segurança no Testnet. Entre as possibilidades estão:

- Enviar e receber transações  
- Minerar novos blocos com moedas TAZ sem valor  
- Criar interfaces de usuário e APIs  
- Testar recursos de privacidade das transações (transparentes versus blindados)  

**Exemplo:**  
Ferramentas como [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) usam o Testnet para gerar transações e testar as funcionalidades de ativos blindados Zcash.  

**Cenário real:**  
Um desenvolvedor de carteiras pode conectar o software a um endpoint RPC do Testnet e simular todo o ciclo de vida — criar endereços, enviar transações blindadas e validar saldos — antes de entrar em operação na Mainnet.

#### 2. Teste de atualizações da rede

O Zcash atualiza periodicamente seu protocolo principal (por exemplo, NU6.3, Ironwood e NU7). As atualizações são ativadas no Testnet **antes da Mainnet**, permitindo que desenvolvedores e a comunidade identifiquem e corrijam bugs.

**Exemplo:**  
Uma nova regra de consenso ou um tipo de transação é implantado primeiro no Testnet. Depois de ser testado com sucesso, é ativado na Mainnet em uma altura de bloco predeterminada.

#### 3. Teste de implementações de nós

O nó mantido do Zcash é o **Zebra** (o nó baseado em Rust mantido pela Zcash Foundation), e a carteira mantida é [Zallet](https://github.com/zcash/zallet). `zcashd`, a implementação original do nó, chegou ao encerramento automático do suporte em 18 de julho de 2026 e não é mais mantida — consulte o guia de migração de [zcashd para Zebra e Zallet](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet). O Testnet permite testar nós em condições reais sem risco financeiro.

Desenvolvedores de nós podem:

- Validar a propagação de blocos  
- Testar interfaces RPC  
- Observar o comportamento do nó sob carga  
- Testar as interações com o software de mineração  

#### 4. Aprendizado e educação

Iniciantes podem aprender recursos do Zcash, como mineração, criação de transações blindadas e uso de Unified Addresses.  
Tutoriais e documentação da comunidade oferecem acesso a **faucets do Testnet, exploradores e guias**.


## Casos de uso reais do Testnet

### 1. Testes por desenvolvedores (carteira / aplicativo)

- Conecte-se ao Testnet do Zcash  
- Solicite TAZ em um faucet  
- Envie transações blindadas  
- Verifique a privacidade e a estabilidade da interface  

Nenhum ZEC real é perdido, mesmo que ocorram erros.

### 2. Testes de integração com corretoras

- Execute um nó do Testnet  
- Use endpoints JSON-RPC do Zebrad para processar transações  
- Teste a lógica automatizada de depósitos e saques  

Isso garante um código de produção seguro e evita perdas financeiras.

### 3. Testes de configuração de mineração

- Use templates de mineração  
- Teste a validação de blocos  
- Observe as recompensas de mineração (somente TAZ)  
- Ajuste o desempenho da mineração  

Isso evita períodos de inatividade ou perda de ganhos ao migrar para a Mainnet.

### 4. Pesquisa acadêmica e de protocolo

Pesquisadores podem testar inovações como **verificação sem estado**, **otimização de provas de conhecimento zero** ou outros experimentos de protocolo usando o Testnet.  
Usuários avançados também podem executar **Testnets personalizados ou ambientes regtest** para experimentos específicos.


## Principais diferenças entre Mainnet e Testnet

| Recurso               | Mainnet           | Testnet                  |
|-----------------------|-----------------|--------------------------|
| Valor das moedas        | ZEC reais         | TAZ (sem valor monetário)  |
| Risco                  | Risco financeiro   | Seguro para testes         |
| Atualizações do protocolo     | Produção       | Ativação antecipada         |
| Recompensas de mineração        | Emissão real    | Somente recompensas de teste         |
| Utilidade da rede       | Transações em operação| Testes e desenvolvimento  |

## Equívocos comuns

- **As moedas do Testnet valem alguma coisa** -> Falso, TAZ não têm valor.  
- **Perder moedas do Testnet importa** -> Falso, nenhum valor real é perdido.  
- **Testnet e Mainnet são idênticos** -> Falso. O Testnet pode ser redefinido e não tem a mesma segurança econômica da Mainnet.

---

## O que é TAZ?

**TAZ** é a versão do Testnet das moedas Zcash:  

- Não são dinheiro de verdade; não podem ser trocadas por ZEC nem por moeda fiduciária  
- São usadas para testes, desenvolvimento e aprendizado  
- Seguem todas as regras do Zcash: podem ser enviadas, mineradas e usadas em endereços blindados  

**Exemplo:**  
Um desenvolvedor pode enviar 100 TAZ de um endereço do Testnet para outro para testar um recurso de carteira sem arriscar ZEC reais.  

Pense em TAZ como **"dinheiro de brincadeira" para o Testnet do Zcash**.


## O que são faucets?

Um **faucet** é um serviço que fornece moedas TAZ grátis para testes:

- Geralmente, são sites ou APIs  
- Os usuários informam um endereço do Testnet; o faucet envia uma pequena quantia de TAZ  
- Evita a necessidade de minerar TAZ manualmente  

**Exemplo:**  
1. Acesse um faucet do Testnet (por exemplo, [fauzec.com](https://fauzec.com/))  
2. Insira seu endereço do Testnet  
3. Solicite TAZ  
4. Receba TAZ assim que a transação for confirmada e comece a testar  

Faucets aparecem e desaparecem. A página [Faucets](/using-zcash/faucets) lista aqueles que a wiki conhece.

**Por que isso importa:**  
- Testes seguros sem arriscar ZEC  
- Acessibilidade para iniciantes e desenvolvedores  
- Prototipagem rápida de carteiras, corretoras e aplicativos



## Carteiras Zkool e Zingo!

### Zkool

- Carteira com várias contas para usuários avançados de Zcash  
- Oferece suporte a frases semente, chaves de visualização, endereços transparentes e blindados  
- Pode se conectar à Mainnet, ao Testnet ou ao Regtest por meio de nós integrais ou servidores lightwallet

### Zingo!

- Carteira para celular com foco em privacidade e simplicidade  
- Oferece suporte a endereços blindados e unificados  
- Lista o suporte ao Testnet na página [Wallets](/using-zcash/wallets)

## Como ativar o Testnet nas carteiras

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
- A carteira pode reiniciar ao trocar de rede  
- As contas ZEC da Mainnet não são afetadas  
- Use um servidor lightwallet do Testnet, se solicitado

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


Depois de ativadas, as carteiras podem enviar e receber TAZ, testar transações blindadas e experimentar com segurança.


## Depois de ativar o Testnet

- As transações funcionam como na Mainnet, mas com **TAZ sem valor**  
- É possível testar transações blindadas, vários endereços e recursos de privacidade  
- Desenvolvedores podem depurar e testar recursos sem arriscar ZEC reais


## Resumo rápido

- O **Testnet do Zcash** é um ambiente seguro para criar, testar e experimentar  
- Casos de uso: testes por desenvolvedores, testes de nós, integração com corretoras, pesquisa e educação  
- As **moedas TAZ** são usadas no lugar de ZEC e não têm valor real  
- O Testnet é essencial antes de implantar recursos na Mainnet

## Páginas relacionadas

- [Faucets](/using-zcash/faucets): onde obter TAZ
- [Wallets](/using-zcash/wallets): carteiras com suporte ao Testnet
- [Zebra Full Node](/zcash-tech/zebra-full-node): o nó para executar no Testnet
- [Zcash Network Upgrades](/start-here/network-upgrades): o que é testado antes da Mainnet
