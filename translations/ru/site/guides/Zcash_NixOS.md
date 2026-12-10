<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редактировать страницу"/>
</a>

# Запуск сервисов Zcash на NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) — это набор пакетов Nix и модулей NixOS для стека узлов Zcash, опубликованный [Cypherpunk](https://cypherpunk.com/) под лицензией MIT. Каждый пакет собирается из закреплённого тега или коммита upstream-проекта, а каждый сервис запускается как изолированный юнит systemd. В NixOS полный узел с индексатором рядом с ним настраивается несколькими строками конфигурации вместо ручной сборки, учётной записи пользователя и самостоятельно написанного файла сервиса.

## Кратко

* Один flake предоставляет `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer и zpay, собранные из закреплённого исходного кода для `x86_64-linux`, `aarch64-linux` и `aarch64-darwin`.
* В NixOS `services.zcash.<service>.<name>` объявляет один экземпляр: собственный юнит systemd `<service>-<name>`, собственный каталог состояния `/var/lib/<service>-<name>` и собственного пользователя. Узлы основной сети и тестовой сети могут работать параллельно.
* Юниты используют тот же тип изоляции systemd, что и руководство [Укреплённый полный узел Zebra](/guides/hardened-zebrad); она написана один раз для каждого сервиса. RPC остаётся на localhost с аутентификацией через cookie, а `openFirewall` открывает только одноранговый порт.
* Индексатор может следовать за узлом на том же хосте: он запускается после того, как начинает отвечать RPC узла, и считывает cookie узла через systemd, поэтому оба используют отдельных пользователей.
* Необязательный бинарный кэш экономит часы компиляции. Его использование означает доверие CI проекта. Без него всё собирается из исходного кода.

## Что входит в пакеты

Версии закреплены в `main` по состоянию на 18 ноября 2026 года. Проект обновляет их по мере выхода релизов upstream-проектов (только 17 ноября: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), поэтому актуальные закреплённые версии проверяйте в [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages).

| Пакет | Что это | Закреплённая версия | Бинарные файлы |
| --- | --- | --- | --- |
| `zakura` | Полный узел [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Узел Zcash Foundation от [Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | Индексатор Zingo Labs и сервер лёгких кошельков ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Альфа-индексатор Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Сервер лёгких кошельков со встроенным узлом Zakura | нестабильный снимок (17 ноября 2026 года) | `ztreamerd` |
| `lightwalletd` | Go-сервер лёгких клиентов ([Lightwallet Nodes](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Сервер лёгких клиентов Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | RPC-кошелёк, заменяющий кошелёк zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | Посредник платежей для x402 и MPP | нестабильный снимок (21 июля 2026 года) | `zpay-runtime`, `zspend-runtime` |

Пакета zcashd нет: zcashd выведен из эксплуатации (см. [Полные узлы](/zcash-tech/full-nodes)).

## Попробовать бинарный файл без установки

При установленном Nix (с включёнными flakes) любой пакет запускается прямо из репозитория:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Запуск узла в NixOS

Добавьте flake в качестве входного параметра и импортируйте его модуль в системный flake:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Узел Zebra основной сети с RPC на localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Это создаёт юнит `zebra-mainnet` с состоянием в `/var/lib/zebra-mainnet`. `settings` записывается как собственный TOML-файл узла, поэтому там работает каждая опция из книги [Zebra](https://zebra.zfnd.org). Zakura работает аналогично под `services.zcash.zakura.<name>`. Чтобы запустить рядом узел тестовой сети, добавьте второй экземпляр с `settings.network.network = "Testnet"` и другим портом RPC.

`sudo systemctl status zebra-mainnet` и `journalctl -u zebra-mainnet -f` показывают его работу.

## Добавление индексатора для лёгких кошельков

Сам по себе узел не обслуживает лёгкие кошельки (см. [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). Zaino может следовать за описанным выше узлом:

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

Когда задано `node`, юнит Zaino запускается, как только отвечает RPC узла, перезапускается при перезапуске узла и аутентифицируется с помощью RPC-cookie узла, который systemd передаёт как учётные данные. У lightwalletd и lightwalletd-rs есть собственные модули (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Они не соберутся без TLS-сертификата и ключа (`tls.certFile`, `tls.keyFile`). Переключатель `insecureNoTLS` существует, однако в его документации предупреждают, что кошельки передают шаблоны запросов своих ключей просмотра через это соединение, поэтому используйте его только за reverse proxy, завершающим TLS на том же хосте, или в тесте.

Полный список опций находится в [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Полезные опции

* **`services.zcash.binaryCache.enable`** добавляет `cypherpunktech.cachix.org` в качестве substituter. Без него одна лишь компиляция Zebra может занять полчаса или больше. Модуль добавляет его через `nix.settings`, потому что собственный `nixConfig` flake молча игнорируется для пользователей, которым Nix не доверяет. По умолчанию он выключен, поэтому импорт модуля сам по себе никогда не добавляет корень доверия.
* **`zakura.<name>.snapshot.enable`** восстанавливает опубликованный снимок состояния цепочки вместо синхронизации с genesis. Узел, восстановленный таким способом, доверяет издателю снимка в отношении содержащейся в нём истории; узел, синхронизирующийся из сети, проверяет её. Загрузка размещается рядом с состоянием до распаковки, поэтому на диске должно хватить места для обоих одновременно.
* **`zakura.<name>.watchdog.enable`** перезапускает работающий узел, который перестал следовать за цепочкой. Он опрашивает конечную точку состояния `/ready`, поэтому должно быть задано `settings.health.listen_addr`, и действует только после того, как узел однажды был готов, поэтому узел, синхронизирующийся с начального блока, не перезапускается в цикле. `watchdog.stallAfter` (по умолчанию 1800 секунд) задаёт, как долго сначала должен быть недоступен `/ready`.
* **`services.zcash.zallet.acceptBetaRisk`** должен быть задан как `true` до того, как модуль Zallet вообще начнёт собираться. Zallet — бета-программное обеспечение, хранящее ключи расходования, и upstream-проект не рекомендует использовать его для значительных сумм.
* **`user`**: по умолчанию каждый экземпляр работает как systemd `DynamicUser`. Задавайте фиксированного пользователя, только когда другому сервису необходимо читать файлы экземпляра.
* Если отключить аутентификацию через cookie, пока RPC слушает адрес, отличный от loopback, сборка предупреждает, что RPC не аутентифицирован и доступен из сети.

## Что включает усиление защиты

Каждый сервис использует единый блок усиления защиты ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)) с комментарием, объясняющим каждую строку. Вкратце: сервис может записывать данные только в собственный каталог состояния, `/home` и `/root` невидимы, он запускается без возможностей и не может получить их, параметры ядра, модули и журналы ему недоступны, а открывать он может только сокеты IPv4 и IPv6. Каждый модуль также загружается в VM-тесте в CI.

## Чему вы доверяете

Файл проекта [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) необычно прямолинеен по этому поводу, и его стоит прочитать перед запуском узла из него:

* **Закреплено, но не аудировано.** Каждый пакет закрепляет тег или коммит и хеш своего дерева исходников, а также хеш vendored-зависимостей, поэтому перемещённый тег или изменённый tarball приводит к ошибке сборки, а не к сборке чего-то другого. Пакетирование не проверяет код upstream-проектов.
* **Подписанные теги upstream-проектов проверяются там, где они существуют.** Сегодня это Zinder и lightwalletd-rs; остальные upstream-проекты подписывают бинарные файлы или ничего, поэтому для них закрепление доказывает, что исходный код не изменился после закрепления, но не то, что он получен от сопровождающего.
* **Известные уязвимые зависимости перечислены, но не исправлены.** Ежедневные запуски `cargo-audit` и `govulncheck` сообщают о предупреждениях в собственном lockfile каждого upstream-проекта. Принятые предупреждения с причинами и датами проверки перечислены в [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Тестовые наборы upstream-проектов не запускаются** (им требуются живые пиры и состояние цепочки). Каждый бинарный файл запускается один раз, а каждый модуль загружается в VM.
* **Бинарный кэш отдаёт то, что собрал CI.** Записывать в него может только CI при отправке изменений в `main`; запрос на включение изменений и форк этого не могут. Кэшированный бинарный файл не обязательно прошёл базовую проверку работоспособности. Чтобы проверить один из них без доверия к кэшу, пересоберите его локально (`nix build --rebuild`) и сравните.
* **Куда сообщать.** О проблеме пакетирования следует сообщать через security advisory в репозитории zcash.nix. Об уязвимости в Zebra, Zallet, Zaino или другом упакованном проекте следует сообщать upstream-проекту, а не в zcash.nix.

## Распространённые ошибки

* **Ожидание, что `nixConfig` включит кэш.** Для недоверенного пользователя Nix `--accept-flake-config` молча игнорируется, и первым признаком будет очень долгая компиляция. Вместо этого используйте `services.zcash.binaryCache.enable` (или собственный `nix.settings`).
* **Запуск только узла с ожиданием подключения лёгких кошельков.** Добавьте рядом Zaino, адаптер lightwalletd от Zinder или lightwalletd.
* **Открытие RPC для устранения проблемы подключения.** Оставьте RPC на `127.0.0.1` и запускайте индексаторы на том же хосте с заданным `node`. `openFirewall` намеренно никогда не открывает порт RPC.
* **Включение watchdog без адреса health-проверки.** Модуль завершится с ошибкой, пока не будет задано `settings.health.listen_addr`.
* **Восприятие закреплённой версии как рекомендации.** Zinder находится на стадии alpha, Zallet — beta, а Ztreamer — неопубликованный снимок. Закрепление делает их воспроизводимыми, но не стабильными.

## Связанные страницы

* [Полные узлы](/zcash-tech/full-nodes) - что делает полный узел и какие реализации существуют
* [Укреплённый полный узел Zebra](/guides/hardened-zebrad) - такой же тип изоляции systemd, настроенный вручную в Ubuntu
* [Zakura Node](/zcash-tech/zakura-node) - вторая реализация узла, ответвлённая от Zebra
* [Zaino](/zcash-tech/zaino) и [Zinder](/zcash-tech/zinder) - индексаторы, которые zcash.nix может запускать рядом с узлом
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - серверы, которые запрашивают лёгкие кошельки
* [Руководство по миграции: с zcashd на zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - переход с выведенного из эксплуатации zcashd

## Где можно узнать больше?

* [zcash.nix на GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING и SECURITY
* [Все опции NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [Руководство NixOS: flakes и модули](https://nixos.org/manual/nixos/stable/)
