<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Запуск служб Zcash на NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) — це набір пакетів Nix і модулів NixOS для стеку вузла Zcash, опублікований [Cypherpunk](https://cypherpunk.com/) за ліцензією MIT. Кожен пакет збирається із зафіксованого тегу або коміту upstream, а кожна служба працює як ізольований модуль systemd. У NixOS повний вузол з індексатором поруч — це кілька рядків конфігурації замість ручного збирання, облікового запису користувача та власноруч написаного файлу служби.

## Коротко

* Один flake надає вам `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer і zpay, зібрані з зафіксованого вихідного коду для `x86_64-linux`, `aarch64-linux` і `aarch64-darwin`.
* У NixOS `services.zcash.<service>.<name>` оголошує один екземпляр: власний модуль systemd `<service>-<name>`, власний каталог стану `/var/lib/<service>-<name>` і власного користувача. Вузли Mainnet і Testnet можуть працювати паралельно.
* Модулі мають такий самий тип ізоляції systemd, як у посібнику [Hardened Zebra Full Node](/guides/hardened-zebrad), написаний один раз для кожної служби. RPC залишається на localhost з автентифікацією cookie, а `openFirewall` відкриває лише одноранговий порт.
* Індексатор може відстежувати вузол на тому самому хості: він запускається після відповіді RPC вузла та читає cookie вузла через systemd, тому обидва зберігають окремих користувачів.
* Необов’язковий бінарний кеш заощаджує години компіляції. Його використання означає довіру до CI проєкту. Без нього все збирається з вихідного коду.

## Що він пакує

Версії, зафіксовані на `main` станом на 18 листопада 2026 року. Проєкт оновлює їх із виходом нових версій upstream (лише 17 листопада: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), тому перевіряйте [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) на предмет поточних фіксацій.

| Пакет | Що це | Зафіксовано | Бінарні файли |
| --- | --- | --- | --- |
| `zakura` | повний вузол [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | вузол Zcash Foundation від [Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | індексатор Zingo Labs і сервер легких гаманців ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | альфа-індексатор Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | сервер легких гаманців із вбудованим вузлом Zakura | нестабільний знімок (17 листопада 2026 року) | `ztreamerd` |
| `lightwalletd` | сервер легких клієнтів на Go ([Lightwallet Nodes](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | сервер легких клієнтів Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | RPC-гаманець, що замінює гаманець zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | посередник платежів для x402 і MPP | нестабільний знімок (21 липня 2026 року) | `zpay-runtime`, `zspend-runtime` |

Пакета zcashd немає: zcashd виведено з експлуатації (див. [Full Nodes](/zcash-tech/full-nodes)).

## Спробуйте бінарний файл без встановлення

Якщо Nix встановлено (із увімкненими flakes), будь-який пакет запускається безпосередньо зі сховища:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Запустіть вузол на NixOS

Додайте flake як вхідні дані та імпортуйте його модуль у свій системний flake:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Вузол Zebra Mainnet із RPC на localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Це створює модуль `zebra-mainnet` зі станом у `/var/lib/zebra-mainnet`. `settings` записується як власний TOML-файл вузла, тому тут працює кожен параметр із книги [Zebra](https://zebra.zfnd.org). Zakura працює так само через `services.zcash.zakura.<name>`. Щоб розмістити поруч вузол Testnet, додайте другий екземпляр за допомогою `settings.network.network = "Testnet"` та іншого порту RPC.

`sudo systemctl status zebra-mainnet` і `journalctl -u zebra-mainnet -f` показують, що він робить.

## Додайте індексатор для легких гаманців

Сам по собі вузол не обслуговує легкі гаманці (див. [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). Zaino може відстежувати наведений вище вузол:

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

Коли задано `node`, модуль Zaino запускається, щойно RPC вузла відповідає, перезапускається під час перезапуску вузла й автентифікується за допомогою RPC-cookie вузла, який systemd передає як облікові дані. lightwalletd і lightwalletd-rs мають власні модулі (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Вони не зберуться без сертифіката та ключа TLS (`tls.certFile`, `tls.keyFile`). Перемикач `insecureNoTLS` існує, але його власна документація попереджає, що гаманці надсилають шаблони запитів своїх ключів перегляду через це з’єднання, тому використовуйте його лише за reverse proxy, що завершує TLS на тому самому хості, або під час тестування.

Повний перелік параметрів наведено в [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Параметри, які варто знати

* **`services.zcash.binaryCache.enable`** додає `cypherpunktech.cachix.org` як substituter. Без нього лише компіляція Zebra може тривати пів години або більше. Модуль додає його через `nix.settings`, оскільки власний `nixConfig` flake тихо ігнорується для користувачів, яким Nix не довіряє. За замовчуванням його вимкнено, тому імпорт модуля сам собою ніколи не додає корінь довіри.
* **`zakura.<name>.snapshot.enable`** відновлює опублікований знімок стану ланцюга замість синхронізації від genesis. Вузол, відновлений таким чином, довіряє видавцеві знімка щодо історії, яку він містить; вузол, що синхронізується з мережі, перевіряє її. Завантаження розташовується поруч зі станом до його розпакування, тому на диску має бути місце для обох одночасно.
* **`zakura.<name>.watchdog.enable`** перезапускає вузол, який працює, але припинив стежити за ланцюгом. Він опитує кінцеву точку перевірки працездатності `/ready`, тому потрібно задати `settings.health.listen_addr`, і діє лише після того, як вузол хоча б раз був готовий, тож вузол, який синхронізується від genesis, не перезапускається в циклі. `watchdog.stallAfter` (за замовчуванням 1800 секунд) визначає, як довго `/ready` спочатку має не працювати.
* **`services.zcash.zallet.acceptBetaRisk`** має бути задано як `true`, перш ніж модуль Zallet взагалі збереться. Zallet — це бета-програмне забезпечення, яке зберігає ключі витрачання, і upstream не радить використовувати його для значних коштів.
* **`user`**: за замовчуванням кожен екземпляр працює як системний `DynamicUser` systemd. Задавайте фіксованого користувача лише тоді, коли іншій службі потрібно читати файли екземпляра.
* Якщо вимкнути автентифікацію cookie, коли RPC слухає на не-loopback адресі, збирання попереджає, що RPC не автентифіковано та воно доступне з мережі.

## Що охоплює посилений захист

Кожна служба спільно використовує один блок посиленого захисту ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), із коментарем, що пояснює кожен рядок. Коротко: служба може записувати лише у власний каталог стану, `/home` і `/root` невидимі, вона запускається без можливостей і не може отримати жодної, параметри ядра, модулі та журнали для неї недоступні, а відкривати вона може лише сокети IPv4 та IPv6. Кожен модуль також завантажується у тесті VM в CI.

## Чому ви довіряєте

Файл [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) проєкту напрочуд прямо говорить про це, і його варто прочитати перед запуском вузла з нього:

* **Зафіксовано, але не перевірено.** Кожен пакет фіксує тег або коміт і хеш його дерева вихідного коду, а також хеш його vendored-залежностей, тому переміщений тег або змінений tarball призводить до помилки збирання, а не до збирання чогось іншого. Пакування не перевіряє код upstream.
* **Підписані теги upstream перевіряються там, де вони існують.** Сьогодні це Zinder і lightwalletd-rs; інші upstream підписують бінарні файли або нічого не підписують, тому для них фіксація доводить, що вихідний код не змінився після фіксації, а не те, що він походить від супроводжувача.
* **Відомі вразливі залежності перелічені, а не виправлені.** Щоденні запуски `cargo-audit` і `govulncheck` повідомляють про рекомендації щодо кожного власного lockfile upstream. Прийняті рекомендації з причинами й датами перевірки містяться в [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Набори тестів upstream не запускаються** (їм потрібні активні однорангові вузли та стан ланцюга). Кожен бінарний файл запускається один раз, а кожен модуль завантажується у VM.
* **Бінарний кеш обслуговує те, що зібрав CI.** Записувати до нього може лише CI під час надсилань до `main`; pull requests і forks не можуть. Кешований бінарний файл не обов’язково пройшов smoke test. Щоб перевірити його, не довіряючи кешу, перебудуйте його локально (`nix build --rebuild`) та порівняйте.
* **Куди повідомляти.** Проблему пакування слід надсилати як рекомендацію з безпеки до сховища zcash.nix. Про вразливість у Zebra, Zallet, Zaino або іншому запакованому проєкті слід повідомляти upstream, а не zcash.nix.

## Поширені помилки

* **Очікування, що `nixConfig` увімкне кеш.** Для користувача Nix, якому не довіряють, `--accept-flake-config` тихо ігнорується, а першою ознакою є дуже тривала компіляція. Натомість використовуйте `services.zcash.binaryCache.enable` (або власний `nix.settings`).
* **Запуск лише вузла в очікуванні підключення легких гаманців.** Додайте Zaino, адаптер lightwalletd від Zinder або lightwalletd поруч із ним.
* **Відкриття RPC для виправлення проблеми з підключенням.** Залишайте RPC на `127.0.0.1` та запускайте індексатори на тому самому хості із заданим `node`. `openFirewall` навмисно ніколи не відкриває порт RPC.
* **Увімкнення watchdog без адреси перевірки працездатності.** Модуль зупиняється з помилкою, доки не буде задано `settings.health.listen_addr`.
* **Сприйняття зафіксованої версії як рекомендації.** Zinder — alpha, Zallet — beta, а Ztreamer — неопублікований знімок. Фіксація робить їх відтворюваними, а не стабільними.

## Пов’язані сторінки

* [Full Nodes](/zcash-tech/full-nodes) - що робить повний вузол і які реалізації існують
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - такий самий тип ізоляції systemd, налаштований вручну в Ubuntu
* [Zakura Node](/zcash-tech/zakura-node) - друга реалізація вузла, відгалужена від Zebra
* [Zaino](/zcash-tech/zaino) і [Zinder](/zcash-tech/zinder) - індексатори, які zcash.nix може запускати поруч із вузлом
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - сервери, які опитують легкі гаманці
* [Посібник із міграції: zcashd до zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - перехід із виведеного з експлуатації zcashd

## Де я можу дізнатися більше?

* [zcash.nix на GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING і SECURITY
* [Усі параметри NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [Посібник NixOS: flakes і модулі](https://nixos.org/manual/nixos/stable/)
