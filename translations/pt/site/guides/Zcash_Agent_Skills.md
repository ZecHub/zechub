<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Habilidades de agente: conhecimento atual do Zcash para agentes de programação com IA

[zcash-skills](https://github.com/zcashlabs/zcash-skills) é um conjunto de agent skills de código aberto publicado por [Zcash Labs](/zcash-organizations/zcash-labs). Uma skill é um arquivo `SKILL.md` que um agente de programação com IA lê antes de trabalhar em uma tarefa, acompanhado de notas de referência mais extensas. Este conjunto existe porque a maioria dos modelos aprendeu um Zcash mais antigo: nas palavras do próprio projeto, "`zcashd` está obsoleto, o pool Orchard foi encerrado em NU6.3 em favor de Ironwood, e a stack de desenvolvimento é Zakura + lightwalletd/Zaino + os crates `librustzcash`/`zakura-*`."

Esta página resume o que as skills abrangem, como instalá-las e até que ponto confiar nelas. Ela acompanha o repositório até o fim de novembro de 2026 (os dados das skills foram verificados pela última vez em 26 de novembro de 2026). O [README](https://github.com/zcashlabs/zcash-skills#readme) do projeto é a referência.

## Resumo

- **14 skills em dois grupos.** Oito gerais (carteiras, pagamentos, light clients, regras do protocolo, o nó Zakura, o SDK zcash.js, migração Sprout e um roteador que escolhe a skill certa) e seis para trabalhar dentro da stack Regtest [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura).
- **Instale a pasta inteira.** As skills fazem referência umas às outras, então copiar apenas algumas interrompe o roteamento.
- **Os fatos são acompanhados em uma única tabela.** Afirmações sensíveis a versões e datas ficam em [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md), e um verificador, junto com uma rotina noturna, sinaliza trechos das skills que estejam em desacordo com ela.
- **Confira as datas antes de confiar nas informações.** O repositório das skills verificou os fatos pela última vez em 26 de novembro de 2026 e agora registra corretamente que NU7 está ativo. NU7 foi ativado na Mainnet no bloco 3.543.405 em 6 de novembro de 2026 (veja [NU7](/zcash-tech/nu7)). As tags de imagem e versões de pacotes ainda podem mudar; confira novamente tudo que estiver relacionado a altura ou versão.
- **Licença MIT.** O branch padrão é `add-initial-skills`, não `main`.

## As skills

| Skill | O que abrange |
|:--|:--|
| `zcash` | O ponto de partida quando uma tarefa envolve carteira, pagamento, light client, nó ou protocolo, ou quando não está claro qual camada é responsável por ela |
| `zcash-wallet` | Contas, seeds, chaves, chaves de visualização, Unified Addresses, seleção de receiver e solicitações de pagamento ZIP 321 |
| `zcash-payments` | Criar, assinar, enviar, tentar novamente e acompanhar pagamentos: seleção de entradas, taxas ZIP 317, memorandos, expiração e confirmação |
| `zcash-light-client` | Sincronização de compact-blocks, birthdays, descoberta de note, árvores de compromissos, reorganizações e recuperação de carteira com lightwalletd ou Zaino |
| `zcash-protocol` | Regras de consenso, ativação de atualizações da rede, formatos de transação (v5/v6), verificação de provas e validação de nós |
| `zcashjs` | O SDK [`@zcashlabs/zcash.js`](/guides/zcash-js) em Node.js e nos navegadores: consultas à chain, carteiras locais, envio, proteção de fundos e assinatura PCZT |
| `zakura` | Executar ou integrar o nó integral [Zakura](/zcash-tech/zakura-node): modo de compatibilidade zcashd, pruning e snapshots, Regtest e sua stack P2P v2 experimental |
| `sprout-rescue` | Migrar fundos Sprout antigos com a ferramenta de migração de zcashd (`z_setmigration`, `z_getmigrationstatus`) e a compensação de expor dados transparentes (veja [Sprout](/zcash-tech/sprout)) |
| `ths` e cinco skills `ths-*` | Alterações dentro do repositório Thus Spoke Zakura: o launcher `ths`, o servidor de carteira, o painel, a verificação de Docker em tempo real e os lançamentos |

As skills `zcash-*` foram escritas para funcionar com qualquer nó ou biblioteca que um projeto use. As skills `ths-*` descrevem um único repositório, e o projeto orienta os agentes a confirmar o comportamento com o `AGENTS.md` e o código-fonte do próprio repositório.

Cada skill apresenta regras que um agente costuma aplicar incorretamente. Alguns exemplos das skills gerais: mantenha os valores em zatoshis inteiros e formate ZEC apenas para exibição; trate um envio que atingiu o tempo limite como um resultado desconhecido que precisa ser reconciliado, e não como uma falha para tentar novamente às cegas; uma solicitação ZIP 321 com um parâmetro `req-` desconhecido é inválida por completo; a taxa convencional da ZIP 317 é uma política da carteira, não uma regra de consenso.

## Instalação

Clone o repositório e copie a pasta `skills/` inteira para o diretório de skills do seu agente. O README indica dois destinos:

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

Se o agente lê URLs, aponte-o para [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md). Esse arquivo raiz encaminha para as skills individuais; é um ponto de entrada, não uma skill por si só. O mesmo conjunto de skills pode ser consultado em [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/).

Para experimentar as skills com uma stack real, execute [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura), o ambiente Regtest descartável (nó, servidor light wallet, painel, faucet e carteira de desenvolvimento) em torno do qual várias skills foram escritas. O guia ZecHub do [Thus Spoke Zakura em Akash](/guides/thus-spoke-zakura-akash) mostra uma forma de hospedá-lo.

## Como os fatos são mantidos atualizados

Afirmações que ficam desatualizadas, como alturas de atualização, IDs de branch, tags de imagem e versões de pacotes, são mantidas em uma única tabela, `docs/versioned-facts.md`, cada uma com um valor, uma data de "verificação" e uma fonte. `python3 docs/check-facts.py` informa se algum trecho das skills contradiz a tabela, e `--upstream` também compara a tabela com as fontes upstream citadas nela. Uma rotina noturna de detecção de divergências falha quando encontra qualquer um desses tipos de incompatibilidade. Desde 5 de novembro de 2026, o verificador aceita fontes GitHub apenas de organizações oficiais Zcash.

Isso detecta trechos das skills que contradizem a tabela, mas não detecta quando a própria tabela fica desatualizada em relação à rede. O repositório das skills verificou os fatos pela última vez em 26 de novembro de 2026 e agora registra que NU7 está ativo na Mainnet. Versões anteriores da tabela ainda descreviam NU7 como um rascunho e fixavam a imagem do nó Thus Spoke Zakura na versão `zakuracore/zakura:1.7.0` (Zakura lançou desde então a versão 1.8.x). Confira tudo que estiver relacionado a altura, versão ou atualização nas páginas [NU7](/zcash-tech/nu7), [Zakura Node](/zcash-tech/zakura-node) e [Atualizações da rede](/start-here/network-upgrades) ou nos ZIPs antes de agir com base nessas informações.

## Avaliações

O repositório inclui [avaliações de agentes](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md), separadas do verificador de fatos. Há três tarefas de investigação de fontes sobre Thus Spoke Zakura, cada uma com quatro critérios de revisão, e dezessete solicitações de roteamento (dez que devem selecionar uma skill específica e sete casos próximos que não devem selecioná-la). Cada tarefa é executada duas vezes com a mesma fonte fixada: uma vez com as skills candidatas e outra sem elas, em sessões `codex exec` novas, somente para leitura, com as mesmas configurações de modelo. O README chama isso de "um teste de ablação com carregamento explícito de skills, não um teste de invocação automática nativa": ele mede se as skills ajudam quando carregadas, não se um agente as encontra por conta própria.

## Limitações

- **São orientações, não uma especificação.** A [especificação do protocolo](https://zips.z.cash/protocol/protocol.pdf) e os [ZIPs](https://zips.z.cash) continuam sendo a autoridade. O próprio `SKILL.md` raiz alerta os agentes de que um ZIP preliminar, uma convenção de carteira e uma regra de consenso têm pesos diferentes.
- **Retratam um momento específico.** Leia as datas de "verificação" na tabela de fatos. Uma skill correta para uma versão pode estar errada após a próxima atualização da rede.
- **São intencionalmente específicas.** Seis das quatorze skills são específicas do Thus Spoke Zakura. Projetos desenvolvidos com Zebra, Zallet ou os SDKs para dispositivos móveis recebem apenas as skills gerais.

## Histórico

As skills `zcash-*` e `ths-*` tiveram como base [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills) e foram atualizadas com base no código-fonte atual do Thus Spoke Zakura. Zcash Labs criou o repositório em 30 de setembro de 2026, adicionou as skills `zcashjs` e `sprout-rescue` em outubro e tem uma solicitação de pull request aberta para uma skill de explorador ShieldedScan.

## Páginas relacionadas

- [Zcash Labs](/zcash-organizations/zcash-labs): a organização por trás das skills, zcash.js e Thus Spoke Zakura.
- [Zcash Guia do desenvolvedor JS](/guides/zcash-js): o SDK abordado pela skill `zcashjs`.
- [Thus Spoke Zakura no Akash](/guides/thus-spoke-zakura-akash): hospedagem da stack Regtest descrita pelas skills `ths-*`.
- [Zakura Node](/zcash-tech/zakura-node): o nó integral abordado pela skill `zakura`.
- [Recursos para desenvolvedores](/start-here/developer-resources): o panorama mais amplo das ferramentas para desenvolvedores Zcash.

## Recursos

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (repositório)
- [Índice de skills](https://zcashlabs.github.io/zcash-skills/)
- [Tabela de fatos por versão](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [Avaliações de agentes](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**Última atualização:** nov 2026
