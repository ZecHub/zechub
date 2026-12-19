# MetaMask Zcash Snap دليل التكامل

استخدم ZEC خاصًا (private) ومحميًا (shielded) من داخل MetaMask. يضيف Zcash Snap، الذي أنشأته ChainSafe، وخضع للتدقيق بـ Hacken وأُدرج في دليل Snaps الرسمي لدى MetaMask، حسابات Zcash إلى محفظتك الحالية. لا تحتاج إلى أي برنامج Zcash منفصل.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="How to use ZEC on Metamask"></iframe>
</div>

## قبل البدء

- **MetaMask على جهاز كمبيوتر.** الإضافة لمتصفح Chrome أو Edge أو Firefox، مع [أحدث إصدار](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) لدعم Snaps.
- **عبارة استرداد محفوظة بنسخة احتياطية.** يستمد Snap مفاتيحك Zcash من حسابك MetaMask.
- **اتصال مستقر.** تحتاج المحفظة إلى المزامنة مع شبكة Zcash.
- **الأموال.** استخدم ETH لمبادلة (swap) عملة ZEC، أو اسحب ZEC من منصة تداول (exchange).

> **احمِ عبارة الاسترداد.** فهي تتحكم في ETH وأموالك ZEC.

## 1. ثبّت Zcash Snap

1. افتح دليل Snaps الخاص بـ [MetaMask](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. ابحث عن **محفظة Zcash المحمية** (المدرجة أيضًا باسم **WebZjs Zcash Snap**) والمنشورة من ChainSafe.
3. انقر على **إضافة إلى MetaMask**.
4. راجع الأذونات ووافق عليها: **إدارة حسابات Zcash** و**تخزين البيانات على جهازك**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. أضف الشبكة (اختياري)

إضافة شبكة اختيارية. فهي تزوّدك بتفاصيل شبكة MetaMask وروابط مستكشف الكتل. في MetaMask، اختر **إضافة شبكة** وأدخل القيم أدناه.

**BNB Smart Chain**

| الحقل | القيمة |
| --- | --- |
| الاسم | BNB Smart Chain |
| عنوان URL لـ RPC | `https://bsc-dataseed.binance.org` |
| معرّف السلسلة | 56 |
| الرمز | BNB |
| مستكشف الكتل | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| الحقل | القيمة |
| --- | --- |
| الاسم | Zcash Mainnet |
| عنوان URL لـ RPC | `https://zjs.zec.rocks` |
| الرمز | ZEC |

`https://zjs.zec.rocks` هو خادم lightwalletd متوافق مع WebZjs (gRPC-web)، ويشغّله zec.rocks (@emersonian). لاستخدام testnet، استخدم `https://zjs.zec.rocks/testnet`. إذا كنت تستضيف محفظة الويب WebZjs بنفسك، فعيّن هذه القيمة على `LIGHTWALLETD_PROXY`.

## 3. اتصل بمحفظة WebZjs

1. انتقل إلى [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. انقر على **الاتصال بـ MetaMask Snap**.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. وافق على الاتصال في MetaMask.
4. راجع ملخص حسابك، الذي يعرض عنوانك الموحّد وعنوانك الشفاف (transparent).
5. انتظر اكتمال المزامنة قبل استخدام المحفظة.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. موّل محفظتك

- **بادل ETH مقابل ZEC.** استخدم خدمة مثل LeoDex وأرسل ZEC إلى عنوانك المحمي (address).
- **اسحب من منصة تداول.** أرسل ZEC الذي اشتريته إلى عنوانك المحمي WebZjs.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **حافظ على حماية أموالك.** استخدم عنوانك المحمي لضمان الخصوصية (privacy) الكاملة.

## 5. أرسل ZEC واستقبلها

1. في WebZjs، افتح **تحويل الرصيد**.
2. أدخل **عنوان المستلِم المحمي** و**المبلغ**.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. أكّد المعاملة (transaction) بتوقيعها في MetaMask.

ستظهر الأموال المستلمة في WebZjs بعد تأكيد المعاملة.

## 6. تحقّق واستكشِف الأخطاء

لا يعرض MetaMask ZEC مباشرةً، لذا تحقّق من **WebZjs** للاطلاع على رصيدك المحدّث. إذا حدث خطأ:

- تأكّد من أنك ثبّت ChainSafe Snap الرسمي.
- تحقّق من صحة إعدادات الشبكة.
- تحقّق من صحة تنسيق العنوان.
- أعد الاتصال باستخدام **الاتصال بـ Snap** عند الحاجة.

> **نصيحة أمنية.** ثبّت فقط ChainSafe Snap الخاضع للتدقيق، وراجع أذوناته قبل الموافقة عليها.

## 7. تحقّق من مكوّنات عنوانك

1. افتح قسم **الاستلام**. يظهر عنوانك الموحّد افتراضيًا.
2. انسخه والصقه في شريط البحث في [ZecBlock](https://zecblock.com).
3. يعرض المستكشف جميع مكوّنات العنوان الموحّد: عناوين **Orchard** و**Sapling** و**الشفافة**.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## معلومات مفيدة

- قد تستغرق إثباتات المعاملات المحمية (proofs) بعض الوقت. ينفّذ WebAssembly العمليات الحسابية في متصفحك.
- الاسترداد بسيط: ثبّت MetaMask وSnap، ثم استورد عبارة البذور (seed phrase) الحالية.
- يضبط Snap الإعداد الافتراضي على ZEC المحمي. ولا يركّز على العناوين الشفافة.
- استخدم [zecblock.com](https://zecblock.com) للتحقّق من المعاملات.
