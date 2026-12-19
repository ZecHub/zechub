<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zingo 2.0 - Pepper Sync

Pepper Sync é o mecanismo de sincronização da carteira Zingo, desenvolvido por Zingo Labs e publicado como o crate pepper-sync Rust. Ele encontra seus fundos protegidos e suas transações ao examinar blocos, mas não lê a cadeia do início ao fim. Ele examina os blocos por ordem de prioridade, então o que importa para gastar é processado primeiro.

<FaqGlance items='[{"label":"Scanning","text":"Non-linear: block ranges carry a priority, highest first"},{"label":"Spend before sync","text":"Yes, for notes that have already been scanned"},{"label":"Pause and resume","text":"Yes. Sync can be paused, resumed or stopped"},{"label":"Crate","text":"pepper-sync on docs.rs, MIT license","href":"https://docs.rs/pepper-sync"}]' />

> **Em resumo:** Pepper Sync examina primeiro os blocos mais importantes, permite que você gaste notas que já encontrou e pode ser pausado e retomado. A documentação do crate não fornece números de velocidade, e esta página também não. Última verificação em novembro de 2026.

## Como funciona

Uma carteira precisa verificar cada bloco em busca de pagamentos para seus endereços. Pepper Sync faz isso em seis etapas, conforme descrito na documentação do crate:

1. **Definir os intervalos.** A carteira acompanha intervalos de blocos. Ela começa com um intervalo, da última altura mais um até a altura da cadeia, e divide e combina intervalos conforme avança.
2. **Verificar reorganizações.** O mecanismo verifica novamente os primeiros 10 blocos após a última altura examinada. Se a continuidade falhar, ele verifica blocos anteriores e remove os dados da carteira que já não estão na cadeia.
3. **Escolher por prioridade.** Os intervalos são classificados como topo da cadeia, verificar, nota encontrada, histórico, examinados. O intervalo com a maior prioridade é sempre examinado primeiro.
4. **Buscar e descriptografar.** Um carregador transmite blocos compactos em lotes limitados por um orçamento de saída, o que mantém estável o uso de memória. Threads de trabalho tentam descriptografar notas e criam transações em paralelo.
5. **Examinar por fragmento.** Os dados de subárvore do servidor inicializam as árvores de notas da carteira. O exame é organizado por fragmento, para que saídas descriptografadas possam ficar disponíveis para gasto mais cedo.
6. **Detectar gastos.** Mapas de nullifiers e de pontos de saída revelam quando suas notas são gastas. Quando uma é encontrada, os blocos ao redor dela passam a ter prioridade de nota encontrada.

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Simplified flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>Mostrar o fluxo detalhado</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Detailed flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

Uma sincronização linear mais antiga é como ler um livro longo desde a primeira página antes de poder dizer qualquer coisa sobre ele. Pepper Sync acompanha quais páginas já foram lidas, lê primeiro os capítulos que determinam o que você pode gastar e permite que você aja antes de chegar à última página.

## Configurações

- **Nível de desempenho.** Baixo, Medium, Alto ou Máximo. Ele define quantas saídas são carregadas de cada vez e até que tamanho o mapa de nullifiers pode crescer. Em Baixo e Medium, o mapa contém apenas o topo da cadeia.
- **Descoberta de endereços transparentes.** Um limite de lacuna e os escopos de endereço (externo, interno e de reembolso ou efêmero) controlam até onde o mecanismo procura endereços transparentes.

## Privacidade

A tentativa de descriptografia acontece no seu dispositivo, então suas chaves permanecem com você. A sincronização ainda se comunica com um servidor de carteira leve, que pode ver seu endereço IP e o momento de sua atividade, embora não possa ler valores protegidos ou memorandos. [Nós de carteiras leves](/zcash-tech/lightwallet-nodes) explica isso e como reduzir essa exposição.

## Perguntas frequentes

<FaqItem q="Can I spend before the sync finishes?">

Sim, para notas que já foram examinadas. Fundos em intervalos que ainda aguardam exame não estão disponíveis.

</FaqItem>

<FaqItem q="What happens if I close the app or lose my connection?">

Sync não começa do zero. O mecanismo pode ser pausado e retomado, e a carteira acompanha os intervalos de blocos que examinou.

</FaqItem>

<FaqItem q="How long does the first sync take?">

Depende do seu dispositivo, da sua conexão, do servidor e da idade da carteira. A documentação do crate não fornece números de taxa de transferência e esta página não tem benchmarks, então não há um número a citar.

</FaqItem>

<FaqItem q="Is Pepper Sync a wallet?">

Não. É o mecanismo dentro de Zingo. Você instala Zingo, e Pepper Sync é executado em segundo plano.

</FaqItem>

<FaqItem q="Does faster scanning change what the server can see?">

Não. Pepper Sync muda a ordem em que os blocos são examinados, não o que o servidor sabe sobre sua conexão.

</FaqItem>

## Como começar

1. Obtenha Zingo nos canais oficiais de [Zingo Labs](https://github.com/zingolabs).
2. Crie uma carteira ou restaure uma usando sua frase-semente. Zingo Labs tem um [Vídeo do Zingo 2.0](https://www.youtube.com/watch?v=FREwMzf_LlM).
3. Deixe a primeira sincronização ser concluída. Você pode acompanhá-la no aplicativo, como neste [Publicação da Zingo Labs](https://x.com/ZingoLabs/status/1961871338441724191).
4. Envie e receba ZEC protegidos assim que suas notas forem examinadas.

## Páginas relacionadas

- [Sincronização da carteira Zcash](/zcash-tech/zcash-wallet-syncing): como funciona a sincronização de carteiras em todo o ecossistema Zcash
- [Nós de carteira leve](/zcash-tech/lightwallet-nodes): os servidores com os quais uma carteira leve como Zingo sincroniza
- [Zaino](/zcash-tech/zaino): o indexador desenvolvido pela equipe Zingo
- [Carteiras](/using-zcash/wallets): o diretório de carteiras Zcash

## Para saber mais

- [documentação do crate pepper-sync](https://docs.rs/pepper-sync)
- [Repositórios de código do Zingo Labs](https://github.com/zingolabs)
- [Zingo Labs no X](https://twitter.com/ZingoLabs)
- [Fórum da Comunidade Zcash](https://forum.zcashcommunity.com/)