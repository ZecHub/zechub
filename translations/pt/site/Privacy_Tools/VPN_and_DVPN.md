<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# VPN e dVPN

Uma VPN oculta seu tráfego do seu provedor de internet e da sua rede, enviando-o por meio de um servidor operado por outra pessoa. Uma VPN descentralizada (dVPN) distribui esse trabalho entre muitos nós independentes. Esta página explica a diferença, o que procurar ao escolher uma e quais serviços você pode pagar com Zcash.

> **Verifique antes de pagar.** Vários serviços que já foram listados aqui como aceitando Zcash não aceitam mais hoje. As opções de pagamento mudam, então confirme na página de pagamento do próprio provedor antes de enviar fundos.

## VPN ou dVPN?

| | VPN tradicional | VPN descentralizada (dVPN) |
| --- | --- | --- |
| Como funciona | Um túnel criptografado do seu dispositivo até um servidor operado pelo provedor | O tráfego é encaminhado por uma rede de nós independentes, muitas vezes com incentivos baseados em blockchain |
| O que oculta | Sua atividade de hackers, do seu ISP e das redes locais | O mesmo, e é mais difícil para qualquer entidade isolada observar todo o percurso |
| Principal risco de confiança | Você precisa confiar que o provedor não registrará nem compartilhará seu tráfego | A confiança é distribuída, mas a qualidade e os incentivos dos nós variam |
| Censura | Os servidores podem ser bloqueados ou obrigados a cumprir ordens | Mais resistente, já que nenhuma autoridade central controla a rede |
| Usos comuns | Navegação privada, conteúdo com restrição geográfica, proteção em redes Wi-Fi públicas | O mesmo, além de resistência à censura |

![imagem223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## O que procurar em uma VPN

1. **Criptografia forte.** Use protocolos modernos, como WireGuard ou OpenVPN.
2. **Uma política de não registro de atividades,** idealmente auditada de forma independente.
3. **Jurisdição.** Verifique onde o provedor está sediado e quais leis de retenção de dados se aplicam.
4. **Um interruptor de emergência,** que interrompe sua conexão se a VPN cair, para que nada vaze.
5. **Proteção contra vazamentos** de DNS e de WebRTC.
6. **Localizações dos servidores,** para acessar conteúdo de outras regiões e reduzir a latência.
7. **Preço e recursos,** para que o plano se adapte à forma como você pretende usá-lo.

## Pagamento com Zcash

### NymVPN

[NymVPN](https://nym.com/) é uma VPN descentralizada que pode encaminhar o tráfego por uma mixnet. Ela não solicita informações pessoais e aceita ZEC protegido no pagamento por meio do BTCPay ([como pagar](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Envie de um **endereço protegido.** Enviar de um endereço transparente ainda pode funcionar, mas, nesse caso, o endereço e o valor ficam públicos na blockchain. Na época do guia de Nym, os endereços unificados não eram compatíveis.
- Envie o valor exato exibido e aguarde uma confirmação, geralmente alguns minutos. Sua assinatura será creditada e você poderá criar seu código de acesso.
- Qualquer pessoa pode operar um nó e ganhar recompensas, o que mantém a rede descentralizada.

Para encaminhar o tráfego de uma carteira Zcash por meio de Nym, consulte [Direcione o tráfego da carteira Zcash pela mixnet Nym](/guides/nym-mixnet-wallet-setup). Para a configuração, consulte [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Acesso Privado à Internet (PIA)](https://www.privateinternetaccess.com/) anunciou suporte a pagamentos protegidos com Zcash em 2018 ([anúncio](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Não foi possível confirmar se essa opção ainda está disponível, então verifique a página de pagamento.

## VPNs de privacidade que não aceitam ZEC

Esses serviços costumam ser recomendados para privacidade, mas suas páginas de pagamento não listam Zcash.

| Serviço | O que aceita |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning e dinheiro. As contas são identificadas por um número aleatório, sem dados pessoais. |
| [NordVPN](https://nordvpn.com/) | Criptomoedas por meio de CoinGate: Bitcoin, Ethereum, Litecoin, stablecoins e Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin por meio do BitPay. |

Se você usar um desses serviços, primeiro pode comprar a moeda que ele aceita com ZEC por meio de um serviço de swap. Consulte [Trocas centralizadas](/using-zcash/centralized-swaps) e lembre-se de que isso pode vincular o pagamento a você.