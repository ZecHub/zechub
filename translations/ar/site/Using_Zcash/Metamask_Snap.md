<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="تحرير الصفحة"/>
</a>

# دليل التكامل مع MetaMask Zcash Snap

> احتفظ بـ ZEC المحمية وأرسلها من إضافة المتصفح MetaMask، باستخدام Zcash Snap الخاصة بـ ChainSafe ومحفظة الويب WebZjs.

## خلاصة سريعة

* يضيف ChainSafe Zcash Snap ZEC محميًا إلى MetaMask على أجهزة سطح المكتب (Chrome وEdge وFirefox). لا حاجة إلى برنامج Zcash منفصل.
* تُشتق مفاتيح Zcash من عبارة الاسترداد MetaMask. تحمي هذه العبارة الآن كلاً من ETH وZEC لديك.
* تدير ZEC عبر محفظة WebZjs على webzjs.red.dev، وليس ضمن قائمة الأصول الخاصة بـMetaMask.
* يحصل حسابك على عنوان موحّد، لذا يرسل إليك المرسلون الأموال عبر المجمّع الأكثر خصوصية الذي يدعمونه.
* موّله عبر المبادلة (مثلًا من ETH إلى ZEC) أو عبر سحب ZEC من منصة تداول إلى عنوانك المحمي.
* الاسترداد: أعد تثبيت MetaMask وSnap، ثم استورد عبارة الاسترداد الحالية.

## الشرح الأساسي

MetaMask Snap إضافة صغيرة معزولة تعلّم MetaMask سلسلة كتل جديدة. يتيح Zcash Snap، الذي طورته ChainSafe ودققته Hacken، لـ MetaMask اشتقاق مفاتيح Zcash من عبارة الاسترداد الحالية وتوقيع معاملات Zcash.

لا تعرض MetaMask نفسها رصيد ZEC. بدلاً من ذلك، تتصل محفظة الويب WebZjs بـ Snap، وتزامن البيانات مع شبكة Zcash عبر خادم lightwalletd، ثم تعرض عناوينك ورصيدك. وتُحتسب إثباتات المعاملات المحمية في متصفحك باستخدام WebAssembly، ولهذا قد يستغرق الإرسال بعض الوقت.

تغطي الخطوات أدناه تثبيت Snap، والاتصال بـ WebZjs، وتمويل المحفظة، والإرسال والاستلام، والتحقق من مكونات عنوانك الموحّد.

## الدليل الكامل

للاطلاع على شرح مرئي وخطوات كاملة، شاهد هذا [دليل YouTube](https://www.youtube.com/watch?v=UJh9Ilkohdw): 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="How to use ZEC on MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     
يدعم MetaMask الآن Zcash ZEC المحمية عبر Zcash Snap المطوّر من ChainSafe، ما يتيح لك إرسال واستقبال وإدارة ZEC خاصة مباشرةً في محفظتك على المتصفح. دقّقته **Hacken** وأُدرج في **دليل Snaps الرسمي MetaMask**، ولا يتطلب **برنامج Zcash منفصلًا** - فقط MetaMask وSnap.

---

## **المتطلبات الأساسية**


> [إضافة MetaMask](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (لأجهزة الكمبيوتر فقط) - Chrome أو Edge أو Firefox.
> حساب MetaMask - أمّن عبارة البذور؛ يشتق Snap مفاتيح Zcash منها.  
> اتصال إنترنت مستقر - لمزامنة البيانات مع شبكة Zcash.  
> الأموال - ETH لمبادلته بـ ZEC أو ZEC من منصة تداول.

> **نصيحة:** أمّن عبارة الاسترداد الخاصة بـ MetaMask؛ فهي تتحكم في كل من ETH وZEC.

---

## **1. تثبيت Zcash Snap**

1. انتقل إلى [دليل Snaps الخاص بـ MetaMask](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. ابحث عن [**"Zcash WebZjs Wallet"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) أو [**"WebZjs Zcash Snap"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. انقر على **تثبيت/إضافة إلى MetaMask**.
4. وافق على الأذونات مثل:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. لا حاجة إلى إضافة شبكة**

لا تحتاج إلى إضافة شبكة Zcash في MetaMask. يقبل نموذج **إضافة شبكة** لدى MetaMask نقاط نهاية RPC المتوافقة مع Ethereum (EVM) فقط، ويتحقق من سلسلة المعرّف لكل منها. لا يتوفر أي منهما لدى Zcash، لذا يُرفض خادم Zcash مع رسالة «تعذر جلب معرّف السلسلة. هل عنوان URL الخاص بـ RPC صحيح؟». ويتصل كل من Snap ومحفظة WebZjs بـ Zcash تلقائياً.

تصل محفظة WebZjs إلى Zcash عبر `https://zjs.zec.rocks/mainnet`، وهو خادم lightwalletd متوافق مع WebZjs (gRPC-web) تديره [zec.rocks](https://zec.rocks) (@emersonian). لشبكة الاختبار، استخدم `https://zjs.zec.rocks/testnet`. إذا كنت تشغّل محفظة الويب WebZjs بنفسك، فهذه هي القيمة التي تضبطها في `LIGHTWALLETD_PROXY`.

---

## **3. الاتصال بمحفظة WebZjs**

1. انتقل إلى [webzjs.red.dev](https://webzjs.red.dev)، موقع المحفظة المدرج لهذا Snap في دليل Snaps الخاص بـ MetaMask. يطلب الموقع الأقدم webzjs.chainsafe.dev Snap مختلفاً يرفض MetaMask تثبيته («هذه الـ snap ليست في قائمة السماح»).  
2. انقر على **الاتصال بـ MetaMask Snap**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. وافق على الاتصال.  
4. اعرض ملخص حساب Zcash، بما في ذلك:
   - العناوين الموحّدة والعنوان الشفاف

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. انتظر حتى تكتمل المزامنة.




---

## **4. تمويل محفظتك**

> **مبادلة ETH مقابل ZEC** - استخدم خدمات مثل **LeoDex** وأرسل الأموال إلى عنوانك المحمي.  
> **السحب من منصة تداول** - اسحب ZEC التي اشتريتها إلى عنوان WebZjs المحمي.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => استخدم عناوين (z) المحمية لتحقيق **الخصوصية الكاملة**.

---

## **5. إرسال / استلام ZEC**

1. في **WebZjs**، انتقل إلى **Transfer Balance**.  
2. أدخل:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. أكّد المعاملة في MetaMask (وقّع المعاملة).  
5. ستظهر الأموال المستلمة في WebZjs بعد التأكيد.

---

## **6. التحقق / استكشاف الأخطاء وإصلاحها**

> تحقّق من **WebZjs** للاطلاع على الأرصدة المحدّثة **(لم يُدرج MetaMask ZEC مباشرةً)** .  
> إذا واجهت مشكلات:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **نصيحة أمنية:** ثبّت فقط **محفظة Zcash WebZjs المدققة Snap** من دليل Snaps الخاص بـ MetaMask؛ وراجع الأذونات قبل الموافقة.

---

## **7. التحقق من مكونات العنوان**

1. انتقل إلى قسم **الاستلام** - سيظهر عنوانك الموحّد افتراضياً.  
2. انسخ العنوان الموحّد وانتقل إلى مستكشف الكتل الخاص بـ [Zcash](https://mainnet.zcashexplorer.app/).  
3. الصق عنوانك الموحّد في شريط البحث.  
4. سترى الآن كل مكونات العنوان الموحّد، ومنها:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **ملاحظات إضافية**

> استخدم [أحدث إصدار من MetaMask](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) - يدعم الإصدار العام Snaps.  
> قد تستغرق إثباتات المعاملات المحمية بعض الوقت؛ إذ يتولى WebAssembly الحساب داخل المتصفح.  
> الاسترداد بسيط، أعد تثبيت MetaMask وSnap، ثم استورد عبارة البذور الحالية.  
> تستخدم Snap افتراضياً **المعاملات ZEC المحمية**؛ فالعناوين الشفافة **ليست محور التركيز**.  
> استخدم [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) لتأكيد المعاملات.
