<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# اجرای سرویس‌های Zcash روی NixOS (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) مجموعه‌ای از بسته‌های Nix و ماژول‌های NixOS برای پشته نود Zcash است که توسط [Cypherpunk](https://cypherpunk.com/) تحت مجوز MIT منتشر شده است. هر بسته از یک تگ یا کامیت بالادستی پین‌شده ساخته می‌شود و هر سرویس به‌عنوان یک واحد systemd سندباکس‌شده اجرا می‌شود. در NixOS‏، یک فول‌نود با یک ایندکسر در کنارش، به‌جای ساخت دستی، حساب کاربری و فایل سرویس دست‌نویس، تنها چند خط پیکربندی است.

## خلاصه

* یک flake به شما `zebrad`‏، Zakura‏، Zaino‏، Zinder‏، lightwalletd‏، lightwalletd-rs‏، Zallet‏، Ztreamer و zpay را می‌دهد که از سورس پین‌شده برای `x86_64-linux`‏، `aarch64-linux` و `aarch64-darwin` ساخته شده‌اند.
* در NixOS‏، `services.zcash.<service>.<name>` یک نمونه را تعریف می‌کند: واحد systemd اختصاصی آن `<service>-<name>`‏، دایرکتوری وضعیت اختصاصی آن `/var/lib/<service>-<name>` و کاربر اختصاصی آن. یک نود Mainnet و یک نود Testnet می‌توانند کنار هم اجرا شوند.
* این واحدها همان نوع سندباکس‌سازی systemd را دارند که در راهنمای [Hardened Zebra Full Node](/guides/hardened-zebrad) آمده است و برای هر سرویس یک‌بار نوشته شده است. RPC با احراز هویت cookie روی localhost باقی می‌ماند و `openFirewall` فقط درگاه همتا‌به‌همتا را باز می‌کند.
* یک ایندکسر می‌تواند نودی را روی همان میزبان دنبال کند: پس از پاسخ‌دادن RPC نود شروع می‌شود و cookie نود را از طریق systemd می‌خواند، بنابراین این دو کاربران جداگانه‌ای دارند.
* یک کش باینری اختیاری ساعت‌ها کامپایل را ذخیره می‌کند. استفاده از آن یعنی اعتماد به CI پروژه. بدون آن، همه‌چیز از سورس ساخته می‌شود.

## چه چیزهایی بسته‌بندی می‌شوند

نسخه‌ها از 18 نوامبر 2026 در `main` پین شده‌اند. پروژه با انتشار نسخه‌های بالادستی آن‌ها را به‌روزرسانی می‌کند (تنها در 17 نوامبر: Zebra 7.1.0‏، Zakura 1.8.9‏، Zinder 0.16.4)‏، پس برای پین‌های فعلی [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) را بررسی کنید.

| بسته | چیست | پین‌شده | باینری‌ها |
| --- | --- | --- | --- |
| `zakura` | فول‌نود [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`‏، `zakura-prune-state`‏، `zakura-rollback-state` |
| `zebra` | نود Zcash Foundation[Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | ایندکسر و سرور کیف‌پول سبک Zingo Labs ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | ایندکسر آلفای Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`‏، `zinder-projector`‏، `zinder-query`‏، `zinder-compat-lightwalletd` |
| `ztreamer` | سرور کیف‌پول سبک با یک نود Zakura تعبیه‌شده | اسنپ‌شات ناپایدار (17 نوامبر 2026) | `ztreamerd` |
| `lightwalletd` | سرور کلاینت سبک Go ([Lightwallet Nodes](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | یک سرور کلاینت سبک Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | کیف‌پول RPC که جایگزین کیف‌پول zcashd می‌شود | 0.1.0-beta.3 | `zallet` |
| `zpay` | تسهیل‌کننده پرداخت برای x402 و MPP | اسنپ‌شات ناپایدار (21 ژوئیه 2026) | `zpay-runtime`‏، `zspend-runtime` |

هیچ بسته zcashd وجود ندارد: zcashd بازنشسته شده است (به [Full Nodes](/zcash-tech/full-nodes) مراجعه کنید).

## یک باینری را بدون نصب امتحان کنید

با نصب بودن Nix (با flakes فعال)‏، هر بسته مستقیماً از مخزن اجرا می‌شود:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## یک نود را روی NixOS اجرا کنید

flake را به‌عنوان یک ورودی اضافه و ماژول آن را در flake سیستم خود import کنید:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

یک نود Mainnet Zebra‏، با RPC آن روی localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

این کار واحد `zebra-mainnet` را با وضعیت آن در `/var/lib/zebra-mainnet` ایجاد می‌کند. `settings` به‌صورت فایل TOML اختصاصی نود نوشته می‌شود، بنابراین هر گزینه از کتاب [Zebra](https://zebra.zfnd.org) در آن کار می‌کند. Zakura نیز به همین روش زیر `services.zcash.zakura.<name>` کار می‌کند. برای یک نود Testnet در کنار آن، نمونه دومی با `settings.network.network = "Testnet"` و یک درگاه RPC متفاوت اضافه کنید.

`sudo systemctl status zebra-mainnet` و `journalctl -u zebra-mainnet -f` نشان می‌دهند که در حال انجام چه کاری است.

## یک ایندکسر برای کیف‌های پول سبک اضافه کنید

یک نود به‌تنهایی به کیف‌های پول سبک سرویس نمی‌دهد (به [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) مراجعه کنید). Zaino می‌تواند نود بالا را دنبال کند:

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

با تنظیم `node`‏، واحد Zaino پس از پاسخ‌دادن RPC نود شروع می‌شود، با راه‌اندازی مجدد نود راه‌اندازی مجدد می‌شود و با cookie RPC نود احراز هویت می‌کند که systemd آن را به‌عنوان یک credential تحویل می‌دهد. lightwalletd و lightwalletd-rs ماژول‌های اختصاصی خود را دارند (`services.zcash.lightwalletd.<name>`‏، `services.zcash.lightwalletd-rs.<name>`). آن‌ها بدون گواهی و کلید TLS ساخته نمی‌شوند (`tls.certFile`‏، `tls.keyFile`). سوییچ `insecureNoTLS` وجود دارد، اما مستندات خود آن هشدار می‌دهد که کیف‌های پول الگوهای پرس‌وجوی کلید مشاهده خود را از طریق آن اتصال ارسال می‌کنند؛ بنابراین فقط پشت یک reverse proxy خاتمه‌دهنده TLS روی همان میزبان یا در یک آزمایش از آن استفاده کنید.

فهرست کامل گزینه‌ها در [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md) است.

## گزینه‌هایی که ارزش شناختن دارند

* **`services.zcash.binaryCache.enable`**، `cypherpunktech.cachix.org` را به‌عنوان substituter اضافه می‌کند. بدون آن، کامپایل تنها Zebra می‌تواند نیم ساعت یا بیشتر طول بکشد. ماژول آن را از طریق `nix.settings` اضافه می‌کند، زیرا `nixConfig` خود flake برای کاربرانی که Nix به آن‌ها اعتماد ندارد بی‌صدا نادیده گرفته می‌شود. این گزینه به‌صورت پیش‌فرض خاموش است، بنابراین import کردن ماژول به‌تنهایی هرگز یک ریشه اعتماد اضافه نمی‌کند.
* **`zakura.<name>.snapshot.enable`** به‌جای همگام‌سازی از genesis‏، یک اسنپ‌شات منتشرشده از وضعیت زنجیره را بازیابی می‌کند. نودی که به این روش بازیابی شود برای تاریخچه‌ای که اسنپ‌شات دارد به ناشر آن اعتماد می‌کند؛ نودی که از شبکه همگام می‌شود آن را بررسی می‌کند. دانلود پیش از بازشدن در کنار وضعیت قرار می‌گیرد، بنابراین دیسک باید یک‌بار برای هر دو فضا داشته باشد.
* **`zakura.<name>.watchdog.enable`** نودی را که در حال اجراست اما دنبال‌کردن زنجیره را متوقف کرده است راه‌اندازی مجدد می‌کند. این گزینه endpoint سلامت `/ready` را polling می‌کند، بنابراین باید `settings.health.listen_addr` تنظیم شده باشد و فقط پس از آنکه نود یک‌بار آماده بوده عمل می‌کند؛ بنابراین نودی که از genesis همگام می‌شود در یک حلقه راه‌اندازی مجدد نمی‌شود. `watchdog.stallAfter` (پیش‌فرض 1800 ثانیه) تعیین می‌کند `/ready` ابتدا چه مدت باید ناموفق باشد.
* **`services.zcash.zallet.acceptBetaRisk`** باید پیش از ساخته‌شدن ماژول Zallet به `true` تنظیم شود. Zallet نرم‌افزار بتایی است که کلیدهای خرج‌کننده را نگه می‌دارد و بالادست توصیه می‌کند برای وجوه قابل‌توجه از آن استفاده نکنید.
* **`user`**: به‌صورت پیش‌فرض هر نمونه به‌عنوان یک `DynamicUser` در systemd اجرا می‌شود. فقط وقتی یک کاربر ثابت تنظیم کنید که سرویس دیگری باید فایل‌های نمونه را بخواند.
* اگر احراز هویت cookie را زمانی که RPC روی یک آدرس غیر-loopback گوش می‌دهد خاموش کنید، build هشدار می‌دهد که RPC بدون احراز هویت و از شبکه قابل‌دسترسی است.

## سخت‌سازی چه چیزهایی را پوشش می‌دهد

هر سرویس یک بلوک سخت‌سازی مشترک دارد ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)) که هر خط آن با یک توضیح همراه است. به‌اختصار: سرویس فقط می‌تواند در دایرکتوری وضعیت خود بنویسد، `/home` و `/root` نامرئی هستند، بدون هیچ capability شروع می‌شود و نمی‌تواند هیچ‌کدام را به‌دست آورد، تنظیمات قابل‌تنظیم kernel‏، ماژول‌ها و logها خارج از دسترس هستند و فقط می‌تواند socketهای IPv4 و IPv6 را باز کند. هر ماژول همچنین در CI در یک آزمون VM راه‌اندازی می‌شود.

## به چه چیزهایی اعتماد می‌کنید

فایل [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) پروژه درباره این موضوع به‌طرزی غیرمعمول صریح است و پیش از اجرای یک نود از آن، ارزش خواندن دارد:

* **پین‌شده، نه ممیزی‌شده.** هر بسته یک تگ یا کامیت و هش درخت سورس آن، به‌علاوه هش وابستگی‌های vendored آن را پین می‌کند؛ بنابراین یک تگ جابه‌جا‌شده یا tarball تغییرکرده باعث شکست build می‌شود، نه ساختن چیز دیگری. بسته‌بندی کد بالادستی را بازبینی نمی‌کند.
* **تگ‌های امضاشده بالادستی در محل وجودشان بررسی می‌شوند.** امروز این موارد Zinder و lightwalletd-rs هستند؛ دیگر بالادست‌ها باینری‌ها را امضا می‌کنند یا هیچ‌چیز را امضا نمی‌کنند، پس برای آن‌ها پین‌کردن ثابت می‌کند سورس پس از پین‌شدن هرگز تغییر نکرده است، نه اینکه از نگه‌دارنده آمده باشد.
* **وابستگی‌های آسیب‌پذیر شناخته‌شده فهرست می‌شوند، نه patch.** اجرای روزانه `cargo-audit` و `govulncheck` advisoryها را در lockfile اختصاصی هر بالادست گزارش می‌کند. موارد پذیرفته‌شده، همراه با دلایل و تاریخ‌های بازبینی، در [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt) هستند.
* **مجموعه‌آزمون‌های بالادستی اجرا نمی‌شوند** (آن‌ها به همتایان زنده و وضعیت زنجیره نیاز دارند). هر باینری یک‌بار اجرا و هر ماژول در یک VM راه‌اندازی می‌شود.
* **کش باینری آنچه CI ساخته است را ارائه می‌دهد.** فقط CI در pushها به `main` می‌تواند در آن بنویسد؛ pull requestها و forkها نمی‌توانند. یک باینری کش‌شده لزوماً آزمون smoke خود را نگذرانده است. برای بررسی یکی بدون اعتماد به کش، آن را به‌صورت محلی بازسازی کنید (`nix build --rebuild`) و مقایسه کنید.
* **محل گزارش‌دهی.** یک مشکل بسته‌بندی به یک security advisory در مخزن zcash.nix می‌رود. آسیب‌پذیری در Zebra‏، Zallet‏، Zaino یا پروژه بسته‌بندی‌شده دیگر باید به بالادست گزارش شود، نه به zcash.nix.

## اشتباهات رایج

* **انتظار داشتن از `nixConfig` برای فعال‌کردن کش.** برای کاربر Nix غیرقابل‌اعتماد، `--accept-flake-config` بی‌صدا نادیده گرفته می‌شود و نخستین نشانه یک کامپایل بسیار طولانی است. به‌جای آن از `services.zcash.binaryCache.enable` (یا `nix.settings` خودتان) استفاده کنید.
* **اجرای تنها یک نود و انتظار اتصال کیف‌های پول سبک.** Zaino‏، adapter lightwalletd مربوط به Zinder‏، یا lightwalletd را در کنار آن اضافه کنید.
* **در معرض گذاشتن RPC برای رفع یک مشکل اتصال.** RPC را روی `127.0.0.1` نگه دارید و ایندکسرها را با تنظیم `node` روی همان میزبان اجرا کنید. `openFirewall` عمداً هرگز درگاه RPC را باز نمی‌کند.
* **روشن‌کردن watchdog بدون آدرس سلامت.** ماژول تا زمانی که `settings.health.listen_addr` تنظیم نشود با خطا متوقف می‌شود.
* **برخورد با نسخه پین‌شده به‌عنوان یک توصیه.** Zinder آلفا، Zallet بتا و Ztreamer یک اسنپ‌شات منتشرنشده است. پین‌کردن آن‌ها را بازتولیدپذیر می‌کند، نه پایدار.

## صفحه‌های مرتبط

* [Full Nodes](/zcash-tech/full-nodes) - فول‌نود چه کاری انجام می‌دهد و چه پیاده‌سازی‌هایی وجود دارند
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - همان نوع سندباکس systemd که به‌صورت دستی روی Ubuntu تنظیم شده است
* [Zakura Node](/zcash-tech/zakura-node) - پیاده‌سازی دوم نود که از Zebra fork شده است
* [Zaino](/zcash-tech/zaino) و [Zinder](/zcash-tech/zinder) - ایندکسرهایی که zcash.nix می‌تواند در کنار یک نود اجرا کند
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - سرورهایی که کیف‌های پول سبک از آن‌ها پرس‌وجو می‌کنند
* [Migration Guide: zcashd to zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - مهاجرت از zcashd بازنشسته‌شده

## کجا می‌توانم بیشتر یاد بگیرم؟

* [zcash.nix on GitHub](https://github.com/cypherpunktech/zcash.nix) - README‏، CONTRIBUTING و SECURITY
* [همه گزینه‌های NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [راهنمای NixOS: flakes و modules](https://nixos.org/manual/nixos/stable/)
