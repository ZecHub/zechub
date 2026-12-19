<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU5.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU5

NU5 entrou em operação na mainnet de Zcash no bloco 1,687,104 (May 31, 2022 UTC).

> **Registro histórico.** Esta página descreve NU5 como era quando foi ativado em May 31, 2022. Atualizações posteriores da rede podem ter alterado essas regras. Para ver o estado atual, consulte [Atualizações da rede](/start-here/network-upgrades).

NU5 (Network Upgrade 5) é a sexta Zcash [atualização da rede](../start-here/network-upgrades), implementada por [ZIP 252](https://zips.z.cash/zip-0252). É uma grande atualização criptográfica. Ela introduziu o protocolo de pagamentos protegidos Orchard, baseado no sistema de provas Halo 2, além dos Endereços Unificados e de um novo formato de transação versão 5. NU5 foi incluído na versão v5.0.0 de zcashd, da Electric Coin Company. zcashd foi descontinuado desde então; consulte [Nós completos](/zcash-tech/full-nodes).

## Visão geral

| | |
|---|---|
| **Ativação** | Bloco 1,687,104 da mainnet, May 31, 2022 (UTC) |
| **Também chamado de** | Network Upgrade 5, a sexta atualização de rede de Zcash |
| **Implementado por** | [ZIP 252](https://zips.z.cash/zip-0252), incluído na versão 5.0.0 de zcashd |
| **ID do ramo de consenso** | c2d6d0b4 |
| **Principais mudanças** | Pool Orchard em Halo 2 ([ZIP 224](https://zips.z.cash/zip-0224)), Endereços Unificados ([ZIP 316](https://zips.z.cash/zip-0316)), transações versão 5 ([ZIP 225](https://zips.z.cash/zip-0225)) |
| **Configuração confiável** | Nenhuma para Orchard |
| **Desde Ironwood** | Orchard permite somente gastos (NU6.3, July 28, 2026) |

## Por que isso importa

Um pool protegido só é tão confiável quanto a configuração que o criou. Os dois primeiros pools protegidos de Zcash, Sprout e Sapling, precisaram cada um de uma cerimônia única de configuração confiável para gerar seus parâmetros secretos. Se esses parâmetros tivessem sido guardados em vez de destruídos, alguém poderia ter emitido ZEC falsificados sem que ninguém percebesse. O pool Orchard de NU5 elimina essa preocupação usando o sistema de provas Halo 2, que não precisa de tal cerimônia.

## A configuração confiável

[Orchard](../zcash-tech/orchard) é o protocolo protegido introduzido por NU5, definido em [ZIP 224](https://zips.z.cash/zip-0224). Ele é baseado no sistema de provas Halo 2, que usa uma técnica chamada aritmetização do tipo PLONK, no ciclo de curvas Pallas e Vesta. A vantagem prática é simples: Halo 2 não precisa de uma configuração confiável nem de uma string de referência estruturada, portanto não há parâmetros secretos que possam ser usados indevidamente.

Sprout e Sapling dependiam de uma configuração confiável. Um grupo de pessoas realizou uma cerimônia para construir os parâmetros de cada pool, e todos precisavam confiar que pelo menos uma delas havia destruído sua parte do segredo. Orchard elimina essa suposição. Os pools mais antigos continuam existindo após NU5, então a garantia de não exigir configuração se aplica aos fundos que você mantém no pool Orchard.

![Antes da NU5, Sprout e Sapling precisavam de uma cerimônia de configuração confiável. Após a NU5, o pool Orchard usa o sistema Halo 2 e não precisa de configuração confiável.](/content-images/nu5-trusted-setup-5447dbe3f2.webp)
## O que NU5 mudou

NU5 reúne várias mudanças de consenso, todas ativadas juntas no bloco 1,687,104.

1. Adicionou o pool protegido por Orchard (ZIP 224), o protocolo baseado em Halo 2 descrito acima.
2. Adicionou o formato de transação versão 5 (ZIP 225), um layout reestruturado com regiões separadas para dados transparentes, de Sapling e de Orchard. Os campos de Sprout foram removidos, e o formato mais antigo, versão 4, continuou válido após a ativação.
3. Introduziu os Endereços Unificados e as chaves de visualização unificadas (ZIP 316), abordados na próxima seção.
4. Adotou a não maleabilidade do identificador de transação (ZIP 244), uma nova forma de calcular o ID de uma transação que separa o que ela faz das provas e assinaturas que a autorizam.
5. Adotou codificações canônicas de pontos Jubjub (ZIP 216) para remover codificações não padronizadas e tornar mais rigorosas as regras sobre o que conta como uma transação válida.
6. Habilitou a retransmissão de transações versão 5 pela rede ponto a ponto (ZIP 239).

NU5 também atualizou vários ZIPs existentes (32, 203, 209, 212, 213, 221 e 401) para que levassem em conta o novo pool de Orchard.

## Endereços Unificados

Antes de NU5, cada pool tinha seu próprio tipo de endereço, e o remetente precisava saber qual tipo você queria. Os Endereços Unificados, definidos em [ZIP 316](https://zips.z.cash/zip-0316), mudam isso. Um único Endereço Unificado pode agrupar receptores de mais de um pool, então a carteira do remetente simplesmente escolhe o melhor que ela aceita.

![Um endereço unificado reúne receptores de vários pools: um receptor transparente, um receptor Sapling e um novo receptor Orchard](/content-images/nu5-unified-address-6e2c84f66e.webp)

As chaves de visualização unificadas funcionam da mesma forma para a visualização. Elas oferecem visibilidade somente de leitura nos pools abrangidos por um endereço. Para saber mais, consulte a página [Chaves de visualização](../zcash-tech/viewing-keys).

## Onde NU5 se encaixa

NU5 veio depois das atualizações anteriores de Zcash: Overwinter, Sapling, Blossom, Heartwood e Canopy. Foi ativado na rede principal em 31 de maio de 2022. O ciclo de curvas de Orchard foi escolhido porque oferece suporte à recursão, que serve de base para trabalhos posteriores de escalabilidade. NU5 é o predecessor direto da linha de atualizações NU6 e NU6.x, que se baseou no pool de Orchard e posteriormente aplicou correções a ele.

## Explicação Principal

O problema da configuração confiável: Sprout (2016) e Sapling (2018) exigiram, cada um, uma cerimônia única para gerar parâmetros secretos, e a segurança dependia de pelo menos um participante destruir seu fragmento. Se todos os participantes tivessem guardado secretamente uma cópia, teria sido possível criar ZEC falsos. Orchard elimina completamente essa premissa: Halo 2 não usa configuração confiável nem cadeia de referência estruturada, portanto não há segredo que possa ser usado indevidamente.

NU5 reuniu várias mudanças de consenso, ativadas em conjunto: o pool de Orchard (ZIP 224), o formato de transação versão 5 (ZIP 225), os Endereços Unificados (ZIP 316), a não maleabilidade do ID da transação (ZIP 244), as codificações canônicas de pontos Jubjub (ZIP 216) e a retransmissão ponto a ponto de transações v5 (ZIP 239). Também atualizou os ZIPs 32, 203, 209, 212, 213, 221 e 401 para levar em conta o novo pool.
## Analogia visual

Os pools mais antigos são como cofres cuja combinação foi gerada em uma cerimônia coletiva realizada uma única vez — você confia que cada participante destruiu sua cópia. Orchard é um cofre cuja fechadura se verifica novamente a cada uso: não há cerimônia, segredo mestre nem nada que pudesse ter sido guardado. Os endereços unificados são um cartão de visita que lista todas as entradas — transparente, Sapling, Orchard — e o visitante escolhe a porta que realmente consegue abrir.

## Análise aprofundada

Halo 2 usa aritmetização do tipo PLONK nas curvas Pallas e Vesta — duas curvas amigáveis a pareamentos que se complementam, possibilitando a recursão: provas que verificam outras provas. Essa recursão é a base sobre a qual se apoia o trabalho posterior de escalabilidade de Zcash. O layout de transação v5 separa as regiões transparente, Sapling e Orchard e elimina os campos Sprout; o formato antigo da versão 4 continuou válido após a ativação. ZIP 244 recalcula o ID da transação com base no que ela faz, e não nas provas e assinaturas que a autorizam, eliminando vetores de maleabilidade.

## Erros comuns

- **Achar que NU5 eliminou a configuração confiável para todos os pools.** Apenas Orchard não exige cerimônia; os parâmetros de Sapling ainda existem, portanto a garantia de ausência de configuração se aplica aos fundos mantidos em Orchard.
- **Supor que endereços ou carteiras antigos deixaram de funcionar.** NU5 adicionou opções; os tipos de endereço por pool e o formato de transação v4 continuaram válidos.
- **Confundir Orchard com Halo 2.** Orchard é o protocolo/pool protegido; Halo 2 é o sistema de provas que ele usa.
- **Tratar os endereços unificados como o único tipo de endereço.** Eles são um formato adicional que você pode adotar quando sua carteira oferece suporte.
- **Acreditar que NU5 alterou a emissão ou a privacidade existente.** Ele adicionou um pool e formatos; ZEC existente e sua privacidade permaneceram intactos.


## O que aconteceu com Orchard mais tarde

Orchard funcionou por quatro anos antes que uma falha viesse à tona. No fim de maio de 2026, o pesquisador Taylor Hornby encontrou um bug de soundness no circuito Orchard: uma restrição ausente em um gadget (CVE-2026-54496), que estava lá desde NU5. Não há evidências de que tenha sido explorado.

1. **2 de junho de 2026:** um soft fork de emergência pausou as transações de Orchard.
2. **3 de junho de 2026:** [NU6.2](/zcash-tech/nu6-2) corrigiu o circuito e reativou Orchard.
3. **28 de julho de 2026:** [Ironwood (NU6.3)](/zcash-tech/ironwood) adicionou um novo pool protegido. Orchard passou a permitir somente gastos: o valor pode sair dele, mas nenhum valor novo pode entrar.

Os endereços unificados continuam funcionando, porque Ironwood usa a mesma estrutura de receptor que Orchard. A página [Halo](/zcash-tech/halo) aborda o bug em mais detalhes.
## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Atualização de rede (NU) | Uma mudança coordenada nas regras de consenso do Zcash, ativada em uma altura de bloco definida |
| Orchard | O pool protegido que NU5 introduziu, baseado no sistema de provas Halo 2 |
| Halo 2 | O sistema de provas por trás de Orchard, que não precisa de uma configuração confiável |
| Configuração confiável | Uma cerimônia única que gera os parâmetros secretos de um pool e em que é preciso confiar que eles serão destruídos |
| Endereço unificado | Um único endereço que pode agrupar receptores de mais de um pool (ZIP 316) |
| Identificador de ramificação do consenso | Um identificador que indica a qual conjunto de regras uma transação pertence |

## Perguntas comuns

<FaqItem q="Does NU5 change my ZEC or my privacy?">

Não. NU5 adicionou um novo pool protegido e um novo formato de endereço. Seu ZEC existente não é afetado, e sua privacidade não é reduzida. Na época, transferir fundos para Orchard dava acesso a um pool que não precisa de uma configuração confiável. Orchard não aceita mais novos valores desde Ironwood (NU6.3), então os novos fundos protegidos vão para o pool Ironwood.

</FaqItem>

<FaqItem q="What is Orchard?">

Orchard é o protocolo protegido de Zcash, introduzido por NU5. Ele funciona com o sistema de provas Halo 2, por isso não precisa de uma cerimônia de configuração confiável.

</FaqItem>

<FaqItem q="Do I have to do anything?">

Não. Uma carteira compatível cuida de NU5 para você. Você pode continuar usando endereços mais antigos e começar a usar endereços unificados quando sua carteira os oferecer.

</FaqItem>

<FaqItem q="What is a Unified Address?">

Um único endereço que pode conter receptores de mais de um pool. A carteira do remetente escolhe o pool compatível, então você não precisa fornecer um endereço diferente para cada tipo.

</FaqItem>

<FaqItem q="Does NU5 remove the trusted setup from my older funds?">

Não retroativamente. Orchard não precisa de uma configuração confiável, mas os parâmetros anteriores do pool Sapling ainda existem depois de NU5. A garantia de que não há configuração se aplica aos fundos mantidos no pool Orchard.

</FaqItem>

<FaqItem q="Did the old transaction format stop working?">

Não, na época. NU5 adicionou o formato da versão 5, e o formato anterior da versão 4 continuou válido após a ativação. NU7 tornou inválidas as transações da versão 4 quando foi ativado em 6 de novembro de 2026 ([ZIP 259](https://zips.z.cash/zip-0259), que implanta ZIP 2003).

</FaqItem>

## Teste sua compreensão

**Sprout e Sapling precisaram de uma cerimônia de configuração confiável. O que o pool Orchard de NU5 mudou em relação a isso, e por que isso importa?**

Orchard é baseado no sistema de provas Halo 2, que não precisa de uma configuração confiável nem de uma string de referência estruturada. Isso elimina o risco de que parâmetros secretos remanescentes pudessem ser usados para falsificar ZEC. A garantia se aplica aos fundos mantidos no pool Orchard. Os parâmetros anteriores de Sapling ainda existem depois de NU5.
## Recursos

- [ZIP 252: Implantação da atualização da rede NU5](https://zips.z.cash/zip-0252)
- [ZIP 224: Protocolo Blindado do Orchard](https://zips.z.cash/zip-0224)
- [ZIP 225: Formato de transação da versão 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Endereços Unificados e Chaves de Visualização Unificadas](https://zips.z.cash/zip-0316)
- [Atualização da Rede 5](https://z.cash/upgrade/nu5/)
- [Electric Coin Company: lançamento do zcashd 5.0.0](https://electriccoin.co/blog/new-release-5-0-0/)

## Veja também

- [Atualizações da Rede Zcash](../start-here/network-upgrades)
- [Pools blindados](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Chaves de visualização](../zcash-tech/viewing-keys)
- [NU6.1](../zcash-tech/nu6-1)

## Páginas relacionadas

- [Orchard](./Orchard.md) — como funciona o protocolo protegido introduzido por NU5
- [Halo](./Halo.md) — o sistema de prova sem configuração confiável por trás de Orchard
- [Endereços unificados](./Unified_Addresses.md) — uma análise aprofundada do endereçamento 316 de ZIP
- [Sapling](./Sapling.md) — o pool protegido anterior, ainda vinculado à sua cerimônia
- [NU6](./NU6.md) — a próxima atualização, baseada no pool Orchard
- [zk_SNARKS](./zk_SNARKS.md) — a tecnologia de conhecimento zero subjacente

---

Série: [Índice de atualizações da rede](../start-here/network-upgrades) · Anterior: [Canopy](../zcash-tech/canopy) · Próximo: [NU6](../zcash-tech/nu6)