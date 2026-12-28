<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# MetaMask Zcash Snap Guia de integração

> Armazene e envie ZEC blindadas da extensão de navegador MetaMask, usando a Zcash Snap de ChainSafe e a carteira web WebZjs.

## Resumo

* ChainSafe Zcash Snap adiciona ZEC blindadas ao MetaMask no desktop (Chrome, Edge, Firefox). Não é necessário instalar um software separado de Zcash.
* Suas chaves de Zcash são derivadas da sua frase de recuperação MetaMask. Essa frase agora protege tanto seu ETH quanto seu ZEC.
* Você gerencia ZEC pela carteira WebZjs em webzjs.red.dev, não na lista de ativos da própria MetaMask.
* Sua conta recebe um endereço unificado, para que os remetentes paguem a você pelo pool mais privado que eles aceitam.
* Adicione fundos fazendo uma conversão (por exemplo, de ETH para ZEC) ou sacando ZEC de uma corretora para seu endereço blindado.
* Recuperação: reinstale MetaMask e Snap, depois importe sua frase de recuperação existente.

## Explicação principal

Um MetaMask Snap é um complemento pequeno e isolado que ensina uma nova blockchain ao MetaMask. O Zcash Snap, desenvolvido por ChainSafe e auditado pela Hacken, permite que MetaMask derive chaves de Zcash da sua frase de recuperação existente e assine transações de Zcash.

O próprio MetaMask não exibe um saldo de ZEC. Em vez disso, a carteira web WebZjs se conecta ao Snap, sincroniza com a rede Zcash por meio de um servidor lightwalletd e exibe seus endereços e saldo. As provas blindadas são calculadas no seu navegador com WebAssembly, por isso o envio pode levar alguns instantes.

As etapas abaixo explicam como instalar o Snap, conectar WebZjs, adicionar fundos à carteira, enviar e receber, e verificar as partes do seu endereço unificado.

## Guia completo

Para ver um passo a passo completo com explicações visuais, assista a este [**guia YouTube**](https://www.youtube.com/watch?v=UJh9Ilkohdw): 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="Como usar ZEC no MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

Agora, MetaMask é compatível com **Zcash blindadas (ZEC)** por meio do **Zcash Snap desenvolvido pela ChainSafe**, permitindo que você envie, receba e gerencie ZEC privadas diretamente na carteira do navegador. Auditado pela **Hacken** e listado no **diretório oficial de Snaps do MetaMask**, ele não requer **software separado de Zcash**: somente MetaMask e Snap.

---

## **Pré-requisitos**


> [**Extensão MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (somente desktop): Chrome, Edge ou Firefox.
> Conta MetaMask: frase semente protegida; Snap deriva as chaves de Zcash dela.  
> Conexão estável com a internet: para sincronizar com a rede Zcash.  
> Fundos: ETH para converter em ZEC ou ZEC de uma corretora.

> **Dica:** Proteja sua frase de recuperação MetaMask: ela controla tanto seu ETH quanto seu ZEC.

---

## **1. Instale o Zcash Snap**

1. Acesse o [**diretório de Snaps do MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. Pesquise por [**"Zcash WebZjs Wallet"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) ou [**"WebZjs Zcash Snap"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. Clique em **Instalar/Adicionar ao MetaMask**.
4. Aprove permissões como:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. Não é necessário adicionar uma rede**

Você não precisa adicionar uma rede Zcash ao MetaMask. O formulário **Adicionar rede** do MetaMask aceita apenas endpoints RPC no padrão Ethereum (EVM) e verifica o ID da chain de cada um. Zcash não tem nenhum dos dois, então um servidor Zcash é rejeitado com a mensagem "Não foi possível buscar o ID da chain. O URL RPC está correto?". O Snap e a carteira WebZjs se conectam ao Zcash automaticamente.

A carteira WebZjs acessa Zcash por meio de `https://zjs.zec.rocks/mainnet`, um servidor lightwalletd compatível com WebZjs (gRPC-web), operado por [zec.rocks](https://zec.rocks) (@emersonian). Para a testnet, use `https://zjs.zec.rocks/testnet`. Se você hospedar a carteira web WebZjs, este é o valor a definir como `LIGHTWALLETD_PROXY`.

---

## **3. Conecte-se à carteira WebZjs**

1. Acesse [webzjs.red.dev](https://webzjs.red.dev), o site da carteira indicado para este Snap no diretório de Snaps do MetaMask. O site antigo webzjs.chainsafe.dev solicita um Snap diferente, cuja instalação é recusada pelo MetaMask ("O snap não está na lista de permissões").  
2. Clique em **Conectar ao MetaMask Snap**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Aprove a conexão.  
4. Consulte o resumo da sua conta Zcash, incluindo:
   - Endereços unificados e endereço transparente

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Aguarde a conclusão da sincronização.




---

## **4. Adicione fundos à sua carteira**

> **Converta ETH em ZEC**: use serviços como **LeoDex** e envie para seu endereço blindado.  
> **Saque de corretora**: saque ZEC comprado para seu endereço blindado WebZjs.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => Use endereços blindados (z) para ter **privacidade total**.

---

## **5. Envie/receba ZEC**

1. Em **WebZjs**, acesse **Transferir saldo**.  
2. Informe:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. Confirme a transação no MetaMask (assine a transação).  
5. Os fundos recebidos aparecerão em WebZjs após a confirmação.

---

## **6. Verifique e resolva problemas**

> Consulte **WebZjs** para ver os saldos atualizados **(MetaMask ainda não listou ZEC diretamente)**.  
> Se ocorrerem problemas:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Dica de segurança:** Instale somente o **Zcash WebZjs Wallet Snap auditado** do diretório de Snaps do MetaMask; revise as permissões antes de aprová-las.

---

## **7. Verifique os componentes do endereço**

1. Acesse a seção **Receber**: seu endereço unificado será exibido por padrão.  
2. Copie o endereço unificado e acesse o [Zcash explorador de blocos](https://mainnet.zcashexplorer.app/).  
3. Cole seu endereço unificado na barra de pesquisa.  
4. Você verá todos os componentes do endereço unificado, incluindo:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Observações adicionais**

> Use a MetaMask**versão mais recente [**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en): a versão pública é compatível com Snaps.  
> As provas blindadas podem levar algum tempo; WebAssembly faz os cálculos no navegador.  
> A recuperação é simples: instale MetaMask e Snap, depois importe sua frase semente existente.  
> A Snap usa **ZEC blindadas** por padrão; endereços transparentes **não são o foco**.  
> Use [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) para confirmar transações.
