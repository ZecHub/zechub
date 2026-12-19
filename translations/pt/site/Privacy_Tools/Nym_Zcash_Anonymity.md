<a href="https://github.com/ZecHub/zechub/edit/main/site/Privacy_Tools/Nym_Zcash_Anonymity.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Nym Anonimato da Mixnet para Zcash

Zcash pools blindados ocultam valores, remetentes e destinatários na cadeia. Eles não ocultam o caminho de rede entre uma carteira e o servidor lightwallet. A mixnet de Nym adiciona essa proteção de camada de rede que faltava. Segundo o anúncio de Nym, a integração está ativa em carteiras de produção (Zingo, Zkool).

> **Fonte:** [Como a Nym adiciona anonimato às carteiras Zcash](https://nym.com/blog/zcash-mixnet-anonymity) (Nym, 13 de outubro de 2026).

## O que está protegido

Nym divide os pacotes de transação (normalmente 7–15 KB de dados de gasto e provas ZK) em pacotes Sphinx e os encaminha pela mixnet. Isso:

- Oculta o IP do remetente do servidor lightwallet
- Mistura o tráfego com o de outros usuários de Nym
- Proproporciona aproximadamente 17 bits de entropia nas configurações padrão, com um conjunto de anonimato citado acima de 100,000 usuários

Pagamentos e solicitações de preço em Zingo v7 seguem esse caminho por padrão.

## O que não está protegido

A sincronização da cadeia, as consultas de nullifiers, a busca de transações e o tráfego da mempool usam atualmente a conexão normal com o indexador. Metadados no nível do dispositivo ou da aplicação que não estejam nos pacotes misturados também estão fora do escopo de Nym.

Se o seu modelo de ameaça exigir ocultar o tráfego de sincronização, combine uma carteira com mixnet nativa com uma NymVPN no nível do sistema. Consulte [VPN da Nym](/guides/nym-vpn).

## Carteiras

| Carteira | Status | Observações |
| --- | --- | --- |
| Zingo v7 | Ativa, padrão | `makers run-cli` inclui `nym-proxy`. A sessão começa offline; `--online`, `--remember-online` ou `--server` concedem consentimento. |
| Zkool | Ativa | Integração nativa com mixnet. |
| Outras | Via NymVPN | Encaminhe a carteira pelo modo Mixnet no nível do sistema. |

Os detalhes de configuração para o caminho no nível da carteira estão em [Roteie o tráfego da carteira Zcash pela mixnet Nym](/guides/nym-mixnet-wallet-setup).

## Compromissos de velocidade

| Rota | Atraso relativo | Mistura | Observação |
| --- | --- | --- | --- |
| Clearnet | 1× | Nenhuma | Baselinear |
| Tor | ~3.7× | Nenhuma (fluxos FIFO) | Um adversário global ainda pode correlacionar o tráfego |
| Mixnet Nym | ~12.5× (~3.4 s por transmissão) | Sim | Mais lenta, com a proteção mais forte |

Expandir a base compartilhada de usuários de Nym aumenta o anonimato de forma mais eficaz do que adicionar atraso extra.

## Higiene na camada de aplicação: nym-swizzle-zcash

A proteção na camada de rede não é suficiente. Mesmo com uma mixnet ou VPN perfeita, um servidor lightwallet ainda pode vincular sessões ao observar padrões na camada de aplicação:

- Encadeamento de pontos de retomada: os clientes retomam a sincronização exatamente de `previous end + 1`, então o servidor pode encadear sessões apenas pela altura do bloco.
- Sincronizar e depois enviar: as carteiras sincronizam imediatamente antes da transmissão, permitindo que o servidor atribua uma transação à sessão de sincronização anterior.

O crate [6](https://nym.com/docs/developers/swizzle/zcash) implementa uma política de higiene específica para Zcash que aborda ambos os casos. Ele reúne as primitivas gerais de `nym-swizzle` em uma política ciente da cadeia para clientes leves.

### Intervalos de sincronização quantizados

As solicitações são ampliadas para uma grade válida para toda a rede, com células de um dia. O início é arredondado para baixo e o fim, para cima. Os intervalos são determinísticos, ascendentes e disjuntos. As verificações de reorganização permanecem dentro do intervalo ampliado, para que o ponto exato de retomada não seja revelado. O anonimato vem da colisão (muitas carteiras emitindo os mesmos limites), e não do ruído.

### Transmissões desacopladas

O envio de transações é atrasado por uma distribuição exponencial (média de 144 blocos ≈ 3 horas, limite de 576 blocos ≈ 12 horas), compatível com o agendamento de transferências de ZIP 318. Os atrasos excedem a duração típica dos processos, então os agendamentos são persistidos. A transação só é construída no momento do disparo, usando um topo da cadeia atualizado. A sincronização e a transmissão devem usar servidores diferentes.

O crate expõe as traits `BlockSource` e `TxBroadcaster`, compila para `wasm32-unknown-unknown` e não tem sua própria pilha de rede. Consulte [Documentação do Nym](https://nym.com/docs/developers/swizzle/zcash) para ver a API completa e exemplos.

## Fontes

- [Como a Nym adiciona anonimato às carteiras Zcash](https://nym.com/blog/zcash-mixnet-anonymity) — Nym, 13 de outubro de 2026
- [nym-swizzle-zcash: Política de Higiene para Clientes Leves do Zcash](https://nym.com/docs/developers/swizzle/zcash) — Documentação de Nym
- [Zingo + Nym](https://zingolabs.org/zingo/blog/zingo-nym/) — Zingo Labs
- [Roteie o tráfego da carteira Zcash pela mixnet da Nym](/guides/nym-mixnet-wallet-setup) — ZecHub
- [Nym VPN](/guides/nym-vpn) — ZecHub