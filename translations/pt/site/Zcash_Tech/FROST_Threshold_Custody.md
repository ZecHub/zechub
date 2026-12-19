<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST e custódia por limiar para ZEC protegidos

A custódia por limiar de FROST surge com frequência em conversas sobre Zcash, mas nem sempre o conceito é explicado em linguagem simples. Esta página aborda o que significa, quando você realmente precisa dela, as compensações envolvidas e quais ferramentas oferecem suporte a ela hoje. Para conhecer a criptografia por trás dela, consulte [Página técnica do FROST](/zcash-tech/frost).

## Quando você deve usar a custódia por limiar?

A custódia por limiar faz sentido quando **perder uma chave ou uma pessoa não deve significar perder os fundos**.

| Situação | Por que a custódia por limiar ajuda |
|-----------|----------------------------|
| **Tesouraria de DAO ou equipe** | Nenhum administrador pode retirar fundos unilateralmente; é necessário consenso |
| **Exchange ou custodiante** | Distribui o risco relacionado às chaves entre zonas de segurança ou funcionários |
| **Armazenamento frio pessoal (com familiares de confiança)** | 2-of-3 entre você + dois familiares — se você morrer ou perder o acesso, os fundos não se perdem |
| **Garantia** | Comprador, vendedor e árbitro mantêm cada um uma parte; os fundos são liberados quando dois concordam |
| **Desembolso de subsídio de alto valor** | No estilo ZCG: exige vários signatários independentes antes de efetuar o pagamento |
| **Gerenciamento de chaves de desenvolvedor** | Evita ameaças internas — nenhum engenheiro pode retirar sozinho fundos do protocolo |

Provavelmente **não** é necessário usar custódia por limiar para uma carteira pessoal que você controla sozinho, para quantias pequenas ou em situações em que o esforço adicional de coordenação supera a redução do risco.

## O que é FROST em linguagem simples?

Imagine que três sócios tenham cada um uma parte de uma chave. Para gastar os fundos da carteira compartilhada, quaisquer dois dos três precisam concordar e assinar conjuntamente. A transação resultante é idêntica a um envio individual comum — nenhum observador consegue saber pela blockchain que várias pessoas participaram.

FROST (**Assinaturas de Limiar Schnorr Flexíveis e Otimizadas para Rodadas**) é o protocolo criptográfico que torna isso possível para Zcash protegidos. Ele foi criado por Chelsea Komlo (Universidade de Waterloo / Zcash Foundation) e Ian Goldberg.

As principais propriedades:

- **Limiar**: apenas t signatários de n precisam participar (por exemplo, 2-of-3, 3-of-5)
- **Protegido**: funciona dentro do pool de privacidade Orchard — os valores, o remetente e o destinatário permanecem privados
- **Indistinguível**: a assinatura final se parece com qualquer outra transação protegida de Zcash
- **Sem custódia**: nenhuma parte detém a chave completa — nem mesmo o coordenador
## Como difere da multisig transparente

Zcash oferece suporte há muito tempo à multisig transparente — são necessárias várias chaves para gastar de um endereço t. Mas a multisig transparente tem um custo significativo para a privacidade: **a estrutura da multisig, todas as chaves públicas e todos os signatários ficam visíveis na blockchain**.

FROST resolve isso operando dentro do pool protegido:

<div className="hidden md:block">

| | Transparent multisig | FROST threshold (shielded) |
|--|---------------------|--------------------------|
| Pool | Transparent (public) | Orchard (shielded) |
| Signers visible on-chain | Yes — all public keys exposed | No — indistinguishable from a single-signer spend |
| Amounts visible | Yes | No |
| Coordination required | On-chain script | Off-chain round of communication |
| Privacy | None | Full shielded privacy |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Pool**

Transparent multisig: Transparent (public)

FROST threshold (shielded): Orchard (shielded)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Signers visible on-chain**

Transparent multisig: Yes — all public keys exposed

FROST threshold (shielded): No — indistinguishable from a single-signer spend

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Amounts visible**

Transparent multisig: Yes

FROST threshold (shielded): No

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coordination required**

Transparent multisig: On-chain script

FROST threshold (shielded): Off-chain round of communication

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Privacy**

Transparent multisig: None

FROST threshold (shielded): Full shielded privacy

</div>

</div>

## Como funciona uma sessão de assinatura

1. **Configuração (uma vez):** Todos os n participantes realizam uma cerimônia de geração distribuída de chaves (DKG). Cada um recebe um fragmento privado; uma chave pública compartilhada é derivada. Nenhuma parte conhece a chave privada completa.

2. **Coordenar os signatários:** Quando é necessário realizar um gasto, um coordenador (que pode ser um dos signatários) coleta compromissos de t participantes dispostos a assinar.

3. **Rodada 1:** Cada signatário participante gera um nonce e transmite um compromisso (público, não sensível).

4. **Rodada 2:** Cada signatário participante calcula sua assinatura parcial usando seu fragmento privado e a transmite.

5. **Agregação:** O coordenador combina as t assinaturas parciais em uma assinatura final Schnorr — indistinguível de uma assinatura de uma única parte na blockchain.

6. **Transmissão:** A transação é transmitida à rede Zcash normalmente.

Se algum signatário enviar uma assinatura parcial inválida, o protocolo o identifica e é abortado (o signatário é excluído de sessões futuras). A coordenação acontece fora da blockchain — a blockchain só vê a transação final.

## Escolher seu limite

| Configuração | Resiliência | Risco |
|-------|-----------|------|
| 1-de-1 | Sem resiliência — ponto único de falha | Perda da chave = perda permanente |
| 2-de-2 | É preciso ter os dois signatários — sem tolerância a falhas | Um indisponível = fundos congelados |
| 2-de-3 | Um fragmento pode ser perdido ou ficar indisponível | Margem de segurança menor que em 3-de-5 |
| 3-de-5 | Dois fragmentos podem ser perdidos; segurança forte | Mais sobrecarga de coordenação |
| 3-de-7 | Nível institucional; tolera duas falhas | Alto custo de coordenação |

Um ponto de partida prático para a maioria das equipes: **2-de-3** (resiliente, coordenação mínima) ou **3-de-5** (institucional, maior segurança).
## Compensações e limitações

- **Sobrecarga de coordenação.** Os signatários precisam estar online simultaneamente (ou quase) para concluir uma rodada de assinatura. Se seus t signatários estiverem distribuídos por fusos horários ou tiverem conexões pouco confiáveis, gastar fundos exige uma coordenação que uma carteira individual não exige.
- **Não é possível assinar se o quórum não estiver disponível.** Se um número suficiente de detentores de chaves estiver indisponível (doente, viajando, sem responder), os fundos ficam temporariamente impossíveis de gastar. Escolha o limiar e o número de partes com cuidado — 2 de 3 é mais resiliente do que 2 de 2.
- **Cerimônia de geração de chaves.** Configurar FROST exige uma cerimônia de geração distribuída de chaves (DKG), na qual todos os n participantes ficam online ao mesmo tempo. É um evento único, mas deve ser realizado com cuidado — se os participantes forem comprometidos durante a DKG, a segurança será comprometida.
- **As ferramentas ainda estão amadurecendo.** FROST para Zcash blindado é relativamente recente. FROST é um padrão publicado ([RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), junho de 2024), mas as integrações com carteiras são limitadas. Espere encontrar algumas arestas em comparação com uma carteira padrão de chave única.
- **Complexidade da recuperação.** Perder uma parte não é o fim do mundo (esse é o objetivo do limiar), mas os planos de recuperação devem ser documentados com antecedência. Quem guarda os backups? O que acontece se duas partes forem perdidas simultaneamente?

## Quem está usando FROST

<div className="hidden md:block">

| Project | What it is | Use it for |
| --- | --- | --- |
| **2** | Rust implementations of 3 maintained by the Zcash Foundation, documented in the ZF FROST Book. | Reference implementation for building and testing |
| **4** | Multi-signature shielded accounts built on FROST, with distributed key generation and no centralized coordinator. The maintained successor to Ywallet. See the 5. | Hands-on multisig with a wallet |
| **6** | An early FROST integration. Ywallet is no longer maintained and will not be updated for Ironwood. | Background reading only |
| **Coinbase (outside Zcash)** | A production FROST implementation for their threshold signing systems, for Bitcoin, with the preprocessing stage removed and the aggregator role shared among all participants. | Evidence that the model works at production scale |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**7**

Rust implementations of 8 maintained by the Zcash Foundation, documented in the ZF FROST Book.

*Reference implementation for building and testing.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**9**

Multi-signature shielded accounts built on FROST, with distributed key generation and no centralized coordinator. The maintained successor to Ywallet. See the 10.

*Hands-on multisig with a wallet.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**11**

An early FROST integration. Ywallet is no longer maintained and will not be updated for Ironwood.

*Background reading only.*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coinbase (outside Zcash)**

A production FROST implementation for their threshold signing systems, for Bitcoin, with the preprocessing stage removed and the aggregator role shared among all participants.

*Evidence that the model works at production scale.*

</div>

</div>

## Páginas relacionadas

- [FROST, aprofundamento técnico](/zcash-tech/frost): o próprio protocolo (DKG, rodadas de assinatura, provas de segurança).
- [Guia da demonstração do Ywallet FROST](/guides/ywallet-frost-demo): apenas para contextualização, Ywallet não é mais mantido.
- [Chaves de visualização](/zcash-tech/viewing-keys): acesso somente leitura a endereços blindados, complementar à custódia por limiar.
- [Ativos protegidos da Zcash](/zcash-tech/zcash-shielded-assets): FROST também é uma infraestrutura de chaves para a emissão de ZSA.

## Recursos

- [Artigo de pesquisa sobre FROST (Komlo e Goldberg, 2020)](https://eprint.iacr.org/2020/852.pdf)
- [RFC 9591: O Protocolo FROST (IETF, junho de 2024)](https://www.rfc-editor.org/rfc/rfc9591.html)
- [Implementação FROST da Zcash Foundation](https://frost.zfnd.org)
- [Chelsea Komlo — O que são assinaturas de limiar? (Zcon3)](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase — Assinaturas Digitais de Limiar](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST — Assinaturas Schnorr de limiar assíncronas robustas (Blockstream)](https://eprint.iacr.org/2022/550.pdf)