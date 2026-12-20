<a href="https://github.com/Zechub/zechub/edit/main/site/Zcash_Community/ZFAV_Club/Guides/Website_On_IPFS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Publique um site no IPFS 

![](/content-images/IPFS-40c2e22732.webp)

## Introdução ao IPFS 

O IPFS (InterPlanetary File System) é um protocolo e uma rede peer-to-peer projetados para criar um método descentralizado de armazenar e compartilhar arquivos. 

Diferente do modelo tradicional cliente-servidor da internet, o IPFS permite que os usuários compartilhem arquivos diretamente entre si, em vez de depender de um servidor centralizado para armazenar e distribuir conteúdo. 

Os arquivos no IPFS são endereçados por meio de *endereçamento por conteúdo*, ou seja, cada arquivo recebe um hash único, ou IDENTIFICADOR DE CONTEÚDO (CID), baseado no seu conteúdo, e esse hash é usado para recuperar o arquivo da rede.

O IPFS armazena o conteúdo como blocos identificados por CIDs. Adicionar um arquivo o armazena no seu nó; isso não o copia automaticamente para outros nós. Mantenha uma cópia acessível online, ou providencie um pinning remoto, para que outros leitores possam recuperá-lo. Veja [Persistência no IPFS](https://docs.ipfs.tech/concepts/persistence/).

Leia [Uma introdução ao IPFS](https://web.archive.org/web/20230206195124/https://blog.infura.io/post/an-introduction-to-ipfs)



## Criando seu site 

Neste exemplo, vamos criar um site simples. 

[Site de exemplo](https://web.archive.org/web/20250719173722/http://www.squirrel.surf/)


**Passo 1:** Se você não tem familiaridade com web design, escreva o conteúdo principal do seu site, incluindo título, corpo principal do texto, com links para outras páginas/sites e rodapés.

**Passo 2:** Use um [template HTML!](https://nicepage.com/html-templates) Cole o texto que você escreveu nos lugares correspondentes. Opcionalmente, crie também uma folha de estilo .CSS para o seu site. 

**Passo 3:** Coloque sua página inicial em `index.html` na raiz da pasta do site. Inclua as imagens e o CSS dela, usando caminhos relativos como `style.css` para que também funcionem em uma URL de gateway do IPFS.



## Configurando um nó

O [IPFS Desktop](https://docs.ipfs.tech/install/ipfs-desktop/) gerencia o nó para você. Mantenha-o em execução enquanto estiver compartilhando seu site.

Para o [caminho pela linha de comando](https://docs.ipfs.tech/how-to/command-line-quick-start/), inicialize um novo repositório uma única vez:

```sh
ipfs init
```

Em seguida, inicie o nó e deixe este terminal aberto:

```sh
ipfs daemon
```

Execute os comandos restantes em um segundo terminal. Não inicie um segundo daemon se o IPFS Desktop já gerencia este repositório.

**Adicione a pasta do site ao IPFS**: 

No IPFS Desktop, selecione a pasta com os arquivos do seu site usando a opção Add Folder.

![](/content-images/ipfs-site-folder-2c96524d98.webp)

--

Para o caminho pela CLI, execute isto a partir do diretório pai da pasta do seu site:

```sh
ipfs add -r folder_name
```

Substitua `folder_name` pelo nome da sua pasta (coloque entre aspas nomes que contenham espaços). Salve o CID da última linha `added ... folder_name`: ele identifica o diretório inteiro, não apenas `index.html`.


### Faça o pin do site no IPFS:

O comando `ipfs add` da CLI faz o pin do conteúdo importado localmente por padrão. Verifique o pin da pasta com:

```sh
ipfs pin ls YOUR_FOLDER_CID
```

Substitua `YOUR_FOLDER_CID` pelo CID do passo anterior; a saída deve mostrar `recursive`. O pinning protege a cópia deste nó contra a coleta de lixo, mas não mantém online um computador desligado. Para manter a disponibilidade enquanto seu nó estiver offline, providencie um [pinning remoto](https://docs.ipfs.tech/how-to/work-with-pinning-services/) e confirme que o serviço remoto terminou o pinning.

### Acesse seu site no IPFS: 

Primeiro, verifique seu site pelo gateway local em `http://127.0.0.1:8080/ipfs/YOUR_FOLDER_CID/` (use a porta do gateway exibida pelo seu daemon, se for diferente). A barra final permite que os links relativos sejam resolvidos dentro do diretório.

Um gateway público como `https://ipfs.io/ipfs/YOUR_FOLDER_CID/` pode servi-lo assim que conseguir recuperar o conteúdo de um nó acessível. Uma pré-visualização local bem-sucedida não comprova a disponibilidade pública.

No nosso caso, o CID = "QmW2UEfap1vrRRvS5H9wed8qmsx4WsvXBk3GPGVVfWx3r3"


## IPNS 

Sistema de nomes InterPlanetary (IPNS) permite que você atualize os CIDs do IPFS associados ao seu site e continue servindo um link estático. Ele é fornecido como uma chave.

![](/content-images/dns-query.a0134a75-9ef7817f80.webp)

No menu de configurações da pasta do seu site no aplicativo desktop do IPFS, selecione Publish to IPNS.  

![](/content-images/IPNS-2fe62cc369.webp)

Chave: "k51qzi5uqu5di670a6uxywo17b2be1eyhoa2cl0qlwpfxn5p9ypcu8jbzgnj4n"

Ela também pode ser usada para visualizar nosso site por meio de um gateway: https://ipfs.io/ipns/k51qzi5uqu5di670a6uxywo17b2be1eyhoa2cl0qlwpfxn5p9ypcu8jbzgnj4n


## DNS Link 
 
O site foi criado; agora precisamos de uma forma de apontar uma URL para o conteúdo. 

Para `example.com`, adicione este registro DNS, substituindo `YOUR_FOLDER_CID` pelo CID do seu diretório:

| Tipo | Nome | Valor |
|---|---|---|
| TXT | `_dnslink.example.com` | `dnslink=/ipfs/YOUR_FOLDER_CID` |

Alguns provedores de DNS acrescentam a zona automaticamente; nesse caso, digite apenas `_dnslink`. Se você estiver usando o nome IPNS acima, o valor pode ser `dnslink=/ipns/YOUR_IPNS_NAME`. Veja [DNSLink](https://docs.ipfs.tech/concepts/dnslink/).

![](/content-images/example-c2a9edb28b.webp)

Após a propagação do DNS, teste `https://ipfs.io/ipns/example.com/`. Servir o site diretamente em `https://example.com/` também exige um gateway compatível com DNSLink e configuração de HTTPS; o registro TXT sozinho não configura essas coisas. Siga o [guia de domínio personalizado](https://docs.ipfs.tech/how-to/websites-on-ipfs/custom-domains/).

Parabéns! Você configurou um site resistente à censura. 


**Recursos**

[Documentação do IPFS](https://docs.ipfs.tech)

[Documentação do IPNS](https://docs.ipfs.tech/concepts/ipns/)

[DNS link Docs](https://dnslink.io/#introduction)
