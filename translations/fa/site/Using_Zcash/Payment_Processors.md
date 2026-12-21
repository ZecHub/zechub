<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ویرایش صفحه"/>
</a>

# پردازشگرهای Zcash Payment

هشت روش برای پذیرش ZEC به‌عنوان فروشنده، در مقایسه‌ای کنار هم. هرکدام در **29 ژوئیه 2026** با وب‌سایت و API خود ارائه‌دهنده بررسی شده‌اند. پشتیبانی از کوین‌های حریم خصوصی مرتب تغییر می‌کند، پس پیش از یکپارچه‌سازی، اطلاعات را در وب‌سایت ارائه‌دهنده تأیید کنید.

## کدام را انتخاب کنید

برای بیشترین حریم خصوصی و کنترل، از **BTCPay Server**، یک **CipherPay** خودمیزبان یا **Zcash Payment Service** استفاده کنید، اگر می‌توانید کمی کد به وب‌سایت خود اضافه کنید. هر سه محافظت‌شده و متن‌باز هستند و هیچ‌کدام وجوه شما را نگه نمی‌دارند.

برای دریافت پرداخت در فروشگاه به‌جای فضای آنلاین، از **Flexa** استفاده کنید.

برای درگاه میزبانی‌شده‌ای که پرداخت‌های شفاف در آن پذیرفتنی است، از **NOWPayments** استفاده کنید. **Plisio** پرداخت‌ها را تعلیق کرده است (اعلان تاریخ‌دار را در بخش آن در پایین ببینید)‏، پس فعلاً آن را انتخاب نکنید.

یک نکته را دوباره یادآوری می‌کنیم: پردازشگری که فقط پرداخت‌های شفاف را پشتیبانی می‌کند، مبلغ و آدرس هر پرداخت را روی بلاک‌چین منتشر می‌کند. همچنین، در هر پردازشگر غیرامانی میزبانی‌شده، کلید مشاهده‌تان را در اختیار شرکت می‌گذارید؛ بنابراین شرکت می‌تواند پرداخت‌هایتان را ببیند، هرچند نمی‌تواند آن‌ها را خرج کند. تنها راه اجتناب از این وضعیت، میزبانی روی سرور خودتان است.

**هشدار درباره سرویس ZGo‏، 29 ژوئیه 2026.** پشت‌صحنه ZGo در api.zgo.cash هنگام بررسی این صفحه، در تمام endpointها پاسخ HTTP 503 برمی‌گرداند. پروژه رها نشده و گرداننده آن این ماه در کامیونیتی فعال بوده است، اما پیش از اتکا به آن، مطمئن شوید سرویس در حال اجراست.

## مقایسه گزینه‌ها

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### نحوه خواندن کارت‌ها

- **امانت‌داری** نشان می‌دهد پردازشگر وجوه ZEC شما را نگه می‌دارد یا نه. غیرامانی یعنی وجوه به کیف‌پولی می‌روند که کنترلش در اختیار شماست.
- **ZEC محافظت‌شده** نشان می‌دهد می‌توانید پرداخت را به استخر محافظت‌شده دریافت کنید یا نه. فقط شفاف یعنی مبلغ و آدرس‌ها روی بلاک‌چین عمومی هستند.
- **میزبانی روی سرور خودتان** نشان می‌دهد می‌توانید نرم‌افزار را خودتان، بدون واسطه شرکت، اجرا کنید یا نه.
- **کارمزد فروشنده** شامل کارمزدهای شبکه Zcash نمی‌شود؛ در هر حالت، کسی آن‌ها را می‌پردازد.

هرجا ارائه‌دهنده اطلاعاتی را منتشر نکرده باشد، در بخش مربوط به آن «اعلام نشده» یا «مستند نشده» آمده است، نه حدس. این عبارت‌ها به معنای «ندارد» نیستند.

## [CipherPay](https://www.cipherpay.app)

*پذیرش Zcash در چند دقیقه، غیرامانی، بدون داده از خریدار و بدون واسطه.*

شما یک کلید فقط‌خواندنی در اختیار CipherPay می‌گذارید، بنابراین پرداخت‌ها مستقیم به کیف‌پول خودتان می‌روند و سرویس هرگز وجوه را نگه نمی‌دارد. برای هر فاکتور، از آدرسی تازه استفاده می‌کند.

فقط Orchard. از Sapling یا پشتیبانی شفاف خبری نیست، با وجود اینکه فایل README مخزن به Sapling اشاره می‌کند.

هزینه آن 1% از هر پرداخت است و اگر خودتان اجرا کنید، کاملاً رایگان است. تمام نرم‌افزار متن‌باز است و به‌صورت فایل باینری Rust با SQLite یا تصویر Docker ارائه می‌شود. نیازی به KYC نیست و خریداران هم به حساب کاربری نیاز ندارند.

یکپارچه‌سازی‌ها شامل Shopify‏، WooCommerce‏، یک REST API‏، پرداخت میزبانی‌شده، پیوندهای پرداخت و QR حضوری هستند.

دو نکته را در نظر بگیرید. این سرویس در فوریه 2026 راه‌اندازی شده و حسابرسی امنیتی منتشرشده‌ای ندارد. همچنین، در نسخه میزبانی‌شده، گرداننده کلید مشاهده شما را نگه می‌دارد و می‌تواند پرداخت‌هایتان را ببیند. میزبانی روی سرور خودتان این مسئله را برطرف می‌کند. پرداخت‌های محافظت‌شده نهایی هستند، پس برای بازپرداخت باید خریدار آدرسی در اختیارتان بگذارد.

**آخرین تأیید:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server یک پردازشگر پرداخت رمزارزی متن‌باز و خودمیزبان است.*

از نظر امانت‌داری، قوی‌ترین گزینه است. پشت‌صحنه کیف‌پول آن فقط‌خواندنی است و seed یا کلید مخفی نگه نمی‌دارد، بنابراین حتی اگر سرور به خطر بیفتد، نمی‌تواند پول شما را خرج کند.

فقط محافظت‌شده است و Sapling‏، Orchard و آدرس‌های یکپارچه را پوشش می‌دهد. هیچ گزینه جایگزین شفافی ندارد، پس روی آن حساب نکنید.

برای نصب آن به فورک btcpay-zcash Docker در شاخه feat/zec و یک کلید مشاهده صادرشده از کیف‌پولی مانند Zkool یا Zingo نیاز دارید. به‌طور پیش‌فرض به یک lightwalletd راه‌دور وصل می‌شود؛ یا می‌توانید خودتان Zebra و lightwalletd را اجرا کنید.

یک محدودیت را باید بدانید: این افزونه برای همه فروشگاه‌های یک نمونه، از یک کیف‌پول Zcash استفاده می‌کند، پس آن را روی سرور اشتراکی اجرا نکنید. کار روی کیف‌های پول جداگانه برای هر فروشگاه در جریان است.

خود نرم‌افزار کارمزدی ندارد. شما کارمزدهای شبکه Zcash و هزینه میزبانی را می‌پردازید.

**آخرین تأیید:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*یک پردازشگر Zcash payment رایگان و خودمیزبان برای فروشندگان آنلاین که به‌صورت کانتینر Docker اجرا می‌شود یا در قالب crate Rust در نرم‌افزار جای می‌گیرد.*

پردازشگری رایگان و متن‌باز (MIT) که Andrew Arnott ساخته است؛ او هم‌اکنون از آن برای پرداخت‌های واقعی در اپ خودش استفاده می‌کند.

این پردازشگر فقط یک کلید مشاهده ورودی (UIVK) نگه می‌دارد. می‌تواند ورود پرداخت‌ها را ببیند، اما قادر به خرج‌کردن آن‌ها نیست؛ بنابراین حتی اگر سرور به خطر بیفتد، نمی‌تواند وجوه شما را جابه‌جا کند. کلید روی سرور خودتان می‌ماند، پس هیچ شرکتی پرداخت‌هایتان را نمی‌بیند.

برای هر پرداخت، یک آدرس یکپارچه تازه با گیرنده‌های Sapling و Orchard و بدون گیرنده شفاف ایجاد می‌شود. پرداخت‌ها مستقیم به کیف‌پول خودتان می‌روند.

کارمزدی در کار نیست، به حساب کاربری یا پرداخت براساس میزان استفاده هم نیازی ندارید. شما کارمزدهای شبکه Zcash و هزینه میزبانی را می‌پردازید.

این سرویس فقط خودمیزبان است: یک کانتینر Docker یا یک crate Rust در اپی که هم‌اکنون اجرا می‌کنید. زنجیره را از سرور lightwalletd دلخواه شما می‌خواند، پس به فول‌نود نیاز ندارید.

راه‌اندازی آن به کدنویسی نیاز دارد، نه افزونه. وب‌سایت شما هنگام پرداخت، آدرس پرداخت و کد QR را از سرویس می‌گیرد و سرویس با وب‌هوک‌های امضاشده به وب‌سایت اطلاع می‌دهد که پول رسیده است. برای backendهای JavaScript و TypeScript یک کلاینت npm وجود دارد و می‌توانید از فروشگاه آزمایشی متن‌باز [demo store](https://github.com/nerdcash/zcash-payment-demo-store) الگو بگیرید. افزونه‌ای برای Shopify یا WooCommerce وجود ندارد، بنابراین باید به کد وب‌سایت خود دسترسی داشته باشید یا از توسعه‌دهنده‌ای کمک بگیرید که به آن دسترسی دارد.

نکاتی برای سنجیدن. این سرویس جدید است: مخزن آن در ژوئن 2026 آغاز به کار کرده، نسخه کلاینت npm آن 0.1 است، هنوز هیچ نسخه‌ای با برچسب منتشر نشده و حسابرسی امنیتی منتشرشده‌ای هم ندارد. API آن سیستم ورود جداگانه‌ای ندارد، پس آن را در شبکه‌ای خصوصی نگه دارید و هرگز در معرض اینترنت قرار ندهید. همچنین، مثل هر پرداخت محافظت‌شده دیگری، برای بازپرداخت باید خریدار آدرسی در اختیارتان بگذارد.

**آخرین تأیید:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo یک بستر پرداخت الکترونیکی است که پرداخت را بدون دخالت شخص ثالث، مستقیماً از مشتری به شما می‌رساند.*

یک صندوق فروشگاهی که در مرورگر اجرا می‌کنید و لپ‌تاپ، تبلت یا تلفن را به محل پرداخت تبدیل می‌کند. افزونه WooCommerce و REST API هم دارد. Vergara Technologies آن را ساخته و Zcash Community Grants هزینه آن را تأمین کرده است؛ از جمله برای انتقال از zcashd به Zebra.

وجوه مستقیم از مشتری به کیف‌پول شما می‌روند و هیچ واسطه‌ای در کار نیست.

محافظت‌شده است و Sapling و Orchard را از طریق آدرس‌های یکپارچه پوشش می‌دهد؛ همچنین از ZIP 321 پیروی می‌کند. هیچ منبع فعلی نمی‌گوید که آدرس‌های شفاف را پشتیبانی می‌کند، بنابراین این صفحه دیگر چنین ادعایی نمی‌کند.

در عمل نمی‌توانید آن را خودتان میزبانی کنید. ZGo زیرساخت Zcash را برایتان اجرا می‌کند و راهنمای استقرار منتشر نکرده است. کد منبع در سرور Git خود نگه‌دارنده عمومی است، اما نسخه GitLab که معمولاً پیدا می‌شود، آینه‌ای قدیمی از سال 2022 است.

این سرویس رایگان هم نیست. ZGo نشست‌های پیش‌پرداخت می‌فروشد و برای WooCommerce به نشست Pro نیاز دارید، اما صفحه قیمت‌گذاری در حال حاضر در دسترس نیست، بنابراین در اینجا رقمی ذکر نمی‌شود.

**آخرین تأیید:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa یک شبکه پرداخت است که به مشتریان امکان می‌دهد دارایی‌های دیجیتال، از جمله Zcash‏، را در فروشگاه‌های حضوری از کیف‌پولی تحت امانت خودشان خرج کنند.*

Flexa درگاه پرداخت نیست، پس جایگزین مبادله‌ای برای گزینه‌های دیگر اینجا محسوب نمی‌شود. مشتری کیف‌پولی سازگار با Flexa مانند Zodl را باز می‌کند، کدی یک‌بارمصرف نشان می‌دهد و فروشگاه آن را اسکن می‌کند. فاکتور ZEC یا افزونه تجارت الکترونیکی در کار نیست.

مشتری تا لحظه پرداخت، کوین‌های خودش را نگه می‌دارد. شما به‌عنوان فروشنده هرگز ZEC دریافت نمی‌کنید. Flexa با شما به ارزی که انتخاب کرده‌اید تسویه می‌کند، پس رسیدگی به بخش رمزارزی بر عهده آن است.

اعلان خود Flexa می‌گوید در یکپارچه‌سازی Zcash‏، پرداخت با ZEC محافظت‌شده انجام می‌شود. نوع آدرسی که Flexa به آن پرداخت می‌کند، در هیچ‌جا منتشر نشده است.

کارمزد هر پرداخت 1% است و تبدیل و امانت‌داری هم بدون هزینه اضافی ارائه می‌شوند.

این سرویس در ایالات متحده و از ژوئیه 2026 در 37 کشور و قلمرو SEPA فعال است. مشخص نشده که آیا می‌توان به‌طور مشخص ZEC را در اروپا خرج کرد یا نه.

**آخرین تأیید:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments یک درگاه پرداخت رمزارزی است که به فروشندگان امکان می‌دهد به‌سادگی Zcash payments و کمک‌های مالی دریافت کنند.*

از پرداخت محافظت‌شده پشتیبانی نمی‌کند. مستندات آن می‌گویند برای Zcash یک آدرس شفاف تنظیم کنید و ZEC تنها کوینی است که به‌طور مشخص به همین شکل به آن اشاره می‌شود. تمام پرداخت‌هایی که دریافت می‌کنید روی بلاک‌چین عمومی هستند.

به‌طور پیش‌فرض غیرامانی است. در پرسش‌های متداول آن آمده که وجوه را ذخیره نمی‌کنند و هرگز کلیدهای خصوصی را نگه نمی‌دارند. موجودی امانی اختیاری هم وجود دارد، پس اگر می‌خواهید مطمئن شوید، تنظیمات حسابتان را بررسی کنید.

کارمزد پرداخت مستقیم 0.5% است و برای پرداخت چندارزی، با نرخ ثابت یا با گزینه «پرداخت کارمزد توسط کاربر»، 1% به‌علاوه کارمزدهای شبکه دریافت می‌شود.

در سراسر جهان، جز جاهایی که قانون آن را ممنوع کرده، در دسترس است. برای شروع پذیرش رمزارز به KYC نیاز ندارید؛ فقط برای برداشت پول فیات به آن نیاز دارید.

**آخرین تأیید:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio یک درگاه پرداخت رمزارزی است که پشتیبانی از Zcash را در فهرست خود آورده است. پردازش پرداخت فعلاً تعلیق شده؛ اعلان تاریخ‌دار بالا را ببینید.*

> **پرداخت‌ها تعلیق شده‌اند — بررسی‌شده در 12 نوامبر 2026.** صفحه Plisio[homepage](https://plisio.net/) می‌گوید پرداخت‌های ورودی و خروجی تا زمان انجام کارهای بازیابی موقتاً تعلیق شده‌اند. پیش از ارسال وجه، از ارائه‌دهنده پیگیری کنید. صفحه مربوط به Zcash در حال حاضر پاسخ 404 می‌دهد؛ این به‌تنهایی ثابت نمی‌کند که ZEC از فهرست حذف شده است. جزئیات کارمزد، امانت‌داری و پشتیبانی از آدرس که در پایین آمده‌اند، آخرین بار در 29 ژوئیه 2026 بررسی شده‌اند و دوباره تأیید نشده‌اند.

آن را امانی در نظر بگیرید. تبلیغات Plisio این سرویس را غیرامانی می‌خوانند، اما صفحات راهنمای خودش از موجودی‌های نگهداری‌شده روی پلتفرم، ذخیره‌سازی سرد و فرایند برداشت می‌گویند. ادعای غیرامانی بودن تأیید نشد.

Plisio هرگز مشخص نمی‌کند از کدام نوع آدرس Zcash استفاده می‌کند، پس تا وقتی خلاف آن تأیید نشده، آن را شفاف فرض کنید.

کیف‌پول رایگان است، درگاه و API کارمزد 0.5% دارند و White Label کارمزد 1.5% دارد. White Label تغییر برند سرویس میزبانی‌شده آن‌هاست، نه میزبانی روی سرور خودتان.

برای دریافت پرداخت به KYC نیاز ندارید و فهرستی از کشورهای محدودشده منتشر نشده است.

**آخرین تأیید:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay یک بستر پرداخت رمزارزی است که از Zcash payments پشتیبانی می‌کند.*

Binance پرداخت‌های ZEC را که از آدرس‌های محافظت‌شده فرستاده شده‌اند، رد می‌کند. همین ردکردن دلیل ایجاد آدرس‌های TEX بود.

این سرویس کاملاً امانی است. پرداخت‌ها به‌صورت off-chain میان کیف‌های پول Binance Pay جابه‌جا می‌شوند و به یک حساب تأییدشده Binance نیاز دارید.

انتقال میان کیف‌های پول رایگان است، برداشت فروشندگان 0.8% کارمزد دارد که سقف آن 5 USD است و فروشندگان Mini Program کارمزد 1% می‌پردازند.

پیش از اتکا به این سرویس، دسترس‌پذیری آن را در محل زندگی‌تان بررسی کنید. Binance Pay در بعضی کشورها و صنایع ارائه نمی‌شود، ZEC از سال 2023 برای کاربران فرانسه، اسپانیا، ایتالیا و لهستان از فهرست حذف شده و ارائه سرویس در منطقه اقتصادی اروپا تحت تأثیر MiCA مختل شده است.

**آخرین تأیید:** 2026-07-29

## دیگر ZEC را نمی‌پذیرند

هر دو گزینه قبلاً در این صفحه فهرست شده بودند. فهرست زنده ارزهای هر ارائه‌دهنده در 29 ژوئیه 2026 بررسی شد و Zcash از فهرست هر دو حذف شده است.

**CoinPayments**، ZEC را در فهرست کوین‌های v2‏، فهرست قدیمی یا API زنده ارزهای خود ندارد و مقاله Zcash آن اکنون به صفحه اصلی هدایت می‌شود.

**CoinGate**، ZEC را در صفحه ارزهای پشتیبانی‌شده یا API عمومی خود فهرست نکرده است. حذف آن اعلام نشده، پس دلیل و تاریخ آن نامشخص است.

اگر هرکدام دوباره Zcash را پذیرفتند، آن را با تاریخ تأیید تازه دوباره اضافه کنید.

## به‌روز نگه‌داشتن این صفحه

پشتیبانی از کوین‌های حریم خصوصی مرتب تغییر می‌کند، پس دقت این صفحه به آخرین بررسی آن بستگی دارد. هنگام بازبینی:

1. فهرست ارزها یا API خود ارائه‌دهنده را بررسی کنید. فهرست‌های شخص ثالث برای هر دو پردازشگری که در بالا حذف شده‌اند، به‌روز نبودند.
2. بررسی کنید کدام نوع آدرس Zcash پشتیبانی می‌شود. «پشتیبانی از Zcash» معمولاً یعنی فقط آدرس‌های شفاف.
3. تاریخ تأیید را در جدول و بخش مربوط به آن ارائه‌دهنده به‌روز کنید.
