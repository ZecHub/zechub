[![Editar página](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Mensageiros seguros

Um mensageiro seguro mantém o conteúdo de uma conversa legível apenas para as pessoas que participam dela. Esta página explica o que a criptografia de ponta a ponta (E2EE) oferece, quais são seus limites e quatro maneiras de trocar mensagens com privacidade, incluindo o envio de mensagens criptografadas com o próprio Zcash.

## O que a criptografia de ponta a ponta faz

Com E2EE, as mensagens são criptografadas no dispositivo do remetente e descriptografadas apenas no do destinatário. O provedor do aplicativo e qualquer pessoa que monitore a rede podem transmitir a mensagem, mas não podem lê-la.

- **Privacidade.** Somente o destinatário pretendido pode ler o conteúdo, nem mesmo a empresa que opera o serviço.
- **Segurança.** Os dados interceptados permanecem ilegíveis durante a transmissão e nos servidores do provedor, a menos que alguém tenha as chaves.
- **Controle.** Você decide quem guarda suas mensagens, arquivos e chaves.

> **Conheça os limites.** A E2EE protege o conteúdo, não tudo o que o cerca. Dependendo do aplicativo, o provedor ainda pode ver quem conversa com quem, quando e de onde. Ela também não protege um telefone que já foi comprometido nem mensagens salvas em um backup desprotegido. Escolha um aplicativo pelo que ele oculta, não apenas pela palavra "criptografado".

## Comparação das opções

| Opção | Conta necessária | Para que serve | O que é importante saber |
| --- | --- | --- | --- |
| Memós criptografados do Zcash | Uma carteira Zcash | Notas privadas curtas enviadas com um pagamento protegido | 512 bytes por transação, pequena taxa, entrega leva pelo menos um bloco |
| Signal | Número de telefone para se registrar | Conversas e chamadas privadas do dia a dia | Gratuito; nomes de usuário permitem evitar compartilhar seu número com os contatos |
| Bison Relay | Nenhuma | Mensagens sem contas, com metadados mínimos | Cada mensagem enviada é paga individualmente pela Decred Lightning Network |
| Session | Nenhuma (sem telefone ou e-mail) | Conversas com metadados mínimos e roteamento em cebola | Problemas de financiamento em 2026; veja a observação abaixo |

## Memós criptografados do Zcash

As carteiras desktop e móveis Zcash podem enviar uma mensagem criptografada junto com uma transação protegida. O memo pode ter até 512 bytes, e a taxa é inferior a um centavo de dólar. Devido à forma como as transações protegidas são detectadas e à frequência com que os blocos são produzidos, uma mensagem pode levar um minuto ou mais para chegar.

![Memorandos criptografados do Zcash](/content-images/Zcash-1177103374-7bca37eb4d.webp)

Obtenha uma carteira em [z.cash/carteiras](https://z.cash/wallets).

## Signal

O Signal é um mensageiro gratuito e fácil de usar, com criptografia de ponta a ponta. Não é preciso ter experiência prévia, e é uma boa opção padrão para a maioria das pessoas que querem conversas e chamadas privadas.

![Aplicativo Signal](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Baixar o Signal](https://signal.org/download/)

## Bison Relay

O Bison Relay foi lançado em 2022 e não exige contas. Cada mensagem enviada e recebida é paga individualmente pela Decred Lightning Network. O objetivo é eliminar as contas, manter os metadados no mínimo e dificultar a censura.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Baixar Bison Relay](https://bisonrelay.org/download)

## Session

O Session é um mensageiro criptografado de ponta a ponta desenvolvido para minimizar metadados sensíveis. Você cria uma conta sem número de telefone ou endereço de e-mail, e as mensagens trafegam por uma rede com roteamento em cebola, para que nenhum servidor central veja seu endereço IP junto com suas mensagens.

![Aplicativo Session](/content-images/logo-black-9e799f2b06.webp)

> **Status.** Em abril de 2026, a Session Technology Foundation informou que seus funcionários remunerados haviam parado de trabalhar e que as doações cobririam apenas os serviços essenciais até 8 de julho de 2026, deixando a manutenção do aplicativo a cargo de voluntários ([É FOSS](https://itsfoss.com/news/session-call-for-donations/)). Em outubro de 2026, publicou a especificação do Protocolo v2, que adiciona sigilo futuro e criptografia pós-quântica, mas a v2 ainda não havia sido totalmente lançada ([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). Verifique o status atual do projeto antes de confiar nele.

[Obter sessão](https://getsession.org)