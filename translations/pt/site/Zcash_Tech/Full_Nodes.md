<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Nós integrais

## Em resumo

- Um nó integral mantém uma cópia completa da blockchain do Zcash e verifica cada novo bloco e transação de acordo com as regras de consenso.
- Zebra (`zebrad`) é o nó para instalar hoje. Zakura é uma segunda implementação, derivada do Zebra.
- zcashd foi descontinuado. O encerramento automático por fim do suporte ocorreu em 18 jul 2026, na altura de bloco 3417100, e esses nós não iniciam mais.
- O nó e a carteira agora são programas separados. [Zallet](https://github.com/zcash/zallet) funciona com um nó e mantém as chaves.
- Ao executar seu próprio nó, você obtém verificação independente e elimina a necessidade de confiar no servidor de outra pessoa.


## Versão e atualizações da rede

Sempre instale a **versão mais recente** na página de versões do projeto GitHub. As versões do Zebra e do Zakura deixam de funcionar na Mainnet ao atingir uma altura de bloco de fim do suporte integrada (muitas vezes apenas algumas semanas após o lançamento), então o número de versão copiado de um guia fica desatualizado.

- Versões do [Zebra](https://github.com/ZcashFoundation/zebra/releases)
- Versões do [Zakura](https://github.com/zakura-core/zakura/releases)

> **Atualização NU8**  
> NU8 é ativada na Mainnet no bloco **3,685,000** (por volta das 03:22 UTC de 17 dez 2026).  
> - O Zebra 8.0.0 e versões posteriores oferecem suporte. Os nós da Mainnet precisam executar uma versão compatível com NU8 para seguir a chain de consenso depois dessa altura.  
> - O Zakura 1.10.0 e versões posteriores oferecem suporte.  
>  
> NU8 adiciona transações V7 e pagamentos transparentes pós-quânticos (assinaturas Bonsai). Os fundos que já estão em Sapling ainda podem ser retirados, mas nenhum valor novo pode entrar no pool Sapling.  
>  
> **Banco de dados (Zebra):** O Zebra 8.0.0 migra o banco de dados de estado do formato v29 para v30 na primeira inicialização (não é necessário sincronizar novamente). A migração é unidirecional: versões anteriores não conseguem ler a v30. Faça backup de `state/v29` (fora do diretório de cache) antes de atualizar. A atualização direta do Zebra 6.x exige uma sincronização completa.  
>  
> Consulte as páginas de versões acima para verificar a versão atual e quaisquer datas posteriores de fim do suporte.

## Explicação principal

Um nó integral é um software que executa uma cópia completa da blockchain de uma criptomoeda, dando acesso aos recursos do protocolo.

Ele mantém um registro completo de todas as transações ocorridas desde o bloco gênese e, por isso, pode verificar a validade de novas transações e blocos adicionados à blockchain.

## Implementações de nós

### Zebra

Zebra é uma implementação independente e pronta para produção de nó integral do protocolo Zcash, criada pela Zcash Foundation e escrita em Rust. Como o zcashd foi descontinuado, Zebra (`zebrad`) é o nó integral recomendado para novas implantações.

Zebra valida blocos e transações, participa da rede peer-to-peer e disponibiliza uma interface RPC para aplicativos. A carteira é um componente separado: [Zallet](https://github.com/zcash/zallet) funciona com um nó Zebra e gerencia chaves e saldos. Isso substitui o zcashd, que reunia o nó e a carteira em um único processo.

Para atender carteiras leves blindadas, o nó funciona junto a um indexador: o já estabelecido [lightwalletd](https://github.com/zcash/lightwalletd) ou o mais recente [Zaino](/zcash-tech/zaino).

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[O livro do Zebra](https://zebra.zfnd.org)  
[Zebra Nó integral](/zcash-tech/zebra-full-node) — etapas de instalação, configuração e requisitos de hardware

### Zakura

Zakura é um segundo nó integral compatível com o consenso, derivado do Zebra e desenvolvido por Valar Group junto com o Project Tachyon. Ele segue as mesmas regras do protocolo e adiciona sincronização mais rápida, poda de blocos e uma camada de compatibilidade RPC do zcashd. Consulte [Nó Zakura](/zcash-tech/zakura-node).

### zcashd (descontinuado)

> **Nota:** zcashd foi descontinuado. O Electric Coin Company [anunciou a descontinuação](https://z.cash/support/zcashd-deprecation/), e o encerramento automático por fim do suporte ocorreu em 18 jul 2026, na altura de bloco 3417100. Todos os nós zcashd 6.20.0 sem modificações foram desligados nessa altura e se recusam a reiniciar. O software não oferece suporte a NU6.3. Use Zebra. Se você tem uma zcashd `wallet.dat`, siga o [Guia de migração: zcashd para zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

zcashd era a implementação original de nó integral do Zcash, desenvolvida e mantida pela Electric Coin Company. Ela não pode mais ser usada na mainnet.

[O livro do zcashd](https://zcash.github.io/zcash/) (histórico)  
[Documentação RPC](https://zcash.github.io/rpc/) (histórica)

## Implicações práticas

### A rede

Ao executar um nó integral, você ajuda a fortalecer a rede Zcash, apoiando sua descentralização. Isso ajuda a evitar o controle adversarial e mantém a rede resiliente a algumas formas de interrupção.

Os servidores DNS seed expõem uma lista de outros nós confiáveis. Os servidores seed do Zcash Foundation executam [Zeeder](https://github.com/ZcashFoundation/zeeder), um servidor DNS seed escrito em Rust que substituiu seu servidor dnsseeder baseado em CoreDNS. Suas imagens são publicadas como `zfnd/zeeder`; o nome antigo `zfnd/dnsseeder` está sendo descontinuado.

### Estatísticas da rede

Exemplos de plataformas que dão acesso aos dados da rede Zcash:

- Painel [ZecHub](https://zechub.wiki/dashboard)
- Estatísticas da chain do [ZecHub](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- Dados da rede [Coin Metrics](https://docs.coinmetrics.io/network-data/network-data-overview)

Você também pode contribuir executando testes, propondo melhorias ou fornecendo métricas.

### Mineração

Os mineradores precisam de um nó integral para acessar RPCs relacionados à mineração, como `getblocktemplate` e `getmininginfo`.

Leia [O guia de mineração](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) ou participe da seção de fórum [Mineração de Zcash](https://forum.zcashcommunity.com/c/mining/13).

### Privacidade

Ao executar um nó integral, você pode verificar de forma independente todas as transações e blocos na rede Zcash e evita alguns riscos à privacidade associados a serviços de terceiros.

Você também pode se conectar à rede por meio de [Tor](https://zcash.github.io/zcash/user/tor.html), permitindo que outros usuários acessem seu nó pelo endereço `.onion`.

## Erros comuns

- Compilar o zcashd seguindo instruções antigas e esperar ter um nó funcional. Esses binários param de funcionar na altura de descontinuação.
- Executar um nó e presumir que sua carteira para celular agora o utiliza. Uma carteira leve continua se comunicando com o servidor para o qual está configurada até você direcioná-la para o seu próprio servidor. Consulte [Nós de carteira leve](/zcash-tech/lightwallet-nodes).
- Executar apenas o `zebrad` e esperar que carteiras leves se conectem. O nó precisa de um indexador junto dele: lightwalletd ou [Zaino](/zcash-tech/zaino).
- Procurar RPCs de carteira no nó. As chaves e os saldos foram transferidos para Zallet.

## Guias relacionados

**Configuração e variantes**
- [Zebra Nó integral](/zcash-tech/zebra-full-node) — instale, configure e execute o nó recomendado
- [Execute um nó integral em um Raspberry Pi 4 (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Nó integral Zebra reforçado](/guides/hardened-zebrad) — isolamento em sandbox com systemd
- [Stack Z3](/zcash-tech/z3-stack) — Zebra + Zallet empacotados (+ Zaino opcional)
- [Executando serviços Zcash no NixOS](/guides/zcash-nixos)
- [Nó Zakura](/zcash-tech/zakura-node)

**Migração e operações**
- [Guia de migração: zcashd para zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Guia prático: RPC do nó Zcash e indexação da blockchain](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — implantações com Kubernetes / Docker Compose

**Componentes relacionados**
- [Nós de carteira leve](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Zcash Sincronização da carteira](/zcash-tech/zcash-wallet-syncing)
- [Zcash Guia de mineração](/using-zcash/zcash-mining-guide)

## Para saber mais

- [Documentação de suporte](https://zcash.readthedocs.io/en/latest/)
- [Servidor Discord](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
