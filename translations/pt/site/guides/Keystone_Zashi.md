<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Keystone Zodl (anteriormente Zashi) Guia do usuário

> Mantenha ZEC blindados em armazenamento frio: combine uma carteira de hardware Keystone com o aplicativo Zodl (anteriormente Zashi, renomeado em fevereiro de 2026) e assine transações por código QR.

## Resumo

* Keystone 3 Pro (ou Keystone 3) com o firmware Cypherpunk funciona como dispositivo de assinatura isolado da rede para Zodl, permitindo que as ZEC blindadas permaneçam em armazenamento frio.
* Desde a atualização NU7 (5 de novembro de 2026), o Keystone precisa do firmware **3.2.2 ou posterior** para assinar transações Zcash. Se você configurou o dispositivo antes dessa data, atualize-o antes do próximo envio.
* Antes de começar: bateria acima de 20%, cabo USB (ou cartão MicroSD FAT32) para atualizações de firmware e o aplicativo Zodl no celular.
* Verifique primeiro o dispositivo no site de Keystone. Isso confirma que ele não foi adulterado durante o transporte.
* Crie a carteira no Keystone e anote a frase semente de 24 palavras em um local offline. Ela nunca deve ser inserida no Zodl.
* Conecte: no Keystone, toque em "..." > Conectar carteira de software > Zodl; depois, no Zodl, toque em Conectar carteira de hardware e leia o código QR.
* Zodl cria cada transação; você aprova e assina na tela do Keystone, lendo códigos QR nos dois sentidos.

## Explicação principal

Uma carteira de hardware mantém suas chaves de gastos em um dispositivo separado que nunca se conecta à internet. Keystone é isolado da rede: ele se comunica com seu celular somente por códigos QR, sem Bluetooth ou USB.

Nesta configuração, Zodl é o lado de "observação". Ele sincroniza com a rede Zcash, mostra seu saldo blindado e prepara transações. O Keystone guarda a frase semente e assina. Um celular comprometido pode ver seu saldo, mas não pode movimentar fundos sem aprovação no Keystone.

Atualizar o aplicativo do celular não é suficiente após uma atualização da rede: o Keystone também precisa assinar para uma atualização específica. Após a ativação de NU7 em 5 de novembro de 2026, usuários relataram que seus dispositivos Keystone não conseguiam mais assinar transações Zcash ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). O firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 de novembro de 2026, Web3 e Cypherpunk) corrigiu isso ao migrar o código Zcash do dispositivo para as bibliotecas da versão NU7. O firmware Cypherpunk também oferece verificação de endereço blindado Zcash desde a versão 3.1.4 (outubro de 2026): o dispositivo verifica se um endereço unificado pertence à própria carteira.

As etapas a seguir mostram como preparar o dispositivo, verificá-lo, atualizar o firmware, criar a carteira e conectá-la ao Zodl.

## Visão geral

Guia Twitter:  => [Zodl (anteriormente Zashi) x Integração da carteira de hardware Keystone TwitterGuia](https://x.com/zashi_app/status/1869793574880973144) 

Essa integração representa uma evolução significativa na usabilidade do Zcash, pois permite o armazenamento frio de ZEC blindados. A comunidade Zcash enfrentou contratempos com outras plataformas de carteiras de hardware no passado, mas Keystone surgiu como parceira colaborativa, disposta a superar limites e inovar junto com o Electric Coin Company. A equipe Keystone recebeu um subsídio ZCG para financiar sua parte do trabalho.

## Tutorial de Keystone X Zodl

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="Tutorial de Keystone X Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## Preparação
[Encomendar e receber seu Keystone 3 Pro ou Keystone 3](https://keyst.one) 

Nível da bateria: certifique-se de que a bateria do seu dispositivo keystone esteja acima de 20%.

Cabo USB ou cartão SD:

- Cabo USB para atualização do firmware (incluído).
- Cartão MicroSD (com menos de 1 TB) para atualizações (vendido separadamente).

Acesse o site oficial da Keystone para fazer a verificação e atualizar o firmware.

Configure o aplicativo Zodl no seu celular.

## [Guia passo a passo (dispositivo Keystone)](https://keyst.one/get-started) 


**Escolha o idioma**

- **Verificação do dispositivo (por QR):** A verificação do dispositivo é essencial para detectar possíveis adulterações durante o transporte, prevenir ataques à cadeia de suprimentos e garantir a segurança do firmware instalado.
  - Acesse a página de verificação do dispositivo no site Keystone.
  - Clique em Ler código QR no site oficial.
  - Use a câmera do seu Keystone para ler o código QR exibido no site.
  - Um código de verificação aparecerá na tela do seu Keystone.
  - Digite esse código no site para concluir o processo de verificação.

- **Atualização de firmware:**
  - Para Zcash, instale a versão 3.2.2 ou posterior. O firmware antigo não consegue assinar transações desde NU7 (veja acima).
  - Atualize usando um cartão MicroSD
    - Certifique-se de que a carteira Keystone tenha pelo menos 20% de carga na bateria.
    - Insira o cartão SD no computador e formate-o como FAT32.
    - Baixe a versão mais recente do firmware Cypherpunk na página de atualização de firmware [Keystone](https://keyst.one/firmware) e salve o arquivo keystone3.bin na raiz do cartão MicroSD.
    - Insira o cartão SD com o firmware na carteira Keystone.
    - Acesse a opção "Atualizar" na carteira Keystone e siga as instruções na tela para iniciar o processo de atualização.
  - **Atualize usando um cabo USB**
    - Se a versão do firmware for anterior à 1.0.4, você precisará fazer a atualização inicial usando um cartão MicroSD antes de continuar com as atualizações por USB.
    - Certifique-se de que a carteira Keystone tenha pelo menos 20% de carga na bateria.
    - Toque em Via USB e use o cabo USB para conectar a carteira Keystone ao computador. Toque em [Aprovar] para conceder acesso USB à carteira Keystone, pois, caso contrário, talvez ela permita apenas o carregamento.
    - Abra o navegador do computador e acesse a página de atualização de firmware [Keystone](https://keyst.one/firmware)
    - Na página de atualização, clique no botão Instalar atualização e siga as instruções para instalar o firmware mais recente.
- **Criar carteira:**
    - Senha segura: escolha um PIN ou uma senha forte para proteger sua carteira.
    - Dê um nome à carteira (opcional): se quiser, dê um nome à carteira para identificá-la facilmente ou pule esta etapa.
    - Selecione Criar nova carteira se estiver configurando uma carteira pela primeira vez.
    - Seu dispositivo vai gerar uma frase semente de 24 palavras.
    - Anote essa frase semente e guarde-a em segurança.
    - Confirme a frase semente verificando se as palavras estão na ordem correta, conforme exibidas na tela.
- **Conectar a carteira Zodl + Keystone:**
    - No dispositivo Keystone: toque em … na página principal.
    - Toque em Conectar carteira de software e escolha Zodl. O código QR para conectar ao Zodl será exibido.
    - No aplicativo Zodl: toque no menu suspenso Zodl (no canto superior esquerdo da tela).
    - Toque em Conectar carteira de hardware.
    - Toque em Pronto para ler.
    - Leia o código QR exibido no dispositivo Keystone.
    - No aplicativo Zodl: confirme a conta da carteira Keystone tocando na conta exibida.
    - Toque em Conectar na parte inferior da tela.


## Ajuda adicional

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="Conectar a carteira de hardware Keystone ao Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="Assinar uma transação de saída com Keystone"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
