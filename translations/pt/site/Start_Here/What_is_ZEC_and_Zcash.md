<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/What_is_ZEC_and_Zcash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Noções básicas

## O que é ZEC?

<iframe width="640" height="360" src="https://www.youtube.com/embed/J1Nr1VL5dGU" frameBorder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>

ZEC é a moeda digital da blockchain Zcash. Assim como o Bitcoin, ela pode ser mantida e enviada sem um banco ou outro intermediário. Ao contrário do Bitcoin, um pagamento não precisa ser público: a rede pode verificá-lo sem saber quem pagou a quem ou qual foi o valor.

#### Por que uma moeda privada é importante?

Em uma blockchain pública como a do Bitcoin, todos os pagamentos são visíveis para todos, e muitas vezes é possível associar endereços a pessoas reais. Qualquer pessoa que descubra seu endereço pode consultar seu saldo e seu histórico. Empresas que analisam blockchains fazem isso em grande escala.

O dinheiro em espécie não funciona assim. Zcash permite que você escolha quando divulgar informações financeiras e para quem.

#### Recursos

- [Os argumentos a favor do Zcash e da privacidade](https://www.zcashzeal.org/blog/the-case-for-zcash-amp-privacy)
- [Um ecossistema protegido](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Recomendações de privacidade da Zcash](https://z.cash/support/security/privacy-security-recommendations/)

## O que é Zcash?

Zcash é uma blockchain de código aberto que implementa o protocolo Zerocash, que usa provas de conhecimento zero (zk-SNARKs) para proteger [metadados da transação](https://nym.com/blog/what-is-metadata). Seu primeiro software de nó foi derivado da base de código do Bitcoin, e a rede ainda usa prova de trabalho e tem um limite de 21 milhões de moedas. A privacidade é a principal diferença.

#### Recursos

- [O básico](https://z.cash/the-basics/)
- [Como funciona](https://z.cash/technology/)

## Protegidos e transparentes

Zcash tem dois tipos de endereços, e a diferença determina quanta informação um pagamento revela.

| | Transparentes | Protegidos |
|--|--|--|
| Remetente | Público | Oculto |
| Destinatário | Público | Oculto |
| Valor | Público | Oculto |
| Memo | Nenhum | Nota criptografada de até 512 bytes |
| Funciona como | Bitcoin | Dinheiro em espécie |

Os fundos ficam em pools separados: o pool transparente e os pools protegidos (Sprout, Sapling, Orchard e Ironwood). A movimentação de fundos entre o pool transparente e um pool protegido é pública, assim como o valor movimentado. Apenas as transferências que permanecem dentro dos pools protegidos são totalmente privadas. A página [Pools protegidos](/using-zcash/shielded-pools) explica cada um deles, e [Endereços unificados](/zcash-tech/unified-addresses) mostram como um endereço pode abranger vários pools.

## Divulgue nos seus termos

A privacidade em Zcash não é o mesmo que sigilo. Se um contador, auditor ou contraparte precisar ver sua atividade, você pode compartilhar uma [chave de visualização](/zcash-tech/viewing-keys). Ela concede acesso somente para leitura a uma conta e não permite gastar fundos. Depois de compartilhada, não pode ser revogada, então compartilhe a chave mais restrita que responda à pergunta.

## O que Zcash não faz

- Não torna você anônimo por padrão. Usar um endereço transparente ou movimentar dinheiro para dentro e para fora dos pools protegidos em valores e horários reconhecíveis pode deixar um rastro.
- Não oculta que uma transação aconteceu, apenas o que há dentro dela.
- Não protege um dispositivo comprometido. Mantenha sua frase-semente offline e em sigilo.

---

## Páginas relacionadas

- [Guia para novos usuários](/start-here/new-user-guide) - guia passo a passo para novos detentores de ZEC
- [Carteiras](/using-zcash/wallets) - escolha uma carteira protegida para guardar seu ZEC
- [Comprar ZEC](/using-zcash/buying-zec) - onde e como adquirir ZEC
- [Pools Blindados](/using-zcash/shielded-pools) - como os pools de Zcash mantêm as transações privadas
- [Endereços unificados](/zcash-tech/unified-addresses) - um endereço para vários pools
- [Chaves de visualização](/zcash-tech/viewing-keys) - divulgação seletiva sem abrir mão do controle dos gastos
- [zk-SNARKs](/zcash-tech/zk-snarks) - a criptografia por trás da privacidade de Zcash