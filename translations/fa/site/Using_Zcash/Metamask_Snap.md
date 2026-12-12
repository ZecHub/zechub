# MetaMask Zcash Snap راهنمای یکپارچه‌سازی

از ZEC خصوصی و محافظت‌شده در داخل MetaMask استفاده کنید. Zcash Snap که توسط ChainSafe ساخته شده، توسط Hacken حسابرسی شده و در فهرست رسمی Snaps مربوط به MetaMask قرار دارد، حساب‌های Zcash را به کیف‌پول فعلی شما اضافه می‌کند. به نرم‌افزار جداگانهٔ Zcash نیازی ندارید.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="How to use ZEC on Metamask"></iframe>
</div>

## پیش از شروع

- **MetaMask روی رایانهٔ رومیزی.** افزونهٔ Chrome‏، Edge یا Firefox را با [latest version](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) نصب کنید تا Snaps پشتیبانی شود.
- **عبارت بازیابی پشتیبان‌گیری‌شده.** Snap کلیدهای Zcash شما را از حساب MetaMask استخراج می‌کند.
- **اتصال پایدار.** کیف‌پول باید با شبکهٔ Zcash همگام‌سازی شود.
- **دارایی.** ETH برای مبادله با ZEC‏، یا ZEC برداشت‌شده از یک صرافی.

> **از عبارت بازیابی خود محافظت کنید.** این عبارت هم ETH و هم ZEC شما را کنترل می‌کند.

## 1. Zcash Snap را نصب کنید

1. فهرست Snaps[MetaMask](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/) را باز کنید.
2. **کیف‌پول محافظت‌شدهٔ Zcash** را پیدا کنید (که با نام **WebZjs Zcash Snap** هم فهرست شده است)‏، منتشرشده از سوی ChainSafe.
3. روی **افزودن به MetaMask** کلیک کنید.
4. مجوزها را بررسی و تأیید کنید: **مدیریت حساب‌های Zcash** و **ذخیرهٔ داده‌ها روی دستگاه شما**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. افزودن شبکه (اختیاری)

افزودن شبکه اختیاری است. با این کار، جزئیات شبکه و پیوندهای کاوشگر برای MetaMask در دسترس قرار می‌گیرد. در MetaMask‏، گزینهٔ **افزودن شبکه** را انتخاب کنید و مقادیر زیر را وارد کنید.

**BNB Smart Chain**

| فیلد | مقدار |
| --- | --- |
| نام | BNB Smart Chain |
| نشانی RPC | `https://bsc-dataseed.binance.org` |
| شناسهٔ زنجیره | 56 |
| نماد | BNB |
| کاوشگر بلوک | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**شبکهٔ اصلی Zcash**

| فیلد | مقدار |
| --- | --- |
| نام | شبکهٔ اصلی Zcash |
| نشانی RPC | `https://zjs.zec.rocks` |
| نماد | ZEC |

`https://zjs.zec.rocks` یک سرور lightwalletd سازگار با WebZjs (gRPC-web) است که zec.rocks (@emersonian) آن را اجرا می‌کند. برای testnet‏، از `https://zjs.zec.rocks/testnet` استفاده کنید. اگر خودتان کیف‌پول وب WebZjs را میزبانی می‌کنید، این مقدار را روی `LIGHTWALLETD_PROXY` تنظیم کنید.

## 3. اتصال به کیف‌پول WebZjs

1. به [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev) بروید.
2. روی **اتصال MetaMask Snap** کلیک کنید.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. اتصال را در MetaMask تأیید کنید.
4. خلاصهٔ حساب خود را بررسی کنید؛ این خلاصه آدرس یکپارچه و آدرس شفاف شما را نشان می‌دهد.
5. پیش از استفاده از کیف‌پول، صبر کنید تا همگام‌سازی کامل شود.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. تأمین وجه کیف‌پول

- **ETH را با ZEC مبادله کنید.** از سرویسی مانند LeoDex استفاده کنید و ZEC را به آدرس محافظت‌شدهٔ خود بفرستید.
- **از یک صرافی برداشت کنید.** ZEC خریداری‌شده را به آدرس محافظت‌شدهٔ WebZjs خود بفرستید.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **محافظت‌شده بمانید.** برای حفظ کامل حریم خصوصی، از آدرس محافظت‌شدهٔ خود استفاده کنید.

## 5. ارسال و دریافت ZEC

1. در WebZjs‏، گزینهٔ **انتقال موجودی** را باز کنید.
2. **آدرس محافظت‌شدهٔ گیرنده** و **مبلغ** را وارد کنید.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. با امضای تراکنش در MetaMask‏، آن را تأیید کنید.

پس از تأیید تراکنش، وجه دریافتی در WebZjs نمایش داده می‌شود.

## 6. بررسی و عیب‌یابی

MetaMask‏، ZEC را مستقیماً فهرست نمی‌کند؛ بنابراین برای دیدن موجودی به‌روز خود، WebZjs را بررسی کنید. اگر مشکلی پیش آمد:

- مطمئن شوید ChainSafe Snap رسمی را نصب کرده‌اید.
- بررسی کنید که تنظیمات شبکه درست باشند.
- بررسی کنید که قالب آدرس درست باشد.
- در صورت نیاز، با **اتصال Snap** دوباره متصل شوید.

> **نکتهٔ امنیتی.** فقط ChainSafe Snap ممیزی‌شده را نصب کنید و پیش از تأیید مجوزهای آن، آن‌ها را بررسی کنید.

## 7. بررسی اجزای آدرس

1. بخش **دریافت** را باز کنید. آدرس یکپارچه به‌طور پیش‌فرض نمایش داده می‌شود.
2. آن را کپی کنید و در نوار جست‌وجوی [ZecBlock](https://zecblock.com) جای‌گذاری کنید.
3. کاوشگر، همهٔ اجزای آدرس یکپارچه را فهرست می‌کند: آدرس‌های **Orchard**، **Sapling** و **شفاف**.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## نکات مفید

- تولید اثبات‌های محافظت‌شده ممکن است کمی طول بکشد. WebAssembly محاسبات را در مرورگر شما انجام می‌دهد.
- بازیابی ساده است: MetaMask و Snap را نصب کنید، سپس عبارت بازیابی موجود خود را وارد کنید.
- Snap به‌طور پیش‌فرض از ZEC محافظت‌شده استفاده می‌کند. آدرس‌های شفاف محور اصلی آن نیستند.
- برای تأیید تراکنش‌ها از [zecblock.com](https://zecblock.com) استفاده کنید.
