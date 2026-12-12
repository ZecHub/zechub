<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ویرایش صفحه"/>
</a>

# Zcash Payment پردازشگرها

هشت راه برای پذیرش ZEC به‌عنوان یک فروشنده، در کنار هم مقایسه شده‌اند. هر مورد در **29 ژوئیه 2026** با سایت و API خود ارائه‌دهنده بررسی شد. پشتیبانی از کوین‌های حریم خصوصی مرتب تغییر می‌کند، بنابراین پیش از یکپارچه‌سازی، آن را در سایت ارائه‌دهنده تأیید کنید.

## کدام را انتخاب کنید

برای بیشترین حریم خصوصی و کنترل، از **BTCPay Server**، یک **CipherPay** که روی سرور خودتان میزبانی می‌کنید، یا **Zcash Payment Service** استفاده کنید، اگر بتوانید کمی کد به سایتتان اضافه کنید. هر سه محافظت‌شده و متن‌باز هستند و هیچ‌کدام وجوه شما را نگه نمی‌دارند.

برای دریافت پرداخت در فروشگاه، به‌جای اینترنت، از **Flexa** استفاده کنید.

برای یک درگاه میزبانی‌شده که پرداخت‌های شفاف در آن پذیرفتنی است، از **NOWPayments** استفاده کنید. **Plisio** پرداخت‌ها را معلق کرده است (اطلاعیه تاریخ‌دار را در مدخل زیر ببینید)‏، بنابراین فعلاً آن را انتخاب نکنید.

یک نکته را باید تکرار کرد: پردازشگری که فقط پرداخت‌های شفاف را می‌پذیرد، مبلغ و آدرس هر پرداخت را در بلاک‌چین منتشر می‌کند. همچنین با هر پردازشگر غیرامانیِ میزبانی‌شده، کلید مشاهده‌تان را در اختیار شرکت می‌گذارید؛ بنابراین شرکت می‌تواند پرداخت‌هایتان را ببیند، هرچند نمی‌تواند آن‌ها را خرج کند. میزبانی روی سرور خودتان تنها راه جلوگیری از این موضوع است.

**هشدار سرویس ZGo‏، 29 ژوئیه 2026.** بک‌اند ZGo در api.zgo.cash هنگام بررسی این صفحه، برای همه endpointها پاسخ HTTP 503 برمی‌گرداند. پروژه رها نشده و نگه‌دارنده‌اش در این ماه در کامیونیتی فعال بوده است، اما پیش از اتکا به سرویس، مطمئن شوید که در حال اجراست.

## مقایسه گزینه‌ها

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### راهنمای خواندن کارت‌ها

- **امانی‌بودن** یعنی پردازشگر ZEC شما را نگه می‌دارد یا نه. غیرامانی یعنی دارایی به کیف‌پولی می‌رود که شما کنترل می‌کنید.
- **ZEC محافظت‌شده** یعنی می‌توانید پرداخت را به استخر محافظت‌شده دریافت کنید یا نه. فقط شفاف یعنی مبلغ و آدرس‌ها در بلاک‌چین عمومی هستند.
- **میزبانی روی سرور خودتان** یعنی می‌توانید نرم‌افزار را خودتان، بدون حضور شرکتی واسطه، اجرا کنید یا نه.
- **کارمزد فروشنده** شامل کارمزدهای شبکه Zcash نمی‌شود؛ در هر حالت، کسی آن‌ها را می‌پردازد.

اگر ارائه‌دهنده‌ای اطلاعاتی را منتشر نکرده باشد، در مدخل به‌جای حدس‌زدن نوشته شده است «ذکر نشده» یا «مستند نشده». این به معنی «ندارد» نیست.

## [CipherPay](https://www.cipherpay.app)

*Zcash را در چند دقیقه بپذیرید، غیرامانی، بدون داده‌های خریدار، بدون واسطه.*

شما یک کلید فقط‌برای‌مشاهده در اختیار CipherPay می‌گذارید؛ بنابراین پرداخت‌ها مستقیماً به کیف‌پول خودتان می‌روند و این سرویس هرگز وجوه را نگه نمی‌دارد. برای هر فاکتور از یک آدرس تازه استفاده می‌کند.

فقط Orchard. هیچ Sapling یا پشتیبانی شفاف وجود ندارد، با وجود اینکه فایل README مخزن به Sapling اشاره می‌کند.

هزینه آن برای هر پرداخت 1% است و اگر خودتان آن را اجرا کنید، کاملاً رایگان است. این نرم‌افزار کاملاً متن‌باز است و به‌صورت فایل اجرایی Rust با SQLite یا به‌صورت ایمیج Docker ارائه می‌شود. KYC وجود ندارد و خریداران نیازی به حساب کاربری ندارند.

یکپارچه‌سازی‌ها شامل Shopify‏، WooCommerce‏، REST API‏، پرداخت میزبانی‌شده، پیوندهای پرداخت و QR حضوری هستند.

دو نکته را در نظر بگیرید. این سرویس در فوریه 2026 راه‌اندازی شد و حسابرسی امنیتی منتشرشده‌ای ندارد. همچنین در سطح میزبانی‌شده، گرداننده کلید مشاهده شما را نگه می‌دارد و می‌تواند پرداخت‌هایتان را ببیند. میزبانی روی سرور خودتان این مشکل را برطرف می‌کند. پرداخت‌های محافظت‌شده نیز نهایی هستند؛ بنابراین برای بازپرداخت، خریدار باید آدرسی در اختیارتان بگذارد.

**آخرین تأیید:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server یک پردازشگر پرداخت ارز دیجیتال متن‌باز و خودمیزبان است.*

بهترین گزینه از نظر امانی‌بودن. بک‌اند کیف‌پول آن فقط برای مشاهده است و سید یا کلید محرمانه‌ای نگه نمی‌دارد؛ بنابراین حتی اگر سرور به خطر بیفتد، نمی‌تواند پول شما را خرج کند.

فقط محافظت‌شده است و Sapling‏، Orchard و آدرس‌های یکپارچه را پوشش می‌دهد. گزینه شفاف جایگزینی وجود ندارد؛ پس روی آن حساب نکنید.

برای نصب آن به فورک btcpay-zcash Docker در شاخه feat/zec نیاز دارید و باید کلید مشاهده‌ای را از کیف‌پولی مانند Zkool یا Zingo صادر کنید. به‌طور پیش‌فرض با یک lightwalletd راه‌دور ارتباط برقرار می‌کند؛ یا می‌توانید خودتان Zebra و lightwalletd را اجرا کنید.

یک محدودیت را در نظر داشته باشید: افزونه برای همه فروشگاه‌های یک نمونه از یک کیف‌پول Zcash استفاده می‌کند؛ بنابراین آن را روی سرور مشترک اجرا نکنید. در حال کار روی کیف‌های پول جداگانه برای هر فروشگاه هستند.

خود نرم‌افزار کارمزدی ندارد. شما کارمزدهای شبکه Zcash و هزینه‌های میزبانی را می‌پردازید.

**آخرین تأیید:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*یک پردازشگر Zcash payment رایگان و خودمیزبان برای فروشندگان آنلاین که به‌شکل کانتینر Docker اجرا می‌شود یا به‌صورت crate Rust در برنامه جاسازی می‌شود.*

پردازشگری رایگان و متن‌باز (MIT) که Andrew Arnott ساخته است؛ او از همین حالا آن را برای پرداخت‌های واقعی در برنامه خودش به کار می‌برد.

این سرویس فقط یک کلید مشاهده ورودی (UIVK) نگه می‌دارد. می‌تواند ورود پرداخت‌ها را ببیند، اما نمی‌تواند آن‌ها را خرج کند؛ بنابراین حتی اگر سرور به خطر بیفتد، نمی‌تواند وجوه شما را جابه‌جا کند. کلید روی سرور خودتان می‌ماند، پس هیچ شرکتی هم پرداخت‌هایتان را نمی‌بیند.

برای هر پرداخت، یک آدرس یکپارچه تازه با گیرنده‌های Sapling و Orchard و بدون گیرنده شفاف ساخته می‌شود. پرداخت‌ها مستقیماً به کیف‌پول خودتان می‌روند.

کارمزدی، حسابی یا محدودیت مصرفی وجود ندارد. شما کارمزدهای شبکه Zcash و هزینه میزبانی را می‌پردازید.

فقط به‌صورت خودمیزبان ارائه می‌شود: یک کانتینر Docker یا یک crate Rust درون برنامه‌ای که از قبل اجرا می‌کنید. داده‌های زنجیره را از یک سرور lightwalletd که خودتان انتخاب می‌کنید می‌خواند؛ بنابراین به فول‌نود نیازی ندارید.

راه‌اندازی آن به کدنویسی نیاز دارد، نه افزونه. سایت شما هنگام پرداخت از سرویس یک آدرس پرداخت و کد QR می‌خواهد و سرویس از طریق webhookهای امضاشده به سایت اطلاع می‌دهد که پول رسیده است. یک کلاینت npm برای بک‌اندهای JavaScript و TypeScript وجود دارد و می‌توانید از فروشگاه آزمایشی متن‌باز [](https://github.com/nerdcash/zcash-payment-demo-store) کپی کنید. افزونه Shopify یا WooCommerce وجود ندارد؛ بنابراین باید به کد سایتتان دسترسی داشته باشید یا توسعه‌دهنده‌ای که این دسترسی را دارد.

نکاتی برای درنظرگرفتن. این پروژه تازه است: مخزن در ژوئن 2026 آغاز به کار کرد، کلاینت npm در نسخه 0.1 است، هنوز نسخه برچسب‌خورده‌ای منتشر نشده و حسابرسی امنیتی منتشرشده‌ای هم وجود ندارد. API ورود به سیستم مستقلی ندارد؛ بنابراین آن را در شبکه خصوصی نگه دارید و هرگز در معرض اینترنت قرار ندهید. همچنین، مانند هر پرداخت محافظت‌شده‌ای، برای بازپرداخت خریدار باید آدرسی در اختیارتان بگذارد.

**آخرین تأیید:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo یک پلتفرم پرداخت الکترونیکی است که بدون دخالت شخص ثالث، پرداخت را مستقیماً از مشتری به شما منتقل می‌کند.*

صندوقی که در مرورگر اجرا می‌کنید و لپ‌تاپ، تبلت یا تلفن را به پایانه پرداخت تبدیل می‌کند. افزونه WooCommerce و REST API هم دارد. این سرویس را Vergara Technologies ساخته و Zcash Community Grants تأمین مالی کرده است؛ از جمله جابه‌جایی از zcashd به Zebra.

وجوه مستقیماً از مشتری به کیف‌پول شما می‌روند و کسی بین شما قرار نمی‌گیرد.

محافظت‌شده است و Sapling و Orchard را از طریق آدرس‌های یکپارچه پوشش می‌دهد و از ZIP 321 پیروی می‌کند. هیچ منبع فعلی‌ای نمی‌گوید که آدرس‌های شفاف را پشتیبانی می‌کند؛ بنابراین این صفحه دیگر چنین ادعایی ندارد.

عملاً نمی‌توانید آن را خودتان میزبانی کنید. ZGo زیرساخت Zcash را برایتان اجرا می‌کند و راهنمای استقراری منتشر نکرده است. کد منبع در سرور Git خود نگه‌دارنده عمومی است، هرچند نسخه GitLabای که معمولاً پیدا می‌شود، آینه‌ای قدیمی از سال 2022 است.

این سرویس رایگان هم نیست. ZGo نشست‌های پیش‌پرداخت می‌فروشد و برای WooCommerce به نشست Pro نیاز دارد، اما صفحه قیمت‌گذاری در حال حاضر در دسترس نیست؛ بنابراین در اینجا مبلغی ذکر نمی‌شود.

**آخرین تأیید:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa یک شبکه پرداخت است که به مشتریان امکان می‌دهد دارایی‌های دیجیتال، از جمله Zcash‏، را در فروشگاه‌های خرده‌فروشی و از کیف‌پول خودامانی خرج کنند.*

Flexa درگاه پرداخت نیست؛ پس جایگزین دیگری برای گزینه‌های اینجا محسوب نمی‌شود. مشتری کیف‌پولی سازگار با Flexa‏، مانند Zodl‏، را باز می‌کند، کدی یک‌بارمصرف نشان می‌دهد و فروشگاه آن را اسکن می‌کند. فاکتور ZEC یا افزونه تجارت الکترونیکی وجود ندارد.

مشتری تا لحظه پرداخت، کوین‌های خودش را نگه می‌دارد. شما به‌عنوان فروشنده هرگز ZEC دریافت نمی‌کنید. Flexa با ارز دلخواهتان با شما تسویه می‌کند؛ بنابراین مدیریت بخش رمزارزی بر عهده آن‌هاست.

اطلاعیه خود Flexa می‌گوید که در یکپارچه‌سازی Zcash‏، پرداخت با ZEC محافظت‌شده انجام می‌شود. نوع آدرسی که Flexa برای دریافت استفاده می‌کند، در هیچ‌جا منتشر نشده است.

کارمزد هر پرداخت 1% است و تبدیل و نگه‌داری امانی بدون هزینه اضافی ارائه می‌شوند.

این سرویس در ایالات متحده و از ژوئیه 2026 در 37 کشور و منطقه SEPA کار می‌کند. مشخص نشده است که آیا می‌توان ZEC را به‌طور خاص در اروپا خرج کرد یا نه.

**آخرین تأیید:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments یک درگاه پرداخت رمزارزی است که به فروشندگان امکان می‌دهد به‌آسانی Zcash payments و کمک‌های مالی بپذیرند.*

از پرداخت محافظت‌شده پشتیبانی نمی‌کند. مستندات آن‌ها می‌گوید برای Zcash یک آدرس شفاف تنظیم کنید و ZEC تنها کوینی است که به‌طور مشخص از این نظر نام می‌برند. هر پرداختی که دریافت می‌کنید در بلاک‌چین عمومی است.

به‌طور پیش‌فرض غیرامانی است. طبق پرسش‌های متداولشان، وجوه را ذخیره نمی‌کنند و هرگز کلیدهای خصوصی را نگه نمی‌دارند. موجودی امانی اختیاری هم وجود دارد؛ اگر می‌خواهید مطمئن شوید، تنظیمات حسابتان را بررسی کنید.

کارمزد پرداخت مستقیم 0.5% و کارمزد پرداخت‌های چندارزی، با نرخ ثابت یا با گزینه «پرداخت کارمزد توسط کاربر» 1% است؛ کارمزدهای شبکه نیز جداگانه محاسبه می‌شوند.

در سراسر جهان، به‌جز جاهایی که قانون آن را ممنوع کرده، در دسترس است. برای شروع پذیرش رمزارز به KYC نیازی ندارید؛ فقط برای برداشت پول فیات به آن نیاز دارید.

**آخرین تأیید:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio یک درگاه پرداخت رمزارزی است که پشتیبانی از Zcash را در فهرست خود آورده است. پردازش پرداخت در حال حاضر معلق است؛ اطلاعیه تاریخ‌دار بالا را ببینید.*

> **پرداخت‌ها معلق شده‌اند — بررسی‌شده در 12 نوامبر 2026.** Plisio در [صفحه اصلی](https://plisio.net/) خود می‌گوید پرداخت‌های ورودی و خروجی تا زمان انجام کارهای بازیابی موقتاً معلق هستند. پیش از ارسال وجه، با ارائه‌دهنده هماهنگ کنید. صفحه ویژه Zcash آن در حال حاضر پاسخ 404 می‌دهد؛ این موضوع ثابت نمی‌کند که ZEC از فهرست حذف شده است. جزئیات کارمزد، امانی‌بودن و پشتیبانی از آدرس در ادامه، آخرین بار در 29 ژوئیه 2026 بررسی شده‌اند و دوباره تأیید نشده‌اند.

آن را امانی در نظر بگیرید. تبلیغات Plisio آن را غیرامانی می‌خواند، اما صفحات راهنمای خودش از موجودی‌هایی می‌گویند که روی پلتفرم نگه‌داری می‌شوند، از نگه‌داری سرد و از روند برداشت. ادعای غیرامانی‌بودن تأیید نشد.

Plisio هرگز مشخص نمی‌کند از چه نوع آدرس Zcash استفاده می‌کند؛ بنابراین تا زمانی که خلاف آن تأیید نشده، فرض کنید آدرس‌ها شفاف هستند.

استفاده از کیف‌پول رایگان است، درگاه و API کارمزد 0.5% دارند و برچسب سفید 1.5% هزینه دارد. برچسب سفید نسخه‌ای با نام تجاری جدید از سرویس میزبانی‌شده آن‌هاست، نه میزبانی روی سرور خودتان.

برای دریافت پرداخت به KYC نیاز ندارید و فهرستی از کشورهای محدودشده هم منتشر نشده است.

**آخرین تأیید:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay یک پلتفرم پرداخت رمزارزی است که از Zcash payments پشتیبانی می‌کند.*

Binance ZEC ارسال‌شده از آدرس‌های محافظت‌شده را رد می‌کند. همین ردشدن دلیل ایجاد آدرس‌های TEX بود.

این سرویس کاملاً امانی است. پرداخت‌ها به‌صورت off-chain میان کیف‌های پول Binance Pay جابه‌جا می‌شوند و به حساب تأییدشده Binance نیاز دارید.

انتقال بین کیف‌های پول رایگان است، پرداخت به فروشندگان 0.8% هزینه دارد و سقف آن 5 USD است؛ فروشندگان Mini Program نیز 1% می‌پردازند.

پیش از اتکا به این سرویس، در دسترس‌بودن آن را در محل زندگی‌تان بررسی کنید. Binance Pay در بعضی کشورها و صنایع ارائه نمی‌شود، ZEC از سال 2023 برای کاربران فرانسه، اسپانیا، ایتالیا و لهستان از فهرست حذف شده است و ارائه سرویس در منطقه EEA نیز به‌دلیل MiCA مختل شده است.

**آخرین تأیید:** 2026-07-29

## دیگر ZEC پذیرفته نمی‌شود

پیش‌تر هر دوی این‌ها در اینجا فهرست شده بودند. فهرست ارزهای زنده هر ارائه‌دهنده در 29 ژوئیه 2026 بررسی شد و Zcash در هیچ‌کدام نیست.

**CoinPayments** ZEC را در فهرست کوین‌های v2‏، فهرست قدیمی یا API ارزهای زنده خود ندارد و مقاله Zcash آن اکنون به صفحه اصلی هدایت می‌شود.

**CoinGate** ZEC را در صفحه ارزهای پشتیبانی‌شده یا API عمومی خود ندارد. حذف آن اعلام نشده است؛ بنابراین دلیل و تاریخ آن مشخص نیست.

اگر هرکدام دوباره Zcash را اضافه کرد، آن را با تاریخ تأیید جدید دوباره درج کنید.

## دقیق نگه‌داشتن این صفحه

پشتیبانی از کوین‌های حریم خصوصی مرتب تغییر می‌کند؛ بنابراین اعتبار این صفحه به آخرین بررسی آن بستگی دارد. هنگام بازبینی:

1. فهرست ارزها یا API خود ارائه‌دهنده را بررسی کنید. فهرست‌های شخص ثالث برای هر دو پردازشگری که در بالا حذف شده‌اند، به‌روز نبودند.
2. بررسی کنید کدام نوع آدرس Zcash پشتیبانی می‌شود. «پشتیبانی از Zcash» معمولاً یعنی فقط آدرس‌های شفاف.
3. تاریخ تأیید را در جدول و بخش همان ارائه‌دهنده به‌روزرسانی کنید.
