<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) é um pacote de software criptográfico que oferece comunicação segura por canais inseguros. O PGP usa uma combinação de criptografia e assinaturas digitais para garantir que apenas o destinatário pretendido possa ler uma mensagem e que o remetente seja quem afirma ser.

> **Conheça os limites.** O PGP criptografa o corpo da mensagem e quaisquer anexos. Ele não oculta quem está escrevendo para quem nem a linha de assunto, e não oferece sigilo futuro: qualquer pessoa que obtenha sua chave privada mais tarde poderá ler mensagens antigas salvas no disco. Para conversas ao vivo, consulte [Mensageiros seguros](/privacy-tools/secure-messengers).

## Ferramentas

| Ferramenta | Plataforma | Observações |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | A implementação de referência gratuita e de código aberto. No Windows, vem com [Gpg4win](https://www.gpg4win.org/); no macOS, com o [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | O suporte a OpenPGP vem integrado desde a versão 78, então não é necessário instalar software adicional. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Extensão de navegador gratuita e de código aberto que adiciona PGP a serviços de webmail, como o Gmail. |

Mais opções estão disponíveis em [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Gere suas chaves

O PGP funciona com um par de chaves: uma **chave pública** que você compartilha e uma **chave privada** que mantém em segredo.

<PointList>

<PointItem n="1" title="Abra seu software PGP">

Use uma das ferramentas acima.

</PointItem>

<PointItem n="2" title="Crie uma nova chave">

Clique em **Gerar chave** e informe seu nome e endereço de e-mail.

</PointItem>

<PointItem n="3" title="Escolha o tipo de chave">

Aceite a opção padrão moderna (Curve25519), se o seu software oferecer essa opção. Se escolher RSA, use pelo menos 3072 bits; 4096 é comum. Uma chave mais longa é mais forte, mas apenas até certo ponto.

</PointItem>

<PointItem n="4" title="Proteja-a com uma frase secreta">

Clique em **Gerar**. A frase secreta que você definir criptografa sua chave privada no disco, então escolha uma longa e exclusiva.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Use o PGP para e-mail

Para escrever a alguém, você precisa da **chave pública** dessa pessoa. Sua ferramenta PGP a usa para criptografar a mensagem, e o resultado fica ilegível para qualquer pessoa sem a **chave privada** do destinatário. O destinatário descriptografa a mensagem com a própria chave privada.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Criptografe um e-mail

1. Abra seu software PGP e o e-mail que você quer criptografar.
2. Selecione a chave pública do destinatário.
3. Clique em **Criptografar**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Descriptografe um e-mail

1. Abra seu software PGP e o e-mail criptografado.
2. Clique em **Descriptografar**.
3. Digite sua frase secreta. Sua chave privada permanece no seu chaveiro de chaves; você não precisa colá-la em lugar algum.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Boas práticas

- **Mantenha sua chave privada em segurança.** Ela é a parte mais importante do par. Qualquer pessoa que a obtenha poderá ler todas as mensagens criptografadas com sua chave pública.
- **Proteja-a com uma frase secreta forte.** A frase secreta impede que alguém que copie o arquivo da sua chave consiga usá-la.
- **Compartilhe sua chave pública com pessoas em quem confia**, diretamente ou por meio de um servidor de chaves PGP, e confira a impressão digital com o proprietário por outro canal antes de confiar nela.
- **Crie um certificado de revogação** ao gerar a chave e guarde-o offline para poder desativá-la se ela for perdida ou roubada.
- **Mantenha seu software atualizado.** As atualizações corrigem bugs e problemas de segurança.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Onde o PGP aparece no Zcash

O PGP também é usado para assinar algumas versões de software do Zcash. O [guia de verificação](/guides/verifying-zcash-releases) mostra como conferir uma assinatura do GPG antes de executar um arquivo baixado.
