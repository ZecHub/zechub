# Zcash Visão geral do financiamento e da governança

O modelo de financiamento on-chain do Zcash, a mecânica da recompensa por bloco e os papéis das principais organizações

## 1. Como funcionam as recompensas por bloco do Zcash

O Zcash é uma criptomoeda de prova de trabalho. Cada bloco minerado distribui seu **subsídio do bloco** (o ZEC recém-criado) mais as taxas de transação, de acordo com um conjunto fixo de regras do protocolo estabelecido por atualizações da rede.

### Modelo atual (desde NU8, 17 de dezembro de 2026, bloco 3.685.000)

O novo ZEC de cada bloco é dividido da seguinte forma:

| Destinatário | Parcela | O que financia |
|--|--|--|
| Mineradores | 80% | Recompensa direta do bloco aos mineradores |
| Fundo bloqueado para desenvolvimento futuro e defesa jurídica | 8% | Acumula recursos para desenvolvimento futuro e defesa jurídica. Ainda não há um mecanismo de desembolso definido ([ZIP 1018](https://zips.z.cash/zip-1018)). |
| Fundo controlado por detentores de moedas | 12% | Subsídios para o ecossistema de acordo com as regras de ZIP 1016. Continua até o terceiro halving. |

**Antes de NU6 (2020 a novembro de 2024):** 20% de cada subsídio do bloco era destinado a organizações de desenvolvimento.

- 7% → Electric Coin Company (ECC) / Projeto Bootstrap
- 5% → Zcash Foundation (ZF)
- 8% → Subsídios principais (agora Zcash Community Grants)

### Como o modelo de financiamento evoluiu

- **NU6 (novembro de 2024, [ZIP 1015](https://zips.z.cash/zip-1015)):** encerrou o fundo original e criou o fluxo de 8% para ZCG e o fluxo de 12% para o fundo bloqueado diferido.
- **NU6.1 (novembro de 2025, [ZIP 1016](https://zips.z.cash/zip-1016)):** transformou o fluxo de 12% no Fundo controlado por detentores de moedas, abastecido com os recursos do fundo bloqueado.
- **NU7 (novembro de 2026, [ZIP 214](https://zips.z.cash/zip-0214) rev 3):** alterou as duas alturas finais para o bloco 6.132.390 para levar em conta os blocos de 25 segundos e atualizou a lista de endereços de ZCG ([ZIP 2008](https://zips.z.cash/zip-2008)).
- **NU8 (17 de dezembro de 2026, bloco 3.685.000, [ZIP 1018](https://zips.z.cash/zip-1018)):** encerrou o fluxo de 8% de ZCG. A partir dessa altura e até o terceiro halving, os mesmos 8% passam a ser acumulados no Fundo bloqueado para desenvolvimento futuro e defesa jurídica. Também determina a remoção única de 50.000 ZEC de ZCG para o Mecanismo de sustentabilidade da rede.

O Fundo controlado por detentores de moedas, com 12%, continua sob ZIP 1016 até o bloco 6.132.390. Ainda não foi especificado como os recursos do novo fundo bloqueado serão desembolsados; consulte [zips.z.cash](https://zips.z.cash) para saber o status atual de ZIP 1018.

## 2. As principais organizações e suas fontes de financiamento

**Electric Coin Company (ECC) / Projeto Bootstrap**  
![ECC](/content-images/image-2024-02-03-164918723-f59419848a.webp)  
- Criadores originais do Zcash (2016).  
- Historicamente, recebeu cerca de 7% do fundo de desenvolvimento até novembro de 2024.  
- Em janeiro de 2026, a equipe principal se demitiu e formou ZODL. ECC/Bootstrap não recebe mais financiamento do protocolo nem emprega a principal equipe de desenvolvimento.  
-> [Electric Coin Company](https://zechub.wiki/zcash-organizations/electric-coin-company)

**Laboratório de desenvolvimento aberto Zcash (ZODL)**  
![ZODL](/content-images/198608b2-9059-4cb7-aeb8-9354971376fd-d67c2d46f5.webp)  
- Formado em janeiro de 2026 pela antiga equipe de engenharia e produto de ECC.  
- Captou mais de US$ 25 milhões de investidores, incluindo a16z Crypto e Coinbase Ventures.  
- Continua o desenvolvimento do protocolo principal e mantém a carteira Zodl (anteriormente Zashi). Não recebe financiamento direto do protocolo on-chain.  
-> [ZODL](https://zechub.wiki/zcash-organizations/zodl) · [zodl.com](https://zodl.com/)

**Zcash Foundation (ZF)**  
![ZF](/content-images/image-2024-02-03-165803028-2532c6c3ac.webp)  
- Organização sem fins lucrativos independente, com status 501(c)(3). Mantém Zebra e administra ZCAP.  
- Historicamente, recebeu 5% do fundo de desenvolvimento. Não recebe mais financiamento direto do protocolo após NU6.  
- Atua como organização detentora de chaves sob ZIP 1016.  
-> [Zcash Foundation](https://zechub.wiki/zcash-organizations/zcash-foundation) · [zfnd.org](https://zfnd.org/)

**Zcash Community Grants (ZCG)**  
- Comitê eleito pela comunidade que financia equipes e projetos independentes.  
- Recebeu o fluxo de 8% do subsídio do bloco até NU8 (17 de dezembro de 2026). Depois de NU8, esse fluxo termina; os mesmos 8% passam a ser acumulados no Fundo bloqueado para desenvolvimento futuro e defesa jurídica sob ZIP 1018.  
-> [Zcash Community Grants](https://zechub.wiki/zcash-organizations/zcash-community-grants)

Fundação de privacidade financeira (FPF)  
- Organização sem fins lucrativos das Ilhas Cayman que administrava o fluxo de 8% de ZCG.  
- Após NU8, deixa de receber essa alocação do protocolo.  
-> [Financial Privacy Foundation](https://zechub.wiki/zcash-organizations/financial-privacy-foundation)

**Shielded Labs**  
- Organização independente na Suíça, financiada por doações. Nunca recebeu financiamento do Fundo de Desenvolvimento nem das recompensas por bloco.  
- Atua como organização detentora de chaves sob ZIP 1016.  
-> [Shielded Labs](https://zechub.wiki/zcash-organizations/shielded-labs) · [shieldedlabs.net](https://shieldedlabs.net/)

**Valar Group**  
![Valar Group](/content-images/valar-group.webp)  
- Grupo de engenharia independente liderado por Dev Ojha.  
- Foco: governança privada de detentores de moedas (Shielded Vote), software para nós integrais (Zakura, codirigido com o Projeto Tachyon), PIR e escalabilidade do protocolo.  
- Grande colaborador da arquitetura de Ironwood e da verificação formal. Não recebe financiamento direto do Fundo de Desenvolvimento.  
-> [Valar Group](https://zechub.wiki/zcash-organizations/valar-group)

Projeto Tachyon  
![Project Tachyon](/content-images/project-tachyon.webp)  
- Iniciativa de escalabilidade e criptografia liderada por Sean Bowe.  
- Propõe sincronização oblivious e um protocolo blindado redesenhado para alta capacidade de processamento, além de um caminho para privacidade pós-quântica. Codirige Zakura com Valar Group.  
- Ainda não é um recurso lançado; não faz parte do NU7. Não recebe financiamento direto do Fundo de Desenvolvimento.  
-> [Projeto Tachyon](https://zechub.wiki/zcash-tech/project-tachyon) · [tachyon.z.cash](https://tachyon.z.cash/)

## 3. Governança - como as decisões são tomadas

A governança do Zcash combina "regras do protocolo on-chain" e "consenso social off-chain":

1. **Processo ZIP (propostas de melhoria Zcash)**  
   - Qualquer pessoa pode enviar uma ZIP.  
   - Debate público em fóruns, Discord, GitHub.  
   - Os atuais editores de ZIP são Jack Grigg, Daira-Emma Hopwood e Kris Nuttycombe (em caráter individual); Arya e Marek (Zcash Foundation); Mark Henderson e Sam H. Smith (Shielded Labs); Sean Bowe e Tal Derei (Projeto Tachyon); e Dev Ojha (Valar Group).  
   - A aprovação de ZIP não agenda automaticamente a inclusão na próxima atualização da rede. ZIPs de consenso exigem um plano de implementação e uma implementação; suas regras são ativadas na altura especificada da atualização da rede.

2. **Acordo de marca registrada (2019-2024)**  
   - ECC doou a marca registrada Zcash à ZF em 2019.  
   - O acordo exigia originalmente o consentimento mútuo de ECC e da ZF para qualquer atualização da rede que criasse um novo protocolo de consenso.  
   - Em abril de 2024, ECC anunciou a intenção de encerrar o acordo; o aviso formal de encerramento foi emitido em agosto de 2024.  
   - Desde 2025, a ZF é a única responsável pela marca registrada Zcash e adotou uma nova política permissiva de marcas registradas que reflete a descentralização do ecossistema. A marca registrada não funciona mais como mecanismo de veto da governança.

3. **Painel consultivo da comunidade Zcash (ZCAP)**  
   - Grupo voluntário de especialistas do ecossistema.  
   - Usado para consultas não vinculantes à comunidade sobre decisões importantes.

4. **Ratificação on-chain**  
   - As atualizações da rede são ativadas em uma altura de bloco predeterminada. Os nós que executam software compatível aplicam as novas regras de consenso a partir dessa altura. Os nós que não fazem a atualização podem continuar seguindo uma ramificação de consenso anterior à atualização, o que pode resultar em uma divisão da chain.

### O Fundo controlado por detentores de moedas e o novo fundo bloqueado

- 12% do novo ZEC de cada bloco continua sendo destinado ao Fundo controlado por detentores de moedas sob [ZIP 1016](https://zips.z.cash/zip-1016). Ele foi abastecido com o antigo fundo bloqueado diferido e funciona até o terceiro halving (bloco 6.132.390).
- A partir de NU8 (bloco 3.685.000), o antigo fluxo de 8% de ZCG passa a ser acumulado no Fundo bloqueado para desenvolvimento futuro e defesa jurídica ([ZIP 1018](https://zips.z.cash/zip-1018)). Ainda não há um mecanismo de desembolso definido para esse fundo bloqueado.
- O texto de ZIP em zips.z.cash é a fonte oficial das regras atuais.

### Tabela de referência rápida - evolução do financiamento

| Período | Mineradores | ECC/Bootstrap | ZF | ZCG / Fundo bloqueado | Fundo dos detentores de moedas | Observações |
|--|--|--|--|--|--|--|
| 2020 – nov 2024 | 80% | 7% | 5% | 8% (Subsídios principais) | - | Fundo de desenvolvimento original (ZIP 1014) |
| nov 2024 – nov 2025 | 80% | 0% | 0% | 8% (ZCG) | 12% (fundo bloqueado diferido) | NU6, ZIP 1015 |
| nov 2025 – 17 dez 2026 | 80% | 0% | 0% | 8% (ZCG) | 12% (Fundo controlado por detentores de moedas) | NU6.1, ZIP 1016. A altura final foi alterada para 6.132.390 por NU7. |
| 17 dez 2026 – terceiro halving | 80% | 0% | 0% | 8% (Fundo bloqueado para desenvolvimento futuro e defesa jurídica) | 12% (Fundo controlado por detentores de moedas) | NU8, ZIP 1018. O fluxo de ZCG termina; 8% entram no novo fundo bloqueado. |

## 5. Recursos relacionados

- Explicação oficial do financiamento -> [Zcash modelo de financiamento NU6.1](https://z.cash/upgrade/nu6-1/)
- ZIP 1015 (alteração no financiamento de NU6) -> [zips.z.cash/zip-1015](https://zips.z.cash/zip-1015)
- ZIP 1016 (modelo dos detentores de moedas, ativo desde NU6.1) -> [zips.z.cash/zip-1016](https://zips.z.cash/zip-1016)
- ZIP 1018 (alteração no financiamento de NU8) -> [zips.z.cash/zip-1018](https://zips.z.cash/zip-1018)
- Propostas de melhoria Zcash -> [zips.z.cash](https://zips.z.cash)
- Portal Zcash Community Grants -> [zcashcommunitygrants.org](https://zcashcommunitygrants.org)

## 6. Painel do fundo bloqueado

O painel ZecHub mostra o valor atual de ZEC no fundo bloqueado e no fundo dos detentores de moedas [aqui](https://zechub.wiki/dashboard?tab=lockbox).
