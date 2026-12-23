<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet یک کیف‌پول Zcash فول‌نود است که با Rust نوشته شده است. این کیف‌پول جایگزین کیف‌پولی است که پیش‌تر در `zcashd` تعبیه شده بود. پس از آنکه `zcashd` در 18 ژوئیه 2026‏، در ارتفاع بلوک 3417100‏، به پایان پشتیبانی رسید و متوقف شد، وظایف اجماع و کیف‌پول از هم جدا شدند: **Zebra** یا **Zakura** زنجیره را اعتبارسنجی می‌کنند و **Zallet** کلیدها را نگه می‌دارد، noteها را اسکن می‌کند و JSON-RPC کیف‌پول را ارائه می‌دهد.

Zallet در حال حاضر در **مرحله بتا** است. هنوز به‌طور کامل بازبینی نشده است. ممکن است تغییرات ناسازگار مستلزم حذف و ایجاد دوباره کیف‌پول باشند. پیش از خواندن هشدارهای امنیتی در [کتاب Zallet](https://zcash.github.io/zallet/)‏، از آن برای نگه‌داری امانی مبالغ زیادی از ZEC در محیط عملیاتی استفاده نکنید.

---

## خلاصه

- Zallet یک **کیف‌پول RPC فول‌نود** است؛ نه یک کیف‌پول سبک موبایلی و نه یک نود اجماع.
- این کیف‌پول جایگزین بخش کیف‌پول `zcashd` می‌شود. بخش نود [Zebra](/zcash-tech/zebra-full-node) یا [Zakura](/zcash-tech/zakura-node) است.
- با **Rust** نوشته شده و مجوز دوگانه MIT / Apache-2.0 دارد؛ نگه‌داری آن در [zcash/zallet](https://github.com/zcash/zallet) انجام می‌شود.
- آخرین نسخه منتشرشده: **v0.1.0-beta.4** (2 نوامبر 2026). این نسخه از [NU7](NU7.md) پیروی می‌کند و به `zebrad` **7.0.0 یا بالاتر** نیاز دارد.
- داده‌های زنجیره را از طریق یک بک‌اند، یعنی **zebra**، می‌خواند: `ReadStateService` از دایرکتوری وضعیت یک `zebrad` روی همان میزبان، به‌علاوه JSON-RPC Zebra. بک‌اند Zaino در v0.1.0-beta.4 حذف شد.
- زیرمجموعه‌ای از **JSON-RPC سازگار با zcashd** را ارائه می‌دهد. برخی متدها تغییر کرده‌اند و برخی عمداً حذف شده‌اند.
- مواد کلیدی همیشه با **age** رمزنگاری می‌شوند. تاریخچه تراکنش‌ها، آدرس‌ها و کلیدهای مشاهده به‌صورت متن آشکار در `wallet.db` نگه‌داری می‌شوند.
- دو باینری را در یک آرشیو امضاشده عرضه می‌کند: `zallet` (راه‌انداز) و `zallet-zebra`. برای همگام‌سازی کیف‌پول فقط **Linux**؛ هنوز هیچ بک‌اند زنجیره‌ای روی macOS یا Windows اجرا نمی‌شود.
- `zallet backup` (جدید در beta.4) از کیف‌پول در حال اجرا یا متوقف‌شده، یک اسنپ‌شات سازگار می‌گیرد.
- مستندات رسمی: [کتاب Zallet](https://zcash.github.io/zallet/).

---

## چرا Zallet وجود دارد

`zcashd` یک نود اجماع مشتق‌شده از Bitcoin Core و یک کیف‌پول را در یک فرایند گرد هم آورده بود. آن طراحی دیگر وجود ندارد.

| نقش | پشته قدیمی | پشته کنونی |
|------|-----------|---------------|
| اجماع / P2P | `zcashd` | Zebra (`zebrad`) یا Zakura |
| کیف‌پول / کلیدها / موجودی‌ها | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| نمایه‌ساز کلاینت سبک | `lightwalletd` | Zaino یا `lightwalletd` |

جدا کردن کیف‌پول از نود یعنی:

- می‌توان نرم‌افزار نود را بدون جابه‌جایی کلیدها عوض کرد (Zebra در برابر Zakura).
- اسکن کیف‌پول و اختیار خرج‌کردن در فرایندی قرار می‌گیرند که می‌توان آن را جداگانه ایمن کرد.
- معناشناسی RPC می‌تواند به‌سمت حساب‌های ZIP 32‏، آدرس‌های یکپارچه و PCZTها تکامل پیدا کند، به‌جای آنکه بر ویژگی‌های خاص `zcashd` ثابت بماند.

Zallet کیف‌پولی است که برای اپراتورهایی در نظر گرفته شده که پیش‌تر `zcashd` را به‌عنوان کیف‌پول گرم، بک‌اند صرافی، فاست یا کیف‌پول پرداخت پاداش استخراج اجرا می‌کردند.

---

## وضعیت

Zallet در **مرحله بتا** است. Zallet v0.1.0-beta.2 (28 ژوئیه 2026) در ردیاب کیف‌پول [Zcash انجمن کامیونیتی به‌عنوان سازگار با Ironwood فهرست شده است](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). نه آن ردیاب و نه کتاب Zallet به NU7 اشاره نمی‌کنند.

این وضعیت در عمل یعنی:

- تغییرات ناسازگار ممکن است در هر نسخه بتا اعمال شوند. شاید لازم باشد دایرکتوری داده‌ها را حذف کنید و دوباره شروع کنید.
- هنوز همه RPCهای کیف‌پول `zcashd` منتقل نشده‌اند.
- معناشناسی برخی متدهای منتقل‌شده با `zcashd` تفاوت دارد. یکپارچه‌سازی‌ها باید صفحه [معناشناسی تغییریافته](https://zcash.github.io/zallet/zcashd/json_rpc.html) را بخوانند.
- Crateها در دست توسعه‌اند و هنوز به‌طور کامل بازبینی نشده‌اند.
- Zallet یک کتابخانه Rust **نیست**. اگر به‌عنوان کتابخانه به آن وابسته شوید، هیچ تضمینی وجود ندارد.

بازخورد را در [GitHub issues](https://github.com/zcash/zallet/issues/new) یا کانال `#wallet-dev` در [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) ارسال کنید.

پس از فراهم‌شدن سطح RPC موردنظر، برنامه‌ریزی شده است که این پروژه وارد مرحله پایدار شود. در آن زمان، از فراخواننده‌ها انتظار می‌رود به متدهای Zallet‏، از جمله تفاوت‌های معناشناختی مستندشده، مهاجرت کنند.

---

## معماری

Zallet میان چند فضای کاری Cargo تقسیم شده است تا هر بک‌اند زنجیره بتواند گراف وابستگی‌های خودش را دنبال کند. از v0.1.0-beta.4 به بعد، فقط بک‌اند zebra عرضه می‌شود.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

هر دو باینری همان `wallet.db` را باز می‌کنند. تا v0.1.0-beta.3‏، بک‌اند `zallet-zaino` نیز وجود داشت. اگر `zallet.toml` شما می‌گوید `backend = "zaino"`‏، آن را به `backend = "zebra"` تغییر دهید. نیازی به مهاجرت پایگاه داده کیف‌پول نیست و می‌توانید پوشه قدیمی `zaino` را از دایرکتوری داده‌ها حذف کنید.

بک‌اند zebra پایگاه داده وضعیت `zebrad` را مستقیماً می‌خواند؛ بنابراین به یک `zebrad` ساخته‌شده با قابلیت `indexer` و دایرکتوری وضعیت آن روی **همان میزبان** نیاز دارد. تا زمان عرضه بک‌اندی که فقط از شبکه استفاده کند ([zallet#900](https://github.com/zcash/zallet/pull/900))‏، هیچ پیکربندی پشتیبانی‌شده‌ای برای Zallet در یک کانتینر که از طریق شبکه با `zebrad` در کانتینری دیگر ارتباط دارد، وجود ندارد.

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

Zallet یک **کیف‌پول فول‌نود** است: به یک نود اعتبارسنج محلی نیاز دارد. کلاینت سبک نیست. برای کیف‌های پول سبک و سرورهای بلوک فشرده، به [Zaino](/zcash-tech/zaino) و [نودهای Lightwallet](/zcash-tech/lightwallet-nodes) مراجعه کنید.

پشته compose متعلق به Zcash Foundation یعنی [Z3](https://github.com/ZcashFoundation/z3)‏، Zebra + Zallet را با هم اجرا می‌کند و برای کلاینت‌های سبک خارجی، Zaino مستقل اختیاری دارد. ایمیج‌های پین‌شده آن قدیمی‌تر از NU7 و Zallet beta.4 هستند: پیش از استفاده، [پشته Z3](Z3_Stack.md) را ببینید.

---

## حساب‌ها، آدرس‌ها و کلیدها

Zallet بر پایه حساب‌های ZIP 32 ساخته شده است، نه حساب ضمنی واحد `zcashd`.

- یک کیف‌پول می‌تواند **چند عبارت یادآور BIP 39** داشته باشد. هر عبارت یادآور، ریشه خرج مستقلی است که با **اثر انگشت seed** مشخص می‌شود (`zip32seedfp1…`).
- **حساب‌ها** از یک seed و با شاخص حساب ZIP 32 مشتق می‌شوند. درون یک نمونه Zallet‏، هر حساب یک **UUID** محلی نیز دارد. شناسه قابل‌انتقال حساب `(seedfp, account index)` است.
- آدرس‌ها، **آدرس‌های یکپارچه ZIP 316** هستند که با `z_getaddressforaccount` تولید می‌شوند. یک حساب می‌تواند آدرس‌های متنوع‌سازی‌شده زیادی داشته باشد؛ گیرنده‌های محافظت‌شده روی زنجیره قابل‌پیوند نیستند.
- کلیدهای خرج‌کننده واردشده (`z_importkey`) و آدرس‌های فقط‌خواندنی (`z_importaddress`) به حساب‌هایی با UUID تبدیل می‌شوند که هیچ عبارت یادآوری آن‌ها را پوشش نمی‌دهد.
- کلیدهای مشاهده را می‌توان صادر و وارد کرد (`z_exportviewingkey`‏، `z_importviewingkey`)‏، از جمله کلیدهای مشاهده کامل یکپارچه و کلیدهای مشاهده ورودی.

`getnewaddress` پیاده‌سازی نشده است. از `z_getnewaccount` و `z_getaddressforaccount` استفاده کنید.

اگر `keystore.require_backup` فعال باشد (شکل منتقل‌شده `zcashd` متعلق به `walletrequirebackup`)‏، Zallet از مشتق‌کردن اختیار خرج‌کردن جدید از عبارتی یادآور که پشتیبان‌گیری آن تأیید نشده باشد، خودداری می‌کند.

---

## رمزنگاری و پشتیبان‌گیری

مواد کلیدی **همیشه** رمزنگاری می‌شوند. حالت بدون رمزنگاری و RPC مربوط به `encryptwallet` وجود ندارد؛ آن متد `zcashd` هیچ‌گاه به‌طور کامل پشتیبانی نمی‌شد.

- راه‌اندازی یک هویت **age** ایجاد می‌کند؛ مسیر پیش‌فرض `{datadir}/encryption-identity.txt` است.
- عبارت‌های یادآور و کلیدهای خرج‌کننده واردشده به‌صورت متن رمز‌شده age در `wallet.db` ذخیره می‌شوند.
- بقیه پایگاه داده **رمزنگاری نمی‌شود**. اگر کسی به فایل دسترسی پیدا کند، تاریخچه، آدرس‌ها و کلیدهای مشاهده قابل‌خواندن هستند.
- می‌توان هویت را با گذرعبارت محافظت کرد (`generate-encryption-identity -p`). با RPC `walletpassphrase` قفل آن را باز کنید و با `walletlock` قفل کنید.
- اگر فایل هویت یا گذرعبارت آن را از دست بدهید، کلیدهای خرج‌کننده بازیابی‌پذیر نیستند. از هویت و همه عبارت‌های یادآور پشتیبان بگیرید و هر نسخه `wallet.db` را که نگه می‌دارید جداگانه و به‌صورت رمزنگاری‌شده پشتیبان‌گیری کنید.

کپی‌کردن دستی `wallet.db` هنگام اجرای Zallet پشتیبان امنی نیست: ممکن است SQLite دچار آسیب شود. از v0.1.0-beta.4‏، از فرمان [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) استفاده کنید:

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

این فرمان از کیف‌پولِ در حال اجرا یا متوقف‌شده، اسنپ‌شاتی سازگار با تراکنش‌ها و بررسی‌شده از نظر یکپارچگی می‌نویسد. اگر یک دایرکتوری به آن بدهید، نام فایل را `zallet-wallet-backup-<UTC time>.db` می‌گذارد و هرگز فایل موجودی را بازنویسی نمی‌کند. اگر نوشتن‌های پیوسته کیف‌پول (برای نمونه هنگام همگام‌سازی اولیه) باعث شروع دوباره کپی شوند، پس از ده دقیقه با پیام خطا متوقف می‌شود؛ بعداً دوباره تلاش کنید یا ابتدا کیف‌پول را متوقف کنید. فایل پشتیبان شامل فایل هویت age **نیست**. از آن جداگانه پشتیبان بگیرید و جدا از نسخه‌های پشتیبان پایگاه داده نگه دارید، زیرا هرکس هر دو را داشته باشد می‌تواند کلیدها را رمزگشایی کند.

---

## JSON-RPC

Zallet زیرمجموعه‌ای از RPCهای کیف‌پول `zcashd` را از طریق HTTP و با Basic auth پیاده‌سازی می‌کند. آن را به loopback متصل کنید. برای استفاده از راه دور باید از تونلی رمزنگاری‌شده استفاده کنید. `rpc.allow_insecure_remote_bind` وجود دارد و ناامن است.

تفاوت‌های شاخص با `zcashd`:

- فیلدهای موجودی در `getwalletinfo` خالی هستند. از `z_getbalances`‏، `z_getbalanceforaccount`‏، `z_gettotalbalance` استفاده کنید.
- کارمزدها از **ZIP 317** پیروی می‌کنند. `settxfee` وجود ندارد.
- ساخت تراکنش برای خرج‌کردن به‌سمت **PCZT**ها (تراکنش‌های Zcash که بخشی از آن‌ها ساخته شده، ZIP 374) در حال انتقال است. RPCهای PCZT در مجموعه نسخه‌های بتا عرضه شدند.
- هنگام همگام‌سازی کیف‌پول یا بازیابی از سازمان‌دهی مجدد، یک **قفل همگام‌سازی** سراسری RPCهای موجودی و خرج‌کردن را مسدود می‌کند (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

متدهایی که عمداً حذف شده‌اند شامل `createrawtransaction`‏، `fundrawtransaction`‏، `getnewaddress`‏، `getrawchangeaddress`‏، `keypoolrefill`‏، `importwallet` و `encryptwallet` هستند. جایگزین‌ها در کتاب [Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html) فهرست شده‌اند.

---

## نیازمندی‌ها و مشکلات شناخته‌شده

بر پایه صفحه کتاب [Zebra درباره Zallet](https://zebra.zfnd.org/user/zallet.html):

- **نسخه‌ها را با هم تطبیق دهید.** Zallet 0.1.0-beta.3 قالب پایگاه داده 28 را می‌خواند؛ قالبی که Zebra 6.x می‌نویسد. Zebra 7.0.0 قالب 29 را می‌نویسد، بنابراین بک‌اند `zebra` در beta.3 نمی‌تواند وضعیت آن را بخواند (راهنمای ارتقای Zebra می‌گوید بک‌اند `zaino` تحت‌تأثیر قرار نمی‌گیرد). NU7 به Zebra 7.0.0 یا بالاتر نیاز دارد؛ بنابراین پیش از ارتقای هرکدام، یادداشت‌های انتشار Zallet را برای نسخه پشتیبانی‌شده Zebra بررسی کنید.
- **روی یک دستگاه باشند.** Zallet دایرکتوری کش zebrad را مستقیماً می‌خواند؛ بنابراین باید روی همان دستگاه zebrad اجرا شود. بک‌اند راه دور فقط در حد یک پیشنهاد است ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **ساخت نمایه‌ساز.** zebrad باید با قابلیت `indexer` ساخته شود. باینری‌های انتشار و ایمیج‌های منتشرشده Docker این قابلیت را ندارند. بدون آن، Zallet اجرا می‌شود اما نمایه تراکنش‌های خرج‌کردن را خالی می‌خواند.
- **نمایه‌ساز را خصوصی نگه دارید.** سرویس gRPC نمایه‌ساز احراز هویت ندارد. آن را به loopback متصل کنید (کتاب از 127.0.0.1:8230 و از JSON-RPC روی 127.0.0.1:8232 استفاده می‌کند).
- **بک‌اندها.** کتاب می‌گوید از نسخه‌ای که پس از beta.3 منتشر شده، Zebra تنها بک‌اند زنجیره‌ای Zallet است. بک‌اند Zaino که در ادامه توضیح داده شده، مربوط به beta.3 و نسخه‌های پیش از آن است.

---

## شروع به کار

روش‌های رسمی نصب (بسته‌های Debian‏، Docker و باینری‌های انتشار) در [راهنمای نصب](https://zcash.github.io/zallet/guide/installation/index.html) آمده‌اند. نام آرشیوهای انتشار `zallet-v<version>-linux-<amd64|arm64>.tar.gz` است و آن‌ها شامل `zallet` و `zallet-zebra` هستند. ایمیج‌های Docker با نام `zodlinc/zallet` منتشر می‌شوند.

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

با استفاده از `validator_address`‏، `[indexer]` را به نقطه پایانی JSON-RPC محلی `zebrad` متصل کنید. این گزینه الزامی است و مقدار پیش‌فرض آن localhost نیست. بک‌اند zebra همچنین به `[indexer.read_state_service]` و `zebrad` 7.0.0 یا بالاتر نیاز دارد که با قابلیت `indexer` ساخته شده و دایرکتوری وضعیتش روی همان میزبان باشد تا Zallet بتواند وضعیت زنجیره را مستقیماً بخواند. `indexer.db_path` فقط بک‌اند حذف‌شده Zaino را پیکربندی می‌کرد؛ اکنون آن گزینه نادیده گرفته می‌شود و هشداری نمایش داده خواهد شد.

با [StageX](https://codeberg.org/stagex/stagex/) می‌توان ایمیج‌های بازتولیدپذیر ساخت (Docker 25+، image store متعلق به containerd و GNU Make).

---

## مهاجرت از zcashd

دایرکتوری داده قدیمی `zcashd` را نگه دارید تا موجودی‌ها را تأیید کنید و بازیابی را با موفقیت آزمایش کنید.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` فقط در ساخت‌هایی موجود است که قابلیت `zcashd-import` را دارند. برای خواندن `wallet.dat` به `db_dump` از **Berkeley DB 6.2** نیاز است؛ همان نسخه‌ای که `zcashd` استفاده می‌کرد.

یادداشت‌های گام‌به‌گام اپراتورها: [راهنمای مهاجرت: از zcashd به Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## ارتباط Zallet با نرم‌افزارهای دیگر

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| چیست | کیف‌پول RPC فول‌نود | سرور کیف‌پول با اولویت محافظت‌شده | کیف‌های پول کاربران نهایی | نود اجماع | نمایه‌ساز / جایگزین lightwalletd |
| جایگزین چه چیزی می‌شود | کیف‌پول `zcashd` | کلون جایگزین مستقیم `zcashd` نیست | برنامه‌های موبایل/رومیزی | نود `zcashd` | `lightwalletd` |
| به نود محلی نیاز دارد | بله | بله (Zebra به‌طور پیش‌فرض) | خیر (کلاینت سبک) | خودش نود است | بله |
| سازگاری RPC با zcashd | به‌عنوان مسیر سازگاری طراحی شده است | فقط زیرمجموعه کوچک و گزینش‌شده | کاربردی ندارد | حالت سازگاری جزئی / Zakura | API متفاوت |
| مدل نگه‌داری | اپراتور کلیدها را در `wallet.db` نگه می‌دارد | سروری که با seed بازیابی‌پذیر است | کلیدهای روی دستگاه کاربر | کیف‌پولی ندارد | کلیدی ندارد |

Zallet و **zecd** هر دو می‌توانند در برابر Zebra قرار بگیرند. وقتی به سطح RPC کیف‌پول `z_*` و مسیر مهاجرت از `wallet.dat` نیاز دارید، Zallet را انتخاب کنید. وقتی سروری با اولویت محافظت‌شده می‌خواهید که صراحتاً کلون `zcashd` نباشد، zecd را انتخاب کنید.

یک محصول مصرفی جداگانه در [zallet.io](https://www.zallet.io/) وجود دارد که از همین نام استفاده می‌کند. آن برنامه، این پروژه نیست.

---

## صفحه‌های مرتبط

- [فول‌نودها](/zcash-tech/full-nodes) — Zebra‏، Zakura و نود بازنشسته `zcashd`
- [Zebra فول‌نود](/zcash-tech/zebra-full-node) — بک‌اند پیش‌فرضی که نود Zallet می‌خواند
- [Zakura نود](/zcash-tech/zakura-node) — نود اعتبارسنج جایگزین
- [Zaino](/zcash-tech/zaino) — نمایه‌ساز و سرور کلاینت سبک (از beta.4 دیگر بک‌اند Zallet نیست)
- [پشته Z3](Z3_Stack.md) — پشته compose Zebra + Zallet
- [zecd](/zcash-tech/zecd) — طراحی دیگری برای سرور کیف‌پول بر پایه librustzcash
- [Zcashهمگام‌سازی کیف‌پول](/zcash-tech/zcash-wallet-syncing) — نحوه اسکن زنجیره توسط کیف‌های پول محافظت‌شده
- [کلیدهای مشاهده](/zcash-tech/viewing-keys)

## منابع

- [کتاب Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet در GitHub](https://github.com/zcash/zallet)
- [نسخه‌های منتشرشده](https://github.com/zcash/zallet/releases) · [تغییرات v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [معناشناسی تغییریافته JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub راهنمای مهاجرت](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub راهنمای Pi Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (پشته compose Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
