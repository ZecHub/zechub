# ZAP1 Atestação Protocolo

ZAP1 permite que uma aplicação prove que algo aconteceu, como uma implantação, um pagamento ou uma transferência, sem publicar os detalhes. Os eventos são transformados em hashes numa árvore Merkle, e apenas a raiz da árvore é gravada em Zcash, dentro de um memo shielded. Qualquer pessoa que tenha uma prova pode verificá-la na cadeia. Os dados do evento permanecem privados.

> **Estado:** ZAP1 é um projeto de código aberto de terceiros, não um padrão Zcash aceito. Seu rascunho ZIP, [PR #1243](https://github.com/zcash/zips/pull/1243), ainda estava aberto para revisão em novembro de 2026.

## Como funciona

1. **Registrar tipos de evento.** Um operador define os eventos de seu interesse (implantações, pagamentos, transferências) e os envia à sua própria instância ZAP1.
2. **Gerar o hash de cada evento.** Cada evento se torna uma folha, cujo hash é gerado com BLAKE2b-256 com separação de domínio, e as folhas são adicionadas a uma árvore Merkle.
3. **Ancorar a raiz.** Quando um limite é atingido, a raiz é codificada como um memo `ZAP1:09` e enviada em uma transação Orchard shielded.
4. **Verificar.** Qualquer pessoa com o hash de uma folha pode percorrer o caminho da folha à raiz e à âncora na cadeia, sem confiar no operador.

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

Cada operador executa sua própria instância, com suas próprias chaves, árvore e âncoras. Nada é compartilhado entre operadores.

## Propriedades principais

- **Independente da aplicação:** qualquer operador Zcash pode definir seus próprios tipos de evento e strings de personalização.
- **Preserva a privacidade:** os payloads dos eventos são transformados em hashes primeiro, portanto apenas hashes chegam à cadeia.
- **Verificável de forma independente:** para verificar uma prova, são necessários o pacote da prova e acesso à cadeia, nada do operador.
- **A caminho de ZIP 302:** o memo `ZAP1:09` atual é um formato de transição. O objetivo declarado é registrar a atestação como um tipo de payload [ZIP 302](https://zips.z.cash/zip-0302) assim que esse ZIP for finalizado.

## O que existe

| Componente | Detalhes |
|---|---|
| Implementação de referência | Rust, licenciado sob MIT |
| SDK de verificação | Crate Rust no crates.io, com uma compilação WASM |
| SDK JavaScript | Publicado no npm |
| Decodificador de memo | Identifica memos ZAP1, ZIP 302 TVLV, de texto, binários e vazios |
| Kit de conformidade | 29 verificações de API e 14 verificações de protocolo |
| Ancoragem multipartidária | Projeto de assinatura de limiar FROST 2 de 3 para transmitir âncoras |

Em março de 2026, o projeto listava 4 âncoras da mainnet, cobrindo 14 folhas. Esses números são daquela data. Consulte o repositório do projeto para obter os números atuais.

## Recursos

- [Código-fonte](https://github.com/Frontier-Compute/zap1)
- [Especificação do protocolo](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [Guia do operador](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [Verification SDK (3)](https://crates.io/crates/zap1-verify)
- [Memo decoder (4)](https://crates.io/crates/zcash-memo-decode)
- [Rascunho do ZIP, PR #1243](https://github.com/zcash/zips/pull/1243)