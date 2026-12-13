<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet یک کیف‌پول فول‌نود Zcash است که با Rust نوشته شده است. این کیف‌پول جایگزین کیف‌پولی است که پیش‌تر در `zcashd` تعبیه شده بود. پس از رسیدن `zcashd` به توقف پشتیبانی در 18 July 2026 در ارتفاع بلوک 3417100‏، وظایف اجماع و کیف‌پول از هم جدا شدند: **Zebra** یا **Zakura** زنجیره را اعتبارسنجی می‌کنند و **Zallet** کلیدها را نگه می‌دارد، noteها را اسکن می‌کند و JSON-RPC کیف‌پول را ارائه می‌دهد.

Zallet در حال حاضر در مرحله **بتا** است و هنوز به‌طور کامل بررسی نشده است. ممکن است تغییرات ناسازگار مستلزم حذف و ایجاد دوبارهٔ کیف‌پول باشند. بدون خواندن هشدارهای امنیتی در [The Zallet Book](https://zcash.github.io/zallet/)‏، از آن برای نگه‌داری امانی مقادیر زیاد ZEC استفاده نکنید.

---

## خلاصه

- Zallet یک **کیف‌پول RPC فول‌نود** است، نه یک کیف‌پول سبک موبایلی و نه یک نود اجماع.
- این کیف‌پول نیمهٔ کیف‌پول `zcashd` را جایگزین می‌کند. نیمهٔ نود، [Zebra](/zcash-tech/zebra-full-node) یا [Zakura](/zcash-tech/zakura-node) است.
- با **Rust** نوشته شده و مجوز دوگانهٔ MIT / Apache-2.0 دارد؛ نگه‌داری آن در [zcash/zallet](https://github.com/zcash/zallet) انجام می‌شود.
- آخرین نسخهٔ منتشرشده: **v0.1.0-beta.4** (2 November 2026). این نسخه از [NU7](NU7.md) پیروی می‌کند و به `zebrad` **7.0.0 یا بالاتر** نیاز دارد.
- داده‌های زنجیره را از طریق یک بک‌اند، **zebra**، می‌خواند: `ReadStateService` در برابر پوشهٔ وضعیت یک `zebrad` در همان میزبان، به‌علاوهٔ JSON-RPC مربوط به Zebra. بک‌اند Zaino در v0.1.0-beta.4 حذف شد.
- زیرمجموعه‌ای از JSON-RPC سازگار با **zcashd** را ارائه می‌دهد. برخی متدها تغییر کرده‌اند و برخی عمداً حذف شده‌اند.
- مواد کلیدی همیشه با **age** رمزنگاری می‌شوند. تاریخچهٔ تراکنش‌ها، آدرس‌ها و کلیدهای مشاهده به‌صورت متن آشکار در `wallet.db` قرار دارند.
- دو باینری را در یک بایگانی امضاشده ارائه می‌کند: `zallet` (راه‌انداز) و `zallet-zebra`. برای همگام‌سازی کیف‌پول فقط از **Linux** استفاده کنید: هنوز هیچ بک‌اند زنجیره‌ای روی macOS یا Windows اجرا نمی‌شود.
- `zallet backup` (که در beta.4 اضافه شده) از کیف‌پولی که در حال اجراست یا متوقف شده، یک تصویر لحظه‌ای سازگار می‌گیرد.
- مستندات رسمی: [The Zallet Book](https://zcash.github.io/zallet/).

---

## چرا Zallet وجود دارد

`zcashd` یک نود اجماع مشتق‌شده از Bitcoin Core و یک کیف‌پول را در یک فرایند گرد هم آورده بود. آن طراحی دیگر وجود ندارد.

| نقش | پشتهٔ قدیمی | پشتهٔ کنونی |
|------|------|---------------|
| اجماع / P2P | `zcashd` | Zebra (`zebrad`) یا Zakura |
| کیف‌پول / کلیدها / موجودی‌ها | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| نمایه‌ساز کلاینت سبک | `lightwalletd` | Zaino یا `lightwalletd` |

جدا کردن کیف‌پول از نود به این معناست که:

- می‌توان نرم‌افزار نود را (Zebra در برابر Zakura) عوض کرد، بی‌آنکه کلیدها جابه‌جا شوند.
- اسکن کیف‌پول و اختیار خرج‌کردن در فرایندی قرار می‌گیرند که می‌توان آن را جداگانه محدود کرد.
- معناشناسی RPC می‌تواند به‌سمت حساب‌های ZIP 32‏، آدرس‌های یکپارچه و PCZTها تکامل یابد، به‌جای آنکه درگیر ویژگی‌های خاص `zcashd` باقی بماند.

Zallet کیف‌پولی است که برای اپراتورهایی در نظر گرفته شده که پیش‌تر `zcashd` را به‌عنوان کیف‌پول داغ، بک‌اند صرافی، فاست یا کیف‌پول پرداخت استخراج اجرا می‌کردند.

---

## وضعیت

Zallet در مرحلهٔ **بتا** است. Zallet v0.1.0-beta.2 (July 28, 2026) در ردیاب کیف‌پول [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557) به‌عنوان سازگار با Ironwood فهرست شده است. نه آن ردیاب و نه Book Zallet به NU7 اشاره نمی‌کنند.

این وضعیت در عمل یعنی:

- تغییرات ناسازگار ممکن است در هر نسخهٔ بتا اعمال شوند. شاید لازم باشد پوشهٔ داده‌ها را حذف کنید و از نو شروع کنید.
- همهٔ RPCهای کیف‌پول `zcashd` منتقل نشده‌اند.
- معناشناسی برخی متدهای منتقل‌شده با `zcashd` تفاوت دارد. یکپارچه‌سازی‌ها باید صفحهٔ [altered-semantics](https://zcash.github.io/zallet/zcashd/json_rpc.html) را بخوانند.
- crateها در دست توسعه‌اند و هنوز به‌طور کامل بررسی نشده‌اند.
- Zallet **یک کتابخانهٔ Rust نیست**. اگر به‌عنوان کتابخانه به آن وابسته شوید، هیچ تضمینی وجود ندارد.

بازخوردها را در [GitHub issues](https://github.com/zcash/zallet/issues/new) یا کانال `#wallet-dev` در [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) مطرح کنید.

پس از آماده شدن سطح RPC موردنظر، برنامه‌ریزی شده است که مرحلهٔ پایدار بعدی آغاز شود. در آن زمان انتظار می‌رود فراخواننده‌ها به متدهای Zallet‏، از جمله تفاوت‌های معناشناختی مستندشده، مهاجرت کنند.

---

## معماری

Zallet میان چند فضای کاری Cargo تقسیم شده است تا هر بک‌اند زنجیره بتواند گراف وابستگی‌های خودش را دنبال کند. از v0.1.0-beta.4 به بعد، فقط بک‌اند zebra ارائه می‌شود.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

هر دو باینری همان `wallet.db` را باز می‌کنند. تا نسخهٔ v0.1.0-beta.3‏، بک‌اند `zallet-zaino` نیز وجود داشت. اگر `zallet.toml` شما می‌گوید `backend = "zaino"`‏، آن را به `backend = "zebra"` تغییر دهید. پایگاه دادهٔ کیف‌پول به مهاجرت نیاز ندارد و می‌توانید پوشهٔ قدیمی `zaino` را از پوشهٔ داده‌ها حذف کنید.

بک‌اند zebra پایگاه دادهٔ وضعیت `zebrad` را مستقیماً می‌خواند؛ بنابراین به یک `zebrad` ساخته‌شده با ویژگی `indexer` و پوشهٔ وضعیت آن **در همان میزبان** نیاز دارد. پیکربندی پشتیبانی‌شده‌ای برای Zallet در یک کانتینر که از طریق شبکه با `zebrad` در کانتینری دیگر ارتباط دارد وجود ندارد، تا زمانی که بک‌اندی صرفاً شبکه‌ای منتشر شود ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet یک **کیف‌پول فول‌نود** است: انتظار دارد یک نود اعتبارسنج محلی داشته باشید. این یک کلاینت سبک نیست. برای کیف‌های پول سبک و سرورهای بلوک فشرده، [Zaino](/zcash-tech/zaino) و [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) را ببینید.

پشتهٔ compose مربوط به Zcash Foundation با نام [Z3](https://github.com/ZcashFoundation/z3)‏، Zebra و Zallet را با هم اجرا می‌کند و برای کلاینت‌های سبک خارجی، Zaino مستقل نیز به‌صورت اختیاری در دسترس است. ایمیج‌های قفل‌شدهٔ آن قدیمی‌تر از NU7 و Zallet beta.4 هستند؛ پیش از استفاده، [Z3 Stack](Z3_Stack.md) را ببینید.

---

## حساب‌ها، آدرس‌ها و کلیدها

Zallet بر اساس حساب‌های ZIP 32 ساخته شده است، نه یک حساب ضمنی واحد مانند `zcashd`.

- یک کیف‌پول می‌تواند **چندین عبارت یادآور BIP 39** داشته باشد. هر عبارت یادآور یک ریشهٔ خرج مستقل است که با **اثر انگشت بذر** شناسایی می‌شود (`zip32seedfp1…`).
- **حساب‌ها** از یک بذر و با شاخص حساب ZIP 32 مشتق می‌شوند. درون یک نمونهٔ Zallet‏، هر حساب یک **UUID** محلی نیز دارد. شناسهٔ قابل‌انتقال حساب `(seedfp, account index)` است.
- آدرس‌ها **آدرس‌های یکپارچهٔ ZIP 316** هستند که با `z_getaddressforaccount` تولید می‌شوند. یک حساب می‌تواند آدرس‌های متنوع‌شدهٔ زیادی داشته باشد؛ گیرنده‌های محافظت‌شده در on-chain قابل‌پیوند نیستند.
- کلیدهای خرج‌کنندهٔ واردشده (`z_importkey`) و آدرس‌های فقط‌برای‌مشاهده (`z_importaddress`) به حساب‌هایی با UUID تبدیل می‌شوند که هیچ عبارت یادآوری‌ای آن‌ها را پوشش نمی‌دهد.
- کلیدهای مشاهده را می‌توان صادر و وارد کرد (`z_exportviewingkey`‏، `z_importviewingkey`)‏، از جمله کلیدهای مشاهدهٔ کامل یکپارچه و کلیدهای مشاهدهٔ ورودی.

`getnewaddress` پیاده‌سازی نشده است. از `z_getnewaccount` و `z_getaddressforaccount` استفاده کنید.

اگر `keystore.require_backup` فعال باشد (شکل مهاجرت‌یافتهٔ `walletrequirebackup` `zcashd`)‏، Zallet از مشتق‌سازی اختیار خرج جدید از عبارتی یادآور که تهیهٔ نسخهٔ پشتیبان آن تأیید نشده باشد، جلوگیری می‌کند.

---

## رمزنگاری و نسخه‌های پشتیبان

مواد کلیدی **همیشه** رمزنگاری می‌شوند. حالت بدون رمزنگاری وجود ندارد و RPC مربوط به `encryptwallet` نیز وجود ندارد — آن متد `zcashd` هرگز به‌طور کامل پشتیبانی نمی‌شد.

- هنگام راه‌اندازی، یک شناسهٔ age ایجاد می‌شود؛ مسیر پیش‌فرض `{datadir}/encryption-identity.txt` است.
- عبارت‌های یادآور و کلیدهای خرج‌کنندهٔ واردشده به‌شکل متن رمزشدهٔ age در `wallet.db` ذخیره می‌شوند.
- بقیهٔ پایگاه داده **رمزنگاری نشده است**. اگر کسی به فایل دسترسی پیدا کند، تاریخچه، آدرس‌ها و کلیدهای مشاهده برایش خوانا هستند.
- می‌توان شناسه را با عبارت عبور محافظت کرد (`generate-encryption-identity -p`). با RPC `walletpassphrase` قفل آن را باز کنید و با `walletlock` قفلش کنید.
- در صورت گم‌شدن فایل شناسه یا عبارت عبور آن، بازیابی کلیدهای خرج‌کننده ممکن نیست. از شناسه، همهٔ عبارت‌های یادآور و هر نسخهٔ `wallet.db` که نگه می‌دارید (به‌صورت جداگانه و رمزنگاری‌شده) پشتیبان بگیرید.

کپی‌کردن دستی `wallet.db` هنگام اجرای Zallet‏، پشتیبان‌گیری امنی نیست: SQLite ممکن است آسیب ببیند. از v0.1.0-beta.4 به بعد، از دستور [`backup` استفاده کنید](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

این دستور از کیف‌پولی که در حال اجراست یا متوقف شده، یک تصویر لحظه‌ای سازگار با تراکنش‌ها و بررسی‌شده از نظر یکپارچگی می‌نویسد. اگر یک پوشه به آن بدهید، نام فایل را `zallet-wallet-backup-<UTC time>.db` می‌گذارد و هرگز فایلی را بازنویسی نمی‌کند. اگر نوشتن‌های مداوم کیف‌پول (برای مثال هنگام همگام‌سازی اولیه) باعث شروع دوبارهٔ فرایند کپی شوند، پس از ده دقیقه با اعلام خطا متوقف می‌شود؛ بعداً دوباره تلاش کنید یا ابتدا کیف‌پول را متوقف کنید. این نسخهٔ پشتیبان **شامل فایل شناسهٔ age نمی‌شود**. یک‌بار از آن پشتیبان بگیرید و جدا از نسخه‌های پشتیبان پایگاه داده نگهش دارید، زیرا هر کسی که هر دو را داشته باشد می‌تواند کلیدها را رمزگشایی کند.

---

## JSON-RPC

Zallet زیرمجموعه‌ای از RPCهای کیف‌پول `zcashd` را از طریق HTTP با احراز هویت Basic پیاده‌سازی می‌کند. آن را به loopback متصل کنید. برای استفادهٔ راه‌دور باید از تونل رمزنگاری‌شده استفاده شود. `rpc.allow_insecure_remote_bind` وجود دارد و ناامن است.

تفاوت‌های مهم با `zcashd`:

- فیلدهای موجودی در `getwalletinfo` خالی هستند. از `z_getbalances`‏، `z_getbalanceforaccount`‏، `z_gettotalbalance` استفاده کنید.
- کارمزدها از **ZIP 317** پیروی می‌کنند. `settxfee` وجود ندارد.
- ساخت تراکنش خرج‌کردن به‌سمت **PCZT**ها (تراکنش‌های Zcash ایجادشدهٔ جزئی، ZIP 374) در حال حرکت است. RPCهای PCZT در مجموعهٔ بتا اضافه شدند.
- یک **قفل همگام‌سازی** سراسری، هنگام جبران عقب‌ماندگی کیف‌پول یا بازیابی از بازسازمان‌دهی، RPCهای موجودی و خرج‌کردن را مسدود می‌کند (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

متدهایی که عمداً حذف شده‌اند شامل `createrawtransaction`‏، `fundrawtransaction`‏، `getnewaddress`‏، `getrawchangeaddress`‏، `keypoolrefill`‏، `importwallet` و `encryptwallet` هستند. جایگزین‌ها در [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) فهرست شده‌اند.

---

## پیش‌نیازها و مشکلات شناخته‌شده

بر اساس صفحهٔ کتاب [Zebra دربارهٔ Zallet](https://zebra.zfnd.org/user/zallet.html):

- **نسخه‌ها را با هم تطبیق دهید.** Zallet 0.1.0-beta.3 قالب پایگاه دادهٔ 28 را می‌خواند؛ قالبی که Zebra 6.x می‌نویسد. Zebra 7.0.0 قالب 29 را می‌نویسد، بنابراین بک‌اند `zebra` در beta.3 نمی‌تواند وضعیت آن را بخواند (راهنمای ارتقای Zebra می‌گوید که بک‌اند `zaino` تحت‌تأثیر قرار نمی‌گیرد). NU7 به Zebra 7.0.0 یا بالاتر نیاز دارد؛ بنابراین پیش از ارتقای هرکدام، یادداشت‌های انتشار Zallet را برای نسخهٔ پشتیبانی‌شدهٔ Zebra بررسی کنید.
- **روی یک دستگاه باشند.** Zallet پوشهٔ حافظهٔ نهان zebrad را مستقیماً می‌خواند؛ بنابراین باید روی همان دستگاهی اجرا شود که zebrad اجرا می‌شود. بک‌اند راه‌دور فقط یک پیشنهاد است ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **ساخت نمایه‌ساز.** zebrad باید با ویژگی `indexer` ساخته شود. باینری‌های انتشار و ایمیج‌های منتشرشدهٔ Docker این ویژگی را ندارند. بدون آن، Zallet اجرا می‌شود، اما نمایهٔ تراکنش‌های خرج‌کردن خالی است.
- **نمایه‌ساز را خصوصی نگه دارید.** سرویس gRPC نمایه‌ساز احراز هویت ندارد. آن را به loopback متصل کنید (کتاب از 127.0.0.1:8230 استفاده می‌کند و JSON-RPC روی 127.0.0.1:8232 قرار دارد).
- **بک‌اندها.** کتاب می‌گوید از نسخهٔ پس از beta.3‏، Zebra تنها بک‌اند زنجیرهٔ Zallet است. بک‌اند Zaino که در ادامه توضیح داده شده، مربوط به beta.3 و نسخه‌های قدیمی‌تر است.

---

## شروع به کار

روش‌های رسمی نصب (بسته‌های Debian‏، Docker‏، باینری‌های انتشار) در [راهنمای نصب](https://zcash.github.io/zallet/guide/installation/index.html) آمده‌اند. نام بایگانی‌های انتشار `zallet-v<version>-linux-<amd64|arm64>.tar.gz` است و آن‌ها شامل `zallet` و `zallet-zebra` هستند. ایمیج‌های Docker با نام `zodlinc/zallet` منتشر می‌شوند.

مراحل حداقلی ایجاد کیف‌پول جدید:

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

با `validator_address`‏، `[indexer]` را به نقطهٔ پایانی JSON-RPC محلی `zebrad` وصل کنید. این گزینه الزامی است و مقدار پیش‌فرض آن localhost نیست. بک‌اند zebra به `[indexer.read_state_service]` و `zebrad` نسخهٔ 7.0.0 یا بالاتر نیاز دارد که با ویژگی `indexer` ساخته شده باشد و پوشهٔ وضعیتش روی همان میزبان قرار داشته باشد تا Zallet بتواند وضعیت زنجیره را مستقیماً بخواند. `indexer.db_path` فقط بک‌اند حذف‌شدهٔ Zaino را پیکربندی می‌کرد؛ اکنون نادیده گرفته می‌شود و هشداری نمایش داده می‌شود.

با [StageX](https://codeberg.org/stagex/stagex/) می‌توان ایمیج‌های بازتولیدپذیر ساخت (Docker 25+، ذخیره‌ساز ایمیج containerd‏، GNU Make).

---

## مهاجرت از zcashd

پوشهٔ دادهٔ `zcashd` قدیمی را نگه دارید تا زمانی که موجودی‌ها را تأیید و بازیابی آزمایشی را انجام داده باشید.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` فقط در ساخت‌هایی موجود است که ویژگی `zcashd-import` را دارند. برای خواندن `wallet.dat` به `db_dump` از **Berkeley DB 6.2** نیاز است؛ همان نسخه‌ای که `zcashd` استفاده می‌کرد.

راهنمای گام‌به‌گام اپراتورها: [راهنمای مهاجرت: zcashd به Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## ارتباط Zallet با نرم‌افزارهای دیگر

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| ماهیت | کیف‌پول RPC فول‌نود | سرور کیف‌پول با محوریت محافظت‌شده | کیف‌های پول کاربر نهایی | نود اجماع | نمایه‌ساز / جایگزین lightwalletd |
| جایگزین | کیف‌پول `zcashd` | همتای مستقیم `zcashd` نیست | برنامه‌های موبایل/رومیزی | نود `zcashd` | `lightwalletd` |
| به نود محلی نیاز دارد | بله | بله (Zebra به‌طور پیش‌فرض) | خیر (کلاینت سبک) | خودش نود است | بله |
| سازگاری RPC با zcashd | به‌عنوان مسیر سازگاری طراحی شده | فقط زیرمجموعهٔ محدودی که انتخاب شده | کاربرد ندارد | حالت سازگاری جزئی / Zakura | API متفاوت |
| مدل امانی | اپراتور کلیدها را در `wallet.db` نگه می‌دارد | سروری که با بذر قابل‌بازیابی است | کلیدهای روی دستگاه کاربر | کیف‌پولی ندارد | کلیدی ندارد |

Zallet و **zecd** هر دو می‌توانند جلوی Zebra قرار بگیرند. اگر به سطح کیف‌پول `z_*` و مسیری برای مهاجرت از `wallet.dat` نیاز دارید، Zallet را انتخاب کنید. اگر سروری با محوریت محافظت‌شده می‌خواهید که صراحتاً همتای `zcashd` نباشد، zecd را انتخاب کنید.

محصول مصرف‌کنندهٔ جداگانه‌ای در [zallet.io](https://www.zallet.io/) وجود دارد که از همین نام استفاده می‌کند. آن برنامه بخشی از این پروژه نیست.

---

## صفحه‌های مرتبط

- [فول‌نودها](/zcash-tech/full-nodes) — Zebra‏، Zakura و نود `zcashd` که بازنشسته شده است
- [Zebra فول‌نود](/zcash-tech/zebra-full-node) — بک‌اند پیش‌فرض نود Zallet از آن می‌خواند
- [Zakura نود](/zcash-tech/zakura-node) — نود اعتبارسنج جایگزین
- [Zaino](/zcash-tech/zaino) — نمایه‌ساز و سرور کلاینت سبک (از beta.4 دیگر بک‌اند Zallet نیست)
- [Z3 Stack](Z3_Stack.md) — پشتهٔ compose مربوط به Zebra + Zallet
- [zecd](/zcash-tech/zecd) — طراحی دیگری برای سرور کیف‌پول روی librustzcash
- [Zcashهمگام‌سازی کیف‌پول](/zcash-tech/zcash-wallet-syncing) — نحوهٔ اسکن زنجیره توسط کیف‌های پول محافظت‌شده
- [کلیدهای مشاهده](/zcash-tech/viewing-keys)

## منابع

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet در GitHub](https://github.com/zcash/zallet)
- [نسخه‌های منتشرشده](https://github.com/zcash/zallet/releases) · [تغییرات v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [معناشناسی تغییریافتهٔ JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub راهنمای مهاجرت](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub راهنمای Raspberry Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (پشتهٔ compose مربوط به Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
