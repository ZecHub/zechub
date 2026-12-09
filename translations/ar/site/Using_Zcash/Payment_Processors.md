<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment معالجات

ثماني طرق لقبول ZEC بصفتك تاجرًا، مقارنةً جنبًا إلى جنب. جرى التحقق من كل منها بالرجوع إلى موقع المزوّد وواجهة API الخاصين به في **29 July 2026**. يتغير دعم عملات الخصوصية كثيرًا، لذا تأكد من موقع المزوّد قبل دمج الخدمة.

## أيها تختار

للحصول على أكبر قدر من الخصوصية والتحكم، استخدم **BTCPay Server** أو **CipherPay** تستضيفه بنفسك، أو **Zcash Payment Service** إذا كان بإمكانك إضافة بعض الشيفرات البرمجية إلى موقعك. الخيارات الثلاثة محمية ومفتوحة المصدر، ولا تحتفظ بأي أموال نيابةً عنك.

لقبول المدفوعات في متجر بدلًا من الإنترنت، استخدم **Flexa**.

إذا كنت تريد بوابة مستضافة تقبل المدفوعات الشفافة، فاستخدم **NOWPayments**. علّقت **Plisio** المدفوعات (راجع الإشعار المؤرخ في قسمها أدناه)، لذا لا تخترها الآن.

هناك تنبيه يجدر تكراره: تنشر معالجات الدفع التي تدعم العناوين الشفافة فقط كل مبلغ دفع وعنوان على سلسلة الكتل (blockchain). ومع أي معالج دفع مستضاف غير وصائي، تسلّمه مفتاح العرض (viewing key) الخاص بك، ما يتيح للشركة رؤية مدفوعاتك، رغم أنها لا تستطيع إنفاقها. الاستضافة الذاتية هي الطريقة الوحيدة لتجنب ذلك.

**تحذير بشأن الخدمة ZGo، 29 July 2026.** أعادت الواجهة الخلفية لـ ZGo في api.zgo.cash استجابة HTTP 503 من جميع نقاط النهاية أثناء التحقق من هذه الصفحة. لم يُهجر المشروع، وكان مطوّره نشطًا في المجتمع هذا الشهر، لكن تأكد من أن الخدمة تعمل قبل الاعتماد عليها.

## قارن الخيارات

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvLXBheW1lbnRzLXN1c3BlbmRlZCIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]

### كيفية قراءة البطاقات

- **الحفظ (Custody)** هو ما إذا كان المعالج يحتفظ بـ ZEC الخاص بك. ويعني غير وصائي (non-custodial) أنه يُحوَّل إلى محفظة (wallet) تتحكم فيها.
- **ZEC المحمي (shielded)** هو ما إذا كان بإمكانك تلقي المدفوعات في المجمّع المحمي (pool). أما الشفاف (transparent) فقط فيعني أن المبلغ والعناوين علنية على سلسلة الكتل (blockchain).
- **الاستضافة الذاتية (Self-host)** هي ما إذا كان بإمكانك تشغيل البرنامج بنفسك، من دون وجود شركة وسيطة.
- **رسوم التاجر (Merchant fee)** لا تشمل رسوم شبكة Zcash، التي يدفعها أحدهم في جميع الحالات.

إذا لم ينشر المزوّد معلومةً ما، فسيذكر القسم الخاص به أنها «غير محددة» أو «غير موثقة» بدلًا من التخمين. وهذا لا يعني «لا».

## [CipherPay](https://www.cipherpay.app)

*اقبل Zcash في دقائق، دون وصاية، ومن دون بيانات للمشتري أو وسيط.*

تمنح CipherPay مفتاح عرض للقراءة فقط، لذا تذهب المدفوعات مباشرةً إلى محفظتك ولا تحتفظ الخدمة بالأموال أبدًا. وتستخدم عنوانًا جديدًا لكل فاتورة.

Orchard فقط. لا يوجد دعم لـ Sapling أو للعناوين الشفافة، رغم أن ملف README للمستودع يذكر Sapling.

تبلغ التكلفة 1% عن كل دفعة، ولا شيء على الإطلاق إذا شغّلت الخدمة بنفسك. البرنامج بأكمله مفتوح المصدر، سواءً أكان ملفًا ثنائيًا من نوع Rust مع SQLite أم صورة Docker. ولا يلزم إجراء KYC، كما لا يحتاج المشترون إلى حساب.

تشمل عمليات الدمج Shopify وWooCommerce وواجهة REST API وصفحة الدفع المستضافة وروابط الدفع ورمز QR للدفع حضوريًا.

هناك أمران ينبغي أخذهما في الحسبان. أُطلقت الخدمة في February 2026، ولم يُنشر لها تدقيق أمني. وفي الخطة المستضافة، يحتفظ المشغّل بمفتاح العرض الخاص بك، ما يتيح له رؤية مدفوعاتك. أما الاستضافة الذاتية فتزيل هذا الخطر. كما أن المدفوعات المحمية نهائية، لذا يتطلب رد المبلغ أن يزوّدك المشتري بعنوان.

**آخر تحقق:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server معالج دفع للعملات المشفرة مفتوح المصدر وتستضيفه بنفسك.*

هذا الخيار هو الأقوى من حيث الوصاية. فالواجهة الخلفية لمحفظته للعرض فقط، ولا تحتفظ ببذرة أو مفتاح سري، لذا حتى الخادم المخترق لا يستطيع إنفاق أموالك.

يدعم العناوين المحمية فقط، بما يشمل Sapling وOrchard والعناوين الموحدة. لا يوجد خيار احتياطي شفاف، لذا لا تخطط للاعتماد عليه.

لتثبيته، تحتاج إلى تفرع btcpay-zcash Docker على فرع feat/zec، بالإضافة إلى مفتاح عرض مُصدّر من محفظة مثل Zkool أو Zingo. ويتصل افتراضيًا بعقدة lightwalletd بعيدة، أو يمكنك تشغيل Zebra وlightwalletd بنفسك.

هناك قيد ينبغي معرفته: تستخدم الإضافة محفظة Zcash واحدة لكل متجر على المثيل، لذا لا تشغّلها على خادم مشترك. ويجري العمل على دعم محافظ منفصلة لكل متجر.

البرنامج نفسه مجاني. وتدفع رسوم شبكة Zcash وتكاليف الاستضافة التي تختارها.

**آخر تحقق:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*معالج Zcash payment مجاني وتستضيفه بنفسك للتجار عبر الإنترنت، ويعمل في حاوية Docker أو مضمّنًا في حزمة Rust.*

معالج مجاني ومفتوح المصدر (MIT) بناه Andrew Arnott، الذي يستخدمه بالفعل لتلقي مدفوعات حقيقية في تطبيقه الخاص.

لا يحتفظ المعالج إلا بمفتاح عرض وارد (UIVK). يمكنه رؤية وصول المدفوعات، لكنه لا يستطيع إنفاقها، لذا حتى الخادم المخترق لا يمكنه نقل أموالك. ويبقى المفتاح على خادمك، لذلك لا تستطيع أي شركة رؤية مدفوعاتك أيضًا.

يحصل كل إتمام للدفع على عنوان موحد جديد مع مستقبِلات Sapling وOrchard، ومن دون عنوان شفاف. وتذهب المدفوعات مباشرةً إلى محفظتك.

لا توجد رسوم أو حساب أو حد للاستخدام. وتدفع رسوم شبكة Zcash وتكاليف الاستضافة.

الخدمة مخصصة للاستضافة الذاتية فقط: حاوية Docker واحدة، أو حزمة Rust داخل تطبيق تشغّله بالفعل. وتقرأ السلسلة من خادم lightwalletd تختاره، لذا لا تحتاج إلى عقدة كاملة.

يتطلب إعداد الخدمة كتابة شيفرات، لا تثبيت إضافة. يطلب موقعك من الخدمة عنوان دفع ورمز QR عند إتمام الدفع، وتُعلم الخدمة موقعك بوصول الأموال عبر خطافات ويب موقّعة. ويتوفر عميل npm للواجهات الخلفية JavaScript وTypeScript، بالإضافة إلى [متجر تجريبي](https://github.com/nerdcash/zcash-payment-demo-store) مفتوح المصدر يمكنك الاستفادة منه. لا توجد إضافة لـ Shopify أو WooCommerce، لذا تحتاج إلى التحكم في شيفرة موقعك أو الاستعانة بمطوّر يملك هذا التحكم.

أمور ينبغي أخذها في الحسبان. الخدمة جديدة: بدأ المستودع في June 2026، وإصدار عميل npm هو 0.1، ولم تُنشر أي إصدارات موسومة حتى الآن، كما لم يُنشر لها تدقيق أمني. ولا تتضمن واجهة API الخاصة بها تسجيل دخول، لذا أبقها على شبكة خاصة ولا تفتحها على الإنترنت أبدًا. وكما هو الحال مع أي دفعة محمية، يتطلب رد المبلغ أن يزوّدك المشتري بعنوان.

**آخر تحقق:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo منصة دفع إلكترونية تتيح الدفع مباشرةً من عميلك إليك، من دون تدخل أطراف ثالثة.*

إنها نقطة بيع تعمل في المتصفح، فتحوّل الحاسوب المحمول أو الجهاز اللوحي أو الهاتف إلى نقطة لإتمام الدفع. ويتوفر أيضًا مكوّن إضافي لـ WooCommerce وواجهة REST API. طوّرتها Vergara Technologies ومُوّلت من Zcash Community Grants، بما في ذلك الانتقال من zcashd إلى Zebra.

تنتقل الأموال من العميل مباشرةً إلى محفظتك، من دون وسيط.

تدعم العناوين المحمية، بما يشمل Sapling وOrchard عبر العناوين الموحدة، وتتبع ZIP 321. ولا يذكر أي مصدر حالي أنها تتعامل مع العناوين الشفافة، لذا لم تعد هذه الصفحة تدّعي ذلك.

لا يمكنك استضافتها بنفسك فعليًا. تدير ZGo البنية التحتية لـ Zcash نيابةً عنك، ولا تنشر دليلًا للنشر. الشيفرة متاحة للعامة على خادم Git الخاص بالمطوّر، رغم أن نسخة GitLab التي يعثر عليها الناس عادةً هي مرآة قديمة من عام 2022.

وليست مجانية أيضًا. تبيع ZGo جلسات مسبقة الدفع، وتتطلب جلسة Pro لاستخدام WooCommerce، لكن صفحة الأسعار يتعذر الوصول إليها حاليًا، لذا لم يُذكر أي سعر هنا.

**آخر تحقق:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa شبكة مدفوعات تتيح للعملاء إنفاق الأصول الرقمية، بما فيها Zcash، في متاجر التجزئة باستخدام محفظة ذاتية الوصاية.*

Flexa ليست بوابة لإتمام الدفع، لذا فهي ليست بديل مبادلة للخيارات الأخرى هنا. يفتح العميل محفظة تدعم Flexa مثل Zodl، ويعرض رمزًا لمرة واحدة، ثم يمسحه المتجر. لا توجد فاتورة ZEC ولا إضافة للتجارة الإلكترونية.

يحتفظ العميل بعملاته حتى لحظة الدفع. أما أنت بصفتك تاجرًا، فلا تتلقى ZEC أبدًا. وتسوي Flexa المبلغ معك بالعملة التي تختارها، لذا تتولى هي التعامل مع جانب العملات المشفرة.

يصف إعلان Flexa نفسه تكامل Zcash بأنه يتيح الدفع باستخدام ZEC محمي. ولم يُنشر في أي مكان نوع العنوان الذي تستقبل Flexa الأموال عليه.

تبلغ الرسوم 1% لكل دفعة، ويشمل ذلك التحويل والوصاية من دون تكلفة إضافية.

تعمل الخدمة في الولايات المتحدة، ومنذ July 2026، في 37 دولة وإقليمًا ضمن SEPA. ولم يُذكر ما إذا كان من الممكن إنفاق ZEC تحديدًا في أوروبا.

**آخر تحقق:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments بوابة دفع للعملات المشفرة تتيح للتجار قبول Zcash payments والتبرعات بسهولة.*

لا يوجد دعم للمعاملات المحمية (shielded). وتخبرك وثائقهم بأن تضبط عنوانًا شفافًا (transparent) لـ Zcash، وأن ZEC هي العملة الوحيدة التي يذكرونها على هذا النحو. كل عملية دفع (payment) تتلقاها علنية على سلسلة الكتل (blockchain).

الخدمة غير وصائية افتراضيًا. وتقول الأسئلة الشائعة إنهم لا يخزّنون الأموال ولا يحتفظون بالمفاتيح الخاصة مطلقًا. ويتوفر رصيد وصائي اختياري، لذا تحقق من إعدادات حسابك إذا أردت التأكد.

تبلغ الرسوم 0.5% للدفع المباشر، أو 1% للمدفوعات متعددة العملات أو ذات السعر الثابت أو التي يدفع فيها المستخدم الرسوم، بالإضافة إلى رسوم الشبكة.

الخدمة متاحة عالميًا باستثناء الأماكن التي يحظرها القانون. ولا تحتاج إلى KYC للبدء في قبول العملات المشفرة، لكنك تحتاج إليه لسحب العملات الورقية فقط.

**آخر تحقق:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio بوابة دفع للعملات المشفرة أدرجت دعم Zcash. معالجة المدفوعات معلّقة حاليًا؛ راجع الإشعار المؤرخ أعلاه.*

> **تعليق المدفوعات — جرى التحقق في 12 November 2026.** تذكر Plisio في [صفحتها الرئيسية](https://plisio.net/) أن المدفوعات الواردة والصادرة معلّقة مؤقتًا أثناء تنفيذ أعمال الاستعادة. تحقق من المزوّد قبل إرسال الأموال. وتُرجع الصفحة المخصصة لـ Zcash حاليًا خطأ 404؛ وهذا لا يثبت أن ZEC قد أُزيلت من القائمة. آخر مراجعة لتفاصيل الرسوم والوصاية ودعم العناوين أدناه كانت في 29 July 2026، ولم يُعَد التحقق منها.

تعامل معها على أنها وصائية. يصفها التسويق لدى Plisio بأنها غير وصائية، لكن صفحات المساعدة الخاصة بها تتحدث عن أرصدة محفوظة على المنصة وتخزين بارد وإجراءات للسحب. ولم يتسنَّ التحقق من ادعاء عدم الوصاية.

لا توضح Plisio مطلقًا أنواع عناوين Zcash التي تستخدمها، لذا افترض أنها شفافة إلى أن يؤكد أحد خلاف ذلك.

المحفظة مجانية، وتبلغ تكلفة البوابة وواجهة API نسبة 0.5%، بينما تبلغ نسبة الخدمة ذات العلامة البيضاء 1.5%. والخدمة ذات العلامة البيضاء هي إعادة تسمية لخدمتهم المستضافة، وليست استضافة ذاتية.

لا تحتاج إلى KYC لتلقي المدفوعات، ولم تُنشر قائمة بالدول المقيّدة.

**آخر تحقق:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay منصة للدفع بالعملات المشفرة تدعم Zcash payments.*

ترفض Binance ZEC المرسلة من عناوين محمية. وهذا الرفض هو سبب إنشاء عناوين TEX.

الخدمة وصائية بالكامل. وتتحرك المدفوعات خارج السلسلة بين محافظ Binance Pay، وتحتاج إلى حساب Binance موثّق.

التحويلات بين المحافظ مجانية، وتبلغ تكلفة المدفوعات للتجار 0.8% بحد أقصى 5 USD، بينما يدفع التجار في Mini Program نسبة 1%.

تحقق من توفر الخدمة في منطقتك قبل الاعتماد عليها. لا تتوفر Binance Pay في بعض البلدان والقطاعات، وقد أُزيلت ZEC من قائمة المستخدمين في فرنسا وإسبانيا وإيطاليا وبولندا منذ عام 2023، كما تعطلت الخدمة في المنطقة الاقتصادية الأوروبية بموجب MiCA.

**آخر تحقق:** 2026-07-29

## لم تعد تقبل ZEC

كان هذان الخياران مدرجين هنا من قبل. جرى التحقق من قائمة العملات الحالية لدى كل مزوّد في 29 July 2026، وتبيّن أن Zcash لم تعد مدرجة لدى أي منهما.

**CoinPayments** لا تدرج ZEC في قائمة العملات v2 أو قائمتها القديمة أو واجهة API للعملات الحالية، كما أن مقال Zcash يعيد التوجيه الآن إلى الصفحة الرئيسية.

**CoinGate** لا تدرج ZEC في صفحة العملات المدعومة أو واجهة API العامة. ولم يُعلن عن إزالة العملة من القائمة، لذا فالسبب والتاريخ غير معروفين.

إذا أعاد أي منهما دعم Zcash، فأضفها مجددًا مع تاريخ تحقق جديد.

## الحفاظ على دقة هذه الصفحة

يتغير دعم عملات الخصوصية، لذا تعتمد دقة هذه الصفحة على تاريخ آخر تحقق منها. عند مراجعتها:

1. تحقق من قائمة العملات أو واجهة API الخاصة بالمزوّد. كانت قوائم الجهات الخارجية قديمة بالنسبة إلى كلتا معالجتي الدفع اللتين أزيلتا أعلاه.
2. تحقق من أنواع عناوين Zcash المدعومة. عادةً ما يعني «يدعم Zcash» أن العناوين الشفافة وحدها مدعومة.
3. حدّث تاريخ التحقق في الجدول وفي قسم المزوّد المعني.
