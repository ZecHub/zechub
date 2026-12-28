<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ویرایش صفحه"/>
</a>

# راهنمای یکپارچه‌سازی MetaMask Zcash Snap

> MetaMask از افزونه مرورگر، ZEC محافظت‌شده نگه دارید و ارسال کنید؛ با استفاده از ChainSafe's Zcash Snap و کیف‌پول وب WebZjs.

## خلاصه

* ChainSafe Zcash Snap‏، ZEC محافظت‌شده را به MetaMask در رایانه رومیزی (Chrome‏، Edge‏، Firefox) اضافه می‌کند. به نرم‌افزار جداگانه Zcash نیازی نیست.
* کلیدهای Zcash شما از عبارت بازیابی MetaMask شما مشتق می‌شوند. اکنون همان عبارت از ETH و ZEC شما محافظت می‌کند.
* ZEC را از طریق کیف‌پول WebZjs در webzjs.red.dev مدیریت می‌کنید، نه در فهرست دارایی‌های خود MetaMask.
* حساب شما یک آدرس یکپارچه دریافت می‌کند؛ بنابراین فرستندگان در خصوصی‌ترین استخری که پشتیبانی می‌کنند، به شما پرداخت می‌کنند.
* با مبادله (برای نمونه ETH به ZEC) یا برداشت ZEC از صرافی به آدرس محافظت‌شده‌تان، آن را شارژ کنید.
* بازیابی: MetaMask و Snap را دوباره نصب کنید، سپس عبارت بازیابی فعلی‌تان را وارد کنید.

## توضیح اصلی

MetaMask Snap افزونه‌ای کوچک و ایزوله است که یک بلاک‌چین جدید به MetaMask اضافه می‌کند. Zcash Snap که ChainSafe آن را ساخته و Hacken آن را ممیزی کرده است، به MetaMask امکان می‌دهد کلیدهای Zcash را از عبارت بازیابی فعلی‌تان مشتق کند و تراکنش‌های Zcash را امضا کند.

MetaMask به‌تنهایی موجودی ZEC را نشان نمی‌دهد. در عوض، کیف‌پول وب WebZjs به Snap متصل می‌شود، از طریق سرور lightwalletd با شبکه Zcash همگام‌سازی می‌کند و آدرس‌ها و موجودی شما را نشان می‌دهد. اثبات‌های محافظت‌شده با WebAssembly در مرورگرتان محاسبه می‌شوند؛ به همین دلیل ارسال ممکن است کمی زمان ببرد.

مراحل زیر نصب Snap‏، اتصال WebZjs‏، شارژ کیف‌پول، ارسال و دریافت، و بررسی اجزای آدرس یکپارچه‌تان را پوشش می‌دهند.

## راهنمای کامل

برای راهنمای گام‌به‌گام و توضیح تصویری، این راهنمای [**YouTube**](https://www.youtube.com/watch?v=UJh9Ilkohdw) را تماشا کنید: 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="How to use ZEC on MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMask اکنون از **Zcash محافظت‌شده (ZEC)** از طریق **ChainSafe-developed Zcash Snap** پشتیبانی می‌کند و به شما امکان می‌دهد دارایی‌های خصوصی ZEC را مستقیماً در کیف‌پول مرورگرتان ارسال، دریافت و مدیریت کنید. این مورد که توسط **Hacken** ممیزی شده و در **فهرست رسمی Snaps MetaMask** قرار دارد، به **نرم‌افزار جداگانه Zcash نیازی ندارد** و فقط به MetaMask و Snap نیاز دارد.

---

## **پیش‌نیازها**


> [**MetaMask Extension**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (فقط رایانه رومیزی) - Chrome‏، Edge یا Firefox.
> حساب MetaMask - عبارت بازیابی ایمن شده باشد؛ Snap کلیدهای Zcash را از آن مشتق می‌کند.  
> اتصال پایدار به اینترنت - برای همگام‌سازی با شبکه Zcash.  
> موجودی - ETH برای مبادله با ZEC یا ZEC از صرافی.

> **نکته:** از عبارت بازیابی MetaMask محافظت کنید؛ این عبارت هم ETH و هم ZEC را کنترل می‌کند.

---

## **1. نصب Zcash Snap**

1. به [**فهرست Snaps MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) بروید.  
2. عبارت [**«Zcash WebZjs Wallet»**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) یا [**«WebZjs Zcash Snap»**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) را جست‌وجو کنید.  
3. روی **Install/Add to MetaMask** کلیک کنید.
4. مجوزهایی مانند موارد زیر را تأیید کنید:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. نیازی به افزودن شبکه نیست**

لازم نیست شبکه Zcash را در MetaMask اضافه کنید. فرم **Add Network** در MetaMask فقط نشانی‌های RPC سازگار با اتریوم (EVM) را می‌پذیرد و برای هرکدام شناسه زنجیره را بررسی می‌کند. Zcash هیچ‌کدام را ندارد؛ بنابراین سرور Zcash با پیام «Could not fetch chain ID. Is your RPC URL correct?» رد می‌شود. Snap و کیف‌پول WebZjs خودشان به Zcash متصل می‌شوند.

کیف‌پول WebZjs از طریق `https://zjs.zec.rocks/mainnet`‏، به Zcash دسترسی پیدا می‌کند؛ این یک سرور lightwalletd سازگار با WebZjs (gRPC-web) است که توسط [zec.rocks](https://zec.rocks) (@emersonian) راه‌اندازی شده است. برای testnet‏، از `https://zjs.zec.rocks/testnet` استفاده کنید. اگر خودتان کیف‌پول وب WebZjs را اجرا می‌کنید، این مقداری است که باید برای `LIGHTWALLETD_PROXY` تنظیم کنید.

---

## **3. اتصال به کیف‌پول WebZjs**

1. به [webzjs.red.dev](https://webzjs.red.dev)‏، وب‌سایت کیف‌پولی که برای این Snap در فهرست Snaps MetaMask ثبت شده است، بروید. وب‌سایت قدیمی webzjs.chainsafe.dev درخواست Snap متفاوتی می‌کند که MetaMask از نصب آن خودداری می‌کند («The snap is not on the allowlist»).  
2. روی **اتصال MetaMask Snap** کلیک کنید.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. اتصال را تأیید کنید.  
4. خلاصه حساب Zcash خود را ببینید که شامل موارد زیر است:
   - آدرس‌های یکپارچه و آدرس شفاف

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. صبر کنید تا همگام‌سازی کامل شود.




---

## **4. شارژ کیف‌پول**

> **مبادله ETH -> ZEC** - از سرویس‌هایی مانند **LeoDex** استفاده کنید و دارایی را به آدرس محافظت‌شده‌تان بفرستید.  
> **برداشت از صرافی** - ZEC خریداری‌شده را به آدرس محافظت‌شده WebZjs خود برداشت کنید.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => برای **حریم خصوصی کامل** از آدرس‌های محافظت‌شده (z) استفاده کنید.

---

## **5. ارسال / دریافت ZEC**

1. در **WebZjs**، به بخش **Transfer Balance** بروید.  
2. این موارد را وارد کنید:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. تراکنش را در MetaMask تأیید کنید (تراکنش را امضا کنید).  
5. پس از تأیید، دارایی‌های دریافتی در WebZjs نمایش داده می‌شوند.

---

## **6. بررسی / عیب‌یابی**

> برای دیدن موجودی‌های به‌روز، **WebZjs** را بررسی کنید (**MetaMask‏، ZEC را مستقیماً فهرست نکرده است**).  
> اگر مشکلی پیش آمد:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **نکته امنیتی:** فقط **Zcash WebZjs Wallet Snap ممیزی‌شده** را از فهرست Snaps MetaMask نصب کنید؛ پیش از تأیید، مجوزها را بررسی کنید.

---

## **7. بررسی اجزای آدرس**

1. به بخش **دریافت** بروید؛ آدرس یکپارچه شما به‌طور پیش‌فرض نمایش داده می‌شود.  
2. آدرس یکپارچه را کپی کنید و به [Zcash Block Explorer](https://mainnet.zcashexplorer.app/) بروید.  
3. آدرس یکپارچه را در نوار جست‌وجو جای‌گذاری کنید.  
4. اکنون همه اجزای آدرس یکپارچه را می‌بینید که شامل موارد زیر هستند:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **نکات بیشتر**

> از [**آخرین نسخه MetaMask**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) استفاده کنید؛ نسخه عمومی از Snaps پشتیبانی می‌کند.  
> اثبات‌های محافظت‌شده ممکن است زمان‌بر باشند؛ WebAssembly محاسبات را در مرورگر انجام می‌دهد.  
> بازیابی ساده است؛ MetaMask و Snap را نصب کنید، سپس عبارت بازیابی فعلی‌تان را وارد کنید.  
> Snap به‌طور پیش‌فرض از **ZEC محافظت‌شده** استفاده می‌کند؛ تمرکز آن **روی آدرس‌های شفاف نیست**.  
> برای تأیید تراکنش‌ها از [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) استفاده کنید.
