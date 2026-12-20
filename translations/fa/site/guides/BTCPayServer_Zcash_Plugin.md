<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# BTCPay Server با پشتیبانی از Zcash: راهنمای کامل نصب و یکپارچه‌سازی

BTCPay Server به یک فروشنده امکان می‌دهد فاکتور ایجاد کند و ZEC را مستقیماً در کیف‌پولی که کنترلش را در اختیار دارد بپذیرد. افزونهٔ Zcash هر فروشگاه را از طریق یک کلید مشاهده به یک حساب دریافت مجزا متصل می‌کند، بنابراین سرور پرداخت می‌تواند پرداخت‌ها را بدون نگهداری کلیدهای لازم برای خرج‌کردن آن‌ها تشخیص دهد.

این راهنما **افزونهٔ Zcash نسخهٔ 2.0.0** را پوشش می‌دهد که در **30 November 2026** منتشر شده است، و استقرار رسمی Docker را نیز در بر می‌گیرد. نسخهٔ 2.0 چندین کیف‌پول فروشگاه، یک بک‌اند Zkool GraphQL و اعلان‌های mempool را اضافه می‌کند. حداقل نسخهٔ اعلام‌شدهٔ BTCPay Server‏، **2.3.7** است. [یادداشت‌های انتشار](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) و [نیازمندی‌های افزونه](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs) را ببینید.

> آیا هم‌اکنون با یک افزونهٔ قدیمی‌تر ZEC می‌پذیرید؟ پیش از تغییر افزونه یا سرویس کیف‌پول، [ارتقای یک فروشگاه موجود](#upgrading-an-existing-store) را بخوانید. کیف‌پول سراسری قدیمی به‌طور خودکار به کیف‌های پول مستقل فروشگاه تبدیل نمی‌شود.

<a id="table-of-contents"></a>

## محتوا

- [حریم خصوصی و کنترل وجوه](#privacy-and-control-of-funds)
- [نصب BTCPay Server با Zcash](#installing-btcpay-server-with-zcash)
- [انتخاب اتصال lightwalletd](#choosing-a-lightwalletd-connection)
- [اتصال کیف‌پول فروشگاه](#connecting-a-store-wallet)
- [ارتقای یک فروشگاه موجود](#upgrading-an-existing-store)
- [آزمایش یک پرداخت](#testing-a-payment)
- [اتصال وب‌سایت شما](#connecting-your-website)
- [میزبانی در خانه](#hosting-at-home)
- [مستندات](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## حریم خصوصی و کنترل وجوه (Zcash payment)

یک پرداخت کاملاً محافظت‌شدهٔ Zcash (Zcash payment)‏، فرستنده، گیرنده و مقدار منتقل‌شده را از ناظران عمومی بلاک‌چین پنهان می‌کند. تراکنش همچنان در بلاک‌چین وجود دارد و اطلاعاتی مانند کارمزد آن عمومی باقی می‌ماند. پرداختی که شامل یک آدرس شفاف است، اطلاعات سمت شفاف را آشکار می‌کند. [کالبدشناسی یک تراکنش Zcash](https://zodl.com/anatomy-of-zcash/) را ببینید.

محافظت‌شدن اطلاعاتی را که مشتری به یک فروشگاه می‌دهد حذف نمی‌کند. فروشنده همچنان جزئیات سفارش و پرداخت را می‌داند؛ سرور پرداخت و هر سرویسی که ترافیک وب آن را مدیریت می‌کند نیز دید خود را دارند. از سوابق مشتریان و همچنین داده‌های پرداخت محافظت کنید.

<a id="how-btcpay-server-works"></a>

در افزونهٔ 2.0‏، مسیر پرداخت چنین است:

1. وب‌سایت شما از BTCPay Server درخواست می‌کند یک فاکتور ایجاد کند.
2. افزونه از حساب Zkool فقط‌مشاهدهٔ فروشگاه یک آدرس دریافت درخواست می‌کند.
3. Zkool داده‌های Zcash ارائه‌شده توسط یک سرویس عمومی یا خودمیزبان `lightwalletd` را اسکن می‌کند.
4. BTCPay پرداخت را پیگیری می‌کند و فاکتور را مطابق تنظیمات تأیید آن به‌روزرسانی می‌کند.
5. وب‌سایت شما یک اعلان دریافت می‌کند یا فاکتور را از طریق API بررسی می‌کند.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

کیف‌پول خرج‌کردن و عبارت بازیابی آن را از سرور جدا نگه دارید. فقط **Unified Full Viewing Key (UFVK)** را به BTCPay وارد کنید. یک کلید مشاهده اطلاعات کیف‌پول را آشکار می‌کند، اما نمی‌تواند خرج‌کردن را مجاز کند. با این حال حساس است: هر کسی که آن را به‌دست آورد می‌تواند فعالیتی را که پوشش می‌دهد بررسی کند.

هر فروشگاه به حساب Zcash متمایز خود نیاز دارد. چندین فروشگاه می‌توانند سرویس Zkool میزبان را به اشتراک بگذارند، اما مدیر میزبان می‌تواند اطلاعات پرداخت آن‌ها را ببیند. این جداسازی میان حساب‌های فروشگاه درون یک سرویس مشترک است، نه پنهان‌کاری از گردانندهٔ سرور. [README افزونه](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) این چیدمان را شرح می‌دهد.

نگه‌داشتن کلیدهای خرج‌کننده خارج از سرور، از خرج‌شدن وجوه موجود با یک کلید مشاهدهٔ سرقت‌شده جلوگیری می‌کند. این کار یک صفحهٔ پرداخت به‌خطر‌افتاده را بی‌ضرر نمی‌کند: مهاجمی که وب‌سایت را کنترل می‌کند می‌تواند آدرسی را که به مشتریان آینده نشان داده می‌شود جایگزین کند.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## نصب BTCPay Server با Zcash

### آماده‌سازی میزبان

از یک میزبان پشتیبانی‌شدهٔ Linux‏، دسترسی پوسته با دسترسی مدیریتی، یک دامنه و فضای ذخیره‌سازی پایدار برای پایگاه‌داده و داده‌های کیف‌پول BTCPay استفاده کنید. از نسخهٔ فعلی BTCPay که با افزونه سازگار است استفاده کنید. برای راه‌اندازی عمومی HTTPS در زیر، دامنه را به میزبان اشاره دهید و الزامات پورت و فایروال BTCPay را دنبال کنید. برای پیش‌نیازهای سیستم‌عامل و نصب Docker‏، [دستورالعمل‌های رسمی استقرار Docker](https://docs.btcpayserver.org/Docker/installation/) را دنبال کنید.

پیکربندی پیش‌فرض Zcash از یک سرویس عمومی `lightwalletd` استفاده می‌کند و یک نود کامل Zcash را دانلود نمی‌کند. اجرای نود Zebra خودتان به حافظه و فضای دیسک بسیار بیشتری نیاز دارد؛ هنگام اندازه‌گذاری آن میزبان، از [نیازمندی‌های فعلی Zebra](https://zebra.zfnd.org/user/requirements.html) استفاده کنید.

### نصب یک سرور جدید

موارد زیر را در پوستهٔ مدیریتی توصیف‌شده در دستورالعمل‌های Docker BTCPay اجرا کنید. `btcpay.example.com` را با دامنهٔ خود جایگزین کنید:

```bash
mkdir -p ~/BTCPayServer
cd ~/BTCPayServer
git clone https://github.com/btcpayserver/btcpayserver-docker
cd btcpayserver-docker

export BTCPAY_HOST="btcpay.example.com"
export NBITCOIN_NETWORK="mainnet"
export BTCPAYGEN_CRYPTO1="zec"
export BTCPAYGEN_LIGHTNING="none"
export BTCPAYGEN_REVERSEPROXY="nginx"

. ./btcpay-setup.sh -i
```

این نمونه ZEC را فعال می‌کند. برای پذیرش Bitcoin نیز، پیش از اجرای راه‌اندازی `export BTCPAYGEN_CRYPTO2="btc"` را اجرا کنید و برای نود اضافی منابع در نظر بگیرید. در یک نصب موجود، ارزهای فعال و تنظیمات دیگر آن را حفظ کنید؛ ZEC را در یک جایگاه استفاده‌نشدهٔ `BTCPAYGEN_CRYPTO` اضافه کنید.

از **مخزن رسمی `btcpayserver/btcpayserver-docker`** استفاده کنید. بخش فعلی [Zcash آن](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)‏، Zkool GraphQL را اجرا می‌کند. دستورالعمل‌های قدیمی‌تر که از شاخهٔ `feat/zec` فورک `btcpay-zcash` استفاده می‌کنند، بک‌اند کیف‌پول پیشین را شرح می‌دهند.

آدرس HTTPS خود را باز کنید و نخستین حساب را فوراً ثبت کنید؛ این حساب مدیر سرور می‌شود. یک فروشگاه ایجاد کنید، سپس **Plugins → Plugin Directory** را باز کرده و **Zcash** را نصب کنید. تأیید کنید بستهٔ انتخاب‌شده **2.0.0** است، همان‌طور که در [ورودی فهرست افزونه‌ها](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin) آمده است، و هنگام درخواست BTCPay را راه‌اندازی مجدد کنید. نتیجه را در **Plugins → Installed Plugins** بررسی کنید.

### بررسی سرویس کیف‌پول

بخش فعلی Docker این تنظیمات BTCPay را فراهم می‌کند:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

نقطهٔ پایانی GraphQL یک سرویس مدیریت کیف‌پول است، نه یک نقطهٔ پایانی عمومی پرداخت. بخش پیش‌فرض دسترسی بدون احراز هویت درون شبکهٔ Docker را مجاز می‌کند و پورت 8000 را روی میزبان منتشر نمی‌کند. دسترسی را به سرویس‌های مورداعتماد محدود نگه دارید. از یک پایگاه‌دادهٔ دریافت اختصاصی استفاده کنید؛ سرویس کیف‌پول خرج‌کردن را متصل نکنید.

برای یک سرویس Zkool با مدیریت جداگانه و احراز هویت JWT‏، افزونه از `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN` پشتیبانی می‌کند. اتصال را محافظت کنید و انقضای توکن را چنان‌که در [مرجع پیکربندی](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) شرح داده شده است مدیریت کنید.

## انتخاب اتصال lightwalletd

### استفاده از سرویس عمومی پیش‌فرض

بخش استاندارد `zcash`‏، Zkool را با `--lwd-url https://zec.rocks:443` راه‌اندازی می‌کند. بخش اضافی لازم نیست. در دسترس‌بودن و همگام‌سازی به آن سرویس و نیز میزبان خود شما وابسته است.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### اتصال به سرویس دیگر

پیش از سفارشی‌سازی، بخش فعلی Zcash را کپی کنید:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

در `zcash-external.custom.yml`‏، URL بلافاصله پس از `--lwd-url` را به نقطهٔ پایانی `lightwalletd` انتخابی خود تغییر دهید. سرویس Zkool‏، volumeها و تنظیمات GraphQL BTCPay را در فایل نگه دارید. برای اتصال از طریق یک شبکهٔ عمومی از TLS استفاده کنید.

برای یک استقرار که در غیر این صورت سفارشی نشده است، آن را با این دستور انتخاب کنید:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

اگر هم‌اکنون از بخش‌های اختیاری دیگر استفاده می‌کنید، آن‌ها را در فهرست‌های جداشده با نقطه‌ویرگول حفظ کنید و انتخاب‌های متضاد Zcash را حذف کنید. ورودی `.env` با نام `ZCASH_LIGHTWALLETD`‏، نقطهٔ پایانی را در بخش فعلی تغییر نمی‌دهد.

<a id="running-your-own-zcash-full-node"></a>

### اجرای نود خودتان

استقرار رسمی همچنین شامل یک [بخش فول‌نود Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) است که شامل Zebra‏، `lightwalletd` و Zkool می‌شود. پیش از فعال‌سازی، imageهای فعلی، نیازمندی‌های منابع و پیکربندی آن را بررسی کنید. در پیکربندی بدون بخش‌های اختیاری دیگر، آن را با این دستور انتخاب کنید:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

انتخاب‌های بخش نامرتبط را در یک میزبان موجود حفظ کنید. پیش از پذیرش پرداخت‌ها، منتظر بمانید تا هم نود و هم کیف‌پول دریافت همگام شوند. رابط‌های RPC نود، `lightwalletd` و مدیریت کیف‌پول را خصوصی نگه دارید؛ اتصال محلی همراه آن رمزگذاری نشده است. اگر `lightwalletd` را فراتر از شبکهٔ میزبان مورداعتماد در معرض دید قرار می‌دهید، [راهنمای تولیدی آن](https://github.com/zcash/lightwalletd#production-usage) را دنبال کنید.

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## اتصال کیف‌پول فروشگاه

1. در کیف‌پول خرج‌کردن خود، یک حساب دریافت متمایز برای این فروشگاه ایجاد کرده و اطلاعات بازیابی آن را پشتیبان‌گیری کنید. از کیف‌پولی استفاده کنید که بتواند یک **UFVK** برای آن حساب صادر کند.
2. فروشگاه درست را در BTCPay انتخاب کنید، سپس **Wallets → ZEC** را باز کنید. واردکردن کلید به مجوز تغییر فروشگاه نیاز دارد.
3. UFVK را جای‌گذاری کنید. یک UFVK در mainnet با `uview1` آغاز می‌شود. عبارت بازیابی، کلید خرج‌کننده، آدرس معمولی پرداخت یا کلید مشاهدهٔ مستقل قدیمی Sapling را وارد نکنید.
4. اگر **Birth Height** را وارد می‌کنید، از ارتفاع بلوکی در اولین فعالیت حساب یا پیش از آن استفاده کنید. برای یک حساب تازه‌ساخته‌شده، ارتفاع زنجیره را پیش از دریافت نخستین پرداخت آن ثبت کنید. برای یک حساب موجود، از birthday اصلی یا ارتفاعی پیشین‌تر استفاده کنید تا پرداخت‌های قبلی در اسکن گنجانده شوند.
5. برای واردکردن کلید، **Add account** را کلیک کنید. پس از نمایش حساب دریافت، **Enabled** را انتخاب کنید، سیاست تأیید را برگزینید و **Save** را کلیک کنید. پیش از صدور فاکتور برای مشتری، منتظر همگام‌سازی بمانید.

برای نمونه، در Zkool‏، حساب فروشگاه را باز کنید، از منوی حساب **Backup** را انتخاب کنید و در صفحهٔ **Viewing Keys**، **Full** را انتخاب کنید. کلید مشاهدهٔ کامل یکپارچه را کپی کنید، نه کلید فقط‌ورودی را. [دستورالعمل‌های صدور کلید Zkool](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys) را ببینید.

افزونه بررسی می‌کند که حساب دریافت به این فروشگاه تعلق دارد و کلیدهای دریافت هم‌پوشان که پیش‌تر در جای دیگری تخصیص یافته‌اند رد می‌کند. برای فروشگاه‌های مستقل از حساب‌های متمایز استفاده کنید. [پیاده‌سازی راه‌اندازی کیف‌پول](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs) را ببینید.

نسخهٔ 2.0 می‌تواند پرداخت‌ها را پیش از استخراج‌شدن تشخیص دهد. تنظیمات ZEC آن شامل گزینهٔ **Zero Confirmation**، گزینه‌های پرداخت تأییدشده و آستانهٔ تأیید سفارشی است. برای راه‌اندازی‌ای که منتظر استخراج می‌ماند، **At Least One** یا آستانه‌ای بالاتر را انتخاب کنید. تسویهٔ بدون تأیید یعنی پذیرش یک پرداخت پیش از گنجانده‌شدن در یک بلوک؛ آن را فقط زمانی فعال کنید که با سیاست انجام سفارش شما سازگار است.

## ارتقای یک فروشگاه موجود

[یادداشت‌های انتشار 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) به گردانندگان موجود دستور می‌دهد پرداخت‌های ZEC را غیرفعال کنند، اجازه دهند فاکتورهای موجود منقضی شوند و به یک کیف‌پول و کلید مشاهدهٔ جدید تغییر دهند. [مستندات مهاجرت](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) نصب‌های قدیمی `walletd` را از فروشگاه‌هایی که از قبل از Zkool استفاده می‌کنند متمایز می‌کند.

برای یک نصب قدیمی:

1. ایجاد فاکتورهای جدید ZEC را متوقف کنید. اجازه دهید فاکتورهای باز تکمیل یا منقضی شوند و پرداخت‌های آن‌ها را تطبیق دهید.
2. از پایگاه‌دادهٔ PostgreSQL BTCPay و داده‌های کیف‌پول متناظر آن با هم پشتیبان‌گیری کنید. کیف‌پول قدیمی و پشتیبان کلید خرج‌کنندهٔ آن را برای پرداخت‌های دیرهنگام در دسترس نگه دارید. ارتقا را روی یک نسخهٔ بازیابی‌شده آزمایش کنید.
3. افزونه را به **2.0.0** به‌روزرسانی کنید و `btcpay-update.sh` را در استقرار رسمی Docker اجرا کنید تا بخش کیف‌پول جدید را دریافت کنید. اگر از بخش سفارشی استفاده می‌کنید، آن پیکربندی را نیز به‌روزرسانی کنید.
4. یک حساب دریافت تازه ایجاد کنید. اگر از یک فروشگاه BTCPay موجود دوباره استفاده می‌کنید، پیش از واردکردن UFVK جدید در **Wallets → ZEC**، پیکربندی قدیمی ZEC آن را مطابق شرح زیر پاک کنید.
5. یک فاکتور جدید را آزمایش کنید، سپس برای سفارش‌های پرداخت‌نشده فاکتور جایگزین صادر کرده و پرداخت ZEC را دوباره باز کنید.

برای استفادهٔ مجدد از فروشگاهی که هنوز پیکربندی قدیمی ZEC را دارد، عملیات مستندسازی‌شدهٔ Greenfield‏، `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN` است. پس از تکمیل آماده‌سازی‌های تغییر، از آن استفاده کنید و سپس کلید جدید را وارد کنید. این کار تنظیم روش پرداخت فروشگاه را حذف می‌کند و در عین حال تاریخچهٔ فاکتورها را حفظ می‌کند. این یک اقدام مهاجرت است، نه یک مرحلهٔ معمول نصب.

پرداختی که به آدرس قدیمی ارسال شود همچنان به کیف‌پول قبلی می‌رسد. آن را در همان‌جا تطبیق دهید؛ ارتقای افزونه آدرس‌های قدیمی را تغییرمسیر نمی‌دهد و وجوه را منتقل نمی‌کند.

برای فروشگاه‌هایی که از قبل از بک‌اند پیش‌انتشار Zkool استفاده می‌کنند، دستورالعمل‌های جداگانهٔ README را دنبال کنید: پایگاه‌دادهٔ دریافت و هویت فروشگاه/حساب را حفظ کنید. واردکردن‌های تأییدشده می‌توانند آدرس‌های خود را حفظ کنند، در حالی که شماره و برچسب قدیمی حساب به‌تنهایی برای اثبات واردشدن حساب به‌صورت فقط‌مشاهده کافی نیست. اگر بازگردانی انجام می‌دهید، پایگاه‌داده، داده‌های کیف‌پول و افزونهٔ متناظر را با هم بازیابی کنید.

<a id="test-your-zec-payment-flow"></a>

## آزمایش یک پرداخت

یک فاکتور کوچک در **ZEC** ایجاد کنید و آن را از کیف‌پولی دیگر بپردازید. مقدار و آدرس، پرداخت نمایش‌داده‌شده در کیف‌پول دریافت و وضعیت نهایی فاکتور BTCPay را بررسی کنید.

با یک سیاست پرداخت تأییدشده، فاکتور معمولاً هنگام تشخیص پرداخت از **New** به **Processing** و سپس با رسیدن به آستانهٔ تأیید لازم به **Settled** منتقل می‌شود. انیمیشن بصری پرداخت جایگزین بررسی وضعیت فاکتور نیست. اگر تسویهٔ بدون تأیید فعال باشد، **Settled** به‌خودی‌خود گنجانده‌شدن در یک بلوک را اثبات نمی‌کند.

پیش از اتصال سفارش‌های مشتری، همچنین بررسی کنید یکپارچه‌سازی شما با فاکتور منقضی‌شده، پرداخت جزئی و اعلان‌های تکراری چگونه برخورد می‌کند. سفارش را با فاکتور آن مطابقت دهید و پیش از انجام سفارش، استثناهای پرداخت را بررسی کنید. [مستندات فاکتور BTCPay](https://docs.btcpayserver.org/Users/invoices/) را ببینید.

<a id="integrating-btcpay-server-with-your-website"></a>

## اتصال وب‌سایت شما

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### API Greenfield

یک کلید API با محدودهٔ فروشگاه ایجاد کنید که بتواند فاکتورها را ایجاد و مشاهده کند. آن را در بک‌اند خود نگه دارید. آن را در JavaScript مرورگر یا صفحهٔ عمومی قرار ندهید. فقط زمانی مجوزهای دیگر را اضافه کنید که یکپارچه‌سازی به آن‌ها نیاز دارد.

<a id="example-creating-an-invoice-via-api"></a>

یک درخواست فاکتور را به این نشانی ارسال کنید:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

برای نمونه:

```json
{
  "amount": "0.01",
  "currency": "ZEC",
  "metadata": {
    "orderId": "order-123"
  },
  "checkout": {
    "paymentMethods": ["ZEC-CHAIN"]
  }
}
```

`ZEC-CHAIN` شناسهٔ روش پرداخت افزونه است. پاسخ شامل **`id`** و **`checkoutLink`** است. شناسهٔ فاکتور را کنار سفارش ذخیره کنید و مشتری را به آن پیوند پرداخت بفرستید. برای هر سفارش جدید یک فاکتور جدید ایجاد کنید؛ از یک فاکتور تکمیل‌شده یا منقضی‌شده به‌عنوان دکمهٔ پرداخت دائمی استفاده نکنید. [API Greenfield](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice) را ببینید.

<a id="setting-up-a-webhook-optional"></a>

### اعلان‌های پرداخت

یک webhook در تنظیمات فروشگاه اضافه کنید تا بک‌اند شما رویدادهای فاکتور را دریافت کند. یک یکپارچه‌سازی polling قابل‌اعتماد نیز می‌تواند وضعیت فاکتور را از طریق API بخواند.

برای یکپارچه‌سازی webhook:

- سرآیند `BTCPay-Sig` را با استفاده از secret webhook و `HMAC-SHA256` بدنهٔ اصلی درخواست تأیید کنید.
- تحویل‌های تکراری را بدون انجام‌دادن دوبارهٔ یک سفارش مدیریت کنید.
- از `InvoiceSettled` استفاده کنید و پیش از انجام سفارش، فاکتور، سفارش موردانتظار، مقدار، ارز و استثناهای پرداخت را تأیید کنید. یک رویداد تشخیص به‌تنهایی کافی نیست.
- پردازش پرداخت را مستقل از تغییرمسیر مرورگر نگه دارید؛ مشتری ممکن است صفحهٔ پرداخت را ببندد.

[راهنمای یکپارچه‌سازی Greenfield](https://docs.btcpayserver.org/Developers/api/) رویدادهای فاکتور و مدیریت webhook را پوشش می‌دهد.

<a id="cms-integration"></a>

### WooCommerce

از یکپارچه‌سازی نگهداری‌شدهٔ **BTCPay Server برای WooCommerce V2** استفاده کنید. در WordPress‏، **WooCommerce → Settings → BTCPay Settings** را باز کنید و راهنمای اتصال آن را دنبال کنید. جریان مجوز، کلید API و webhook موردنیاز یکپارچه‌سازی را ایجاد می‌کند. سپس gateway را در **WooCommerce → Settings → Payments** فعال کنید.

ZEC را در فروشگاه BTCPay متصل فعال کنید، سپس یک سفارش آزمایشی ثبت کرده و تأیید کنید که پرداخت، وضعیت سفارش WooCommerce را مطابق انتظار تغییر می‌دهد. [راهنمای رسمی WooCommerce V2](https://docs.btcpayserver.org/WooCommerce/) را دنبال کنید.

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### دکمه‌ها و فروشگاه‌های ساده

برای یک وب‌سایت ثابت یا صفحهٔ کمک مالی، از **Pay Button** تولیدشدهٔ BTCPay یا برنامهٔ **Point of Sale** استفاده کنید. این‌ها برای پرداخت‌ها فاکتور ایجاد می‌کنند. برای یک دکمه، **Plugins → Pay Button** را باز کنید، طبق دستور ایجاد فاکتور عمومی را برای فروشگاه فعال کنید و فرم تولیدشده را کپی کنید. دکمه یا پیوند برنامه را با فعال‌بودن ZEC در فروشگاه آزمایش کنید.

یک پیوند معمولی `/i/{invoiceId}` به یک فاکتور تعلق دارد. می‌توان آن را برای همان پرداخت به آن مشتری فرستاد، اما پرداخت قابل‌استفادهٔ مجدد برای هر بازدیدکننده نیست. [Payment Button](https://docs.btcpayserver.org/Apps/#payment-button) و [Point of Sale](https://docs.btcpayserver.org/Apps/#point-of-sale-app) را ببینید.

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## میزبانی در خانه

BTCPay می‌تواند روی یک سرور خانگی اجرا شود، اگر هنگام پرداخت مشتریان در دسترس بماند. یک Tunnel Cloudflare می‌تواند رابط وب را بدون port forwarding ورودی قابل‌دسترسی کند. برای استقراری که با پشتهٔ Docker سازگار است، [دستورالعمل‌های Tunnel Cloudflare BTCPay](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) را دنبال کنید.

برای یک tunnel با مدیریت دستی، `cloudflared tunnel login` یک گواهی حساب ایجاد می‌کند؛ `cloudflared tunnel create` فایل اعتبارنامهٔ `<UUID>.json` tunnel را ایجاد می‌کند. از مسیر واقعی همان فایل در پیکربندی استفاده کنید و مسیر DNS را صراحتاً ایجاد کنید. این‌ها اعتبارنامه‌ها و مراحل متفاوتی هستند؛ Cloudflareراهنمای tunnel محلی [](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/) را ببینید.

Cloudflare به واسطه‌ای برای ترافیک HTTPS وب‌سایت تبدیل می‌شود. یک tunnel می‌تواند آدرس مبدأ را از بازدیدکنندگان عادی پنهان کند، اما پرداخت را برای Cloudflare ناشناس نمی‌کند. رابط وب BTCPay را از طریق tunnel در معرض دید قرار دهید، نه نقطهٔ پایانی Zkool GraphQL یا RPC نود را.

<a id="conclusion"></a>
<a id="resources"></a>

## مستندات

- [انتشار افزونهٔ Zcash 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [پیکربندی و مهاجرت افزونه](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [استقرار رسمی Docker BTCPay](https://github.com/btcpayserver/btcpayserver-docker)
- [بخش فعلی Zcash Docker](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [مرجع API Greenfield](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [پشتیبان‌گیری و بازیابی BTCPay](https://docs.btcpayserver.org/Docker/backup-restore/)
