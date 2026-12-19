<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Security.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Segurança pós-quântica no Zcash

## Resumo

- Computadores quânticos são um risco futuro porque poderiam quebrar parte da criptografia de chave pública usada pelas blockchains hoje.
- "Pós-quântico" significa criptografia que roda em computadores comuns, mas é projetada para resistir a ataques de futuros computadores quânticos.
- O Zcash não é totalmente pós-quântico hoje.
- O uso blindado do Zcash reduz a quantidade de dados públicos de transações que futuros atacantes podem estudar, mas o uso blindado não é o mesmo que resistência quântica total.
- O Zcash está se preparando por meio de pesquisas, ZIPs e propostas de atualização como o ZIP 2005, o Projeto Tachyon, a proposta de assinatura de curto prazo **Bonsai** para o pool transparente e o projeto de longo prazo **Epoch** para criptografia pós-quântica blindada.
- Uma migração pós-quântica segura precisa proteger fundos, privacidade, carteiras, corretoras e regras de consenso ao mesmo tempo.

Para saber o que o Ironwood mudou e ver o status datado de cada parte, consulte [O Zcash é pós-quântico?](/zcash-tech/is-zcash-post-quantum).

## O que é computação quântica?

Um computador normal armazena informações como bits. Cada bit é `0` ou `1`.

Um computador quântico usa bits quânticos, chamados qubits. Os qubits podem ser usados por algoritmos especiais que resolvem alguns problemas matemáticos muito mais rápido do que computadores normais.

Isso não significa que um computador quântico seja mais rápido em tudo. O risco é específico. Parte da criptografia depende de problemas matemáticos que são muito difíceis para computadores normais, mas muito mais fáceis para um computador quântico grande o suficiente.

Para as blockchains, o exemplo mais importante é a criptografia de chave pública. Chaves públicas e assinaturas são usadas para provar que um usuário tem permissão para gastar moedas.

## Por que isso importa para as blockchains

As blockchains usam criptografia para várias funções diferentes:

| Ferramenta criptográfica | O que faz | Impacto quântico |
| --- | --- | --- |
| Assinaturas digitais | Provam que o dono autorizou um gasto | Alto risco para sistemas comuns de curva elíptica |
| Funções hash | Constroem endereços, compromissos, árvores Merkle e desafios | Risco menor, mas as margens de segurança importam |
| Provas de conhecimento zero | Provam que transações blindadas são válidas sem revelar detalhes | Depende do sistema de provas e das suposições |
| Acordo de chaves | Ajuda as carteiras a criptografar os dados das notes para os destinatários | Precisa de revisão cuidadosa sob um modelo de ameaça quântica |

Um computador quântico suficientemente poderoso poderia ameaçar muitos esquemas de assinatura usados hoje, incluindo as assinaturas de curva elíptica. Isso importa porque a assinatura é o que permite à rede saber que uma transação foi autorizada pela chave correta.

As funções hash são diferentes. O algoritmo de Grover pode acelerar a busca por força bruta, mas não quebra as funções hash da mesma forma direta. Margens de segurança maiores podem ajudar.

## O que é criptografia pós-quântica?

Criptografia pós-quântica é a criptografia projetada para permanecer segura tanto contra computadores normais quanto contra futuros computadores quânticos.

Isso não significa que a criptografia usa um computador quântico. Significa que o sistema se baseia em problemas matemáticos difíceis diferentes.

Em 2024, o NIST publicou os primeiros padrões pós-quânticos finalizados:

- **ML-KEM** para estabelecimento de chaves
- **ML-DSA** para assinaturas digitais
- **SLH-DSA** para assinaturas digitais baseadas em hash

Esses padrões são um marco importante, mas uma blockchain não pode simplesmente trocar um algoritmo por outro da noite para o dia. Regras de consenso, carteiras, carteiras de hardware, tamanho das transações, taxas e privacidade, tudo isso precisa ser considerado.

## Como o risco quântico aparece on-chain

Uma forma simples de pensar sobre o risco é:

1. Um usuário cria um par de chaves.
2. A chave pública ou os dados da assinatura podem aparecer on-chain.
3. Um futuro atacante quântico pode conseguir usar esse material público para descobrir a chave privada.
4. Se os fundos ainda forem controlados por essa chave, eles podem estar em risco.

Blockchains transparentes expõem muitas informações por design. Endereços, valores e ligações entre transações são públicos. O material da chave pública também pode se tornar visível quando as moedas são gastas.

Esse é um dos motivos pelos quais reutilizar endereços é prejudicial. A reutilização dá aos observadores mais dados para conectar hoje e dá aos futuros atacantes mais material histórico para analisar.

## O que é diferente no Zcash?

O Zcash suporta transações transparentes e blindadas.

O uso transparente do Zcash funciona de forma mais parecida com o uso de uma blockchain pública no estilo do Bitcoin. Endereços, valores e relações entre transações são visíveis.

O uso blindado do Zcash é diferente. As transações blindadas usam provas de conhecimento zero para que a rede possa verificar que uma transação segue as regras sem revelar o remetente, o destinatário ou o valor.

Isso dá ao Zcash uma vantagem importante de privacidade:

- Menos dados de transações são publicados para todos verem.
- Os usuários evitam criar um grafo público de pagamentos quando permanecem no modo blindado.
- Futuros observadores têm menos histórico financeiro público para analisar.
- A divulgação seletiva pode acontecer por meio de chaves de visualização, em vez de registros públicos por padrão.

Mas o uso blindado do Zcash não é automaticamente pós-quântico. Os pools blindados ainda dependem de suposições criptográficas. Autorização de gastos, compromissos de notes, nulificadores, sistemas de provas, criptografia e chaves das carteiras, tudo isso precisa de revisão cuidadosa.

A versão curta:

> O uso blindado reduz a exposição pública, mas o Zcash ainda precisa de atualizações pós-quânticas deliberadas.

## Mapa de riscos do Zcash

| Área | Explicação para iniciantes | Preocupação pós-quântica |
| --- | --- | --- |
| Endereços transparentes | Endereços públicos e grafo público de transações | Riscos semelhantes aos de outras blockchains transparentes |
| Autorização de gastos | A prova de que um usuário tem permissão para gastar | Os esquemas de assinatura podem precisar de substituição ou migração |
| Notes blindadas | Registros privados de valor dentro dos pools blindados | Alguns componentes podem precisar de novas suposições ou ferramentas de recuperação |
| zk-SNARKs | Provas de que as transações blindadas são válidas | As suposições do sistema de provas precisam de revisão |
| Varredura das carteiras | Como as carteiras encontram e descriptografam as notes recebidas | O acordo de chaves e a criptografia das notes precisam de revisão |
| Migração | Mover fundos para uma criptografia mais segura | Deve evitar tanto a perda de fundos quanto vazamentos de privacidade |

## Como o Zcash está se preparando

### O Zcash tem um processo de atualização da rede

O Zcash já mudou sua criptografia antes. O Sapling tornou as transações blindadas mais fáceis de usar. O NU5 introduziu o Orchard, os Unified Addresses e o Halo 2.

Isso importa porque a preparação pós-quântica não é um patch de software de uma linha. Ela exige atualizações da rede coordenadas, mudanças nas carteiras, auditorias e tempo para os usuários migrarem.

As atualizações anteriores do Zcash mostram que o ecossistema tem experiência em migrar de criptografias mais antigas para designs mais novos.

### Halo e Orchard reduziram suposições antigas

O Halo 2 é usado pelo Orchard, o pool blindado moderno do Zcash. Uma melhoria importante é que o Halo eliminou a necessidade de uma configuração confiável para o sistema de provas do Orchard.

Isso não é a mesma coisa que segurança pós-quântica. Ainda assim, é relevante porque mostra que o Zcash consegue substituir grandes blocos de construção criptográficos quando há designs melhores disponíveis.

### O ZIP 2005 foca na recuperabilidade quântica

O ZIP 2005 tem o título "Orchard Quantum Recoverability". Ele propõe mudanças destinadas a ajudar os usuários do Orchard a recuperar ou migrar fundos caso ataques quânticos contra suposições antigas se tornem viáveis.

Recuperabilidade não é o mesmo que segurança pós-quântica total. É algo mais restrito, mas ainda útil:

- A segurança pós-quântica total tenta impedir que ataques quânticos funcionem.
- A recuperabilidade oferece aos usuários honestos um caminho melhor caso a criptografia antiga se torne insegura.

Para iniciantes, pense nisso como um plano de saída de emergência. Ele não substitui o prédio inteiro, mas ajuda as pessoas a sair da sala antiga com segurança se a fechadura antiga ficar fraca.

Ironwood (NU6.3) lançou notes recuperáveis por computação quântica como uma ponte. Isso oferece aos detentores da maioria das ZEC blindadas um caminho de recuperação caso as premissas sobre curvas elípticas se tornem inseguras, enquanto projetos pós-quânticos de longo prazo são desenvolvidos.

### Bonsai: Assinaturas pós-quânticas de NEAR prazo para o pool transparente

No início de dezembro de 2026, Zakura (o projeto de nó integral Zcash desenvolvido pelo Project Tachyon e Valar Group) apresentou **Bonsai**, um esquema de assinatura pós-quântica proposto especificamente para o pool transparente do Zcash.

Bonsai é uma variante segura de 160 bits da família SPHINCS de assinaturas baseadas em hash (identificador técnico ZPQ-SHA2-160). Ela foi projetada com base nas ideias do padrão SLH-DSA do NIST (FIPS 205), mas com parâmetros ajustados para uso em blockchain. As principais propriedades incluem:

- Tamanho da chave pública: 40 bytes
- Tamanho da assinatura: 7,812 bytes (aproximadamente metade do tamanho de alguns conjuntos de parâmetros padronizados comparáveis)
- Desempenho prático de assinatura em carteiras de hardware e dispositivos móveis
- Dois perfis: um perfil regular adequado para usuários comuns e carteiras de hardware (suportando cerca de milhões de assinaturas por chave) e um perfil de alto volume para corretoras, pools de mineração e serviços semelhantes

Zakura declarou o objetivo de lançar Bonsai para Zcash em algumas semanas. No dia do anúncio, foi relatado que havia amplo consenso entre engenheiros e criptógrafos de todo o ecossistema para implantar um esquema no estilo SPHINCS, como Bonsai, em dezembro de 2026.

**Observações importantes sobre o status**: Bonsai é atualmente uma proposta de pesquisa. No início de dezembro de 2026, ela ainda não tinha uma prova formal de segurança, uma revisão externa independente, ZIP nem uma altura de ativação. Mesmo após a implantação, quem tiver fundos em endereços transparentes precisará transferi-los por conta própria para novos endereços protegidos por Bonsai; a atualização não protege automaticamente as moedas transparentes existentes.

Bonsai aborda o risco do pool transparente (assinaturas de curva elíptica) em um prazo relativamente curto. Não abrange transações blindadas.

### Epoch: Criptografia pós-quântica de longo prazo para Zcash blindado

Em outubro de 2026, Shielded Labs anunciou **Epoch**, um projeto dedicado de pesquisa e engenharia para desenvolver criptografia pós-quântica pronta para produção e com alto nível de garantia para Zcash.

O objetivo de Epoch é preparar Zcash para o futuro diante da computação quântica, da IA cada vez mais capaz, de hackers sofisticados e de governos adversários. O projeto busca oferecer uma implementação criptográfica pronta para produção até o fim de 2027, que forneça pelo menos 128 bits de segurança para confidencialidade e solidez, dependa de premissas mínimas e bem compreendidas e inclua verificação formal. A intenção é complementar outros trabalhos (incluindo o Project Tachyon) e tornar em grande parte irrelevante a incerteza sobre os prazos da computação quântica para os fundos e a privacidade dos usuários de Zcash.

A equipe de criptografia da Epoch inclui Ulrich Haböck (criptógrafo-chefe), Luke Edwards e Suyash Bagad.

### O Projeto Tachyon mira melhorias maiores no protocolo

O Projeto Tachyon é uma proposta de atualização do Zcash focada em escala, sincronização e crescimento do estado. Seu site público diz que a proposta visa reduzir o tamanho das transações, diminuir o crescimento do estado dos validadores e obter privacidade pós-quântica total como efeito colateral.

Como o Tachyon é uma proposta, ele ainda depende de trabalho de engenharia, revisão e aprovação da comunidade antes da ativação. A melhor forma de entendê-lo é como parte da direção ativa de pesquisa e atualização do Zcash, e não como um recurso que os usuários já têm hoje.

### Pesquisas e padrões estão avançando

O mundo da criptografia em geral também está avançando. Os padrões pós-quânticos do NIST oferecem aos implementadores blocos de construção mais fortes para assinaturas e estabelecimento de chaves. Pesquisadores de conhecimento zero continuam estudando sistemas de provas capazes de resistir sob suposições quânticas.

O Zcash pode se beneficiar desse trabalho, mas ainda precisa adaptá-lo a uma blockchain que preserva a privacidade.

## Possíveis abordagens para atualizações futuras

### Autorização de gastos pós-quântica

O Zcash pode eventualmente precisar de uma autorização de gastos que não dependa de esquemas de assinatura vulneráveis a ataques quânticos.

Isso poderia usar assinaturas pós-quânticas, assinaturas híbridas ou outro design. Um design híbrido usa verificações clássicas e pós-quânticas durante um período de transição, para que o sistema não dependa de uma única suposição.

O desafio é o tamanho e o custo. As assinaturas pós-quânticas podem ser maiores do que as assinaturas atuais, o que afeta o tamanho das transações, a largura de banda, as taxas, as carteiras móveis e as carteiras de hardware.

Bonsai é um exemplo concreto de curto prazo dessa abordagem aplicada ao pool transparente: um esquema de assinatura baseado em hash, desenvolvido para permitir assinaturas práticas em carteiras de hardware e manter tamanhos razoáveis de assinatura on-chain.

### Novos formatos de endereço e de chave

Uma nova criptografia muitas vezes exige novas chaves e novos endereços. Os usuários precisariam de um caminho de migração claro dos formatos antigos para formatos mais seguros.

A migração deve ser simples nas carteiras. A maioria dos usuários não deveria precisar entender cada detalhe criptográfico para se manter segura.

### Migração que preserva a privacidade

A migração é especialmente delicada para o Zcash. Se muitos usuários moverem fundos de pools antigos para pools novos seguindo padrões óbvios, a própria migração poderia vazar informações.

Um bom plano de migração precisa proteger:

- Os fundos dos usuários
- A privacidade dos usuários
- A compatibilidade das carteiras
- O suporte das corretoras
- O suporte das carteiras de hardware
- A segurança do consenso da rede

### Revisão pós-quântica do sistema de provas

Substituir as assinaturas não é suficiente. O design blindado do Zcash também depende de provas de conhecimento zero e de compromissos.

O trabalho futuro pode precisar revisar ou substituir:

- As suposições do zk-SNARK
- Os compromissos polinomiais
- Os hashes de desafio Fiat-Shamir
- Os compromissos de notes
- A construção dos nulificadores
- As suposições da árvore Merkle
- A criptografia das notes e o comportamento das chaves de visualização

Alguns componentes podem ser aceitáveis com parâmetros ajustados. Outros podem precisar de novos designs. Projetos como Epoch estão focados nesses desafios de longo prazo relacionados a transações blindadas.

## Exemplos para iniciantes

### Exemplo 1: a fechadura antiga

Imagine um cofre com uma fechadura que é forte hoje. Uma nova ferramenta inventada no futuro talvez consiga abrir essa fechadura antiga rapidamente.

A criptografia pós-quântica é como substituir a fechadura por um design que não se espera que a nova ferramenta consiga quebrar.

Para uma blockchain, substituir a fechadura é difícil porque toda carteira, todo nó, toda corretora e todo dispositivo de hardware precisam entender o novo design.

### Exemplo 2: a caixa pública de recibos

Os dados de uma blockchain transparente são como colocar cada recibo em uma caixa pública para sempre. Mesmo que ninguém consiga ler todos os padrões hoje, ferramentas futuras podem descobrir mais depois.

O uso blindado do Zcash tenta evitar a publicação desses recibos desde o início. Isso ajuda a privacidade a longo prazo, mas a fechadura que protege o sistema blindado ainda precisa ser revisada para um futuro quântico.

### Exemplo 3: o plano de saída

A recuperabilidade é como planejar uma rota de fuga antes de haver um incêndio. Você espera não precisar dela, mas é muito mais seguro projetá-la cedo do que durante uma emergência.

O ZIP 2005 se encaixa nessa ideia para as notes do Orchard.

## O que os usuários podem fazer hoje

Os usuários não precisam entrar em pânico. Grandes computadores quânticos públicos capazes de quebrar a criptografia das blockchains em uso não estão disponíveis hoje.

Bons hábitos ainda ajudam:

- Prefira o uso blindado do Zcash sempre que possível.
- Evite reutilizar endereços.
- Mantenha suas carteiras atualizadas.
- Acompanhe os anúncios de atualizações da rede do Zcash.
- Fique atento a ZIPs e orientações das carteiras sobre recuperabilidade ou migração.
- Não presuma que a atividade transparente é privada.
- Não mova fundos com base em boatos; espere orientações claras de desenvolvedores do Zcash e equipes de carteiras confiáveis.

## Desafios

As atualizações pós-quânticas são difíceis para qualquer blockchain.

Os desafios comuns incluem:

- Chaves e assinaturas maiores
- Transações maiores
- Custos de verificação mais altos
- Maior uso de largura de banda
- Novas auditorias de segurança
- Suporte das carteiras de hardware
- Desempenho das carteiras móveis
- Integração com corretoras e serviços de custódia
- Vazamentos de privacidade durante a migração
- Acordo da comunidade sobre mudanças no consenso

Para o Zcash, a parte mais difícil não é apenas manter as moedas gastáveis. A parte difícil é manter as moedas gastáveis preservando a privacidade que torna o Zcash diferente.

## Resumo final

Computadores quânticos poderiam eventualmente ameaçar parte da criptografia usada pelas blockchains. A criptografia pós-quântica é a resposta de longo prazo, mas precisa ser implantada com cuidado.

Zcash ainda não é totalmente pós-quântico. No entanto, Zcash tem pontos fortes: as transações blindadas reduzem a exposição pública, a rede tem um histórico de atualizações criptográficas, e as pesquisas e propostas atuais — incluindo a recuperabilidade do ZIP 2005 / Ironwood, a proposta de assinatura transparente Bonsai, o Project Tachyon e o projeto Epoch — já visam riscos quânticos futuros.

Para iniciantes, a ideia principal é simples: a privacidade hoje reduz a exposição de dados no futuro, e atualizações cuidadosas podem ajudar o Zcash a avançar para uma segurança mais forte na era quântica sem sacrificar a usabilidade.

## Páginas relacionadas

- [O Zcash é pós-quântico?](/zcash-tech/is-zcash-post-quantum) - O que o Ironwood mudou, o que ainda está exposto e uma tabela de status datada
- [Pools blindados](/using-zcash/shielded-pools) - Como as transações blindadas do Zcash protegem os detalhes das transações
- [Halo](/zcash-tech/halo) - O sistema de provas do Zcash sem configuração confiável
- [ZKP e zk-SNARKs](/zcash-tech/zk-snarks) - Como as provas de conhecimento zero funcionam no Zcash
- [Chaves de visualização](/zcash-tech/viewing-keys) - Como a divulgação seletiva funciona no Zcash blindado
- [Ativos blindados do Zcash](/zcash-tech/zcash-shielded-assets) - Futuros ativos blindados e suporte a ativos privados

## Referências

- [NIST: Primeiros padrões de criptografia pós-quântica finalizados](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)
- [Projeto de criptografia pós-quântica do NIST](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [ZIP 2005: Orchard Recuperabilidade quântica](https://zips.z.cash/zip-2005)
- [Projeto Tachyon](https://tachyon.z.cash/)
- [Bonsai (Zakura proposta)](https://bonsai.zakura.com/)
- [Epoch: Criptografia à prova do futuro para Zcash (Shielded Labs)](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/)
- [Zcash Especificação do protocolo](https://zips.z.cash/protocol/protocol.pdf)
- [Halo Livro 2](https://zcash.github.io/halo2/)
