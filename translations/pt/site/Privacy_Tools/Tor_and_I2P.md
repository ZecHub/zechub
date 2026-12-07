<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# Tor e I2P

Tor e I2P são duas redes que ocultam a origem do seu tráfego. Esta página explica as diferenças entre elas, como encaminhar uma carteira Zcash por Tor e o que não é possível atualmente para nós Zcash.

> **Resposta curta.** Tor é a opção prática para anonimizar a conexão de uma carteira ou para navegar. Nenhum nó Zcash atual é compatível com I2P. No momento, não há suporte para executar um nó por meio de Tor: zcashd chegou ao fim do suporte em 18 July 2026, e o recurso Tor de Zebra continua desativado no projeto upstream. Tor oculta *onde você está*, não *o que você faz na blockchain*, então as transações transparentes continuam públicas.

## Comparação entre Tor e I2P

| | Tor | I2P |
| --- | --- | --- |
| O que é | Uma rede que encaminha seu tráfego por três retransmissores | Uma rede de sobreposição ponto a ponto totalmente criptografada |
| Acessa a web convencional | Sim, e serviços onion | Não, foi criada para serviços dentro do I2P (e-mail, chat, torrents) |
| Suporte a Zcash | Carteiras podem se conectar por meio dela; veja abaixo | Nenhum nó Zcash atual é compatível com ela |
| Melhor uso | Anonimizar conexões de carteiras e navegar | Acessar sites e serviços sem revelar seu endereço |

Para uma comparação detalhada, consulte [Comparação do projeto I2P com o Tor](https://geti2p.net/en/comparison/tor) e [Página do Privacy Guides sobre o Tor](https://www.privacyguides.org/en/tor/).

## Tor

[Tor](https://www.torproject.org/) é uma rede de proxy. Os aplicativos se conectam por meio dela, e o tráfego é encaminhado pela rede Tor, que oculta o endereço IP do usuário dos sites e servidores com os quais ele se comunica.

### Encaminhar uma carteira móvel por Tor usando Orbot

Orbot é uma rede privada virtual (VPN) gratuita, projetada para smartphones, que encaminha o tráfego de todos os aplicativos do seu dispositivo pela rede Tor.

Siga estas instruções para encaminhar uma carteira Zcash por Tor. Observe que YWallet, usado em versões anteriores deste guia, não é mais mantido e deixará de acompanhar a rede após Ironwood. Portanto, escolha uma carteira mantida na página [Carteiras](/using-zcash/wallets).

<PointList>

<PointItem n="1" title="Install Orbot">

Baixe e instale *Orbot* pela loja de aplicativos.

</PointItem>

<PointItem n="2" title="Open Tor Enabled Apps">

Após a instalação, será exibida uma mensagem de boas-vindas. Acesse a página inicial de *Orbot* e clique em *'Aplicativos ativados'*.

</PointItem>

<PointItem n="3" title="Select your wallet">

Uma página com os aplicativos compatíveis com Tor será exibida na tela. Encontre sua carteira Zcash na lista e verifique se ela está selecionada.

</PointItem>

<PointItem n="4" title="Approve the VPN request">

Será exibida uma solicitação de conexão para configurar uma VPN, permitindo que *Orbot* monitore o tráfego de rede. *Orbot* será inicializado após a aprovação dessa permissão.

</PointItem>

<PointItem n="5" title="Check the connection">

Verifique a barra de tarefas ou a página inicial de Orbot para confirmar que Tor está em execução. Isso é confirmado quando você vê 'Conectado à rede Tor'.

</PointItem>

</PointList>

*Observação: se Tor estiver bloqueado pela sua rede móvel, você poderá usar um servidor de ponte como alternativa para se conectar.*

### Instalar Tor em um computador

* O navegador Tor pode ser baixado do site oficial. Você pode acessar o link [aqui](https://download.torproject.org/).

 A maneira mais conveniente de instalar Tor é usando o pacote do navegador Tor. Se preferir instalações sem interface gráfica, você pode instalar separadamente o daemon Tor.

*Observação: por padrão, o pacote do navegador Tor disponibiliza um listener SOCKS em tcp/9150, e o daemon Tor disponibiliza o listener SOCKS em tcp/9050.*

* Consulte as instruções de instalação [instruções](https://support.torproject.org/little-t-tor/getting-started/installing/) específicas para seu sistema operacional, fornecidas pelo Tor Project.
## I2P

O [Projeto de Internet Invisível](https://geti2p.net/en/about/intro) oculta o conteúdo, a origem e o destino das mensagens de observadores.

### Instalar o I2P

Há duas implementações. A original, [Java I2P](https://geti2p.net/en/download), é executada em Windows, macOS, Linux e Android. [i2pd](https://i2pd.website/), escrita em C++, é mais leve e costuma ser a escolha em um servidor ou em uma máquina de baixo desempenho.

Quando está em execução, o I2P disponibiliza um console local em `127.0.0.1:7657` e proxies em `127.0.0.1:4444` (HTTP) e `127.0.0.1:4447` (SOCKS). Na primeira inicialização, espere que leve vários minutos: o I2P precisa construir túneis pela rede antes que qualquer coisa funcione, e fica mais rápido quanto mais tempo permanece online.

### I2P e Zcash

Esteja ciente de que **nenhum nó Zcash atual oferece suporte nativo ao I2P.** Zebra não oferece suporte ao I2P, e zcashd também não oferecia. Se encontrar um guia que afirma executar um nó Zcash sobre I2P, ele está descrevendo algo que o software não faz.

O que o I2P realmente é útil para fazer aqui é tudo ao redor da carteira: acessar um site, um fórum ou um serviço sem revelar seu endereço. Para anonimizar a própria conexão da carteira, Tor é a opção prática atualmente, e as seções abaixo tratam disso.

## Executar um nó sobre Tor

Esta é a parte que mais mudou, e a resposta honesta é que atualmente é mais difícil do que era.

**zcashd deixou de existir.** Seu suporte chegou ao fim e ele parou em 18 de julho de 2026, no bloco 3,417,100. Ele não será reiniciado, sua página de download retorna um 404 e o repositório apt não é mais disponibilizado. Qualquer instrução que diga para executar `zcashd -proxy=127.0.0.1:9050` já não se aplica a nada.

**Zebra também ainda não consegue fazer isso.** Zebra é o nó mantido, e seu crate de rede contém código para conexões isoladas para Tor, mas o recurso está comentado em `zebra-network/Cargo.toml`:

```
# tor = ["arti-client", "tor-rtcompat"]
```

A documentação do crate diz o mesmo claramente: *"As conexões Tor estão atualmente desativadas até que a dependência `x25519-dalek v1.2.0` de `arti-client` seja atualizada."* A função `connect_isolated_tor` também está comentada. Portanto, atualmente não há uma forma compatível de executar um nó Zcash sobre Tor.

Se você precisa de anonimato no nível do nó agora, a abordagem viável é colocar a máquina inteira atrás de Tor ou de uma VPN no nível do sistema operacional, em vez de configurar o próprio nó. Isso protege a localização da sua rede sem depender de recursos do nó que ainda não foram implementados.
## O que você ainda pode fazer hoje

- **Encaminhe sua carteira por Tor** com Orbot no celular, conforme descrito acima. Essa é a opção prática para a maioria das pessoas e oculta seu IP do servidor lightwalletd com o qual sua carteira se comunica
- **Use o Navegador Tor** para exploradores de blocos, fóruns e qualquer outra coisa em que você prefira não ser associado pelo endereço
- **Lembre-se do que Tor não oculta.** Ele anonimiza a localização da sua rede, não sua atividade na blockchain. Enviar de um endereço transparente continua sendo público, e o valor que passa entre pools protegidos continua divulgando o montante. Consulte [Pools protegidos](/using-zcash/shielded-pools) para saber o que permanece visível

## Páginas relacionadas

- [VPN e DVPN](/privacy-tools/vpn-and-dvpn): alternativas a VPNs e como elas se comparam
- [Navegadores da Web](/privacy-tools/web-browsers): reforço da segurança do navegador para privacidade no dia a dia
- [Arti](/privacy-tools/arti-tor): cliente do projeto Tor Projeto Rust
- [Mensageiros seguros](/privacy-tools/secure-messengers): ferramentas de comunicação privada
- [O que um explorador de blocos pode ver](/zcash-tech/what-a-block-explorer-can-see): o que a privacidade no nível da rede protege e o que não protege
- [Pools blindados](/using-zcash/shielded-pools): o que permanece visível na blockchain mesmo com anonimato na camada de rede