<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Wallet_Birthday_Height.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Altura de nascimento da carteira

> O bloco a partir do qual sua carteira começa a procurar quando reconstrói seu saldo. Anote esse número junto com sua frase de recuperação.

O que você vai aprender: o que é uma altura de nascimento, por que carteiras blindadas precisam de uma, o que acontece quando ela é muito alta ou muito baixa e como encontrá-la, estimá-la ou corrigi-la em ZODL, Zkool, zingo-cli e Zallet.

A altura de nascimento de uma carteira é um número de bloco: o ponto na chain a partir do qual a carteira procura suas próprias transações. [ZIP 326](https://zips.z.cash/zip-0326) a define como um limite inferior, conhecido pela carteira, para o primeiro bloco em que a conta poderia ter recebido fundos. Quando você cria uma carteira, o aplicativo registra a altura de nascimento para você. Quando restaura uma carteira usando uma frase de recuperação ou uma chave de visualização, geralmente você precisa informá-la novamente, porque a frase não a contém.

Por que isso importa. Se a altura de nascimento for muito alta, uma carteira restaurada mostra um saldo menor do que deveria, ou zero, mesmo que os fundos estejam seguros na chain. Se for muito baixa, uma restauração que poderia levar minutos pode levar horas. Anotar o número ao fazer backup da sua frase leva alguns segundos e evita os dois problemas.

## Resumo

- A altura de nascimento é o bloco a partir do qual sua carteira começa a fazer a varredura. Ela deve ser igual ou inferior ao bloco da primeira transação da carteira.
- Muito alta: os pagamentos recebidos antes dela não são encontrados e o saldo parece incorreto. Os fundos continuam lá; restaure ou faça uma nova varredura usando uma altura anterior.
- Muito baixa: nada é perdido, mas a primeira sincronização demora mais.
- Sua frase de recuperação não inclui essa informação. ZODL a mostra na tela da frase de recuperação, Zkool a chama de "Altura de nascimento", zingo-cli requer `--birthday`, e Zallet precisa de uma `birthday_height` para recuperar contas.
- Se você não souber a altura, escolha uma que com certeza seja anterior: a estimativa por mês de ZODL, a ferramenta [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) na wiki ou a altura de uma atualização da rede anterior ao início do seu uso.

## Analogia visual

Imagine pedir a um setor de correspondências que encontre todas as cartas já enviadas para você. Os envelopes não têm nomes do lado de fora, então o funcionário precisa testar sua chave em cada envelope do registro. Diga "comece no dia em que me mudei" e a busca será rápida e completa. Diga "comece no mês passado" e as cartas mais antigas nunca serão verificadas. Diga "comece no dia em que o prédio foi inaugurado" e nada será perdido, mas a busca demorará muito mais.

## Por que carteiras blindadas precisam de um ponto inicial

Os pagamentos blindados são criptografados para o destinatário, e nada na chain informa a quem pertencem as saídas. A carteira encontra seus próprios fundos por meio da descriptografia por tentativa: ela tenta descriptografar cada saída blindada com suas chaves de visualização e mantém as que funcionam ([ZIP 307](https://zips.z.cash/zip-0307)). Uma carteira leve também precisa baixar esses dados de um servidor de carteira leve para cada bloco que verifica, então a varredura consome largura de banda e tempo.

A altura de nascimento informa à carteira por onde ela pode começar com segurança. A documentação de Zkool explica que ela pula os blocos anteriores à altura de nascimento porque pode haver milhões de transações para verificar antes dela. A carteira também mantém o estado da árvore de compromissos das notes no bloco imediatamente anterior à altura de nascimento, para poder construir os caminhos Merkle necessários para gastar as notes encontradas depois. Nas bibliotecas de carteira Zcash, esse estado da árvore faz parte do registro de nascimento ([`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html)).

Uma frase de recuperação não pode incluir a altura de nascimento. Uma frase [BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) codifica apenas entropia aleatória e uma soma de verificação, então a altura de nascimento precisa ser registrada separadamente. ZODL descreve seu backup como as 24 palavras junto com uma altura de bloco opcional, a altura de nascimento da carteira ([ZODL suporte](https://support.zodl.com/article/12-backing-up-zodl)).

## Muito alta ou muito baixa

| Altura de nascimento informada | O que acontece | O que fazer |
|---|---|---|
| Igual ou um pouco anterior à primeira transação | Tudo é encontrado e a sincronização é tão curta quanto possível | Nada |
| Muito anterior à primeira transação | Tudo é encontrado, mas a primeira sincronização demora mais e usa mais dados | Nada, ou aguarde |
| Posterior à primeira transação | Os fundos recebidos antes da altura de nascimento não são encontrados, então o saldo e o histórico ficam incorretos | Restaure ou faça uma nova varredura usando uma altura anterior (veja abaixo) |

ZIP 326 observa que, tradicionalmente, é seguro usar uma altura de nascimento conservadoramente baixa. O guia de Zkool diz o mesmo do ponto de vista do usuário: o valor não precisa ser exato, mas deve ser inferior à altura de nascimento real.

Os fundos ocultados por uma altura de nascimento muito alta não estão perdidos. Eles continuam na chain e sob o controle das suas chaves; a carteira simplesmente nunca verificou esses blocos.

As carteiras também usam a altura de nascimento para decidir quais pools verificar. ZIP 326, que ainda é um rascunho, instrui as carteiras a não verificar a pool Orchard para uma conta cuja altura de nascimento seja posterior à atualização Ironwood (NU6.3, bloco 3,428,143), porque uma conta criada depois dessa atualização não tem como receber fundos na pool Orchard.

## Como encontrar sua altura de nascimento

- **ZODL.** A altura de nascimento aparece na tela de backup da frase de recuperação ([ZODL suporte](https://support.zodl.com/article/13-recovering-your-zodl-wallet)). Você pode abrir essa tela a qualquer momento pelo menu "...": Mais > Configurações avançadas > Zodl Frase de recuperação ([ZODL suporte](https://support.zodl.com/article/12-backing-up-zodl)).
- **Zkool.** Cada conta tem uma altura de nascimento, que você pode ver e alterar na página de edição da conta ([Zkool documentação](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** O comando `birthday` a exibe, e `recovery_info` exibe a frase semente junto com a altura de nascimento e o número de contas ([zingo-cli comandos](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/src/commands.rs)).
- **Zallet.** O guia de backup pede que você registre, para cada conta, a impressão digital da semente, o índice de conta ZIP 32, o nome da conta e a altura de nascimento ([Zallet livro](https://zcash.github.io/zallet/guide/backup.html)).
- **Outras carteiras.** Procure "birthday", "birth height" ou uma altura de bloco nas telas de backup ou configurações. Se sua carteira não mostrar nenhuma dessas informações, anote a data em que você a criou.
- **Ferramenta da wiki.** A ferramenta [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) estima uma altura com base na data que você informar.

## Se você não souber a altura

1. Encontre a data mais antiga em que a carteira poderia ter recebido ZEC: seu primeiro saque de uma corretora, um pagamento antigo ou o dia em que você instalou o aplicativo.
2. Use a ferramenta [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) na wiki: informe a data aproximada e ela retornará uma altura de bloco.
3. Em ZODL, use **Estimar altura do bloco** durante a restauração e escolha o ano e o mês em que começou a usar a carteira ([ZODL suporte](https://support.zodl.com/article/13-recovering-your-zodl-wallet)).
4. Caso contrário, use a altura de uma atualização da rede que tenha ocorrido antes dessa data. Qualquer bloco anterior à sua primeira transação serve, e estas alturas são fáceis de consultar:

| Atualização | Altura do bloco | Data (UTC) |
|---|---|---|
| Sapling | 419,200 | 29 de outubro de 2018 |
| Canopy | 1,046,400 | 18 de novembro de 2020 |
| NU5 | 1,687,104 | 31 de maio de 2022 |
| NU6 | 2,726,400 | 23 de novembro de 2024 |
| NU6.1 | 3,146,400 | 24 de novembro de 2025 |
| Ironwood (NU6.3) | 3,428,143 | 28 de julho de 2026 |
| NU7 | 3,543,405 | 6 de novembro de 2026 |

As alturas vêm do ZIP de cada atualização, e a página [Network Upgrades](../start-here/network-upgrades) lista todas elas. Para chegar a uma estimativa mais precisa, conte para trás a partir de uma altura conhecida: o intervalo entre blocos é de 75 segundos desde Blossom, em dezembro de 2019, cerca de 1,152 blocos por dia ([ZIP 208](https://zips.z.cash/zip-0208)), e de 25 segundos desde NU7, cerca de 3,456 por dia ([ZIP 218](https://zips.z.cash/zip-0218)). O tempo real entre blocos varia, então arredonde generosamente para blocos anteriores.

5. Se você não tiver nenhuma ideia, a altura de ativação de Sapling, 419,200, é baixa o suficiente para os fundos blindados de qualquer carteira restaurada a partir de uma frase de recuperação. Chaves blindadas derivadas de uma semente ([ZIP 32](https://zips.z.cash/zip-0032)) começam em Sapling, porque a derivação de semente especificada anteriormente para Sprout nunca foi usada. Fazer a varredura desde esse ponto demora bastante em um celular. zingo-cli também aceita `--birthday 0` para fazer a varredura desde o início da chain, o que seu README descreve como lento. Os endereços transparentes existem desde o lançamento, e uma carteira zcashd também pode ser anterior a Sapling; o livro de Zallet menciona isso ao explicar como sua migração zcashd escolhe uma altura de nascimento.

## Como corrigir uma altura de nascimento muito alta

- **ZODL.** Restaure novamente usando uma altura de nascimento anterior. Confirme que sua frase de recuperação está salva em backup, redefina o aplicativo pelo menu "..." (Mais > Configurações avançadas > Redefinir Zodl) e restaure usando a altura anterior. O artigo de suporte de ZODL sobre como fazer uma nova varredura de uma conta Keystone usa estas etapas ([ZODL suporte](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)).
- **Keystone com ZODL.** Se você emparelhar uma Keystone que já tenha ZEC com uma nova instalação de ZODL, ZODL só mostrará os fundos da Keystone a partir do momento do emparelhamento. A solução alternativa no mesmo artigo: redefina, restaure usando uma altura de nascimento anterior ao início dos depósitos na Keystone, coloque o celular no modo avião imediatamente, emparelhe a Keystone, depois desative o modo avião e deixe a carteira sincronizar.
- **Zkool.** Altere a altura de nascimento na página de edição da conta. Zkool então apaga os dados de sincronização da conta e sincroniza novamente a partir da nova altura, sem perder seus fundos ([Zkool documentação](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `rescan` apaga os dados da chain e sincroniza novamente a partir da altura de nascimento salva. Para usar uma altura anterior, restaure em um diretório `--data-dir` novo com um `--birthday` mais baixo, pois a restauração em um diretório que já contém uma carteira falha ([zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)).

## Como mover uma carteira zcashd para Zallet

Quando Zallet migra uma carteira zcashd, estima a altura de nascimento com base nas próprias transações da carteira. O livro de Zallet alerta que, se zebrad ainda não tiver sincronizado os blocos que contêm essas transações, em alguns casos a migração pode escolher uma altura posterior ao histórico da carteira sem apresentar nenhum erro, por exemplo, quando a atividade mais antiga ocorreu antes de Overwinter. Deixe zebrad chegar ao topo da chain antes de migrar ([Zallet livro](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)). O [guia de migração](../guides/migration-guide-zcashd-to-zebrad-zallet) explica o restante da migração.

## Como manter essa informação junto com seu backup

- Anote a altura de nascimento junto com sua frase de recuperação e o nome do aplicativo da carteira. ZODL trata as 24 palavras e a altura de bloco como um único backup.
- Se você adicionar contas depois, anote uma altura de nascimento para cada uma. Zallet registra uma por conta, e Zkool mantém uma por conta.
- A altura de nascimento é apenas um número de bloco. Ela não permite gastar nem revelar nada além de dar uma pista de quando a carteira foi criada, mas é necessária para restaurar, então guarde-a junto com a frase.

## Erros comuns

- Restaurar uma carteira antiga sem informar uma altura de nascimento. Zkool, por exemplo, usa a altura atual se você deixar o campo em branco durante a restauração (primeiro, pede que você confirme), então tudo que for anterior será ignorado.
- Estimar uma altura de nascimento a partir de uma data e arredondar na direção errada. Sempre arredonde para um bloco anterior, nunca posterior.
- Presumir que um saldo zero após a restauração significa que os fundos desapareceram. Confira primeiro a altura de nascimento.
- Começar no bloco 0 ou em Sapling pelo celular quando você sabe mais ou menos quando começou. Isso funciona, mas a sincronização pode demorar muito mais do que o necessário.
- Anotar a frase de recuperação, mas não a altura de nascimento.

## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Birthday height | O bloco a partir do qual uma carteira começa a fazer a varredura; deve ser igual ou anterior à primeira transação da carteira |
| Block height | O número de um bloco na chain, contado a partir do bloco gênese, que é o bloco 0 |
| Trial decryption | Tentar descriptografar cada saída blindada com suas chaves para descobrir quais são suas |
| Rescan | Apagar os dados sincronizados de uma carteira e verificar a chain novamente a partir de uma altura escolhida |
| Note commitment tree | O registro on-chain de notes blindadas; a carteira precisa do estado dessa árvore para provar, ao gastar, que uma note existe |

## Perguntas frequentes

A altura de nascimento faz parte da minha frase de recuperação? Não. Uma frase BIP 39 codifica apenas dados aleatórios e uma soma de verificação. Anote a altura de nascimento separadamente.

Restaurei minha carteira e o saldo está zerado. Meus fundos desapareceram? Não necessariamente. Se a altura de nascimento informada for posterior aos pagamentos recebidos, a carteira nunca verificou esses blocos. Restaure ou faça uma nova varredura usando uma altura anterior, conforme descrito acima.

Uma carteira somente para consulta também precisa de uma altura de nascimento? Sim. Zkool pede uma altura de nascimento quando você restaura uma conta a partir de uma chave, e zingo-cli precisa de `--birthday` com `--viewkey`. Consulte [Viewing Keys](../zcash-tech/viewing-keys).

Há algum problema se minha altura de nascimento for muito baixa? Apenas em relação ao tempo e aos dados. Nada é perdido.

Alguém pode usar minha altura de nascimento contra mim? Por si só, é apenas um número de bloco. Não dá acesso a fundos nem a transações; no máximo, dá uma pista de quando você começou a usar a carteira.

## Teste seus conhecimentos

Você restaura uma carteira que começou a usar em março de 2024 e informa a altura NU6, 2,726,400, como altura de nascimento. O que você verá?

<details>
<summary>Resposta</summary>

NU6 foi ativada em novembro de 2024, depois dos seus primeiros pagamentos, então tudo que foi recebido antes do bloco 2,726,400 não aparecerá no saldo nem no histórico. A altura NU5, 1,687,104 (maio de 2022), teria sido uma escolha segura. Restaure novamente usando essa altura ou outra anterior a março de 2024.
</details>

### Recursos

- [ZIP 326: NU6.3 Consequências para carteiras](https://zips.z.cash/zip-0326), a definição da altura de nascimento e as regras de varredura das pools Orchard e Ironwood (rascunho)
- [ZIP 307: Protocolo de light client para detecção de pagamentos](https://zips.z.cash/zip-0307)
- [ZIP 32: Carteiras determinísticas hierárquicas blindadas](https://zips.z.cash/zip-0032)
- [BIP 39: Código mnemônico para gerar chaves determinísticas](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [ZODL suporte: Como fazer backup da sua Zodl frase de recuperação](https://support.zodl.com/article/12-backing-up-zodl)
- [ZODL suporte: Como recuperar sua carteira Zodl](https://support.zodl.com/article/13-recovering-your-zodl-wallet)
- [ZODL suporte: Como fazer uma nova varredura de uma carteira Keystone](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)
- [Zkool documentação: Gerenciador de contas](https://hhanh00.github.io/zkool2/guide/accounts.html) e [Editar uma conta](https://hhanh00.github.io/zkool2/recipe/account.html)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)
- [Zallet livro: Backup](https://zcash.github.io/zallet/guide/backup.html) e [Migrando uma carteira zcashd](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)
- [`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html) em zcash_client_backend
- Alturas de ativação: [ZIP 205](https://zips.z.cash/zip-0205), [ZIP 251](https://zips.z.cash/zip-0251), [ZIP 252](https://zips.z.cash/zip-0252), [ZIP 253](https://zips.z.cash/zip-0253), [ZIP 255](https://zips.z.cash/zip-0255), [ZIP 258](https://zips.z.cash/zip-0258), [ZIP 259](https://zips.z.cash/zip-0259)
- [Ferramenta Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) na wiki do ZecHub

### Veja também

[Zcash Sincronização da carteira](../zcash-tech/zcash-wallet-syncing)

[Recuperação de fundos](../using-zcash/recovering-funds)

[Frases mnemônicas da semente](../zero-to-zero-knowledge/mnemonic-seed-phrases)

[Viewing Keys](../zcash-tech/viewing-keys)

[Atualizações da rede](../start-here/network-upgrades)

[Carteiras](../using-zcash/wallets)

[Ferramenta Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday)
