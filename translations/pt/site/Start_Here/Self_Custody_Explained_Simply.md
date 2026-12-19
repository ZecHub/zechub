<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Self_Custody_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Autocustódia explicada de forma simples

## Resumo

- **Autocustódia** significa que você guarda as chaves da sua ZEC, sem corretora ou empresa intermediária.
- Sua **frase semente**, geralmente com 24 palavras, *é* sua carteira. Seu celular é apenas uma janela para ela.
- Anote duas coisas: a **frase semente** e a **altura do aniversário da carteira**. Mantenha ambas offline.
- Ninguém pode redefinir sua frase semente. Se você a perder e também perder o dispositivo, os fundos se vão. Se outra pessoa obtiver a frase, os fundos serão dela.
- A autocustódia, por si só, não torna o ZEC privado. Escolha uma carteira que **suporte ZEC blindados**.

---

## Para quem é este conteúdo

- Qualquer pessoa que esteja tirando ZEC de uma corretora pela primeira vez
- Novos usuários de carteira que acabaram de receber 24 palavras e ouviram que deveriam "fazer backup delas"
- Qualquer pessoa que esteja escolhendo entre uma carteira para celular, uma carteira de hardware e deixar os fundos em uma corretora

<br/>

## De quem são as chaves?

No início de 2019, 115.000 pessoas descobriram que suas criptomoedas não eram realmente delas.

Gerald Cotten, fundador da QuadrigaCX, havia morrido na Índia. Segundo relatos, ele era a única pessoa com acesso às carteiras frias da corretora. Quando os clientes tentaram sacar o dinheiro, surgiu um problema: ninguém mais conseguia acessar as carteiras.

A dívida era de cerca de C$250 milhões. No fim, descobriram que as carteiras estavam vazias, pois os fundos já haviam sido retirados meses antes da morte dele.

O aspecto mais desconfortável não foi apenas o colapso de uma corretora. Milhares de pessoas haviam confiado a outra pessoa as chaves do próprio dinheiro.

Zcash passou dez anos garantindo que ninguém pudesse ver seu dinheiro. Nada disso importa se outra pessoa o controla.

<br/>

## O que significa autocustódia

Quando seu ZEC fica em uma corretora, ela guarda as chaves. Você tem um saldo na conta e uma promessa. Se a corretora bloquear saques, sofrer um ataque hacker ou fechar, seu acesso dependerá dela.

Com a autocustódia, as chaves ficam em uma carteira que você controla. Ninguém pode congelar seus fundos nem bloquear um pagamento.

Isso também importa para a privacidade. Os saldos em corretoras costumam ser transparentes e vinculados à sua identidade. Por isso, a privacidade blindada só começa quando seu ZEC está em uma carteira blindada que você controla. Veja [Privacidade blindadaZcash explicada de forma simples](/start-here/shielded-zcash-explained-simply).

A contrapartida é a responsabilidade. Sem uma empresa no meio, não existe botão para "esqueci minha senha".

<br/>

## Escolha sua contrapartida

Toda forma de guardar ZEC pode falhar. Saiba como cada uma pode falhar antes de escolher.

| Opção | Vantagens | Desvantagens |
|---|---|---|
| **Exchange** (custodial) | Fácil para comprar e vender. Permite redefinir senhas e oferece suporte | Não é autocustódia. A corretora pode congelar, perder ou usar indevidamente os fundos. Geralmente, os saldos são transparentes e vinculados à sua identidade |
| **Hot wallet** (phone or computer app) | Gratuita e rápida de configurar. Boa para pagamentos blindados do dia a dia | A segurança depende do dispositivo. Malware, roubo ou a perda do celular sem backup podem fazer você perder tudo |
| **Hardware wallet** (cold) | As chaves nunca ficam em um dispositivo conectado à internet. Boa para economias maiores | Custa dinheiro. Exige etapas adicionais de configuração. Muitos modelos só suportam ZEC transparentes |

Com a autocustódia, os problemas mais comuns são perder a frase semente, ter a frase semente roubada e acessar um site de phishing que pede para você "verificar" suas palavras. Tudo a seguir trata de como evitar esses três problemas.

<br/>

## Sua frase semente é sua carteira

Quando você cria uma carteira, ela mostra uma **frase semente**, também chamada de frase de recuperação. Na maioria das carteiras Zcash, ela tem 24 palavras; algumas usam 12. Todas as chaves e endereços da sua carteira são derivados dessas palavras.

Por isso, seu celular não é exatamente a carteira. Se ele quebrar, você instala uma carteira em um novo dispositivo, insere as mesmas palavras e seus fundos reaparecem. Se outra pessoa inserir suas palavras, ela fica com seus fundos.

Para ver como as palavras se transformam em chaves, leia [Frases semente mnemônicas](/zero-to-zero-knowledge/mnemonic-seed-phrases).

<br/>

## O que anotar

| Anote | Por quê |
|---|---|
| **Frase semente**, na ordem correta e com a grafia exata | Restaura seus fundos em qualquer carteira compatível |
| **Altura do aniversário da carteira**, a altura do bloco em que a carteira foi criada | Indica à carteira restaurada de onde começar a varredura. Sem essa informação, a restauração pode demorar muito mais |
| **Qual aplicativo de carteira você usou** | Ajuda caso você precise restaurar no mesmo aplicativo ou se a carteira exigir um processo especial de recuperação |

As carteiras Zcash precisam fazer uma varredura na blockchain para encontrar seus pagamentos blindados. Por isso, a altura do aniversário da carteira é importante. Muitas carteiras a mostram ao lado da frase semente. Se você não tiver essa informação, uma estimativa anterior é mais lenta, mas mais segura do que uma estimativa recente demais.

<br/>

## Como fazer backup

**Faça:**

- Escreva à mão em papel ou grave em uma placa de metal.
- Guarde cópias em **dois locais seguros e separados**, para que um incêndio, uma enchente ou uma mudança não destrua ambas.
- Confira cada palavra quando a carteira pedir que você as confirme.
- Se quiser testar seu backup, restaure-o em um dispositivo em que você já confia e somente enquanto a carteira tiver um valor pequeno.

**Não faça:**

- Tire uma foto ou captura de tela.
- Salve em notas na nuvem, e-mail, aplicativos de mensagens ou em um documento no computador.
- Digite em qualquer site, formulário ou "validador de carteira".
- Compartilhe com alguém. Funcionários de suporte, moderadores e desenvolvedores de verdade **nunca** pedirão essa informação. Qualquer pedido da sua frase semente é um golpe.
- Deixe de anotar a altura do aniversário da carteira. A restauração ainda funciona, mas pode demorar muito mais.

<br/>

## Quais carteiras blindadas funcionam com hardware

Nem toda carteira pode guardar ZEC blindados, e isso é mais importante no caso das carteiras de hardware. Em dezembro de 2026, a lista de carteiras ZecHub [](/using-zcash/wallets) mostra Trezor e SafePal, além de aplicativos multimoeda como Trust Wallet, Exodus e Coinomi, que suportam apenas ZEC transparentes. Keystone suporta ZEC blindados quando emparelhado com uma carteira blindada como Zodl, e Ledger oferece suporte por meio do Ledger Wallet Desktop. O suporte muda, então confira a linha **Pools** na lista de carteiras antes de escolher e procure por **Ironwood**.

Para configurações de hardware, veja [Keystone com Zodl](/guides/keystone-zashi), [Ledger ZEC blindados](/guides/ledger-shielded-zec) e [Assinatura fria blindada](/zcash-tech/shielded-cold-signing).

<br/>

## O que um backup não cobre

- **Uma chave de visualização não é um backup.** Ela pode mostrar seu saldo e histórico, mas não permite gastar fundos. Veja [Chaves de visualização](/zcash-tech/viewing-keys).
- **Carteiras mais antigas podem exigir um processo especial de recuperação.** Isso inclui arquivos `wallet.dat` e configurações antigas de Sprout ou Sapling. Veja [Recuperação de fundos](/using-zcash/recovering-funds).

<br/>

## Se algo der errado

- **Celular perdido ou quebrado:** instale uma carteira em um novo dispositivo, restaure usando sua frase semente e informe a altura do aniversário da carteira. Se alguém puder acessar o celular antigo, transfira seus fundos para uma carteira totalmente nova, com uma nova frase semente.
- **Alguém pode ter visto ou copiado sua frase semente:** trate-a como roubada. Crie imediatamente uma carteira com uma nova frase semente e transfira tudo para ela.
- **Você perdeu a frase semente, mas ainda tem o celular:** abra a carteira e anote a frase semente novamente agora, enquanto ainda pode fazer isso. Se o aplicativo não a mostrar, crie uma carteira nova, faça o backup corretamente e transfira seus fundos para ela.
- **Você perdeu os dois:** ninguém poderá recuperar os fundos.

<br/>

## Coloque em prática

1. Escolha na [lista de carteiras](/using-zcash/wallets) uma carteira autocustodiante que suporte Ironwood.
2. Anote à mão a frase semente e a altura do aniversário da carteira e guarde duas cópias em locais separados.
3. Envie primeiro uma quantia pequena e depois transfira o restante do seu ZEC da corretora para seu endereço blindado.

<br/>

## Recursos

- [NPR: Mistério das criptomoedas: carteiras da Quadriga estão vazias, colocando em dúvida o destino de US$ 137 milhões (mar 2019)](https://www.npr.org/2019/03/06/700651500/crypto-mystery-quadrigas-wallets-are-empty-putting-fate-of-137-million-in-doubt)
- [CBC News: a morte do fundador da QuadrigaCX e os fundos desaparecidos (fev 2019)](https://www.cbc.ca/1.5002955)
- [Wikipedia: QuadrigaCX](https://en.wikipedia.org/wiki/QuadrigaCX)

<br/>

## Páginas relacionadas

- [Privacidade blindadaZcash explicada de forma simples](/start-here/shielded-zcash-explained-simply)
- [Carteiras](/using-zcash/wallets)
- [Frases semente mnemônicas](/zero-to-zero-knowledge/mnemonic-seed-phrases)
- [Recuperação de fundos](/using-zcash/recovering-funds)
- [Chaves de visualização](/zcash-tech/viewing-keys)
- [Assinatura fria blindada](/zcash-tech/shielded-cold-signing)
