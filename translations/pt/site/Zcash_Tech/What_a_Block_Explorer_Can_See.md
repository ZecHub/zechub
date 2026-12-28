<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/What_a_Block_Explorer_Can_See.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# O que um explorador de blocos pode ver em Zcash

> Um explorador de blocos mostra a parte pública da cadeia. Em Zcash, isso significa a atividade transparente e os limites dos pools protegidos, não o que acontece dentro deles.

## Resumo

- No Bitcoin, um explorador de blocos mostra tudo: remetente, destinatário e valor.
- Em Zcash, isso só vale para a atividade transparente.
- Um explorador pode ver valores entrando e saindo de um pool protegido, mas não o que acontece dentro dele.
- Transações totalmente protegidas não revelam remetente, destinatário nem valor.
- Qualquer número público de “participação protegida” é um limite inferior, pois a atividade totalmente privada é invisível do lado de fora.

## Tipos de endereço

Zcash tem endereços transparentes e protegidos, e a maioria das carteiras agora fornece um endereço que abrange os dois tipos.

- **Endereços transparentes** começam com `t` e funcionam como endereços Bitcoin. Saldos e pagamentos são públicos.
- **Endereços unificados** começam com `u1` ([ZIP 316](https://zips.z.cash/zip-0316)). Um endereço unificado pode conter vários destinatários, inclusive protegidos, e a carteira escolhe o melhor. Uma revisão preliminar da ZIP 316 alteraria os prefixos; por isso, consulte ZIP se depender deles.
- **Endereços protegidos antigos** começam com `zs` (Sapling) ou `zc` (Sprout). A rede pode confirmar que um pagamento protegido é válido sem revelar o remetente, o destinatário ou o valor.

## O que um explorador vê, por tipo de transação

| Transação | Remetente | Destinatário | Valor |
|---|---|---|---|
| De transparente para transparente | Visível | Visível | Visível |
| De transparente para protegido (proteção) | Visível | Oculto | Visível |
| De protegido para transparente (desproteção) | Oculto | Visível | Visível |
| De protegido para protegido | Oculto | Oculto | Oculto |
| Entre dois pools protegidos | Oculto | Oculto | Visível |

Em todas as linhas, outros detalhes permanecem públicos: quando a transação foi minerada, seu tamanho, sua taxa e quantas entradas, saídas ou ações protegidas ela tem.

O total de ZEC mantido em cada pool protegido também é público, para que a rede possa provar que nenhuma moeda foi criada do nada.

## Vários pools, um limite

Zcash tem quatro pools protegidos: Sprout, Sapling, Orchard e Ironwood. Ironwood foi ativado em 28 de julho de 2026, e Orchard está disponível apenas para gastos desde então, então novos fundos protegidos vão para Ironwood. Orchard já não recebe pagamentos, e os fundos existentes permanecem lá até que você os mova, sem prazo limite. Consulte [Ironwood](/zcash-tech/ironwood).

Mover valor de um pool para outro atravessa uma catraca, e o valor que a atravessa é público. O remetente, o destinatário e os endereços permanecem ocultos. Por isso, um explorador pode mostrar fundos saindo de Orchard e indo para Ironwood durante uma migração. Consulte [A catraca](/zcash-tech/the-turnstile).

## O que um explorador não pode ver

- O remetente, o destinatário e o valor de uma transação totalmente protegida.
- O saldo de um endereço protegido individual.
- O que acontece com os fundos depois que estão dentro de um pool.

Se você consultar os dados brutos, os campos de remetente e destinatário protegidos aparecem vazios. O explorador não os oculta por escolha própria: eles nunca estiveram na cadeia em formato legível. Os dados são criptografados, e somente alguém com o [chave de visualização](/zcash-tech/viewing-keys) correto pode lê-los.

Vale a pena conhecer uma exceção. Mineradores podem receber a recompensa de bloco em um endereço protegido, mas essas saídas coinbase são públicas ([ZIP 213](https://zips.z.cash/zip-0213)): elas usam uma chave fixa que revela o endereço e o valor. Um endereço protegido não torna privada uma recompensa de mineração.

## Por que isso importa

**Sua privacidade vem da criptografia, não da confiança em uma empresa.** Um provedor de dados não pode examinar uma transação protegida, mesmo que queira.

**Os números públicos de participação protegida subestimam a privacidade.** Pesquisadores só podem medir o que atravessa o limite público, então não conseguem contabilizar a atividade totalmente protegida do lado de fora.

**Um pool protegido maior protege todos.** Quanto mais pessoas usam endereços protegidos, maior é o grupo em que um pagamento privado individual se oculta.

## Coloque em prática

- Use uma carteira que tenha endereços protegidos como padrão, como [ZODL](https://zodl.com) ou [Zingo!](https://www.zingolabs.org/). Consulte [Carteiras](/using-zcash/wallets) para ver o suporte atual.
- Quando receber ZEC em um endereço transparente, transfira-o para um endereço protegido antes de gastá-lo.
- Sempre que puder, pague para endereços protegidos. Todo pagamento transparente é totalmente público; um protegido não é.
- Lembre-se de que a proteção e a desproteção revelam o valor.

## Perguntas frequentes

<FaqItem q="Can a block explorer see my balance?">

Somente para endereços transparentes. Para fundos protegidos, um explorador vê os totais dos pools, não o saldo de nenhum endereço.

</FaqItem>

<FaqItem q="If I shield ZEC, can anyone tell I did?">

Sim. O lado transparente de uma transação de proteção e seu valor são públicos. O que acontece depois dentro do pool não é.

</FaqItem>

<FaqItem q="Can someone read my shielded transactions with my address?">

Não. Um endereço só permite que outras pessoas enviem fundos para você. Para ler seu histórico, é necessária uma chave de visualização, que você decide se quer compartilhar.

</FaqItem>

<FaqItem q="Why do shielded stats look small?">

Os exploradores só podem contabilizar o que atravessa o limite público, então subestimam a atividade totalmente protegida.

</FaqItem>

## Recursos

- [Zcash: recomendações de privacidade e segurança](https://z.cash/support/security/privacy-security-recommendations/)
- [Um ecossistema protegido (Electric Coin Company)](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Como funciona a tecnologia do Zcash](https://z.cash/technology/)
- [ZecBlock](https://zecblock.com/)

## Páginas relacionadas

- [Noções básicas sobre o Zcash](/start-here/what-is-zec-and-zcash)
- [Pools protegidos](/using-zcash/shielded-pools)
- [Chaves de visualização](/zcash-tech/viewing-keys)
- [A catraca](/zcash-tech/the-turnstile)
- [zk-SNARKs](/zcash-tech/zk-snarks)