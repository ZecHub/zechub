<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/New_User_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash دليل المستخدم الجديد


هل أنت جديد على Zcash؟ يأخذك هذا الدليل من البداية إلى أول دفعة خاصة بك. وهو مكتوب لمن لم يسبق له امتلاك ZEC، وترتبط كل خطوة بصفحة أكثر تفصيلاً إذا أردت معرفة المزيد.

## المسار في لمحة

<div className="hidden md:block">

| الخطوة | ما تفعله | أهميتها |
| --- | --- | --- |
| 1. شراء ZEC | احصل على ZEC من منصة تداول أو خدمة مبادلة | تحتاج إلى الرمز لاستخدام الشبكة |
| 2. إعداد محفظة | ثبّت محفظة محمية (shielded wallet) واحتفظ بنسخة احتياطية من عبارة البذور (seed phrase) | أنت تحتفظ بالمفاتيح، لا منصة التداول |
| 3. السحب | أرسل ZEC من منصة التداول إلى محفظتك | أصبحت عملاتك الآن تحت سيطرتك |
| 4. إرسال دفعة | أجرِ معاملة محمية (shielded transaction) صغيرة | تتأكد من أن كل شيء يعمل |
| 5. الانضمام إلى المجتمع | اطرح أسئلتك في المنتدى أو Discord | تحصل على المساعدة من المستخدمين الآخرين |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**1. شراء ZEC**

احصل على ZEC من منصة تداول أو خدمة مبادلة

*أهميتها:* تحتاج إلى الرمز لاستخدام الشبكة

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**2. إعداد محفظة**

ثبّت محفظة محمية واحتفظ بنسخة احتياطية من عبارة البذور

*أهميتها:* أنت تحتفظ بالمفاتيح، لا منصة التداول

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**3. السحب**

أرسل ZEC من منصة التداول إلى محفظتك

*أهميتها:* أصبحت عملاتك الآن تحت سيطرتك

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**4. إرسال دفعة**

أجرِ معاملة محمية صغيرة

*أهميتها:* تتأكد من أن كل شيء يعمل

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**5. الانضمام إلى المجتمع**

اطرح أسئلتك في المنتدى أو Discord

*أهميتها:* تحصل على المساعدة من المستخدمين الآخرين

</div>

</div>

لا تحتاج إلى شراء ZEC كامل. ZEC قابل للتجزئة، لذا يمكنك البدء بجزء منه.

## 1. شراء ZEC

لاستخدام شبكة Zcash، تحتاج إلى عملتها، ZEC. اختر منصة تداول من [قائمة منصات التداول](/using-zcash/custodial-exchanges)، أو اطّلع على [شراء ZEC](/using-zcash/buying-zec) للتعرف على خدمات المبادلة وطرق أخرى للحصول عليه.

تختلف البلدان المدعومة والرسوم وخيارات السحب من خدمة إلى أخرى وتتغير بمرور الوقت، لذا تحقّق من الموقع الرسمي للخدمة قبل الشراء. ابدأ بمبلغ صغير.

## 2. إعداد محفظة

تحتفظ منصة التداول بعملاتك نيابةً عنك. أما المحفظة التي تتحكم فيها، فتحتفظ بها بنفسك، ولهذا يقول الناس: «ليست مفاتيحك، ليست عملاتك». يشرح هذا [المقال من Ledger](https://www.ledger.com/academy/not-your-keys-not-your-coins-why-it-matters) هذه الفكرة.

اختر **محفظة محمية**، لأن المحافظ المحمية توفر لك الخصوصية (privacy) التي تميز ZEC. تقارن صفحة [المحافظ](/using-zcash/wallets) بينها جميعاً بحسب الجهاز والميزات والحالة. وهذه خيارات جيدة للبدء:

![mobile](/content-images/8b7618f5-dec6-4e6b-9804-db75be5c1e2f-14fa53d3bd.webp)

يستعرض هذا الفيديو المحافظ المحمية:

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/6IIRRZ17Q74"
    title="Zcash Shielded Wallets Explained"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

### احتفظ بنسخة احتياطية من عبارة البذور

عندما تطلب منك المحفظة الاحتفاظ بنسخة احتياطية من **عبارة البذور**، دوّنها على ورقة واحتفظ بها دون اتصال بالإنترنت.

- يمكن لأي شخص لديه العبارة الاستيلاء على أموالك، ولا يستطيع أحد استعادتها لك.
- لا تشاركها أبداً، ولا تحفظها كلقطة شاشة أو في ملاحظة سحابية.
- تأكد من صحة العبارة التي دوّنتها قبل إيداع الأموال في المحفظة.

## 3. سحب ZEC إلى محفظتك

افتح محفظتك، وانسخ عنوان الاستلام، ثم الصقه في نموذج السحب على منصة التداول. تحقّق من الأحرف الأولى والأخيرة في العنوان قبل التأكيد.

يحدد العنوان الذي تستخدمه مدى خصوصية السحب:

<div className="hidden md:block">

| العنوان | ماهيته | ما ينبغي فعله |
| --- | --- | --- |
| محمي أو موحّد | يخفي المستلم والمبلغ على السلسلة | استخدمه كلما قبلته منصة التداول |
| شفاف | علني، مثل عنوان Bitcoin | استخدمه فقط إذا اشترطت منصة التداول ذلك، ثم احمِ الأموال من داخل محفظتك بعد وصولها |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**محمي أو موحّد**

يخفي المستلم والمبلغ على السلسلة

*ما ينبغي فعله:* استخدمه كلما قبلته منصة التداول

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**شفاف**

علني، مثل عنوان Bitcoin

*ما ينبغي فعله:* استخدمه فقط إذا اشترطت منصة التداول ذلك، ثم احمِ الأموال من داخل محفظتك بعد وصولها

</div>

</div>

ابدأ بسحب مبلغ صغير، وانتظر وصوله، ثم أرسل الباقي.

يوضح هذا الفيديو الخطوات. وهو يستخدم الاسم السابق للمحفظة، Zashi، التي تُسمى الآن ZODL.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Avweu5V9QRc"
    title="Coinbase + Zashi: Buy Zcash & Shield Instantly"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 4. إرسال معاملة محمية

بعد وصول ZEC إلى محفظتك، يمكنك إرسال دفعة محمية. تخفي المعاملة المحمية المرسل والمستلم والمبلغ. ابدأ بمبلغ اختبار صغير، وتأكد من وصوله، ثم أرسل مبالغ أكبر. تشرح صفحة [المعاملات](/using-zcash/transactions) آلية الإرسال والاستلام.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/tEfQaYPV0UE"
    title="Useful Tips when using Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 5. الانضمام إلى المجتمع

يُعد [Zcash منتدى المجتمع](https://forum.zcashcommunity.com/) المكان الذي يناقش فيه المجتمع كل ما يتعلق بـ Zcash، كما يتوفر أيضاً خادم [Discord](https://discord.gg/zcash). قد تكون النقاشات تقنية، لكننا نرحب بالمبتدئين، ولا بأس بطرح الأسئلة.

## أخطاء شائعة

- **ترك ZEC على منصة التداول.** تحتفظ منصة التداول بالمفاتيح. اسحب أموالك إلى محفظتك الخاصة.
- **فقدان عبارة البذور.** لا يمكن استعادة الأموال من دونها. لا تشاركها أبداً ولا تحفظها كلقطة شاشة.
- **إرسال دفعة كبيرة في المرة الأولى.** أرسل مبلغاً صغيراً أولاً وتأكد من وصوله.
- **الإرسال إلى عنوان شفاف عن طريق الخطأ.** المدفوعات الشفافة علنية. استخدم عنواناً محمياً أو موحّداً عندما تريد الخصوصية.
- **ترك الأموال في عنوان شفاف.** احمِها فور وصولها.

## ما الذي تتعلمه بعد ذلك

- [Zcash الأساسيات](/start-here/what-is-zec-and-zcash): ماهية ZEC وZcash قبل أن تبدأ
- [المجمّعات المحمية](/using-zcash/shielded-pools): أهمية المعاملات المحمية
- [العناوين الموحّدة](/zcash-tech/unified-addresses): عنوان واحد لأنواع متعددة من المستلمين
- [مفاتيح العرض](/zcash-tech/viewing-keys): شارك سجل المعاملات دون التخلي عن التحكم في الإنفاق

## صفحات ذات صلة

- [شراء ZEC](/using-zcash/buying-zec): طرق الحصول على ZEC
- [المحافظ](/using-zcash/wallets): قارن بين جميع محافظ Zcash من حيث الميزات والمنصة
- [المعاملات](/using-zcash/transactions): كيفية إرسال ZEC واستلامها بخصوصية
