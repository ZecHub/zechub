# MetaMask Zcash Snap دليل التكامل

استخدم ZEC خاصة ومحمية من داخل MetaMask. يضيف Zcash Snap، الذي أنشأته ChainSafe وراجعته Hacken وأُدرج في دليل Snaps الرسمي MetaMask، حسابات Zcash إلى محفظتك الحالية. لست بحاجة إلى أي برنامج Zcash منفصل.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="كيفية استخدام ZEC على Metamask"></iframe>
</div>

## قبل أن تبدأ

- **MetaMask على الكمبيوتر.** الإضافة لمتصفح Chrome أو Edge أو Firefox، مع تثبيت [أحدث إصدار](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) لدعم Snaps.
- **عبارة استرداد محفوظة بنسخة احتياطية.** تستمد Snap مفاتيحك Zcash من حسابك MetaMask.
- **اتصال مستقر.** تحتاج المحفظة إلى المزامنة مع شبكة Zcash.
- **أموال.** ETH لمبادلته بـ ZEC، أو ZEC سحبتها من منصة تداول.

> **احمِ عبارة الاسترداد.** فهي تتحكم في ETH وZEC معًا.

## 1. ثبّت Zcash Snap

1. افتح دليل Snaps [MetaMask](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. ابحث عن **Zcash محفظة محمية** (مدرجة أيضًا باسم **WebZjs Zcash Snap**) المنشورة من ChainSafe.
3. انقر **إضافة إلى MetaMask**.
4. راجع الأذونات ووافق عليها: **إدارة حسابات Zcash** و**تخزين البيانات على جهازك**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. أضف الشبكة (اختياري)

إضافة شبكة أمر اختياري. وهي تتيح تفاصيل شبكة MetaMask وروابط المستكشف. في MetaMask، اختر **إضافة شبكة** وأدخل القيم أدناه.

**BNB Smart Chain**

| الحقل | القيمة |
| --- | --- |
| الاسم | BNB Smart Chain |
| عنوان RPC | `https://bsc-dataseed.binance.org` |
| معرّف السلسلة | 56 |
| الرمز | BNB |
| مستكشف الكتل | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| الحقل | القيمة |
| --- | --- |
| الاسم | Zcash Mainnet |
| عنوان RPC | `https://zjs.zec.rocks` |
| الرمز | ZEC |

`https://zjs.zec.rocks` هو خادم lightwalletd متوافق مع WebZjs (gRPC-web)، يديره zec.rocks (@emersonian). لشبكة الاختبار، استخدم `https://zjs.zec.rocks/testnet`. إذا كنت تستضيف محفظة الويب WebZjs بنفسك، فعيّن هذه القيمة على النحو التالي: `LIGHTWALLETD_PROXY`.

## 3. اتصل بمحفظة WebZjs

1. انتقل إلى [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. انقر **الاتصال بـ MetaMask Snap**.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. وافق على الاتصال في MetaMask.
4. راجع ملخص حسابك، الذي يعرض عنوانك الموحّد وعنوانك الشفاف.
5. انتظر حتى تكتمل المزامنة قبل استخدام المحفظة.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. موّل محفظتك

- **بادل ETH بـ ZEC.** استخدم خدمة مثل LeoDex وأرسل ZEC إلى عنوانك المحمي.
- **اسحب من منصة تداول.** أرسل ZEC الذي اشتريته إلى عنوانك المحمي WebZjs.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **حافظ على الحماية.** استخدم عنوانك المحمي لضمان الخصوصية الكاملة.

## 5. أرسل واستقبل ZEC

1. في WebZjs، افتح **تحويل الرصيد**.
2. أدخل **عنوان المستلم المحمي** و**المبلغ**.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. أكّد المعاملة بتوقيعها في MetaMask.

تظهر الأموال المستلمة في WebZjs بعد تأكيد المعاملة.

## 6. تحقّق واستكشاف الأخطاء وإصلاحها

لا يعرض MetaMask ZEC مباشرةً، لذا تحقّق من **WebZjs** لمعرفة رصيدك المحدّث. إذا حدث خطأ ما:

- تأكّد من تثبيت ChainSafe Snap الرسمي.
- تحقّق من صحة إعدادات الشبكة.
- تحقّق من صحة تنسيق العنوان.
- أعد الاتصال باستخدام **الاتصال بـ Snap** عند الحاجة.

> **نصيحة أمنية.** لا تثبّت إلا ChainSafe Snap الذي خضع للتدقيق، وراجع أذوناته قبل الموافقة عليها.

## 7. تحقّق من مكوّنات عنوانك

1. افتح قسم **استلام**. يظهر عنوانك الموحّد افتراضيًا.
2. انسخه والصقه في شريط البحث في [ZecBlock](https://zecblock.com).
3. يعرض المستكشف كل مكوّنات العنوان الموحّد: العناوين **Orchard** و**Sapling** و**الشفافة**.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## معلومات مفيدة

- قد تستغرق إثباتات الحماية بعض الوقت. ينفّذ WebAssembly العمليات الحسابية في متصفحك.
- الاسترداد بسيط: ثبّت MetaMask وSnap، ثم استورد عبارة البذور الحالية.
- تستخدم Snap افتراضيًا ZEC محمية. ولا تركز على العناوين الشفافة.
- استخدم [zecblock.com](https://zecblock.com) لتأكيد المعاملات.
