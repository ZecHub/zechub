<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="تعديل الصفحة"/>
</a>

# Zcash Payment معالجات

ثماني طرق لقبول ZEC بصفتك تاجرًا، في مقارنة جنبًا إلى جنب. جرى التحقق من كل منها عبر موقع المزود وواجهة API الخاصة به في **29 يوليو 2026**. يتغير دعم عملات الخصوصية كثيرًا، لذا تحقّق من موقع المزود قبل الدمج.

## أيها تختار

للحصول على أكبر قدر من الخصوصية والتحكم، استخدم **BTCPay Server** أو **CipherPay** مستضافًا ذاتيًا أو **Zcash Payment Service** إذا كان بإمكانك إضافة بعض التعليمات البرمجية إلى موقعك. جميعها محمية ومفتوحة المصدر ولا تحتفظ بأموالك.

لقبول المدفوعات في متجر بدلًا من الإنترنت، استخدم **Flexa**.

لبوابة مستضافة تقبل المدفوعات الشفافة، استخدم **NOWPayments**. علّقت **Plisio** المدفوعات (راجع الإشعار المؤرخ في مدخلها أدناه)، لذا لا تخترها حاليًا.

تذكير مهم: ينشر أي معالج يقتصر على المدفوعات الشفافة كل مبلغ دفع وعنوان على سلسلة الكتل. ومع أي معالج مستضاف غير وصائي، تمنحه مفتاح العرض الخاص بك، لذا تستطيع الشركة رؤية مدفوعاتك رغم عجزها عن إنفاقها. الاستضافة الذاتية هي الطريقة الوحيدة لتجنب ذلك.

**تحذير بشأن خدمة ZGo، 29 يوليو 2026.** أعادت الواجهة الخلفية ZGo على api.zgo.cash استجابة HTTP 503 لكل نقطة نهاية أثناء التحقق من هذه الصفحة. لم يُهجر المشروع، وكان المشرف عليه نشطًا في المجتمع هذا الشهر، لكن تحقّق من أن الخدمة تعمل قبل الاعتماد عليها.

## مقارنة الخيارات

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### كيفية قراءة البطاقات

- **الحفظ** هو ما إذا كان المعالج يحتفظ بـ ZEC الخاصة بك. تعني «غير وصائي» أنها تذهب إلى محفظة تتحكم بها.
- **ZEC المحمي** يعني ما إذا كان بإمكانك تلقي الدفع في المجمّع المحمي. «شفاف فقط» تعني أن المبلغ والعناوين منشورة على سلسلة الكتل.
- **الاستضافة الذاتية** تعني ما إذا كان بإمكانك تشغيل البرنامج بنفسك، من دون شركة وسيطة.
- **رسوم التاجر** لا تشمل Zcash رسوم شبكة، يدفعها أحدهم في كل الحالات.

عندما لا ينشر المزود معلومة ما، يذكر المدخل «غير مذكور» أو «غير موثق» بدلًا من التخمين. وهذا لا يعني «لا».

## [CipherPay](https://www.cipherpay.app)

*اقبل Zcash خلال دقائق، من دون وصاية، ومن دون بيانات للمشتري أو وسيط.*

تعطي CipherPay مفتاح عرض فقط، لذا تذهب المدفوعات مباشرة إلى محفظتك ولا تحتفظ الخدمة بالأموال أبدًا. وتستخدم عنوانًا جديدًا لكل فاتورة.

Orchard فقط. لا يوجد دعم لـ Sapling أو للعناوين الشفافة، رغم أن ملف README في المستودع يذكر Sapling.

تكلف 1% لكل دفعة، ولا شيء إطلاقًا إذا شغّلتها بنفسك. النظام بأكمله مفتوح المصدر، إما كملف ثنائي Rust مع SQLite أو كصورة Docker. لا يُطلب KYC، ولا يحتاج المشترون إلى حساب.

تشمل عمليات الدمج Shopify وWooCommerce وواجهة REST API وصفحة دفع مستضافة وروابط دفع ورمز QR للدفع الشخصي.

هناك أمران يجدر أخذهما في الحسبان. أُطلقت في فبراير 2026 ولم تخضع لأي تدقيق أمني منشور. وفي المستوى المستضاف، يحتفظ المشغّل بمفتاح العرض الخاص بك، لذا يمكنه رؤية مدفوعاتك. تزيل الاستضافة الذاتية ذلك. كما أن المدفوعات المحمية نهائية، لذا يتطلب رد المبلغ أن يعطيك المشتري عنوانًا.

**آخر تحقق:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server معالج مدفوعات عملات مشفرة مفتوح المصدر ومستضاف ذاتيًا.*

الخيار الأقوى من ناحية الحفظ. واجهة المحفظة الخلفية للقراءة فقط ولا تحتفظ بعبارة استرداد أو مفتاح سري، لذا لا يستطيع حتى الخادم المخترق إنفاق أموالك.

يدعم المحمي فقط، بما يشمل Sapling وOrchard والعناوين الموحّدة. ولا يوجد خيار بديل شفاف، لذا لا تخطط للاعتماد عليه.

لتثبيته، تحتاج إلى تفرع btcpay-zcash من Docker على الفرع feat/zec، بالإضافة إلى مفتاح عرض مُصدّر من محفظة مثل Zkool أو Zingo. يتصل افتراضيًا بعقدة lightwalletd بعيدة، أو يمكنك تشغيل Zebra وlightwalletd بنفسك.

ثمة قيد عليك معرفته: تستخدم الإضافة محفظة Zcash واحدة لكل متجر في النسخة، لذا لا تشغّلها على خادم مشترك. ويجري العمل على توفير محافظ منفصلة لكل متجر.

البرنامج نفسه مجاني. تدفع Zcash رسوم الشبكة وتكاليف الاستضافة.

**آخر تحقق:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*معالج Zcash payment مجاني ومستضاف ذاتيًا للتجار عبر الإنترنت، يُشغّل كحاوية Docker أو يُضمّن كحزمة Rust.*

معالج مجاني ومفتوح المصدر (MIT) أنشأه Andrew Arnott، الذي يستخدمه بالفعل لتلقي مدفوعات حقيقية في تطبيقه الخاص.

لا يحتفظ إلا بمفتاح عرض وارد (UIVK). يمكنه رؤية وصول المدفوعات لكنه لا يستطيع إنفاقها، لذا لا يستطيع حتى الخادم المخترق نقل أموالك. ويبقى المفتاح على خادمك الخاص، فلا ترى أي شركة مدفوعاتك.

يحصل كل إتمام للدفع على عنوان موحّد جديد مع مُستقبِلات Sapling وOrchard ومن دون عنوان شفاف. وتذهب المدفوعات مباشرة إلى محفظتك.

لا توجد رسوم أو حساب أو عداد للاستخدام. تدفع Zcash رسوم الشبكة وتكاليف الاستضافة.

يقتصر الأمر على الاستضافة الذاتية: حاوية Docker واحدة، أو حزمة Rust داخل تطبيق تشغّله بالفعل. وتقرأ السلسلة من خادم lightwalletd تختاره، لذا لا تحتاج إلى عقدة كاملة.

يتطلب إعدادها كتابة تعليمات برمجية، لا تثبيت إضافة. يطلب موقعك من الخدمة عنوان دفع ورمز QR عند إتمام الدفع، وتخبر الخدمة موقعك بوصول الأموال عبر خطافات ويب موقعة. توجد مكتبة عميل npm لواجهتي JavaScript وTypeScript الخلفيتين، ومتجر تجريبي [demo store](https://github.com/nerdcash/zcash-payment-demo-store) مفتوح المصدر لتنسخ منه. ولا توجد إضافة Shopify أو WooCommerce، لذا تحتاج إلى التحكم في تعليمات موقعك البرمجية، أو إلى مطور يملك هذا التحكم.

أمور يجدر أخذها في الحسبان. المشروع جديد: بدأ المستودع في يونيو 2026، وإصدار مكتبة عميل npm هو 0.1، ولم تصدر إصدارات موسومة بعد، ولا يوجد تدقيق أمني منشور. لا تتضمن واجهته البرمجية تسجيل دخول خاصًا بها، لذا أبقها على شبكة خاصة ولا تفتحها للإنترنت مطلقًا. وكما هو الحال مع أي دفع محمي، يتطلب رد المبلغ أن يعطيك المشتري عنوانًا.

**آخر تحقق:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo منصة دفع إلكتروني تتيح الدفع مباشرة من عميلك إليك من دون مشاركة أطراف ثالثة.*

نقطة بيع تشغّلها في متصفح، لتحوّل حاسوبًا محمولًا أو جهازًا لوحيًا أو هاتفًا إلى نقطة دفع. توجد أيضًا إضافة WooCommerce وواجهة REST API. طورتها Vergara Technologies ومولتها Zcash Community Grants، بما في ذلك الانتقال من zcashd إلى Zebra.

تنتقل الأموال من العميل مباشرة إلى محفظتك، من دون وسيط.

تدعم المدفوعات المحمية، بما يشمل Sapling وOrchard عبر العناوين الموحّدة، وتتبع ZIP 321. لا يذكر أي مصدر حديث أنها تتعامل مع العناوين الشفافة، لذا لم تعد هذه الصفحة تدّعي ذلك.

لا يمكنك استضافتها ذاتيًا فعليًا. تشغّل ZGo البنية التحتية لـ Zcash نيابةً عنك، ولا تنشر دليلًا للنشر. المصدر متاح علنًا على خادم Git الخاص بالمشرف، رغم أن نسخة GitLab التي يعثر عليها الناس عادةً هي مرآة قديمة تعود إلى 2022.

وليست مجانية أيضًا. تبيع ZGo جلسات مسبقة الدفع، وتتطلب جلسة Pro للميزة WooCommerce، لكن صفحة الأسعار لا يمكن الوصول إليها حاليًا، لذا لم يُذكر أي مبلغ هنا.

**آخر تحقق:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa شبكة مدفوعات تتيح للعملاء إنفاق أصول رقمية، بما فيها Zcash، في متاجر البيع بالتجزئة باستخدام محفظة ذاتية الحفظ.*

Flexa ليست بوابة لإتمام الدفع، لذا فهي ليست بديل مبادلة للخيارات الأخرى هنا. يفتح العميل محفظة تدعم Flexa مثل Zodl، ويعرض رمزًا لمرة واحدة، ثم يمسحه المتجر. لا توجد فاتورة ZEC ولا إضافة للتجارة الإلكترونية.

يحتفظ العميل بعملاته الخاصة حتى لحظة الدفع. أما أنت بصفتك التاجر فلا تتلقى ZEC مطلقًا. وتسدد لك Flexa بعملة تختارها، فتتولى هي جانب العملات المشفرة.

يصف إعلان Flexa نفسه دمج Zcash بأنه يتيح الدفع باستخدام ZEC محمي. ولا يُنشر في أي مكان نوع العنوان الذي تتلقى إليه Flexa.

الرسوم 1% لكل دفعة، وتشمل التحويل والحفظ من دون تكلفة إضافية.

تعمل في الولايات المتحدة، ومنذ يوليو 2026 في 37 دولة وإقليمًا ضمن SEPA. ولم يُذكر ما إذا كان بالإمكان إنفاق ZEC تحديدًا في أوروبا.

**آخر تحقق:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments بوابة دفع بالعملات المشفرة تتيح للتجار قبول Zcash payments والتبرعات بسهولة.*

لا يوجد دعم للمدفوعات المحمية. تطلب وثائقهم منك تعيين عنوان شفاف لـ Zcash، وZEC هي العملة الوحيدة التي يذكرونها تحديدًا بهذا الشكل. كل دفعة تتلقاها تكون منشورة على سلسلة الكتل.

غير وصائية افتراضيًا. تذكر الأسئلة الشائعة لديهم أنهم لا يخزنون الأموال ولا يحتفظون بالمفاتيح الخاصة أبدًا. يتوفر رصيد اختياري خاضع للحفظ، لذا تحقّق من إعدادات حسابك إذا أردت التأكد.

الرسوم 0.5% للدفع المباشر، أو 1% للدفع متعدد العملات أو بسعر ثابت أو لخيار «يدفع المستخدم الرسوم»، إضافة إلى رسوم الشبكة.

متاحة عالميًا باستثناء الأماكن التي يحظرها القانون. لا تحتاج إلى KYC لبدء قبول العملات المشفرة، بل تحتاج إليه فقط لسحب العملات الورقية.

**آخر تحقق:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio بوابة دفع بالعملات المشفرة أدرجت دعم Zcash. معالجة المدفوعات معلّقة حاليًا؛ راجع الإشعار المؤرخ أعلاه.*

> **تعليق المدفوعات — جرى التحقق في 12 نوفمبر 2026.** تذكر Plisio [homepage](https://plisio.net/) أن المدفوعات الواردة والصادرة معلّقة مؤقتًا أثناء أعمال الاستعادة. تحقّق من المزود قبل إرسال الأموال. تُعيد الصفحة المخصصة لـ Zcash حاليًا الخطأ 404؛ وهذا لا يثبت أن ZEC قد أُزيلت من القائمة. آخر مراجعة لتفاصيل الرسوم والحفظ ودعم العناوين كانت في 29 يوليو 2026، ولم يُتحقق منها مجددًا.

تعامل معها على أنها وصائية. تصف مواد Plisio التسويقية الخدمة بأنها غير وصائية، لكن صفحات المساعدة الخاصة بها تصف أرصدة محفوظة على المنصة وتخزينًا باردًا وإجراءات للسحب. تعذر تأكيد ادعاء عدم الوصاية.

لا تذكر Plisio مطلقًا أنواع عناوين Zcash التي تستخدمها، لذا افترض أنها شفافة إلى أن يؤكد أحد خلاف ذلك.

المحفظة مجانية، وتكلفة البوابة وواجهة API هي 0.5%، أما خدمة العلامة البيضاء فتكلف 1.5%. والعلامة البيضاء إعادة تسمية لخدمتهم المستضافة، وليست استضافة ذاتية.

لا تحتاج إلى KYC لتلقي المدفوعات، ولا توجد قائمة منشورة بالدول المحظورة.

**آخر تحقق:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay منصة دفع بالعملات المشفرة تدعم Zcash payments.*

ترفض Binance ZEC المرسلة من عناوين محمية. وهذا الرفض هو سبب ابتكار عناوين TEX.

تخضع الخدمة بالكامل للوصاية. تنتقل المدفوعات خارج السلسلة بين محافظ Binance Pay، وتحتاج إلى حساب Binance موثّق.

التحويلات بين المحافظ مجانية، وتكلف مدفوعات التجار 0.8% بحد أقصى 5 USD، بينما يدفع التجار عبر Mini Program نسبة 1%.

تحقّق من توفرها في منطقتك قبل الاعتماد عليها. لا تتوفر Binance Pay في بعض البلدان والقطاعات، وأُزيلت ZEC من قائمة المستخدمين في فرنسا وإسبانيا وإيطاليا وبولندا منذ 2023، كما تعطلت الخدمة في المنطقة الاقتصادية الأوروبية بموجب MiCA.

**آخر تحقق:** 2026-07-29

## لم تعد تقبل ZEC

كان كلا الخيارين مدرجًا هنا من قبل. جرى التحقق من قائمة العملات الحالية الخاصة بكل مزود في 29 يوليو 2026، وتبيّن أن Zcash لم تعد موجودة لدى أي منهما.

**CoinPayments** لا تدرج ZEC في قائمة العملات v2 أو قائمتها القديمة أو واجهة API للعملات الحالية، كما أن المقالة Zcash تحيل الآن إلى الصفحة الرئيسية.

**CoinGate** لا تدرج ZEC في صفحة العملات المدعومة أو في واجهة API العامة. لم يُعلن عن إزالتها، لذا فالسبب والتاريخ غير معروفين.

إذا أعاد أي منهما Zcash، فأضفها مجددًا مع تاريخ تحقق جديد.

## إبقاء هذه الصفحة دقيقة

يتغير دعم عملات الخصوصية، لذا تعتمد دقة هذه الصفحة على آخر تحقق منها. عند مراجعتها:

1. تحقّق من قائمة العملات أو واجهة API الخاصة بالمزود. كانت القوائم التابعة لجهات خارجية قديمة لكل من المعالجين اللذين أُزيلا أعلاه.
2. تحقّق من أنواع عناوين Zcash المدعومة. عادةً ما يعني «يدعم Zcash» العناوين الشفافة فقط.
3. حدّث تاريخ التحقق في الجدول وفي قسم ذلك المزود.
