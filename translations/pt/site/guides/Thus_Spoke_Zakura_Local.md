<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Assim Spoke Zakura (THS) — Desenvolvimento local em Regtest

Assim, Spoke Zakura (`ths`) é um ambiente **Regtest** descartável Zcash que executa Zakura, lightwalletd e um painel com carteira. É a maneira mais rápida de testar carteiras, aplicativos e o comportamento do protocolo (incluindo NU7) na sua própria máquina.

A **v0.5.0** (25 de novembro de 2026) define o runtime nativo como padrão e adiciona controles flexíveis de mineração, uma altura de ativação configurável para NU7, novas ferramentas de CLI e integração de testes com Node.js.

> **Aviso**: Apenas Regtest. As moedas de teste não têm valor, e as chaves de desenvolvimento são públicas. Nunca envie fundos reais para um endereço gerado por este ambiente.

---

## Início rápido

No macOS 12+ ou Linux com glibc 2.35+ (Intel ou ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

A inicialização pode levar alguns minutos. Quando `ths` informar que a instância está pronta, o painel será aberto. Mantenha o terminal aberto enquanto usa o ambiente.

A conta 1 começa com 5 Ironwood ZEC. Use o painel ou a CLI para abastecer outras contas e enviar pagamentos.

---

## Controles de mineração

A v0.5.0 adiciona várias maneiras de controlar a produção de blocos:

| Modo | Comando | Caso de uso |
|------|---------|----------|
| Manual | Padrão ou `--no-auto-mine` | Controle preciso sobre quando os blocos são produzidos |
| Intervalo fixo | `ths start --block-time <SECONDS>` | Simular tempos de bloco constantes |
| Acionado pela mempool | `ths start --mine-on-mempool` | Minerar assim que uma transação aparecer |
| Desativar mineração automática | `--no-auto-mine` | Controle manual total |

Exemplo com intervalo de bloco de 10 segundos:

```bash
ths start --block-time 10
```

---

## Ativação configurável de NU7

Você pode escolher a altura do bloco em que NU7 é ativado:

```bash
ths start --nu7-height 100
```

A altura escolhida aparece na página Network do painel. Isso é útil para testar o comportamento da carteira e do protocolo antes e depois da ativação de NU7 em uma chain privada.

---

## Consultas RPC

Consulte diretamente o nó Zakura:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (ou `--env`) exibe os endereços da API local, do RPC Zakura e de lightwalletd para a instância em execução.

---

## Outros comandos úteis da CLI

- `ths completions` — gerar conclusões para o shell
- `ths wallet send --to-address <ADDRESS>` — enviar para um endereço externo
- `ths wallet quote` — obter uma cotação de pagamento
- `ths reorg --depth 3` / `ths rollback --depth 3` — testar reorganizações da chain

---

## Testes de Node.js

O pacote `@zcashlabs/thsjs` (disponível a partir do código-fonte) permite iniciar e interromper redes THS isoladas em testes de Node.js. Isso é útil para testes de integração automatizados que precisam de uma chain Regtest limpa.

Consulte o repositório para ver os detalhes de uso: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Alternativa Docker

O runtime nativo é o padrão na v0.5.0. Para usar Docker:

```bash
ths start --docker
```

---

## Relacionados

- [Zakura Nó](/zcash-tech/zakura-node)
- [Assim Spoke Zakura no Akash](/guides/thus-spoke-zakura-akash) (implantação na nuvem)
- [Zcash RPC e indexação de nós](/guides/zcash-node-rpc-and-indexing)
- Livro e documentação oficiais: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Site: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
