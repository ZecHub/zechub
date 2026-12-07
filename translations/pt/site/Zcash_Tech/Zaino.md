<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zaino Indexador

## TL;DR

* **Zebra** valida a cadeia Zcash.
* **Zaino** indexa os dados da cadeia de Zebra e disponibiliza APIs voltadas para clientes.
* **Zallet** é o componente de carteira na pilha Z3. Na configuração padrão do Z3, Zallet se comunica diretamente com Zebra e não precisa do serviço independente Zaino.
* O serviço independente Zaino é útil quando os operadores precisam de um endpoint gRPC compatível com lightwalletd, um proxy JSON-RPC ou uma infraestrutura para carteiras leves, exploradores, torneiras e serviços semelhantes.
* Zaino adicionou suporte a Ironwood (NU6.3) na versão 0.6.0. NU7 não é mencionado nas notas de lançamento, então confira a versão mais recente antes de executá-lo.

## Explicação principal

Zaino é um indexador Rust para a blockchain Zcash. Ele lê dados da cadeia de um nó completo Zebra. Ele fornece os dados necessários para carteiras, exploradores, torneiras e outros serviços, sem tornar Zebra responsável por todos os índices voltados para clientes.

### O que Zaino faz

Zaino fica entre Zebra e o software cliente. Zebra é o nó de consenso: ele baixa, verifica e acompanha a blockchain Zcash. Zaino usa Zebra como fonte dos dados da cadeia e, em seguida, prepara visualizações indexadas que os aplicativos cliente podem consultar com eficiência.

Essa separação mantém claras as funções:

| Componente | Função |
|:--|:--|
| Zebra | Nó completo e validador |
| Zaino | Indexador e serviço de API voltado para clientes |
| Zallet | Serviço de carteira |
| lightwalletd | Servidor de carteira leve mais antigo que Zaino foi projetado para substituir ou complementar |

Zaino oferece funcionalidades para clientes leves, clientes completos ou carteiras e exploradores de blocos. Ele dá acesso à cadeia finalizada, à melhor cadeia não finalizada e aos dados da mempool mantidos por Zebra.

### Como se encaixa na Zcash Stack atual

A pilha Z3 atual é construída em torno de Zebra, Zallet e Zaino opcional.

Na implantação padrão do Z3, Zebra e Zallet são executados juntos. Zallet incorpora as bibliotecas de indexação de Zaino e se conecta ao JSON-RPC de Zebra, portanto, um operador que executa apenas uma pilha de carteira local não precisa do serviço independente Zaino. Consulte [Pilha Z3](/zcash-tech/z3-stack) e [Zallet](/zcash-tech/zallet).

Zaino é adicionado quando o operador quer atender clientes externos. No Z3, ele é executado por trás do perfil Compose `indexer` e adiciona:

* um endpoint gRPC compatível com lightwalletd para clientes de carteira leve
* um proxy JSON-RPC para exploradores, torneiras e back-ends de serviços
* um banco de dados do indexador separado do estado da cadeia de Zebra

Isso torna Zaino especialmente relevante para back-ends de carteiras, operadores de infraestrutura pública, exploradores, torneiras e desenvolvedores que testam serviços que precisam de dados de cadeia Zcash indexados.

### Situação das versões

A equipe Zaino publica anúncios de lançamento no [Fórum da Comunidade Zcash](https://forum.zcashcommunity.com/t/zainod-release-announcements/55845). Os anúncios relevantes para atualizações da rede são:

| Versão | Data | Alteração relevante |
|---|---|---|
| 0.4.0 | June 18, 2026 | Suporte a NU6.2, anunciado como paridade completa com lightwalletd |
| 0.6.0 | July 13, 2026 | Suporte completo a Ironwood (NU6.3), desenvolvido com base em Zebra 6.0.0. Os operadores precisavam atualizar antes do bloco 3,428,143 |
| 0.8.0 | August 14, 2026 | Atualização da mempool com mitigações de vulnerabilidades |

Nenhum dos anúncios menciona NU7. Confira a versão mais recente em GitHub antes de executar Zaino durante uma atualização da rede.
## Zaino e lightwalletd

[lightwalletd](/zcash-tech/lightwallet-nodes) é o servidor original de carteiras leves. Zaino é o caminho sucessor baseado em Rust para essa função. Seu objetivo é fornecer APIs compatíveis sempre que possível, para que carteiras e serviços possam migrar sem serem completamente reescritos de uma só vez.

Isso não significa que toda implantação de lightwalletd já tenha migrado para Zaino. Os operadores devem considerar Zaino como parte da pilha atual baseada em Zebra e consultar a documentação mais recente do projeto, as versões e os painéis de serviço antes de decidir o que executar.

## Visual / Analogia

Pense na blockchain Zcash como um enorme arquivo de páginas de um livro-razão.

Zebra é o arquivista. Ele recebe cada nova página, verifica se ela segue as regras e a arquiva no lugar correto.

Zaino é o balcão de referência em frente ao arquivo. Ele lê o que Zebra arquivou, cria catálogos para consultas rápidas e responde depressa aos visitantes. Carteiras leves, exploradores e torneiras chegam a esse balcão com perguntas como "o que há neste bloco?" ou "quais transações estão aguardando no mempool?". O balcão de referência nunca decide quais páginas são genuínas. Essa tarefa cabe ao arquivista.

Zallet, na configuração padrão do Z3, trabalha no mesmo prédio e vai direto ao arquivista. Ele não precisa do balcão de referência.

### Alguns diagramas que mostram como Zaino funciona

#### Zaino Arquitetura interna

![Arquitetura Interna do Zaino](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Zaino Arquitetura do serviço ativo

![Arquitetura do Serviço Zebra Live](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Zaino Arquitetura do sistema

![Arquitetura do Sistema Zaino](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## Análise aprofundada

### Observações para operadores

O caminho de implantação oficial mais simples é o repositório do Z3. O Z3 inclui Zaino como um serviço opcional:

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

Execute primeiro a configuração normal do Z3 e aguarde a sincronização de Zebra antes de iniciar serviços dependentes na mainnet ou testnet.

Zaino oferece dois tipos de serviços de rede. O serviço gRPC é a API voltada para carteiras leves. O serviço JSON-RPC destina-se a loopback ou redes privadas confiáveis, a menos que uma camada externa forneça proteção. Não exponha à internet pública um endpoint JSON-RPC sem autenticação ou criptografia.

## Erros comuns

**Tratar Zaino como um nó completo.** Zaino não é o validador. Zebra valida a cadeia; Zaino indexa dados de Zebra.

**Supor que toda implantação do Z3 precisa de um Zaino independente.** Zallet pode acessar Zebra diretamente na pilha padrão do Z3. Inicie Zaino quando precisar do serviço de indexação independente para clientes externos.

**Apresentar funcionalidades planejadas como se já estivessem implantadas.** O README de Zaino descreve o suporte a gRPC e JSON-RPC como seu escopo. Consulte as notas de versão e a documentação atuais antes de descrever uma funcionalidade como disponível.

**Expor JSON-RPC sem os devidos cuidados.** A interface JSON-RPC de Zaino destina-se a loopback ou redes privadas confiáveis, a menos que seja protegida por outra camada.
## Páginas relacionadas

- [Nós de carteira leve](/zcash-tech/lightwallet-nodes): os servidores aos quais as carteiras leves se conectam, lightwalletd e Zaino, e como alternar entre eles.
- [Zinder](/zcash-tech/zinder), outro indexador Rust, da Zcash Foundation (alfa)
- [Nó completo Zebra](/zcash-tech/zebra-full-node): de onde o nó Zaino lê os dados da cadeia.
- [Zallet](/zcash-tech/zallet): a carteira de nó completo na pilha Z3.
- [Pilha Z3](/zcash-tech/z3-stack): Zebra, Zallet e o indexador opcional Zaino, empacotados juntos.
- [Benchmark de Indexadores: Zaino vs. Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer): uma comparação reproduzível de dois indexadores de lightwallet.
- [Nós completos](/zcash-tech/full-nodes): uma visão geral do software de nó completo Zcash.
- [Sincronização da carteira Zcash](/zcash-tech/zcash-wallet-syncing): por que carteiras protegidas precisam de um processo de sincronização.

### Recursos

* [Repositório do Zaino no GitHub](https://github.com/zingolabs/zaino)
* [Versões do Zaino](https://github.com/zingolabs/zaino/releases)
* [Documentação gerada pelo Zaino](https://zingolabs.github.io/zaino/)
* [Repositório de implantação do Z3](https://github.com/ZcashFoundation/z3)
* [Documentação do Zebra](https://zebra.zfnd.org/)
* [Discussão sobre o financiamento e o projeto Zaino](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**Última atualização:** novembro de 2026