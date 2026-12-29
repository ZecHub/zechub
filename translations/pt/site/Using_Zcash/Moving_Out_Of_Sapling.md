<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Movendo ZEC para fora de Sapling

> Uma proposta pausaria todos os gastos de Sapling a partir de 12 de janeiro de 2027. A decisão ainda não foi tomada. Se você tem Sapling ZEC, mova-o para Ironwood antes dessa data.

## Resumo

- **O que está sendo proposto:** uma pausa temporária em todas as transações de Sapling a partir de 12 de janeiro de 2027, até que a recuperação quântica esteja disponível.
- **A decisão já foi tomada?** Não. Duas votações consultivas se encerram em 5 de janeiro de 2027, e os mineradores precisam adotar a mudança.
- **O que fazer:** atualize sua carteira e mova Sapling ZEC para Ironwood. ZODL, Zkool, Cake Wallet, Vizor e Nozy podem fazer isso.
- **Quem não deve esperar:** qualquer pessoa com chaves exportadas de zcashd ou chaves que não venham de uma frase semente que ainda tenha.
- **O que isso revela:** o valor que sai de Sapling é público. O local onde ele chega dentro de Ironwood não é.

_Última verificação: 28 de dezembro de 2026._

## Você tem Sapling ZEC?

Sapling é um pool blindado mais antigo. Desde que [NU8](/zcash-tech/nu8) foi ativado em 17 de dezembro de 2026, nenhum novo ZEC pode entrar nele, mas ZEC que já estão dentro ainda podem ser gastos.

Verifique se isso se aplica a você caso alguma destas situações seja verdadeira:

- Você recebeu ZEC em um endereço que começa com `zs`
- Sua carteira mostra um saldo de Sapling ou um aviso pedindo que você mova fundos de Sapling
- Você tem uma carteira antiga, um arquivo `wallet.dat` ou uma frase semente que não abre há anos

Um endereço unificado (`u1...`) também pode incluir um receiver Sapling, então usar um não descarta essa possibilidade. A forma mais segura de verificar é abrir a carteira em um aplicativo atualizado e deixá-la sincronizar.

ZEC em Ironwood, Orchard ou em um endereço transparente não fazem parte desta proposta.

## O que está sendo proposto

Em 22 de dezembro de 2026, dez organizações Zcash [propuseram](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414) pausar os saques de Sapling a partir de 12 de janeiro de 2027. Sapling usa um tipo de curva elíptica diferente de Orchard e Ironwood, e os melhores ataques conhecidos contra esse tipo avançaram rapidamente desde novembro. A Zcash Foundation afirma não conhecer nenhum ataque ativo e que os ataques conhecidos são impraticáveis hoje, por isso a pausa é uma precaução. Sapling seria reaberto assim que um método de recuperação seguro contra ataques quânticos estivesse disponível.

| Pergunta | Resposta |
| --- | --- |
| A decisão é definitiva? | Não. As votações do Painel Consultivo da Comunidade Zcash e dos detentores de moedas são [consultivas](https://zfnd.org/the-sapling-pause-poll) e se encerram em 5 de janeiro de 2027. Os mineradores também precisam adotar a mudança. |
| E se eu perder o prazo? | Se a pausa for adiante, você não poderá gastar Sapling ZEC até que o pool reabra. Ainda não há uma data definida para a reabertura. |
| A recuperação vai me atender? | Espera-se que seja possível recuperar fundos de carteiras de software padrão com frase semente. Algumas chaves exportadas de zcashd, por exemplo com `z_exportkey`, talvez não possam ser recuperadas. |

## Quais carteiras permitem fazer isso hoje

| Carteira | Sapling para Ironwood | Como |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24 ou posterior (iPhone e Android) | Sim, em uma transferência | Deixe sincronizar e siga a oferta na tela inicial. Apenas carteiras de software. |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1 ou posterior | Sim, em valores menores | Abra Note Migration. Escolha Sapling como origem e Ironwood como destino. |
| [Cake Wallet](https://cakewallet.com) 6.7.0 ou posterior | Automático | Mantenha o aplicativo atualizado e sincronizado. Não há nenhum botão para pressionar. |
| [Vizor](https://vizor.cash/) 0.0.73 ou posterior | Sim, em uma etapa | Siga o aviso na tela inicial. Não funciona com contas Keystone ou Ledger. |
| [Nozy](https://www.nozywallet.com/) desktop beta.13 | Sim, uma note por vez | Abra a aba Sapling, pressione Shield Sapling e repita até ela ficar vazia. É necessário um nó Zebra, por isso é indicada para usuários avançados. |
| Zingo | Ainda não | Zingo PC 3.1.2 e Zingo mobile 3.1.1 movem apenas fundos de Orchard. |
| YWallet | Não | Ela não oferece mais suporte a Zcash. Restaure sua frase semente em Zkool. |

O suporte a Sapling não está confirmado para Edge, Unstoppable e Noir. Consulte a equipe da carteira antes de contar com elas.

## Faça a transferência passo a passo

1. **Faça um backup primeiro.** Verifique se você anotou sua frase semente.
2. **Atualize sua carteira** pelo site oficial ou pela loja de aplicativos. Versões anteriores a NU8 não podem enviar.
3. **Deixe-a sincronizar completamente.** Uma carteira antiga pode demorar. Se o saldo parecer baixo demais, verifique o [wallet birthday height](/using-zcash/wallet-birthday-height).
4. **Inicie a transferência** usando a tabela acima. Confira o valor e a taxa antes de confirmar.
5. **Aguarde a confirmação.** Depois, verifique se o saldo de Sapling está zerado ou quase. Valores muito pequenos podem ficar para trás quando valem menos que a taxa.
6. **Compartilhe um novo endereço.** Pare de divulgar seu endereço de `zs`: apenas ZEC que já está em Sapling ainda pode pagar para ele.

Não deixe para 11 de janeiro. Uma carteira com muitos fundos ou antiga pode exigir mais de uma transação.

## Mantenha sua privacidade

Toda transferência para fora de Sapling revela o valor na chain pública. Ela não revela seu endereço nem para onde o ZEC vai dentro de Ironwood.

- **Uma transferência** é a opção mais rápida, mas mostra o valor total de uma só vez
- **Valores menores ao longo de vários dias** revelam menos. Zkool pode dividir a transferência para você
- **Evite enviar para um endereço transparente.** Tanto o valor quanto seu novo saldo ficariam públicos

Se o prazo estiver próximo, fazer a transferência a tempo é mais importante do que dividi-la perfeitamente.

## Arquivos de carteiras antigas e chaves exportadas

Comece por aqui se esse for o seu caso, pois talvez a recuperação não cubra essas chaves.

- **zcashd `wallet.dat`, Zecwallet Lite ou uma única chave Sapling:** use [Argos](https://argos.sovright.com/) 2.1.0 ou posterior. Ele verifica o arquivo ou a chave e envia o que encontrar para um endereço escolhido por você. Use um endereço unificado novo de uma carteira atualizada
- **Uma frase semente de uma carteira mais antiga:** restaure-a em Zkool e depois use Note Migration

Siga as instruções completas em [Recuperando fundos](/using-zcash/recovering-funds).

## Mantenha-se em segurança

Prazos atraem golpistas.

- A transferência é feita dentro da sua própria carteira. Ninguém precisa da sua frase semente para ajudar você
- Nunca digite uma frase semente ou chave em um site e nunca envie ZEC para alguém que se ofereça para migrá-lo para você
- Baixe carteiras somente de suas páginas oficiais

## Fontes

- [Proposta para desativar saques de Sapling em 12 de janeiro (Zcash Fórum da Comunidade)](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)
- [A votação sobre a pausa de Sapling (Zcash Foundation)](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219: Desativação da adição de novos valores ao pool de valores da chain Sapling](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0 para Android: registro de alterações](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [ZODL para iPhone: histórico de versões da App Store](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkool registro de alterações](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet: migração de Ironwood](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor: migração de Sapling](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy: código-fonte de Sapling para Ironwood](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC notas de lançamento da versão 3.1.1](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [Can I Shield: notes por carteira com fontes](https://canishield.app/sapling), mantido pelo autor desta página

## Páginas relacionadas

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [Pools blindados](/using-zcash/shielded-pools)
- [Recuperando fundos](/using-zcash/recovering-funds)
- [Carteiras](/using-zcash/wallets)
