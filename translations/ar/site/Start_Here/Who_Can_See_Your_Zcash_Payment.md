<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Who_Can_See_Your_Zcash_Payment.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# من يستطيع رؤية Zcash Payment؟

## أول شيء عليك فهمه

في معظم سلاسل الكتل (blockchains)، لا خيار أمامك. فكل ما ترسله يكون علنيًا إلى الأبد، ويمكن لأي شخص الاطلاع عليه.

تمنحك Zcash خيارًا بدلًا من ذلك. ويكون هذا الخيار على مرحلتين: **أولًا، عندما تختار العنوان الذي سترسل إليه، وثانيًا، عندما تقرر من سيحصل على مفتاح لقراءة سجل معاملاتك.**

توضح الصورة أدناه الأمرين معًا.

![Zcash key types and what a block explorer can see for each of the four transaction paths](/content-images/who-can-see-your-zcash-payment-04d41ac960.webp)

---

## الخيار الأول: أي عنوان تختار

كل Zcash payment تنتقل بين عنوانين، ويمكن أن يكون كل منهما شفافًا (transparent) أو محميًا (shielded). وهذا يتيح أربعة مسارات، يكشف كل منها مقدارًا مختلفًا.

<div className="hidden md:block">

| من | إلى | المرسِل | المستلِم | المبلغ |
| --- | --- | --- | --- | --- |
| شفاف | شفاف | علني | علني | علني |
| شفاف | محمي | علني | مخفي | علني |
| محمي | شفاف | مخفي | علني | علني |
| محمي | محمي | مخفي | مخفي | مخفي |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**من شفاف إلى شفاف**

المرسِل: علني

المستلِم: علني

المبلغ: علني

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**من شفاف إلى محمي**

المرسِل: علني

المستلِم: مخفي

المبلغ: علني

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**من محمي إلى شفاف**

المرسِل: مخفي

المستلِم: علني

المبلغ: علني

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**من محمي إلى محمي**

المرسِل: مخفي

المستلِم: مخفي

المبلغ: مخفي

</div>

</div>

الرسوم (fee) علنية في جميع الحالات.

النمط أبسط مما يبدو: **كل ما يلامس عنوانًا شفافًا يصبح علنيًا.** لا تكشف عملية دفع (payment) تبقى داخل المجمّع (pool) المحمي طوال مسارها أي شيء سوى الرسوم.

ويكتسب هذا أهمية أكبر عند السحب من منصة تداول (exchange). فكثير من منصات التداول لا ترسل إلا إلى عناوين شفافة، ولذلك يكون السحب علنيًا. احمِ الأموال بنفسك فور وصولها، قبل إنفاقها.

للاطلاع بتعمق على ما يقرأه مستكشف السلسلة تحديدًا، راجع [ما الذي يستطيع مستكشف الكتل رؤيته](/zcash-tech/what-a-block-explorer-can-see).

---

## الخيار الثاني: من يحصل على مفتاح

الخصوصية التي لا يمكنك رفعها لا تفيدك. فأحيانًا تحتاج إلى إثبات أمر ما لمحاسب أو مدقق أو مكتب ضرائب. وتتيح لك Zcash فعل ذلك دون أن تطلب منك التخلي عن التحكم.

<div className="hidden md:block">

| المفتاح | ما الذي يتيحه | من يحصل عليه |
| --- | --- | --- |
| **مفتاح الإنفاق (spending key)** | يتيح الاطلاع على كل شيء ونقل الأموال. وهذا هو المال نفسه. | لا أحد. يبقى معك ولا تشاركه أبدًا، لأي سبب كان. |
| **Full Viewing Key** | للقراءة فقط. يعرض النشاط الوارد والصادر والأرصدة، لكنه لا يستطيع إنفاق زاتوشي واحد. | مدقق أو محاسب. |
| **Incoming Viewing Key** | أضيق نطاقًا: يعرض المدفوعات الواردة فقط. | منصة تداول أو تاجر يحتاج إلى تأكيد وصول إيداع، بينما يبقى مفتاح الإنفاق على جهاز لا يتصل بالإنترنت أبدًا. |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**مفتاح الإنفاق**

يتيح الاطلاع على كل شيء ونقل الأموال. وهذا هو المال نفسه.

*من يحصل عليه:* لا أحد. يبقى معك ولا تشاركه أبدًا، لأي سبب كان.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Full Viewing Key**

للقراءة فقط. يعرض النشاط الوارد والصادر والأرصدة، لكنه لا يستطيع إنفاق زاتوشي واحد.

*من يحصل عليه:* مدقق أو محاسب.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Incoming Viewing Key**

أضيق نطاقًا: يعرض المدفوعات الواردة فقط.

*من يحصل عليه:* منصة تداول أو تاجر يحتاج إلى تأكيد وصول إيداع، بينما يبقى مفتاح الإنفاق على جهاز لا يتصل بالإنترنت أبدًا.

</div>

</div>

الترتيب مهم. امنح أضيق مفتاح يفي بالغرض، لا أوسع مفتاح لديك.

---

## ما يغفل عنه المبتدئون

**لا يمكن إبطال مفتاح العرض (viewing key).** لا يوجد زر «التراجع عن المشاركة». فبمجرد أن يحصل عليه شخص ما، يمكنه قراءة ذلك العنوان ما دام موجودًا. وإذا احتجت إلى قطع إمكانية الوصول، فانقل أموالك إلى عنوان جديد.

**الرسوم علنية حتى في عملية دفع محمية بالكامل.** المبلغ مخفي، أما الرسوم فليست كذلك.

**ما يصبح علنيًا يظل علنيًا.** فكل ما تعرضه السلسلة اليوم ستعرضه بعد 20 عامًا. ولا يمكنك أن تقرر حماية عملية دفع *بعد* إرسالها.

---

## طبّق ذلك عمليًا

- استخدم محفظة (wallet) تحمي الأموال تلقائيًا، مثل [ZODL](https://zodl.com) أو [Zingo!](https://www.zingolabs.org/).
- احمِ الأموال فور وصولها من منصة تداول، قبل إنفاقها.
- ادفع إلى عناوين محمية كلما كان المستلِم يدعم ذلك.
- قبل مشاركة مفتاح عرض، اسأل نفسك: ما أصغر مفتاح يجيب عن السؤال المطروح؟

---

## الموارد

- [شرح مفاتيح العرض (Electric Coin Company)](https://electriccoin.co/blog/explaining-viewing-keys/)
- [الإفصاح الانتقائي ومفاتيح العرض (Electric Coin Company)](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ZIP 310: مفاتيح العرض](https://zips.z.cash/zip-0310)
- [كيف تعمل تقنية Zcash](https://z.cash/technology/)

## صفحات ذات صلة

- [أساسيات Zcash](/start-here/what-is-zec-and-zcash)
- [دليل المستخدم الجديد Zcash](/start-here/new-user-guide)
- [ما الذي يستطيع مستكشف الكتل رؤيته](/zcash-tech/what-a-block-explorer-can-see)
- [مفاتيح العرض](/zcash-tech/viewing-keys)
- [المعاملات](/using-zcash/transactions)

---

*إذا أردت إضافة تعديلات إلى صفحة الويكي هذه أو اقتراحها، فتفضل بزيارة مستودع [ZecHub GitHub وقدّم طلب سحب](https://github.com/ZecHub/zechub).*
