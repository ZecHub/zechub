<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# BTCPay Server مع دعم Zcash: دليل التثبيت والتكامل الكامل

يتيح BTCPay Server للتاجر إنشاء فواتير وقبول ZEC مباشرةً في محفظة (wallet) يتحكم بها. تربط إضافة Zcash كل متجر بحساب استقبال منفصل عبر مفتاح عرض (viewing key)، لكي يتمكن خادم الدفع من اكتشاف المدفوعات (payments) دون الاحتفاظ بالمفاتيح اللازمة لإنفاقها.

يغطي هذا الدليل **إضافة Zcash بالإصدار 2.0.0**، الصادرة في **30 نوفمبر 2026**، والنشر الرسمي لـ Docker. يضيف الإصدار 2.0 محافظ متعددة للمتاجر، وواجهة خلفية لـ Zkool GraphQL، وإشعارات mempool. الإصدار الأدنى المعلن لـ BTCPay Server هو **2.3.7**. راجع [ملاحظات الإصدار](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) و[متطلبات الإضافة](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> هل تقبل ZEC بالفعل باستخدام إضافة أقدم؟ اقرأ [ترقية متجر قائم](#upgrading-an-existing-store) قبل تغيير الإضافة أو خدمة المحفظة. لا تُحوَّل المحفظة العامة القديمة تلقائيًا إلى محافظ متاجر مستقلة.

<a id="table-of-contents"></a>

## المحتويات

- [الخصوصية والتحكم بالأموال](#privacy-and-control-of-funds)
- [تثبيت BTCPay Server مع Zcash](#installing-btcpay-server-with-zcash)
- [اختيار اتصال بـ lightwalletd](#choosing-a-lightwalletd-connection)
- [ربط محفظة متجر](#connecting-a-store-wallet)
- [ترقية متجر قائم](#upgrading-an-existing-store)
- [اختبار دفعة](#testing-a-payment)
- [ربط موقعك الإلكتروني](#connecting-your-website)
- [الاستضافة في المنزل](#hosting-at-home)
- [التوثيق](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## الخصوصية والتحكم بالأموال

تخفي دفعة Zcash المحمية (shielded) بالكامل المُرسل والمستلم والمبلغ المنقول عن مراقبي سلسلة الكتل العامة. تظل المعاملة (transaction) موجودة على سلسلة الكتل، وتبقى معلومات مثل رسومها عامة. تكشف الدفعة التي تتضمن عنوانًا شفافًا معلومات على ذلك الجانب الشفاف. راجع [تشريح معاملة Zcash](https://zodl.com/anatomy-of-zcash/).

لا تلغي الحماية المعلومات التي يقدمها العميل للمتجر. يظل التاجر على علم بتفاصيل الطلب والدفع؛ كما يتمتع خادم إتمام الشراء وأي خدمات تتعامل مع حركة الويب الخاصة بهما برؤية خاصة بها. احمِ سجلات العملاء إلى جانب بيانات الدفع.

<a id="how-btcpay-server-works"></a>

في الإضافة 2.0، يكون مسار الدفع كما يلي:

1. يطلب موقعك الإلكتروني من BTCPay Server إنشاء فاتورة.
2. تطلب الإضافة عنوان استقبال من حساب Zkool المخصص للمراقبة فقط الخاص بالمتجر.
3. يفحص Zkool بيانات Zcash التي توفرها خدمة `lightwalletd` عامة أو مستضافة ذاتيًا.
4. يتتبع BTCPay الدفعة ويحدّث الفاتورة وفقًا لإعدادات التأكيد الخاصة بها.
5. يتلقى موقعك الإلكتروني إشعارًا أو يتحقق من الفاتورة عبر API.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

أبقِ محفظة الإنفاق وعبارة البذور (seed phrase) الخاصة بها منفصلتين عن الخادم. استورد فقط **Full Viewing Key الموحد (UFVK)** إلى BTCPay. يكشف مفتاح العرض معلومات المحفظة، لكنه لا يستطيع تفويض الإنفاق. وهو يظل حساسًا: إذ يمكن لمن يحصل عليه فحص النشاط الذي يغطيه.

يحتاج كل متجر إلى حساب Zcash منفصل خاص به. يمكن لمتاجر متعددة مشاركة خدمة Zkool الخاصة بالمضيف، لكن يمكن لمسؤول المضيف رؤية معلومات دفعها. هذا فصل بين حسابات المتاجر ضمن خدمة مشتركة، وليس سريةً عن مشغل الخادم. يصف [README الخاص بالإضافة](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) هذا الترتيب.

إن إبقاء مفاتيح الإنفاق خارج الخادم يحمي الأموال الموجودة من إنفاقها باستخدام مفتاح عرض مسروق. لكنه لا يجعل إتمام الشراء المخترق غير ضار: فقد يستبدل مهاجم يتحكم في الموقع الإلكتروني العنوان المعروض للعملاء المستقبليين.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## تثبيت BTCPay Server مع Zcash

### تجهيز المضيف

استخدم مضيف Linux مدعومًا، ووصولًا إداريًا إلى الطرفية، ونطاقًا، وتخزينًا دائمًا لقاعدة بيانات BTCPay وبيانات المحفظة. استخدم إصدار BTCPay حاليًا متوافقًا مع الإضافة. لإعداد HTTPS العام أدناه، وجّه النطاق إلى المضيف واتبع متطلبات BTCPay للمنافذ والجدار الناري. اتبع [تعليمات النشر الرسمية لـ Docker](https://docs.btcpayserver.org/Docker/installation/) لمتطلبات نظام التشغيل المسبقة وتثبيت Docker.

يستخدم إعداد Zcash الافتراضي خدمة `lightwalletd` عامة ولا ينزّل عقدة Zcash كاملة. يتطلب تشغيل عقدة Zebra الخاصة بك ذاكرة ومساحة قرص أكبر بكثير؛ استخدم متطلبات [Zebra الحالية](https://zebra.zfnd.org/user/requirements.html) عند تحديد سعة ذلك المضيف.

### تثبيت خادم جديد

نفّذ ما يلي في الطرفية الإدارية الموضحة في تعليمات Docker الخاصة بـ BTCPay. استبدل `btcpay.example.com` بنطاقك:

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

يفعّل هذا المثال ZEC. لقبول Bitcoin أيضًا، شغّل `export BTCPAYGEN_CRYPTO2="btc"` قبل تشغيل الإعداد، وخصّص موارد للعقدة الإضافية. في تثبيت قائم، حافظ على العملات المفعلة والإعدادات الأخرى؛ وأضف ZEC في موضع `BTCPAYGEN_CRYPTO` غير مستخدم.

استخدم **مستودع `btcpayserver/btcpayserver-docker` الرسمي**. يشغّل الجزء الحالي من [Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) ‏Zkool GraphQL. تصف التعليمات الأقدم التي تستخدم فرع `feat/zec` من تفرع `btcpay-zcash` الواجهة الخلفية السابقة للمحفظة.

افتح عنوان HTTPS الخاص بك وسجّل الحساب الأول سريعًا؛ إذ يصبح مسؤول الخادم. أنشئ متجرًا، ثم افتح **Plugins → Plugin Directory** وثبّت **Zcash**. تأكد من أن الحزمة المحددة هي **2.0.0**، كما هو مدرج في [إدخال دليل الإضافة](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin)، وأعد تشغيل BTCPay عند مطالبتك بذلك. تحقق من النتيجة ضمن **Plugins → Installed Plugins**.

### التحقق من خدمة المحفظة

يوفر الجزء الحالي من Docker إعدادات BTCPay التالية:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

نقطة نهاية GraphQL هي خدمة لإدارة المحفظة، وليست نقطة نهاية عامة لإتمام الشراء. يسمح الجزء الافتراضي بالوصول غير الموثق داخل شبكة Docker ولا ينشر المنفذ 8000 إلى المضيف. أبقِ الوصول مقتصرًا على الخدمات الموثوقة. استخدم قاعدة بيانات استقبال مخصصة؛ ولا تربط خدمة محفظة إنفاق.

بالنسبة لخدمة Zkool تُدار منفصلًا ومصادق عليها بـ JWT، تدعم الإضافة `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. احمِ الاتصال وأدر انتهاء صلاحية الرمز كما هو موضح في [مرجع الإعدادات](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration).

## اختيار اتصال بـ lightwalletd

### استخدام الخدمة العامة الافتراضية

يشغّل جزء `zcash` القياسي Zkool باستخدام `--lwd-url https://zec.rocks:443`. لا يلزم جزء إضافي. يعتمد التوفر والمزامنة على تلك الخدمة وكذلك على مضيفك الخاص.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### الاتصال بخدمة أخرى

انسخ الجزء الحالي من Zcash قبل تخصيصه:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

في `zcash-external.custom.yml`، غيّر URL الذي يلي `--lwd-url` مباشرةً إلى نقطة نهاية `lightwalletd` التي اخترتها. احتفظ بخدمة Zkool ووحدات التخزين وإعدادات BTCPay الخاصة بـ GraphQL في الملف. استخدم TLS لاتصال عبر شبكة عامة.

بالنسبة إلى نشر لم يُخصص فيما عدا ذلك، حدده باستخدام:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

إذا كنت تستخدم بالفعل أجزاء اختيارية أخرى، فاحتفظ بها في القوائم المفصولة بفاصلة منقوطة وأزل اختيارات Zcash المتعارضة. لا يغير إدخال `.env` المسمى `ZCASH_LIGHTWALLETD` نقطة النهاية في الجزء الحالي.

<a id="running-your-own-zcash-full-node"></a>

### تشغيل عقدتك الخاصة

يتضمن النشر الرسمي أيضًا جزء عقدة كاملة لـ [Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) يحتوي على Zebra و`lightwalletd` وZkool. راجع صوره الحالية ومتطلبات الموارد وإعداداته قبل تفعيله. في إعداد لا يحتوي على أجزاء اختيارية أخرى، حدده باستخدام:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

احتفظ باختيارات الأجزاء غير ذات الصلة على مضيف قائم. انتظر حتى تتزامن كل من العقدة ومحفظة الاستقبال قبل قبول المدفوعات. أبقِ واجهات RPC للعقدة و`lightwalletd` وإدارة المحفظة خاصة؛ فالاتصال المحلي المرفق غير مشفر. إذا عرضت `lightwalletd` خارج شبكة المضيف الموثوقة، فاتبع [إرشادات الإنتاج](https://github.com/zcash/lightwalletd#production-usage) الخاصة به.

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## ربط محفظة متجر

1. أنشئ في محفظة الإنفاق حساب استقبال منفصلًا لهذا المتجر، وانسخ معلومات استرداده احتياطيًا. استخدم محفظة تستطيع تصدير **UFVK** لهذا الحساب.
2. حدد المتجر الصحيح في BTCPay، ثم افتح **Wallets → ZEC**. يتطلب استيراد المفتاح إذنًا لتعديل المتجر.
3. الصق UFVK. يبدأ UFVK الخاص بالشبكة الرئيسية بـ `uview1`. لا تدخل عبارة بذور، أو مفتاح إنفاق، أو عنوان دفع عادي، أو مفتاح عرض Sapling قديم مستقل.
4. إذا زودت **Birth Height**، فاستخدم ارتفاع كتلة عند نشاط الحساب الأول أو قبله. بالنسبة إلى حساب أُنشئ حديثًا، سجل ارتفاع السلسلة قبل تلقي دفعته الأولى. بالنسبة إلى حساب قائم، استخدم تاريخ ميلاده الأصلي أو ارتفاعًا أسبق لكي تُدرج المدفوعات السابقة في الفحص.
5. انقر **Add account** لاستيراد المفتاح. بعد ظهور حساب الاستقبال، حدد **Enabled**، واختر سياسة التأكيد، ثم انقر **Save**. انتظر المزامنة قبل إصدار فواتير العملاء.

على سبيل المثال، في Zkool، افتح حساب المتجر، واختر **Backup** من قائمة الحساب، وحدد **Full** في صفحة **Viewing Keys**. انسخ مفتاح العرض الكامل الموحد، وليس المفتاح الوارد فقط. راجع [تعليمات تصدير مفاتيح Zkool](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

تتحقق الإضافة من أن حساب الاستقبال يتبع هذا المتجر وترفض مفاتيح الاستقبال المتداخلة المسندة مسبقًا في مكان آخر. استخدم حسابات منفصلة للمتاجر المستقلة. راجع [تنفيذ إعداد المحفظة](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

يمكن للإصدار 2.0 اكتشاف المدفوعات قبل تعدينها. تتضمن إعدادات ZEC خيار **Zero Confirmation** وخيارات للدفعات المؤكدة وحدًا مخصصًا للتأكيد. لإعداد ينتظر التعدين، حدد **At Least One** أو حدًا أعلى. تعني التسوية بدون تأكيد قبول دفعة قبل تضمينها في كتلة؛ فعّلها فقط عندما يتوافق ذلك مع سياسة التنفيذ الخاصة بك.

## ترقية متجر قائم

توجه [ملاحظات إصدار 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) المشغلين الحاليين إلى تعطيل مدفوعات ZEC، وترك الفواتير القائمة تنتهي، والانتقال إلى محفظة ومفتاح عرض جديدين. تميز [وثائق الترحيل](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) بين تثبيتات `walletd` القديمة والمتاجر التي تستخدم Zkool بالفعل.

بالنسبة إلى تثبيت قديم:

1. توقف عن إنشاء فواتير ZEC جديدة. اترك الفواتير المعلقة تنتهي أو تنقضي وسوِّ مدفوعاتها.
2. انسخ قاعدة بيانات PostgreSQL الخاصة بـ BTCPay وبيانات المحفظة المطابقة احتياطيًا معًا. أبقِ المحفظة القديمة ونسختها الاحتياطية من مفتاح الإنفاق متاحتين للدفعات المتأخرة. اختبر الترقية على نسخة مستعادة.
3. حدّث الإضافة إلى **2.0.0** وشغّل `btcpay-update.sh` في النشر الرسمي لـ Docker للحصول على جزء المحفظة الجديد. إذا كنت تستخدم جزءًا مخصصًا، فحدّث ذلك الإعداد أيضًا.
4. أنشئ حساب استقبال جديدًا. إذا كنت تعيد استخدام متجر BTCPay قائمًا، فامسح إعداد ZEC القديم كما هو موضح أدناه قبل استيراد UFVK الجديد ضمن **Wallets → ZEC**.
5. اختبر فاتورة جديدة، ثم أصدر فواتير بديلة للطلبات غير المدفوعة وأعد فتح إتمام شراء ZEC.

لإعادة استخدام متجر لا يزال يحتوي على إعداد ZEC القديم، فإن عملية Greenfield الموثقة هي `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. استخدمها بعد إتمام تحضيرات الانتقال، ثم استورد المفتاح الجديد. تزيل إعداد طريقة الدفع الخاص بالمتجر مع الحفاظ على سجل الفواتير. هذا إجراء ترحيل، وليس خطوة تثبيت عادية.

تصل الدفعة المرسلة إلى عنوان قديم إلى المحفظة السابقة. سوّها هناك؛ إذ لا تؤدي ترقية الإضافة إلى إعادة توجيه العناوين القديمة أو نقل الأموال.

بالنسبة إلى المتاجر التي تستخدم بالفعل واجهة خلفية تجريبية لـ Zkool، اتبع التعليمات المنفصلة في README: حافظ على قاعدة بيانات الاستقبال وهوية المتجر/الحساب. يمكن لعمليات الاستيراد المتحقق منها الاحتفاظ بعناوينها، بينما لا يكفي رقم الحساب القديم والتسمية وحدهما لإثبات أن الحساب استورد للمراقبة فقط. استعد قاعدة البيانات المطابقة وبيانات المحفظة والإضافة معًا إذا تراجعت.

<a id="test-your-zec-payment-flow"></a>

## اختبار دفعة

أنشئ فاتورة صغيرة في **ZEC** وادفعها من محفظة مختلفة. تحقق من المبلغ والعنوان، والدفعة المعروضة في محفظة الاستقبال، وحالة فاتورة BTCPay النهائية.

مع سياسة دفعة مؤكدة، تنتقل الفاتورة عادةً من **New** إلى **Processing** عند اكتشاف الدفعة، ثم إلى **Settled** عند بلوغ حد التأكيد المطلوب. لا تُعد حركة إتمام الشراء المرئية بديلًا عن التحقق من حالة الفاتورة. إذا كانت التسوية بدون تأكيد مفعلة، فإن **Settled** لا يثبت بحد ذاته التضمين في كتلة.

قبل ربط طلبات العملاء، تحقق أيضًا من كيفية تعامل تكاملك مع فاتورة منتهية الصلاحية ودفعة جزئية وإشعارات مكررة. طابق الطلب بفاتورته وتحقق من استثناءات الدفع قبل التنفيذ. راجع [وثائق فاتورة BTCPay](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## ربط موقعك الإلكتروني

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

أنشئ مفتاح API خاصًا بالمتجر يستطيع إنشاء الفواتير وعرضها. احتفظ به في واجهتك الخلفية. لا تضعه في JavaScript المتصفح أو في صفحة عامة. أضف أذونات أخرى فقط عندما يحتاجها التكامل.

<a id="example-creating-an-invoice-via-api"></a>

أرسل طلب فاتورة إلى:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

على سبيل المثال:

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

`ZEC-CHAIN` هو معرّف طريقة الدفع الخاص بالإضافة. تتضمن الاستجابة **`id`** و**`checkoutLink`**. احفظ معرّف الفاتورة مقابل الطلب وأرسل العميل إلى رابط إتمام الشراء ذلك. أنشئ فاتورة جديدة لكل طلب جديد؛ ولا تستخدم فاتورة مكتملة أو منتهية الصلاحية كزر دفع دائم. راجع [Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### إشعارات الدفع

أضف webhook في إعدادات المتجر لكي تتلقى واجهتك الخلفية أحداث الفواتير. يمكن لتكامل استطلاع موثوق أيضًا قراءة حالة الفاتورة عبر API.

بالنسبة إلى تكامل webhook:

- تحقق من ترويسة `BTCPay-Sig` باستخدام سر webhook و`HMAC-SHA256` لنص الطلب الأصلي.
- تعامل مع عمليات التسليم المتكررة دون تنفيذ طلب مرتين.
- استخدم `InvoiceSettled` وتحقق من الفاتورة والطلب المتوقع والمبلغ والعملة واستثناءات الدفع قبل التنفيذ. لا يكفي حدث الاكتشاف وحده.
- أبقِ معالجة الدفع مستقلة عن إعادة توجيه المتصفح؛ فقد يغلق العميل صفحة إتمام الشراء.

يغطي [دليل تكامل Greenfield](https://docs.btcpayserver.org/Developers/api/) أحداث الفواتير ومعالجة webhook.

<a id="cms-integration"></a>

### WooCommerce

استخدم تكامل **BTCPay Server لـ WooCommerce V2** المُصان. في WordPress، افتح **WooCommerce → Settings → BTCPay Settings** واتبع معالج الاتصال الخاص به. ينشئ تدفق التفويض مفتاح API وwebhook المطلوبين للتكامل. ثم فعّل البوابة ضمن **WooCommerce → Settings → Payments**.

فعّل ZEC في متجر BTCPay المتصل، ثم أنشئ طلبًا تجريبيًا وتحقق من أن الدفعة تغير حالة طلب WooCommerce كما هو مقصود. اتبع [دليل WooCommerce V2 الرسمي](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### الأزرار والمتاجر البسيطة

بالنسبة إلى موقع إلكتروني ثابت أو صفحة تبرعات، استخدم **Pay Button** المُنشأ من BTCPay أو تطبيق **Point of Sale**. تنشئ هذه فواتير للدفعات. بالنسبة إلى زر، افتح **Plugins → Pay Button**، وفعّل إنشاء الفواتير العامة للمتجر حسب التعليمات، وانسخ النموذج المُنشأ. اختبر الزر أو رابط التطبيق مع تفعيل ZEC في المتجر.

ينتمي رابط `/i/{invoiceId}` عادي إلى فاتورة واحدة. يمكنك إرساله إلى ذلك العميل لتلك الدفعة، لكنه ليس إتمام شراء قابلًا لإعادة الاستخدام لكل زائر. راجع [Payment Button](https://docs.btcpayserver.org/Apps/#payment-button) و[Point of Sale](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## الاستضافة في المنزل

يمكن تشغيل BTCPay على خادم منزلي إذا ظل متاحًا عند دفع العملاء. يمكن لـ Tunnel من Cloudflare جعل واجهة الويب قابلة للوصول دون إعادة توجيه المنافذ الواردة. اتبع [تعليمات Tunnel لـ BTCPay Cloudflare](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) لنشر يتوافق مع حزمة Docker.

بالنسبة إلى نفق مُدار يدويًا، ينشئ `cloudflared tunnel login` شهادة حساب؛ وينشئ `cloudflared tunnel create` ملف بيانات اعتماد `<UUID>.json` الخاص بالنفق. استخدم مسار الملف الفعلي هذا في الإعداد وأنشئ مسار DNS صراحةً. هذان نوعان مختلفان من بيانات الاعتماد والخطوات؛ راجع Cloudflare دليل النفق المحلي لـ [](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

يصبح Cloudflare وسيطًا لحركة HTTPS الخاصة بالموقع الإلكتروني. يمكن للنفق إخفاء عنوان المصدر عن الزوار العاديين، لكنه لا يجعل إتمام الشراء مجهولًا بالنسبة إلى Cloudflare. اعرض واجهة ويب BTCPay عبر النفق، وليس نقطة نهاية Zkool GraphQL أو RPC للعقدة.

<a id="conclusion"></a>
<a id="resources"></a>

## التوثيق

- [إصدار الإضافة Zcash 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [إعداد الإضافة وترحيلها](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [نشر BTCPay الرسمي لـ Docker](https://github.com/btcpayserver/btcpayserver-docker)
- [الجزء الحالي لـ Zcash Docker](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [مرجع Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [النسخ الاحتياطي والاستعادة في BTCPay](https://docs.btcpayserver.org/Docker/backup-restore/)
