# Arti: o cliente Tor em Rust

Arti é a reescrita do cliente Tor em Rust do projeto Tor Projeto. Foi projetado para ser modular, incorporável e pronto para produção, com os mesmos protocolos de anonimato da implementação em C e segurança de memória proporcionada pela linguagem.

> **Status.** A versão mais recente é Arti 2.6.0 (1 de setembro de 2026), de acordo com [Anúncio do Projeto Tor](https://blog.torproject.org/arti_2_6_0_released/). O controle de congestionamento e a criptografia Counter Galois Onion agora estão sempre ativados. Executar Arti como **relay** ainda está em desenvolvimento, então, por enquanto, ele é apenas um cliente. **Não há binários oficiais pré-compilados**: você precisa compilá-lo a partir do código-fonte, conforme descrito abaixo.

## Instalar e executar Arti como proxy SOCKS

<PointList>

<PointItem n="1" title="Install Rust">

Instale uma toolchain Rust funcional a partir de [Site do Rust](https://www.rust-lang.org/) (no Windows, use [rustup](https://rustup.rs/) e o Visual Studio Build Tools) e, em seguida, verifique-a:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Clone the Arti repository">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Build the binary">

```sh
cargo build -p arti --release
```

O binário é criado em `target/release/arti`.

</PointItem>

<PointItem n="4" title="Start the SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

Isso inicia Arti como um proxy SOCKS5 na porta 9150, a mesma porta usada pelo Tor Browser.

</PointItem>

<PointItem n="5" title="Point your applications at it">

Nas configurações de proxy do seu navegador ou de outro aplicativo, defina o proxy SOCKS5 como `localhost:9150`. O tráfego desse aplicativo passará então pela rede Tor.

</PointItem>

</PointList>

## Como tudo se integra

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

O aplicativo se comunica com Arti por SOCKS5, e Arti se comunica com a rede Tor, de modo que seu tráfego é anonimizado ao sair.

## Contribuir

O código está no [Repositório do Arti no GitLab](https://gitlab.torproject.org/tpo/core/arti). A base de código ainda está mudando, então espere refatorações à medida que os recursos forem sendo implementados.

1. Faça um fork do repositório no GitLab (você precisa de uma conta).
2. Adicione seu fork como um repositório remoto, substituindo `_name_` pelo seu nome de usuário no GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Abra uma solicitação de mesclagem a partir do seu fork em `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Durante a revisão, adicione novos commits em vez de fazer rebase e squash; use commits `fixup!` ou `squash!`, se necessário, para que possam ser mesclados automaticamente mais tarde.