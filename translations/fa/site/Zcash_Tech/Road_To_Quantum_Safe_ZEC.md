<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# مسیر رسیدن به ZEC خصوصیِ مقاوم در برابر کوانتوم، به زبان ساده

*از قفل‌های تازه تا خانه‌ای تازه*

> **وضعیت تا 20 دسامبر:** NU8 در 17 دسامبر 2026 روی Mainnet فعال شد (بلوک 3,685,000). Ironwood از ژوئیه 2026 فعال بوده است. Tachyon هنوز یک پیشنهاد است. کار روی راهکار پساکوانتومی ادامه دارد.

## خلاصه

- رایانه‌های کوانتومی ممکن است روزی رمزنگاری‌ای را که از دارایی‌های دیجیتال شما محافظت می‌کند، بشکنند. Zcash از هم‌اکنون به این موضوع توجه دارد.
- **انجام‌شده:** NU8، **Bonsai** (یک طرح امضای مقاوم در برابر کوانتوم) را برای ZEC شفاف معرفی کرده است. Sapling اکنون فقط برای خروج قابل استفاده است. Ironwood (استخر خصوصی جدید) امکان بازیابی وجوه را در صورت شکسته‌شدن رمزنگاری در برابر کوانتوم فراهم می‌کند.
- **گام بعدی:** افزودن حریم خصوصی پساکوانتومی به پرداخت‌های محافظت‌شده و راه‌اندازی یک استخر محافظت‌شده پساکوانتومی جدید. نقشه راه ZODL هر دو گام را پوشش می‌دهد و [ZIP 219](https://zips.z.cash/zip-0219) به استخر جدید اشاره دارد.
- **Tachyon** با هدف مقیاس‌پذیرتر کردن Zcash و فراهم‌کردن حریم خصوصی کامل پساکوانتومی طراحی شده است.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## این راهنما برای چه کسانی است

این راهنما برای دارندگان ZEC است که نام Ironwood، Tachyon، Bonsai و به‌روزرسانی‌های پساکوانتومی را شنیده‌اند، اما مطمئن نیستند این موارد چگونه با هم ارتباط دارند.

<br/>

## مسئله در یک تصویر

برای روشن‌شدن موضوع، سکه‌های خود را مانند اشیای ارزشمند در خانه‌ای در نظر بگیرید که قفل شده است (رمزنگاری منحنی بیضوی). یک رایانه کوانتومی به‌اندازه کافی قدرتمند می‌تواند این قفل‌ها را باز کند، پس باید آن‌ها را ارتقا دهیم.

مسائل اصلی عبارت‌اند از سرقت، جعل و افشای پرداخت‌های خصوصی. هرکدام جداگانه بررسی می‌شوند و به چندین به‌روزرسانی نیاز دارند.

<br/>

## وضعیت کنونی

### ZEC شفاف: Bonsai (فعال)

NU8 نوع تازه‌ای از آدرس شفاف را معرفی کرد. سکه‌هایی که به این آدرس‌ها فرستاده می‌شوند، با **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274))، یک طرح امضای مبتنی بر هش، محافظت می‌شوند. استفاده از Bonsai اختیاری است. آدرس‌های قدیمی همچنان کار می‌کنند؛ فقط اگر سکه‌های خود را به آدرس Bonsai منتقل کنید و کیف‌پول شما از آن پشتیبانی کند، از محافظت بیشتری برخوردار می‌شوید. برای اطلاعات بیشتر، اطلاعیه [Zcash Foundation را ببینید](https://forum.zcashcommunity.com/t/60258).

### Sapling: فقط برای خروج (فعال)

پس از NU8 دیگر نمی‌توانید سکه‌های جدیدی به استخر Sapling اضافه کنید، اما همچنان می‌توانید سکه‌های Sapling موجود را خرج و برداشت کنید ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood: استخر قابل‌بازیابی (فعال)

Ironwood چهارمین استخر محافظت‌شده Zcash است و از طریق یک پروتکل بازیابی، در صورت شکسته‌شدن رمزنگاری در برابر کوانتوم، امکان بازیابی وجوه را فراهم می‌کند ([ZIP 2005](https://zips.z.cash/zip-2005)). اساساً، این یک نسخه پشتیبان امن است.

دو نکته از ZIP 2005:
- Ironwood به‌تنهایی پروتکل را در برابر کوانتوم امن نمی‌کند. این فقط یکی از گام‌ها در آن مسیر است.
- مشخصات هنوز بسیار کلی هستند و شماری از تصمیم‌های طراحی هنوز نهایی نشده‌اند.

با این روش نمی‌توانید وجوه خود را از Sprout، Sapling یا Orchard پس بگیرید. برنامه این است که آن‌ها را به Ironwood منتقل کنید.

<br/>

## گام‌های بعدی

### سه مرحله

ZODL این گذار را به‌صورت مجموعه‌ای از ارتقاهای شبکه شرح می‌دهد ([Zcash: گذار به امنیت پساکوانتومی](https://forum.zcashcommunity.com/t/59915)):

1. **مقاوم‌سازی.** افزودن امضاهای پساکوانتومی به تراکنش‌های شفاف، کنارگذاشتن استخرهای محافظت‌شده قدیمی و آماده‌شدن برای ارتقاهای بعدی. NU8 بخشی از این مرحله است ([ZIP 280](https://zips.z.cash/zip-0280)).
2. **حریم خصوصی.** رمزنگاری پساکوانتومی برای تراکنش‌های محافظت‌شده جدید.
3. **پروتکل محافظت‌شده پساکوانتومی.** راه‌اندازی یک استخر محافظت‌شده جدید که امنیت و حریم خصوصی در کانون آن قرار دارند. [ZIP 219](https://zips.z.cash/zip-0219) از Ironwood و سپس Tachyon به‌عنوان گام‌هایی در این مسیر نام می‌برد.

جزئیات و زمان‌بندی هنوز مشخص نشده‌اند، بنابراین در این مرحله تاریخی اعلام نشده است.

### جایگاه Tachyon

Tachyon (تیم Sean Bowe) بر مقیاس‌پذیرتر کردن Zcash متمرکز است. این کار با کاهش اندازه تراکنش‌ها به میزان 100 برابر و جلوگیری از نیاز اعتبارسنج‌ها به مدیریت وضعیتی که پیوسته بزرگ‌تر می‌شود، انجام می‌شود. حریم خصوصی کامل پساکوانتومی نیز یکی دیگر از مزایای آن است ([پروژه Tachyon](https://tachyon.z.cash/)). همچنین روش تازه‌ای برای همگام‌سازی کیف‌پول‌ها با بلاک‌چین معرفی می‌کند (همگام‌سازی پنهان؛ [Sean Bowe را ببینید](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)). اطلاعات بیشتر درباره جنبه مقیاس‌پذیری در صفحه [پروژه Tachyon موجود است](/zcash-tech/project-tachyon).

<br/>

## کارهایی که باید انجام دهید

1. اگر در استخر Sapling سکه دارید، آن‌ها را با استفاده از ابزار مهاجرت کیف‌پول به Ironwood منتقل کنید. بهتر است این کار را به‌مرور و در بخش‌های کوچک انجام دهید، زیرا انتقال همه‌چیز به‌طور هم‌زمان ممکن است اطلاعات بیشتری را آشکار کند.
2. صبر کنید تا کیف‌پول شما از قابلیت‌های لازم برای سکه‌های شفاف پشتیبانی کند. پیش از هر تغییری، همیشه سازگاری کیف‌پول خود را بررسی کنید.

<br/>

## اشتباهات رایج

- **«NU8 همه ZEC خصوصی را در برابر کوانتوم امن کرده است.»** NU8 فقط بخش شفاف را پوشش می‌دهد. بخش محافظت‌شده بعداً بررسی خواهد شد.
- **«Ironwood و Tachyon یک چیز هستند.»** Ironwood از ژوئیه 2026 فعال بوده است. Tachyon پیشنهادی جداگانه درباره مقیاس‌پذیری است.
- **«قابل‌بازیابی بودن یعنی امن بودن در برابر کوانتوم.»** این فقط یعنی می‌توانید وجوه خود را بازیابی کنید. ZIP 2005 روشن می‌کند که Ironwood به‌تنهایی کافی نیست.
- **«باید همین حالا همه‌چیز را منتقل کنم.»** لازم نیست عجله کنید یا همه وجوه خود را یک‌باره منتقل کنید. می‌توانید به خرج‌کردن سکه‌های قدیمی خود ادامه دهید و هر زمان خواستید، با ابزارهای کیف‌پولتان آن‌ها را منتقل کنید.

<br/>

## واژه‌نامه

| اصطلاح | معنی به زبان ساده |
|---|---|
| Post-quantum | طوری ساخته‌شده که حتی در برابر رایانه‌های کوانتومی هم امن بماند |
| Bonsai | امضایی مبتنی بر هش که از آدرس‌های شفاف جدید محافظت می‌کند (ZIP 274) |
| Ironwood | جدیدترین استخر محافظت‌شده، با noteهایی که پس از شکسته‌شدن رمزنگاری در برابر کوانتوم قابل‌بازیابی هستند (ZIP 2005) |
| Sapling | یک استخر محافظت‌شده قدیمی‌تر که اکنون فقط برای خروج قابل استفاده است |
| Tachyon | طرحی پیشنهادی برای مقیاس‌پذیری Zcash که در کنار آن، حریم خصوصی پساکوانتومی را هم فراهم می‌کند |
| Oblivious synchronization | روش تازه‌ای برای همگام‌سازی کیف‌پول‌ها با زنجیره که Tachyon از آن استفاده می‌کند |
| Recovery protocol | پروتکلی برای آینده که امکان بازگرداندن وجوه از noteهای Ironwood را پس از شکسته‌شدن رمزنگاری در برابر کوانتوم فراهم می‌کند |

<br/>

## منابع

- [ZIP 2005: Ironwood قابلیت بازیابی کوانتومی](https://zips.z.cash/zip-2005)
- [ZIP 219: غیرفعال‌کردن افزودن ارزش جدید به استخر ارزش زنجیره Sapling](https://zips.z.cash/zip-0219)
- [ZIP 280: استقرار ارتقای شبکه NU8](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai، یک طرح امضای شفاف پساکوانتومی](https://zips.z.cash/zip-0274)
- [Zcash انجمن کامیونیتی: گذار Zcash به امنیت پساکوانتومی (ZODL، 4 دسامبر 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash انجمن کامیونیتی: NU8 فعال شد (Zcash Foundation، 17 دسامبر 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash انجمن کامیونیتی: مهندسی پشت Ironwood و فراتر از آن (17 دسامبر 2026)](https://forum.zcashcommunity.com/t/60255)
- [پروژه Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon، مقیاس‌پذیر کردن Zcash با همگام‌سازی پنهان (2 آوریل 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## صفحه‌های مرتبط

- [NU8، به زبان ساده](/zcash-tech/nu8)
- [Bonsai، به زبان ساده](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [پروژه Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [آیا Zcash پساکوانتومی است؟](/zcash-tech/is-zcash-post-quantum)
- [امنیت پساکوانتومی](/zcash-tech/post-quantum-security)

_نوشته [Olly Okeev](https://x.com/OllyOkeev) برای ZecHub._
