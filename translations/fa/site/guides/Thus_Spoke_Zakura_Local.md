<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Thus Spoke Zakura (THS) — توسعه محلی Regtest

Thus Spoke Zakura (`ths`) یک محیط موقت Zcash **Regtest** است که Zakura‏، lightwalletd و داشبوردی متصل به کیف‌پول را اجرا می‌کند. این سریع‌ترین راه برای آزمایش کیف‌های پول، برنامه‌ها و رفتار پروتکل (از جمله NU7) روی دستگاه خودتان است.

**v0.5.0** (25 November 2026) زمان‌اجرای بومی را به گزینه پیش‌فرض تبدیل می‌کند و کنترل‌های انعطاف‌پذیر استخراج، ارتفاع فعال‌سازی قابل‌پیکربندی NU7‏، ابزارهای جدید CLI و یکپارچه‌سازی آزمایش Node.js را اضافه می‌کند.

> **هشدار**: فقط برای Regtest. سکه‌های آزمایشی ارزشی ندارند و کلیدهای توسعه عمومی هستند. هرگز وجه واقعی را به آدرسی که این محیط ایجاد کرده است ارسال نکنید.

---

## شروع سریع

در macOS 12+ یا Linux با glibc 2.35+ (Intel یا ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

راه‌اندازی ممکن است چند دقیقه طول بکشد. وقتی `ths` آماده‌بودن نمونه را اعلام کرد، داشبورد باز می‌شود. هنگام استفاده، ترمینال را باز نگه دارید.

حساب 1 با 5 Ironwood ZEC آغاز می‌شود. برای تأمین موجودی حساب‌های دیگر و ارسال پرداخت‌ها از داشبورد یا CLI استفاده کنید.

---

## کنترل‌های استخراج

v0.5.0 چند روش برای کنترل تولید بلوک اضافه می‌کند:

| حالت | دستور | کاربرد |
|------|---------|----------|
| دستی | پیش‌فرض یا `--no-auto-mine` | کنترل دقیق زمان تولید بلوک‌ها |
| بازه ثابت | `ths start --block-time <SECONDS>` | شبیه‌سازی زمان‌بندی منظم بلوک‌ها |
| با تحریک Mempool | `ths start --mine-on-mempool` | استخراج به‌محض ظاهرشدن یک تراکنش |
| غیرفعال‌کردن استخراج خودکار | `--no-auto-mine` | کنترل کاملاً دستی |

نمونه‌ای برای بازه بلوک 10 ثانیه‌ای:

```bash
ths start --block-time 10
```

---

## فعال‌سازی قابل‌پیکربندی NU7

می‌توانید ارتفاع بلوکی را که NU7 در آن فعال می‌شود انتخاب کنید:

```bash
ths start --nu7-height 100
```

ارتفاع انتخاب‌شده در صفحه Network داشبورد نمایش داده می‌شود. این قابلیت برای آزمایش کیف‌پول و رفتار پروتکل، هم پیش از فعال‌سازی NU7 و هم پس از آن، روی یک زنجیره خصوصی مفید است.

---

## پرس‌وجوهای RPC

مستقیماً از نود Zakura پرس‌وجو کنید:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (یا `--env`) آدرس‌های API محلی، RPC Zakura و lightwalletd را برای نمونه در حال اجرا چاپ می‌کند.

---

## دیگر دستورهای مفید CLI

- `ths completions` — تولید تکمیل خودکار برای پوسته
- `ths wallet send --to-address <ADDRESS>` — ارسال به یک آدرس خارجی
- `ths wallet quote` — دریافت قیمت پرداخت
- `ths reorg --depth 3` / `ths rollback --depth 3` — آزمایش بازسازمان‌دهی‌های زنجیره

---

## آزمایش Node.js

بسته `@zcashlabs/thsjs` (که از کد منبع در دسترس است) به شما امکان می‌دهد شبکه‌های THS مجزا را از آزمایش‌های Node.js راه‌اندازی و متوقف کنید. این قابلیت برای آزمایش‌های یکپارچه‌سازی خودکاری مفید است که به یک زنجیره Regtest تمیز نیاز دارند.

برای جزئیات استفاده، مخزن را ببینید: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## جایگزین Docker

زمان‌اجرای بومی در v0.5.0 گزینه پیش‌فرض است. برای استفاده از Docker به‌جای آن:

```bash
ths start --docker
```

---

## مرتبط

- [Zakura نود](/zcash-tech/zakura-node)
- [Thus Spoke Zakura روی Akash](/guides/thus-spoke-zakura-akash) (استقرار ابری)
- [Zcash RPC نود و نمایه‌سازی](/guides/zcash-node-rpc-and-indexing)
- کتاب و مستندات رسمی: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- وب‌سایت: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
