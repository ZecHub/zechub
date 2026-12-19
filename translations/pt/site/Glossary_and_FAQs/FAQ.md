# Perguntas frequentes

Uma lista das perguntas mais comuns sobre Zcash. Para solucionar problemas do cliente Zcash, consulte [guia oficial de solução de problemas](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html).

## Respostas rápidas

<FaqGlance items='[{"label":"Buy ZEC","text":"On exchanges, DEXs or swap platforms.","href":"#how-can-i-acquire-zcash"},{"label":"Privacy","text":"Shielded transactions hide sender, amount and recipient.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"Retired. Run Zebra, Zaino and Zallet instead.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"Live since 28 July 2026. Shielded funds may need to move.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## O básico

<FaqItem q="What is Zcash?">

Zcash é uma moeda digital com transações rápidas e confidenciais e taxas baixas. A privacidade é o recurso central de Zcash. Foi pioneira no uso de provas de conhecimento zero para criptografar todas as transações.

Há várias carteiras disponíveis para pagamentos instantâneos, móveis, seguros e privados: [Carteiras](/using-zcash/wallets)

</FaqItem>

<FaqItem q="How can I acquire Zcash?">

Você pode comprar ZEC em [corretoras custodiais](/using-zcash/custodial-exchanges), [DEXs](/using-zcash/dex) ou [plataformas de troca centralizadas](/using-zcash/centralized-swaps).

Você também pode comprar Zcash diretamente de outra pessoa ou obtê-la por mineração.

</FaqItem>

<FaqItem q="What is the difference between Zcash and other cryptocurrencies?">

Zcash é fundamentalmente mais privada que Bitcoin ou Ethereum. Oferece tempos de bloco rápidos (25 segundos desde que NU7 foi ativado em novembro de 2026, uma redução em relação a 75 segundos), taxas baixas e atualizações regulares.

Os usuários podem escolher entre transações **Transparentes** ou **Protegidas**. Para mais informações, consulte [Um ecossistema blindado](https://electriccoin.co/blog/shielded-ecosystem).

</FaqItem>

<FaqItem q="Is Zcash really Private?">

**Sim.** Zcash criptografa os dados do remetente, do valor e do destinatário nas transações protegidas.

Zcash **não**:

- Criptografa transações com múltiplas assinaturas (integração com FROST pendente)
- Protege contra correlações com transações transparentes
- Oculta endereços IP

Para saber mais: [Um Ecossistema Protegido](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="How is the Zcash protocol governed?">

O protocolo é governado pelo processo de **Propostas de Melhoria Zcash (Proposta ZIP)**. Qualquer pessoa pode enviar um rascunho de ZIP. Os rascunhos são debatidos pela comunidade e aceitos ou rejeitados pelos editores de ZIP:

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

As decisões são registradas na especificação e ratificadas na blockchain quando a rede as adota.

</FaqItem>

## Envio e recebimento

<FaqItem q="Where is my Transaction?">

Leia primeiro [nosso guia sobre exploradores de blocos](/guides/blockchain-explorers). Depois, consulte [Explorador de Blocos do Zcash](https://mainnet.zcashexplorer.app).

Não há um prazo fixo de expiração de 25 minutos nem um temporizador de reembolso automático. Verifique a altura de expiração registrada pela sua carteira e se o pagamento original foi minerado. Se expirou sem ser minerado, não foi liquidado na blockchain; a expiração não cria uma transação de reembolso. Aguarde a sincronização da carteira antes de seguir as instruções para tentar novamente. Consulte [solução de problemas de transações](/using-zcash/transactions#troubleshooting-stuck-transactions) e [ZIP 203](https://zips.z.cash/zip-0203).

**Motivos comuns pelos quais uma transação pode não aparecer:**

- Perda de conectividade
- Taxa de transação baixa demais
- Sobrecarga da rede
- Muitos valores de entrada transparentes (tamanho muito grande)

**Dicas para ter sucesso:**

- Use uma conexão estável
- Pague a taxa padrão (ou uma taxa maior para ter prioridade)
- Aguarde e tente novamente mais tarde
- Use menos valores de entrada para manter a transação pequena

</FaqItem>

## Software e atualizações

<FaqItem q="zcashd stopped working, what do I run now?">

zcashd foi descontinuado. A versão 6.20.0 encerrou a si própria no bloco 3417100 em 18 de julho de 2026 e nunca foi compatível com Ironwood (NU6.3), portanto, não há uma versão posterior para a qual atualizar.

Em vez disso, use a pilha Z3. Três programas dividem o trabalho que zcashd fazia sozinho:

- **[Zebra](/zcash-tech/zebra-full-node)** valida a cadeia
- **[Zaino](/zcash-tech/zaino)** indexa a cadeia e fornece dados para a carteira
- **[Zallet](/zcash-tech/zallet)** guarda seus fundos

[Zakura](/zcash-tech/zakura-node) é um nó completo alternativo. Ele também executa zcashd sobre si próprio, o que ajuda se outro software ainda espera a interface antiga.

Comece pelo [guia de migração](/guides/migration-guide-zcashd-to-zebrad-zallet).

</FaqItem>

<FaqItem q="How do I move my zcashd wallet to Zallet?">

Zallet migra um `wallet.dat` existente, para que você mantenha seus fundos e endereços.

Faça primeiro uma cópia de segurança de `wallet.dat` e, em seguida, siga as instruções em [guia de migração](/guides/migration-guide-zcashd-to-zebrad-zallet). Guarde essa cópia até confirmar seu saldo em Zallet.

O [Referência rápida do Zallet](/using-zcash/zallet-quick-reference-guide) aborda os comandos do dia a dia depois que você concluir a migração.

</FaqItem>

<FaqItem q="What is Ironwood, and do I need to do anything?">

Ironwood é a atualização de rede NU6.3, ativa na mainnet desde o bloco 3,428,143 em 28 de julho de 2026. Ela adiciona um pool protegido baseado em um circuito corrigido e sela o pool [Orchard](/using-zcash/shielded-pools) anterior, para que qualquer pessoa possa verificar que nenhum ZEC foi forjado.

**Se você tiver fundos protegidos, talvez seja necessário movê-los.** O valor só sai de Orchard por meio de [a catraca](/zcash-tech/the-turnstile), e as carteiras fazem essa movimentação em momentos diferentes e de maneiras diferentes. Consulte o provedor da sua carteira antes de mover qualquer coisa manualmente.

Leia [Ironwood](/zcash-tech/ironwood) para saber o que mudou e por quê.

</FaqItem>

<FaqItem q="Which full node should I run?">

**[Zebra](/zcash-tech/zebra-full-node)** é a substituição direta de zcashd e o nó pressuposto pelo guia de migração. Escolha-o, a menos que tenha um motivo para não o fazer.

**[Zakura](/zcash-tech/zakura-node)** é uma segunda implementação voltada para escala, com sincronização mais rápida e poda de blocos nativa. Escolha-a se precisar desses recursos ou se depender de software que ainda se comunica com zcashd.

Ambos validam a mesma cadeia, portanto, esta é uma escolha operacional, não de consenso.

</FaqItem>

<FaqItem q="Where do I look up a term from a release note?">

Consulte o [Biblioteca Zcash](/glossary-and-faqs/zcash-library). Ele aborda o software de nós e carteiras, os pools protegidos e os números de ZIP que aparecem com mais frequência.

</FaqItem>

## Alguns equívocos comuns

| Equívoco | Resposta correta |
| --- | --- |
| Zcash é uma moeda centralizada? | Não. Um acordo de marca registrada impede que Zcash Foundation ou ECC atuem contra o consenso da comunidade. A governança é comprovadamente descentralizada (consulte [Relatório da Messari](https://messari.io/report/decentralizing-zcash)). Enquetes da comunidade, ZecHub e o A/V Club de Zcash Foundation permitem ampla participação. |
| Zcash tem uma porta dos fundos? | Não. Nem Zcash nem qualquer software criptográfico que desenvolvemos contém uma porta dos fundos, nem jamais conterá. |
| Zcash é controlada por uma empresa? | Incorreto. Embora façamos parcerias com empresas para pesquisa, Zcash continua comprometida com a descentralização. Várias organizações autônomas trabalham juntas em prol da autocustódia e dos direitos à privacidade. |
| Zcash oferece privacidade limitada em comparação com outras moedas de privacidade | Não. A privacidade no estilo Monero/Grin depende de iscas (que podem ser derrotadas). Zcash criptografa todos os dados de transações protegidas, de modo que cada transação no pool seja indistinguível das demais. Consulte [Não é privado o suficiente?](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/). |

**Última atualização:** outubro de 2026  
**Quer contribuir?** [Editar esta página no GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)