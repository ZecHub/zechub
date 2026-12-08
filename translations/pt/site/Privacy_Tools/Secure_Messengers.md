[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Mensageiros seguros

## Resumo

* A criptografia de ponta a ponta (E2EE) significa que somente quem envia e quem recebe podem ler uma mensagem. O provedor do aplicativo não consegue lê-la.
* A E2EE protege a privacidade, mantém os dados seguros durante a transmissão e quando estão armazenados e dá aos usuários controle sobre as próprias informações.
* Esta página aborda memorandos criptografados de Zcash, Signal, BisonRelay e Session. Cada um oculta uma quantidade diferente de metadados.
* Signal e iMessage adicionaram troca de chaves pós-quântica para se defender contra ataques de "colete agora, descriptografe depois".
* Um memorando de Zcash viaja dentro de um pagamento blindado: até 512 bytes por saída blindada, entregue quando a transação é confirmada e a carteira do destinatário sincroniza.

## Explicação principal

### Criptografia de ponta a ponta

Entre os mensageiros seguros, a criptografia de ponta a ponta é um método de segurança que mantém uma conversa protegida. Enquanto as mensagens passam de um dispositivo para outro, ninguém, incluindo o aplicativo de comunicação usado para enviá-las e terceiros, consegue ler as mensagens protegidas. Além disso, muitos provedores de serviços de mensagens inovadores e conhecidos, como Facebook, WhatsApp e Zoom, já estão usando a tecnologia de criptografia de ponta a ponta.

### Por que a E2EE é necessária?

A tecnologia de criptografia de ponta a ponta é fundamental para oferecer mais proteção em situações que exigem segurança dos dados, incluindo, entre outros, os setores financeiro, de comunicação e de saúde. Ela permite que organizações cumpram com facilidade as leis e regulamentações de privacidade e segurança de dados.

**Privacidade dos dados**: Com a criptografia de ponta a ponta, somente o destinatário pretendido de uma mensagem ou de dados pode acessá-los e descriptografá-los. Isso significa que nem mesmo o provedor do serviço de mensagens, como Facebook e WhatsApp, consegue ler o conteúdo. Esse alto nível de privacidade dos dados é importante para usuários e organizações que não querem que informações confidenciais sejam divulgadas, como transações financeiras, comunicações comerciais ou conversas privadas que possam ser acessadas sem autorização.

**Segurança dos dados**: Esse alto nível de proteção tecnológica permite proteger os dados contra possíveis violações, tanto durante a transmissão quanto quando estão armazenados.
Enquanto trafegam por servidores ou pela internet, os dados ficam expostos a vários fatores que os tornam vulneráveis à interceptação por usuários não autorizados, como hackers. Com a tecnologia de criptografia de ponta a ponta, os dados transmitidos podem ser interceptados, mas permanecem ilegíveis enquanto quem os enviou ou recebeu não tiver a chave de criptografia. Isso pode reduzir as violações de dados e manter seguras as comunicações de pessoas e organizações.

**Confiança e controle do usuário**: Com a criptografia de ponta a ponta, pessoas e organizações podem se comunicar livremente, pois sabem que suas mensagens, arquivos e outras informações confidenciais estão protegidos contra acesso não autorizado. Além disso, a tecnologia ajuda a proteger pessoas e organizações contra ações governamentais e vigilância.

### Proteção pós-quântica

Um computador quântico suficientemente potente poderia quebrar a troca de chaves que a maioria dos mensageiros usa hoje. Atacantes podem salvar mensagens criptografadas agora e esperar até esse dia. Esse risco é chamado de "colete agora, descriptografe depois".

Equipes de mensageiros começaram a adicionar criptografia pós-quântica aos métodos clássicos. Signal adicionou o handshake [PQXDH](https://signal.org/blog/pqxdh/) em 2023. Em outubro de 2025, adicionou o [Sparse Post Quantum Ratchet (SPQR)](https://signal.org/blog/spqr/), que funciona junto com o Double Ratchet existente. Juntos, eles formam o Triple Ratchet, para que uma mensagem continue protegida mesmo que uma das duas camadas seja quebrada. Apple adicionou [PQ3](https://security.apple.com/blog/imessage-pq3/) ao iMessage no iOS 17.4.

Zcash memos enfrentam a mesma questão. Os textos cifrados das notes blindadas são públicos na chain. Alguém que também conheça o endereço de recebimento pode salvá-los agora e tentar descriptografá-los depois. [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum) explica o que está protegido hoje e o que está em andamento.

### Alguns mensageiros seguros populares

**Memorandos criptografados de Zcash**

As carteiras de Zcash que aceitam memorandos blindados permitem que os usuários anexem mensagens criptografadas a pagamentos blindados. Cada saída blindada tem seu próprio campo de memorando de 512 bytes; não se trata de um limite único de 512 bytes para toda a transação. Consulte [Memos](/using-zcash/memos) para ver o formato do texto e o suporte das carteiras. As taxas de transação são pagas em ZEC, e [ZIP 317](https://zips.z.cash/zip-0317) define uma taxa convencional que depende da complexidade da transação. O custo em dólares americanos também muda com a taxa de câmbio de ZEC, então não há garantia de que a taxa será inferior a 1 centavo de dólar. Confira a cotação da taxa na carteira antes de enviar. A entrega da mensagem depende da propagação da transação, da política de confirmação e da sincronização da carteira do destinatário; não é um chat instantâneo.

Experimente: https://z.cash/wallets 

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

**Aplicativo Signal**

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

O mensageiro privado Signal é um aplicativo de mensagens seguro que oferece privacidade de dados no mais alto nível. O aplicativo de mensagens privadas Signal é gratuito e fácil de usar; os usuários não precisam de experiência prévia. O aplicativo Signal usa criptografia de ponta a ponta para garantir que sua comunicação seja totalmente privada. Quem quiser enviar mensagens privadas com segurança deve considerar usar o aplicativo de mensagens privadas Signal, pois ele reduzirá muito as vulnerabilidades de cibersegurança e a pegada de dados.

Experimente: [https://signal.org/download/](https://signal.org/download/)

**BisonRelay**

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

O aplicativo Bison Relay estreou em 2022. O Bison Relay não depende de os usuários terem contas — inacreditável! Nele, cada mensagem enviada e recebida é paga individualmente pela Decred Lightning Network. O único objetivo do aplicativo é eliminar por completo a necessidade de contas e, ao mesmo tempo, minimizar os metadados. Além disso, o Bison Relay pôs fim à forma como a censura costuma ser aplicada.

Experimente: [https://bisonrelay.org/download](https://bisonrelay.org/download)

**Aplicativo Session**

![Session App](/content-images/logo-black-9e799f2b06.webp)

Se você ainda não sabe o que é o aplicativo Session, não se preocupe! Aqui vai uma breve apresentação: Session é um dos mensageiros que usam criptografia de ponta a ponta. O aplicativo foi criado para minimizar metadados confidenciais. O aplicativo Session foi desenvolvido para pessoas que querem privacidade absoluta e liberdade de qualquer forma de vigilância. No aplicativo Session, os usuários podem criar uma conta sem número de telefone ou endereço de e-mail, o que significa que ela é totalmente anônima. Os usuários podem enviar mensagens com segurança pela rede, sem deixar rastros, então não há nada que possa vazar.

Experimente: [https://getsession.org](https://getsession.org)

### Resumo

A criptografia de ponta a ponta é importante porque fortalece a proteção da privacidade, reforça a segurança dos dados e permite que os usuários mantenham controle total sobre as próprias informações enquanto elas trafegam por redes e dispositivos, respondendo assim a preocupações fundamentais da era digital.

## Visual / analogia

Um mensageiro comum funciona como um cartão-postal. Cada agência dos correios no caminho pode lê-lo. Um mensageiro com criptografia de ponta a ponta funciona como uma caixa trancada, e somente o destinatário tem a chave. Os correios transportam a caixa, mas não conseguem abri-la.

A proteção pós-quântica adiciona uma segunda fechadura de um tipo novo. Para abrir a caixa, um ladrão precisa arrombar as duas fechaduras.

Um memorando de Zcash é uma note colocada dentro da caixa trancada de um pagamento blindado.

## Erros comuns

- **Tratar E2EE como anonimato total.** A E2EE oculta o conteúdo de uma mensagem. Dependendo do aplicativo, metadados como quem conversa com quem e quando podem continuar visíveis. Session e BisonRelay foram criados para reduzi-los.
- **Usar memorandos de Zcash como chat instantâneo.** Um memorando chega depois que a transação se propaga, é confirmada e a carteira do destinatário sincroniza.
- **Contar um memorando por transação.** Cada saída blindada tem seu próprio campo de memorando de 512 bytes.
- **Esperar um memorando em um pagamento transparente.** Os memorandos viajam com saídas blindadas. Envie para um endereço blindado ou unificado.
- **Entender "pós-quântico" como "concluído".** As camadas pós-quânticas do Signal protegem as chaves das mensagens. Os textos cifrados blindados de Zcash na chain ainda não são pós-quânticos. Consulte [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum).

## Páginas relacionadas

- [Memos](/using-zcash/memos): formato do texto e suporte das carteiras para memorandos de Zcash.
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum): contra o que Zcash protege hoje em ataques quânticos.
- [Post-Quantum Security](/zcash-tech/post-quantum-security): como funciona o risco quântico e como Zcash se prepara para ele.
- [PGP Encryption](/privacy-tools/pgp-encryption): e-mail criptografado com suas próprias chaves.
- [Tor e I2P](/privacy-tools/tor-and-i2p): oculte seu endereço IP e os metadados da rede.
- [Web Browsers](/privacy-tools/web-browsers): navegadores com foco em privacidade e HTTPS pós-quântico.
