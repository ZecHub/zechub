<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ویرایش صفحه"/>
</a>

# پردازشگرهای Zcash Payment

هشت روش برای پذیرش ZEC به‌عنوان یک فروشنده، در مقایسه‌ای کنار هم. هر مورد در **29 ژوئیه 2026** با وب‌سایت و API خود ارائه‌دهنده بررسی شده است. پشتیبانی از کوین‌های حریم خصوصی اغلب تغییر می‌کند، پس پیش از یکپارچه‌سازی، آن را در وب‌سایت ارائه‌دهنده تأیید کنید.

## کدام را انتخاب کنید

برای بیشترین حریم خصوصی و کنترل، اگر بتوانید کمی کد به وب‌سایتتان اضافه کنید، از **BTCPay Server**، یک **CipherPay** خودمیزبان یا **Zcash Payment Service** استفاده کنید. هر سه محافظت‌شده و متن‌باز هستند و هیچ وجهی را برای شما نگه نمی‌دارند.

برای دریافت پرداخت در یک فروشگاه به‌جای اینترنت، از **Flexa** استفاده کنید.

برای یک درگاه میزبانی‌شده که پرداخت‌های شفاف در آن پذیرفتنی است، از **NOWPayments** استفاده کنید. **Plisio** پرداخت‌ها را تعلیق کرده است (اطلاعیه تاریخ‌دار در مدخل آن در پایین را ببینید)، پس فعلاً آن را انتخاب نکنید.

یک نکته را باید دوباره گفت: پردازشگری که فقط پرداخت شفاف دارد، مبلغ و آدرس هر پرداخت را روی بلاک‌چین منتشر می‌کند. همچنین، در هر پردازشگر میزبانی‌شده غیرامانی، شما کلید مشاهده‌تان را در اختیار شرکت می‌گذارید؛ بنابراین شرکت می‌تواند پرداخت‌هایتان را ببیند، هرچند نمی‌تواند آن‌ها را خرج کند. خودمیزبانی تنها راه جلوگیری از این کار است.

**هشدار سرویس ZGo، 29 ژوئیه 2026.** بک‌اند ZGo در api.zgo.cash هنگام بررسی این صفحه در همه endpointها پاسخ HTTP 503 برمی‌گرداند. پروژه رها نشده و گرداننده آن این ماه در کامیونیتی فعال بوده است، اما پیش از اتکا به آن، فعال بودن سرویس را تأیید کنید.

## مقایسه گزینه‌ها

[[پردازشگرها:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### نحوه خواندن کارت‌ها

- **امانی بودن** مشخص می‌کند که پردازشگر کیف‌پول ZEC شما را نگه می‌دارد یا نه. غیرامانی یعنی وجه به کیف‌پولی می‌رود که کنترلش با شماست.
- **ZEC محافظت‌شده** یعنی آیا می‌توانید پرداخت را به استخر محافظت‌شده دریافت کنید یا نه. فقط شفاف یعنی مبلغ و آدرس‌ها روی بلاک‌چین عمومی هستند.
- **میزبانی شخصی** مشخص می‌کند که آیا می‌توانید نرم‌افزار را خودتان و بدون واسطه یک شرکت اجرا کنید.
- **کارمزد فروشنده** شامل کارمزدهای شبکه Zcash نمی‌شود؛ در هر حالت، کسی آن‌ها را می‌پردازد.

اگر ارائه‌دهنده‌ای اطلاعاتی را منتشر نکرده باشد، در مدخل آن «اعلام نشده» یا «مستند نشده» نوشته شده، نه اینکه حدس زده باشیم. این با «ندارد» یکی نیست.

## [CipherPay](https://www.cipherpay.app)

*پذیرش Zcash در چند دقیقه، غیرامانی، بدون اطلاعات خریدار، بدون واسطه.*

شما یک کلید فقط‌خواندنی به CipherPay می‌دهید، بنابراین پرداخت‌ها مستقیماً به کیف‌پول خودتان می‌روند و آن هیچ‌وقت وجهی نگه نمی‌دارد. برای هر صورتحساب از یک آدرس تازه استفاده می‌کند.

فقط Orchard. Sapling یا پشتیبانی شفاف وجود ندارد، با اینکه فایل README مخزن به Sapling اشاره می‌کند.

هزینه آن برای هر پرداخت 1% است و اگر خودتان آن را اجرا کنید کاملاً رایگان است. همه‌چیز متن‌باز است؛ به‌صورت یک فایل دودویی Rust با SQLite یا یک تصویر Docker. احراز هویت مشتری لازم نیست و خریداران هم به حساب کاربری نیاز ندارند.

یکپارچه‌سازی‌ها شامل Shopify، WooCommerce، یک REST API، پرداخت میزبانی‌شده، پیوندهای پرداخت و QR حضوری می‌شوند.

دو نکته را در نظر بگیرید. این سرویس در فوریه 2026 راه‌اندازی شده و حسابرسی امنیتی منتشرشده‌ای ندارد. همچنین در سطح میزبانی‌شده، گرداننده کلید مشاهده شما را نگه می‌دارد و می‌تواند پرداخت‌هایتان را ببیند. میزبانی شخصی این مشکل را برطرف می‌کند. پرداخت‌های محافظت‌شده نیز نهایی هستند، بنابراین برای بازپرداخت، خریدار باید آدرسی در اختیارتان بگذارد.

**آخرین تأیید:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server یک پردازشگر پرداخت رمزارزی متن‌باز و خودمیزبان است.*

بهترین گزینه از نظر امانی بودن. بک‌اند کیف‌پول آن فقط‌خواندنی است و هیچ عبارت بازیابی یا کلید مخفی‌ای نگه نمی‌دارد، پس حتی اگر سرور به خطر بیفتد هم نمی‌تواند پول شما را خرج کند.

فقط محافظت‌شده، با پشتیبانی از Sapling، Orchard و آدرس‌های یکپارچه. گزینه شفاف وجود ندارد، پس روی آن حساب نکنید.

برای نصب آن به فورک btcpay-zcash Docker در شاخه feat/zec و یک کلید مشاهده صادرشده از کیف‌پولی مانند Zkool یا Zingo نیاز دارید. به‌طور پیش‌فرض، با یک lightwalletd راه‌دور ارتباط می‌گیرد؛ یا می‌توانید Zebra و lightwalletd را خودتان اجرا کنید.

یک محدودیت را در نظر داشته باشید: این افزونه برای همه فروشگاه‌های یک نمونه از یک کیف‌پول Zcash استفاده می‌کند، پس آن را روی سرور اشتراکی اجرا نکنید. روی کیف‌پول‌های جداگانه برای هر فروشگاه کار می‌شود.

خود نرم‌افزار کارمزدی ندارد. شما کارمزدهای شبکه Zcash و هزینه میزبانی را می‌پردازید.

**آخرین تأیید:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*یک پردازشگر Zcash payment رایگان و خودمیزبان برای فروشندگان آنلاین، که به‌شکل یک کانتینر Docker اجرا می‌شود یا به‌صورت یک crate از Rust در برنامه جاسازی می‌شود.*

یک پردازشگر رایگان و متن‌باز (MIT) که Andrew Arnott ساخته است؛ او پیش‌تر در برنامه خودش از آن برای پرداخت‌های واقعی استفاده می‌کند.

این سرویس فقط یک کلید مشاهده ورودی (UIVK) نگه می‌دارد. می‌تواند ورود پرداخت‌ها را ببیند اما قادر به خرج‌کردن آن‌ها نیست، بنابراین حتی اگر سرور به خطر بیفتد هم نمی‌تواند وجه شما را جابه‌جا کند. کلید روی سرور خودتان می‌ماند، پس هیچ شرکتی پرداخت‌هایتان را نمی‌بیند.

برای هر پرداخت، یک آدرس یکپارچه تازه با دریافت‌کننده‌های Sapling و Orchard و بدون دریافت‌کننده شفاف ایجاد می‌شود. پرداخت‌ها مستقیماً به کیف‌پول خودتان می‌روند.

کارمزد و حساب کاربری ندارد و میزان استفاده را هم اندازه‌گیری نمی‌کند. شما کارمزدهای شبکه Zcash و هزینه میزبانی را می‌پردازید.

فقط به‌شکل خودمیزبان ارائه می‌شود: یک کانتینر Docker یا یک crate از Rust در برنامه‌ای که از قبل اجرا می‌کنید. اطلاعات زنجیره را از سرور lightwalletd دلخواه شما می‌خواند، بنابراین به فول‌نود نیاز ندارید.

راه‌اندازی آن به کدنویسی نیاز دارد، نه افزونه. وب‌سایت شما هنگام پرداخت از سرویس یک آدرس پرداخت و کد QR می‌خواهد و سرویس از طریق webhookهای امضاشده به وب‌سایت شما اطلاع می‌دهد که پول رسیده است. یک کلاینت npm برای بک‌اندهای JavaScript و TypeScript و یک [فروشگاه آزمایشی](https://github.com/nerdcash/zcash-payment-demo-store) متن‌باز برای الگوبرداری وجود دارد. افزونه Shopify یا WooCommerce ندارد، پس باید به کد وب‌سایتتان دسترسی داشته باشید یا از توسعه‌دهنده‌ای کمک بگیرید که به آن دسترسی دارد.

نکاتی برای سنجیدن. این سرویس تازه است: مخزن آن در ژوئن 2026 آغاز به کار کرده، کلاینت npm در نسخه 0.1 است، هنوز نسخه برچسب‌خورده‌ای منتشر نشده و حسابرسی امنیتی منتشرشده‌ای ندارد. API آن سازوکار ورود جداگانه‌ای ندارد، پس آن را در شبکه خصوصی نگه دارید و هرگز در معرض اینترنت قرار ندهید. همچنین، مانند هر پرداخت محافظت‌شده‌ای، برای بازپرداخت خریدار باید آدرسی در اختیارتان بگذارد.

**آخرین تأیید:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo یک پلتفرم پرداخت الکترونیکی است که بدون دخالت طرف‌های ثالث، مشتری را مستقیماً به شما وصل می‌کند.*

یک صندوق فروشگاهی که در مرورگر اجرا می‌شود و لپ‌تاپ، تبلت یا تلفن را به محل پرداخت تبدیل می‌کند. افزونه WooCommerce و REST API هم دارد. این سرویس را Vergara Technologies ساخته و Zcash Community Grants هزینه آن را تأمین کرده است، از جمله برای گذار از zcashd به Zebra.

وجه از مشتری مستقیماً به کیف‌پول شما می‌رود و هیچ‌کس واسطه نمی‌شود.

محافظت‌شده است و از Sapling و Orchard از طریق آدرس‌های یکپارچه پشتیبانی می‌کند؛ همچنین از ZIP 321 پیروی می‌کند. هیچ منبع به‌روز فعلی نمی‌گوید که این سرویس از آدرس‌های شفاف پشتیبانی می‌کند، بنابراین این صفحه دیگر چنین ادعایی ندارد.

در عمل نمی‌توانید آن را خودتان میزبانی کنید. ZGo زیرساخت Zcash را برای شما اجرا می‌کند و راهنمای استقرار منتشر نکرده است. کد منبع در سرور Git خود گرداننده در دسترس عموم است، هرچند نسخه GitLab که معمولاً پیدا می‌شود، آینه‌ای قدیمی از سال 2022 است.

این سرویس رایگان هم نیست. ZGo نشست‌های پیش‌پرداخت می‌فروشد و برای WooCommerce به نشست Pro نیاز دارد، اما صفحه قیمت‌گذاری در حال حاضر در دسترس نیست، پس رقمی در اینجا ذکر نمی‌شود.

**آخرین تأیید:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa یک شبکه پرداخت است که به مشتریان اجازه می‌دهد با کیف‌پول خودامانی‌شان دارایی‌های دیجیتال، از جمله Zcash، را در فروشگاه‌های خرده‌فروشی خرج کنند.*

Flexa درگاه پرداخت نیست، پس جایگزین دیگری در این فهرست محسوب نمی‌شود. مشتری کیف‌پولی مجهز به Flexa مانند Zodl را باز می‌کند، کدی یک‌بارمصرف نشان می‌دهد و فروشگاه آن را اسکن می‌کند. صورتحساب ZEC یا افزونه تجارت الکترونیکی وجود ندارد.

مشتری تا لحظه پرداخت، کوین‌های خودش را نگه می‌دارد. شما به‌عنوان فروشنده هرگز ZEC دریافت نمی‌کنید. Flexa با ارزی که انتخاب می‌کنید تسویه می‌کند، پس آن‌ها بخش رمزارزی را انجام می‌دهند.

اطلاعیه خود Flexa، یکپارچه‌سازی Zcash را به‌عنوان پرداخت با ZEC محافظت‌شده توصیف می‌کند. نوع آدرسی که Flexa به آن وجه می‌فرستد، هیچ‌جا منتشر نشده است.

کارمزد هر پرداخت 1% است و تبدیل ارز و امانی بودن بدون هزینه اضافی ارائه می‌شود.

این سرویس در ایالات متحده و از ژوئیه 2026 در 37 کشور و قلمرو SEPA فعال است. مشخص نشده که آیا می‌توان ZEC را به‌طور خاص در اروپا خرج کرد یا نه.

**آخرین تأیید:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments یک درگاه پرداخت رمزارزی است که به فروشندگان امکان می‌دهد Zcash payments و کمک‌های مالی را به‌آسانی بپذیرند.*

از پرداخت محافظت‌شده پشتیبانی نمی‌کند. مستندات آن‌ها می‌گوید برای Zcash یک آدرس شفاف تنظیم کنید و ZEC تنها کوینی است که به این شکل مشخص کرده‌اند. هر پرداختی که دریافت می‌کنید روی بلاک‌چین عمومی است.

به‌طور پیش‌فرض غیرامانی است. در بخش پرسش‌های متداول آمده که وجه‌ها را ذخیره نمی‌کنند و هرگز کلیدهای خصوصی را در اختیار ندارند. موجودی امانی اختیاری هم وجود دارد، پس اگر نیاز دارید مطمئن شوید، تنظیمات حسابتان را بررسی کنید.

کارمزد پرداخت مستقیم 0.5% است و برای پرداخت چندارزی، با نرخ ثابت یا با گزینه «پرداخت کارمزد توسط کاربر»، 1% است؛ کارمزدهای شبکه نیز به آن اضافه می‌شوند.

به‌جز جاهایی که قانون آن را منع کرده، در سراسر جهان در دسترس است. برای شروع پذیرش رمزارز به احراز هویت مشتری نیاز ندارید؛ فقط برای برداشت پول فیات لازم است.

**آخرین تأیید:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio یک درگاه پرداخت رمزارزی است که پشتیبانی از Zcash را اعلام کرده است. پردازش پرداخت در حال حاضر تعلیق شده است؛ اطلاعیه تاریخ‌دار بالا را ببینید.*

> **پرداخت‌ها تعلیق شده‌اند — بررسی‌شده در 12 نوامبر 2026.** Plisio در [صفحه اصلی](https://plisio.net/) خود می‌گوید پرداخت‌های ورودی و خروجی تا پایان کار بازگردانی موقتاً تعلیق شده‌اند. پیش از ارسال وجه با ارائه‌دهنده تماس بگیرید. صفحه اختصاصی Zcash در حال حاضر خطای 404 می‌دهد؛ این موضوع ثابت نمی‌کند که ZEC از فهرست پشتیبانی حذف شده است. جزئیات کارمزد، امانی بودن و پشتیبانی از آدرس که در پایین آمده‌اند، آخرین بار در 29 ژوئیه 2026 بررسی شده‌اند و دوباره تأیید نشده‌اند.

آن را امانی در نظر بگیرید. Plisio در تبلیغات خود آن را غیرامانی می‌خواند، اما صفحات راهنمای خودش از موجودی‌های نگهداری‌شده در پلتفرم، ذخیره‌سازی سرد و فرایند برداشت می‌گویند. ادعای غیرامانی بودن تأیید نشد.

Plisio هرگز نمی‌گوید از کدام نوع آدرس Zcash استفاده می‌کند، پس تا وقتی خلافش تأیید نشده، آن را شفاف فرض کنید.

کیف‌پول رایگان است، درگاه و API کارمزدی معادل 0.5% دارند و White Label معادل 1.5% است. White Label نسخه‌ای با نام تجاری تازه از سرویس میزبانی‌شده آن‌هاست، نه میزبانی شخصی.

برای دریافت پرداخت به احراز هویت مشتری نیاز ندارید و فهرستی از کشورهای محدودشده منتشر نشده است.

**آخرین تأیید:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay یک پلتفرم پرداخت رمزارزی است که از Zcash payments پشتیبانی می‌کند.*

Binance ZECهایی را که از آدرس‌های محافظت‌شده فرستاده شده‌اند، رد می‌کند. این ردکردن دلیل ایجاد آدرس‌های TEX بود.

این سرویس کاملاً امانی است. پرداخت‌ها به‌شکل off-chain میان کیف‌پول‌های Binance Pay جابه‌جا می‌شوند و به یک حساب تأییدشده Binance نیاز دارید.

انتقال‌های کیف‌پول‌به‌کیف‌پول رایگان هستند، پرداخت به فروشندگان 0.8% کارمزد دارد که سقف آن 5 USD است و فروشندگان Mini Program کارمزد 1% می‌پردازند.

پیش از اتکا به آن، دسترسی‌اش را در منطقه خود بررسی کنید. Binance Pay در بعضی کشورها و صنایع ارائه نمی‌شود، ZEC از سال 2023 برای کاربران فرانسه، اسپانیا، ایتالیا و لهستان از فهرست حذف شده و ارائه سرویس در منطقه EEA به‌دلیل MiCA دچار اختلال شده است.

**آخرین تأیید:** 2026-07-29

## دیگر ZEC نمی‌پذیرند

هر دوی این ارائه‌دهندگان پیش‌تر در اینجا فهرست شده بودند. فهرست زنده ارزهای هر ارائه‌دهنده در 29 ژوئیه 2026 بررسی شد و Zcash از فهرست هر دو حذف شده است.

**CoinPayments**، ZEC را در فهرست کوین‌های v2، فهرست قدیمی یا API زنده ارزهای خود ندارد و مقاله Zcash آن اکنون به صفحه اصلی هدایت می‌شود.

**CoinGate**، ZEC را در صفحه ارزهای پشتیبانی‌شده یا API عمومی خود ندارد. هیچ اطلاعیه‌ای درباره حذف از فهرست منتشر نشده، پس دلیل و تاریخ آن مشخص نیست.

اگر هر کدام دوباره Zcash را اضافه کرد، آن را با تاریخ تأیید تازه دوباره وارد فهرست کنید.

## دقیق نگه‌داشتن این صفحه

پشتیبانی از کوین‌های حریم خصوصی مدام تغییر می‌کند، پس دقت این صفحه به آخرین بررسی آن بستگی دارد. هنگام بازبینی:

1. فهرست ارزها یا API خود ارائه‌دهنده را بررسی کنید. فهرست‌های شخص ثالث برای هر دو پردازشگری که در بالا حذف شدند، به‌روز نبودند.
2. بررسی کنید از کدام نوع آدرس Zcash پشتیبانی می‌شود. «پشتیبانی از Zcash» معمولاً یعنی فقط آدرس‌های شفاف.
3. تاریخ تأیید را در جدول و بخش مربوط به ارائه‌دهنده به‌روزرسانی کنید.
