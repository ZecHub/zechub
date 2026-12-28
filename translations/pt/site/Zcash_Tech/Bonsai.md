<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Bonsai, explicado de forma simples

## Resumo

- **Bonsai** é um novo esquema de assinatura proposto para endereços **transparentes** de Zcash, o lado público do Zcash que funciona como o Bitcoin.
- Ele é construído apenas com funções de hash SHA-2. Pesquisadores não conhecem nenhum método quântico que consiga quebrar rapidamente uma boa função de hash.
- Em um Ledger Nano S Plus, ele assina em cerca de 24 segundos, e cada assinatura ocupa 7,812 bytes.
- A equipe Zakura publicou a proposta em 3 de dezembro de 2026, com o objetivo de lançá-la em algumas semanas. Ainda não há uma data de ativação definida.
- O ZEC blindado tem seu próprio plano: o pool Ironwood cria notes que podem ser transferidas para um futuro protocolo pós-quântico.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## Para quem é

- Pessoas iniciantes que viram "Zcash resistente a computadores quânticos" nas notícias e querem uma explicação rápida
- Qualquer pessoa que mantenha ZEC em endereços transparentes ou em uma carteira de hardware
- Redatores e moderadores que precisam de uma página para compartilhar

<br/>

## Uma fechadura com o buraco da chave à mostra

Todo pagamento em criptomoeda tem uma assinatura digital. Ela prova que o proprietário das moedas aprovou o pagamento.

Um endereço transparente Zcash armazena um hash da sua chave pública. A própria chave pública fica oculta até você gastar a partir desse endereço. Nesse momento, ela vai para a blockchain, onde todos podem vê-la.

As assinaturas transparentes atuais usam matemática de curvas elípticas. Um computador comum levaria um tempo impossivelmente longo para calcular a chave privada a partir de uma chave pública. Um computador quântico grande poderia fazer isso muito mais rápido usando um método chamado algoritmo de Shor. Hoje, nenhuma máquina assim existe. Se uma surgir, os endereços que já revelaram sua chave pública serão os primeiros alvos.

<br/>

## Um liquidificador de mão única

Bonsai usa uma função de hash como único componente básico. Uma função de hash funciona como um liquidificador. A fruta entra e, em um segundo, sai uma vitamina. Ninguém consegue transformar a vitamina de volta na mesma fruta.

As assinaturas baseadas em hash são uma ideia bastante estudada. Em agosto de 2024, o NIST, órgão de padronização dos EUA, aprovou uma chamada SLH-DSA (FIPS 205). Ela pertence a uma família de projetos chamada SPHINCS, e Bonsai faz parte da mesma família. Por dentro, uma assinatura Bonsai é um conjunto de pequenas árvores feitas de hashes, o que explica o nome.

<br/>

## Árvore pequena, raízes fortes

Em uma carteira de hardware, as configurações padrão do SLH-DSA são lentas ou pesadas. Zakura ajustou os parâmetros para uso em blockchain: um nível de segurança de 160 bits que permanece seguro por décadas, assinaturas pequenas, assinatura que uma carteira de hardware consegue realizar e verificações baratas para cada nó.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| Tamanho da assinatura | 7,812 bytes | 16,224 bytes |
| Assinatura em um Ledger Nano S Plus (9 tentativas de 10) | cerca de 24 segundos | quase 11 minutos |
| Trabalho para os nós verificarem | 4 vezes menos | referência |

### Dois perfis, um formato

- O perfil Regular é para celulares e carteiras de hardware. Uma chave dá conta de cerca de 2.9 milhões de assinaturas.
- O perfil High-volume é para corretoras, pools de mineração e outros servidores muito movimentados. Uma chave dá conta de cerca de 462 milhões de assinaturas, e um servidor assina em cerca de 0.14 segundos.

Os dois perfis produzem a mesma assinatura de 7,812 bytes. Cada chave tem um limite de assinaturas, e cada assinatura dentro desse limite mantém o nível completo de segurança de 160 bits. Para uma pessoa, 2.9 milhões de assinaturas representam mais pagamentos do que em uma vida inteira.

<br/>

## E quanto ao ZEC blindado?

Bonsai cobre apenas endereços transparentes. O ZEC blindado segue um caminho separado.

A atualização [Ironwood](/zcash-tech/ironwood) foi ativada em 28 de julho de 2026. Novos fundos no pool Ironwood são criados como notes recuperáveis por computadores quânticos. Se algum dia for necessário desativar o protocolo atual de curvas elípticas, essas notes poderão ser transferidas para um futuro protocolo pós-quântico.

<br/>

## Por que agora

Bonsai foi publicado um dia depois de a Agência de Segurança Nacional dos EUA pedir uma transição mais rápida para a criptografia pós-quântica. Zakura planeja lançá-lo em algumas semanas, para que usuários de endereços transparentes tenham uma opção resistente a computadores quânticos muito antes de existir um computador quântico grande.

<br/>

## Erros comuns

- **"Bonsai torna todo o Zcash pós-quântico."** Ele cobre endereços transparentes. O ZEC blindado tem seu próprio plano por meio do Ironwood.
- **"Computadores quânticos podem roubar ZEC hoje."** Ainda não existe nenhuma máquina capaz disso. Bonsai é uma preparação.
- **"Bonsai já está ativo."** Ele foi proposto em 3 de dezembro de 2026. Fique de olho em uma data de ativação e no suporte das carteiras.
- **"Este é o artigo sobre Bonsai da Commonware."** Um artigo de pesquisa 2026 chamado "Bonsai: Scalable Private Payments" tem o mesmo nome e descreve um sistema diferente.
- **"Um limite de assinaturas significa chaves fracas."** O limite faz parte do projeto. Cada assinatura dentro dele mantém a segurança de 160 bits.

<br/>

## Como colocar em prática

1. Mantenha suas economias de longo prazo [blindadas](/using-zcash/shielded-pools). Novos fundos no pool Ironwood já usam o formato recuperável por computadores quânticos.
2. Se você usa endereços transparentes, escolha uma carteira que envie o troco para um endereço novo após cada gasto. Um endereço que nunca foi usado para gastar mantém sua chave pública oculta.
3. Quando Bonsai for ativado, atualize sua carteira e o firmware da sua carteira de hardware e siga as etapas de atualização da carteira.

<br/>

## Recursos

- [Zakura: Bonsai, uma assinatura pós-quântica para endereços transparentes de Zcash](https://bonsai.zakura.com/)
- [CoinDesk: desenvolvedores de Zcash se unem para uma atualização Bonsai resistente a computadores quânticos (dez. 2026)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: desenvolvedores de Zcash apresentam Bonsai (dez. 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- [Ironwood livro: Recuperabilidade quântica](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [NIST FIPS 205: Padrão de Assinatura Digital Baseada em Hash Sem Estado (ago. 2024)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## Páginas relacionadas

- [Segurança pós-quântica no Zcash](/zcash-tech/post-quantum-security)
- [O Zcash é pós-quântico?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura nó](/zcash-tech/zakura-node)
- [Projeto Tachyon](/zcash-tech/project-tachyon)
- [Pools blindados](/using-zcash/shielded-pools)
