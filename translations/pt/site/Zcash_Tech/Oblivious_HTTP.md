# Oblivious HTTP (OHTTP) em carteiras Zcash

Oblivious HTTP (OHTTP) é um padrão IETF ([RFC 9458](https://www.rfc-editor.org/rfc/rfc9458.html)) para enviar uma solicitação por meio de um relay, de modo que nenhuma parte consiga ver quem você é e o que pediu. ZODL usa esse padrão para ocultar seu endereço IP dos servidores com os quais sua carteira sincroniza. No Android, essa é a conexão padrão desde ZODL 3.20.0 (novembro de 2026).

## Em resumo

* Um servidor de carteira leve não consegue ler suas transações blindadas, mas vê seu endereço IP e quando você está ativo (consulte [Nós de carteira leve](/zcash-tech/lightwallet-nodes)). OHTTP remove o endereço IP dessa situação.
* Sua carteira criptografa cada solicitação para o **gateway** e a envia por meio de um **relay**. O relay vê seu IP, mas não consegue ler a solicitação. O gateway lê a solicitação, mas só vê o endereço do relay.
* Sua privacidade depende de os operadores do relay e do gateway não combinarem seus registros. O projeto de ZODL faz com que os relays sejam operados por entidades independentes e, desde a versão 3.22.0, o app mostra Privada como ativa apenas quando todos os relays que ele pode usar estão na lista de entidades independentes.
* No ZODL para Android, **Privada** (OHTTP) é o modo de conexão padrão. **Pública** e **Manual** são as alternativas, e Tor continua disponível.
* Esse recurso cobre as solicitações da carteira aos próprios servidores, cotações de câmbio, conversões e chamadas à API de Flexa. Ele não cobre servidores personalizados, páginas da web e imagens de Flexa, nem links que você abre.

## Por que uma carteira leve precisa disso

Uma carteira leve solicita a um servidor blocos compactos, estados da árvore e informações sobre taxas, e entrega a ele as transações concluídas para serem transmitidas. Suas chaves permanecem no seu dispositivo, e o servidor não consegue ler valores blindados nem memorandos. O que ele pode descobrir com facilidade é seu endereço IP e o momento em que você está ativo. O modelo de ameaças do app de carteira [Zcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html) lista o endereço IP como um identificador que "poderia levar à identidade real do usuário".

Até agora, a principal forma de removê-lo era Tor. OHTTP é uma segunda forma, integrada à própria conexão da carteira.

## Como funciona

A configuração de ZODL OHTTP tem três etapas:

```
Wallet  →  Relay (one of several independent operators)  →  OHTTP gateway (ZODL)  →  lightwalletd → Zebra
```

Desde ZODL da versão Android 3.22.0 (30 de novembro), cada solicitação passa por um entre vários relays independentes, selecionados com pesos que ZODL assina. A lista de relays considerados independentes vem da configuração compartilhada do app de ZODL (app-config 1.2.0, a mesma lista usada pelo app para iOS), em vez de estar gravada no app. Se essa lista estiver ausente ou malformada, o app não considera nenhum relay independente e não oferece o modo Privada.

1. A carteira busca a configuração da chave pública do gateway e verifica sua assinatura (um envelope assinado com Ed25519, fixado no app). Ela busca essa configuração por meio do relay, usando uma consulta DNS-over-HTTPS como alternativa.
2. Ela codifica a solicitação como Binary HTTP ([RFC 9292](https://www.rfc-editor.org/rfc/rfc9292.html)) e a sela com HPKE ([RFC 9180](https://www.rfc-editor.org/rfc/rfc9180.html)) usando a chave do gateway.
3. O relay encaminha a solicitação selada sem alterações e remove cabeçalhos que poderiam identificar o cliente.
4. O gateway abre a solicitação, verifica se ela corresponde a uma lista fixa de destinos permitidos e a encaminha para lightwalletd ou para uma API autorizada (cotações de câmbio, conversões, Flexa). A resposta é selada novamente e transmitida da mesma forma, para que só a carteira consiga lê-la.

O que cada parte consegue ver, segundo o documento de arquitetura de ZODL:

| Parte | O que vê | O que não vê |
|:--|:--|:--|
| Relay | Seu endereço IP, o momento e o tamanho das solicitações e respostas seladas | O que você solicitou ou qual servidor responde |
| Gateway | O conteúdo das solicitações e respostas, o momento e o tamanho, o endereço do relay | Seu endereço IP |
| lightwalletd ou a API de terceiros | A solicitação encaminhada pelo gateway, o endereço do gateway | Seu endereço IP e o relay |

As solicitações são preenchidas até atingir classes de tamanho fixas (incrementos de 4 KiB; o envio de uma transação usa 16 ou 32 KiB), e as respostas também são preenchidas, para que o relay consiga inferir menos pelos tamanhos. O gateway não registra endereços de clientes e só registra os IDs das solicitações do relay em um formato que não pode ser associado aos registros do relay após uma reinicialização.

O gateway, a biblioteca cliente e um relay de teste são de código aberto em [zodl-inc/zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) (Rust, AGPL-3.0).

## Como usar no ZODL

ZODL para Android 3.20.0 alterou a tela do servidor (ícone de engrenagem em Configurações, depois **Configurações avançadas** e, em seguida, a opção de servidor) para oferecer três modos de conexão:

| Modo | O que faz |
|:--|:--|
| **Privada** | Usa os servidores de ZODL por meio de OHTTP. É o padrão para carteiras novas e para carteiras que usavam a seleção automática de servidor |
| **Pública** | Usa o servidor público mais rápido, com troca automática. Servidores públicos podem ver seu endereço IP, a menos que você ative Tor ou use uma VPN |
| **Manual** | Usa um servidor escolhido por você, inclusive um personalizado. Um servidor personalizado definido antes da atualização continua configurado como estava |

Se não for possível acessar o relay privado, ZODL não muda para outro modo por conta própria. Ele mostra uma tela que permite continuar aguardando ou mudar para servidores públicos, com uma opção Tor para ocultar seu IP neles. As conversões e as cotações de moedas ficam pausadas até que a conexão privada seja restabelecida. Se você mudou de modo nessa tela, a carteira volta automaticamente ao modo Privada assim que o relay voltar a funcionar. Uma escolha intencional dos modos Pública ou Manual nunca é alterada automaticamente.

Carteiras no modo Pública ou Manual exibem uma mensagem na tela inicial oferecendo a conexão privada, com uma opção "Agora não" que a oculta permanentemente.

O app para iOS de ZODL ainda não tinha lançado a conexão privada na versão 3.17.1 (outubro de 2026), embora o SDK de carteira para iOS de ZODL já inclua um cliente OHTTP. Consulte as notas de lançamento do app para saber quando o recurso estará disponível.

## OHTTP ou Tor?

Ambos ocultam seu endereço IP do servidor da carteira. Eles oferecem vantagens e desvantagens diferentes:

| | OHTTP (Privada do ZODL) | Tor |
|:--|:--|:--|
| Saltos entre você e o servidor | Um relay e o gateway | Um circuito de três relays Tor operados por voluntários |
| Quem não pode conspirar | O operador do relay e ZODL, como operador do gateway | Os relays de entrada e saída do seu circuito |
| Velocidade | Um salto extra no caminho | Mais lento: o roteamento onion adiciona latência, então a sincronização demora mais |
| Quais servidores | Apenas os servidores de ZODL | Qualquer servidor, inclusive o seu ou um personalizado |
| O que o operador do servidor ainda descobre | Suas solicitações (por meio do gateway), mas não seu IP | Suas solicitações, mas não seu IP |

Nenhum dos dois oculta o que você solicita de quem responde à solicitação. Essa é a questão estudada pela pesquisa sobre [recuperação privada de informações](/zcash-tech/private-information-retrieval). Se você não quiser confiar suas solicitações ao gateway de ZODL, use o modo Manual com Tor ou [execute seu próprio servidor](/zcash-tech/lightwallet-nodes).

## Erros comuns

**Achar que OHTTP oculta tudo.** Ele oculta seu endereço IP dos servidores. O gateway de ZODL ainda vê quais blocos compactos e transações sua carteira solicita, e o relay ainda vê que seu endereço IP se conecta a ele, quando isso acontece e quanto dados são enviados.

**Supor que o recurso cobre servidores personalizados.** Um servidor personalizado no modo Manual é acessado diretamente, a menos que você ative Tor. A tela do servidor o identifica como "Personalizado · não privado".

**Supor que o recurso cobre tudo no app.** As páginas da web e as imagens de Flexa, assim como os links que você abre, são carregados diretamente. ZODL pergunta antes de abrir páginas de Flexa usando a conexão privada e não baixa as imagens de Flexa dessa forma.

**Supor que não é possível associar o relay ao gateway.** A garantia de OHTTP só vale enquanto os dois operadores não combinarem seus registros. O documento de arquitetura de ZODL afirma claramente que OHTTP não aborda a correlação de horários e tamanhos feita por operadores que conspiram entre si.

## Páginas relacionadas

* [Nós de carteira leve](/zcash-tech/lightwallet-nodes): o que um servidor de carteira leve faz e consegue ver, e como trocar de servidor
* [Quem pode ver suas Zcash Payment](/start-here/who-can-see-your-zcash-payment): uma visão para iniciantes sobre a privacidade na rede
* [Recuperação privada de informações](/zcash-tech/private-information-retrieval): pesquisa sobre como ocultar quais dados uma carteira solicita
* [ZODL](/zcash-organizations/zodl): a organização por trás da carteira

## Onde posso saber mais?

* [RFC 9458: Oblivious HTTP](https://www.rfc-editor.org/rfc/rfc9458.html)
* [repositório zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) e seu [documento de arquitetura](https://github.com/zodl-inc/zodl-ohttp/blob/main/docs/architecture.md)
* [ZODL para o Androidregistro de alterações](https://github.com/zodl-inc/zodl-android/blob/main/CHANGELOG.md) (3.20.0, 3.22.0)

**Última atualização:** novembro de 2026
