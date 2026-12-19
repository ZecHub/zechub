<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# العقد الكاملة (Full Nodes)

## خلاصة

- تحتفظ العقدة الكاملة بنسخة كاملة من سلسلة كتل Zcash، وتتحقق من كل كتلة ومعاملة جديدة وفق قواعد الإجماع.
- Zebra (`zebrad`) هي العقدة التي ينبغي تثبيتها اليوم. Zakura تنفيذ ثانٍ متفرّع من Zebra.
- أُحيلت zcashd إلى التقاعد. وقد بلغ برنامجها حد الإيقاف عند انتهاء الدعم في 18 July 2026 عند ارتفاع الكتلة 3417100، ولم تعد تلك العقد تبدأ التشغيل.
- أصبحت العقدة والمحفظة برنامجين منفصلين. تعمل [Zallet](https://github.com/zcash/zallet) على عقدة، وتحتفظ بالمفاتيح.
- يمنحك تشغيل عقدتك الخاصة تحققًا مستقلًا ويزيل الحاجة إلى الوثوق بخادم شخص آخر.


## الإصدارات وترقيات الشبكة

ثبّت دائمًا **أحدث إصدار** من صفحة الإصدارات الخاصة بالمشروع GitHub. تتوقف إصدارات Zebra وZakura عن العمل على Mainnet عند ارتفاع كتلة مدمج لانتهاء الدعم (غالبًا بعد بضعة أسابيع فقط من الإصدار)، لذا يصبح رقم الإصدار المنقول من دليل قديمًا.

- إصدارات [Zebra](https://github.com/ZcashFoundation/zebra/releases)
- إصدارات [Zakura](https://github.com/zakura-core/zakura/releases)

> **ترقية NU8**  
> تُفعَّل NU8 على Mainnet عند الكتلة **3,685,000** (حوالي 03:22 UTC في 17 December 2026).  
> - تدعمها Zebra 8.0.0 والإصدارات الأحدث. يجب أن تشغّل عقد Mainnet إصدارًا يدعم NU8 لمتابعة سلسلة الإجماع بعد ذلك الارتفاع.  
> - تدعمها Zakura 1.10.0 والإصدارات الأحدث.  
>  
> تضيف NU8 معاملات V7 ومدفوعات شفافة ما بعد الكم (تواقيع Bonsai). لا يزال بالإمكان نقل الأموال الموجودة بالفعل في Sapling إلى الخارج، لكن لا يمكن إدخال قيمة جديدة إلى المجمّع Sapling.  
>  
> **قاعدة البيانات (Zebra):** تنقل Zebra 8.0.0 قاعدة بيانات الحالة من التنسيق v29 إلى v30 عند التشغيل الأول (ولا يلزم إعادة المزامنة). النقل باتجاه واحد — لا تستطيع الإصدارات الأقدم قراءة v30. أنشئ نسخة احتياطية من `state/v29` (خارج مجلد ذاكرة التخزين المؤقت) قبل الترقية. تتطلب الترقية مباشرة من Zebra 6.x إعادة مزامنة كاملة.  
>  
> راجع صفحات الإصدارات أعلاه لمعرفة الإصدار الحالي وأي مواعيد لاحقة لانتهاء الدعم.

## شرح أساسي

العقدة الكاملة برنامج يشغّل نسخة كاملة من سلسلة كتل عملة مشفرة، ما يتيح لك الوصول إلى مزايا البروتوكول.

وتحتفظ بسجل كامل لكل معاملة حدثت منذ التكوين، ولذلك تستطيع التحقق من صحة المعاملات والكتل الجديدة التي تُضاف إلى سلسلة الكتل.

## تطبيقات العقد

### Zebra

Zebra تطبيق مستقل وجاهز للإنتاج لعقدة كاملة لبروتوكول Zcash، أنشأته Zcash Foundation وكُتب بلغة Rust. وبما أن zcashd أُحيلت إلى التقاعد، فإن Zebra (`zebrad`) هي العقدة الكاملة الموصى بها لعمليات النشر الجديدة.

تتحقق Zebra من الكتل والمعاملات، وتشارك في شبكة الند للند، وتوفر واجهة RPC للتطبيقات. والمحفظة مكوّن منفصل: تعمل [Zallet](https://github.com/zcash/zallet) على عقدة Zebra وتتولى المفاتيح والأرصدة. وهذا يحل محل zcashd، الذي كان يجمع العقدة والمحفظة في عملية واحدة.

لتقديم الخدمة للمحافظ الخفيفة المحمية، تعمل العقدة إلى جانب مفهرس، إما [lightwalletd](https://github.com/zcash/lightwalletd) الراسخ أو [Zaino](/zcash-tech/zaino) الأحدث.

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[كتاب Zebra](https://zebra.zfnd.org)  
[Zebra العقدة الكاملة](/zcash-tech/zebra-full-node) — خطوات التثبيت والإعداد ومتطلبات الأجهزة

### Zakura

Zakura عقدة كاملة ثانية متوافقة مع الإجماع، متفرعة من Zebra وطورتها Valar Group بالتعاون مع Project Tachyon. وهي تتبع قواعد البروتوكول نفسها، وتضيف مزامنة أسرع وتشذيب الكتل وطبقة توافق RPC لـ zcashd. راجع عقدة [Zakura](/zcash-tech/zakura-node).

### zcashd (متقاعدة)

> **ملاحظة:** أُحيلت zcashd إلى التقاعد. وقد Electric Coin Company [أعلنتا الإهمال](https://z.cash/support/zcashd-deprecation/)، وبلغ الإيقاف التلقائي عند انتهاء الدعم حدّه في 18 July 2026 عند ارتفاع الكتلة 3417100. أُغلقت كل عقدة zcashd 6.20.0 غير معدّلة عند ذلك الارتفاع وترفض إعادة التشغيل. لا يدعم البرنامج NU6.3. استخدم Zebra. إذا كنت تملك zcashd `wallet.dat`، فاتبع [دليل الترحيل: zcashd إلى zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

كانت zcashd التطبيق الأصلي للعقدة الكاملة الخاصة بـ Zcash، وقد طورتها وصانتها Electric Coin Company. ولم يعد استخدامها ممكنًا على الشبكة الرئيسية.

[كتاب zcashd](https://zcash.github.io/zcash/) (تاريخي)  
[توثيق RPC](https://zcash.github.io/rpc/) (تاريخي)

## الآثار العملية

### الشبكة

من خلال تشغيل عقدة كاملة، تساعد على تقوية شبكة Zcash بدعم لامركزيتها. ويساعد ذلك على منع السيطرة العدائية ويحافظ على قدرة الشبكة على الصمود أمام بعض أشكال التعطيل.

تتيح خوادم DNS seeders قائمة بعقد أخرى موثوقة. وتشغّل خوادم seeders التابعة لـ Zcash Foundation برنامج [Zeeder](https://github.com/ZcashFoundation/zeeder)، وهو خادم DNS seeder مكتوب بلغة Rust حل محل dnsseeder المستند إلى CoreDNS. تُنشر صوره باسم `zfnd/zeeder`، ويجري إيقاف الاسم الأقدم `zfnd/dnsseeder`.

### إحصاءات الشبكة

أمثلة على منصات تتيح الوصول إلى بيانات شبكة Zcash:

- لوحة معلومات [ZecHub](https://zechub.wiki/dashboard)
- إحصاءات سلسلة [ZecHub](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- بيانات شبكة [Coin Metrics](https://docs.coinmetrics.io/network-data/network-data-overview)

يمكنك أيضًا المساهمة بتشغيل الاختبارات أو اقتراح التحسينات أو توفير المقاييس.

### التعدين

يحتاج المعدّنون إلى عقدة كاملة للوصول إلى واجهات RPC المرتبطة بالتعدين، مثل `getblocktemplate` و`getmininginfo`.

اقرأ [دليل التعدين](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) أو انضم إلى قسم منتدى المعدّنين [Zcash](https://forum.zcashcommunity.com/c/mining/13).

### الخصوصية

يتيح لك تشغيل عقدة كاملة التحقق بشكل مستقل من جميع المعاملات والكتل على شبكة Zcash، ويجنبك بعض مخاطر الخصوصية المرتبطة بخدمات الجهات الخارجية.

يمكنك أيضًا الاتصال بالشبكة عبر [Tor](https://zcash.github.io/zcash/user/tor.html)، ما يتيح لمستخدمين آخرين الوصول إلى عقدتك عبر عنوان `.onion`.

## أخطاء شائعة

- بناء zcashd باتباع تعليمات قديمة وتوقع تشغيل عقدة صالحة. تتوقف تلك الملفات التنفيذية عند ارتفاع الإهمال.
- تشغيل عقدة وافتراض أن محفظتك على الهاتف المحمول تستخدمها الآن. تواصل المحفظة الخفيفة مع الخادم الذي أُعدت عليه إلى أن توجهها إلى عقدتك الخاصة. راجع [عقد المحافظ الخفيفة](/zcash-tech/lightwallet-nodes).
- تشغيل `zebrad` وحدها وتوقع اتصال المحافظ الخفيفة. تحتاج العقدة إلى مفهرس بجانبها، إما lightwalletd أو [Zaino](/zcash-tech/zaino).
- البحث عن واجهات RPC الخاصة بالمحفظة على العقدة. انتقلت المفاتيح والأرصدة إلى Zallet.

## أدلة ذات صلة

**الإعداد والخيارات**
- [Zebra العقدة الكاملة](/zcash-tech/zebra-full-node) — تثبيت العقدة الموصى بها وإعدادها وتشغيلها
- [تشغيل عقدة كاملة على Raspberry Pi 4 (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [عقدة كاملة محصّنة Zebra](/guides/hardened-zebrad) — عزل systemd
- [مجموعة Z3](/zcash-tech/z3-stack) — حزمة Zebra + Zallet (+ Zaino اختياري)
- [تشغيل خدمات Zcash على NixOS](/guides/zcash-nixos)
- [عقدة Zakura](/zcash-tech/zakura-node)

**الترحيل والتشغيل**
- [دليل الترحيل: zcashd إلى zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [دليل عملي: RPC لعقدة Zcash وفهرسة سلسلة الكتل](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — عمليات النشر باستخدام Kubernetes / Docker Compose

**مكونات ذات صلة**
- [عقد المحافظ الخفيفة](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Zcash مزامنة المحافظ](/zcash-tech/zcash-wallet-syncing)
- [Zcash دليل التعدين](/using-zcash/zcash-mining-guide)

## مزيد من التعلّم

- [وثائق الدعم](https://zcash.readthedocs.io/en/latest/)
- خادم [Discord](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
