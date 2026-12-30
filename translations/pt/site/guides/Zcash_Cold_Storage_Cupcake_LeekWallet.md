# Zcash armazenamento a frio com Cupcake e LeekWallet

## Resumo

- Use um celular offline dedicado com Cupcake e um segundo dispositivo com Cake Wallet para uma configuração que usa apenas QR.
- Monte LeekWallet Zcash como um projeto de testnet. O app complementar Android se conecta por USB ou Bluetooth e oferece assinatura experimental por QR.
- Faça backup das palavras de recuperação offline e ensaie uma restauração antes de confiar em qualquer uma das configurações.

O armazenamento a frio mantém as chaves que podem gastar seu ZEC em um dispositivo separado. Uma carteira online consulta seu saldo e prepara transações. Você revisa e aprova cada gasto no dispositivo assinador antes que a carteira online possa transmiti-lo.

| Assinador | App complementar online | Qual configuração usar |
| --- | --- | --- |
| Cupcake em um celular Android dedicado ou iPhone | Cake Wallet em Android, iPhone ou iPad | Uma configuração que usa apenas QR, com um celular extra. Requer Cupcake 1.2.0 e Cake Wallet 6.5.4 ou mais recente. [Versões compatíveis](https://docs.cakewallet.com/cupcake/zcash) |
| LeekWallet Zcash em uma placa CAM ESP32-S3 | O fork do projeto LeekWallet Zcash Android | Uma versão experimental para aprendizado e testnet. A configuração documentada se conecta por USB ou Bluetooth antes de testar a assinatura por QR. |

O app complementar recebe uma chave de visualização para localizar suas transações e gerar endereços de recebimento. Qualquer pessoa que obtenha essa chave pode conhecer a atividade da sua carteira. Compartilhe um endereço de recebimento com quem vai pagar. Mantenha o QR de pareamento e a chave de visualização em sigilo. [Zcash chaves de visualização unificadas](https://zips.z.cash/zip-0316)

## Configurar Cupcake

### Criar a carteira no celular offline

1. Instale Cupcake pelo site oficial em um celular dedicado, com câmera funcional e sistema operacional compatível. Instale Cake Wallet em outro dispositivo. Depois de instalar Cupcake, remova o SIM do assinador, se houver, ative o modo avião e confirme que o Wi-Fi e o Bluetooth estão desligados. Mantenha o celular offline a partir deste momento. [Cupcake downloads](https://cupcakewallet.com/) · [Cake Wallet versões](https://github.com/cake-tech/cake_wallet/releases)
2. Em Cupcake, selecione **Zcash (ZEC)** e escolha **Criar nova carteira**. Defina um PIN ou uma senha e anote, na ordem, as palavras de recuperação 12 exibidas. Conclua a verificação de backup do app. Guarde as palavras offline em um local seguro. Uma foto, uma nota na nuvem ou uma cópia em um chat coloca suas chaves de gastos em um sistema online. [Cupcake configuração](https://docs.cakewallet.com/cupcake/getting-started)
3. Deixe desativada a opção de frase secreta da seed, a menos que você tenha um plano para fazer backup dela e recuperá-la. Se ativá-la, a recuperação exigirá a frase secreta exata, incluindo maiúsculas e minúsculas, além das palavras. O PIN do dispositivo desbloqueia o app. Anote a data aproximada de criação junto às informações de recuperação para que você possa definir uma data de início de verificação adequada mais tarde. [Cupcake opções de Zcash](https://docs.cakewallet.com/cupcake/zcash)

### Conectar Cake Wallet e receber ZEC

1. No menu de Cupcake, abra **Conectar ao Cake Wallet**. No dispositivo online, acesse **Carteiras → Restaurar carteira → App Cupcake** e escaneie o QR de pareamento diretamente na tela do celular offline. Isso importa a chave de visualização. Digite as palavras de recuperação somente no assinador offline. [Cupcake etapas de pareamento](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
2. Defina a data de restauração alguns dias antes da criação da carteira. Se você restaurou uma carteira existente em Cupcake, use uma data anterior à primeira transação dela. Uma data muito recente pode deixar fundos antigos de fora. Deixar a altura em zero torna o processo muito mais demorado. Aguarde a sincronização de Cake Wallet. [Cupcake data de início da verificação](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
3. Abra **Receber** na conta pareada de Cupcake em Cake Wallet. Use **Blindado** para quem envia com suporte a Ironwood. Use **Unificado** se quem envia precisar da opção blindada compatível e confirme que a carteira dessa pessoa consegue enviar para esse endereço. **Público** é um endereço transparente. Antes de enviar, confira o endereço completo no app de envio e compare com o endereço da conta pareada. Comece com um pequeno depósito que você possa gastar em um teste e aguarde a confirmação. [Cupcake tipos de endereço](https://docs.cakewallet.com/cupcake/zcash#receive-zec)

### Enviar um valor de teste

1. Quando Cake Wallet terminar de sincronizar, prepare um pequeno envio para um endereço que você controla. Confira o endereço, o valor e a taxa da rede. A confirmação de envio em Cake Wallet abre um QR animado para Cupcake escanear.
2. Use o scanner de Cupcake para ler toda a animação. Na tela de confirmação de Cupcake, compare o destino com o endereço para o qual você pretendia enviar. Confira o valor e a taxa antes de assinar. Cancele se algo estiver diferente.
3. Em Cake Wallet, use **Escanear código QR** para ler a animação assinada de Cupcake. Cake Wallet transmite a transação assim que termina a leitura. Confira a confirmação em Cake Wallet e verifique se os fundos chegaram à carteira de recebimento. [Cupcake tutorial de envio](https://docs.cakewallet.com/cupcake/zcash#send-zec)

Se você receber em um endereço público, Cake Wallet exibirá esses fundos separadamente. Abra o aviso de fundos sem blindagem e inicie a blindagem. Confira a autotransferência e a taxa em Cupcake e assine; em seguida, escaneie a resposta em Cake Wallet. Aguarde a confirmação antes de gastar do saldo blindado. [Cupcake tutorial de blindagem](https://docs.cakewallet.com/cupcake/zcash#shield-zec-that-arrives-at-a-public-address)

## Montar um LeekWallet para testnet

LeekWallet é um assinador DIY sem auditoria independente. O firmware `v0.1.0` deixa desativadas a criptografia do flash e a inicialização segura. O acesso físico à placa pode expor o flash, e o PIN oferece proteção limitada nesse cenário. Use uma seed de teste nova e não mantenha suas economias nesta versão. As versões do app complementar de outubro são anteriores à atualização da rede NU7. Antes de tentar um teste on-chain, confira as notas de compatibilidade para ver se há um app complementar atualizado. Se você só tiver o app complementar de outubro, comece pelo simulador. [Status do projeto](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#status) · [NU7 notas de compatibilidade](https://github.com/0xOucan/leekwallet-zcash/blob/zecathon/docs/zcash/MAINNET.md#nu7)

### Montar, verificar e inicializar o assinador

1. Para a versão original de OLED, use a placa CAM ESP32-S3-N16R8 com sua câmera OV5640 e um 1.5 display SH1107 de 128 × 128 I²C OLED, um encoder rotativo EC11 e um botão Cancelar. Siga a tabela de pinos correspondente à placa exata e alimente os módulos com 3.3 V. Desconecte a placa antes de alterar a fiação. [OLED fiação da montagem](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/firmware/docs/WIRING-S3CAM.md)
2. Verifique se o firmware corresponde à placa e ao display. Confira a assinatura na lista de checksums da versão e compare o download com o hash assinado. Conecte a placa vazia por USB e siga as instruções do flasher do projeto. A imagem de provisionamento apaga as carteiras salvas. Se você já tiver uma placa, confirme o backup de recuperação e siga as instruções de atualização para esse modelo exato. [Guia de verificação de versões](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#verifying-a-download) · [Imagens de provisionamento e atualização](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#what-a-release-contains)
3. Depois de gravar o firmware, desconecte a placa do computador. Ao usar QR, alimente-a por uma fonte independente. Selecione **Nova carteira** na placa, gere uma seed nova e anote-a offline. Defina um PIN se você usar a opção de carteira armazenada. Mantenha a placa e o app complementar na testnet durante todo este exercício. [Visão geral do firmware](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#what-works)

### Parear o app complementar da testnet e revisar um envio

1. Use o app Android **LeekWallet Zcash (testnet)** de 64 bits, disponível no fork ZODL do projeto. A versão de pré-lançamento `3.17.0-leek.2` corrige um problema de pareamento em `leek.1`. Verifique o app usando as informações de lançamento assinadas do app complementar. [Android versões](https://github.com/0xOucan/leekwallet-zcash-android/releases) · [Guia de verificação do app](https://github.com/0xOucan/leekwallet-zcash-android/blob/v3.17.0-leek.2/LEEKWALLET-RELEASE.md)
2. Adicione **LeekWallet** como carteira de hardware no app complementar. Para configurar, escolha um cabo USB On-The-Go ou Bluetooth, confira se os seis dígitos correspondem nas duas telas e aprove no dispositivo. O app complementar importa uma conta somente para consulta, com sua altura inicial de verificação. [Android instruções de pareamento](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#using-it-with-the-board)
3. Na tela Receber da carteira conectada, use **Verificar no dispositivo** enquanto estiver conectado e compare o endereço exibido na placa com o do celular. Para testar com uma versão compatível com a rede, use moedas de testnet (TAZ). Aguarde o app complementar terminar de sincronizar. [LeekWallet verificação de recebimento](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)
4. Para testar a assinatura experimental por QR, desconecte os dados USB e deixe Bluetooth desligado. Na conta pareada de LeekWallet, prepare um envio de teste e escolha QR na tela de assinatura. Mantenha o celular parado para que a câmera da placa leia a transação não assinada animada. Confira cada saída na placa antes de aceitar. Escaneie o QR de retorno da placa com o celular. O app complementar aplica as assinaturas, gera a prova da transação e a transmite. Confira a carteira de testnet destinatária antes de tentar outro envio. [LeekWallet fluxo de assinatura](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#how-it-works) · [Android suporte a QR](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)

Se as versões disponíveis para você não puderem enviar na testnet, explore o fluxo usando a placa simulada do projeto com suas chaves de teste públicas. Não insira palavras de recuperação reais em simuladores, apps complementares ou navegadores. [LeekWallet simulador](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon/firmware/sim)

## Verificar a recuperação antes de confiar no armazenamento a frio

Anote qual assinador e qual rede você usou, a data de criação da carteira ou a altura do bloco e a conta, caso o assinador use várias. Em um assinador offline extra, pratique a restauração usando as palavras e a frase secreta opcional. Confirme que ele reproduz a mesma conta antes de colocar mais fundos nele. Se você perder apenas o dispositivo online, recrie o app complementar pareando-o novamente com o assinador e verificando a partir da data original da carteira. Evite apagar o único assinador funcional para testar a recuperação.

*Os procedimentos deste guia se baseiam nas notas de lançamento, na documentação do projeto e na análise do código-fonte.*

## Páginas relacionadas

- [Zcash carteiras](/using-zcash/wallets)
- [Assinatura blindada a frio](/zcash-tech/shielded-cold-signing)
