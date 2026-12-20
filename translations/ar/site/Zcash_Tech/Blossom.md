<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Blossom

Blossom جعلت Zcash الكتل (block) تصل بسرعة مضاعفة تقريبًا، من دون تغيير كمية ZEC التي تنشئها الشبكة بمرور الوقت. دخلت حيز التشغيل على الشبكة الرئيسية عند الكتلة 653,600 في 11 ديسمبر 2019 (UTC).

> **سجل تاريخي.** تصف هذه الصفحة Blossom كما كانت عند تفعيلها في 11 ديسمبر 2019. ربما غيّرت ترقيات الشبكة (network upgrade) اللاحقة هذه القواعد. للاطلاع على الحالة الحالية، راجع [ترقيات الشبكة](/start-here/network-upgrades).

## لمحة سريعة

| | قبل Blossom | بعد Blossom |
|---|---|---|
| **الوقت المستهدف بين الكتل** | 150 ثانية | 75 ثانية |
| **مكافأة الكتلة** | المكافأة كاملة | نصف المكافأة |
| **الفاصل الزمني بين عمليتي التنصيف** | 840,000 كتلة | 1,680,000 كتلة |
| **ZEC المنشأة لكل وحدة زمنية** | لم تتغير | لم تتغير |

Blossom هي Zcash [ترقية الشبكة (network upgrade)](../start-here/network-upgrades)، وقد نُشرت بواسطة [ZIP عام 206](https://zips.z.cash/zip-0206). ويُحدَّد تغييرها الرئيسي في الإجماع في [ZIP 208](https://zips.z.cash/zip-0208). وتولت Electric Coin Company قيادتها والإعلان عنها.

## لماذا يهم ذلك

عندما ترسل ZEC، تنتظر تأكيدها في كتلة. قلّصت Blossom مدة الانتظار المتوقعة لهذا التأكيد الأول إلى النصف، وأتاحت للسلسلة حمل مزيد من المعاملات (transaction) في المدة نفسها. وقد حققت ذلك من دون إنشاء المزيد من ZEC ومن دون تغيير موعد عمليات التنصيف المستقبلية.

## كتل أسرع

الفاصل الزمني المستهدف بين الكتل هو المدة التي تسعى الشبكة إلى تحقيقها بين كتلة وأخرى. خفّضت Blossom هذه المدة من 150 إلى 75 ثانية ([ZIP 208](https://zips.z.cash/zip-0208)). تُعثر على الكتل بإثبات العمل (proof of work)، لذا تختلف المدة الفعلية بين الكتل، لكن الهدف أصبح كتلة واحدة كل 75 ثانية تقريبًا.

وينتج عن ذلك أمران:

1. **سعة أكبر.** تصل الكتل بمعدل يقارب ضعف المعدل السابق، لذا تستطيع السلسلة حمل نحو ضعف عدد المعاملات لكل وحدة زمنية.
2. **تأكيد أول أسرع.** لن تنتظر طويلًا حتى تصل الكتلة التالية.

![Before Blossom the block target was 150 seconds with slower confirmations and lower throughput. After Blossom the target is 75 seconds with faster confirmations and roughly double the throughput](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## الحفاظ على ثبات الإصدار

تثير سرعة الكتل سؤالًا: إذا أنشأت Zcash ضعف عدد الكتل، وظلت مكافأة كل منها كما هي، فستنشئ الشبكة ZEC بسرعة مضاعفة. تتجنب Blossom ذلك بخطوتين:

1. **خفضت المكافأة إلى النصف** لكل كتلة.
2. **ضاعفت الفاصل الزمني بين عمليتي التنصيف** من 840,000 إلى 1,680,000 كتلة ([ZIP 208](https://zips.z.cash/zip-0208)).

إن مضاعفة عدد الكتل، مع دفع نصف المكافأة عن كل منها، تعطي المقدار نفسه من ZEC لكل وحدة زمنية. ولم يتغير جدول المعروض ولا مواعيد عمليات التنصيف المستقبلية بالوقت الفعلي.

![How Blossom keeps issuance steady: 75 second blocks arrive twice as often, the per-block reward is halved, the halving interval is doubled, so total emission over time stays the same](/content-images/blossom-emission-balance-f2443e29ab.webp)

## ترقية إلزامية

Blossom كانت تغييرًا ثنائي الجانب في الإجماع، لذا كان على كل عقدة (node) الترقية لمواصلة اتباع السلسلة (chain) ([ZIP 206](https://zips.z.cash/zip-0206)). فُعّلت عند الكتلة 653,600، ولها معرّف فرع إجماع خاص بها، وهو وسم يتيح للعقد والمعاملات تأكيد أنها تتبع قواعد Blossom. واستخدمت آلية ترقية الشبكة القياسية الخاصة بـ Zcash ([ZIP 200](https://zips.z.cash/zip-0200)).

## موضع Blossom

كانت Blossom ثالث ترقية للشبكة في Zcash، بعد Overwinter وSapling وقبل Heartwood وCanopy. أعادت Sapling تصميم التشفير المحمي (shielded). أما Blossom فركزت على التوسع والسرعة، ولم تضف أي ميزات جديدة للخصوصية (privacy).

## مسرد المصطلحات

| المصطلح | المعنى بلغة بسيطة |
|---|---|
| الفاصل الزمني المستهدف بين الكتل | المدة التي تسعى الشبكة إلى تحقيقها بين كتلة وأخرى |
| مكافأة الكتلة | ZEC الجديدة التي تُنشأ وتُدفع عند تعدين (mining) كل كتلة |
| الفاصل الزمني بين عمليتي التنصيف | عدد الكتل التي تمر بين كل عمليتي تنصيف لمكافأة الكتلة |
| معرّف فرع الإجماع | وسم يحدد مجموعة قواعد الشبكة التي تتبعها عقدة أو معاملة |
| تغيير ثنائي الجانب في الإجماع | تغيير في القواعد يجب على كل عقدة اعتماده للبقاء على الشبكة |
| ترقية الشبكة (NU) | تغيير منسق لقواعد الإجماع في Zcash، يُفعّل عند ارتفاع محدد للكتلة |

## أسئلة شائعة

<FaqItem q="Does Blossom change how much ZEC exists or when halvings happen?">

لا. خُفّضت مكافأة الكتلة إلى النصف وضُوعف الفاصل الزمني بين عمليتي التنصيف في الوقت نفسه، لذا بقيت كمية ZEC التي تُنشأ لكل وحدة زمنية، ومواعيد عمليات التنصيف المستقبلية، كما هي.

</FaqItem>

<FaqItem q="Does Blossom change my ZEC or my privacy?">

لا. غيّرت Blossom توقيت الكتل وحساب المكافآت، ولم تمس أرصدتك أو معاملاتك المحمية.

</FaqItem>

<FaqItem q="What does 75 seconds actually mean?">

إنه وقت مستهدف، وليس ضمانًا. تُعثر على الكتل بإثبات العمل، لذا تختلف المدة الفعلية بين الكتل. وتهدف الشبكة إلى إنشاء كتلة كل 75 ثانية تقريبًا بدلًا من كل 150 ثانية.

</FaqItem>

<FaqItem q="Did I have to do anything when Blossom activated?">

إذا كنت تشغّل عقدة كاملة (full node)، فقد احتجت إلى ترقيتها، لأن Blossom كانت إلزامية. وإذا كنت تستخدم محفظة (wallet)، فقد احتجت إلى إصدار يدعم القواعد الجديدة.

</FaqItem>

<FaqItem q="Why halve the block reward at all?">

لأن الكتل أصبحت تصل بسرعة مضاعفة. ويمنع خفض مكافأة كل كتلة إلى النصف إنشاء ZEC بسرعة مضاعفة على الشبكة.

</FaqItem>

## اختبر فهمك

**جعلت Blossom Zcash الكتل تصل بمعدل يقارب الضعف. فلماذا لم يتضاعف معدل إنشاء ZEC الجديدة؟**

لأن Blossom خفّضت أيضًا المكافأة المدفوعة لكل كتلة إلى النصف، وضاعفت الفاصل الزمني بين عمليتي التنصيف. إن مضاعفة عدد الكتل، مع دفع نصف المكافأة عن كل منها، تعطي المقدار نفسه من ZEC لكل وحدة زمنية.

## الموارد

- [ZIP 208: تقصير الفاصل الزمني المستهدف بين الكتل](https://zips.z.cash/zip-0208)
- [ZIP 206: نشر ترقية الشبكة Blossom](https://zips.z.cash/zip-0206)
- [Blossom ترقية الشبكة](https://z.cash/upgrade/blossom/)
- [Blossom ترقية تحسن السرعة وقابلية التوسع والسعة (Electric Coin Company)](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

## انظر أيضًا

- [Zcash ترقيات الشبكة](../start-here/network-upgrades)
- [Zcash السياسة النقدية](../start-here/zcash-monetary-policy)
- [ما ZEC وZcash](../start-here/what-is-zec-and-zcash)
- [العقد الكاملة](../zcash-tech/full-nodes)
- [NU6.1](../zcash-tech/nu6-1)

---

السلسلة: [فهرس ترقيات الشبكة](../start-here/network-upgrades) · السابق: [Sapling](../zcash-tech/sapling) · التالي: [Heartwood](../zcash-tech/heartwood)
