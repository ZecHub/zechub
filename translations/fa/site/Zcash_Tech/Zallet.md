<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet یک کیف‌پول فول‌نود Zcash است که با Rust نوشته شده است. این کیف‌پول جایگزین کیف‌پولی است که پیش‌تر در `zcashd` تعبیه شده بود. پس از آن‌که `zcashd` در 18 ژوئیهٔ 2026، در ارتفاع بلوک 3417100، به پایان پشتیبانی خود رسید، وظایف اجماع و کیف‌پول از هم جدا شدند: **Zebra** یا **Zakura** زنجیره را اعتبارسنجی می‌کنند و **Zallet** کلیدها را نگه می‌دارد، noteها را اسکن می‌کند و JSON-RPC کیف‌پول را در دسترس می‌گذارد.

Zallet اکنون در مرحلهٔ **بتا** است. این نرم‌افزار هنوز به‌طور کامل بازبینی نشده است. تغییرات ناسازگار ممکن است حذف و ایجاد دوبارهٔ کیف‌پول را الزامی کنند. بدون خواندن هشدارهای امنیتی در [کتاب Zallet](https://zcash.github.io/zallet/)، از آن برای نگه‌داری امانی مبالغ زیادی از ZEC استفاده نکنید.

---

## خلاصه

- Zallet یک **کیف‌پول RPC فول‌نود** است؛ نه یک کیف‌پول سبک موبایلی و نه یک نود اجماع.
- این نرم‌افزار جایگزین بخش کیف‌پول `zcashd` است. بخش نود، [Zebra](/zcash-tech/zebra-full-node) یا [Zakura](/zcash-tech/zakura-node) است.
- با **Rust** نوشته شده، با مجوز دوگانهٔ MIT / Apache-2.0 منتشر می‌شود و در [zcash/zallet](https://github.com/zcash/zallet) نگه‌داری می‌شود.
- جدیدترین نسخهٔ منتشرشده: **v0.1.0-beta.4** (2 نوامبر 2026). این نسخه از [NU7](NU7.md) پیروی می‌کند و به `zebrad` **7.0.0 یا جدیدتر** نیاز دارد.
- داده‌های زنجیره را از طریق یک پشت‌صحنه، یعنی **zebra**، می‌خواند: `ReadStateService` در برابر پوشهٔ وضعیت یک `zebrad` روی همان میزبان، به‌علاوهٔ JSON-RPC Zebra. پشت‌صحنهٔ Zaino در v0.1.0-beta.4 حذف شد.
- زیرمجموعه‌ای از JSON-RPC سازگار با **zcashd** را ارائه می‌دهد. برخی روش‌ها تغییر کرده‌اند و برخی عمداً حذف شده‌اند.
- داده‌های کلید همیشه با **age** رمزنگاری می‌شوند. تاریخچهٔ تراکنش‌ها، آدرس‌ها و کلیدهای مشاهده در `wallet.db` به‌صورت آشکار ذخیره می‌شوند.
- در یک آرشیو امضاشده، دو باینری ارائه می‌شوند: `zallet` (راه‌انداز) و `zallet-zebra`. برای همگام‌سازی کیف‌پول فقط **Linux**؛ هنوز هیچ پشت‌صحنهٔ زنجیره‌ای در macOS یا Windows اجرا نمی‌شود.
- `zallet backup` (که در beta.4 اضافه شده) از کیف‌پولی که در حال اجرا یا متوقف است، یک تصویر لحظه‌ای سازگار تهیه می‌کند.
- مستندات رسمی: [کتاب Zallet](https://zcash.github.io/zallet/).

---

## چرا Zallet وجود دارد

`zcashd` یک نود اجماع مشتق‌شده از Bitcoin Core و یک کیف‌پول را در یک فرایند ادغام کرده بود. آن طراحی دیگر وجود ندارد.

| نقش | پشتهٔ قدیمی | پشتهٔ کنونی |
|------|-----------|---------------|
| اجماع / همتا‌به‌همتا | `zcashd` | Zebra (`zebrad`) یا Zakura |
| کیف‌پول / کلیدها / موجودی‌ها | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| نمایه‌ساز کلاینت سبک | `lightwalletd` | Zaino یا `lightwalletd` |

جدا کردن کیف‌پول از نود به این معناست که:

- می‌توان نرم‌افزار نود را عوض کرد (Zebra در برابر Zakura)، بدون آن‌که کلیدها جابه‌جا شوند.
- اسکن کیف‌پول و اختیار خرج‌کردن در فرایندی جداگانه قرار دارند که می‌توان آن را مستقل محدود کرد.
- معناشناسی RPC می‌تواند به‌سمت حساب‌های ZIP 32، آدرس‌های یکپارچه و PCZTها تکامل پیدا کند، به‌جای آن‌که روی رفتارهای خاص `zcashd` ثابت بماند.

Zallet کیف‌پولی است که برای اپراتورهایی در نظر گرفته شده که پیش‌تر `zcashd` را به‌عنوان کیف‌پول گرم، پشت‌صحنهٔ صرافی، فاست یا کیف‌پول پرداخت استخراج اجرا می‌کردند.

---

## وضعیت

Zallet در مرحلهٔ **بتا** است.

این وضعیت در عمل یعنی:

- تغییرات ناسازگار ممکن است در هر نسخهٔ بتا اعمال شوند. ممکن است مجبور شوید پوشهٔ داده‌ها را حذف کنید و از نو شروع کنید.
- همهٔ RPCهای کیف‌پول `zcashd` منتقل نشده‌اند.
- معناشناسی برخی از روش‌های منتقل‌شده با `zcashd` تفاوت دارد. یکپارچه‌سازی‌ها باید صفحهٔ [معناشناسی تغییر‌یافته](https://zcash.github.io/zallet/zcashd/json_rpc.html) را بخوانند.
- بسته‌ها در حال توسعه‌اند و هنوز به‌طور کامل بازبینی نشده‌اند.
- Zallet **یک کتابخانهٔ Rust نیست**. اگر به‌عنوان کتابخانه به آن وابسته شوید، هیچ تضمینی وجود ندارد.

بازخورد را در [GitHub issues](https://github.com/zcash/zallet/issues/new) یا کانال `#wallet-dev` در [Zcash تحقیق‌وتوسعهٔ Discord](https://discord.gg/xpzPR53xtU) ثبت کنید.

پس از آن‌که رابط RPC موردنظر آماده شد، برنامه‌ریزی شده است که نرم‌افزار وارد مرحلهٔ پایدار شود. در آن مرحله، انتظار می‌رود فراخواننده‌ها به روش‌های Zallet مهاجرت کنند؛ از جمله تفاوت‌های معناشناختی مستندشده.

---

## معماری

Zallet در چند فضای کاری Cargo تقسیم شده است تا هر پشت‌صحنهٔ زنجیره بتواند گراف وابستگی‌های خودش را دنبال کند. از v0.1.0-beta.4 به بعد، فقط پشت‌صحنهٔ zebra ارائه می‌شود.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

هر دو باینری یک `wallet.db` را باز می‌کنند. تا v0.1.0-beta.3، پشت‌صحنهٔ `zallet-zaino` نیز وجود داشت. اگر `zallet.toml` شما روی `backend = "zaino"` تنظیم شده است، آن را به `backend = "zebra"` تغییر دهید. پایگاه دادهٔ کیف‌پول نیازی به مهاجرت ندارد و می‌توانید پوشهٔ قدیمی `zaino` را از پوشهٔ داده‌ها حذف کنید.

پشت‌صحنهٔ zebra پایگاه دادهٔ وضعیت `zebrad` را مستقیماً می‌خواند؛ بنابراین به یک `zebrad` ساخته‌شده با قابلیت `indexer` و پوشهٔ وضعیت آن **روی همان میزبان** نیاز دارد. تا زمانی که پشت‌صحنه‌ای صرفاً شبکه‌ای ارائه شود، پیکربندی پشتیبانی‌شده‌ای برای Zallet در یک کانتینر که از طریق شبکه با `zebrad` در کانتینری دیگر ارتباط می‌گیرد وجود ندارد ([zallet#900](https://github.com/zcash/zallet/pull/900)).

استقرار معمول:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet یک **کیف‌پول فول‌نود** است: به یک نود اعتبارسنج محلی نیاز دارد. کلاینت سبک نیست. برای کیف‌پول‌های سبک و سرورهای بلوک فشرده، [Zaino](/zcash-tech/zaino) و [نودهای Lightwallet](/zcash-tech/lightwallet-nodes) را ببینید.

پشتهٔ compose مربوط به Zcash Foundation، یعنی [Z3](https://github.com/ZcashFoundation/z3)، Zebra و Zallet را با هم اجرا می‌کند و در صورت نیاز Zaino را به‌صورت مستقل برای کلاینت‌های سبک خارجی اجرا می‌کند. تصاویر ثابت‌شدهٔ آن قدیمی‌تر از NU7 و Zallet beta.4 هستند؛ پیش از استفاده، [پشتهٔ Z3](Z3_Stack.md) را ببینید.

---

## حساب‌ها، آدرس‌ها و کلیدها

Zallet بر پایهٔ حساب‌های ZIP 32 ساخته شده است، نه یک حساب ضمنی واحد `zcashd`.

- یک کیف‌پول می‌تواند **چند عبارت یادآور BIP 39** داشته باشد. هر عبارت یادآور یک ریشهٔ مستقل برای خرج‌کردن است که با **اثر انگشت بذر** شناسایی می‌شود (`zip32seedfp1…`).
- **حساب‌ها** از یک بذر و با شاخص حساب ZIP 32 مشتق می‌شوند. در یک نمونهٔ Zallet، هر حساب یک **UUID** محلی نیز دارد. هویت قابل‌انتقال حساب، `(seedfp, account index)` است.
- آدرس‌ها، **آدرس‌های یکپارچهٔ ZIP 316** هستند که با `z_getaddressforaccount` تولید می‌شوند. یک حساب می‌تواند آدرس‌های متنوع‌سازی‌شدهٔ زیادی داشته باشد؛ گیرنده‌های محافظت‌شده در on-chain به یکدیگر پیوندپذیر نیستند.
- کلیدهای خرج‌کنندهٔ واردشده (`z_importkey`) و آدرس‌های فقط‌برای‌مشاهده (`z_importaddress`) به حساب‌های UUID تبدیل می‌شوند که هیچ عبارت یادآوری‌ای آن‌ها را پوشش نمی‌دهد.
- کلیدهای مشاهده را می‌توان صادر و وارد کرد (`z_exportviewingkey`، `z_importviewingkey`)؛ از جمله کلیدهای مشاهدهٔ کامل یکپارچه و کلیدهای مشاهدهٔ ورودی.

`getnewaddress` پیاده‌سازی نشده است. از `z_getnewaccount` و `z_getaddressforaccount` استفاده کنید.

اگر `keystore.require_backup` فعال باشد (شکل مهاجرت‌یافتهٔ `zcashd` `walletrequirebackup`)، Zallet از مشتق‌کردن اختیار خرج‌کردن جدید از عبارتی یادآور که پشتیبان‌گیری آن تأیید نشده باشد، جلوگیری می‌کند.

---

## رمزنگاری و پشتیبان‌گیری

داده‌های کلید **همیشه** رمزنگاری می‌شوند. حالت رمزنگاری‌نشده و RPC `encryptwallet` وجود ندارد — آن روش `zcashd` هرگز به‌طور کامل پشتیبانی نشد.

- هنگام راه‌اندازی، یک هویت **age** ایجاد می‌شود؛ مسیر پیش‌فرض `{datadir}/encryption-identity.txt` است.
- عبارت‌های یادآور و کلیدهای خرج‌کنندهٔ واردشده به‌صورت رمزمتن‌های age در `wallet.db` ذخیره می‌شوند.
- بقیهٔ پایگاه داده رمزنگاری نمی‌شود. اگر کسی به فایل دسترسی پیدا کند، می‌تواند تاریخچه، آدرس‌ها و کلیدهای مشاهده را بخواند.
- می‌توان هویت را با عبارت عبور محافظت کرد (`generate-encryption-identity -p`). برای بازکردن قفل از RPC `walletpassphrase` و برای قفل‌کردن از `walletlock` استفاده کنید.
- اگر فایل هویت یا عبارت عبور آن را گم کنید، کلیدهای خرج‌کننده بازیابی‌پذیر نخواهند بود. از فایل هویت، تک‌تک عبارت‌های یادآور و هر نسخهٔ `wallet.db` که نگه می‌دارید (به‌صورت جداگانه و رمزنگاری‌شده) پشتیبان بگیرید.

کپی‌کردن دستی `wallet.db` هنگامی که Zallet در حال اجراست، روش امنی برای پشتیبان‌گیری نیست؛ SQLite ممکن است آسیب ببیند. از v0.1.0-beta.4 به بعد، از فرمان [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) استفاده کنید:

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

این فرمان از کیف‌پول در حال اجرا یا متوقف، تصویری لحظه‌ای با سازگاری تراکنشی و بررسی یکپارچگی تهیه می‌کند. اگر یک پوشه به آن بدهید، نام فایل را `zallet-wallet-backup-<UTC time>.db` می‌گذارد و هرگز فایل موجودی را بازنویسی نمی‌کند. اگر نوشتن پیوستهٔ کیف‌پول (برای مثال هنگام همگام‌سازی اولیه) بارها فرایند کپی را از نو آغاز کند، پس از ده دقیقه با اعلام خطا متوقف می‌شود؛ بعداً دوباره تلاش کنید یا ابتدا کیف‌پول را متوقف کنید. فایل پشتیبان شامل فایل هویت age نیست. یک‌بار از آن فایل پشتیبان بگیرید و جدا از پشتیبان‌های پایگاه داده نگهش دارید، چون هرکسی که هر دو را داشته باشد می‌تواند کلیدها را رمزگشایی کند.

---

## JSON-RPC

Zallet زیرمجموعه‌ای از RPCهای کیف‌پول `zcashd` را از طریق HTTP با احراز هویت Basic پیاده‌سازی می‌کند. آن را به loopback متصل کنید. برای استفادهٔ راه‌دور باید از تونل رمزنگاری‌شده استفاده شود. `rpc.allow_insecure_remote_bind` وجود دارد و ناامن است.

تفاوت‌های مهم با `zcashd`:

- فیلدهای موجودی در `getwalletinfo` خالی هستند. از `z_getbalances`، `z_getbalanceforaccount`، `z_gettotalbalance` استفاده کنید.
- کارمزدها از **ZIP 317** پیروی می‌کنند. `settxfee` وجود ندارد.
- ساخت تراکنش خرج‌کردن در حال انتقال به **PCZTها** (تراکنش‌های Zcash ایجادشدهٔ جزئی، ZIP 374) است. RPCهای PCZT در مجموعهٔ بتا ارائه شدند.
- هنگام همگام‌سازی یا بازیابی کیف‌پول پس از بازسازمان‌دهی (`ClientInInitialDownload` / `ForbiddenBySafeMode`)، یک **قفل همگام‌سازی** سراسری، RPCهای موجودی و خرج‌کردن را مسدود می‌کند.

روش‌هایی که عمداً حذف شده‌اند شامل `createrawtransaction`، `fundrawtransaction`، `getnewaddress`، `getrawchangeaddress`، `keypoolrefill`، `importwallet` و `encryptwallet` هستند. جایگزین‌ها در [کتاب Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html) فهرست شده‌اند.

---

## پیش‌نیازها و مشکلات شناخته‌شده

بر اساس صفحهٔ کتاب [Zebra دربارهٔ Zallet](https://zebra.zfnd.org/user/zallet.html):

- **نسخه‌ها را با هم سازگار کنید.** Zallet 0.1.0-beta.4 از NU7 پیروی می‌کند و پشت‌صحنهٔ `zebra` آن به zebrad 7.0.0 یا جدیدتر نیاز دارد ([یادداشت‌های انتشار](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). نسخه‌های بتای قدیمی‌تر (0.1.0-beta.3) قالب پایگاه دادهٔ 28 را می‌خوانند که Zebra 6.x می‌نویسد و نمی‌توانند وضعیت با قالب 29 را بخوانند که Zebra 7.0.0 می‌نویسد.
- **روی یک ماشین باشند.** Zallet پوشهٔ حافظهٔ نهان zebrad را مستقیماً می‌خواند؛ بنابراین باید روی همان ماشینی اجرا شود که zebrad اجرا می‌شود. پشت‌صحنهٔ راه‌دور هنوز فقط در حد پیشنهاد است ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **ساخت نمایه‌ساز.** zebrad باید با قابلیت `indexer` ساخته شود. باینری‌های انتشار و تصاویر منتشرشدهٔ Docker این قابلیت را ندارند. بدون آن، Zallet اجرا می‌شود اما نمایهٔ تراکنش‌های خرج‌کردن را خالی می‌خواند.
- **نمایه‌ساز را خصوصی نگه دارید.** سرویس gRPC نمایه‌ساز احراز هویت ندارد. آن را به loopback متصل کنید (در کتاب از 127.0.0.1:8230 استفاده شده و JSON-RPC روی 127.0.0.1:8232 قرار دارد).
- **پشت‌صحنه‌ها.** از 0.1.0-beta.4 به بعد، Zebra تنها پشت‌صحنهٔ زنجیرهٔ Zallet است. پشت‌صحنهٔ Zaino حذف شد.

---

## شروع به کار

روش‌های رسمی نصب (بسته‌های Debian، Docker، باینری‌های انتشار) در [راهنمای نصب](https://zcash.github.io/zallet/guide/installation/index.html) آمده‌اند. نام آرشیوهای انتشار `zallet-v<version>-linux-<amd64|arm64>.tar.gz` است و شامل `zallet` و `zallet-zebra` می‌شوند. تصاویر Docker با نام `zodlinc/zallet` منتشر می‌شوند.

جریان حداقلی ایجاد کیف‌پول جدید:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

`[indexer]` را با `validator_address` به نقطهٔ پایانی JSON-RPC محلی `zebrad` متصل کنید. این گزینه الزامی است و به‌طور پیش‌فرض روی localhost تنظیم نمی‌شود. پشت‌صحنهٔ zebra همچنین به `[indexer.read_state_service]` و `zebrad` نسخهٔ 7.0.0 یا جدیدتر نیاز دارد که با قابلیت `indexer` ساخته شده باشد و پوشهٔ وضعیتش روی همان میزبان قرار داشته باشد؛ در نتیجه Zallet می‌تواند وضعیت زنجیره را مستقیماً بخواند. `indexer.db_path` فقط پشت‌صحنهٔ حذف‌شدهٔ Zaino را پیکربندی می‌کرد؛ اکنون این گزینه نادیده گرفته می‌شود و هشداری نمایش داده می‌شود.

می‌توان تصاویر بازتولیدپذیر را با [StageX](https://codeberg.org/stagex/stagex/) ساخت (Docker 25+، مخزن تصاویر containerd و GNU Make).

---

## مهاجرت از zcashd

پوشهٔ دادهٔ `zcashd` قدیمی را نگه دارید تا موجودی‌ها را تأیید و بازیابی را آزمایش کرده باشید.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` فقط در ساخت‌هایی با قابلیت `zcashd-import` موجود است. برای خواندن `wallet.dat` به `db_dump` از **Berkeley DB 6.2**، نسخه‌ای که `zcashd` استفاده می‌کرد، نیاز دارید.

راهنمای گام‌به‌گام اپراتورها: [راهنمای مهاجرت: zcashd به Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## ارتباط Zallet با نرم‌افزارهای دیگر

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| چیست | کیف‌پول RPC فول‌نود | سرور کیف‌پول با اولویت محافظت‌شده | کیف‌پول‌های کاربر نهایی | نود اجماع | نمایه‌ساز / جایگزین lightwalletd |
| جایگزینِ | کیف‌پول `zcashd` | شبیه‌ساز مستقیم `zcashd` نیست | برنامه‌های موبایل/رایانه | نود `zcashd` | `lightwalletd` |
| به نود محلی نیاز دارد | بله | بله (Zebra به‌طور پیش‌فرض) | خیر (کلاینت سبک) | خودش نود است | بله |
| سازگاری RPC zcashd | به‌عنوان مسیر سازگاری طراحی شده | فقط زیرمجموعهٔ کوچک و انتخاب‌شده | کاربرد ندارد | حالت سازگاری جزئی / Zakura | API متفاوت |
| مدل امانی | اپراتور کلیدها را در `wallet.db` نگه می‌دارد | سرور قابل‌بازیابی با بذر | کلیدهای دستگاه کاربر | کیف‌پولی ندارد | کلیدی ندارد |

Zallet و **zecd** هر دو می‌توانند جلوی Zebra قرار بگیرند. وقتی به رابط کیف‌پول `z_*` و مسیر مهاجرت از `wallet.dat` نیاز دارید، Zallet را انتخاب کنید. وقتی سروری با اولویت محافظت‌شده می‌خواهید که صریحاً شبیه‌ساز `zcashd` نباشد، zecd را انتخاب کنید.

---

## صفحه‌های مرتبط

- [نودهای کامل](/zcash-tech/full-nodes) — Zebra، Zakura و نود بازنشستهٔ `zcashd`
- [Zebra فول‌نود](/zcash-tech/zebra-full-node) — پشت‌صحنهٔ پیش‌فرض نود Zallet که می‌خواند
- [Zakura نود](/zcash-tech/zakura-node) — نود اعتبارسنج جایگزین
- [Zaino](/zcash-tech/zaino) — نمایه‌ساز و سرور کلاینت سبک (از beta.4 دیگر پشت‌صحنهٔ Zallet نیست)
- [پشتهٔ Z3](Z3_Stack.md) — پشتهٔ compose Zebra + Zallet
- [zecd](/zcash-tech/zecd) — طراحی دیگری برای سرور کیف‌پول بر پایهٔ librustzcash
- [Zcashهمگام‌سازی کیف‌پول](/zcash-tech/zcash-wallet-syncing) — شیوهٔ اسکن زنجیره توسط کیف‌پول‌های محافظت‌شده
- [کلیدهای مشاهده](/zcash-tech/viewing-keys)

## منابع

- [کتاب Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet در GitHub](https://github.com/zcash/zallet)
- [نسخه‌های منتشرشده](https://github.com/zcash/zallet/releases) · [تغییرات v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [معناشناسی تغییریافتهٔ JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub راهنمای مهاجرت](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub راهنمای Pi Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (پشتهٔ compose Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash تحقیق‌وتوسعهٔ Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
