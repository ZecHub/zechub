<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Запуск служб Zcash у NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) — це набір пакунків Nix і модулів NixOS для стеку вузлів Zcash, опублікований [Cypherpunk](https://cypherpunk.com/) за ліцензією MIT. Кожен пакунок збирається з зафіксованого upstream-тега або коміту, а кожна служба працює як ізольований модуль systemd. У NixOS повний вузол з індексатором поруч можна налаштувати кількома рядками конфігурації — замість ручного збирання, створення облікового запису користувача й написання файла служби.

## Коротко

* Один flake надає `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer і zpay, зібрані з зафіксованого вихідного коду для `x86_64-linux`, `aarch64-linux` і `aarch64-darwin`.
* У NixOS `services.zcash.<service>.<name>` оголошує один екземпляр: власний модуль systemd `<service>-<name>`, власний каталог стану `/var/lib/<service>-<name>` і власного користувача. Вузли Mainnet і Testnet можуть працювати одночасно.
* Модулі використовують той самий тип ізоляції systemd, що й у посібнику [«Захищений Zebra повний вузол»](/guides/hardened-zebrad), налаштований окремо для кожної служби. RPC доступний лише на localhost і використовує автентифікацію за cookie, а `openFirewall` відкриває лише P2P-порт.
* Індексатор може працювати поруч із вузлом на тому самому хості: він запускається після відповіді RPC вузла та отримує cookie вузла через systemd, тож кожен із них працює від окремого користувача.
* Необов’язковий бінарний кеш заощаджує години компіляції. Його використання означає довіру до CI проєкту. Без нього все збирається з вихідного коду.

## Що входить до пакунків

Версії зафіксовані в `main` станом на 18 листопада 2026 року. Проєкт оновлює їх після виходу upstream-релізів (лише 17 листопада вийшли: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), тож перевірте [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages), щоб дізнатися про поточні зафіксовані версії.

| Пакунок | Опис | Зафіксована версія | Бінарні файли |
| --- | --- | --- | --- |
| `zakura` | Повний вузол [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Вузол Zcash Foundation[Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | Індексатор і сервер легких гаманців Zingo Labs ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Альфа-версія індексатора Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Сервер легких гаманців із вбудованим вузлом Zakura | нестабільний знімок (17 листопада 2026 року) | `ztreamerd` |
| `lightwalletd` | Сервер легкого клієнта на Go ([Вузли Lightwallet](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Сервер легкого клієнта Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | RPC-гаманець, що замінює гаманець zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | Посередник платежів для x402 і MPP | нестабільний знімок (21 липня 2026 року) | `zpay-runtime`, `zspend-runtime` |

Пакунка zcashd немає: zcashd виведено з експлуатації (див. [Повні вузли](/zcash-tech/full-nodes)).

## Спробуйте бінарний файл без встановлення

Якщо Nix уже встановлено (flakes увімкнено), будь-який пакунок можна запустити безпосередньо з репозиторію:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Запустіть вузол у NixOS

Додайте flake як вхідний параметр і імпортуйте його модуль у системний flake:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Вузол Zebra Mainnet з RPC на localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Це створює модуль `zebra-mainnet` зі станом у `/var/lib/zebra-mainnet`. `settings` записується як окремий TOML-файл вузла, тож там працюють усі параметри з [Zebra книги](https://zebra.zfnd.org). Zakura працює так само в `services.zcash.zakura.<name>`. Щоб поруч запустити вузол Testnet, додайте другий екземпляр із `settings.network.network = "Testnet"` і вкажіть інший RPC-порт.

`sudo systemctl status zebra-mainnet` і `journalctl -u zebra-mainnet -f` показують, що відбувається.

## Додайте індексатор для легких гаманців

Сам вузол не обслуговує легкі гаманці (див. [Вузли Lightwallet](/zcash-tech/lightwallet-nodes)). Zaino може працювати поруч із вузлом, описаним вище:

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

Якщо задано `node`, модуль Zaino запускається після відповіді RPC вузла, перезапускається разом із ним і проходить автентифікацію за RPC-cookie вузла, яку systemd передає як облікові дані. lightwalletd і lightwalletd-rs мають власні модулі (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Їх не вдасться зібрати без сертифіката TLS і ключа (`tls.certFile`, `tls.keyFile`). Параметр `insecureNoTLS` існує, але в документації до нього застерігається, що гаманці передають через це з’єднання шаблони запитів із ключем перегляду, тож використовуйте його лише за проксі з термінацією TLS на тому самому хості або для тестування.

Повний список параметрів наведено в [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Важливі параметри

* **`services.zcash.binaryCache.enable`** додає `cypherpunktech.cachix.org` як substituter. Без нього компіляція лише Zebra може тривати пів години або довше. Модуль додає його через `nix.settings`, оскільки власний `nixConfig` flake непомітно ігнорується для користувачів, яким Nix не довіряє. За замовчуванням цей параметр вимкнено, тож сам імпорт модуля не додає кореневий сертифікат довіри.
* **`zakura.<name>.snapshot.enable`** відновлює опублікований знімок стану ланцюга замість синхронізації від генезису. Вузол, відновлений таким способом, довіряє видавцеві знімка щодо історії, яку він містить; вузол, що синхронізується з мережею, перевіряє її. Завантаження зберігається поруч із каталогом стану до розпакування, тож на диску одночасно має вистачати місця для обох файлів.
* **`zakura.<name>.watchdog.enable`** перезапускає вузол, який працює, але перестав синхронізуватися з ланцюгом. Він опитує кінцеву точку перевірки стану `/ready`, тому потрібно задати `settings.health.listen_addr`. Перезапуск відбувається лише після того, як вузол хоча б раз був готовий, тож вузол, що синхронізується від генезису, не перезапускається безперервно. `watchdog.stallAfter` (за замовчуванням 1800 секунд) визначає, скільки часу має не відповідати `/ready`.
* **`services.zcash.zallet.acceptBetaRisk`** потрібно встановити в `true`, перш ніж модуль Zallet узагалі збиратиметься. Zallet — бета-програмне забезпечення, що зберігає ключі витрачання; розробники не радять використовувати його для значних коштів.
* **`user`**: за замовчуванням кожен екземпляр працює від окремого системного користувача systemd `DynamicUser`. Вкажіть постійного користувача лише тоді, коли іншій службі потрібно читати файли екземпляра.
* Якщо вимкнути автентифікацію за cookie, коли RPC прослуховує адресу, що не є адресою loopback, під час збирання з’явиться попередження: RPC не автентифіковано й доступний із мережі.

## Що забезпечує посилений захист

Усі служби використовують спільний блок налаштувань посиленого захисту ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), де кожен рядок має пояснювальний коментар. Коротко: служба може записувати дані лише у власний каталог стану, `/home` і `/root` невидимі, вона запускається без можливостей і не може їх отримати, не має доступу до параметрів ядра, модулів і журналів та може відкривати лише сокети IPv4 і IPv6. Крім того, у CI кожен модуль запускається в тестовій віртуальній машині.

## Чому ви довіряєте

У файлі [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) проєкту про це сказано напрочуд відверто; варто прочитати його, перш ніж запускати звідси вузол:

* **Версії зафіксовано, але код не перевірено.** Для кожного пакунка зафіксовано тег або коміт і хеш дерева вихідного коду, а також хеш вендорних залежностей. Тож якщо тег зміниться або архів буде замінено, збірка завершиться помилкою, а не збиратиме щось інше. Пакування не передбачає перевірки upstream-коду.
* **Підписані upstream-теги перевіряються, якщо вони є.** Наразі це Zinder і lightwalletd-rs; інші upstream-проєкти підписують бінарні файли або не підписують нічого. Тож у їхньому випадку фіксація версії доводить, що вихідний код після фіксації не змінювався, але не підтверджує, що він походить від супровідника.
* **Відомі вразливі залежності перелічено, але не виправлено.** Щоденні запуски `cargo-audit` і `govulncheck` повідомляють про рекомендації щодо безпеки у власних lock-файлах кожного upstream-проєкту. Прийняті ризики, причини та дати перевірки наведено в [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Набори тестів upstream-проєктів не запускаються** (для них потрібні активні вузли-учасники мережі та стан ланцюга). Кожен бінарний файл запускається один раз, а кожен модуль стартує у віртуальній машині.
* **Бінарний кеш містить те, що зібрав CI.** Записувати в нього може лише CI під час push до `main`; pull request і форки цього не можуть. Кешований бінарний файл не обов’язково пройшов димове тестування. Щоб перевірити його без довіри до кешу, зберіть його локально (`nix build --rebuild`) і порівняйте.
* **Куди повідомляти.** Про проблему з пакуванням повідомляйте через рекомендацію з безпеки в репозиторії zcash.nix. Про вразливості в Zebra, Zallet, Zaino чи іншому пакованому проєкті повідомляйте відповідному upstream-проєкту, а не zcash.nix.

## Типові помилки

* **Очікування, що `nixConfig` увімкне кеш.** Для користувача Nix, якому не довіряють, `--accept-flake-config` непомітно ігнорується, і першою ознакою цього стає дуже тривала компіляція. Натомість використовуйте `services.zcash.binaryCache.enable` (або власний `nix.settings`).
* **Запуск лише вузла в очікуванні, що до нього під’єднаються легкі гаманці.** Додайте поруч Zaino, адаптер lightwalletd від Zinder або lightwalletd.
* **Відкриття RPC, щоб усунути проблему з’єднання.** Залиште RPC на `127.0.0.1` і запускайте індексатори на тому самому хості, задавши `node`. `openFirewall` навмисно не відкриває порт RPC.
* **Увімкнення сторожового механізму без адреси перевірки стану.** Модуль зупиниться з помилкою, доки не буде задано `settings.health.listen_addr`.
* **Сприйняття зафіксованої версії як рекомендації.** Zinder — альфа-версія, Zallet — бета-версія, а Ztreamer — неопублікований знімок. Фіксація версій забезпечує відтворюваність, а не стабільність.

## Пов’язані сторінки

* [Повні вузли](/zcash-tech/full-nodes) — що робить повний вузол і які є реалізації
* [Захищений Zebra повний вузол](/guides/hardened-zebrad) — такий самий тип ізоляції systemd, налаштований вручну в Ubuntu
* [Zakura вузол](/zcash-tech/zakura-node) — друга реалізація вузла, відгалужена від Zebra
* Індексатори [Zaino](/zcash-tech/zaino) і [Zinder](/zcash-tech/zinder), які zcash.nix може запускати поруч із вузлом
* [Вузли Lightwallet](/zcash-tech/lightwallet-nodes) — сервери, до яких звертаються легкі гаманці
* [Посібник із міграції: з zcashd на zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) — перехід із застарілого zcashd

## Де дізнатися більше?

* [zcash.nix на GitHub](https://github.com/cypherpunktech/zcash.nix) — README, CONTRIBUTING і SECURITY
* [Усі параметри NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [Посібник NixOS: flakes і модулі](https://nixos.org/manual/nixos/stable/)
