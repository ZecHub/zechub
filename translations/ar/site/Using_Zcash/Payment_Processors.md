<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="تحرير الصفحة"/>
</a>

# معالجو Zcash Payment

ثماني طرق لقبول ZEC بصفتك تاجرًا، مقارنةً جنبًا إلى جنب. جرى التحقق من كل منها عبر موقع المزود وواجهة API الخاصة به في **29 July 2026**. يتغير دعم عملات الخصوصية باستمرار، لذا تأكد من موقع المزود قبل إجراء التكامل.

## أيّها تختار

للحصول على أكبر قدر من الخصوصية والتحكم، استخدم **BTCPay Server**، أو **CipherPay** مستضافًا ذاتيًا، أو **Zcash Payment Service** إذا أمكنك إضافة قليل من الشيفرة إلى موقعك. الخيارات الثلاثة محمية ومفتوحة المصدر، ولا تحتفظ بأموالك.

لقبول المدفوعات في متجر بدلًا من الإنترنت، استخدم **Flexa**.

للحصول على بوابة مستضافة تقبل المدفوعات الشفافة، استخدم **NOWPayments**. علّقت **Plisio** المدفوعات (راجع الإشعار المؤرخ في مدخلها أدناه)، لذا لا تخترها في الوقت الحالي.

يجدر تكرار تنبيه واحد: ينشر المعالج الذي يدعم المدفوعات الشفافة فقط كل مبلغ دفع وعنوان على سلسلة الكتل. ومع أي معالج مستضاف غير وصائي، تسلّمه مفتاح العرض الخاص بك، وبذلك تستطيع الشركة الاطلاع على مدفوعاتك مع أنها لا تستطيع إنفاقها. الاستضافة الذاتية هي الطريقة الوحيدة لتجنب ذلك.

**تحذير بشأن خدمة ZGo، 29 يوليو 2026.** أعادت الواجهة الخلفية لـ ZGo على api.zgo.cash استجابة HTTP 503 من جميع نقاط النهاية أثناء مراجعة هذه الصفحة. لم يُهجر المشروع، وكان القائم عليه نشطًا في المجتمع هذا الشهر، لكن تأكد من أن الخدمة تعمل قبل الاعتماد عليها.

## مقارنة الخيارات

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJ、IDEuNSUgd2hpdGUgbGFiZWwiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBLWUMgdG8gcmVjZWl2ZSJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6IiIsImluaXRpYWwiOiJQIn0seyJuYW1lIjoiQmluYW5jZSBQYXkiLCJocmVmIjoiaHR0cHM6Ly9wYXkuYmluYW5jZS5jb20vZW4iLCJhbmNob3IiOiJiaW5hbmNlLXBheSIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvZGlhbCwgb2ZmLWNoYWluIl0sWyJTaGllbGRlZCBaRUMiLCJObywgc2hpZWxkZWQgZGVwb3NpdHMgcmVqZWN0ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCJGcmVlIHdhbGxldCB0byB3YWxsZXQsIDAuOCUgcGF5b3V0cyJdLFsiUmVnaW9ucyAvIEtZQyIsIkdlby1yZXN0cmljdGVkLCBaRUMgZGVsaXN0ZWQgaW4gRlIsIEVTLCBJVCwgUEwiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIvY29udGVudC1pbWFnZXMvYmluYW5jZXBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn1dXQ==]]

### كيفية قراءة البطاقات

- **الحفظ الوصائي (Custody)** هو ما إذا كان معالج الدفع يحتفظ بـ ZEC الخاص بك. يعني غير وصائي أنه يُرسل إلى محفظة تتحكم بها.
- **ZEC المحمي** هو ما إذا كان بإمكانك تلقي المدفوعات في المجمّع المحمي. وتعني الشفافية فقط أن المبلغ والعناوين معلنة على سلسلة الكتل.
- **الاستضافة الذاتية (Self-host)** هي ما إذا كان بإمكانك تشغيل البرنامج بنفسك، من دون وجود شركة وسيطة.
- **رسوم التاجر (Merchant fee)** لا تشمل رسوم شبكة Zcash، التي يدفعها أحدهم في كل الحالات.

إذا لم ينشر المزوّد معلومة ما، يذكر المدخل أنها «غير مذكورة» أو «غير موثقة» بدلًا من التخمين. وهذا لا يعني «لا».

## [CipherPay](https://www.cipherpay.app)

*اقبل Zcash خلال دقائق، من دون وصاية، ومن دون بيانات المشتري، ومن دون وسيط.*

تمنح CipherPay مفتاح عرض فقط، لذا تذهب المدفوعات مباشرة إلى محفظتك الخاصة ولا تحتفظ الخدمة بالأموال أبدًا. وتستخدم عنوانًا جديدًا لكل فاتورة.

Orchard فقط. لا يوجد دعم لـ Sapling أو للمدفوعات الشفافة، رغم أن ملف README في المستودع يذكر Sapling.

تكلف الخدمة 1% لكل دفعة، ولا شيء إطلاقًا إذا شغّلتها بنفسك. كل مكوناتها مفتوحة المصدر، وتتوفر كملف ثنائي Rust مع SQLite أو كصورة Docker. ولا تتطلب التحقق من الهوية (KYC)، كما لا يحتاج المشترون إلى حساب.

تشمل عمليات الدمج Shopify وWooCommerce وواجهة REST API وصفحة دفع مستضافة وروابط دفع ورمز QR للدفع الشخصي.

هناك أمران ينبغي مراعاتهما. أُطلقت الخدمة في فبراير 2026، ولم يُنشر لها أي تدقيق أمني. وفي الباقة المستضافة، يحتفظ المشغّل بمفتاح العرض الخاص بك، لذا يمكنه الاطلاع على مدفوعاتك. تزيل الاستضافة الذاتية ذلك. كما أن المدفوعات المحمية نهائية، لذا يتطلب رد المبلغ أن يمنحك المشتري عنوانًا.

**آخر تحقق:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server معالج مدفوعات عملات مشفرة مفتوح المصدر ومستضاف ذاتيًا.*

إنه الخيار الأقوى من حيث الحفظ. واجهة المحفظة الخلفية للقراءة فقط، ولا تحتفظ ببذرة أو مفتاح سري، لذا لا يستطيع حتى خادم مخترق إنفاق أموالك.

يدعم المدفوعات المحمية فقط، بما يشمل Sapling وOrchard والعناوين الموحدة. ولا يوجد خيار شفاف بديل، لذا لا تخطط للاعتماد عليه.

لتثبيته، تحتاج إلى تفرع btcpay-zcash Docker على الفرع feat/zec، بالإضافة إلى مفتاح عرض مُصدّر من محفظة مثل Zkool أو Zingo. ويتصل افتراضيًا بعقدة lightwalletd بعيدة، أو يمكنك تشغيل Zebra وlightwalletd بنفسك.

هناك قيد عليك معرفته: تستخدم الإضافة محفظة Zcash واحدة لكل متجر على نسخة واحدة، لذا لا تشغّلها على خادم مشترك. ويجري العمل على توفير محافظ منفصلة لكل متجر.

لا تفرض البرمجية نفسها أي رسوم. تدفع Zcash رسوم الشبكة وتكاليف الاستضافة.

**آخر تحقق:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*معالج Zcash payment مجاني ومستضاف ذاتيًا للتجار عبر الإنترنت، يُشغّل في حاوية Docker أو يُضمّن كحزمة Rust.*

معالج مجاني ومفتوح المصدر (MIT) أنشأه Andrew Arnott، ويستخدمه بالفعل لقبول مدفوعات حقيقية في تطبيقه الخاص.

لا يحتفظ إلا بمفتاح عرض وارد (UIVK). يمكنه رؤية وصول المدفوعات، لكنه لا يستطيع إنفاقها، لذا لا يستطيع حتى الخادم المخترق نقل أموالك. ويبقى المفتاح على خادمك الخاص، لذلك لا تستطيع أي شركة الاطلاع على مدفوعاتك أيضًا.

يحصل كل إتمام دفع على عنوان موحد جديد بمستقبلات Sapling وOrchard، من دون عنوان شفاف. وتذهب المدفوعات مباشرة إلى محفظتك الخاصة.

لا توجد رسوم أو حساب أو حد للاستخدام. تدفع Zcash رسوم الشبكة وتكاليف الاستضافة.

تتوفر الخدمة للاستضافة الذاتية فقط: حاوية Docker واحدة، أو حزمة Rust داخل تطبيق تشغّله بالفعل. وتقرأ السلسلة من خادم lightwalletd تختاره، لذا لا تحتاج إلى عقدة كاملة.

يتطلب إعدادها كتابة شيفرة، وليس تثبيت إضافة. يطلب موقعك عنوان دفع ورمز QR من الخدمة عند إتمام الدفع، ثم تخبر الخدمة موقعك بوصول الأموال عبر خطافات ويب موقعة. يتوفر عميل npm للواجهات الخلفية JavaScript وTypeScript، كما يتوفر [متجر تجريبي](https://github.com/nerdcash/zcash-payment-demo-store) مفتوح المصدر للاقتباس منه. لا تتوفر إضافة Shopify أو WooCommerce، لذا تحتاج إلى التحكم بشيفرة موقعك، أو الاستعانة بمطور يتحكم بها.

أمور ينبغي مراعاتها. الخدمة حديثة: بدأ المستودع في يونيو 2026، وعميل npm بإصدار 0.1، ولم تصدر إصدارات موسومة بعد، كما لم يُنشر أي تدقيق أمني. لا تتضمن واجهة API تسجيل دخول خاصًا بها، لذا أبقها على شبكة خاصة ولا تفتحها أبدًا للإنترنت. وكما في أي دفعة محمية، يتطلب رد المبلغ أن يمنحك المشتري عنوانًا.

**آخر تحقق:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo منصة للدفع الإلكتروني تتيح الدفع مباشرة من عميلك إليك، من دون تدخل أطراف ثالثة.*

نقطة بيع تعمل في المتصفح، فتحوّل الحاسوب المحمول أو الجهاز اللوحي أو الهاتف إلى منصة للدفع. يتوفر أيضًا مكوّن إضافي لـ WooCommerce وواجهة REST API. أنشأتها Vergara Technologies ومُوّلت من Zcash Community Grants، بما في ذلك الانتقال من zcashd إلى Zebra.

تنتقل الأموال من العميل مباشرة إلى محفظتك، من دون وسيط.

تدعم المدفوعات المحمية، بما يشمل Sapling وOrchard عبر العناوين الموحدة، وتتبع ZIP 321. لا يذكر أي مصدر حديث أنها تتعامل مع العناوين الشفافة، لذا لم تعد هذه الصفحة تدّعي ذلك.

لا يمكنك استضافتها ذاتيًا عمليًا. تتولى ZGo تشغيل بنية Zcash التحتية نيابة عنك، ولم تنشر دليلًا للنشر. الشيفرة متاحة للعامة على خادم Git الخاص بالقائم على المشروع، رغم أن نسخة GitLab التي يعثر عليها الناس عادةً هي مرآة قديمة من عام 2022.

وليست مجانية أيضًا. تبيع ZGo جلسات مسبقة الدفع وتتطلب جلسة Pro لاستخدام WooCommerce، لكن صفحة الأسعار لا يمكن الوصول إليها حاليًا، لذا لم يُذكر أي مبلغ هنا.

**آخر تحقق:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa شبكة مدفوعات تتيح للعملاء إنفاق الأصول الرقمية، بما فيها Zcash، في متاجر البيع بالتجزئة باستخدام محفظة ذاتية الحفظ.*

Flexa ليست بوابة لإتمام الدفع، لذا لا تُعد بديلًا عن الخيارات الأخرى هنا. يفتح العميل محفظة تدعم Flexa، مثل Zodl، ويعرض رمزًا لمرة واحدة ليمسحه المتجر. لا توجد فاتورة ZEC ولا إضافة للتجارة الإلكترونية.

يحتفظ العميل بعملاته حتى لحظة الدفع. وبصفتك تاجرًا، لن تتلقى ZEC أبدًا. تسوّي Flexa الدفعة معك بالعملة التي تختارها، لذا تتولى هي الجانب المرتبط بالعملات المشفرة.

يصف إعلان Flexa نفسه عملية دمج Zcash بأنها تتيح الدفع باستخدام ZEC محمي. ولا يُنشر في أي مكان نوع العنوان الذي تستقبل إليه Flexa.

تبلغ الرسوم 1% لكل دفعة، وتشمل التحويل والحفظ من دون تكلفة إضافية.

تعمل الخدمة في الولايات المتحدة، ومنذ يوليو 2026 في 37 دولة وإقليمًا ضمن SEPA. ولم يُذكر ما إذا كان بالإمكان إنفاق ZEC تحديدًا في أوروبا.

**آخر تحقق:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments بوابة دفع للعملات المشفرة تتيح للتجار قبول Zcash payments والتبرعات بسهولة.*

لا يوجد دعم للمحمي. تخبرك وثائقهم بتعيين عنوان شفاف لـ Zcash، وZEC هي العملة الوحيدة التي يذكرونها على هذا النحو. كل دفعة تتلقاها تكون علنية على سلسلة الكتل.

الخدمة غير وصائية افتراضيًا. يذكر قسم الأسئلة الشائعة أنهم لا يخزنون الأموال ولا يحتفظون بالمفاتيح الخاصة أبدًا. ويتوفر رصيد اختياري تحت الوصاية، لذا تحقق من إعدادات حسابك إذا أردت التأكد.

تبلغ الرسوم 0.5% للدفع المباشر، أو 1% للمدفوعات متعددة العملات أو ذات السعر الثابت أو التي «يدفع المستخدم رسومها»، إضافة إلى رسوم الشبكة.

الخدمة متاحة عالميًا باستثناء الأماكن التي يحظرها القانون. لا تحتاج إلى التحقق من الهوية (KYC) للبدء بقبول العملات المشفرة، بل تحتاج إليه فقط لسحب العملات النقدية.

**آخر تحقق:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio بوابة دفع للعملات المشفرة أدرجت دعم Zcash. معالجة المدفوعات معلّقة حاليًا؛ راجع الإشعار المؤرخ أعلاه.*

> **المدفوعات معلّقة — جرى التحقق في 12 نوفمبر 2026.** تفيد Plisio[الصفحة الرئيسية](https://plisio.net/) بأن المدفوعات الواردة والصادرة معلّقة مؤقتًا أثناء أعمال الاستعادة. تحقق من المزوّد قبل إرسال الأموال. تعيد الصفحة المخصصة لـ Zcash حاليًا الخطأ 404؛ وهذا لا يثبت أن ZEC قد أُزيلت من القائمة. آخر مراجعة لتفاصيل الرسوم والحفظ ودعم العناوين كانت في 29 يوليو 2026، ولم يُعَد التحقق منها.

تعامل معها على أنها وصائية. تصف مواد Plisio التسويقية الخدمة بأنها غير وصائية، لكن صفحات المساعدة التابعة لها تصف أرصدة تحتفظ بها المنصة وتخزينًا باردًا وإجراءات للسحب. ولم يتسنَّ تأكيد ادعاء عدم الوصاية.

لا توضح Plisio أبدًا أنواع عناوين Zcash التي تستخدمها، لذا افترض أنها شفافة إلى أن يؤكد أحد خلاف ذلك.

المحفظة مجانية، وتبلغ تكلفة البوابة وواجهة API نسبة 0.5%، بينما تبلغ تكلفة White Label نسبة 1.5%. وWhite Label هو إعادة تسمية لخدمتهم المستضافة، وليس استضافة ذاتية.

لا تحتاج إلى التحقق من الهوية (KYC) لتلقي المدفوعات، ولم تُنشر قائمة بالدول المحظورة.

**آخر تحقق:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay منصة للمدفوعات بالعملات المشفرة تدعم Zcash payments.*

ترفض Binance ZEC المُرسلة من عناوين محمية. وهذا الرفض هو سبب إنشاء عناوين TEX.

الخدمة وصائية بالكامل. تنتقل المدفوعات خارج السلسلة بين محافظ Binance Pay، وتحتاج إلى حساب Binance موثّق.

التحويلات من محفظة إلى محفظة مجانية، وتكلف مدفوعات التجار 0.8% بحد أقصى 5 USD، بينما يدفع التجار عبر Mini Program نسبة 1%.

تحقق من توفر الخدمة في منطقتك قبل الاعتماد عليها. لا تتوفر Binance Pay في بعض البلدان والقطاعات، وقد أُزيلت ZEC من قائمة المستخدمين في فرنسا وإسبانيا وإيطاليا وبولندا منذ 2023، كما تعطلت الخدمة في المنطقة الاقتصادية الأوروبية بموجب MiCA.

**آخر تحقق:** 2026-07-29

## لم تعد تقبل ZEC

أُدرج هذان الخياران هنا سابقًا. جرى التحقق من قائمة العملات الحالية لدى كل مزوّد في 29 يوليو 2026، وتبيّن أن Zcash لم تعد مدرجة لدى أيّ منهما.

**CoinPayments** لا تدرج ZEC في قائمة عملات الإصدار v2 أو قائمتها القديمة أو واجهة API للعملات الحالية، كما أن مقالة Zcash تحوّل الآن إلى الصفحة الرئيسية.

**CoinGate** لا تدرج ZEC في صفحة العملات المدعومة أو واجهة API العامة. لم يُعلن عن إزالتها من القائمة، لذلك لا يُعرف السبب أو التاريخ.

إذا أعاد أي منهما Zcash، فأضفها مجددًا مع تاريخ تحقق جديد.

## إبقاء هذه الصفحة دقيقة

يتغير دعم عملات الخصوصية، لذا تعتمد دقة هذه الصفحة على آخر تحقق منها. عند مراجعتها:

1. تحقق من قائمة العملات أو واجهة API الخاصة بالمزوّد. كانت قوائم الجهات الخارجية قديمة لكل من المعالجين اللذين أزيلا أعلاه.
2. تحقق من أنواع عناوين Zcash المدعومة. تعني عبارة «يدعم Zcash» عادةً العناوين الشفافة فقط.
3. حدّث تاريخ التحقق في الجدول وفي القسم الخاص بذلك المزوّد.
