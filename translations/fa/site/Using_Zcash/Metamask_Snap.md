# راهنمای یکپارچه‌سازی MetaMask Zcash Snap

از MetaMask برای استفاده از ZEC خصوصی و محافظت‌شده استفاده کنید. Zcash Snap که ChainSafe آن را ساخته، Hacken آن را ممیزی کرده و در فهرست رسمی Snaps Directory مربوط به MetaMask قرار دارد، حساب‌های Zcash را به کیف‌پول فعلی شما اضافه می‌کند. نیازی به نرم‌افزار جداگانه Zcash ندارید.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="نحوه استفاده از ZEC در MetaMask"></iframe>
</div>

## پیش از شروع

- **MetaMask روی رایانهٔ رومیزی.** افزونه‌ای برای Chrome‏، Edge یا Firefox با [آخرین نسخه](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) که از Snaps پشتیبانی می‌کند.
- **عبارت بازیابی پشتیبان‌گیری‌شده.** Snap کلیدهای Zcash شما را از حساب MetaMask شما استخراج می‌کند.
- **اتصال پایدار.** کیف‌پول باید با شبکهٔ Zcash همگام‌سازی شود.
- **دارایی.** ETH برای مبادله با ZEC‏، یا ZEC برداشت‌شده از یک صرافی.

> **از عبارت بازیابی خود محافظت کنید.** این عبارت هم ETH و هم ZEC شما را کنترل می‌کند.

## 1. Zcash Snap را نصب کنید

1. [MetaMask Snaps Directory](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/) را باز کنید.
2. **Zcash Shielded Wallet** را پیدا کنید (که با نام **WebZjs Zcash Snap** نیز فهرست شده است)؛ منتشرشده از سوی ChainSafe.
3. روی **افزودن به MetaMask** کلیک کنید.
4. مجوزها را بررسی و تأیید کنید: **مدیریت حساب‌های Zcash** و **ذخیرهٔ داده‌ها روی دستگاه شما**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. افزودن شبکه (اختیاری)

افزودن شبکه اختیاری است. این کار جزئیات شبکه و پیوندهای کاوشگر را در اختیار MetaMask قرار می‌دهد. در MetaMask‏، گزینهٔ **افزودن شبکه** را انتخاب کنید و مقادیر زیر را وارد کنید.

**BNB Smart Chain**

| فیلد | مقدار |
| --- | --- |
| نام | BNB Smart Chain |
| نشانی RPC | `https://bsc-dataseed.binance.org` |
| شناسهٔ زنجیره | 56 |
| نماد | BNB |
| کاوشگر بلوک | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| فیلد | مقدار |
| --- | --- |
| نام | Zcash Mainnet |
| نشانی RPC | `https://zjs.zec.rocks` |
| نماد | ZEC |

`https://zjs.zec.rocks` یک سرور lightwalletd سازگار با WebZjs (gRPC-web) است که zec.rocks (@emersonian) آن را اجرا می‌کند. برای testnet‏، از `https://zjs.zec.rocks/testnet` استفاده کنید. اگر خودتان کیف‌پول وب WebZjs را میزبانی می‌کنید، این مقدار را روی `LIGHTWALLETD_PROXY` تنظیم کنید.

## 3. اتصال به کیف‌پول WebZjs

1. به [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev) بروید.
2. روی **اتصال MetaMask Snap** کلیک کنید.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. اتصال را در MetaMask تأیید کنید.
4. خلاصهٔ حساب خود را بررسی کنید؛ این خلاصه آدرس یکپارچه و آدرس شفاف شما را نشان می‌دهد.
5. پیش از استفاده از کیف‌پول، منتظر بمانید تا همگام‌سازی کامل شود.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. کیف‌پول خود را شارژ کنید

- **ETH را با ZEC مبادله کنید.** از سرویسی مانند LeoDex استفاده کنید و ZEC را به آدرس محافظت‌شدهٔ خود بفرستید.
- **از صرافی برداشت کنید.** ZEC خریداری‌شده را به آدرس محافظت‌شدهٔ WebZjs خود بفرستید.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **محافظت‌شده بمانید.** برای حفظ کامل حریم خصوصی، از آدرس محافظت‌شدهٔ خود استفاده کنید.

## 5. ارسال و دریافت ZEC

1. در WebZjs‏، گزینهٔ **انتقال موجودی** را باز کنید.
2. **آدرس محافظت‌شدهٔ گیرنده** و **مقدار** را وارد کنید.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. تراکنش را با امضای آن در MetaMask تأیید کنید.

پس از تأیید تراکنش، دارایی‌های دریافتی در WebZjs نمایش داده می‌شوند.

## 6. تأیید و عیب‌یابی

MetaMask‏، ZEC را مستقیماً فهرست نمی‌کند؛ بنابراین برای مشاهدهٔ موجودی به‌روز خود، **WebZjs** را بررسی کنید. اگر مشکلی پیش آمد:

- مطمئن شوید ChainSafe Snap رسمی را نصب کرده‌اید.
- بررسی کنید که تنظیمات شبکه درست باشند.
- بررسی کنید که قالب آدرس درست باشد.
- در صورت نیاز، با **اتصال Snap** دوباره وصل شوید.

> **نکتهٔ امنیتی.** فقط ChainSafe Snap ممیزی‌شده را نصب کنید و پیش از تأیید مجوزهایش، آن‌ها را بررسی کنید.

## 7. بررسی اجزای آدرس

1. بخش **دریافت** را باز کنید. آدرس یکپارچه به‌طور پیش‌فرض نمایش داده می‌شود.
2. آن را کپی کنید و در نوار جست‌وجوی [ZecBlock](https://zecblock.com) جای‌گذاری کنید.
3. کاوشگر همهٔ اجزای آدرس یکپارچه را فهرست می‌کند: آدرس‌های **Orchard**، **Sapling** و **شفاف**.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## دانستنی‌های مفید

- اثبات‌های محافظت‌شده ممکن است کمی زمان ببرند. WebAssembly محاسبات را در مرورگر شما انجام می‌دهد.
- بازیابی ساده است: MetaMask و Snap را نصب کنید، سپس عبارت بازیابی فعلی خود را وارد کنید.
- Snap به‌طور پیش‌فرض از ZEC محافظت‌شده استفاده می‌کند. تمرکز آن بر آدرس‌های شفاف نیست.
- برای تأیید تراکنش‌ها از [zecblock.com](https://zecblock.com) استفاده کنید.
