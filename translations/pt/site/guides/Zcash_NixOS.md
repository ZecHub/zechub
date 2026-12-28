<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Executando serviços Zcash no NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) é um conjunto de pacotes Nix e módulos NixOS para a stack de nós Zcash, publicado por [Cypherpunk](https://cypherpunk.com/) sob a licença MIT. Cada pacote é compilado a partir de uma tag ou commit upstream fixado, e cada serviço é executado como uma unidade systemd isolada. No NixOS, um nó integral com um indexador ao lado requer algumas linhas de configuração, em vez de uma compilação manual, uma conta de usuário e um arquivo de serviço escrito à mão.

## Resumo

* Um flake fornece `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer e zpay, compilados de fontes fixadas para `x86_64-linux`, `aarch64-linux` e `aarch64-darwin`.
* No NixOS, `services.zcash.<service>.<name>` declara uma instância: sua própria unidade systemd `<service>-<name>`, seu próprio diretório de estado `/var/lib/<service>-<name>` e seu próprio usuário. Um nó Mainnet e um nó Testnet podem ser executados lado a lado.
* As unidades têm o mesmo tipo de isolamento systemd do guia [Nó integral Zebra protegido](/guides/hardened-zebrad), escrito uma vez para cada serviço. O RPC permanece no localhost com autenticação por cookie, e `openFirewall` abre somente a porta peer-to-peer.
* Um indexador pode acompanhar um nó no mesmo host: ele inicia depois que o RPC do nó responde e lê o cookie do nó pelo systemd, para que os dois mantenham usuários separados.
* Um cache binário opcional economiza horas de compilação. Usá-lo significa confiar no CI do projeto. Sem ele, tudo é compilado da fonte.

## O que ele empacota

Versões fixadas em `main` em 18 de novembro de 2026. O projeto as atualiza conforme os lançamentos upstream chegam (somente em 17 de novembro: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), então verifique [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) para ver as versões fixadas atuais.

| Pacote | O que é | Fixado | Binários |
| --- | --- | --- | --- |
| `zakura` | Nó integral [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | O nó Zcash Foundation da [Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | Indexador e servidor de carteira leve da Zingo Labs ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | O indexador alpha da Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Servidor de carteira leve com um nó Zakura incorporado | snapshot instável (17 de novembro de 2026) | `ztreamerd` |
| `lightwalletd` | O servidor light client em Go ([Nós Lightwallet](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Um servidor light client Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | A carteira RPC que substitui a carteira da zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | Facilitador de pagamentos para x402 e MPP | snapshot instável (21 de julho de 2026) | `zpay-runtime`, `zspend-runtime` |

Não existe um pacote zcashd: zcashd foi descontinuado (veja [Nós integrais](/zcash-tech/full-nodes)).

## Teste um binário sem instalar

Com o Nix instalado (flakes habilitados), qualquer pacote é executado diretamente do repositório:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Execute um nó no NixOS

Adicione o flake como uma entrada e importe seu módulo no flake do seu sistema:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Um nó Mainnet Zebra, com seu RPC no localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Isso cria a unidade `zebra-mainnet` com seu estado em `/var/lib/zebra-mainnet`. `settings` é gravado como o próprio arquivo TOML do nó, portanto cada opção do livro [Zebra](https://zebra.zfnd.org) funciona ali. Zakura funciona da mesma forma em `services.zcash.zakura.<name>`. Para um nó Testnet ao lado dele, adicione uma segunda instância com `settings.network.network = "Testnet"` e uma porta RPC diferente.

`sudo systemctl status zebra-mainnet` e `journalctl -u zebra-mainnet -f` mostram o que ele está fazendo.

## Adicione um indexador para carteiras leves

Um nó sozinho não atende carteiras leves (veja [Nós Lightwallet](/zcash-tech/lightwallet-nodes)). Zaino pode acompanhar o nó acima:

```nix
services.zcash.zaino.mainnet = {
  enable = true;
  node = "zebra-mainnet";   # the node's unit name
  settings = {
    grpc_settings.listen_address = "127.0.0.1:8137";
    validator_settings.validator_jsonrpc_listen_address = "127.0.0.1:8232";
  };
};
```

Com `node` definido, a unidade Zaino inicia assim que o RPC do nó responde, reinicia quando o nó reinicia e autentica-se com o cookie RPC do nó, que o systemd fornece como uma credencial. lightwalletd e lightwalletd-rs têm seus próprios módulos (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Eles não serão compilados sem um certificado e uma chave TLS (`tls.certFile`, `tls.keyFile`). A opção `insecureNoTLS` existe, mas sua própria documentação alerta que as carteiras enviam padrões de consulta de chave de visualização por essa conexão, portanto use-a somente atrás de um proxy reverso que encerre TLS no mesmo host, ou em um teste.

A lista completa de opções está em [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Opções que vale conhecer

* **`services.zcash.binaryCache.enable`** adiciona `cypherpunktech.cachix.org` como um substituidor. Sem ele, somente Zebra pode levar meia hora ou mais para compilar. O módulo o adiciona por meio de `nix.settings` porque o próprio `nixConfig` do flake é silenciosamente ignorado para usuários em quem o Nix não confia. Ele vem desativado por padrão, portanto importar o módulo nunca adiciona uma raiz de confiança por conta própria.
* **`zakura.<name>.snapshot.enable`** restaura um snapshot publicado do estado da chain em vez de sincronizar desde a gênese. Um nó restaurado dessa forma confia no publicador do snapshot quanto ao histórico que ele contém; um nó que sincroniza da rede o verifica. O download fica ao lado do estado antes de ser descompactado, portanto o disco precisa ter espaço para ambos simultaneamente.
* **`zakura.<name>.watchdog.enable`** reinicia um nó que está em execução, mas deixou de acompanhar a chain. Ele consulta o endpoint de integridade `/ready`, portanto `settings.health.listen_addr` deve estar definido, e só atua depois que o nó esteve pronto uma vez, para que um nó sincronizando desde a gênese não seja reiniciado em um loop. `watchdog.stallAfter` (padrão de 1800 segundos) define por quanto tempo `/ready` deve falhar primeiro.
* **`services.zcash.zallet.acceptBetaRisk`** deve ser definido como `true` antes mesmo de o módulo Zallet ser compilado. Zallet é um software beta que armazena chaves de gastos, e o upstream recomenda não usá-lo para quantias significativas.
* **`user`**: por padrão, cada instância é executada como um `DynamicUser` do systemd. Defina um usuário fixo somente quando outro serviço precisar ler os arquivos da instância.
* Se você desativar a autenticação por cookie enquanto o RPC escuta em um endereço que não é loopback, a compilação alerta que o RPC não está autenticado e pode ser acessado pela rede.

## O que a proteção cobre

Cada serviço compartilha um bloco de proteção ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), com um comentário explicando cada linha. Em resumo: o serviço pode gravar somente em seu próprio diretório de estado, `/home` e `/root` ficam invisíveis, ele inicia sem capacidades e não pode obter nenhuma, ajustes do kernel, módulos e logs ficam fora de alcance, e ele pode abrir somente sockets IPv4 e IPv6. Cada módulo também é inicializado em um teste de VM no CI.

## Em que você está confiando

O arquivo [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) do projeto é excepcionalmente direto sobre isso e vale a leitura antes de você executar um nó a partir dele:

* **Fixado, não auditado.** Cada pacote fixa uma tag ou commit e o hash de sua árvore de fontes, além do hash de suas dependências vendorizadas, portanto uma tag movida ou um tarball alterado faz a compilação falhar em vez de compilar algo diferente. O empacotamento não revisa o código upstream.
* **Tags upstream assinadas são verificadas onde existem.** Atualmente são Zinder e lightwalletd-rs; os outros upstreams assinam binários ou nada, portanto, para eles, a fixação prova que a fonte não mudou após ser fixada, não que ela veio do mantenedor.
* **Dependências vulneráveis conhecidas são listadas, não corrigidas.** Execuções diárias de `cargo-audit` e `govulncheck` relatam avisos nos próprios lockfiles de cada upstream. As aceitas, com justificativas e datas de revisão, estão em [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **As suítes de testes upstream não são executadas** (elas precisam de pares ativos e estado da chain). Cada binário é executado uma vez e cada módulo é inicializado em uma VM.
* **O cache binário fornece o que o CI compilou.** Somente o CI em pushes para `main` pode gravar nele; pull requests e forks não podem. Um binário em cache não necessariamente passou em seu teste de fumaça. Para verificar um sem confiar no cache, recompile-o localmente (`nix build --rebuild`) e compare.
* **Onde reportar.** Um problema de empacotamento deve ir para um aviso de segurança no repositório zcash.nix. Uma vulnerabilidade em Zebra, Zallet, Zaino ou outro projeto empacotado deve ir para o upstream, não para o zcash.nix.

## Erros comuns

* **Esperar que `nixConfig` habilite o cache.** Para um usuário Nix não confiável, `--accept-flake-config` é silenciosamente ignorado, e o primeiro sinal é uma compilação muito demorada. Use `services.zcash.binaryCache.enable` (ou seu próprio `nix.settings`) em vez disso.
* **Executar somente um nó e esperar que carteiras leves se conectem.** Adicione Zaino, o adaptador lightwalletd da Zinder ou lightwalletd ao lado dele.
* **Expor o RPC para corrigir um problema de conexão.** Mantenha o RPC em `127.0.0.1` e execute indexadores no mesmo host com `node` definido. `openFirewall` deliberadamente nunca abre a porta RPC.
* **Ativar o watchdog sem um endereço de integridade.** O módulo para com um erro até que `settings.health.listen_addr` seja definido.
* **Tratar uma versão fixada como uma recomendação.** Zinder é alpha, Zallet é beta e Ztreamer é um snapshot não lançado. A fixação os torna reproduzíveis, não estáveis.

## Páginas relacionadas

* [Nós integrais](/zcash-tech/full-nodes) - o que um nó integral faz e quais implementações existem
* [Nó integral Zebra protegido](/guides/hardened-zebrad) - o mesmo tipo de isolamento systemd, configurado manualmente no Ubuntu
* [Nó Zakura](/zcash-tech/zakura-node) - a segunda implementação de nó, bifurcada de Zebra
* [Zaino](/zcash-tech/zaino) e [Zinder](/zcash-tech/zinder) - os indexadores que o zcash.nix pode executar ao lado de um nó
* [Nós Lightwallet](/zcash-tech/lightwallet-nodes) - os servidores consultados por carteiras leves
* [Guia de migração: zcashd para zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - migrando do zcashd descontinuado

## Onde posso aprender mais?

* [zcash.nix no GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING e SECURITY
* [Todas as opções do NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [Manual do NixOS: flakes e módulos](https://nixos.org/manual/nixos/stable/)
