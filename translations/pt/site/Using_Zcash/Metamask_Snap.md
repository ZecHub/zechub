# MetaMask Zcash Snap Guia de integração

Use ZEC privados e protegidos a partir de MetaMask. Zcash Snap, desenvolvido por ChainSafe, auditado pela Hacken e listado no Diretório oficial de MetaMask Snaps, adiciona contas Zcash à sua carteira existente. Você não precisa de nenhum software Zcash separado.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="How to use ZEC on Metamask"></iframe>
</div>

## Antes de começar

- **MetaMask no computador.** A extensão para Chrome, Edge ou Firefox, com o [versão mais recente](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) para que Snaps sejam compatíveis.
- **Uma frase de recuperação de backup.** Snap deriva suas chaves Zcash da sua conta MetaMask.
- **Uma conexão estável.** A carteira precisa sincronizar com a rede Zcash.
- **Fundos.** ETH para trocar por ZEC ou ZEC sacados de uma corretora.

> **Proteja sua frase de recuperação.** Ela controla tanto seu ETH quanto seu ZEC.

## 1. Instale Zcash Snap

1. Abra a [Diretório de Snaps da MetaMask](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Encontre **Zcash Shielded Wallet** (também listado como **WebZjs Zcash Snap**), publicado por ChainSafe.
3. Clique em **Adicionar ao MetaMask**.
4. Revise e aprove as permissões: **Gerenciar contas Zcash** e **Armazenar dados no seu dispositivo**.

![Instalando o Snap do Zcash a partir do Diretório de Snaps do MetaMask](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Adicione a rede (opcional)

Adicionar uma rede é opcional. Isso fornece detalhes da rede MetaMask e links para exploradores. Em MetaMask, escolha **Adicionar rede** e insira os valores abaixo.

**BNB Smart Chain**

| Campo | Valor |
| --- | --- |
| Nome | BNB Smart Chain |
| URL RPC | `https://bsc-dataseed.binance.org` |
| ID da chain | 56 |
| Símbolo | BNB |
| Explorador de blocos | `https://bscscan.com` |

![Adicionar uma rede personalizada no MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| Campo | Valor |
| --- | --- |
| Nome | Zcash Mainnet |
| URL RPC | `https://zjs.zec.rocks` |
| Símbolo | ZEC |

`https://zjs.zec.rocks` é um servidor lightwalletd compatível com WebZjs (gRPC-web), operado por zec.rocks (@emersonian). Para a testnet, use `https://zjs.zec.rocks/testnet`. Se você hospedar a carteira web WebZjs por conta própria, defina esse valor como `LIGHTWALLETD_PROXY`.

## 3. Conecte-se à carteira WebZjs

1. Acesse [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Clique em **Conectar MetaMask Snap**.

![Tela de conexão da carteira WebZjs](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Aprove a conexão em MetaMask.
4. Revise o resumo da sua conta, que mostra seu Endereço Unificado e seu endereço transparente.
5. Aguarde a conclusão da sincronização antes de usar a carteira.

![Resumo da conta com endereços unificados e transparentes](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Adicione fundos à sua carteira

- **Troque ETH por ZEC.** Use um serviço como LeoDex e envie os ZEC para seu endereço protegido.
- **Saque de uma corretora.** Envie os ZEC que comprou para seu endereço protegido WebZjs.

![Trocando ETH por ZEC com a LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Mantenha a proteção.** Use seu endereço protegido para ter privacidade total.

## 5. Envie e receba ZEC

1. Em WebZjs, abra **Transferir saldo**.
2. Insira o **endereço protegido do destinatário** e o **valor**.

![Tela de transferência de saldo no WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Confirme a transação assinando-a em MetaMask.

Os fundos recebidos aparecem em WebZjs assim que a transação for confirmada.

## 6. Verifique e solucione problemas

MetaMask não lista ZEC diretamente, então consulte **WebZjs** para ver seu saldo atualizado. Se algo der errado:

- Confirme se instalou a extensão oficial ChainSafe Snap.
- Verifique se as configurações da rede estão corretas.
- Verifique se o formato do endereço está correto.
- Reconecte usando **Conectar Snap**, se necessário.

> **Dica de segurança.** Instale somente a extensão auditada ChainSafe Snap e revise as permissões antes de aprová-las.

## 7. Verifique os componentes do seu endereço

1. Abra a seção **Receber**. Seu Endereço Unificado é exibido por padrão.
2. Copie-o e cole-o na barra de pesquisa de [ZecBlock](https://zecblock.com).
3. O explorador lista todos os componentes do Endereço Unificado: os endereços **Orchard**, **Sapling** e **Transparent**.

![Componentes do endereço unificado no explorador de blocos](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## É bom saber

- As provas protegidas podem levar um pouco de tempo. WebAssembly realiza o cálculo no seu navegador.
- A recuperação é simples: instale MetaMask e Snap e importe sua frase-semente existente.
- Snap usa por padrão ZEC protegido. Endereços transparentes não são seu foco.
- Use [zecblock.com](https://zecblock.com) para confirmar transações.