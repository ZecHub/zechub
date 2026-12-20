<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>



# VPN e dVPN

Uma VPN oculta seu tráfego do provedor de internet e da sua rede, enviando-o por um servidor operado por outra pessoa. Uma VPN descentralizada (dVPN) distribui essa função entre muitos nós independentes. Esta página explica a diferença, o que considerar ao escolher uma e quais serviços você pode pagar com Zcash.

> **Confira antes de pagar.** Vários serviços que antes eram listados aqui como aceitando Zcash não aceitam mais hoje. As opções de pagamento mudam, então confirme na página de checkout do próprio provedor antes de enviar fundos.

## VPN ou dVPN?

| | VPN tradicional | VPN descentralizada (dVPN) |
| --- | --- | --- |
| Como funciona | Um túnel criptografado do seu dispositivo até um servidor operado pelo provedor | O tráfego é encaminhado por uma rede de nós independentes, muitas vezes com incentivos baseados em blockchain |
| O que oculta | Sua atividade de hackers, do provedor de internet e das redes locais | O mesmo, e é mais difícil para uma única entidade monitorar todo o caminho |
| Principal risco de confiança | Você precisa confiar que o provedor não registre nem compartilhe seu tráfego | A confiança é distribuída, mas a qualidade dos nós e os incentivos variam |
| Censura | Os servidores podem ser bloqueados ou obrigados a cumprir ordens | Mais resistente, pois nenhuma autoridade central controla a rede |
| Usos comuns | Navegação privada, conteúdo com restrição geográfica, proteção em Wi-Fi público | O mesmo, além de resistência à censura |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## O que considerar em uma VPN

1. **Criptografia forte.** Use protocolos modernos, como WireGuard ou OpenVPN.
2. **Política de não registro de atividades,** de preferência auditada de forma independente.
3. **Jurisdição.** Confira onde o provedor está sediado e quais leis de retenção de dados se aplicam.
4. **Kill switch,** que interrompe sua conexão se a VPN cair para evitar vazamentos.
5. **Proteção contra vazamentos** de DNS e WebRTC.
6. **Localização dos servidores,** para acessar conteúdo de outras regiões e reduzir a latência.
7. **Preço e recursos,** para que o plano seja adequado ao uso que você fará do serviço.

## Pagamento com Zcash

### NymVPN

[NymVPN](https://nym.com/) é uma VPN descentralizada que pode encaminhar o tráfego por uma mixnet. Ela não solicita informações pessoais e aceita ZEC blindados no checkout por meio do BTCPay ([como pagar](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Envie de um **endereço blindado.** O envio de um endereço transparente ainda pode funcionar, mas nesse caso o endereço e o valor ficam públicos na blockchain. Na época do guia de Nym, endereços unificados não eram compatíveis.
- Envie o valor exato indicado e aguarde uma confirmação, geralmente por alguns minutos. Sua assinatura será creditada e você poderá criar seu código de acesso.
- Qualquer pessoa pode operar um nó e ganhar recompensas, o que mantém a rede descentralizada.

Para encaminhar o tráfego de uma carteira Zcash por Nym, consulte [Encaminhe o tráfego da carteira pela mixnet ZcashNym](/guides/nym-mixnet-wallet-setup). Para configurar, consulte [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) anunciou suporte a pagamentos blindados com Zcash em 2018 ([anúncio](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Não conseguimos confirmar se essa opção ainda está disponível, então confira a página de checkout.

## VPNs de privacidade que não aceitam ZEC

Essas VPNs costumam ser recomendadas por sua privacidade, mas suas páginas de pagamento não listam Zcash.

| Serviço | O que aceita |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning e dinheiro em espécie. As contas são identificadas por um número aleatório, sem dados pessoais. |
| [NordVPN](https://nordvpn.com/) | Criptomoedas por meio de CoinGate: Bitcoin, Ethereum, Litecoin, stablecoins e Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin por meio do BitPay. |

Se você usar um desses serviços, primeiro poderá comprar a moeda aceita com ZEC por meio de um serviço de conversão. Consulte [Conversões centralizadas](/using-zcash/centralized-swaps) e lembre-se de que isso pode vincular o pagamento a você.
