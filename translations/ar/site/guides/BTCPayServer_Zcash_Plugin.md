<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# BTCPay Server مع دعم Zcash: دليل التثبيت والتكامل الكامل

يتيح BTCPay Server للتاجر إنشاء الفواتير وقبول ZEC مباشرة في محفظة يتحكم فيها. يربط المكون الإضافي Zcash كل متجر بحساب استقبال منفصل عبر مفتاح عرض، بحيث يتمكن خادم الدفع من اكتشاف المدفوعات دون الاحتفاظ بالمفاتيح اللازمة لإنفاقها.

يغطي هذا الدليل **المكون الإضافي Zcash 2.0.0**، الذي صدر في **30 نوفمبر 2026**، ونشر Docker الرسمي. يضيف الإصدار 2.0 محافظ متعددة للمتاجر، وخلفية Zkool GraphQL، وإشعارات مجموعة المعاملات غير المؤكدة. الحد الأدنى المعلن لإصدار BTCPay Server هو **2.3.7**. راجع [ملاحظات الإصدار](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) و[متطلبات المكون الإضافي](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> هل تقبل ZEC بالفعل باستخدام مكون إضافي أقدم؟ اقرأ [ترقية متجر قائم](#upgrading-an-existing-store) قبل تغيير المكون الإضافي أو خدمة المحفظة. لن تتحول المحفظة العامة القديمة تلقائيًا إلى محافظ مستقلة للمتاجر.

<a id="table-of-contents"></a>

## المحتويات

- [الخصوصية والتحكم في الأموال](#privacy-and-control-of-funds)
- [تثبيت BTCPay Server مع Zcash](#installing-btcpay-server-with-zcash)
- [اختيار اتصال lightwalletd](#choosing-a-lightwalletd-connection)
- [ربط محفظة متجر](#connecting-a-store-wallet)
- [ترقية متجر قائم](#upgrading-an-existing-store)
- [اختبار دفعة](#testing-a-payment)
- [ربط موقعك الإلكتروني](#connecting-your-website)
- [الاستضافة في المنزل](#hosting-at-home)
- [التوثيق](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## الخصوصية والتحكم في الأموال (Zcash payment)

تُخفي دفعة Zcash محمية بالكامل (Zcash payment) المُرسِل والمستلم والمبلغ المحوّل عن مراقبي سلسلة الكتل العامة. تظل المعاملة موجودة على سلسلة الكتل، وتبقى معلومات مثل الرسوم علنية. وتكشف الدفعة التي تتضمن عنوانًا شفافًا معلومات عن ذلك الجانب الشفاف. راجع [تشريح معاملة Zcash](https://zodl.com/anatomy-of-zcash/).

لا يؤدي التمويه إلى إزالة المعلومات التي يقدمها العميل إلى المتجر. يظل التاجر على علم بتفاصيل الطلب والدفع؛ كما يطّلع خادم الدفع وأي خدمات تتعامل مع حركة مرور الويب الخاصة به على معلوماتها. احمِ سجلات العملاء وبيانات الدفع على حد سواء.

<a id="how-btcpay-server-works"></a>

في المكون الإضافي 2.0، تسير عملية الدفع كما يلي:

1. يطلب موقعك الإلكتروني من BTCPay Server إنشاء فاتورة.
2. يطلب المكون الإضافي عنوان استقبال من حساب Zkool للقراءة فقط الخاص بالمتجر.
3. يفحص Zkool بيانات Zcash التي توفرها خدمة `lightwalletd` عامة أو مستضافة ذاتيًا.
4. يتتبع BTCPay الدفعة ويحدّث الفاتورة وفقًا لإعدادات التأكيد.
5. يتلقى موقعك الإلكتروني إشعارًا أو يتحقق من الفاتورة عبر API.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

أبقِ محفظة الإنفاق وعبارة البذور الخاصة بها منفصلتين عن الخادم. استورد **مفتاح العرض الموحد Full Viewing Key (UFVK)** فقط إلى BTCPay. يكشف مفتاح العرض معلومات المحفظة لكنه لا يجيز الإنفاق. ومع ذلك، فهو حساس: إذ يمكن لمن يحصل عليه فحص النشاط الذي يغطيه.

يحتاج كل متجر إلى حساب Zcash مستقل. يمكن لعدة متاجر مشاركة خدمة Zkool الخاصة بالمضيف، لكن يمكن لمسؤول المضيف الاطلاع على معلومات مدفوعاتها. هذا فصل بين حسابات المتاجر ضمن خدمة مشتركة، وليس سرية عن مشغّل الخادم. يصف [ملف README للمكون الإضافي](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) هذا الترتيب.

يحمي إبقاء مفاتيح الإنفاق خارج الخادم الأموال الموجودة من الإنفاق باستخدام مفتاح عرض مسروق. لكنه لا يجعل اختراق صفحة الدفع أمرًا غير ضار: إذ يمكن لمهاجم يتحكم في الموقع الإلكتروني استبدال العنوان الذي يظهر للعملاء مستقبلًا.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## تثبيت BTCPay Server مع Zcash

### إعداد المضيف

استخدم مضيف Linux مدعومًا، وإمكانية وصول إدارية إلى الصدفة، ونطاقًا، ومساحة تخزين دائمة لقاعدة بيانات BTCPay وبيانات المحفظة. استخدم إصدار BTCPay حديثًا ومتوافقًا مع المكون الإضافي. لإعداد HTTPS العام أدناه، وجّه النطاق إلى المضيف واتبع متطلبات BTCPay للمنافذ وجدار الحماية. اتبع [تعليمات النشر الرسمية لـ Docker](https://docs.btcpayserver.org/Docker/installation/) لمتطلبات نظام التشغيل الأساسية وتثبيت Docker.

يستخدم إعداد Zcash الافتراضي خدمة `lightwalletd` عامة ولا ينزّل عقدة Zcash كاملة. يتطلب تشغيل عقدة Zebra الخاصة بك ذاكرة ومساحة قرص أكبر بكثير؛ استخدم [Zebra الحالية](https://zebra.zfnd.org/user/requirements.html) عند تحديد مواصفات ذلك المضيف.

### تثبيت خادم جديد

نفّذ ما يلي في الصدفة الإدارية الموضحة في تعليمات BTCPay Docker. استبدل `btcpay.example.com` بنطاقك:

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

يفعّل هذا المثال ZEC. لقبول Bitcoin أيضًا، نفّذ `export BTCPAYGEN_CRYPTO2="btc"` قبل تشغيل الإعداد، وخصّص موارد إضافية للعقدة. في تثبيت قائم، حافظ على العملات المفعّلة وإعداداته الأخرى؛ وأضف ZEC إلى خانة `BTCPAYGEN_CRYPTO` غير مستخدمة.

استخدم **مستودع `btcpayserver/btcpayserver-docker` الرسمي**. يشغّل جزء [Zcash الحالي](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) Zkool GraphQL. تصف التعليمات القديمة التي تستخدم فرع `feat/zec` من تفرّع `btcpay-zcash` خلفية المحفظة السابقة.

افتح عنوان HTTPS وسجّل الحساب الأول سريعًا؛ إذ يصبح مسؤول الخادم. أنشئ متجرًا، ثم افتح **Plugins → Plugin Directory** وثبّت **Zcash**. تأكد من أن الحزمة المحددة هي **2.0.0**، كما هو مذكور في [إدراج المكون الإضافي في الدليل](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin)، وأعد تشغيل BTCPay عند الطلب. تحقق من النتيجة ضمن **Plugins → Installed Plugins**.

### التحقق من خدمة المحفظة

يوفر جزء Docker الحالي إعدادات BTCPay التالية:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

إن نقطة نهاية GraphQL خدمة لإدارة المحفظة، وليست نقطة نهاية عامة للدفع. يسمح الجزء الافتراضي بالوصول غير الموثق داخل شبكة Docker ولا ينشر المنفذ 8000 على المضيف. أبقِ الوصول محصورًا بالخدمات الموثوقة. استخدم قاعدة بيانات استقبال مخصصة؛ ولا تربط خدمة محفظة إنفاق.

بالنسبة إلى خدمة Zkool تُدار بشكل منفصل وتستخدم مصادقة JWT، يدعم المكون الإضافي `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. أمّن الاتصال وأدر انتهاء صلاحية الرموز كما هو موضح في [مرجع الإعداد](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration).

## اختيار اتصال lightwalletd

### استخدام الخدمة العامة الافتراضية

يبدأ جزء `zcash` القياسي تشغيل Zkool مع `--lwd-url https://zec.rocks:443`. لا حاجة إلى جزء إضافي. يعتمد التوفر والمزامنة على تلك الخدمة وعلى مضيفك أيضًا.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### الاتصال بخدمة أخرى

انسخ جزء Zcash الحالي قبل تخصيصه:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

في `zcash-external.custom.yml`، غيّر عنوان URL الذي يلي `--lwd-url` مباشرةً إلى نقطة نهاية `lightwalletd` التي اخترتها. أبقِ خدمة Zkool ووحدات التخزين وإعدادات BTCPay GraphQL في الملف. استخدم TLS للاتصال عبر شبكة عامة.

لنشر غير مخصص بإعدادات أخرى، حدّده باستخدام:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

إذا كنت تستخدم أجزاء اختيارية أخرى، فأبقِها ضمن القوائم المفصولة بفواصل منقوطة وأزل اختيارات Zcash المتعارضة. لا يغيّر إدخال `.env` باسم `ZCASH_LIGHTWALLETD` نقطة النهاية في الجزء الحالي.

<a id="running-your-own-zcash-full-node"></a>

### تشغيل عقدتك الخاصة

يتضمن النشر الرسمي أيضًا جزء عقدة [Zcash الكاملة](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) الذي يحتوي على Zebra و`lightwalletd` وZkool. راجع الصور الحالية ومتطلبات الموارد والإعدادات قبل تفعيله. في إعداد لا يتضمن أجزاء اختيارية أخرى، حدّده باستخدام:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

أبقِ اختيارات الأجزاء الأخرى على مضيف قائم. انتظر حتى تزامن العقدة ومحفظة الاستقبال قبل قبول المدفوعات. أبقِ واجهات RPC الخاصة بالعقدة و`lightwalletd` وإدارة المحفظة خاصة؛ فالوصلة المحلية المضمّنة غير مشفرة. إذا أظهرت `lightwalletd` خارج شبكة المضيف الموثوقة، فاتبع [إرشادات الإنتاج](https://github.com/zcash/lightwalletd#production-usage) الخاصة بها.

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## ربط محفظة متجر

1. أنشئ في محفظة الإنفاق حساب استقبال منفصلًا لهذا المتجر، واحتفظ بنسخة احتياطية من معلومات استعادته. استخدم محفظة تتيح تصدير **UFVK** لذلك الحساب.
2. حدّد المتجر الصحيح في BTCPay، ثم افتح **Wallets → ZEC**. يتطلب استيراد المفتاح إذنًا بتعديل المتجر.
3. الصق UFVK. يبدأ UFVK للشبكة الرئيسية بـ `uview1`. لا تُدخل عبارة بذور أو مفتاح إنفاق أو عنوان دفع عاديًا أو مفتاح عرض Sapling قديمًا مستقلًا.
4. إذا أدخلت **ارتفاع الميلاد**، فاستخدم ارتفاع كتلة يسبق أول نشاط للحساب أو يوافقه. للحساب المنشأ حديثًا، سجّل ارتفاع السلسلة قبل تلقي أول دفعة. وللحساب القائم، استخدم تاريخ ميلاده الأصلي أو ارتفاعًا أسبق لتضمين المدفوعات السابقة في الفحص.
5. انقر **Add account** لاستيراد المفتاح. بعد ظهور حساب الاستقبال، حدّد **Enabled**، واختر سياسة التأكيد، ثم انقر **Save**. انتظر اكتمال المزامنة قبل إصدار فواتير العملاء.

على سبيل المثال، في Zkool، افتح حساب المتجر، واختر **Backup** من قائمة الحساب، ثم حدّد **Full** في صفحة **Viewing Keys**. انسخ مفتاح العرض الكامل الموحد، لا المفتاح الوارد فقط. راجع [تعليمات تصدير المفاتيح الخاصة بـ Zkool](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

يتحقق المكون الإضافي من أن حساب الاستقبال يخص هذا المتجر، ويرفض مفاتيح الاستقبال المتداخلة المعيّنة مسبقًا في مواضع أخرى. استخدم حسابات منفصلة للمتاجر المستقلة. راجع [تنفيذ إعداد المحفظة](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

يمكن للإصدار 2.0 اكتشاف المدفوعات قبل تعدينها. تتضمن إعدادات ZEC خيار **Zero Confirmation** وخيارات للمدفوعات المؤكدة وحدًا مخصصًا للتأكيدات. لإعداد ينتظر التعدين، اختر **At Least One** أو حدًا أعلى. تعني التسوية دون تأكيد قبول الدفعة قبل إدراجها في كتلة؛ لذا لا تفعّل ذلك إلا إذا كان يتوافق مع سياسة تنفيذ الطلبات لديك.

## ترقية متجر قائم

توصي [2.0.0ملاحظات الإصدار](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) المشغّلين الحاليين بتعطيل مدفوعات ZEC، وانتظار انتهاء صلاحية الفواتير القائمة، والتحول إلى محفظة ومفتاح عرض جديدين. ويميز [توثيق الترحيل](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) بين عمليات تثبيت `walletd` القديمة والمتاجر التي تستخدم Zkool بالفعل.

للتثبيت القديم:

1. توقف عن إنشاء فواتير ZEC جديدة. دع الفواتير المعلّقة تكتمل أو تنتهي صلاحيتها، وطابق مدفوعاتها.
2. انسخ قاعدة بيانات BTCPay PostgreSQL وبيانات المحفظة المطابقة معًا احتياطيًا. احتفظ بالمحفظة القديمة ونسخة مفتاح الإنفاق الاحتياطية لاستقبال المدفوعات المتأخرة. اختبر الترقية على نسخة مستعادة.
3. حدّث المكون الإضافي إلى **2.0.0** وشغّل `btcpay-update.sh` في النشر الرسمي لـ Docker للحصول على جزء المحفظة الجديد. وإذا كنت تستخدم جزءًا مخصصًا، فحدّث ذلك الإعداد أيضًا.
4. أنشئ حساب استقبال جديدًا. إذا كنت ستعيد استخدام متجر BTCPay قائمًا، فأزل إعداده القديم لـ ZEC كما هو موضح أدناه قبل استيراد UFVK الجديد ضمن **Wallets → ZEC**.
5. اختبر فاتورة جديدة، ثم أصدر فواتير بديلة للطلبات غير المدفوعة، وأعد فتح صفحة الدفع في ZEC.

لإعادة استخدام متجر لا يزال لديه إعداد ZEC القديم، فإن العملية الموثقة في Greenfield هي `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. استخدمها بعد إتمام الاستعدادات للتحول، ثم استورد المفتاح الجديد. تزيل هذه العملية إعداد وسيلة الدفع للمتجر مع الحفاظ على سجل الفواتير. هذا إجراء ترحيل، وليس خطوة تثبيت عادية.

تصل الدفعة المرسلة إلى عنوان قديم إلى المحفظة السابقة. طابقها هناك؛ فالترقية لا تعيد توجيه العناوين القديمة أو تنقل الأموال.

بالنسبة إلى المتاجر التي تستخدم بالفعل خلفية Zkool ما قبل الإصدار، اتبع التعليمات المنفصلة في README: احتفظ بقاعدة بيانات الاستقبال وهوية المتجر والحساب. يمكن للاستيرادات التي جرى التحقق منها الاحتفاظ بعناوينها، بينما لا يكفي رقم الحساب القديم وتصنيفه وحدهما لإثبات استيراد الحساب للقراءة فقط. استعد قاعدة البيانات المطابقة وبيانات المحفظة والمكون الإضافي معًا إذا تراجعت عن الترقية.

<a id="test-your-zec-payment-flow"></a>

## اختبار دفعة

أنشئ فاتورة صغيرة في **ZEC** وادفعها من محفظة أخرى. تحقق من المبلغ والعنوان والدفعة الظاهرة في محفظة الاستقبال وحالة فاتورة BTCPay النهائية.

مع سياسة دفع مؤكدة، تنتقل الفاتورة عادةً من **New** إلى **Processing** عند اكتشاف الدفعة، ثم إلى **Settled** عند بلوغ عتبة التأكيد المطلوبة. لا يغني الرسم المتحرك في صفحة الدفع عن التحقق من حالة الفاتورة. وإذا كانت التسوية دون تأكيد مفعّلة، فإن حالة **Settled** لا تثبت بحد ذاتها إدراج الدفعة في كتلة.

قبل ربط طلبات العملاء، تحقق أيضًا من كيفية تعامل تكاملك مع فاتورة منتهية الصلاحية، ودفعة جزئية، والإشعارات المكررة. اربط الطلب بفوترته، وتحقق من استثناءات الدفع قبل تنفيذ الطلب. راجع [توثيق فواتير BTCPay](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## ربط موقعك الإلكتروني

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### واجهة Greenfield البرمجية

أنشئ مفتاح API خاصًا بالمتجر، مع صلاحية إنشاء الفواتير وعرضها. احتفظ به في خادمك الخلفي. لا تضعه في JavaScript المتصفح أو في صفحة عامة. أضف أذونات أخرى فقط عندما يحتاج إليها التكامل.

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

`ZEC-CHAIN` هو معرّف وسيلة الدفع للمكون الإضافي. يتضمن الرد **`id`** و**`checkoutLink`**. احفظ معرّف الفاتورة مع الطلب وأرسل العميل إلى رابط الدفع الخاص بها. أنشئ فاتورة جديدة لكل طلب جديد؛ ولا تستخدم فاتورة مكتملة أو منتهية الصلاحية كزر دفع دائم. راجع [واجهة Greenfield البرمجية](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### إشعارات الدفع

أضف خطاف ويب في إعدادات المتجر كي يتلقى خادمك الخلفي أحداث الفواتير. ويمكن لتكامل موثوق يعتمد على الاستطلاع قراءة حالة الفاتورة عبر API أيضًا.

لتكامل خطاف الويب:

- تحقّق من ترويسة `BTCPay-Sig` باستخدام سر خطاف الويب و`HMAC-SHA256` لنص الطلب الأصلي.
- تعامل مع عمليات التسليم المتكررة دون تنفيذ الطلب مرتين.
- استخدم `InvoiceSettled` وتحقق من الفاتورة والطلب المتوقع والمبلغ والعملة واستثناءات الدفع قبل تنفيذ الطلب. لا يكفي حدث اكتشاف الدفعة وحده.
- أبقِ معالجة الدفع مستقلة عن إعادة توجيه المتصفح؛ فقد يغلق العميل صفحة الدفع.

يغطي [دليل تكامل Greenfield](https://docs.btcpayserver.org/Developers/api/) أحداث الفواتير والتعامل مع خطافات الويب.

<a id="cms-integration"></a>

### WooCommerce

استخدم تكامل **BTCPay Server المُصان لـ WooCommerce V2**. في WordPress، افتح **WooCommerce → Settings → BTCPay Settings** واتبع معالج الاتصال. ينشئ تدفق التفويض مفتاح API وخطاف الويب اللازمين للتكامل. ثم فعّل بوابة الدفع ضمن **WooCommerce → Settings → Payments**.

فعّل ZEC في متجر BTCPay المتصل، ثم أجرِ طلبًا تجريبيًا وتحقق من أن الدفع يغيّر حالة طلب WooCommerce على النحو المقصود. اتبع [الدليل الرسمي لـ WooCommerce V2](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### الأزرار والمتاجر البسيطة

لموقع ثابت أو صفحة تبرع، استخدم **Pay Button** الذي ينشئه BTCPay أو تطبيق **Point of Sale**. ينشئ هذان الخياران فواتير للمدفوعات. لاستخدام زر، افتح **Plugins → Pay Button**، وفعّل إنشاء الفواتير العامة للمتجر حسب التعليمات، ثم انسخ النموذج المُنشأ. اختبر الزر أو رابط التطبيق مع تفعيل ZEC في المتجر.

ينتمي رابط `/i/{invoiceId}` عادي إلى فاتورة واحدة. يمكنك إرساله إلى ذلك العميل لإجراء تلك الدفعة، لكنه ليس صفحة دفع قابلة لإعادة الاستخدام لكل زائر. راجع [زر الدفع](https://docs.btcpayserver.org/Apps/#payment-button) و[نقطة البيع](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## الاستضافة في المنزل

يمكن تشغيل BTCPay على خادم منزلي إذا ظل متاحًا حين يدفع العملاء. يمكن لنفق Cloudflare إتاحة الوصول إلى واجهة الويب دون إعادة توجيه المنافذ الواردة. اتبع [تعليمات نفق Cloudflare في BTCPay](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) لنشر يتوافق مع مجموعة Docker.

لإدارة نفق يدويًا، ينشئ `cloudflared tunnel login` شهادة حساب؛ وينشئ `cloudflared tunnel create` ملف بيانات اعتماد النفق `<UUID>.json`. استخدم مسار الملف الفعلي هذا في الإعداد وأنشئ مسار DNS صراحةً. هذان اعتمادان وخطوتان مختلفتان؛ راجع Cloudflare[دليل النفق المحلي](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

يصبح Cloudflare وسيطًا لحركة HTTPS الخاصة بالموقع الإلكتروني. يمكن للنفق إخفاء عنوان المصدر عن الزوار العاديين، لكنه لا يجعل إتمام الدفع مجهولًا لـ Cloudflare. اعرض واجهة BTCPay على الويب عبر النفق، ولا تعرض نقطة نهاية Zkool GraphQL أو RPC الخاصة بالعقدة.

<a id="conclusion"></a>
<a id="resources"></a>

## التوثيق

- إصدار 2.0.0 للمكون الإضافي [Zcash](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [إعداد المكون الإضافي والترحيل](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [نشر Docker الرسمي لـ BTCPay](https://github.com/btcpayserver/btcpayserver-docker)
- [الجزء الحالي لـ Zcash Docker](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [مرجع واجهة Greenfield البرمجية](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [النسخ الاحتياطي والاستعادة في BTCPay](https://docs.btcpayserver.org/Docker/backup-restore/)
