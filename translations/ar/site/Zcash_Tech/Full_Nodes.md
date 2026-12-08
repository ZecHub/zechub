<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# العقد الكاملة

تحتفظ العقدة الكاملة (full node) بنسخة كاملة من سلسلة كتل Zcash، وتتحقق من كل كتلة ومعاملة جديدة وفق قواعد الإجماع. عندما تشغّل عقدتك الخاصة، فإنك تتحقق من السلسلة بنفسك بدلًا من الوثوق بخادم شخص آخر.

## لمحة سريعة

<FaqGlance items='[{"label":"Zebra · Recommended","text":"Zcash Foundation, written in Rust. Independent implementation. Wallet is separate (Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · Alternative","text":"Valar Group with Project Tachyon. Consensus-compatible fork of Zebra, wallet separate.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · Retired","text":"Electric Coin Company. Original implementation with the wallet built in. Halted on 18 July 2026.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **أيّها تستخدم:** ثبّت Zebra (`zebrad`) اليوم. لم يعد zcashd متاحًا: فقد وصل إلى موعد الإيقاف عند انتهاء الدعم في 18 July 2026 عند ارتفاع الكتلة 3417100، ولم تعد تلك العقد تبدأ التشغيل. أصبح برنامج العقدة وبرنامج المحفظة منفصلين الآن، ويعمل Zallet مع عقدة ويحتفظ بالمفاتيح.

## المزامنة والمتطلبات

| | Zebra | Zakura |
|---|---|---|
| **أحدث إصدار** | 7.0.0 (30 Oct 2026) | 1.8.3 (5 Nov 2026) |
| **المزامنة الأولية** | من التكوين، نحو 20 ساعة وفق مقارنة المشروع نفسه لـ Zakura | أسرع بنحو 5 أضعاف، وفق Zakura |
| **بدء سريع** | لا يوجد | لقطات السلسلة: يستغرق تنزيل الأرشيف نحو 37 دقيقة، والنسخة المشذّبة أقل من دقيقتين |
| **مساحة القرص (الشبكة الرئيسية)** | نحو 300 GB، وتزداد | نحو 11 GB باستخدام لقطة مشذّبة |
| **الأجهزة** | يُوصى بـ 4 أنوية و16 GB من RAM (الحد الأدنى نواتان و4 GB) | راجع [دليل التنزيل](https://zakura.com/download/) |
| **المنافذ** | 8233 للشبكة الرئيسية، و18233 لشبكة الاختبار | منافذ البروتوكول نفسها |
| **المزيد** | [Zebra عقدة كاملة](/zcash-tech/zebra-full-node) | [Zakura عقدة](/zcash-tech/zakura-node) |

سرعات المزامنة وأوقات اللقطات الخاصة بـ Zakura هي أرقام يوردها المشروع نفسه، وليست نتائج اختبارات مستقلة.

> **ترقية NU7:** فُعّل NU7 على الشبكة الرئيسية في November 6, 2026 عند ارتفاع الكتلة 3,543,405، ويدعمه Zebra 7.0.0. يجب أن تشغّل عقد الشبكة الرئيسية إصدارًا يدعم NU7 لمتابعة سلسلة الإجماع. كما ينقل Zebra 7 قاعدة بياناته من التنسيق v28 إلى v29 عند بدء التشغيل للمرة الأولى، من دون إعادة المزامنة، لكن Zebra 6.x لا يستطيع قراءة v29، لذا فإن الرجوع إلى إصدار أقدم يعني إعادة مزامنة كاملة. أنشئ نسخة احتياطية من دليل `state/v28` قبل الترقية. تحقّق من إصدارات [Zebra](https://github.com/ZcashFoundation/zebra/releases) لمعرفة الإصدار الحالي.

## ما الذي تفعله العقدة الكاملة

تشغّل العقدة الكاملة نسخة كاملة من سلسلة الكتل وتتيح لك الوصول إلى ميزات البروتوكول. وهي تحتفظ بسجل كامل لكل معاملة منذ التكوين، ما يتيح لها التحقق من صحة المعاملات والكتل الجديدة عند إضافتها.

## التطبيقات

### Zebra

Zebra عقدة كاملة مستقلة وجاهزة للاستخدام في بيئات الإنتاج، أنشأتها Zcash Foundation وكُتبت بلغة Rust. وهي تتحقق من الكتل والمعاملات، وتشارك في شبكة الند للند، وتوفّر واجهة RPC للتطبيقات.

المحفظة مكوّن منفصل: يعمل [Zallet](https://github.com/zcash/zallet) مع عقدة Zebra ويتولى المفاتيح والأرصدة. وهذا يحل محل zcashd، الذي كان يجمع العقدة والمحفظة في عملية واحدة.

لتقديم الخدمة إلى المحافظ الخفيفة المحمية، تعمل العقدة إلى جانب مفهرس: المفهرس المعتمد [lightwalletd](https://github.com/zcash/lightwalletd) أو المفهرس الأحدث [Zaino](/zcash-tech/zaino).

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [كتاب Zebra](https://zebra.zfnd.org)، لتعليمات الإعداد
- [Zebra عقدة كاملة](/zcash-tech/zebra-full-node): خطوات التثبيت والتهيئة ومتطلبات الأجهزة

### Zakura

Zakura عقدة كاملة ثانية متوافقة مع الإجماع، متفرعة من Zebra ويطوّرها Valar Group بالتعاون مع Project Tachyon. وتتبع قواعد البروتوكول نفسها، وتضيف مزامنة أسرع وتشذيبًا للكتل وطبقة توافق RPC لـ zcashd. راجع [Zakura عقدة](/zcash-tech/zakura-node).

### zcashd (متوقفة)

> **توقّف zcashd عن العمل.** أعلنت Electric Coin Company [عن إيقافه](https://z.cash/support/zcashd-deprecation/). وصل الإيقاف التلقائي عند انتهاء الدعم إلى موعده في 18 July 2026 عند ارتفاع الكتلة 3417100: توقفت جميع عقد zcashd 6.20.0 التي لم تُعدّل عند هذا الارتفاع، وترفض إعادة التشغيل، كما أن البرنامج لا يدعم NU6.3. استخدم Zebra. إذا كنت تملك zcashd `wallet.dat`، فاتبع [دليل الترحيل: zcashd إلى zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

كان zcashd أول عقدة كاملة لـ Zcash، وطوّرتها وصانتها Electric Coin Company، كما أتاحت وظائفها للتطبيقات عبر واجهة RPC. ويُعدّ [lightwalletd](https://github.com/zcash/lightwalletd) مثالًا على تطبيق مبني على عقدة كاملة، لكي يتمكن المطورون من تقديم محافظ خفيفة محمية ملائمة للهواتف المحمولة من دون الاتصال بالعقدة مباشرة. المرجع: [كتاب zcashd](https://zcash.github.io/zcash/).

## لماذا تشغّل عقدتك الخاصة

- **صحة الشبكة.** تدعم كل عقدة اللامركزية، وتساعد على منع السيطرة العدائية، وتحافظ على قدرة الشبكة على الصمود أمام بعض أشكال التعطيل. وتعرض خوادم DNS seed قائمة بالعقد الموثوقة كي تنتشر المعاملات.
- **التحقق المستقل.** تتحقق بنفسك من كل معاملة وكتلة، ما يجنّبك بعض مخاطر الخصوصية الناجمة عن استخدام خدمة تابعة لجهة خارجية للتحقق نيابةً عنك.
- **اتصالات خاصة.** يمكن لعقدتك الاتصال بالشبكة عبر [Tor](https://zcash.github.io/zcash/user/tor.html)، ويمكن للمستخدمين الآخرين بعد ذلك الوصول إلى عقدتك بخصوصية عبر عنوان .onion الخاص بها.
- **التعدين.** يحتاج المعدّنون إلى عقدة كاملة لاستخدام استدعاءات RPC الخاصة بالتعدين، مثل `getblocktemplate` و`getmininginfo`. راجع [دليل التعدين](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) أو صفحة منتدى المجتمع الخاصة بـ [Zcash المعدّنين](https://forum.zcashcommunity.com/c/mining/13).
- **بيانات الشبكة.** من أمثلة المنصات: [Zcash مستكشف الكتل](https://mainnet.zcashexplorer.app) و[Coin Metrics](https://docs.coinmetrics.io/info/assets/zec). ويمكنك أيضًا المساعدة بإجراء الاختبارات واقتراح التحسينات وتوفير المقاييس.

## أخطاء شائعة

- إنشاء zcashd أو تثبيته وتوقّع الحصول على عقدة عاملة. توقّف zcashd عند ارتفاع الكتلة المحدد للإيقاف، ولن يعاود التشغيل.
- تشغيل عقدة وافتراض أن محفظتك على الهاتف المحمول تستخدمها الآن. تواصل المحفظة الخفيفة الاتصال بالخادم الذي أُعدّت لاستخدامه إلى أن توجّهها إلى عقدتك. راجع [العقد الخفيفة](/zcash-tech/lightwallet-nodes).
- تشغيل `zebrad` وحده وتوقّع اتصال المحافظ الخفيفة به. تحتاج العقدة إلى مفهرس يعمل بجانبها، إما lightwalletd أو [Zaino](/zcash-tech/zaino).
- البحث عن استدعاءات RPC الخاصة بالمحفظة على العقدة. انتقلت المفاتيح والأرصدة إلى Zallet.

## صفحات ذات صلة

- [Zebra عقدة كاملة](/zcash-tech/zebra-full-node) - تثبيت العقدة الموصى بها وتهيئتها وتشغيلها
- [Zakura عقدة](/zcash-tech/zakura-node) - التطبيق الثاني للعقدة، المتفرع من Zebra
- [العقد الخفيفة](/zcash-tech/lightwallet-nodes) - الخوادم التي تستعلم منها المحافظ الخفيفة
- [Zaino](/zcash-tech/zaino) - المفهرس Rust الذي يقدّم الخدمة للمحافظ الخفيفة
- [Zinder](/zcash-tech/zinder) - المفهرس التجريبي لـ Zcash Foundation الخاص بـ Zebra وZakura
- [تشغيل خدمات Zcash على NixOS](/guides/zcash-nixos) - تشغيل Zebra وZakura والمفهرسات كخدمات NixOS معزولة باستخدام zcash.nix
- [Zcash مزامنة المحفظة](/zcash-tech/zcash-wallet-syncing) - لماذا تعمل المزامنة بالطريقة التي تعمل بها

## لمزيد من التعلّم

- [وثائق الدعم](https://zcash.readthedocs.io/en/latest/)
- خادم [Discord](https://discord.gg/zcash)، أو تواصل عبر [X](https://X.com/ZecHub)
