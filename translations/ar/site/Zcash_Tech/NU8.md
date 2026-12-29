<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="تحرير الصفحة"/>
</a>

# NU8، شرح مبسّط

*أقفال جديدة لمنزل Zcash*

> **الحالة في 19 ديسمبر 2026:** تم تفعيل NU8 على Mainnet عند الكتلة **3,685,000** في 17 ديسمبر 2026 الساعة 03:33 UTC (مساء 16 ديسمبر في المناطق الزمنية للولايات المتحدة). حدّدت [ZIP 280](https://zips.z.cash/zip-0280) هذا الارتفاع في 13 ديسمبر 2026؛ وما زالت حالته «مسودة». تم تفعيل NU8 على Testnet عند الكتلة 4,726,000.

## خلاصة سريعة

- NU8 هي أحدث ترقية للشبكة لـ Zcash [network upgrade](/start-here/network-upgrades). وتهدف إلى إعداد Zcash للحواسيب الكمية.
- يحصل ZEC الشفاف على نوع جديد من العناوين. لا يمكن إنفاق العملات المرسلة إليه إلا باستخدام **Bonsai**، وهو توقيع مبني على دوال التجزئة.
- يصبح مجمّع **Sapling** مخصصًا للخروج فقط. لا يزال بإمكانك إنفاق عملات Sapling ونقلها، لكن لن تعود العملات الجديدة تدخل إليه.
- تحصل المعاملات على تنسيق جديد هو **v7**. وتظل التنسيقات الأقدم صالحة.
- تبقى الكتل عند 25 ثانية. وفُعّلت NU8 على Mainnet عند الكتلة 3,685,000 في 17 ديسمبر 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## لمن هذا المحتوى

- للمبتدئين الذين صادفوا «NU8» أو «Zcash مقاوم للحوسبة الكمية» في الأخبار ويريدون معرفة موجزة
- لكل من يحتفظ بـ ZEC في عنوان شفاف أو عنوان Sapling أو محفظة مادية
- للكتّاب والمشرفين الذين يحتاجون إلى صفحة واحدة لمشاركتها

<br/>

## منزل Zcash

تخيّل Zcash منزلًا له ثلاثة أبواب.

- **واجهة المتجر الزجاجية** هي الجانب الشفاف. تعمل العناوين الشفافة `t` مثل عناوين Bitcoin، ويمكن للجميع الاطلاع على ما بداخلها. تقدّر التقارير الصحفية وجود نحو 7.45 مليون ZEC فيها، وقد انكشفت مفاتيحها العامة بالفعل ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **الباب الجانبي** هو [Sapling](/zcash-tech/sapling)، المجمّع المحمي الأقدم.
- **الخزنة** هي [Ironwood](/zcash-tech/ironwood)، المجمّع المحمي الأحدث. ويمكن نقل note الخاصة به إلى بروتوكول مستقبلي لما بعد الحوسبة الكمية.

قد يتمكن حاسوب كمي كبير يومًا ما من كسر الأقفال القديمة، لأنها تعتمد على رياضيات المنحنيات الإهليلجية. ولا يوجد مثل هذا الحاسوب اليوم. ويفضّل مطورو Zcash تغيير الأقفال مبكرًا، قبل أن يحاول أحد فتح الباب.

<br/>

## ما الذي تغيّره NU8

### قفل جديد لواجهة المتجر

يُنفَق اليوم الرمز الشفاف بتوقيع ECDSA. ويمكن لحاسوب كمي تزويره. تضيف NU8 نوعًا جديدًا من العناوين تُنفَق عملاته باستخدام **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). ولا يعتمد Bonsai إلا على دوال التجزئة، ولا يعرف الباحثون هجومًا كميًا سريعًا على دالة تجزئة جيدة. ويمكن للمحفظة المادية التوقيع به خلال ثوانٍ. وترد قواعد إدراجه في Zcash ضمن [ZIP 273](https://zips.z.cash/zip-0273).

تظل العملات الشفافة القديمة صالحة، ويمكن إنفاقها كما اليوم. ولا تحصل على الحماية الجديدة إلا العملات المرسلة إلى النوع الجديد من العناوين، لذا سيتعين على الناس نقل عملاتهم مرة واحدة عندما تدعمها المحافظ.

لا يزال تصميم Bonsai قيد المراجعة، ولم يخضع بعد لتدقيق أمني مستقل.

### يصبح Sapling مخصصًا للخروج فقط

بعد NU8، لن تدخل أي قيمة جديدة إلى مجمّع Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). وسيظل بإمكانك إنفاق عملات Sapling وإرسالها بين عناوين Sapling ونقلها إلى Ironwood أو إلى مكان آخر. ولن يعود بإمكان المعدّنين تلقي مكافآت الكتل في Sapling.

والسبب هو تعذّر استعادة ملاحظات Sapling بعد حدوث اختراق كمي. ويوقف إغلاق المدخل نمو المجمّع، ويتيح للمطورين التركيز على Ironwood. وقد فعلت Zcash ذلك من قبل. أُغلق Sprout أمام العملات الجديدة عند Canopy، وأُغلق Orchard عند NU6.3.

عملاتك Sapling ليست مجمّدة بواسطة NU8. يقترح مقترح منفصل إيقاف جميع إنفاق Sapling ابتداءً من 12 يناير 2027. لم يُتخذ قرار بعد. راجع [نقل ZEC خارج Sapling](/using-zcash/moving-out-of-sapling) لمعرفة ما ينبغي فعله قبل ذلك.

### تنسيق جديد للمعاملات، v7

المعاملة أشبه بصندوق شحن ذي حجرات. يأتي تنسيق v7 ([ZIP 248](https://zips.z.cash/zip-0248)) بقائمة متفق عليها من الحجرات، ويمكن للمطورين إضافة حجرات جديدة لاحقًا دون إعادة تصميم الصندوق. يظل التنسيقان v5 وv6 صالحين، وتقبل العقد التنسيقات الثلاثة.

### بنود أصغر

- يسرد ZIP 280 أيضًا قواعد إزالة آلية استدامة الشبكة ([ZIP 233](https://zips.z.cash/zip-0233))، والرسوم الصريحة ([ZIP 2002](https://zips.z.cash/zip-2002))، وتغييرًا في التمويل ([ZIP 1018](https://zips.z.cash/zip-1018)) ينشئ صندوقًا مقفلًا جديدًا لصندوق مستقبلي للتطوير والدفاع القانوني، وينقل 50,000 ZEC من أموال Zcash Community Grants إلى آلية استدامة الشبكة.
- يحدد المطورون الترقية عبر معرّف فرع الإجماع، `0x42E13092`.

<br/>

## ما الذي لا تفعله NU8

- لا تجعل المجمّعات المحمية محمية بالكامل من الحوسبة الكمية. يأتي هذا المجمّع في خطوة لاحقة، وتمهّد NU8 الطريق له.
- تُبقي الكتل عند 25 ثانية، وهي السرعة التي حددتها [NU7](/zcash-tech/nu7) في 6 نوفمبر 2026. وقد أُسقطت فكرة جعل الكتل كل 20 ثانية.

<br/>

## ما الذي عليك فعله

### إذا كنت تملك ZEC

لا شيء الآن. عندما تُصدر محفظتك تحديثًا يدعم NU8:

1. حدّث محفظتك.
2. انقل العملات الشفافة إلى عنوانك الجديد المقاوم للحوسبة الكمية.
3. انقل عملات Sapling إلى Ironwood باستخدام أداة الترحيل التي توفرها محفظتك.

تظل العملات الشفافة القديمة قابلة للإنفاق، لذا لا حاجة إلى التسرع في إنفاقها. يختلف Sapling عن ذلك: يُقترح إيقاف مؤقت في 12 يناير 2027، لذا [انقل Sapling العملات](/using-zcash/moving-out-of-sapling) قبل ذلك الموعد.

### إذا كنت تطوّر محفظة

المرحلة الأولى: NU8 نشط على Mainnet، لذا فإن معرّف الفرع وارتفاع التفعيل ثابتان. أضف دعم الاستلام على العناوين الجديدة، والأرصدة، والتوقيع، وبرامج Ledger وKeystone الثابتة، وأدوات الترحيل، والحماية من إعادة استخدام المفاتيح أحادية الاستخدام.

### إذا كنت تدير عقدة

كان NU8 نشطًا منذ الكتلة 3,685,000. توقفت إصدارات العقد التي لا تدعم NU8 للشبكة الرئيسية قبل ذلك الارتفاع، وانقطعت عن الشبكة، لذا حدّث إصدارك إن لم تكن قد فعلت ذلك بعد.

- **Zebra**: يُفضّل استخدام الإصدار [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (أو 8.0.0). يتبع كلاهما NU8. يحظى الإصداران بالدعم حتى الكتلة 3,777,123 (نحو 12 يناير 2027).
- **Zakura**: يُفضّل استخدام الإصدار [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (أو 1.10.1 / 1.10.0). تدعم جميعها Mainnet NU8. تنتهي فترة الدعم قرب الكتلة 3,728,739 (أواخر ديسمبر 2026).
- **lightwalletd**: قم بالترقية إلى [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). لا تستطيع الإصدارات v0.6.3 وما قبلها تحليل معاملات V7، وتتوقف عن المزامنة عند الكتلة 3,685,000.

### إذا كنت تدير منصة تداول أو مجمّع تعدين

لم يعد من الممكن دفع مكافآت الكتل إلى Sapling، كما لم تعد حماية العملات الجديدة وإدخالها إلى Sapling تعمل. خطط لـ Ironwood أو لعناوين دفع شفافة، ولنوع العناوين الجديد.

<br/>

## استطلاع حاملي العملات

أُجري استطلاع مستقل لحاملي العملات من 5 ديسمبر حتى الساعة 8 صباحًا بتوقيت الساحل الشرقي الأمريكي في 8 ديسمبر 2026 (وجاء [الإعلان](https://x.com/ZakuraZcash/status/2129364079995478024) من Zakura). وطرح ثلاثة أسئلة: استخدام التواقيع القائمة على التجزئة للمعاملات الشفافة، وتعليق مؤقت لـ Ironwood إذا ثبت وجود ثغرة، وإيقاف الإيداعات إلى Sapling. وشارك نحو 1.63 مليون ZEC، وحصل كل جواب على أكثر من 99.5% من أصوات «نعم» ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)، [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

الاستطلاع غير ملزم. وأيّدت ZODL أهداف التدابير الثلاثة، لكنها لم تؤيد الاستطلاع نفسه، وتشير إلى أن إيداعات Sapling موجودة بالفعل ضمن نطاق مسودة NU8 (موقف [ZODL من Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). ينسّق المطورون الترقية عبر ZIPs. ولم يكن تعليق Ironwood سوى سؤال في الاستطلاع لحالة طوارئ، ولا يتضمن NU8 مفتاحًا كهذا. اطّلع على [تصويت حاملي العملات المحمية](/zcash-tech/shielded-coinholder-voting).

<br/>

## أخطاء شائعة

- **«تجعل NU8 كل Zcash مقاومًا للحوسبة الكمية».** تغطي الجانب الشفاف وتبدأ إغلاق Sapling. ويأتي مجمّع محمي بالكامل لما بعد الحوسبة الكمية في خطوة لاحقة.
- **«سيصبح عنواني t القديم آمنًا تلقائيًا».** لا تحصل على الحماية إلا العملات المنقولة إلى عنوان جديد مقاوم للحوسبة الكمية.
- **«جمّدت NU8 عملات Sapling الخاصة بي».** يظل الإنفاق والترحيل متاحين بعد NU8. ويُقترح بشكل منفصل إيقاف مؤقت يبدأ في 12 يناير 2027، ولم يُحسم أمره بعد.
- **«حسم الاستطلاع أمر NU8».** كان الاستطلاع غير ملزم. ويحدد المطورون الترقية عبر ZIPs.
- **«Bonsai هو ZIP 248».** Bonsai هو ZIP 274. أما ZIP 248 فهو تنسيق المعاملات.
- **«ستصبح الكتل أسرع مجددًا».** تظل الكتل كل 25 ثانية.

<br/>

## مسرد المصطلحات

| المصطلح | المعنى بلغة بسيطة |
|---|---|
| NU8 | أحدث ترقية لشبكة Zcash (فُعّلت على Mainnet عند الكتلة 3,685,000)، والمحددة في ZIP 280 |
| Post-quantum | مصمم لمقاومة الهجمات التي تستخدم حاسوبًا كميًا كبيرًا |
| Bonsai | مخطط توقيع مبني على دوال التجزئة، للعملات الشفافة (ZIP 274) |
| Transparent address | عنوان عام يبدأ بـ `t` ويعمل مثل عنوان Bitcoin |
| Sapling | المجمّع المحمي الأقدم، الذي سيصبح مخصصًا للخروج فقط |
| Ironwood | المجمّع المحمي الأحدث، وهو موطن ZEC الخاصة |
| v7 transaction | تنسيق المعاملة الجديد من ZIP 248 |
| Consensus branch ID | الرقم الذي يحدد مجموعة من قواعد الشبكة |

<br/>

## الموارد

- [ZIP 280: نشر ترقية شبكة NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: بروتوكول شفاف لما بعد الحوسبة الكمية](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai، مخطط توقيع شفاف لما بعد الحوسبة الكمية](https://zips.z.cash/zip-0274)
- [ZIP 219: تعطيل إضافة قيمة جديدة إلى مجمّع قيمة السلسلة Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: تنسيق معاملات قابل للتوسيع](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: موقف ZODL من استطلاع حاملي العملات المستقل](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: إعلان استطلاع حاملي العملات على X (5 ديسمبر 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: أيّد حاملو Zcash الترقيات لما بعد الحوسبة الكمية في تصويت شبه إجماعي (8 ديسمبر 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: أيّد حاملو Zcash ثلاثة تدابير للأمن الكمي](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: يكشف مطورو Zcash عن Bonsai (ديسمبر 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## صفحات ذات صلة

- [NU7](/zcash-tech/nu7)
- [Bonsai، شرح مبسّط](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [هل Zcash لما بعد الحوسبة الكمية؟](/zcash-tech/is-zcash-post-quantum)
- [الأمن لما بعد الحوسبة الكمية](/zcash-tech/post-quantum-security)
- [تصويت حاملي العملات المحمية](/zcash-tech/shielded-coinholder-voting)
- [ترقيات شبكة Zcash](/start-here/network-upgrades)

_كتبه [Olly Okeev](https://x.com/OllyOkeev) لـ ZecHub._
