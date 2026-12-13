# Zingo Labs

**Zingo Labs** تیمی متن‌باز است که نرم‌افزارهای Zcash برای کیف‌های پول و زیرساخت می‌سازد. این تیم کیف‌پول **Zingo** را برای موبایل و دسکتاپ، کتابخانه کیف‌پول **Zingolib** و **Zaino** را می‌سازد؛ نمایه‌سازی که از یک نود Zebra به کیف‌های پول و مرورگرهای بلاک‌چین خدمات می‌دهد.

<OrgLinks items='[{"label": "Website", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## در یک نگاه

| | |
|---|---|
| **محصولات** | کیف‌پول Zingo (موبایل و دسکتاپ)‏، Zingolib‏، Zaino‏، zingo-cli |
| **پروژه‌های دیگر** | کار روی پشته Z3‏، ZeWIF‏، ZExCavator‏، Chasqui‏، zcash-local-net |
| **تأمین مالی** | Zcash Community Grants و دیگر منابع مالی اکوسیستم |
| **همکاری با** | Zcash Foundation‏، Shielded Labs‏، Blockchain Commons‏، Nym |

## کیف‌پول Zingo

Zingo کیف‌پولی Zcash برای Android‏، iOS و دسکتاپ است. این کیف‌پول بر پایه Zingolib ساخته شده و دفترچه آدرس، یادداشت‌های محافظت‌شده و چندین زبان دارد. می‌توانید آن را از [zingolabs.org](https://zingolabs.org/) دانلود کنید.

- **Ironwood.** Zingo با فعال‌شدن ارتقای شبکه در 28 ژوئیه 2026‏، پشتیبانی از Ironwood را ارائه کرد. وجوهی که ارسال می‌کنید وارد Ironwood می‌شوند و باقی‌مانده در Orchard می‌ماند. انتشار نسخه iOS به‌دلیل فرایند بررسی Apple به تأخیر افتاد. Zingo گفت که این نسخه هنوز حریم خصوصی میکس‌نت Nym را شامل نمی‌شد.
- **Zingo 3.0 (31 اکتبر).** برنامه موبایل پشتیبانی از NU7 و یک زبانه مبادله با مظنه‌ها، واریزها، رهگیری زنده و تاریخچه را اضافه کرد که به مرورگر SwapKit پیوند داشت. همچنین صفحه‌های اصلی آن بازطراحی شدند.

برای آگاهی از تفاوت‌های آن با دیگر کیف‌های پول، به فهرست [کیف‌های پول](/wallets) مراجعه کنید. همیشه برنامه را از وب‌سایت رسمی یا صفحه‌های فروشگاه دریافت کنید و پیش از به‌روزرسانی، یادداشت‌های انتشار را بخوانید.

## Zingolib و zingo-cli

**Zingolib** کتابخانه Rust پشت Zingo است. این کتابخانه قابلیت‌های کیف‌پول را در اختیار برنامه‌های دیگر می‌گذارد و **zingo-cli** یک کیف‌پول سبک خط فرمان است که با یک نمایه‌ساز مانند Zaino ارتباط برقرار می‌کند. به [Zingolib و آموزش Zaino](/guides/zingolib-and-zaino-tutorial) مراجعه کنید.

## Zaino

**Zaino** نمایه‌سازی Rust برای بلاک‌چین Zcash است. این ابزار داده‌های زنجیره را از یک اعتبارسنج [Zebra](/zcash-tech/zebra-full-node) می‌خواند و در اختیار کیف‌های پول، مرورگرها و کلاینت‌های دیگر می‌گذارد؛ از جمله زنجیره نهایی‌شده و مم‌پول. این ابزار بخشی از [پشته Z3](/zcash-tech/z3-stack) است و جایگزین lightwalletd محسوب می‌شود، زیرا پشتیبانی از zcashd در 18 ژوئیه 2026 به پایان رسید. به [Zaino](/zcash-tech/zaino) مراجعه کنید.

Zaino از طریق Zcash Community Grants تأمین مالی شده است. گرنت نگه‌داری یک‌ساله‌ای که در مه 2026 پیشنهاد شد، در ژوئن 2026 تا زمانی که Zaino برای استفاده در محیط عملیاتی آماده شود به تعویق افتاد. برای اطلاع از وضعیت فعلی پروژه، یادداشت‌های انتشار آن را بررسی کنید.

## پروژه‌های دیگر

| پروژه | توضیحات |
|---|---|
| Z3 | تلاشی برای جایگزین‌کردن zcashd با Zebra‏، Zaino و Zallet. تیم Zingo می‌گوید بیشتر زمان توسعه Rust خود را صرف آن می‌کند |
| ZeWIF | قالبی برای تبادل کیف‌پول که با همکاری Blockchain Commons توسعه داده شده است |
| ZExCavator | پروژه‌ای برای بازیابی فایل‌های قدیمی کیف‌پول که James Katz با همکاری کامیونیتی Zcash Brasil آغاز کرده است. این پروژه هنوز در دست انجام است. برای بازیابی، به [بازیابی وجوه](/using-zcash/recovering-funds) مراجعه کنید |
| Chasqui | پروژه‌ای برای گردآوری و پالایش آمار Zcash |
| zcash-local-net | ابزارهایی برای راه‌اندازی و مدیریت نودهای Zcash‏، نمایه‌سازها و کلاینت‌های سبک جهت آزمون یکپارچه‌سازی |

## هک‌فست در رم

جایزه Zcash Community Grants که در فوریه 2026 تصویب شد، هزینه هک‌فست دوهفته‌ای Zingo Labs را در ماه مه در رم تأمین کرد. طبق نوشته پیگیری، شرکت‌کنندگان میکس‌نت Nym را در Zingolib ادغام کردند تا کیف‌های پول مبتنی بر Zingolib بتوانند از طریق Nym تراکنش‌ها را به شبکه ارسال کنند. آن‌ها همچنین در Zcash Dev Summit‏، ZKProof و Eurocrypt شرکت کردند.

## صفحه‌های مرتبط

- [Zaino](/zcash-tech/zaino): جزئیات نمایه‌ساز
- [پشته Z3](/zcash-tech/z3-stack): Zebra‏، Zaino و Zallet
- [Zcash Foundation](/zcash-organizations/zcash-foundation): نگه‌داری Zebra و همکاری با Zingo Labs در زمینه Zaino
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): تأمین مالی پروژه‌های Zingo Labs
- [بازیابی وجوه](/using-zcash/recovering-funds): ابزارهایی برای کیف‌های پول قدیمی

## منابع

- [Ironwood در Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833)‏، انجمن کامیونیتی Zcash‏، 28 ژوئیه 2026
- انتشار [Zingo 3.0.0](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324)‏، GitHub
- [Zingo Labs: Zcash به‌دست همه و برای همه](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698)‏، انجمن کامیونیتی Zcash
- [Zingo Labs هک‌فست، پیشنهاد گرنت](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602) و [Zaino Unchained](https://forum.zcashcommunity.com/t/zaino-unchained/55849)‏، انجمن کامیونیتی Zcash
