<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>


# Navegadores da web

## Resumo

* Brave, Mullvad Browser e Tor Browser são os navegadores com foco em privacidade abordados nesta página.
* Ao escolher um navegador, verifique a resistência a fingerprinting, o HTTPS, a proteção contra cookies de rastreamento e o rastreamento por links.
* Chrome, Firefox, Edge e Brave protegem as conexões HTTPS com troca de chaves híbrida pós-quântica (ML-KEM) por padrão.
* Brave Wallet oferece suporte a transações blindadas de ZEC no desktop desde a versão 1.77 (abril de 2025).

## Explicação principal

### Navegadores com foco em privacidade

1. **Brave:** Um dos navegadores mais conhecidos e seguros disponíveis atualmente. Ele bloqueia anúncios e rastreadores que invadem sua privacidade. Também bloqueia o armazenamento de dados por terceiros.

2. **Mullvad:** Um navegador da web com foco em privacidade, desenvolvido em colaboração entre a VPN Mullvad e o Projeto Tor. Ele foi criado para minimizar o rastreamento e o fingerprinting.

3. **Tor:** Este navegador bloqueia plugins como Flash, RealPlayer, QuickTime e outros, que podem ser manipulados para revelar seu endereço IP. Não recomendamos instalar complementos ou plugins adicionais no navegador Tor.


### Quais são as considerações de segurança ao escolher um navegador da web?

Ao escolher um navegador da web, há alguns pontos que você deve ter em mente: vulnerabilidades e explorações de segurança são descobertas regularmente. Alguns navegadores permitem rastrear você de alguma forma, mas há navegadores que permitem navegar anonimamente, como o navegador [Tor](https://download.torproject.org/).

**Fingerprinting**: Se você quer manter em privacidade informações como os softwares instalados no seu computador, a configuração de hardware e outros dados, considere escolher um navegador da web com um recurso de resistência a fingerprinting.

**Teste de HTTPS**: Outra consideração de segurança ao escolher um navegador da web é o protocolo de teste HTTPS, que ajuda a criptografar as conexões com sites e oculta cookies, URLs e outros tipos de metadados confidenciais. Com HTTPS, a conexão é criptografada, e terceiros na rede não podem ler o conteúdo transferido entre o servidor e seu navegador.

**Proteção contra cookies de rastreamento**: Além disso, grande parte das páginas da web contém rastreadores de terceiros ocultos. Esses rastreadores leem e gravam cookies no seu navegador. Esses cookies podem representar ameaças maliciosas, pois podem ser usados para rastrear sua navegação entre sites. Para evitar esse rastreamento, escolha um navegador da web que bloqueie cookies de navegação desconhecidos.

**Teste de navegação**: Ao navegar de uma página da web para outra, você encontrará muitos links (alguns são links internos, enquanto outros levam a outro site). Ao clicar nesses links, certas APIs do navegador permitem que o primeiro site se comunique com o segundo. Para resolver isso, escolha um navegador da web que impeça os sites de compartilhar dados de rastreamento quando você clicar em um link. Ao escolher o navegador que parece atender às suas necessidades, confira se ele oferece recursos robustos de privacidade e recursos essenciais, como bloqueadores de anúncios integrados. Além disso, muitos desses navegadores da web oferecem suporte a extensões e complementos, que às vezes podem representar riscos de segurança. Instale essas extensões apenas de lojas seguras ou de fontes confiáveis.

### Criptografia pós-quântica nos navegadores

Toda conexão HTTPS começa com uma troca de chaves. Um computador quântico suficientemente potente poderia quebrar a troca de chaves clássica, permitindo que o tráfego registrado hoje fosse descriptografado mais tarde.

Os principais navegadores agora adicionam a esse processo um algoritmo pós-quântico chamado ML-KEM. Eles o combinam com a troca clássica X25519, de modo que um invasor teria que quebrar os dois. O Chrome ativou o ML-KEM híbrido por padrão na versão 131, em 2024. Firefox, Edge e Brave também o usam por padrão nas versões atuais.

Você pode verificar seu próprio navegador em [Cloudflare Radar](https://radar.cloudflare.com/post-quantum). A página mostra qual troca de chaves sua conexão usou.

Essa proteção cobre a conexão entre seu navegador e o site. Hoje, os certificados de sites usam assinaturas clássicas. Os certificados pós-quânticos estão em fase de testes, e o Chrome e Cloudflare estão trabalhando em Certificados de Árvore Merkle.

### Integração da carteira Brave Browser Zcash

> **Atualização:** Brave Wallet adicionou transações blindadas de ZEC no desktop na versão 1.77, lançada em 2 de 2025 (anúncio de [Brave](https://brave.com/blog/shielded-zcash/)). Consulte [Carteiras](/using-zcash/wallets) para ver a lista atual de recursos.

O navegador Brave está abrindo caminho para o ecossistema web3. Como? Mais de 2 milhões de domínios unstoppable podem ser usados para exibir sites descentralizados. Com os recursos de segurança robustos do Brave Browser, as pessoas podem explorar a internet sem serem rastreadas. Brave e Zcash estão unindo forças para levar novas ferramentas de privacidade ao ecossistema Web3. Para obter ainda mais benefícios, Brave se integraria rapidamente ao protocolo Zcash por meio da carteira de criptomoedas integrada do Brave, revolucionando as transações de criptomoedas. Essa integração permitiria que os usuários armazenassem, enviassem e recebessem ZEC com segurança e facilidade, além de outras criptomoedas. A colaboração entre o navegador da web Brave e Zcash realmente mudaria o jogo, pois os usuários teriam mais controle sobre sua atividade em Web3.

Outro fato interessante sobre a integração do navegador Brave com Zcash é o recurso de mensagens privadas e descentralizadas: Brave, ECC e a equipe da Fundação Filecoin estão abrindo caminho para um recurso focado em privacidade no navegador Brave. Essa colaboração busca oferecer mensagens privadas e transmissão de mídia pelo protocolo Zcash. Nesse contexto, o sistema de arquivos InterPlanetary (IPFS) terá um papel essencial para oferecer armazenamento seguro para o conteúdo criptografado.

## Visualização / analogia

Navegar na web é como andar por um shopping. Os rastreadores são funcionários das lojas que seguem você de uma loja para outra e anotam tudo o que você olha. Um navegador com foco em privacidade coloca você de capuz em meio à multidão. Os funcionários veem que alguém entrou, mas não conseguem saber que foi você.

O HTTPS é como um tubo selado entre você e cada loja. O HTTPS pós-quântico acrescenta um segundo selo de um novo tipo, de modo que um computador quântico do futuro precisaria quebrar os dois.

## Erros comuns

- **Confundir o modo privado ou anônimo com anonimato.** O modo privado limpa o histórico local. Seu endereço IP continua visível para os sites e para sua rede. O navegador Tor o oculta.
- **Adicionar extensões ao navegador Tor.** Complementos e plugins extras podem revelar seu endereço IP e facilitar o fingerprinting do seu navegador.
- **Instalar extensões de fontes desconhecidas.** Use lojas oficiais e desenvolvedores confiáveis.
- **Achar que o HTTPS oculta tudo.** O HTTPS criptografa o conteúdo de uma página. Cookies e fingerprinting também funcionam com HTTPS.
- **Esperar que o HTTPS pós-quântico proteja sua carteira ZEC.** Ele protege a conexão do navegador. As transações de Zcash dependem da criptografia própria do Zcash. Consulte [O Zcash é pós-quântico?](/zcash-tech/is-zcash-post-quantum).
- **Interpretar a seção Brave e Zcash como um plano para o futuro.** As transações blindadas de ZEC no Brave Wallet foram lançadas em 2025. Consulte [Carteiras](/using-zcash/wallets) para ver os recursos atuais.

## Páginas relacionadas

- [Tor e I2P](/privacy-tools/tor-and-i2p): ocultam seu endereço IP e os metadados da rede.
- [VPN e dVPN](/privacy-tools/vpn-and-dvpn): criptografam o tráfego entre seu dispositivo e a rede.
- [Mensageiros seguros](/privacy-tools/secure-messengers): chat com criptografia de ponta a ponta e memorandos de Zcash.
- [Carteiras](/using-zcash/wallets): Brave Wallet e outras carteiras compatíveis com ZEC.
- [O Zcash é pós-quântico?](/zcash-tech/is-zcash-post-quantum): o que Zcash protege hoje contra ataques quânticos.
