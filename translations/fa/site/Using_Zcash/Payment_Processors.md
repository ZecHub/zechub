<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ویرایش صفحه"/>
</a>

# Zcash Payment پردازشگرها

هشت روش برای پذیرش ZEC به‌عنوان فروشنده، در کنار هم مقایسه شده‌اند. هرکدام در تاریخ **29 July 2026** با وب‌سایت و API خود ارائه‌دهنده بررسی شد. پشتیبانی از ارزهای حریم خصوصی مرتب تغییر می‌کند، بنابراین پیش از یکپارچه‌سازی، وب‌سایت ارائه‌دهنده را بررسی کنید.

## کدام را انتخاب کنید

برای بیشترین حریم خصوصی و کنترل، اگر بتوانید کمی کد به وب‌سایت خود اضافه کنید، از **BTCPay Server**، یک **CipherPay** خودمیزبان یا **Zcash Payment Service** استفاده کنید. هر سه محافظت‌شده و متن‌باز هستند و هیچ وجهی را برای شما نگه نمی‌دارند.

برای پذیرش پرداخت در فروشگاه، نه به‌صورت آنلاین، از **Flexa** استفاده کنید.

برای یک درگاه میزبانی‌شده که پرداخت‌های شفاف در آن قابل‌قبول است، از **NOWPayments** استفاده کنید. **Plisio** پرداخت‌ها را تعلیق کرده است (اعلان تاریخ‌دار در مدخل آن در پایین را ببینید)، بنابراین فعلاً آن را انتخاب نکنید.

یک نکته را دوباره یادآوری می‌کنیم: پردازشگری که فقط پرداخت شفاف می‌پذیرد، مبلغ و آدرس هر پرداخت را روی بلاک‌چین منتشر می‌کند. همچنین در هر پردازشگر غیرامانیِ میزبانی‌شده، کلید مشاهده‌تان را در اختیار شرکت می‌گذارید؛ بنابراین شرکت می‌تواند پرداخت‌هایتان را ببیند، هرچند نمی‌تواند آن‌ها را خرج کند. خودمیزبانی تنها راه اجتناب از این وضعیت است.

**ZGo هشدار سرویس، 29 July 2026.** بک‌اند ZGo در api.zgo.cash هنگام بررسی این صفحه، در همه endpointها پاسخ HTTP 503 برمی‌گرداند. پروژه رها نشده و گرداننده آن در این ماه در کامیونیتی فعال بوده است، اما پیش از اتکا به آن، مطمئن شوید سرویس در حال اجراست.

## مقایسه گزینه‌ها

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### نحوه خواندن کارت‌ها

- **امانی‌بودن** یعنی آیا پردازشگر کیف‌پول ZEC شما را نگه می‌دارد یا نه. غیرامانی یعنی وجه به کیف‌پولی می‌رود که شما کنترل می‌کنید.
- **ZEC محافظت‌شده** یعنی آیا می‌توانید پرداخت را به استخر محافظت‌شده دریافت کنید یا نه. «فقط شفاف» یعنی مبلغ و آدرس‌ها روی بلاک‌چین عمومی هستند.
- **خودمیزبانی** یعنی آیا می‌توانید نرم‌افزار را خودتان، بدون حضور شرکتی واسطه، اجرا کنید یا نه.
- **کارمزد فروشنده** شامل کارمزدهای شبکه Zcash نمی‌شود؛ این کارمزدها را در هر صورت کسی پرداخت می‌کند.

اگر ارائه‌دهنده‌ای اطلاعاتی را منتشر نکرده باشد، در مدخل آن به‌جای حدس‌زدن نوشته شده است «اعلام نشده» یا «مستند نشده». این به معنی «ندارد» نیست.

## [CipherPay](https://www.cipherpay.app)

*Zcash را در چند دقیقه بپذیرید؛ غیرامانی، بدون داده از خریدار و بدون واسطه.*

شما یک کلید فقط‌خواندنی به CipherPay می‌دهید؛ بنابراین پرداخت‌ها مستقیماً به کیف‌پول خودتان می‌روند و این سرویس هرگز وجهی نگه نمی‌دارد. برای هر فاکتور از یک آدرس تازه استفاده می‌کند.

فقط Orchard. پشتیبانی از Sapling یا پرداخت شفاف وجود ندارد، با اینکه README مخزن به Sapling اشاره می‌کند.

هزینه آن برای هر پرداخت 1% است و اگر خودتان آن را اجرا کنید، کاملاً رایگان است. همه اجزای آن متن‌باز هستند و به‌شکل فایل باینری Rust با SQLite یا به‌شکل ایمیج Docker عرضه می‌شوند. به KYC نیازی نیست و خریداران هم به حساب کاربری نیاز ندارند.

یکپارچه‌سازی‌ها شامل Shopify، WooCommerce، یک REST API، پرداخت میزبانی‌شده، پیوندهای پرداخت و QR حضوری هستند.

دو نکته را بسنجید. این سرویس در فوریه 2026 راه‌اندازی شده، اما ممیزی امنیتی منتشرشده‌ای ندارد. همچنین در سطح میزبانی‌شده، گرداننده کلید مشاهده شما را نگه می‌دارد و می‌تواند پرداخت‌هایتان را ببیند. خودمیزبانی این مشکل را برطرف می‌کند. پرداخت‌های محافظت‌شده نیز نهایی هستند، بنابراین برای بازپرداخت باید خریدار آدرسی به شما بدهد.

**آخرین بررسی:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server یک پردازشگر پرداخت رمزارزیِ متن‌باز و خودمیزبان است.*

از نظر امانی‌بودن، بهترین گزینه است. بک‌اند کیف‌پول آن فقط‌خواندنی است و seed یا کلید محرمانه‌ای نگه نمی‌دارد؛ بنابراین حتی اگر سرور به خطر بیفتد، نمی‌تواند پول شما را خرج کند.

فقط محافظت‌شده است و Sapling، Orchard و آدرس‌های یکپارچه را پوشش می‌دهد. جایگزین شفاف ندارد، پس روی چنین گزینه‌ای حساب نکنید.

برای نصب آن به فورک Docker از btcpay-zcash در شاخه feat/zec و نیز کلید مشاهده‌ای نیاز دارید که از کیف‌پولی مانند Zkool یا Zingo صادر شده باشد. به‌طور پیش‌فرض با یک lightwalletd راه دور ارتباط می‌گیرد؛ یا می‌توانید خودتان Zebra و lightwalletd را اجرا کنید.

یک محدودیت را در نظر داشته باشید: افزونه برای همه فروشگاه‌های یک نمونه از یک کیف‌پول Zcash استفاده می‌کند، پس آن را روی سرور اشتراکی اجرا نکنید. روی کیف‌پول‌های جداگانه برای هر فروشگاه کار می‌شود.

خود نرم‌افزار کارمزدی ندارد. شما کارمزدهای شبکه Zcash و هزینه میزبانی را می‌پردازید.

**آخرین بررسی:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*یک پردازشگر Zcash payment رایگان و خودمیزبان برای فروشندگان آنلاین که به‌شکل کانتینر Docker اجرا می‌شود یا به‌صورت crate Rust در نرم‌افزار جاسازی می‌شود.*

پردازشگری رایگان و متن‌باز (MIT) که Andrew Arnott ساخته است؛ او همین حالا هم از آن برای پرداخت‌های واقعی در برنامه خودش استفاده می‌کند.

این سرویس فقط یک کلید مشاهده ورودی (UIVK) نگه می‌دارد. می‌تواند ورود پرداخت‌ها را ببیند اما نمی‌تواند آن‌ها را خرج کند؛ بنابراین حتی اگر سرور به خطر بیفتد، نمی‌تواند وجه شما را جابه‌جا کند. کلید روی سرور خودتان می‌ماند، پس هیچ شرکتی هم پرداخت‌هایتان را نمی‌بیند.

برای هر پرداخت، یک آدرس یکپارچه تازه با گیرنده‌های Sapling و Orchard و بدون گیرنده شفاف ساخته می‌شود. پرداخت‌ها مستقیماً به کیف‌پول خودتان می‌روند.

کارمزدی در کار نیست، به حساب کاربری نیازی ندارید و هزینه‌ای بر اساس میزان استفاده محاسبه نمی‌شود. شما کارمزدهای شبکه Zcash و هزینه میزبانی را می‌پردازید.

فقط به‌صورت خودمیزبان عرضه می‌شود: یک کانتینر Docker یا crate Rust در برنامه‌ای که از قبل اجرا می‌کنید. زنجیره را از سرور lightwalletd دلخواه شما می‌خواند، بنابراین به فول‌نود نیاز ندارید.

راه‌اندازی آن به کدنویسی نیاز دارد، نه افزونه. وب‌سایت شما هنگام پرداخت از سرویس یک آدرس پرداخت و کد QR می‌خواهد و سرویس از طریق webhookهای امضاشده به وب‌سایت اعلام می‌کند که وجه رسیده است. یک کلاینت npm برای بک‌اندهای JavaScript و TypeScript وجود دارد و می‌توانید از فروشگاه نمایشی متن‌باز [demo store](https://github.com/nerdcash/zcash-payment-demo-store) الگو بگیرید. افزونه Shopify یا WooCommerce ندارد؛ بنابراین باید به کد وب‌سایت خود دسترسی داشته باشید یا از توسعه‌دهنده‌ای کمک بگیرید که این دسترسی را دارد.

نکاتی را بسنجید. این سرویس تازه است: مخزن آن در ژوئن 2026 آغاز به کار کرده، نسخه کلاینت npm آن 0.1 است، هنوز نسخه برچسب‌خورده‌ای ندارد و ممیزی امنیتی منتشرشده‌ای هم در دسترس نیست. API آن ورود به حساب کاربری ندارد، پس آن را در شبکه خصوصی نگه دارید و هرگز در معرض اینترنت قرار ندهید. همچنین مانند هر پرداخت محافظت‌شده‌ای، برای بازپرداخت باید خریدار آدرسی به شما بدهد.

**آخرین بررسی:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo یک پلتفرم پرداخت الکترونیکی است که پرداخت را مستقیماً و بدون دخالت شخص ثالث از مشتری به شما منتقل می‌کند.*

یک صندوق فروشگاهی است که در مرورگر اجرا می‌شود؛ بنابراین لپ‌تاپ، تبلت یا تلفن شما به صندوق پرداخت تبدیل می‌شود. همچنین افزونه WooCommerce و REST API دارد. Vergara Technologies آن را ساخته و Zcash Community Grants از آن، ازجمله انتقال از zcashd به Zebra، پشتیبانی مالی کرده است.

وجه مستقیماً از مشتری به کیف‌پول شما می‌رود و کسی بین شما دو نفر واسطه نیست.

محافظت‌شده است و Sapling و Orchard را از طریق آدرس‌های یکپارچه پوشش می‌دهد؛ همچنین از ZIP 321 پیروی می‌کند. هیچ منبع فعلی‌ای نمی‌گوید که آدرس‌های شفاف را پشتیبانی می‌کند، بنابراین این صفحه دیگر چنین ادعایی ندارد.

در عمل نمی‌توانید آن را خودتان میزبانی کنید. ZGo زیرساخت Zcash را برای شما اجرا می‌کند و راهنمای استقراری منتشر نکرده است. کد منبع در Git server خود نگه‌دارنده به‌صورت عمومی در دسترس است، هرچند نسخه GitLab که معمولاً پیدا می‌شود، آینه‌ای قدیمی از سال 2022 است.

رایگان هم نیست. ZGo نشست‌های پیش‌پرداخت می‌فروشد و برای WooCommerce به نشست Pro نیاز دارد، اما صفحه قیمت‌گذاری در حال حاضر در دسترس نیست؛ بنابراین در اینجا رقمی ذکر نمی‌شود.

**آخرین بررسی:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa یک شبکه پرداخت است که به مشتریان امکان می‌دهد دارایی‌های دیجیتال، ازجمله Zcash، را در فروشگاه‌های خرده‌فروشی و با کیف‌پول تحت‌کنترل خودشان خرج کنند.*

Flexa درگاه پرداخت نیست، بنابراین جایگزین گزینه‌های دیگر این صفحه محسوب نمی‌شود. مشتری کیف‌پولی سازگار با Flexa مانند Zodl را باز می‌کند، کدی یک‌بارمصرف نشان می‌دهد و فروشگاه آن را اسکن می‌کند. فاکتور ZEC یا افزونه تجارت الکترونیکی وجود ندارد.

مشتری تا لحظه پرداخت، سکه‌های خودش را نگه می‌دارد. شما به‌عنوان فروشنده هرگز ZEC دریافت نمی‌کنید. Flexa با شما به ارزی که انتخاب کرده‌اید تسویه می‌کند، بنابراین رسیدگی به بخش رمزارزی برعهده آن است.

اعلان خود Flexa می‌گوید یکپارچه‌سازی Zcash امکان پرداخت با ZEC محافظت‌شده را فراهم می‌کند. نوع آدرسی که Flexa به آن دریافت می‌کند، هیچ‌جا منتشر نشده است.

کارمزد هر پرداخت 1% است و تبدیل و امانت‌داری بدون هزینه اضافی انجام می‌شوند.

این سرویس در ایالات متحده و از ژوئیه 2026 در 37 کشور و قلمرو SEPA فعال است. مشخص نشده که آیا می‌توان به‌طور خاص ZEC را در اروپا خرج کرد یا نه.

**آخرین بررسی:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments یک درگاه پرداخت رمزارزی است که به فروشندگان امکان می‌دهد Zcash payments و کمک‌های مالی را به‌آسانی بپذیرند.*

از پرداخت محافظت‌شده پشتیبانی نمی‌کند. مستندات آن می‌گوید برای Zcash یک آدرس شفاف تنظیم کنید و ZEC تنها ارزی است که به این شکل مشخص کرده‌اند. هر پرداختی که دریافت می‌کنید روی بلاک‌چین عمومی است.

به‌طور پیش‌فرض غیرامانی است. در بخش پرسش‌های متداول می‌گویند وجهی ذخیره نمی‌کنند و هرگز کلید خصوصی را نگه نمی‌دارند. موجودی امانی اختیاری هم وجود دارد؛ پس اگر می‌خواهید مطمئن شوید، تنظیمات حسابتان را بررسی کنید.

کارمزد پرداخت مستقیم 0.5% و کارمزد پرداخت چندارزی، با نرخ ثابت یا با گزینه «پرداخت کارمزد توسط کاربر» 1% است؛ کارمزدهای شبکه نیز جداگانه محاسبه می‌شوند.

در سراسر جهان، به‌جز جاهایی که قانون آن را منع کرده، در دسترس است. برای شروع پذیرش رمزارز به KYC نیاز ندارید و فقط برای برداشت ارز فیات لازم است.

**آخرین بررسی:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio یک درگاه پرداخت رمزارزی است که پشتیبانی از Zcash را اعلام کرده است. پردازش پرداخت در حال حاضر تعلیق شده است؛ اعلان تاریخ‌دار بالا را ببینید.*

> **پرداخت‌ها تعلیق شده‌اند — بررسی‌شده در 12 November 2026.** Plisio در [homepage](https://plisio.net/) خود می‌گوید پرداخت‌های ورودی و خروجی تا زمان انجام کارهای بازیابی موقتاً تعلیق شده‌اند. پیش از ارسال وجه، با ارائه‌دهنده بررسی کنید. صفحه ویژه Zcash در حال حاضر خطای 404 برمی‌گرداند؛ این موضوع ثابت نمی‌کند که ZEC از فهرست پشتیبانی حذف شده است. جزئیات کارمزد، امانت‌داری و پشتیبانی از آدرس در پایین، آخرین بار در 29 July 2026 بررسی شده و دوباره راستی‌آزمایی نشده‌اند.

آن را امانی در نظر بگیرید. Plisio در تبلیغاتش می‌گوید غیرامانی است، اما صفحات راهنمای خودش از موجودی‌های نگه‌داری‌شده در پلتفرم، ذخیره‌سازی سرد و فرایند برداشت می‌گویند. ادعای غیرامانی‌بودن را نتوانستیم تأیید کنیم.

Plisio هرگز نمی‌گوید از کدام نوع آدرس Zcash استفاده می‌کند، بنابراین تا زمانی که خلافش تأیید نشده، آن را شفاف فرض کنید.

کیف‌پول رایگان است، درگاه و API کارمزد 0.5% دارند و White Label کارمزد 1.5% دارد. White Label بازنام‌گذاری سرویس میزبانی‌شده آن‌هاست، نه خودمیزبانی.

برای دریافت پرداخت به KYC نیاز ندارید و فهرستی از کشورهای محدودشده نیز منتشر نشده است.

**آخرین بررسی:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay یک پلتفرم پرداخت رمزارزی است که از Zcash payments پشتیبانی می‌کند.*

Binance پرداخت‌های ZEC را که از آدرس‌های محافظت‌شده فرستاده می‌شوند رد می‌کند. همین ردکردن دلیل ایجاد آدرس‌های TEX بود.

کاملاً امانی است. پرداخت‌ها به‌صورت off-chain میان کیف‌پول‌های Binance Pay جابه‌جا می‌شوند و به حساب تأییدشده Binance نیاز دارید.

انتقال بین کیف‌پول‌ها رایگان است؛ برداشت فروشندگان کارمزد 0.8% دارد که حداکثر آن 5 USD است و فروشندگان Mini Program کارمزد 1% می‌پردازند.

پیش از اتکا به این سرویس، در دسترس‌بودن آن را در محل خود بررسی کنید. Binance Pay در برخی کشورها و صنایع ارائه نمی‌شود، ZEC از سال 2023 برای کاربران فرانسه، اسپانیا، ایتالیا و لهستان از فهرست حذف شده است و ارائه سرویس در EEA نیز تحت MiCA دچار اختلال شده است.

**آخرین بررسی:** 2026-07-29

## دیگر ZEC نمی‌پذیرند

پیش‌تر هر دو مورد در اینجا فهرست شده بودند. فهرست زنده ارزهای هر ارائه‌دهنده در 29 July 2026 بررسی شد و Zcash از هر دو حذف شده است.

**CoinPayments** در فهرست ارزهای v2، فهرست قدیمی یا API زنده ارزهای خود ZEC را ندارد و مقاله Zcash آن اکنون به صفحه اصلی هدایت می‌شود.

**CoinGate** در صفحه ارزهای پشتیبانی‌شده یا API عمومی خود ZEC را ندارد. اعلامی درباره حذف منتشر نشده، بنابراین دلیل و تاریخ آن مشخص نیست.

اگر هرکدام دوباره Zcash را پذیرفتند، آن را با تاریخ راستی‌آزمایی تازه اضافه کنید.

## دقت این صفحه را حفظ کنید

پشتیبانی از ارزهای حریم خصوصی مرتب تغییر می‌کند، بنابراین اعتبار این صفحه به آخرین بررسی آن بستگی دارد. هنگام بازبینی:

1. فهرست ارزها یا API خود ارائه‌دهنده را بررسی کنید. فهرست‌های شخص ثالث درباره هر دو پردازشگری که در بالا حذف شدند، قدیمی بودند.
2. بررسی کنید کدام نوع آدرس Zcash پشتیبانی می‌شوند. «پشتیبانی از Zcash» معمولاً یعنی فقط آدرس‌های شفاف.
3. تاریخ راستی‌آزمایی را در جدول و بخش همان ارائه‌دهنده به‌روزرسانی کنید.
