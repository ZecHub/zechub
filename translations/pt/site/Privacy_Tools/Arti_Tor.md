# Arti: o cliente Tor em Rust

Arti é uma reescrita do cliente Tor em Rust feita pelo projeto Tor. Ele foi projetado para ser modular, incorporável e pronto para produção, com os mesmos protocolos de anonimato da implementação em C e a segurança de memória proporcionada pela linguagem.

> **Status.** A versão mais recente é Arti 2.6.0 (1º de setembro de 2026), conforme o anúncio do projeto [Tor](https://blog.torproject.org/arti_2_6_0_released/). O controle de congestionamento e a criptografia Counter Galois Onion agora estão sempre ativados. A execução de Arti como **relay** ainda está em desenvolvimento, então, por enquanto, ele funciona apenas como cliente. **Não há binários oficiais pré-compilados**: você precisa compilá-lo a partir do código-fonte, conforme descrito abaixo.

## Instale e execute Arti como proxy SOCKS

<PointList>

<PointItem n="1" title="Instale Rust">

Instale uma toolchain Rust funcional pelo site do projeto [Rust](https://www.rust-lang.org/) (no Windows, use [rustup](https://rustup.rs/) e o Visual Studio Build Tools) e confira a instalação:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Clone o repositório Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Compile o binário">

```sh
cargo build -p arti --release
```

O binário será criado em `target/release/arti`.

</PointItem>

<PointItem n="4" title="Inicie o proxy SOCKS">

```sh
./target/release/arti proxy -p 9150
```

Isso inicia Arti como um proxy SOCKS5 na porta 9150, a mesma porta usada pelo Tor Browser.

</PointItem>

<PointItem n="5" title="Configure seus aplicativos para usá-lo">

Nas configurações de proxy do navegador ou de outro aplicativo, defina o proxy SOCKS5 como `localhost:9150`. O tráfego desse aplicativo passará pela rede Tor.

</PointItem>

</PointList>

## Como tudo funciona em conjunto

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

O aplicativo se comunica com Arti por SOCKS5, e Arti se comunica com a rede Tor, para que seu tráfego saia de forma anônima.

## Contribua

O código está no repositório [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). A base de código ainda está mudando, então espere refatorações à medida que novos recursos forem implementados.

1. Faça um fork do repositório no GitLab (você precisa de uma conta).
2. Adicione seu fork como repositório remoto, substituindo `_name_` pelo seu nome de usuário no GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Abra uma solicitação de merge a partir do seu fork em `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Durante a revisão, adicione novos commits em vez de fazer rebase e squash; use commits `fixup!` ou `squash!`, se necessário, para que possam ser agrupados automaticamente mais tarde.
