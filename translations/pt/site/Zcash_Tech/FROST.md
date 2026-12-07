<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST

FROST permite que um grupo de pessoas compartilhe o controle de uma chave. Cada pessoa detém uma parte, e um número determinado delas (por exemplo, quaisquer 3 de 5) precisa cooperar para assinar. O resultado é uma única assinatura comum, portanto ninguém que esteja observando a rede consegue saber que mais de uma pessoa participou.

## Em resumo

| | |
|---|---|
| **Nome completo** | Flexível, otimizado para rodadas Schnorr, assinaturas de limiar |
| **Criado por** | Chelsea Komlo (Universidade de Waterloo, Zcash Foundation) e Ian Goldberg (Universidade de Waterloo) |
| **O que é** | Um protocolo de assinatura de limiar e geração distribuída de chaves (DKG) |
| **Rodadas** | Assinatura em duas rodadas ou em uma única rodada com uma etapa de pré-processamento |
| **Saída** | Uma assinatura Schnorr, portanto uma transação tem a aparência de uma transação comum |
| **Padrão** | [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), junho de 2024 |
| **No Zcash** | Controle compartilhado da autoridade de gasto de ZEC protegidos, para custódia, garantia, serviços não custodiais e Ativos Protegidos do Zcash (ZSA) |

## Contexto: assinaturas Schnorr

Uma assinatura digital Schnorr é um conjunto de três algoritmos: `KeyGen`, `Sign` e `Verify`. Sua principal vantagem neste caso é que, quando várias chaves assinam a mesma mensagem, as assinaturas podem ser combinadas em uma só. Isso pode reduzir bastante o tamanho de pagamentos multisig e de outras transações com várias partes.

## O que FROST acrescenta

FROST é uma versão de limiar do esquema Schnorr. Em um contexto de limiar, um número determinado de signatários, cada um com uma parte de uma chave privada comum, precisa cooperar para assinar. A cooperação exige rodadas de comunicação pela rede, o que é um problema quando as partes estão em dispositivos com recursos limitados ou quando as redes são instáveis. FROST reduz esse custo:

- **Poucas rodadas.** É executado como um protocolo de 2 rodadas ou em uma única rodada de assinatura após uma etapa de pré-processamento.
- **Assinaturas em paralelo.** Um número ilimitado de operações de assinatura pode ser executado com segurança ao mesmo tempo, graças a uma técnica que também protege contra ataques de falsificação.
- **Tratamento de comportamento malicioso.** O protocolo pode ser abortado quando um participante se comporta de maneira maliciosa; esse participante é identificado e excluído de operações futuras.
- **Segurança Pro equivalente.** [O artigo](https://eprint.iacr.org/2020/852.pdf#page=16) comprova a segurança contra ataques de mensagem escolhida, supondo que o problema do logaritmo discreto seja difícil e que o adversário controle menos participantes do que o limiar.

Vídeo: [O que são assinaturas de limiar? Chelsea Komlo na Zcon3](https://youtu.be/cAfTTfblzoU?t=110).
## Como funciona

1. **Geração de chaves.** Os *n* participantes executam um protocolo distribuído de geração de chaves (DKG) para criar uma chave de verificação comum. Cada um termina com um compartilhamento de chave secreta privada e um compartilhamento de chave de verificação pública.
2. **Assinatura.** Quaisquer *t* dos *n* participantes executam então o protocolo de assinatura limiar e, juntos, produzem uma assinatura Schnorr válida.

![Visão geral do FROST: geração de chaves seguida de assinatura de limiar](/content-images/1634081807-frost-flexible-round-optimize-3697a713d9.webp)

## Uma analogia

FROST é como um cofre que só abre quando um número suficiente de detentores de chaves autorizados giram suas chaves juntos. Não são necessários todos os detentores de chaves, apenas um número determinado, como quaisquer 3 de 5. Depois que o cofre é aberto, um observador externo não consegue saber quais detentores de chaves estavam presentes, nem que mais de um deles participou. Da mesma forma, um grupo pode autorizar conjuntamente uma transação Zcash enquanto a rede vê uma única assinatura com aparência comum.

## Análise aprofundada

### Geração de chaves (DKG)

Esta fase cria os compartilhamentos de chave secreta de longa duração e uma chave de verificação conjunta, e é executada por *n* participantes.

- FROST baseia-se no DKG de Pedersen (GJKR03), que usa o compartilhamento de segredos de Shamir e o compartilhamento verificável de segredos de Feldman como sub-rotinas.
- Cada participante também envia uma prova de conhecimento zero de seu próprio segredo, que é, por si só, uma assinatura Schnorr. Isso protege contra ataques de chave maliciosa quando *t* ≥ *n*/2.
- Ao final, existe uma chave de verificação conjunta `vk`. Cada participante Pᵢ detém um compartilhamento de segredo de longa duração `(i, skᵢ)` e um compartilhamento de chave de verificação `vkᵢ = skᵢ·G`. Os demais usam `vkᵢ` para verificar os compartilhamentos de assinatura de Pᵢ, e partes externas usam `vk` para verificar assinaturas do grupo.

### Assinatura limiar

Esta fase usa compartilhamento aditivo de segredos e conversão de compartilhamentos para gerar o nonce de cada assinatura sem interação adicional. Também usa técnicas de vinculação para bloquear ataques de falsificação conhecidos sem limitar a concorrência.

**Pré-processamento (uma vez, reutilizado em muitas assinaturas).** Cada participante prepara um número fixo de pares de pontos de curva elíptica (EC) para uso posterior.

![Etapa de pré-processamento do FROST: cada participante prepara pares de pontos da curva elíptica](/content-images/preprocess-5cbb14f892.webp)

**Rodada 1 da assinatura.** Cada participante Pᵢ gera um par de nonces privados `(dᵢ, eᵢ)` e os pontos EC correspondentes `(Dᵢ, Eᵢ)`, depois transmite os pontos a todos e armazena os pares que recebe.

**Rodada 2 da assinatura.** Esta é a operação em que *t* dos *n* participantes cooperam para criar a assinatura. Sua técnica central é o compartilhamento aditivo de segredos *t*-de-*t*, que impede a falsificação porque os invasores não conseguem combinar compartilhamentos de assinatura entre diferentes operações de assinatura, nem reordenar os signatários ou os pontos publicados.

![Assinatura FROST: os participantes combinam partes de assinatura em uma única assinatura Schnorr](/content-images/sign-402794d36a.webp)

Com o desafio `c` calculado, cada participante calcula uma resposta `zᵢ` a partir de seus nonces de uso único e de seu compartilhamento de longo prazo (um compartilhamento de grau *t*−1 Shamir da chave do grupo) e transmite `zᵢ`.

Leia o [artigo completo](https://eprint.iacr.org/2020/852.pdf).
## FROST no ecossistema mais amplo

- **[Coinbase](https://github.com/coinbase/kryptology/tree/master/pkg/dkg/frost)** criou sua própria versão para seus sistemas de assinatura por limiar. Ela elimina a função de agregador de assinaturas, de modo que cada participante verifica o trabalho dos demais, e substitui a etapa de pré-processamento única por uma terceira rodada de assinatura.
- **[ROAST](https://eprint.iacr.org/2022/550.pdf) (Blockstream)** é um wrapper em torno de esquemas de limiar como FROST, proposto para o [Cadeia lateral Liquid](https://blog.blockstream.com/roast-robust-asynchronous-schnorr-threshold-signatures/). Ele garante que um quórum de signatários honestos sempre possa obter uma assinatura válida, mesmo diante de signatários que causem interrupções e de latência de rede muito alta.
- **IETF.** A variante de duas rodadas foi publicada como [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) em junho de 2024, após revisão pelo Grupo de Pesquisa do Fórum de Criptografia da IRTF. Isso a torna um esquema padronizado que softwares, dispositivos de hardware e serviços podem implementar.

## O que isso significa para Zcash

FROST permite que várias partes, em lugares diferentes, controlem em conjunto a autoridade de gasto de ZEC protegidas. Nenhuma pessoa detém a chave inteira, e a transação se parece com qualquer outra transação protegida. Isso mantém uma forte resistência ao rastreamento de pagamentos e limita os dados da blockchain disponíveis para análise.

Ele oferece suporte a provedores de custódia em garantia, tesourarias de DAOs e equipes, custodiantes e outros serviços sem custódia. Também é uma opção natural para gerenciar a autoridade de gasto e de emissão em torno de Zcash Ativos Protegidos (ZSA).

Para saber quando usar essa opção, quais são as contrapartidas e quais ferramentas oferecem suporte a ela, leia [FROST e custódia por limiar](/zcash-tech/frost-threshold-custody). Para tutoriais práticos, consulte os guias [Multisig Zkool](/guides/zkool-multisig) e [Demonstração FROST do YWallet](/guides/ywallet-frost-demo).

## Erros comuns

- **Confundir FROST com multisig tradicional na blockchain**. A multisig tradicional pode revelar vários signatários ou várias assinaturas na blockchain. FROST produz uma única assinatura agregada Schnorr, de modo que uma transação é indistinguível de uma transação com assinatura única.
- **Supor que menos participantes do que o limiar podem assinar**. Apenas um número de participantes igual ao limiar (t-de-n), agindo em conjunto, pode produzir uma assinatura válida; um grupo menor não pode.
- **Supor que FROST oculta tudo o que acontece fora da blockchain**. FROST protege a assinatura na blockchain, mas a coordenação entre signatários ainda ocorre fora da blockchain e requer seus próprios controles de privacidade e segurança.
## Páginas relacionadas

- [FROST e custódia por limiar](/zcash-tech/frost-threshold-custody): quando usar e quais ferramentas oferecem suporte.
- [Halo](/zcash-tech/halo): o sistema de provas recursivas sem confiança usado no pool Zcash chamado Orchard.
- [Chaves de visualização](/zcash-tech/viewing-keys): divulgação seletiva para transações protegidas.
- [Ativos Protegidos do Zcash](/zcash-tech/zcash-shielded-assets): onde FROST ajuda a gerenciar a autoridade de gastos e emissão.
- [Sincronização da carteira Zcash](/zcash-tech/zcash-wallet-syncing): outra peça fundamental da infraestrutura de privacidade de Zcash.

## Para saber mais

- [Coinbase: Assinaturas de Limiar](https://www.coinbase.com/blog/threshold-digital-signatures)
- [Compartilhamento de Segredo de Shamir: explicação e exemplo](https://www.geeksforgeeks.org/shamirs-secret-sharing-algorithm-cryptography/)
- [Vídeo curto sobre assinaturas digitais Schnorr](https://youtu.be/r9hJiDrtukI?t=19)