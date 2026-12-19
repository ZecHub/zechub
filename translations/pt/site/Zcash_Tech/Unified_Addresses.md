# Endereços Unificados

> Um endereço que oferece várias formas de pagar você. Sua carteira e a carteira do remetente escolhem automaticamente a melhor opção.

## TL;DR

- Um Endereço Unificado (UA) reúne vários receptores, como protegidos e transparentes, em uma única string.
- A carteira do remetente escolhe o receptor mais privado que ela aceita. A ordem é Orchard, depois Sapling e, por fim, o transparente.
- Um UA deve conter pelo menos um receptor protegido (ZIP 316, revisão 0).
- Os UAs da mainnet começam com `u1`. Uma revisão preliminar de ZIP mudaria isso; portanto, consulte ZIP se depender dos prefixos.

## Por que existe

Antes dos UAs, as pessoas precisavam escolher entre endereços transparentes, Sapling e Orchard, e os remetentes precisavam saber qual pool o destinatário usava. Um UA elimina essa escolha: você compartilha um único endereço, e novos tipos de receptor podem ser adicionados posteriormente sem que seja necessário fornecer um novo formato de endereço.

## Status de ZIP 316

| Revisão | Status | Prefixo de endereço da mainnet |
|---|---|---|
| Revisão 0 | Ativa | `u1` (HRP `u`) |
| Revisão 1 | Retirada | Não está em uso |
| Revisão 2 | Rascunho | `zu` para endereços somente protegidos, `tu` para endereços com um receptor transparente |

A revisão 2 não foi adotada. No rascunho, um endereço `zu` não pode conter receptores transparentes, o que permite identificar pela aparência se um endereço poderia vazar informações na cadeia. Ela também altera os prefixos das chaves de visualização para `uvf` e `uvi`. Até que seja adotada, tudo abaixo descreve a revisão 0.

## E quanto a Ironwood?

ZIP 316 não define um receptor Ironwood separado. De acordo com [Guia da ZODL para Ironwood](https://support.zodl.com/article/56-what-is-the-ironwood-shielded-pool), seus fundos protegidos existentes permanecem em Orchard até que você os mova, sem alteração nos seus endereços. Consulte [Pau-ferro](/zcash-tech/ironwood).

## Para desenvolvedores: como um UA é estruturado
*Este é um guia de aprendizado, não um decodificador pronto nem uma biblioteca de pagamentos para copiar e colar. Ele explica a estrutura de um Endereço Unificado para que você entenda o que as bibliotecas mantidas fazem internamente. Para qualquer coisa que lide com fundos reais, siga [Especificação do ZIP-316](https://zips.z.cash/zip-0316) e as implementações oficiais vinculadas abaixo.*

### Visão geral

Um Endereço Unificado (UA) é uma única string de endereço que contém um ou mais receptores: **Transparente**, **Sapling** ou **Orchard**. A carteira que paga seleciona a melhor opção que aceita.

Pense em um UA como um envelope lacrado que contém vários cartões identificados. Cada cartão representa uma forma diferente de chegar até você. Para verificar um endereço, um aplicativo deve:

1. **Abrir o envelope:** Decodificar a string de texto.
2. **Desembaralhar o conteúdo:** Desfazer o embaralhamento protetivo (**F4Jumble**).
3. **Ler cada cartão:** Extrair os receptores individuais.
4. **Aplicar as regras do protocolo:** Ignorar ou rejeitar entradas de acordo com seu intervalo de typecode.

---

### Por que "decodificar apenas Bech32m" não basta

Um UA usa a codificação de texto Bech32m, mas decodificar apenas Bech32m não revela os receptores utilizáveis.

ZIP-316 embaralha deliberadamente o payload usando **F4Jumble** antes da codificação. ZIP define dois objetivos para F4Jumble: resistência quase equivalente à resistência a segunda pré-imagem e não maleabilidade. Na prática, isso torna impraticável alterar parte de um endereço mantendo o prefixo e o sufixo com aparência válida.

> **Regra fundamental:** A proteção contra maleabilidade só funciona se seu aplicativo executar todo o processo de decodificação e validação. A decodificação parcial elimina a segurança, mas mantém todos os riscos.

---

### O processo de decodificação, passo a passo

### Etapa 1: Decodificar Bech32m e verificar a rede
- **Parte legível por humanos (HRP):** `u` identifica a mainnet; `utest` identifica a testnet. *(Os UAs da mainnet começam com `u1`, em que `1` é o separador Bech32. Esta é a revisão 0 de ZIP; a revisão preliminar 2 usa prefixos diferentes.)*
- **Limite de comprimento:** O Bech32m padrão impõe um limite de 90 caracteres. Os UAs normalmente excedem esse limite, portanto as verificações de comprimento padrão devem ser desativadas no decodificador.
- Converta as palavras Bech32m de 5 bits de volta para bytes padrão de 8 bits.

### Etapa 2: Inverter F4Jumble
F4Jumble é uma rede Feistel de 4 rodadas baseada em BLAKE2b:
- **Comprimento da metade esquerda:** `min(64, floor(length / 2))` bytes. O limite de 64 bytes corresponde ao tamanho máximo de saída de BLAKE2b. A metade direita contém o restante do payload.
- **Funções hash:** Alterna entre G e H usando rótulos de personalização fixos (`UA_F4Jumble_G` e `UA_F4Jumble_H`).
- **Ordem das rodadas:** A codificação para frente executa G(0) → H(0) → G(1) → H(1). A reversão (desembaralhamento) executa H(1) → G(1) → H(0) → G(0).
- **Verificação de intervalo:** Rejeite entradas fora dos limites de tamanho do payload de ZIP-316.

### Etapa 3: Remover o preenchimento e verificar o HRP
Antes do embaralhamento, o codificador acrescenta 16 bytes contendo o HRP, preenchido com zeros.
- Remova os 16 bytes finais após o desembaralhamento.
- Confirme que o HRP incorporado corresponde à rede esperada (`u` ou `utest`). Isso impede que endereços da testnet sejam aceitos acidentalmente na mainnet.

### Etapa 4: Extrair receptores
O payload restante consiste em entradas `(typecode, length, content)`, nas quais o typecode e o comprimento são armazenados como inteiros compact-size (um único byte para valores pequenos). Typecodes de receptores conhecidos:

| Typecode | Tipo de receptor       | Comprimento do conteúdo |
| :------- | :------------------ | :------------- |
| `0x00`   | Transparente (P2PKH) | 20 bytes       |
| `0x01`   | Transparente (P2SH)  | 20 bytes       |
| `0x02`   | Sapling             | 43 bytes       |
| `0x03`   | Orchard             | 43 bytes       |

Além desses, ZIP-316 reserva dois outros intervalos para compatibilidade futura:

- **`0xC0`–`0xDF` (metadados que não precisam ser compreendidos):** os consumidores devem ignorar os itens de metadados que não reconhecem nesse intervalo.
- **`0xE0` e `0xE1` (metadados de expiração atribuídos que precisam ser compreendidos):** o registro atual de ZIP-316 atribui esses itens à altura e ao horário de expiração do endereço. Os consumidores devem compreender esses itens ou rejeitar o endereço.
- **`0xE2`–`0xFC` (metadados não atribuídos que precisam ser compreendidos):** os consumidores devem rejeitar o endereço se encontrarem um item não reconhecido nesse intervalo.

Para tipos de receptor conhecidos, verifique se o comprimento codificado corresponde ao comprimento de conteúdo especificado para o tipo. Para itens de metadados, use o comprimento compact-size codificado para determinar o comprimento do conteúdo. Rejeite entradas truncadas ou quaisquer bytes finais.
**Ordem preferencial dos receptores.** Depois que um endereço for decodificado com sucesso, uma carteira ou ferramenta de pagamento deve escolher o melhor receptor nesta ordem: Orchard, depois Sapling e, por fim, o transparente.

---

### Regras obrigatórias de rejeição do ZIP-316

**Uma decodificação bem-sucedida não torna um endereço válido.** As carteiras oficiais do Zcash rejeitam estritamente endereços que violem as regras a seguir. As ferramentas web também devem rejeitá-los para evitar falhas de pagamento:

- **Receptores shielded ausentes:** O endereço **deve** conter pelo menos um receptor Sapling ou Orchard. Uma UA com apenas receptores transparentes é inválida segundo o ZIP-316.
- **Códigos de tipo duplicados:** Cada tipo de receptor pode aparecer no máximo uma vez.
- **Códigos de tipo fora de ordem:** Os receptores devem aparecer em ordem estritamente crescente de código de tipo.
- **Receptores transparentes conflitantes:** Uma UA pode conter P2PKH ou P2SH, mas **nunca ambos**.
- **Entradas ou preenchimento malformados:** Prefixos de rede incompatíveis, payloads truncados ou divergências de comprimento devem resultar em rejeição imediata.
- **Códigos de tipo não reconhecidos:** Os consumidores devem ignorar itens não reconhecidos, exceto os itens no intervalo de metadados MUST-understand (`0xE0`–`0xFC`), que devem rejeitar quando não forem reconhecidos. No registro atual, `0xE0` e `0xE1` são tipos de expiração atribuídos, enquanto `0xE2`–`0xFC` não estão atribuídos. Independentemente disso, rejeite qualquer endereço que não cumpra as regras obrigatórias de validade acima, incluindo o requisito de um receptor Sapling ou Orchard.

---

### Boas práticas para desenvolvedores

- **Compare os receptores decodificados, não as strings brutas.** Decodifique os endereços antes de verificar a igualdade.
- **Use bibliotecas mantidas para qualquer aplicação que lide com fundos.** Compile crates oficiais do Rust (como `zcash_address`) para WebAssembly em vez de implementar decodificadores JavaScript personalizados.
- **Tenha cautela com parsers escritos manualmente.** Se escrever um para aprender, trate-o como um projeto de estudo e teste-o com os vetores oficiais abaixo antes de confiar nele para qualquer finalidade.

---

### Especificações oficiais e implementações de referência

- **[ZIP-316: Endereços Unificados e Chaves de Visualização](https://zips.z.cash/zip-0316)**
- **[pacote zcash_address (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/zcash_address)**
- **[crate f4jumble (librustzcash)](https://github.com/zcash/librustzcash/tree/main/components/f4jumble)**
- **Vetores de teste oficiais:**
  - [Vetores de teste do F4Jumble](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
  - [Vetores de teste de endereços unificados](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)

---
## Perguntas comuns

<FaqItem q="Do I need a new address after Ironwood?">

Não. ZODL afirma que os endereços existentes não mudam.

</FaqItem>

<FaqItem q="Can a UA contain only a transparent receiver?">

Não na revisão 0. Deve conter pelo menos um receptor Sapling ou Orchard, e uma UA com apenas receptores transparentes é inválida.

</FaqItem>

<FaqItem q="Will my u1 address stop working if revision 2 is adopted?">

O ZIP não especifica. A revisão 2 é um rascunho, então nada mudou ainda. Siga o ZIP e as notas de versão da sua carteira.

</FaqItem>

<FaqItem q="Can I decode a UA with a plain Bech32m decoder?">

Não. O payload é embaralhado com F4Jumble antes da codificação, então você precisa do pipeline completo do ZIP 316. Use uma biblioteca mantida para qualquer operação que lide com fundos.

</FaqItem>

---

## Glossário

| Termo | Significado |
| :----------------------- | :-------------------------------------------------------------------- |
| **Endereço unificado (UA)** | Uma única string de endereço que agrupa vários pools de receptores. |
| **Receptor** | Tipo específico de destino de pagamento (transparente, Sapling ou Orchard). |
| **Bech32m** | Esquema de codificação de texto usado para strings de UA. |
| **HRP** | Parte legível por humanos ou prefixo da rede (`u` ou `utest`). |
| **F4Jumble** | Algoritmo reversível de ofuscação que garante a integridade do endereço. |
| **Código de tipo** | Número em cada entrada que define o tipo de receptor no payload. |
| **Maleabilidade** | Modificação não autorizada dos bytes do endereço sem detecção. |

Veja também: [Chaves de visualização](/zcash-tech/viewing-keys) · [Ironwood](/zcash-tech/ironwood) · [O que um explorador de blocos pode ver no Zcash](/zcash-tech/what-a-block-explorer-can-see)