[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Mensageiros seguros

Um mensageiro seguro mantém o conteúdo de uma conversa legível apenas para as pessoas que participam dela. Esta página explica o que a criptografia de ponta a ponta (E2EE) oferece a você, quais são seus limites e apresenta quatro formas de trocar mensagens com privacidade, incluindo o envio de mensagens criptografadas com o próprio Zcash.

## O que a criptografia de ponta a ponta faz

Com E2EE, as mensagens são criptografadas no dispositivo de quem as envia e descriptografadas apenas no dispositivo de quem as recebe. O provedor do aplicativo e qualquer pessoa monitorando a rede podem transmitir a mensagem, mas não conseguem lê-la.

- **Privacidade.** Apenas o destinatário pretendido pode ler o conteúdo; nem mesmo a empresa que opera o serviço consegue lê-lo.
- **Segurança.** Os dados interceptados permanecem ilegíveis durante a transmissão e nos servidores do provedor, a menos que alguém tenha as chaves.
- **Controle.** Você decide quem guarda suas mensagens, arquivos e chaves.

> **Conheça os limites.** A E2EE protege o conteúdo, mas não tudo o que o cerca. Dependendo do aplicativo, o provedor ainda pode ver quem conversa com quem, quando e de onde. Ela também não protege um celular que já foi comprometido nem mensagens salvas em um backup desprotegido. Escolha um aplicativo pelo que ele oculta, não apenas pela palavra "criptografado".

## Comparação das opções

| Opção | Precisa de conta | Para que serve | O que vale saber |
| --- | --- | --- | --- |
| Memorandos criptografados do Zcash | Uma carteira Zcash | Notas privadas curtas enviadas com um pagamento blindado | 512 bytes por transação, taxa baixa, a entrega leva pelo menos um bloco |
| Signal | Número de telefone para se registrar | Conversas e chamadas privadas do dia a dia | Grátis; nomes de usuário permitem que você evite compartilhar seu número com os contatos |
| Bison Relay | Nenhuma | Mensagens sem contas e com metadados mínimos | Cada mensagem enviada e recebida é paga individualmente pela Decred Lightning Network |
| Session | Nenhuma (sem telefone ou e-mail) | Conversas com metadados mínimos e onion routing | Problemas de financiamento em 2026; veja a nota abaixo |

## Memorandos criptografados do Zcash

As carteiras Zcash para desktop e celular podem enviar uma mensagem criptografada junto com uma transação blindada. O memorando pode ter até 512 bytes, e a taxa é inferior a 1 centavo de dólar. Devido à forma como as transações blindadas são detectadas e à frequência com que os blocos são produzidos, uma mensagem pode levar um minuto ou mais para chegar.

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

Baixe uma carteira em [z.cash/wallets](https://z.cash/wallets).

## Signal

O Signal é um mensageiro gratuito e fácil de usar, com criptografia de ponta a ponta. Você não precisa de experiência prévia, e ele é uma boa opção padrão para a maioria das pessoas que querem conversas e chamadas privadas.

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Baixe o Signal](https://signal.org/download/)

## Bison Relay

O Bison Relay foi lançado em 2022 e não precisa de contas. Cada mensagem enviada e recebida é paga individualmente pela Decred Lightning Network. O objetivo é eliminar contas, manter os metadados ao mínimo e dificultar a censura.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Baixe o Bison Relay](https://bisonrelay.org/download)

## Session

O Session é um mensageiro com criptografia de ponta a ponta, desenvolvido para minimizar metadados sensíveis. Você cria uma conta sem número de telefone ou endereço de e-mail, e as mensagens trafegam por uma rede com onion routing, para que nenhum servidor central veja seu endereço IP junto com suas mensagens.

![Session App](/content-images/logo-black-9e799f2b06.webp)

> **Status.** Em abril de 2026, a Session Technology Foundation informou que sua equipe remunerada havia parado de trabalhar e que as doações cobririam apenas os serviços essenciais até 8 de jul de 2026, deixando a manutenção do aplicativo a cargo de voluntários ([It's FOSS](https://itsfoss.com/news/session-call-for-donations/)). Em outubro de 2026, publicou a especificação Protocol v2, que adiciona sigilo futuro e criptografia pós-quântica, mas a v2 ainda não havia sido totalmente lançada ([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). Verifique o status atual do projeto antes de confiar nele.

[Baixe o Session](https://getsession.org)
