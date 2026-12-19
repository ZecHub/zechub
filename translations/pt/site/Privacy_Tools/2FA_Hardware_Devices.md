[![Editar página](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/2FA_Hardware_Devices.md)

# Dispositivos de hardware para 2FA

A segurança dos dados e a privacidade são preocupações fundamentais tanto para indivíduos quanto para empresas. Os ciberataques e as violações de dados estão se tornando cada vez mais comuns, e é essencial tomar medidas proativas para proteger dados confidenciais e preservar sua privacidade. Uma dessas medidas é usar chaves de segurança de hardware, que oferecem uma camada extra de proteção para seus dispositivos e dados.

## O que é uma chave de hardware

Uma chave de segurança de hardware é um dispositivo físico usado para autenticação de dois fatores (2FA), a fim de proteger suas contas e dispositivos. Ela funciona em conjunto com seu nome de usuário e senha para garantir que somente usuários autorizados possam acessar suas contas e dados.

Elas estão disponíveis em vários formatos, como pen drives, cartões NFC ou dispositivos Bluetooth.

![Exemplo de chave de segurança de hardware](/content-images/1dff66a4-d8e6-483f-9a1e-065d3974d665-a4c6c73e00.webp)

## Como funciona

Você precisa ativar a 2FA por meio de chaves de segurança de hardware no site ou na plataforma compatível com essa tecnologia, por exemplo, nas corretoras Binance e Coinbase.

Com chaves de segurança de hardware como a YubiKey, basta conectar a chave de hardware à porta USB ou Type-C do computador de mesa/portátil ou smartphone, e a chave conclui a verificação para você.

## Por que usar uma

Quando usada com FIDO U2F ou FIDO2/WebAuthn, uma chave de segurança de hardware autentica assinando um desafio novo, em vez de gerar um código para você digitar. O serviço mantém uma chave pública, enquanto a chave privada permanece no autenticador. As credenciais são vinculadas ao serviço, e o navegador verifica a identidade da parte confiável para se proteger contra phishing. Esses benefícios descrevem a autenticação FIDO, não todos os métodos que uma chave multiprotocolo pode oferecer. Verifique se o serviço, o navegador, o dispositivo e o tipo de conexão são compatíveis com o método que você pretende usar. Consulte [Introdução da Yubico ao WebAuthn](https://developers.yubico.com/WebAuthn/) e [Guia do desenvolvedor FIDO2/WebAuthn](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/).

## Antes de comprar

### Compatibilidade

Não, as chaves de segurança de hardware estão disponíveis em muitos formatos e podem não ser compatíveis com todos os dispositivos e sistemas operacionais. Antes de comprar uma chave, certifique-se de que ela seja compatível com seu dispositivo e sistema operacional.

![Fatores de forma de chaves de segurança de hardware](/content-images/a830c435-ad20-4183-b381-475afe1089b3-5537cd7388.webp)

### Uma chave, muitas contas

Sim, uma única chave de segurança de hardware pode ser usada para proteger várias contas em diferentes sites e serviços.

### Se você perder sua chave

Se perder sua chave de segurança de hardware, corre o risco de ter suas contas bloqueadas. Recomenda-se ter uma chave de reserva ou um método de autenticação alternativo para evitar essa situação.

## Comparação de três chaves

Confira alguns exemplos de dispositivos de hardware para 2FA disponíveis no mercado.

| Chave | Conexão | Padrões | Informações importantes |
| --- | --- | --- | --- |
| Yubico YubiKey 5 NFC | USB-A (USB-C com adaptador) ou NFC | FIDO U2F e muitos serviços | Compacta, durável e à prova d'água |
| Thetis Fido U2F | USB, design dobrável | FIDO somente U2F | Melhor custo-benefício; sem Bluetooth, UAF ou OTP |
| CryptoTrust OnlyKey | USB com teclado integrado | FIDO2 U2F, Yubico OTP, TOTP | Armazena 24 contas OTP, senhas e nomes de usuário; a interface é pouco intuitiva |

### Yubico YubiKey 5 NFC

![Yubico YubiKey 5 NFC](/content-images/bf1ac95e-7277-4559-b5ef-63117b66971b-3aa542aba7.webp)

Fabricada pela Yubico, codesenvolvedora do padrão de autenticação aberta FIDO U2F usado por muitas chaves de segurança, a YubiKey 5 NFC está em boas mãos para proteger seus dispositivos. Como o nome sugere, ela funciona por USB A (ou USB C usando um adaptador) ou NFC.

Ela oferece compatibilidade pronta para uso com muitos serviços, incluindo Google Chrome, Facebook, Dropbox, LastPass, 1Password e outros. A YubiKey 5 é compacta, durável e leve — e também é à prova d'água.

Você pode configurar a YubiKey como um segundo fator U2F sem problemas, seguindo as instruções do serviço e inserindo a chave na entrada USB quando solicitado. Tocar ou pressionar o círculo dourado na chave irá registrá-la. Assim, na próxima vez que iniciar sessão, basta digitar a senha, inserir a chave e tocar nela.

### Chave de segurança Thetis Fido U2F

![Chave de segurança Thetis Fido U2F](/content-images/b83e42e5-bba6-4175-ad6c-d64972ef54ef-a2ef17a10d.webp)

Se você procura uma chave de segurança com ótimo custo-benefício, este modelo da Thetis deve estar na sua lista. Ela não tem Bluetooth integrado (disponível em um modelo mais caro) e é compatível apenas com o padrão FIDO U2F, portanto não oferece compatibilidade com UAF ou OTP. No entanto, ela permite acessar sites com segurança se você usar o Chrome ou o Opera como navegador em Windows, macOS ou Linux.

Convenientemente, esta chave de segurança acessível tem um design dobrável compacto, com uma carcaça de alumínio giratória que impede que o conector fique exposto a possíveis danos durante o transporte. Está disponível em três cores atraentes: preto, dourado e prateado.

A carcaça de plástico parece resistente e relativamente durável, mas evite colocá-la junto a objetos pesados na bolsa. O orifício na chave não é grande o suficiente, então você terá opções limitadas para prender argolas ou cordões.

### CryptoTrust OnlyKey

![CryptoTrust OnlyKey](/content-images/13be6ecc-227e-498c-8a36-6d52c023cd78-06e3e924dc.webp)

Como o nome sugere, a OnlyKey tem alguns recursos úteis que seus concorrentes não oferecem. Graças ao teclado integrado, que pode contornar keyloggers que conseguem se instalar nos computadores, ela pode manter as contas online seguras se um computador ou site for comprometido. É compatível com vários métodos de 2FA, incluindo FIDO 2 U2F, Yubico OTP e TOTP.

Embora não seja o melhor gerenciador de senhas para uso geral, a OnlyKey pode armazenar 24 contas OTP, 24 senhas e 24 nomes de usuário/URLs em uma única chave. Esse recurso é bastante útil se você não quiser memorizar várias senhas e preferir deixar que a chave cuide disso para você.

Ela oferece recursos como backup criptografado, autodestruição (que apaga o dispositivo após um determinado número de tentativas incorretas) e a possibilidade de atualizar o firmware para acessar novos recursos. Por outro lado, sua interface de usuário está longe de ser ideal.

## Adicionar uma chave à sua conta Google

Agora que você sabe o que são chaves de hardware para 2FA e como funcionam, veja como conectar sua chave à sua conta Google.

<PointList>

<PointItem n="1" title="Log into your Gmail account and click on Manage Your Google Account">

![Conta do Google - Gerenciar conta](/content-images/995fc955-791a-4456-9218-7e5964da48b5-31c64640b2.webp)

</PointItem>

<PointItem n="2" title="Click on Security">

![Configurações de segurança do Google](/content-images/246db235-6596-41ff-bd7a-f8ee4f80962b-340193c2c3.webp)

</PointItem>

<PointItem n="3" title="Click on 2-Step Verification">

![Tela de verificação em duas etapas](/content-images/19cd202a-1a70-47e6-a02a-aa24f6e199fa-a9fcb911ce.webp)

</PointItem>

<PointItem n="4" title="Select Show More Options">

![Mostrar mais opções](/content-images/2ade9531-1cf6-48e8-b9a8-178d41a4cd30-b1e9ea1400.webp)

</PointItem>

<PointItem n="5" title="Now select Security Key and then click on Advance">



</PointItem>

<PointItem n="6" title="Connect your 2FA security key">



</PointItem>

<PointItem n="7" title="Write the name you want for the device and click Done">



</PointItem>

</PointList>