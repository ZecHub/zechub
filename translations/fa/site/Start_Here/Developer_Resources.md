<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Developer_Resources.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# منابع توسعه‌دهندگان

منابع موردنیاز شما برای ساختن روی Zcash‏، بر اساس کاربرد هرکدام دسته‌بندی شده‌اند، نه اینکه همگی در یک فهرست کنار هم قرار بگیرند.

پشته در سال 2026 تغییرات زیادی کرد. zcashd‏، که بیشتر تاریخچه شبکه را اداره می‌کرد، در 18 ژوئیه 2026 و در ارتفاع بلوک 3417100 به پایان عمر خود رسید و همه نودهای اصلاح‌نشده در همان ارتفاع خاموش شدند و از راه‌اندازی دوباره خودداری خواهند کرد. راهنماهایی که برای zcashd نوشته شده‌اند، اکنون بخشی از تاریخ‌اند و دیگر نقطه شروع نیستند؛ به همین دلیل این صفحه بر اساس جایگزین‌های آن سازمان‌دهی شده است.

## نگاهی گذرا به پشته

| لایه | چه چیزی استفاده کنید | با این‌ها شروع کنید |
|:--|:--|:--|
| فول‌نود | Zebra یا Zakura | [کتاب Zebra](https://zebra.zfnd.org/)‏، [zakura.com](https://zakura.com/) |
| کیف‌پول فول‌نود | Zallet‏، در نسخه بتا | [کتاب Zallet](https://zcash.github.io/zallet/) |
| سرورهای کیف‌پول سبک | چندین گزینه | [صفحه Lightwallet](https://zechub.wiki/zcash-tech/lightwallet-nodes) |
| کتابخانه‌های کیف‌پول | crateهای librustzcash | [librustzcash](https://github.com/zcash/librustzcash) |
| موبایل | Android و SDKهای iOS | [Android](https://github.com/zcash/zcash-android-wallet-sdk)‏، [iOS](https://github.com/zcash/zcash-swift-wallet-sdk) |
| مشخصات | مشخصات پروتکل و ZIPها | [zips.z.cash](https://zips.z.cash) |

## نودها

یک نود اجماع را اعتبارسنجی می‌کند و زنجیره را نگه می‌دارد. دو پیاده‌سازی وجود دارند که فعالانه توسعه داده می‌شوند.

[Zebra](/zcash-tech/zebra-full-node) نود Zcash Foundation است که با Rust نوشته شده و اکنون بیشتر راهنماها بر پایه آن هستند. [کتاب Zebra](https://zebra.zfnd.org/) نصب و اجرای آن را توضیح می‌دهد و توسعه در [مخزن](https://github.com/ZcashFoundation/zebra) انجام می‌شود.

[Zakura](/zcash-tech/zakura-node) نود جدیدتری است که نویسندگانش آن را «فول‌نود Zcash سازگار با اجماع و ساخته‌شده برای مقیاس‌پذیری» توصیف می‌کنند؛ این نود همگام‌سازی سریع‌تر، هرس بلوک و حالت سازگاری zcashd دارد. رهبری آن را Sean Bowe‏، هم‌بنیان‌گذار Zcash‏، و Dev Ojha بر عهده دارند. این پروژه در Apache 2.0 متن‌باز است و در [zakura-core/zakura](https://github.com/zakura-core/zakura) قرار دارد.

ZecHub صفحه [فول‌نودها](/zcash-tech/full-nodes) را دارد که بده‌بستان‌های میان آن‌ها را توضیح می‌دهد.

## کیف‌پول فول‌نود

zcashd یک کیف‌پول را همراه نود ارائه می‌کرد. آن کیف‌پول دیگر وجود ندارد و [Zallet](https://github.com/zcash/zallet) جایگزین آن است. کتاب Zallet آن را «کیف‌پول Zcash فول‌نود که با Rust نوشته شده» توصیف می‌کند و می‌گوید «به‌عنوان جایگزین کیف‌پول zcashd ساخته می‌شود».

پیش از اتکا به آن، هشدار امنیتی را بخوانید. Zallet در نسخه بتاست، «به‌طور کامل بازبینی نشده است»، ممکن است هر زمان تغییرات ناسازگار رخ دهند و «نیاز باشد کیف‌پول Zallet خود را حذف و دوباره ایجاد کنید»؛ همچنین هنوز همه روش‌های RPC مربوط به zcashd منتقل نشده‌اند.

اگر می‌خواهید تنظیمات موجود خود را منتقل کنید، ZecHub راهنمای [مهاجرت از zcashd به Zebra و Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) و نیز [Zalletراهنمای مرجع سریع](/using-zcash/zallet-quick-reference-guide) را دارد.

## سرورهای کیف‌پول سبک

بیشتر کیف‌های پول نودی اجرا نمی‌کنند. آن‌ها با سروری ارتباط می‌گیرند که زنجیره را نگه می‌دارد و نمایی فشرده از آن را برمی‌گرداند.

[lightwalletd](https://github.com/zcash/lightwalletd) سرویس اصلی است که با Go نوشته شده و به‌عنوان «سرویس پشتیبانی‌ای که رابطی با مصرف پهنای باند بهینه برای بلاک‌چین Zcash فراهم می‌کند» توصیف شده است. [Zaino](/zcash-tech/zaino) نمایه‌ساز جدیدتری است که با Rust نوشته شده و به‌جای نگهداری نسخه‌ای از زنجیره، داده‌ها را از اعتبارسنج کامل می‌خواند.

مستندات [پروتکل کلاینت سبک](https://zcash.readthedocs.io/en/latest/lightwalletd/index.html) خود پروتکل را توضیح می‌دهند. صفحه [نودهای Lightwallet](/zcash-tech/lightwallet-nodes) توضیح می‌دهد که این سرورها چه چیزهایی را می‌توانند و نمی‌توانند درباره یک کاربر ببینند؛ بهتر است پیش از انتخاب سرور، این موضوع را درک کنید.

## ساخت کیف‌پول

بیشتر کارهای مربوط به کیف‌پول در crateهای Rust زیر [librustzcash](https://github.com/zcash/librustzcash) انجام می‌شوند؛ SDKهای موبایل و چند کیف‌پول دسکتاپ بر پایه آن‌ها ساخته شده‌اند. مستندات هر crate در [docs.rs](https://docs.rs) موجود است.

| Crate | کاربرد |
|:--|:--|
| zcash_client_backend | «APIهایی برای ساخت کلاینت‌های سبک محافظت‌شده Zcash»؛ از جمله همگام‌سازی و ساخت تراکنش |
| zcash_client_sqlite | «یک کلاینت سبک Zcash مبتنی بر SQLite»؛ لایه ذخیره‌سازی برای مورد بالا |
| zcash_keys | «مدیریت کلید و آدرس Zcash» |
| zcash_primitives | «پیاده‌سازی‌های Rust از سازه‌های پایه Zcash» |
| zcash_protocol | «ثابت‌های شبکه پروتکل Zcash و انواع مقادیر» |
| orchard | «پروتکل تراکنش محافظت‌شده Orchard» |
| sapling-crypto | «کتابخانه رمزنگاری برای Zcash Sapling» |
| pczt | «ابزارهایی برای کار با تراکنش‌های Zcash نیمه‌ساخته‌شده»؛ برای امضای سخت‌افزاری و چنددستگاهی استفاده می‌شود |
| zip321 | URIهای درخواست پرداخت، مطابق با مشخصات ZIP 321 |

برای موبایل، [Android SDK](https://github.com/zcash/zcash-android-wallet-sdk) و [SDK iOS](https://github.com/zcash/zcash-swift-wallet-sdk) این کتابخانه‌ها را پوشش می‌دهند. مخزن iOS پیش‌تر ZcashLightClientKit نام داشت؛ بنابراین پیوندها و مقاله‌های قدیمی‌تر از آن نام استفاده می‌کنند.

## مشخصات و رمزنگاری

[مشخصات پروتکل](https://zips.z.cash/protocol/protocol.pdf) مرجع اصلی برای چگونگی کارکرد Zcash است، از جمله [کدگذاری آدرس و کلید](https://zips.z.cash/protocol/protocol.pdf#5.6%20Encodings%20of%20Addresses%20and%20Keys).

[ZIPها](https://zips.z.cash) محل پیشنهاد و مشخص‌کردن تغییرات هستند و نمایه نشان می‌دهد کدام‌یک پیش‌نویس و کدام‌یک نهایی‌اند. تغییرات اجماع در قالب ارتقای شبکه منتشر می‌شوند و ZecHub آن‌ها را در صفحه [ارتقای شبکه](/start-here/network-upgrades) پیگیری می‌کند.

برای آشنایی با رمزنگاری زیربنایی، [کتاب halo2](https://zcash.github.io/halo2/index.html) و [کتاب Orchard](https://zcash.github.io/orchard/) را بخوانید و در کنار آن‌ها مستندات crateهای [halo2](https://docs.rs/halo2_proofs/latest/halo2_proofs/) و [orchard](https://docs.rs/orchard/latest/orchard/) را نیز ببینید. [کتاب FROST](https://frost.zfnd.org/) امضاهای آستانه‌ای را توضیح می‌دهد و ZecHub صفحه [FROST](/zcash-tech/frost) را دارد.

## تست‌نت

تست‌نت زنجیره‌ای جداگانه با سکه‌های بی‌ارزش است که TAZ نام دارند. هر دو Zebra و Zakura می‌توانند به آن متصل شوند و [راهنمای تست‌نت](https://zechub.wiki/using-zcash/testnet) پیکربندی نود را توضیح می‌دهد.

[testnet.zecblock.com](https://testnet.zecblock.com/) مرورگر بلوک تست‌نتِ فعال از ZecBlock است (که پیش‌تر CipherScan نام داشت) و نسخه متناظر شبکه اصلی آن در [zecblock.com](https://zecblock.com/) قرار دارد. [REST API](https://api.testnet.zecblock.com/v1/blocks) تست‌نت و نقطه پایانی lightwalletd (`lightwalletd.testnet.cipherscan.app:443`) آن در فایل README [ZecBlock](https://github.com/Kenbak/zecblock#testnet) آمده‌اند.

برای دریافت TAZ‏، صفحه فاست ما را ببینید: [اینجا](https://zechub.wiki/using-zcash/faucets)

## ابزارهای دیگری که توسعه‌دهندگان به آن‌ها اشاره کرده‌اند

[Arti](https://docs.rs/arti/latest/arti/) پیاده‌سازی Rust از Tor است که zcash_client_backend برای مسیریابی ترافیک کیف‌پول از آن استفاده می‌کند. [Tailscale](https://github.com/tailscale/tailscale) برای اتصال به نودی که خودتان اجرا می‌کنید مطرح می‌شود. [warp2](https://github.com/hhanh00/warp2) پیاده‌سازی همگام‌سازی سریع از سوی Hanh است، اما از سال 2023 به‌روزرسانی نشده است.

اگر با یک عامل کدنویسی هوش مصنوعی کار می‌کنید، [Zcashمهارت‌های Agent](/guides/zcash-agent-skills) شامل Zcash Labs zcash-skills است: یادداشت‌هایی درباره پشته فعلی (Zakura‏، Ironwood‏، کلاینت‌های سبک، zcash.js) که عامل پیش از نوشتن کد می‌خواند. تاریخ‌های تأیید آن‌ها را با صفحات ارتقای شبکه مقایسه کنید.

[zcash-tex-vectors](https://github.com/cryppit/zcash-tex-vectors) شامل 320 بردار آزمون آدرس TEX ZIP است، از جمله ورودی‌های نامعتبری که مفسرها در پردازش آن‌ها خطا می‌کنند؛ همچنین یک کدک مرجع (MIT) دارد.

## کامیونیتی و رویدادها

[Zcash بخش تحقیق‌وتوسعه (R&D) Discord](https://discord.gg/6AK7keWFaK) محل گفت‌وگو درباره توسعه پروتکل و کیف‌پول است و [Zcashانجمن کامیونیتی](https://forum.zcashcommunity.com/) میزبان پیشنهادهای مفصل‌تر و رشته‌گفت‌وگوهای پشتیبانی است.

نتایج اخیر هکاتون‌ها تصویر خوبی از چیزهایی ارائه می‌دهند که افراد در حال ساختن آن‌ها هستند: [ZecHub 2024](https://x.com/ZecHub/status/1845212469809033489)‏، [ZecHub 2025](https://x.com/ZecHub/status/1975565960661635283) و [Zypherpunk هکاتون 2025](https://forum.zcashcommunity.com/t/zypherpunk-hackathon-winners/53985).

## منابع بازنشسته

این منابع را نگه داشته‌ایم چون مقاله‌های قدیمی‌تر به آن‌ها پیوند می‌دهند و هنوز مرجع رفتار نود بازنشسته هستند. از اینجا شروع نکنید.

[کتاب zcashd](https://zcash.github.io/zcash/) و [zcashdمرجع RPC](https://zcash.github.io/rpc/) نرم‌افزاری را مستند می‌کنند که در ژوئیه 2026 به [پایان عمر](https://zcash.github.io/zcash/user/end-of-life.html) رسید. مخزن [zcash/zcash](https://github.com/zcash/zcash) بایگانی شده است.

اگر منبعی برای افزودن دارید، یا متوجه شدید موردی در اینجا قدیمی شده است، یک issue یا pull request باز کنید. تیم‌ها همیشه ظرفیت به‌روز نگه‌داشتن همه‌چیز را ندارند و گزارش مواردی که با آن‌ها روبه‌رو شده‌اید، به جهت‌دهی راهنماها کمک می‌کند.

**آخرین به‌روزرسانی:** دسامبر 2026
