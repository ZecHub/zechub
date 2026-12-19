<a href="https://github.com/zechub/zechub/edit/main/site/guides/Crosslink_Feature_Net.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# به Crosslink Feature Net بپیوندید

## خلاصه

- Feature Net شبکهٔ آزمایشی عمومی Shielded Labs برای [Crosslink](/zcash-tech/crosslink-protocol) است؛ لایهٔ نهایی‌سازی پیشنهادی که استیکینگ را در کنار اثبات کار Zcash اضافه می‌کند.
- این شبکه با یک کوین آزمایشی به نام cTAZ کار می‌کند. هیچ کاری که شما روی آن انجام می‌دهید ZEC شبکهٔ اصلی را جابه‌جا نمی‌کند یا به خطر نمی‌اندازد.
- یک اپلیکیشن دسکتاپ هم‌زمان نود، استخراج‌کننده، کیف‌پول و نهایی‌کننده است. این اپ به‌طور پیش‌فرض cTAZ استخراج می‌کند و یک دکمهٔ فاست دارد.
- استیکینگ، لغو استیکینگ و برداشت فقط در طول یک «روز استیکینگ» کار می‌کنند؛ یک روز از هر سه روز. اگر آن را از دست بدهید، باید منتظر روز بعدی بمانید.
- برای استیکینگ، شما شناسهٔ یک نهایی‌کننده را جای‌گذاری می‌کنید و روی یک مقدار کلیک می‌کنید. این راهنما نهایی‌کنندهٔ ZecHub را به‌عنوان نمونه به کار می‌برد.
- دو فراخوانی RPC وضعیت شما را نشان می‌دهند: `wallet_staking_positions` و `get_tfl_recency_status`.

*آزمایش‌شده با Feature Net نسخهٔ 14 روی Windows 11 (نسخهٔ 10.0.26200.9550)‏، از 8 تا 10 اکتبر 2026. این نرم‌افزار یک نمونهٔ اولیه است و با هر انتشار تغییر می‌کند. اگر آنچه می‌بینید با این صفحه متفاوت است، به اجرای خودتان اعتماد کنید و لطفاً یک PR باز کنید.*

**به‌روزرسانی، 17 نوامبر 2026: نسخه 14 دیگر نمی‌تواند به Feature Net بپیوندد.** [نسخه 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) (13 اکتبر) در ارتفاع 55,296 از PoW یک ارتقای شبکه را اجرا کرد. از [نسخه 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16) به بعد، «هر نسخه دو هفته پس از انتشار از کار می‌افتد» و Shielded Labs هر هفته یک نسخه منتشر می‌کند. [نسخه 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 نوامبر) ارتقای دیگری را در ارتفاع 165,000 از PoW اجرا کرد. جدیدترین نسخه هنگام نگارش این یادداشت، [نسخه 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 نوامبر 2026) است: این نسخه نمی‌تواند با نودهای نسخه 17 ارتباط برقرار کند، در بلوک 189,000 یک ارتقای شبکه را اجرا می‌کند و در بلوک 212,568‏، حدود 30 نوامبر، از کار می‌افتد. [جدیدترین نسخه](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest) را دانلود کنید، نه نسخه 14 را. مراحل زیر روی آن دوباره اجرا نشده‌اند. دو تفاوت شناخته‌شده: نام فایل‌ها تغییر کرده‌اند و RPC استیکینگ اکنون `wallet_staking_action` است (نگاه کنید به [نام RPC که باید به آن توجه کنید](#one-rpc-name-to-watch)).

## Feature Net چیست

Crosslink یک پیشنهاد است و امروز بخشی از Zcash نیست. صفحهٔ [پرسش‌های متداول Crosslink](https://shieldedlabs.net/crosslink-faq/) Shielded Labs می‌گوید که این طرح پیش از رسیدن به شبکهٔ اصلی «باید از فرایند استاندارد حکمرانی Zcash عبور کند». صفحهٔ [پروتکل Crosslink](/zcash-tech/crosslink-protocol) طراحی آن را توضیح می‌دهد.

برای آزمودن این طراحی با کاربران واقعی، Shielded Labs چیزی را اجرا می‌کند که خودش [Feature Netهای تشویقی](https://shieldedlabs.net/crosslink-incentivized-feature-nets/) می‌نامد: «مجموعه‌ای از تست‌نت‌های تشویقی». سه نقش در این شبکه وجود دارد و اپ دسکتاپ می‌تواند همهٔ آن‌ها را ایفا کند:

| نقش | چه کاری انجام می‌دهد |
|---|---|
| استخراج‌کننده | بلوک‌های اثبات کار تولید می‌کند، همان‌طور که امروز در Zcash |
| استیک‌کننده | cTAZ را در یک سپردهٔ تفویض قفل می‌کند و آن را به یک نهایی‌کننده اختصاص می‌دهد |
| نهایی‌کننده | برای نهایی‌سازی بلوک‌ها رأی می‌دهد. قدرت رأی آن برابر استیکی است که به آن تفویض شده است |

مخزنی که پشت آن است با یک سلب مسئولیت آغاز می‌شود که ارزش دارد پیش از نصب هر چیزی آن را بخوانید: این مخزن «برای اثبات ایده‌ها وجود دارد، نه برای نمایش مهندسی در سطح تولید» و «کدی آماده برای تولید نیست» ([README](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/README.md)). آن را روی دستگاهی اجرا کنید که این موضوع در آن پذیرفتنی باشد.

### نسخهٔ 14 چه چیزهایی را تغییر داد

[نسخهٔ 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14) در 1 اکتبر 2026 منتشر شد. شبکهٔ آن به‌صورت اثبات کار ساده آغاز می‌شود و Crosslink را در سه مرحله فعال می‌کند ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/librustzcash/zcash_primitives/src/bft.rs#L546-L555)‏، که در [ctaz.cash](https://ctaz.cash/v14) نیز نشان داده شده است):

| بلوک | چه اتفاقی می‌افتد |
|---|---|
| 20,736 | استیکینگ باز می‌شود |
| 34,560 | نخستین فهرست نهایی‌کننده‌ها از استیک‌های روی زنجیره گرفته می‌شود |
| 36,288 | نهایی‌سازی BFT آغاز می‌شود و پاداش‌های استیکینگ نیز همراه با آن |

پاداش‌های استیکینگ از آخرینِ این بلوک‌ها آغاز می‌شوند. سپرده‌ای که زودتر ایجاد شود تا آن زمان هیچ درآمدی ندارد ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-chain/src/parameters/network/subsidy.rs#L487-L508)).

همین انتشار فهرست فعال را به 12 نهایی‌کننده‌ای که بیشترین استیک را دارند محدود کرد ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/librustzcash/zcash_primitives/src/bft.rs#L884)) و، به تعبیر یادداشت‌های انتشارش، به آن‌ها کمیسیون داد: «10% از کل پاداش‌های PoS در یک بلوک به این کمیسیون‌ها می‌رسد، در حالی که 90% میان همهٔ سپرده‌های استیکینگ توزیع می‌شود».

### cTAZ و ZEC واقعی

cTAZ («Crosslink TAZ») کوین آزمایشی Feature Net است. شما cTAZ را استیک می‌کنید، هرگز ZEC را.

ZEC واقعی فقط در پایان وارد می‌شود. Shielded Labs برای Feature Netها [مبلغ 500 ZEC کنار گذاشته است](https://shieldedlabs.net/crosslink-incentivized-feature-nets/) و [یادداشت‌های انتشار](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14) می‌گویند که این مبلغ «به‌صورت نسبی و تنها بر اساس مقدار cTAZ که هر شرکت‌کننده از طریق استخراج یا استیکینگ به دست آورده است» پرداخت می‌شود. دو پیامد:

- **کوین‌های فاست حساب نمی‌شوند.** cTAZای که به شما داده شده، چه از فاست و چه از هر کس دیگری، با ماندن در کیف‌پول شما چیزی به دست نمی‌آورد. فقط پاداش‌های بلوک از استخراج و استیکینگ حساب می‌شوند.
- **پرداخت‌ها باید مطالبه شوند و خودکار نیستند.** Shielded Labs هر دور را در [رشتهٔ انجمن](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210) اعلام می‌کند. برای دور 2‏، از شرکت‌کنندگان خواست تا 4 اکتبر 2026 کلید مشاهدهٔ کیف‌پول خود و یک آدرس شبکهٔ اصلی را ارسال کنند ([پست 94](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210/94)). شبکه‌ای که نسخهٔ 14 روی آن اجرا می‌شود، یعنی همان شبکه‌ای که این راهنما به آن می‌پیوندد، به‌عنوان دور 3 اعلام شد ([پست 101](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210/101)).

## پیش از شروع

- **رایانه‌ای که بتوانید روشن بگذارید.** نسخهٔ 14 برای Windows‏، macOS‏، Ubuntu و Arch Linux نسخه‌های ساخت داشت. نسخه‌های 17 و 18 برای Windows‏، macOS و Ubuntu نسخه‌های ساخت دارند. این راهنما روی Windows‏، روی رایانه‌ای با پردازندهٔ Intel Core i5-8350U اجرا شد.
- **یک روز استیکینگ.** پیش از برنامه‌ریزی، بررسی کنید روز بعدی چه زمانی آغاز می‌شود. [داشبورد Staker Space](https://crosslink.staker.space/) زمان باقی‌مانده تا آن را نشان می‌دهد.
- **هیچ چیز دیگری لازم نیست.** نه ZEC‏، نه حساب کاربری و نه ثبت‌نام.

## مرحلهٔ 1: اپ را دانلود کنید و فایل را بررسی کنید

1. [آخرین نسخه](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest) را باز کنید و به بخش **Assets** بروید. این راهنما با [نسخه 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14) اجرا شده است؛ این نسخه دیگر نمی‌تواند به شبکه بپیوندد.
2. فایل متناسب با سیستم خود را دانلود کنید. در Windows‏، نام فایل به `_win32.exe` ختم می‌شود: `zebrad_v14_win32.exe` در اجرای زیر و `zebra-crosslink_v18_win32.exe` برای نسخه 18. در دستورهای بعدی، از نام فایل و چکیدهٔ فایل خودتان استفاده کنید.
3. مقدار SHA-256 فایل را با چکیده‌ای که GitHub کنار آن دارایی نشان می‌دهد مقایسه کنید.

روی Windows‏، در PowerShell:

```powershell
Get-FileHash .\zebrad_v14_win32.exe -Algorithm SHA256 | Format-List
```

```text
Algorithm : SHA256
Hash      : 1D464E31CCC110E175D45E3EDC0B7FB0B9583ACC996E99F4398F390EC111297E
Path      : C:\crosslink\zebrad_v14_win32.exe
```

چکیده‌ای که GitHub برای آن فایل نشان می‌دهد `1d464e31ccc110e175d45e3edc0b7fb0b9583acc996e99f4398f390ec111297e` است. در مبنای شانزده بزرگی و کوچکی حروف اهمیتی ندارد، بنابراین حروف بزرگ بالا مشکلی ندارند. برای اینکه به جای چشمان شما، shell مقایسه را انجام دهد:

```powershell
$expected = "1d464e31ccc110e175d45e3edc0b7fb0b9583acc996e99f4398f390ec111297e"
$actual = (Get-FileHash .\zebrad_v14_win32.exe -Algorithm SHA256).Hash.ToLower()
if ($actual -eq $expected) { "OK" } else { "MISMATCH" }
```

```text
OK
```

بدانید این بررسی چه ارزشی دارد. این انتشار هیچ امضای دیجیتالی ندارد، بنابراین هش مطابق فقط به شما می‌گوید که دانلود کامل است و همان فایلی است که GitHub ارائه می‌کند. این به شما نمی‌گوید چه کسی آن را ساخته است. [تأیید انتشارهای Zcash](/guides/verifying-zcash-releases) این تفاوت را توضیح می‌دهد.

## مرحلهٔ 2: نود را راه‌اندازی کنید و بگذارید همگام شود

اپ را از یک ترمینال اجرا کنید تا پیام‌های راه‌اندازی آن روی صفحه باقی بمانند. از یک پنجرهٔ معمولی PowerShell استفاده کنید، نه پنجره‌ای که با «Run as administrator» باز شده است: این یک نرم‌افزار نمونهٔ اولیهٔ بدون امضای دیجیتال است و به دسترسی مدیر نیاز ندارد.

```powershell
.\zebrad_v14_win32.exe
```

پنجره‌ای با عنوان «تصویرساز Zcash Crosslink» باز می‌شود. کیف‌پول در سمت چپ است، با زبانه‌های **Your Wallet** و **Faucet Wallet**، زنجیره در وسط رسم می‌شود و نهایی‌کننده‌ها در سمت راست فهرست شده‌اند. ترمینال همچنان گزارش نود را چاپ می‌کند. تا زمانی که از شبکه استفاده می‌کنید، هر دو را باز نگه دارید.

یادداشت‌های انتشار به یک [ویدئو از نصب Windows](https://www.youtube.com/watch?v=cO-5Oa4B1Tk) پیوند می‌دهند.

طبق یادداشت‌های انتشار، اپ داده‌های خود را در یک پوشهٔ کش نگه می‌دارد: `%LOCALAPPDATA%\zebra` روی Windows‏، `~/.cache/zebra` روی Linux و `~/Library/Caches/zebra` روی macOS.

**راز را پیش خودتان نگه دارید.** آن پوشه فایلی به نام `secret.seed` را در خود دارد. اپ آن را در نخستین اجرا ایجاد می‌کند ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/commands/start.rs#L280-L305)) و کیف‌پول و شناسهٔ نهایی‌کنندهٔ شما را از آن مشتق می‌کند ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/commands/start.rs#L625-L626)). اپ همچنین یک دکمهٔ **Copy Seed** دارد که همان راز را در کلیپ‌بورد شما قرار می‌دهد. هر کس یکی از این دو را داشته باشد، کیف‌پول شما را کنترل می‌کند. هرگز آن‌ها را در یک گفت‌وگو، پست انجمن یا اسکرین‌شات قرار ندهید.

### چگونه بفهمید که همگام شده‌اید

یادداشت‌های انتشار می‌گویند «هیچ پایش داخلی برای اینکه تا چه حد به نوک شبکه نزدیک همگام شده‌اید وجود ندارد». نسخهٔ 14 تا حدی چنین چیزی دارد: منوی کشویی **Network Info** در بالای پنجره ردیف‌هایی برای PoW Height‏، Wallet Sync و Blocks Behind Known PoW دارد ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-gui/src/ui.rs#L4362-L4373)). ارتفاع خود را با ارتفاع نشان‌داده‌شده در [Staker Space](https://crosslink.staker.space/) یا [ctaz.cash](https://ctaz.cash/) مقایسه کنید.

نود از طریق RPC نیز پاسخ می‌دهد:

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"getblockcount","params":[],"id":1}' | ConvertTo-Json -Depth 20
```

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  36490
}
```

پورت RPC `127.0.0.1:8232` در این build به‌طور پیش‌فرض باز است و به رمز عبور نیاز ندارد ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/config.rs#L333-L337)). این پورت فقط روی دستگاه خود شما گوش می‌دهد و هر برنامه‌ای که روی آن دستگاه اجرا شود می‌تواند آن را فراخوانی کند.

در این اجرا، نخستین همگام‌سازی، از بلوک 0 تا نوک زنجیره در حدود بلوک 28,400‏، تقریباً 50 دقیقه طول کشید.

**پس از راه‌اندازی مجدد، موجودی شما مدتی صفر نشان داده می‌شود.** هر بار که اپ اجرا می‌شود، کیف‌پول را از `secret.seed` بازسازی می‌کند و زنجیره را دوباره از بلوک 0 اسکن می‌کند ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3609-L3623)). تا زمانی که اسکن به تراکنش‌های شما برسد، موجودی و استیک شما 0 نشان داده می‌شوند. در این اجرا، این مقادیر حدود 15 دقیقه پس از راه‌اندازی مجدد بازگشتند. کیف‌پول فاست نیز به همین شکل دوباره اسکن می‌شود ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3588)) و در طول اسکن، زبانهٔ Faucet Wallet موجودی بسیار بزرگی نشان می‌داد. تا کامل شدن Wallet Sync هر دو را نادیده بگیرید.

## مرحلهٔ 3: مقداری cTAZ به دست آورید

### آن را استخراج کنید

طبق یادداشت‌های انتشار، اپ پس از همگام شدن، استخراج با CPU را به مقصد کیف‌پول خود شما آغاز می‌کند. لازم نیست چیزی را روشن کنید. کوین‌های استخراج‌شده به یک آدرس شفاف از کیف‌پول خود شما می‌روند ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/commands/start.rs#L349-L355)).

اینکه بلوکی پیدا کند یا نه، موضوع دیگری است. یادداشت‌ها هشدار می‌دهند که «ممکن است دیگرانی که سریع‌تر استخراج می‌کنند از شما پیشی بگیرند، بنابراین هیچ تضمینی برای موفقیت وجود ندارد». به‌طور پیش‌فرض، استخراج‌کنندهٔ داخلی از یک رشتهٔ CPU استفاده می‌کند ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/config/mining.rs#L97-L100)).

برای استفاده از رشته‌های بیشتر، پیش از اجرای اپ، یک متغیر محیطی را در همان پنجرهٔ PowerShell تنظیم کنید ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/config.rs#L109-L128)). این اجرا از چهار رشته استفاده کرد:

```powershell
$env:ZEBRA_MINING__INTERNAL_MINER_THREADS = "4"
.\zebrad_v14_win32.exe
```

این متغیر فقط تا زمانی که آن پنجره باز است باقی می‌ماند. با تنظیم آن، شمارندهٔ پردازندهٔ Windows نشان داد که نود به اندازهٔ زمانِ چهار تا پنج پردازنده مصرف می‌کند، بر حسب درصدِ یک پردازندهٔ منطقی:

```powershell
(Get-Counter '\Process(zebrad_v14_win32)\% Processor Time' -SampleInterval 2 -MaxSamples 3).CounterSamples.CookedValue
```

```text
506.362346582771
509.688760671639
505.957457577538
```

نتیجه: یک Intel Core i5-8350U که از اوایل 8 اکتبر تا بعدازظهر 9 اکتبر با چهار رشته استخراج می‌کرد، هیچ بلوکی پیدا نکرد.

### یا از فاست استفاده کنید

اپ یک دکمهٔ **Receive cTAZ** در پایین سمت راست دارد. در کد منبع نسخهٔ 14‏، هر بار فشردن آن 0.5 cTAZ از کیف‌پول فاست به کیف‌پول شما می‌فرستد ([مقدار](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3073)‏، [ارسال](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L5018-L5021)). فاست یک کیف‌پول واحد است که هر نسخه از اپ آن را با خود دارد ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3579-L3583)) و زبانهٔ **Faucet Wallet** موجودی آن را نشان می‌دهد.

این دکمه غیرفعال است مگر اینکه فاست بیش از 5.01 cTAZ کوین محافظت‌شده داشته باشد ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-gui/src/ui.rs#L3975-L3989)). این زبانه کوین‌های استخراج‌شدهٔ فاست را هم می‌شمارد و آن کوین‌ها فقط در دسته‌هایی دقیقاً 10 cTAZ به‌اضافهٔ یک کارمزد محافظت‌شده می‌شوند ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L4880-L4884))‏، بنابراین ممکن است زبانه موجودی زیادی نشان دهد در حالی که دکمه خاکستری می‌ماند. در این اجرا، دکمه در 8 و 9 اکتبر خاکستری ماند و هنگام نگه داشتن نشانگر روی آن «The faucet is mining more funds.» نمایش داده می‌شد، در حالی که زبانه 14.74695 cTAZ نشان می‌داد.

**وقتی دکمه خاکستری است، از نود خودتان درخواست کنید.** نود یک متد درخواست فاست به نام `requestfaucetdonation` دارد ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/methods.rs#L314-L315)) که قانون 5.01 cTAZ دکمه را اعمال نمی‌کند. آدرس خودتان را به جای `YOUR_ADDRESS` قرار دهید (این همان فیلد `address` در `wallet_spendable_funds` است که در ادامه آمده):

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"requestfaucetdonation","params":[{"address":"YOUR_ADDRESS"}],"id":1}' | ConvertTo-Json -Depth 20
```

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "amount":  50000000
               }
}
```

این پاسخ به این معناست که درخواست در صف قرار گرفته است، نه اینکه ارسال شده است. در این اجرا، 0.5 cTAZ فاست در بلوک 33,306 استخراج شد و در بلوک 33,322 قابل خرج بود. فقط یک بار درخواست کنید: فاست مشترک است و درخواست دوم برای همان آدرس، تا زمانی که درخواست اول در انتظار است، رد می‌شود ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3553)).

### یا از یک شرکت‌کنندهٔ دیگر درخواست کنید

هر کسی در شبکه می‌تواند با دکمهٔ **Send** اپ برای شما cTAZ بفرستد. در این اجرا، یک شرکت‌کنندهٔ دیگر 31 cTAZ فرستاد. این مبلغ به‌صورت «Received» با note «send from user wallet» رسید، که همان noteی است که دکمهٔ Send خود اپ پیوست می‌کند ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L5036)). در [رشتهٔ انجمن](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210) درخواست کنید و فقط آدرس خود را بدهید.

کوین‌های فاست و هدیه‌ها برای یادگیری استیکینگ کافی‌اند. آن‌ها در پاداش‌های ZEC حساب نمی‌شوند.

### بررسی کنید چه مقداری می‌توانید خرج کنید

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"wallet_spendable_funds","params":[],"id":1}' | ConvertTo-Json -Depth 20
```

این پاسخ پس از رسیدن 0.5 cTAZ فاست بود، با آدرس کوتاه‌شده:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "address":  "utest1vqszm53j...mqmdj",
                   "committed_zats":  0,
                   "pending_zats":  0,
                   "spendable_zats":  50000000,
                   "tip_height":  33322,
                   "unshielded_zats":  0
               }
}
```

مقادیر بر حسب zatoshi هستند: 100,000,000 zatoshi برابر با یک cTAZ است. کوین‌های محافظت‌شده پیش از آنکه قابل خرج به حساب آیند، به 3 تأیید نیاز دارند ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/methods.rs#L621-L634)). کوین‌های فاست و کوین‌های شرکت‌کنندگان دیگر در `spendable_zats` قرار می‌گیرند. کوین‌های استخراج‌شده شفاف هستند، بنابراین در `unshielded_zats` قرار می‌گیرند ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L4659)).

یک بلوک پس از دومین استیک در این اجرا، باقی موجودی زیر `pending_zats` نشان داده شد. چند بلوک بعد دوباره قابل خرج شد.

## مرحلهٔ 4: نزد یک نهایی‌کننده استیک کنید

### منتظر یک روز استیکینگ بمانید

استیکینگ، لغو استیکینگ و برداشت فقط زمانی پذیرفته می‌شوند که

```text
block height mod 10,368 < 3,456
```

که پنجره‌ای 3,456 بلوکی در آغاز هر 10,368 بلوک است. با زمان هدف 25 ثانیه برای هر بلوک در شبکه، این یک روز از هر سه روز است ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/librustzcash/zcash_primitives/src/transaction/mod.rs#L1540-L1547)). نخستین پنجره‌های نسخهٔ 14 در بلوک‌های 20,736‏، 31,104‏، 41,472 و 51,840 باز می‌شوند.

طبق یادداشت‌های انتشار، اپ آغاز و پایان هر روز استیکینگ را اعلام می‌کند. در این اجرا، فهرست بلوک‌های آن یک خط قرمز «* STAKING DAY END *» میان بلوک‌های 34,559 و 34,560 نشان داد.

**یادداشت‌های انتشار دو چیز متفاوت می‌گویند.** فهرست تغییرات آن‌ها «حدود 1 روز برای روز استیکینگ و حدود 3 روز برای چرخهٔ استیکینگ» را ذکر می‌کند که با کد مطابقت دارد. پایین‌تر، بخشی که از فصل 1 باقی مانده هنوز می‌گوید یک روز استیکینگ هر 150 بلوک آغاز می‌شود و 70 بلوک طول می‌کشد. بر اساس اولی عمل کنید. خط پایان بالا دقیقاً جایی قرار دارد که قانون اول پنجره را می‌بندد (34,560 mod 10,368 = 3,456)؛ طبق قانون دوم، بلوک 34,560 درون یک پنجره قرار می‌گرفت.

### یک نهایی‌کننده انتخاب کنید

یک نهایی‌کننده با شناسهٔ خود نام‌گذاری می‌شود؛ رشته‌ای که با `zfinv1` آغاز می‌شود. ZecHub شناسهٔ نهایی‌کننده‌ای را که اجرا می‌کند در [`zechub_validator_crosslink.json`](https://github.com/ZecHub/zechub/blob/main/zechub_validator_crosslink.json) منتشر می‌کند:

```text
zfinv1j65qJgeSId7ssZk6a71NvQG2KjD5hfJCYxWkCSPvQSmwibffVw52UYU72wKbrEL0-cw-C4PQoO5IlLgbsgA3q_Gf1mzYIKcnixNP9XXVgphIDuLI6RBMhjFfYWyzp4YN
```

شناسه را از منبعی که به آن اعتماد دارید کپی کنید. طبق یادداشت‌های انتشار، اپ نیز نهایی‌کننده‌ها را در پنل سمت راست خود فهرست می‌کند و در سمت چپ هر کدام یک نماد کپی قرار دارد.

پس از اینکه استیک کردید، تاریخچهٔ کیف‌پول و RPC نهایی‌کننده را به جای شناسه‌اش با یک کلید hex نام می‌برند. برای نهایی‌کنندهٔ ZecHub آن کلید `2941ef23...266aae8f` است.

نهایی‌کننده‌ای را انتخاب کنید که به آن اعتماد دارید. این طراحی slashing خودکار ندارد، اما اجازهٔ «یک هارد فورک هماهنگ‌شده توسط کاربران را می‌دهد که تمام استیک تفویض‌شده به یک نهایی‌کنندهٔ مشخص را می‌سوزاند» ([کتاب Crosslink‏، نمای کلی طراحی](https://shieldedlabs.github.io/crosslink_book/branches/main/crosslink-design-overview-20260914.html)).

این انتخاب همچنین تعیین می‌کند چه کسی رأی می‌دهد. هر سپردهٔ فعال سهم خود را از پاداش استیکینگ دریافت می‌کند. اگر نهایی‌کنندهٔ آن جزو 12 نهایی‌کنندهٔ فهرست باشد، یک‌دهم آن سهم به‌عنوان کمیسیون به نهایی‌کننده می‌رسد. سپرده‌ای که به نهایی‌کننده‌ای خارج از این 12 اختصاص یافته باشد کل سهم خود را نگه می‌دارد، اما آن نهایی‌کننده رأی نمی‌دهد ([منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-state/src/service.rs#L2063-L2079)).

### استیک کنید

1. شناسهٔ نهایی‌کننده را کپی کنید.
2. در زبانهٔ **Your Wallet**، دکمهٔ **Stake** را فشار دهید.
3. دکمهٔ **Paste Identity** را فشار دهید. خط بالای دکمه به نخستین و آخرین نویسه‌های شناسه تغییر می‌کند؛ برای نهایی‌کنندهٔ ZecHub این مقدار `[zfinv1j6..YWyzp4YN]` است. پیش از ادامه آن را بررسی کنید.
4. روی یک مقدار کلیک کنید. مقادیر در گام‌های ثابت ارائه می‌شوند، کوچک‌ترین آن‌ها 0.01 cTAZ است و فقط مقادیری روشن هستند که موجودی شما آن‌ها را پوشش می‌دهد. با 0.5 cTAZ‏، گزینه‌های +0.01 cTAZ و +0.1 cTAZ روشن بودند.

**هیچ چیز از شما تأیید نمی‌خواهد و به نظر می‌رسد هیچ اتفاقی نمی‌افتد.** در این اجرا، به گفتهٔ آزمایش‌کننده: «یک بار روی آن کلیک کردم و هیچ اتفاقی نیفتاد، فقط خاکستری شد و دوباره روشن شد.» استیک انجام شده بود. تاریخچهٔ کیف‌پول «Staked @ 33334 to 2941ef23..266aae8f» را نشان داد، کارمزد 0.00015 cTAZ بود و کیف‌پول 0.010 cTAZ Staked نشان می‌داد. استیک دوم چند دقیقه بعد یک سپردهٔ دوم در بلوک 33,348 ایجاد کرد.

هر استیک سپردهٔ تفویض مخصوص به خود را ایجاد می‌کند. مقادیر ثابت و روز استیکینگ هر دو برای حریم خصوصی وجود دارند: آن‌ها تشخیص استیک یک فرد از استیک فرد دیگر را دشوارتر می‌کنند.

## گام 5: بررسی موقعیت شما

### سپرده‌های شما

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"wallet_staking_positions","params":[],"id":1}' | ConvertTo-Json -Depth 20
```

این پاسخ در بلوک 36,490‏، دو روز پس از استیکینگ، دریافت شد:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "active":  {
                                  "2941ef2309a4156342f285f9302ab601bd4dbd6b3a99b1ecde219207266aae8f":  [
                                                                                                           {
                                                                                                               "create_height":  33334,
                                                                                                               "create_txid":  "6824b24834eb8ca13befb3a817765e512fd25132166f0b38ad096503c4fc5a35",
                                                                                                               "initial_val":  1000000,
                                                                                                               "latest_val":  1003451,
                                                                                                               "pk":  "128a0ae7fef05e338d6b613939a45cb7773d8e9c98915cadef6fffa898f4e28d"
                                                                                                           },
                                                                                                           {
                                                                                                               "create_height":  33348,
                                                                                                               "create_txid":  "f4d932738ef4104b8663f21e5666e60a0236b117a7883391e9870a0029d25ba2",
                                                                                                               "initial_val":  1000000,
                                                                                                               "latest_val":  1003451,
                                                                                                               "pk":  "f113e0c15eaf6e89621314d88ed15d9fb035a5afeee4606af7173f9d60c48c0c"
                                                                                                           }
                                                                                                       ]
                              },
                   "withdrawable":  [

                                    ]
               }
}
```

این فراخوانی هیچ پارامتری نمی‌گیرد. این فراخوانی سپرده‌های فعال شما را، دسته‌بندی‌شده زیر کلید نهایی‌کننده‌ای که هر یک از آن پشتیبانی می‌کند، به همراه سپرده‌هایی که خروج از استیکینگ آن‌ها به پایان رسیده و قابل برداشت هستند، بازمی‌گرداند. هر سپرده مقدار استیک‌شده (`initial_val`)‏، ارزش کنونی آن (`latest_val`) و تراکنش و ارتفاع بلوکی را که آن را ایجاد کرده است نشان می‌دهد. پاداش‌ها به خود سپرده افزوده می‌شوند: تا بلوک 36,490 هر سپرده‌ی 1,000,000 zatoshi به 1,003,451 رسیده بود.

**پنجره‌ی Edit Stake هر سپرده را ده برابر بزرگ‌تر از مقدار واقعی نشان می‌دهد.** در این اجرا، هر سپرده‌ی 0.01 cTAZ در ردیف خودش 0.100 cTAZ و پس از آغاز پاداش‌ها 0.1003536 cTAZ نمایش داده می‌شد، در حالی که مجموع‌های بالای ردیف‌ها (0.020 cTAZ و بعدها 0.02007 cTAZ) با RPC مطابقت داشتند. به مجموع‌ها و RPC استناد کنید.

همین پنجره، هم پیش و هم پس از آغاز نهایی‌سازی، یک مثلث هشدار در کنار نهایی‌کننده نشان می‌داد. طبق کد منبع، این مثلث یعنی برنامه‌ی شما آن نهایی‌کننده را آنلاین به حساب نمی‌آورد و یک نهایی‌کننده‌ی آنلاین به جای آن آیکون Wi-Fi می‌گیرد ([کد منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-gui/src/ui.rs#L2646-L2648)). با این حال سپرده‌ها پاداش دریافت کردند.

### نهایی‌کننده‌ها

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"get_tfl_recency_status","params":[],"id":1}' | ConvertTo-Json -Depth 20
```

بر اساس یادداشت‌های انتشار، این فراخوانی گزارش می‌دهد که نود شما در کجای فرایند رأی‌گیری قرار دارد و برای هر نهایی‌کننده نشان می‌دهد که نود شما آخرین بار چه زمانی از آن خبر دریافت کرده و آن نهایی‌کننده چگونه رأی داده است.

پیش از بلوک 36,288 همه‌ی فیلدها صفر هستند و فهرست خالی است. این پاسخ در بلوک 33,354 دریافت شد:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "now_utc":  0,
                   "my_height":  0,
                   "my_round":  0,
                   "my_step":  0,
                   "my_locked_round":  0,
                   "my_valid_round":  0,
                   "finalizer_statuses":  [

                                          ]
               }
}
```

پس از آغاز نهایی‌سازی، فهرست شامل نهایی‌کننده‌های حاضر در فهرست رسمی است. در بلوک 36,490 این فهرست 12 مورد داشت، از جمله `2941ef23...` متعلق به ZecHub‏، که با سقف 12 نفره‌ی فهرست رسمی مطابقت دارد. این ابتدای آن پاسخ است که پس از نخستین مورد بریده شده است:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "now_utc":  1791628531,
                   "my_height":  8,
                   "my_round":  0,
                   "my_step":  0,
                   "my_locked_round":  -1,
                   "my_valid_round":  -1,
                   "finalizer_statuses":  [
                                              [
                                                  "8239a79bc2f224f9f2a276a1050ec9945866253be7da4bdf27c4186c8e588dee",
                                                  {
                                                      "no_yes_votes_in_my_height":  [
                                                                                        [
                                                                                            0,
                                                                                            0
                                                                                        ],
                                                                                        [
                                                                                            0,
                                                                                            0
                                                                                        ]
                                                                                    ],
                                                      "highest_round_vote":  0,
                                                      "last_seen_new_info_utc":  0,
                                                      "last_direct_connection_utc":  null
                                                  }
                                              ],
```

چند دقیقه بعد، پنل سمت راست برنامه «Finalizers (23)» را نشان داد.

### در Linux و macOS

[کد منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/methods.rs#L602-L610) این فراخوانی را به شکل `curl` ارائه می‌دهد. برای فراخوانی‌های دیگر نام متد را تغییر دهید. این شکل برای این راهنما اجرا نشد:

```bash
curl -X POST -H "Content-Type: application/json" -d \
'{ "jsonrpc": "2.0", "method": "get_tfl_recency_status", "params": [], "id": 1 }' \
http://127.0.0.1:8232
```

در Linux‏، طبق یادداشت‌های انتشار، احتمالاً لازم است `xclip` را نصب کنید تا کپی و پیست در برنامه کار کند.

### یک نام RPC که باید مراقب آن باشید

یادداشت‌های انتشار نسخه‌ی 14 یک فراخوانی استیکینگ به نام `wallet_staking_action` را توصیف می‌کنند که یک شیء دریافت می‌کند. کد منبع نسخه‌ی 14 هیچ متدی با این نام ندارد و در این اجرا نود چنین پاسخ داد:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "error":  {
                  "code":  -32601,
                  "message":  "Method not found"
              }
}
```

متد استیکینگی که نود ثبت می‌کند [`staking_command`](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/methods.rs#L418-L420) است که یک رشته‌ی حاوی درخواست به صورت JSON دریافت می‌کند و نهایی‌کننده در آن با شناسه‌ی `zfinv1` مشخص می‌شود ([کد منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-crosslink/src/lib.rs#L750-L760)). این متد برای این راهنما آزموده نشد.

**پس از نسخه 14 تغییر کرد.** از نسخه 15 به بعد، نود `wallet_staking_action` را ثبت می‌کند و دیگر `staking_command` را ندارد ([منبع نسخه 18](https://github.com/ShieldedLabs/crosslink_monolith/blob/v18/zebra-crosslink/zebra-rpc/src/methods.rs#L620-L622)). این کار یک شیء با دقیقاً یکی از چهار شکل `CreateNewDelegationBond`‏، `RetargetDelegationBond`‏، `BeginDelegationUnbonding` یا `WithdrawDelegationBond` می‌گیرد و نهایی‌کننده با یک کلید هگزادسیمال 64 کاراکتری مشخص می‌شود ([یادداشت‌های انتشار نسخه 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15)). از بلوک 189,000‏، هر اقدام استیکینگ نسخه فعلی سپرده را نیز مشخص می‌کند؛ بنابراین اقدامی که بر پایه سپرده‌ای قدیمی ساخته شده باشد رد می‌شود و کیف‌های پول باید نسخه 18 را اجرا کنند ([یادداشت‌های انتشار نسخه 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18)). این مورد هم برای این راهنما امتحان نشد.

## خروج از استیکینگ و برداشت

یک سپرده را نمی‌توان در همان روزی که ایجاد شده لغو کرد. این کار از ابتدا تا انتها سه روز استیکینگ طول می‌کشد: در یک روز استیک کنید، در روزی بعدتر از استیکینگ خارج شوید و در روز سوم برداشت کنید. یادداشت‌های انتشار اضافه می‌کنند که برای یک سپرده نمی‌توان دو اقدام استیکینگ را در یک روز استیکینگ انجام داد.

*برای این راهنما اجرا نشد. برگرفته از یادداشت‌های انتشار نسخه‌ی 14:* برای خروج از استیکینگ، **Edit Stake** را بزنید، یک سپرده را از فهرست Staked Bonds انتخاب کنید و روی آیکون حلقه‌ی زنجیر کلیک کنید. برای برداشت در یک روز استیکینگ بعدی، **Edit Stake** را بزنید، یک سپرده را از فهرست Withdrawable Bonds انتخاب کنید و روی آیکون پول کلیک کنید. انتقال یک سپرده به نهایی‌کننده‌ای دیگر، که یادداشت‌ها آن را هدف‌گذاری مجدد می‌نامند، در هر زمانی مجاز است.

## کجا شبکه را دنبال کنید

زبانه‌ی [Crosslink در ZecHubابزارها](https://zechub.wiki/tools?tool=crosslink) ابزارها را در یک جا گرد می‌آورد، زیر اطلاعیه‌ای با این متن: «استیکینگ در این شبکه ZEC را جابه‌جا نمی‌کند»:

- میزبانی‌شده، بدون نیاز به نود: [Staker Space](https://crosslink.staker.space/)‏، یک «داشبورد زنده برای تست‌نت کنونی cTAZ» با ارتفاع، استخراج‌کننده‌ها، نرخ راه‌حل، شمارش معکوس روز استیکینگ و نهایی‌سازی، و [ctaz.cash](https://ctaz.cash/)‏، با تولید استخراج، فهرست رسمی نهایی‌کننده‌ها، همتایان و ادعاهای نام برای آدرس‌های استیکینگ.
- روی دستگاه خودتان: `zcash-explorer`‏، که صفحه‌ی `/live/crosslink` آن فعال‌سازی، تأخیر نهایی‌سازی، فهرست رسمی و موقعیت‌های استیکینگ را نشان می‌دهد، و `crosslink_indexer`‏، یک ایندکس SQLite از یک نود Crosslink.

## اشتباهات رایج

**برنامه‌ریزی بر اساس ساعت به جای ارتفاع بلوک.** روزهای استیکینگ بر حسب بلوک شمرده می‌شوند. به شمارش معکوس یک داشبورد نگاه کنید، نه به تقویم.

**استیکینگ در آخرین دقایق بازه.** این قاعده بر اساس بلوکی بررسی می‌شود که تراکنش شما را در بر می‌گیرد ([کد منبع](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-consensus/src/transaction.rs#L941-L953))‏، بنابراین استیک شما باید پیش از بسته شدن بازه استخراج شده باشد، نه فقط ارسال شده باشد.

**انتظار اینکه مقدار لازم برای استیک را خودتان استخراج کنید.** یک استخراج‌کننده‌ی CPU چهار رشته‌ای روی یک Intel Core i5-8350U میان 8 و 9 اکتبر هیچ بلوکی پیدا نکرد. نخستین cTAZ خود را از فاست یا از شرکت‌کننده‌ای دیگر بگیرید.

**کلیک دوباره به این دلیل که به نظر می‌رسید اتفاقی نیفتاده است.** هر کلیک روی یک مقدار، یک سپرده‌ی جدید است. ابتدا تاریخچه‌ی کیف‌پول یا `wallet_staking_positions` را بررسی کنید.

**وحشت پس از راه‌اندازی مجدد.** موجودی و استیک شما تا زمانی که کیف‌پول دوباره اسکن نشده است صفر نمایش داده می‌شود. صبر کنید تا Wallet Sync به پایان برسد.

**بازیچه پنداشتن cTAZ یا بی‌خطر دانستن رمز.** کوین cTAZ یک کوین آزمایشی است، اما cTAZ که به دست می‌آورید سهم شما از ZEC واقعی را تعیین می‌کند. از `secret.seed` همان‌گونه محافظت کنید که از یک کیف‌پول محافظت می‌کنید.

**خواندن دستورالعمل‌های قدیمی.** یادداشت‌های انتشار متن‌هایی از فصل‌های پیشین را در کنار قواعد جدید دارند. هر جا که با رفتار نود شما در تضاد باشند، حق با نود شماست.

## صفحات مرتبط

- [پروتکل Crosslink](/zcash-tech/crosslink-protocol) - طراحی‌ای که این شبکه آن را می‌آزماید
- [Shielded Labs](/zcash-organizations/shielded-labs) - تیم پشت Crosslink
- [راستی‌آزمایی نسخه‌های Zcash](/guides/verifying-zcash-releases) - آنچه یک checksum ثابت می‌کند و آنچه ثابت نمی‌کند
- [فول‌نود Zebra](/zcash-tech/zebra-full-node) - نودی که برنامه‌ی Feature Net بر پایه‌ی آن ساخته شده است
- [تست‌نت Zcash](/using-zcash/testnet) - شبکه‌ی آزمایشی معمولی Zcash که شبکه‌ای متفاوت است

## منابع

- [یادداشت‌های انتشار نسخه‌ی 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14)‏، Shielded Labs‏، 1 اکتبر 2026
- [Crosslink: Feature Net‌های تشویقی](https://shieldedlabs.net/crosslink-incentivized-feature-nets/)‏، Shielded Labs‏، 2 آوریل 2026
- [Crosslink: Feature Net تشویقی](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)‏، انجمن کامیونیتی Zcash
- [پرسش‌های متداول Crosslink](https://shieldedlabs.net/crosslink-faq/)‏، Shielded Labs
- [کتاب Crosslink](https://shieldedlabs.github.io/crosslink_book/)‏، Shielded Labs

---

*گام‌های این صفحه با Feature Net نسخه‌ی 14 روی Windows 11 (نسخه‌ی 10.0.26200.9550)‏، از 8 تا 10 اکتبر 2026 اجرا شدند. هر گزاره‌ای که به یادداشت‌های انتشار یا کد منبع استناد می‌کند از همان‌ها برگرفته شده است. هر چیزی که با «اجرا نشد» مشخص شده، آزموده نشده است.*
