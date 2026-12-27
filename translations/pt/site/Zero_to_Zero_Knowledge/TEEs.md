# Zero to Zero Knowledge: Ambientes de Execução Confiáveis (TEEs)

**Série:** [Do Zero ao Conhecimento Zero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Um Ambiente de Execução Confiável (TEE) é uma área protegida de um processador onde o código pode operar sobre dados que o restante da máquina, incluindo seu proprietário e o sistema operacional, não consegue ler. Algumas blockchains usam TEEs para obter privacidade. Zcash não usa: ela depende de provas de conhecimento zero. Esta página explica como os TEEs funcionam, onde as blockchains os utilizam e quais são as contrapartidas.

## Por que blockchains e TEEs são combinados

As duas tecnologias têm pontos fortes opostos:

| | Blockchain | TEE |
|---|---|---|
| Disponibilidade e persistência do estado | Sim | Não: um enclave não mantém estado próprio |
| Verificação pública de todo o estado | Sim | Não |
| Computação privada e intensiva | Limitada | Sim |

Um projeto que as combina pode executar computação privada dentro de enclaves, enquanto a cadeia mantém o estado e o registro público.

## Como funciona um TEE

- **Enclave.** O código e os dados dentro do enclave são criptografados na memória e descriptografados apenas dentro do processador.
- **Atestação remota.** O enclave pode provar a uma parte remota que é hardware seguro genuíno, que o aplicativo esperado está em execução e que não foi adulterado. A atestação depende de chaves privadas mantidas pelo hardware, que não podem ser lidas de fora.
- **Selagem de dados.** Como um enclave não tem armazenamento persistente, ele criptografa os dados com uma chave derivada da CPU antes de armazená-los fora do enclave. Apenas o mesmo sistema pode desselá-los.

## Exemplos em blockchains

A **Secret Network** é uma cadeia baseada no SDK Cosmos cujos validadores executam enclaves SGX Intel. As transações são processadas dentro dos enclaves e os dados são descriptografados apenas ali, permitindo que os contratos operem sobre entradas, saídas e estado criptografados. Uma semente de criptografia de consenso é mantida dentro do TEE de cada validador, e os contratos usam chaves de criptografia exclusivas.

A **Oasis Network** oferece contratos inteligentes confidenciais por meio do Sapphire ParaTime. Os dados criptografados entram no TEE junto com o contrato, são descriptografados e processados ali e voltam a ser criptografados antes de sair.

## TEEs e chaves de validadores

Os validadores Proof-of-stake precisam manter suas chaves de assinatura em segredo, permanecer online e evitar assinar mensagens conflitantes, o que pode levar a slashing. Um TEE pode guardar e usar essas chaves sem expô-las em texto simples, o que é um dos motivos pelos quais os TEEs aparecem em projetos de proof-of-stake.

## Limitações e riscos

A privacidade que depende de um TEE depende da confiança no fabricante do chip e no hardware. Essa confiança já foi posta à prova:

- **Canais laterais e ataques físicos.** Pesquisadores extraíram segredos de TEEs repetidamente. Em outubro de 2025, o ataque *TEE.Fail* mostrou que, com um dispositivo personalizado instalado entre o processador e a memória DDR5, um invasor com acesso físico poderia extrair chaves de SGX e TDX Intel e do AMD SEV-SNP. Chaves de atestação extraídas podem permitir que um invasor se passe por hardware seguro genuíno. Consulte [A reportagem do Hacker News](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html).
- **Posição do fabricante.** Intel e a AMD afirmaram que ataques físicos estão fora do escopo da proteção oferecida por esses produtos. Os pesquisadores não relataram evidências de uso real do ataque.
- **O que isso significa.** Um TEE oferece mais proteção contra invasores remotos. Um operador de nó com acesso físico à máquina representa um modelo de ameaça diferente.

## Comparação com Zcash

| | Privacidade baseada em TEE | Pools protegidos por Zcash |
|---|---|---|
| De onde vem a privacidade | Isolamento de hardware | Provas de conhecimento zero |
| Em que é preciso confiar | No fabricante do chip, na atestação e na segurança física dos nós | Na criptografia e na implementação do protocolo |
| Dados visíveis para os validadores | Descriptografados dentro dos enclaves | Indisponíveis: os validadores verificam apenas provas |
| Se o hardware for comprometido | Os dados podem ser expostos | Não se aplica |

Em Zcash, as transações protegidas são transmitidas e verificadas publicamente, e a prova não revela nada além da validade. Zcash Os Ativos Protegidos seguem o mesmo modelo.

## Zcash e proof-of-stake

As pesquisas de Zcash sobre proof-of-stake produziram [Ligação cruzada](/zcash-tech/crosslink-protocol), um protocolo híbrido proposto que adiciona uma camada de finalidade de proof-of-stake à cadeia de proof-of-work de Zcash. Consulte essa página para ver o projeto e seu status.

## Leitura complementar

- [Protocolo Crosslink](/zcash-tech/crosslink-protocol)
- [The Hacker News: ataque de canal lateral TEE.Fail](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)
- [Do Zero ao Conhecimento Zero](/zero-to-zero-knowledge/zero-to-zero-knowledge): a série completa