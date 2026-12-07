<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Viewing Keys

Os endereços protegidos permitem realizar transações revelando o mínimo possível na blockchain Zcash. Então, o que acontece quando você *precisa* mostrar a uma parte específica o que possui ou o que enviou? Uma chave de visualização concede acesso de leitura sem conceder a capacidade de gastar. Já existiam chaves de visualização para Sprout; Sapling acrescentou recursos como detectar quando uma nota recebida é gasta. [ZIP 310](https://zips.z.cash/zip-0310) é um rascunho informativo que documenta as propriedades de segurança das chaves de visualização Sapling, não a atualização que introduziu as chaves de visualização.

Uma chave de visualização é a ferramenta para divulgação seletiva: você escolhe quem vê o quê, e nunca entrega autoridade para gastar.

## Em resumo

- Uma chave de visualização concede acesso **somente de leitura** a uma conta protegida. Quem a possui pode ver a atividade, mas nunca pode gastar.
- Uma chave completa (UFVK) mostra transações de entrada e de saída. Uma chave de entrada (UIVK) mostra apenas as de entrada.
- Uma chave que você compartilhou não pode ser revogada. Compartilhe a chave mais restrita que responda à pergunta.
- Você pode exportar e importar chaves com [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2 ou mais recente) e usar contas somente para monitoramento em carteiras como Zkool. Consulte [Carteiras](/using-zcash/wallets) para ver o suporte atual.

---

## Por que usar uma chave de visualização?

Os textos de Electric Coin Company sobre o assunto descrevem as situações mais comuns, que continuam sendo frequentes até hoje:

- **Uma corretora monitorando depósitos.** A corretora carrega uma chave de visualização de entrada em um nó de detecção conectado à internet para que ele possa identificar depósitos de clientes em um endereço protegido, enquanto a chave de gasto permanece em um dispositivo de hardware que nunca se conecta à rede.
- **Um custodiante comprovando seus ativos.** O custodiante entrega a um auditor uma chave de visualização completa para cada endereço protegido. O auditor pode verificar esses saldos e analisar a atividade passada de e para esses endereços, mas não pode fazer mais nada.
- **Análise prévia de uma contraparte.** Quando uma corretora precisa analisar o histórico protegido de um cliente como parte de uma diligência prévia reforçada, pode solicitar a chave de visualização em vez dos fundos.

## O que uma chave de visualização revela e o que não revela

Há mais de um tipo de chave, e a diferença determina quanto você revela.

| Chave | Prefixo | Concede |
|---|---|---|
| Chave de visualização completa unificada (UFVK) | `uview…` | Permite ver transações de entrada **e** de saída de todos os pools da conta |
| Chave de visualização de entrada unificada (UIVK) | `uivk…` | Permite ver apenas transações de entrada de todos os pools da conta |
| Chave de visualização completa estendida Sapling | `zxviews…` | Permite ver a atividade Sapling de entrada e de saída dos endereços da chave |

Nenhuma dessas chaves permite gastar. Todas são permanentes no sentido que importa: uma chave que você compartilhou não pode ser revogada; só pode ser superada ao mover os fundos para uma conta cujas chaves a outra parte não possua.

Vale a pena conhecer uma armadilha relacionada à divulgação antes de compartilhar qualquer coisa.

**Entrada não significa restrita.** Uma chave de visualização de entrada unificada abrange a conta inteira, não apenas o endereço específico pelo qual perguntaram. Exportar uma UIVK para um único endereço Sapling ainda concede visibilidade de entrada em todos os pools dessa conta, revelando, portanto, mais do que o endereço indicado. O [Livro Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html) afirma isso explicitamente.
## Chaves de visualização após Ironwood

NU6.3 introduziu o pool protegido Ironwood e tornou o pool Orchard somente para gastos, então os fundos migram de um para o outro ao longo do tempo. Consulte [Ironwood](/zcash-tech/ironwood) e [A catraca](/zcash-tech/the-turnstile) para ver a atualização em si.

**Uma chave de visualização emitida antes de Ironwood continua funcionando após a migração.** ZIP 326 especifica que um destinatário, e sua chave de visualização de entrada correspondente, têm escopo no Orchard *protocolo*, e não em um pool: a mesma chave de visualização de entrada tenta descriptografar as notas cifradas dos pools Orchard e Ironwood. Zallet implementa isso dessa forma, descrevendo as notas Ironwood como tendo o formato Orchard e sendo descriptografadas por tentativa com as chaves de visualização Orchard da conta, no domínio de criptografia de notas Ironwood.

Três consequências para quem detém ou emite uma chave:

1. **Os saldos se movem entre pools, e quem os visualiza vê isso acontecer.** [ZIP 318](https://zips.z.cash/zip-0318) especifica a migração como uma série de pequenas transações Orchard-para-Ironwood deliberadamente uniformes, transmitidas em uma programação aleatória, cada uma gastando uma nota Orchard e produzindo uma saída Ironwood de uma denominação canônica. Um auditor que acompanha com uma chave de visualização vê os fundos passarem de um pool para o outro em etapas ao longo do tempo, não em uma única movimentação. Uma carteira pode reconstruir o progresso da própria migração a partir dos dados da blockchain usando suas chaves de visualização.
2. **Cada etapa da migração revela o valor que movimenta.** Isso é inerente à travessia de uma catraca, e é o que torna a migração auditável. Dividir o saldo em denominações canônicas significa que nenhuma transação isolada revela todo o saldo do pool Orchard.
3. **Contas criadas após Ironwood podem derivar suas chaves de maneira diferente.** [ZIP 2005](https://zips.z.cash/zip-2005) (Recuperabilidade Quântica Ironwood) adiciona um sinalizador `use_qsk` que altera a forma como as chaves de visualização de entrada, de saída e de diversificador são derivadas, então as chaves `use_qsk = true` são realmente diferentes. O sinalizador não determina se uma nota é recuperável quanticamente: todas as notas do pool Ironwood são, e as notas do pool Orchard não são. Uma carteira restaurada a partir de uma semente não sabe o valor e precisa tentar ambos. ZIP 326 exige que o sinalizador seja uniforme em toda a conta e proíbe a geração de chaves `use_qsk = true` antes da ativação de NU6.3 na Mainnet. Portanto, uma chave exportada de uma conta que existia antes de Ironwood é uma chave `use_qsk = false` e continua correta para essa conta. Não presuma que uma chave exportada de uma conta descreva outra.
## Chaves de visualização e carteiras de hardware

A assinatura a frio se baseia na mesma divisão. Uma carteira de hardware exporta uma chave de visualização (uma UFVK ou uma Orchard FVK na Ledger) para um aplicativo complementar, que a usa para monitorar a conta e preparar transações. A chave de gasto permanece no dispositivo. O aplicativo complementar pode ver toda a sua atividade protegida, então trate-o como qualquer outro detentor de uma chave. Consulte [Assinatura protegida a frio](/zcash-tech/shielded-cold-signing).

## Exportar uma chave de visualização

### Zallet

[Zallet](https://github.com/zcash/zallet) é a carteira de nó completo que substituiu a carteira dentro de zcashd. A exportação e a importação de chaves de visualização foram introduzidas em **v0.1.0-beta.2 (28 July 2026)**, então verifique primeiro a sua versão; as compilações anteriores não têm esses métodos. Todos os argumentos após o nome do método devem ser JSON válido, o que significa que os valores de string mantêm suas próprias aspas duplas. O [Guia de Referência Rápida do Zallet](/using-zcash/zallet-quick-reference-guide) explica o estilo geral dos comandos.

Liste o que a carteira contém:

```bash
zallet rpc listaddresses
```

Exporte a chave unificada completa de visualização da conta passando um endereço unificado:

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

Em vez disso, exporte a chave unificada de visualização de entrada da conta, usando o argumento opcional `ivk`:

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Passar um endereço Sapling retorna a chave estendida completa de visualização (`zxviews…`) dessa conta, correspondendo ao comportamento antigo de zcashd. Há dois limites documentados: endereços Sprout são rejeitados, e uma chave estendida completa de visualização Sapling não pode ser exportada de uma conta que tenha sido importada como somente visualização, porque a carteira não consegue reconstruí-la. A forma `ivk` funciona para contas importadas como somente visualização.

### Carteiras que exportam chaves de visualização pela própria interface

A página [Carteiras](/using-zcash/wallets) acompanha o suporte a chaves de visualização e a prontidão de Ironwood para cada carteira. No momento da redação, as carteiras que listam tanto suporte a chaves de visualização quanto **Ironwood: Ready** incluem ZODL, Zingo!, Zkool, Cake, Zallet, zecd e Nozy. Consulte essa página, e não esta, antes de confiar em uma carteira específica, pois a prontidão muda.

## Importar uma chave de visualização como conta somente para monitoramento

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) é a opção mais flexível aqui, pois aceita chaves unificadas e também as legadas. O README documenta contas somente para visualização criadas a partir de uma **chave unificada de visualização** ou de uma **chave estendida de visualização Sapling**, além das chaves estendidas protegidas legadas exportadas de zcashd. Adicione uma nova conta, escolha a opção somente para visualização e cole a chave `uview…` ou `zxviews…`; a conta então sincroniza e informa saldos e histórico, sem autoridade para gastar.

O suporte ao protocolo Ironwood e a migração de Orchard para Ironwood foram introduzidos em Zkool 6.24.0 (20 July 2026), e a versão 6.26.1 (2 August 2026) corrigiu a detecção de transações Ironwood na mempool. Como NU7 foi ativado na Mainnet (bloco 3,543,405), execute [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 October 2026) ou posterior: é a primeira versão Zkool compilada com a altura de ativação na Mainnet de NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)).

A versão 6.35.0 também aceita **chaves unificadas de visualização de entrada**. Cole uma chave `uivk…` onde qualquer chave pode ser inserida e Zkool cria uma conta somente de entrada: ela mostra o que a conta original recebe, incluindo memorandos, e nada do que envia ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Uma chave de entrada não pode ver gastos, então o saldo da conta é o total recebido, não o que resta, e a conta não pode gastar. Zkool também pode exportar a UIVK de uma conta ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

O segundo argumento é a política de nova varredura: `"whenkeyisnew"` (o padrão), `"yes"` ou `"no"`. O terceiro é a altura do bloco a partir da qual fazer a nova varredura. Zallet importa a chave como uma conta somente para visualização e acompanha as transações recebidas e enviadas para seus endereços, sem autoridade para gastar.

**Zallet importa somente chaves estendidas completas de visualização Sapling.** Ela não importará uma chave unificada completa de visualização `uview…`, embora possa exportar uma. Para conceder acesso de leitura a uma conta unificada inteira, exporte a UFVK de Zallet e importe-a em uma carteira que aceite chaves unificadas, como Zkool.

Para transformar uma chave importada em um arquivo completo do histórico de transações, com txids, taxas e memorandos, consulte [Exportando o histórico de transações a partir de uma chave de visualização](/guides/viewing-key-transaction-export).
## O que mudou e o que você deve parar de procurar

Se você acompanhou uma versão antiga desta página, ou uma tradução dela, três caminhos já não funcionam.

- **`zcash-cli z_exportviewingkey` e `z_importviewingkey`.** zcashd chegou ao fim do suporte em 18 July 2026 e deixou de funcionar. Os métodos de mesmo nome de Zallet são a substituição; consulte [guia de migração](/guides/migration-guide-zcashd-to-zebrad-zallet).
- **O passo a passo de Ywallet.** Ywallet deixou de receber atualizações e foi sucedido por Zkool, que aceita o mesmo intervalo de chaves. A página Carteiras marca Ywallet **Ironwood: Não pronto**, então indique Zkool.
- **zcashblockexplorer.com/vk.** O serviço retorna HTTP 503 com um certificado inválido e foi removido, sem substituição. Colar uma chave de visualização em um site entrega todo o seu histórico de transações a quem administra esse site, o que sempre foi a opção mais fraca das três na página antiga. Em vez disso, importe a chave para uma carteira que você mesmo administra.

## Visual / Analogia

### A janela do auditor

Pense em uma conta protegida como uma sala de cofres em um banco:

- A **chave de gasto** é a chave da sala. Quem a possui pode abrir os cofres e retirar o conteúdo.
- Uma **chave de visualização** é a janela do auditor para essa sala. O auditor pode acompanhar cada cofre entrando e saindo, ler as etiquetas e manter um livro-razão — mas a janela não tem maçaneta. A pessoa que olha pela janela não pode mover nada que esteja dentro da sala.

### O que a janela não pode mostrar

A janela dá para a sala, não para o mundo exterior. Ela mostra a atividade protegida da conta monitorada; não transforma quem observa em alguém que acompanha toda a blockchain, nem permite que essa pessoa correlacione a atividade da conta com o histórico não protegido de qualquer outra pessoa. E, como a janela é instalada no nível da conta, dar a alguém um olho mágico para um único cofre (um único endereço) ainda lhe dá acesso à visão de todas as entradas da sala — e é exatamente por isso que existe a regra da chave mais restrita.

## Aprofundamento

### Descriptografia por tentativa: como funciona a visualização

Cada transação protegida criptografa os textos simples das notas para o destinatário pretendido. Uma carteira que contém uma chave de visualização realiza **descriptografia por tentativa**: para cada transação que encontra na cadeia, tenta descriptografar os textos cifrados das notas com a chave. Os acertos revelam o valor da nota, o diversificador do destinatário e o memo. Uma tentativa malsucedida custa aproximadamente o mesmo que uma bem-sucedida, porque a etapa mais custosa — um acordo de chaves — ocorre antes que a carteira possa determinar se a nota lhe pertence; por isso, o custo da varredura aumenta a cada chave monitorada pela carteira (consulte [Detectando pagamentos protegidos](Detecting_Shielded_Payments.md)). É por isso que a mesma chave de visualização de entrada continua funcionando nos pools Orchard e Ironwood — [ZIP 326](https://zips.z.cash/zip-0326) delimita um receptor ao protocolo Orchard, de modo que os textos cifrados das notas Ironwood têm formato Orchard e são descriptografados por tentativa com as chaves de visualização Orchard da conta, no domínio de criptografia de notas Ironwood.

### Completa vs. de entrada: o que a derivação determina

Uma chave de visualização **completa** pode derivar a capacidade de visualização de saídas, que permite ao auditor reconstruir o lado do *remetente* de uma transferência depois que a transação é descriptografada. Uma chave de visualização **de entrada** deliberadamente não vai tão longe: detecta e descriptografa notas de entrada, mas não consegue reconstruir os vínculos com as saídas. A derivação entre essas capacidades é unidirecional — a chave de entrada é derivada *da* chave completa, nunca o contrário —, o que torna «somente de entrada» uma redução real de permissões, e não uma promessa. A flag `use_qsk` de [ZIP 2005](https://zips.z.cash/zip-2005) altera a própria derivação, então as chaves `use_qsk = true` pertencem a uma família de chaves diferente, não são uma variante da família antiga.
## Implicações práticas

- **Para exchanges e processadores de pagamentos:** carregue a chave de visualização de entrada da conta (ou a UFVK, para cobertura completa) em um nó de detecção e reconcilie automaticamente os depósitos dos clientes, exatamente como faria com um endereço transparente — mas a chave de gasto do cliente nunca sai do armazenamento frio.
- **Para auditores e prova de reservas:** uma chave de visualização completa transforma “confiem em nós” em “verifiquem”: saldos e histórico completo de transações das contas monitoradas, sem qualquer possibilidade de mexer nelas. Combine com [Divulgações de pagamento](/zcash-tech/payment-disclosures) para provas pontuais sobre um único pagamento.
- **Para a diligência prévia:** entregue à contraparte a chave da conta relevante para o trabalho, não a da sua carteira inteira. Se a relação terminar, troque a conta.
- **Para escolher ferramentas:** Zallet exporta UFVKs e importa chaves estendidas de visualização completa Sapling; Zkool aceita chaves unificadas e legadas como contas somente para monitoramento. Consulte a página [Carteiras](/using-zcash/wallets) para ver a matriz atual de prontidão de Ironwood antes de padronizar o uso de uma carteira.
- **O custo da divulgação é permanente:** cada titular adicional de uma chave representa uma linha de crédito permanente de privacidade que você não pode encerrar. Emita chaves por relação, limite-as a uma conta e documente quem detém cada uma.

## Erros comuns

| Crença comum | O que ocorre de fato |
| --- | --- |
| "Uma chave de visualização pode gastar os fundos se vazar." | Não pode. As chaves de visualização não conferem autoridade para gastar; o pior que um vazamento pode fazer é divulgar o histórico. |
| "Posso revogar uma chave de visualização mais tarde." | Não pode. Uma chave compartilhada funciona até que os fundos sejam movidos para uma conta cujas chaves a outra parte não detenha. |
| "Exportar uma UIVK para um único endereço mostra apenas esse endereço." | As chaves de visualização são vinculadas à conta. Uma UIVK mostra a atividade de entrada de todos os pools da conta. |
| "`zcash-cli z_exportviewingkey` ainda funciona." | Não. zcashd chegou ao encerramento do suporte em 18 de julho de 2026; use `z_exportviewingkey` / `z_importviewingkey` de Zallet. |
| "Colar uma chave de visualização em uma ferramenta web é seguro porque ela é somente para leitura." | Somente para leitura ainda significa que todo o histórico de transações dessa conta é entregue a quem opera o site. Importe a chave em uma carteira que você opera. |
| "Zallet pode importar qualquer chave de visualização que Zallet possa exportar." | Não. Zallet importa apenas chaves estendidas de visualização completa Sapling; as chaves unificadas `uview…` devem ser usadas em carteiras que aceitem chaves unificadas, como Zkool. |
## Páginas relacionadas

- [Divulgações de pagamento](/zcash-tech/payment-disclosures) — comprovar detalhes selecionados de um pagamento sem conceder acesso contínuo a uma conta
- [Endereços Unificados](/zcash-tech/unified-addresses) — a camada de endereços que transporta destinatários de chaves de visualização
- [Ironwood](/zcash-tech/ironwood) — o pool protegido NU6.3 para o qual Orchard migra
- [A catraca](/zcash-tech/the-turnstile) — o mecanismo de migração de Orchard para Ironwood que os visualizadores podem acompanhar
- [Assinatura a frio protegida](/zcash-tech/shielded-cold-signing) — como as carteiras de hardware compartilham uma chave de visualização e mantêm a chave de gasto
- [Carteiras](/using-zcash/wallets) — o diretório completo de carteiras, suporte a chaves de visualização e prontidão para Ironwood
- [Exportando o histórico de transações a partir de uma chave de visualização](/guides/viewing-key-transaction-export) — transformar uma chave importada em um arquivo completo de histórico de txid/taxa/memo

## Recursos

Use chaves de visualização conforme necessário e prefira a chave mais restrita que responda à pergunta em questão.

- [Divulgações de pagamento](/zcash-tech/payment-disclosures) - comprovar detalhes selecionados de um pagamento sem conceder acesso contínuo a uma conta
- [ZIP 326: Consequências da NU6.3 para as carteiras](https://zips.z.cash/zip-0326) — como as chaves de visualização se comportam nos pools Orchard e Ironwood
- [ZIP 318: Migração do Orchard para o Ironwood](https://zips.z.cash/zip-0318) — como uma carteira migra os próprios fundos Orchard e o que uma chave de visualização consegue reconhecer
- [ZIP 310](https://zips.z.cash/zip-0310) — especificação da chave de visualização
- [Registro de alterações do Zallet](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — qual versão adicionou qual método RPC
- [Leia-me do Zkool](https://github.com/hhanh00/zkool2/blob/main/README.md) — tipos de conta e chave compatíveis
- [ECC, explicando as chaves de visualização](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, Divulgação Seletiva e Chaves de Visualização](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, apresentação em vídeo da chave de visualização da Zcash](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)