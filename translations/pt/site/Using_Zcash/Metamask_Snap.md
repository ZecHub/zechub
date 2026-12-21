# MetaMask Zcash Snap Guia de integração

Use ZEC blindado e privado de dentro do MetaMask. O Zcash Snap, desenvolvido por ChainSafe, auditado pela Hacken e listado no diretório oficial de Snaps do MetaMask, adiciona contas Zcash à sua carteira existente. Você não precisa de nenhum software Zcash separado.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="Como usar ZEC no MetaMask"></iframe>
</div>

## Antes de começar

- **MetaMask no computador.** A extensão para Chrome, Edge ou Firefox, com a [versão mais recente](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) para oferecer suporte a Snaps.
- **Uma frase de recuperação com backup.** A Snap deriva suas chaves Zcash da sua conta MetaMask.
- **Uma conexão estável.** A carteira precisa sincronizar com a rede Zcash.
- **Fundos.** ETH para converter em ZEC, ou ZEC sacado de uma corretora.

> **Proteja sua frase de recuperação.** Ela controla tanto seu ETH quanto seu ZEC.

## 1. Instale o Zcash Snap

1. Abra o diretório de Snaps do [MetaMask](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Encontre **Zcash Carteira Blindada** (também listado como **WebZjs Zcash Snap**), publicado por ChainSafe.
3. Clique em **Adicionar ao MetaMask**.
4. Revise e aprove as permissões: **Gerenciar contas Zcash** e **Armazenar dados no seu dispositivo**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Adicione a rede (opcional)

Adicionar uma rede é opcional. Isso fornece detalhes da rede MetaMask e links para exploradores. No MetaMask, escolha **Adicionar rede** e informe os valores abaixo.

**BNB Smart Chain**

| Campo | Valor |
| --- | --- |
| Nome | BNB Smart Chain |
| URL RPC | `https://bsc-dataseed.binance.org` |
| ID da Chain | 56 |
| Símbolo | BNB |
| Explorador de blocos | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| Campo | Valor |
| --- | --- |
| Nome | Zcash Mainnet |
| URL RPC | `https://zjs.zec.rocks` |
| Símbolo | ZEC |

`https://zjs.zec.rocks` é um servidor lightwalletd compatível com WebZjs (gRPC-web), operado por zec.rocks (@emersonian). Para a testnet, use `https://zjs.zec.rocks/testnet`. Se você hospedar por conta própria a carteira web WebZjs, defina este valor como `LIGHTWALLETD_PROXY`.

## 3. Conecte-se à carteira WebZjs

1. Acesse [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Clique em **Conectar MetaMask Snap**.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Aprove a conexão no MetaMask.
4. Confira o resumo da sua conta, que mostra seu endereço unificado e seu endereço transparente.
5. Aguarde a conclusão da sincronização antes de usar a carteira.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Adicione fundos à sua carteira

- **Converta ETH em ZEC.** Use um serviço como LeoDex e envie o ZEC para seu endereço blindado.
- **Saque de uma corretora.** Envie o ZEC que você comprou para seu endereço blindado WebZjs.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Mantenha a privacidade.** Use seu endereço blindado para ter privacidade total.

## 5. Envie e receba ZEC

1. No WebZjs, abra **Transferir saldo**.
2. Informe o **endereço blindado do destinatário** e o **valor**.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Confirme a transação assinando-a no MetaMask.

Os fundos recebidos aparecem no WebZjs quando a transação é confirmada.

## 6. Verifique e solucione problemas

O MetaMask não lista ZEC diretamente, então confira **WebZjs** para ver seu saldo atualizado. Se algo der errado:

- Confirme que você instalou o ChainSafe Snap oficial.
- Confira se as configurações da rede estão corretas.
- Confira se o formato do endereço está correto.
- Reconecte usando **Conectar Snap**, se necessário.

> **Dica de segurança.** Instale apenas o ChainSafe Snap auditado e revise as permissões antes de aprová-las.

## 7. Confira os componentes do seu endereço

1. Abra a seção **Receber**. Seu endereço unificado é exibido por padrão.
2. Copie-o e cole-o na barra de pesquisa de [ZecBlock](https://zecblock.com).
3. O explorador lista todos os componentes do endereço unificado: os endereços **Orchard**, **Sapling** e **Transparent**.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## É bom saber

- As provas blindadas podem levar um pouco de tempo. WebAssembly executa o cálculo no seu navegador.
- A recuperação é simples: instale MetaMask e o Snap, depois importe sua frase semente existente.
- O Snap usa endereços blindados ZEC por padrão. Endereços transparentes não são seu foco.
- Use [zecblock.com](https://zecblock.com) para confirmar transações.
