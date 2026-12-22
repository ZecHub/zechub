<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# الطريق إلى ZEC الخاص الآمن كموميًا، شرح مبسّط

*من أقفال جديدة إلى منزل جديد*

> **حتى 20 ديسمبر:** أصبح NU8 متاحًا على Mainnet في 17 ديسمبر 2026 (الكتلة 3,685,000). وIronwood متاح منذ يوليو 2026. أما Tachyon فلا يزال مقترحًا. والعمل مستمر على الحل ما بعد الكمومي.

## خلاصة سريعة

- قد تتمكن الحواسيب الكمومية يومًا ما من كسر التشفير الذي يحمي أصولنا الرقمية. وقد بدأ Zcash بالفعل دراسة ذلك.
- **أُنجز:** قدّم NU8 **Bonsai** (مخطط توقيع مقاوم للكم) لـZEC الشفاف. وأصبح Sapling مخصصًا للسحب فقط. ويتيح Ironwood (المجمّع الخاص الجديد) استرداد الأموال في حال حدوث اختراق كمومي.
- **التالي:** إضافة الخصوصية ما بعد الكمومية إلى المدفوعات المحمية وإطلاق مجمّع محمي جديد ما بعد كمومي. وتغطي خارطة طريق ZODL هاتين الخطوتين، ويشير [ZIP 219](https://zips.z.cash/zip-0219) إلى المجمّع الجديد.
- يدور **Tachyon** حول جعل Zcash أكثر قابلية للتوسع وتوفير خصوصية كاملة ما بعد كمومية.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## لمن هذا الدليل

هذا دليل لحاملي ZEC الذين سمعوا عن Ironwood وTachyon وBonsai والتحديثات ما بعد الكمومية، لكنهم غير متأكدين تمامًا من كيفية ترابطها.

<br/>

## المشكلة في صورة واحدة

للتوضيح، تخيّل أن عملاتك أشياء ثمينة في منزل مغلق (بتشفير المنحنيات الإهليلجية). يمكن لحاسوب كمومي قوي بما يكفي أن يكسر تلك الأقفال، لذا نحتاج إلى الترقية.

تتمثل المشكلات الرئيسية في السرقة والتزوير وكشف المدفوعات الخاصة. ولكل منها معالجة مستقلة وتتطلب عددًا من التحديثات.

<br/>

## أين نحن اليوم

### ZEC الشفاف: Bonsai (متاح)

قدّم NU8 نوعًا جديدًا من العناوين الشفافة. وتحمي **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274))، وهو مخطط توقيع قائم على التجزئة، العملات المرسلة إلى هذه العناوين. واستخدام Bonsai اختياري. لا تزال العناوين القديمة تعمل؛ وتحصل فقط على حماية إضافية إذا نقلت عملاتك إلى عنوان Bonsai وكانت محفظتك تدعمه. لمزيد من المعلومات، راجع إعلان [Zcash Foundation](https://forum.zcashcommunity.com/t/60258).

### Sapling: للسحب فقط (متاح)

بعد NU8، لن تتمكن من إضافة أي عملات جديدة إلى المجمّع Sapling، لكن لا يزال بإمكانك إنفاق العملات الموجودة في Sapling وسحبها ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood: المجمّع القابل للاسترداد (متاح)

Ironwood هو المجمّع المحمي الرابع لـZcash، ويتيح استرداد الأموال في حال حدوث اختراق كمومي عبر بروتوكول استرداد ([ZIP 2005](https://zips.z.cash/zip-2005)). وهو في الأساس نسخة احتياطية آمنة.

ملاحظتان من ZIP 2005:
- لا يجعل Ironwood البروتوكول آمنًا كموميًا بمفرده. إنه مجرد خطوة واحدة في هذا الاتجاه.
- لا تزال المواصفات عامة جدًا، ولم تُحسم بعد عدة قرارات تصميمية.

لا يمكنك استرداد أموالك في Sprout أو Sapling أو Orchard بهذه الطريقة. والخطة هي نقلها إلى Ironwood.

<br/>

## ما الخطوة التالية

### المراحل الثلاث

يوضح ZODL الانتقال كسلسلة من ترقيات الشبكة ([Zcash الانتقال إلى الأمان ما بعد الكمومي](https://forum.zcashcommunity.com/t/59915)):

1. **التعزيز.** إضافة تواقيع ما بعد كمومية إلى المعاملات الشفافة، وإيقاف المجمّعات المحمية القديمة، والاستعداد لمزيد من الترقيات. ويُعد NU8 جزءًا من ذلك ([ZIP 280](https://zips.z.cash/zip-0280)).
2. **الخصوصية.** تشفير ما بعد كمومي للمعاملات المحمية الجديدة.
3. **بروتوكول محمي ما بعد كمومي.** إطلاق مجمّع محمي جديد يكون الأمان والخصوصية في صميمه. ويذكر [ZIP 219](https://zips.z.cash/zip-0219) كلًا من Ironwood ثم Tachyon بوصفهما خطوتين في هذا الاتجاه.

لا تزال التفاصيل والجدول الزمني قيد الإعداد، لذا لا تتوفر مواعيد في هذه المرحلة.

### أين يندرج Tachyon

يركز Tachyon (فريق Sean Bowe) على جعل Zcash أكثر قابلية للتوسع. ويحقق ذلك عبر تقليل أحجام المعاملات بمقدار 100 مرة ومنع المدققين من التعامل مع حالة تزداد حجمًا باستمرار. ومن فوائده أيضًا توفير خصوصية كاملة ما بعد كمومية ([Project Tachyon](https://tachyon.z.cash/)). كما يقدم طريقة جديدة لمزامنة المحافظ مع سلسلة الكتل (المزامنة الغافلة؛ راجع منشور [Sean Bowe](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)). وتتوفر معلومات إضافية عن جانب التوسع في صفحة [Project Tachyon](/zcash-tech/project-tachyon).

<br/>

## ما الذي عليك فعله

1. إذا كانت لديك عملات في المجمّع Sapling، فانقلها إلى Ironwood باستخدام أداة ترحيل المحفظة. يُفضّل فعل ذلك على دفعات صغيرة بمرور الوقت، لأن نقل كل شيء دفعة واحدة قد يكشف معلومات إضافية.
2. انتظر حتى تدعم محفظتك الميزات المطلوبة للعملات الشفافة. تحقق دائمًا من توافق محفظتك قبل إجراء أي تغييرات.

<br/>

## أخطاء شائعة

- **«جعل NU8 جميع ZEC الخاصة آمنة كموميًا».** لا يغطي NU8 سوى الجزء الشفاف. وسيُعالج الجزء المحمي لاحقًا.
- **«Ironwood وTachyon هما الشيء نفسه».** يعمل Ironwood منذ يوليو 2026. أما Tachyon فهو مقترح منفصل يتعلق بقابلية التوسع.
- **«القابل للاسترداد يعني أنه آمن كموميًا».** هذا يعني فقط أنه يمكنك استرداد أموالك. ويوضح ZIP 2005 أن Ironwood وحده غير كافٍ.
- **«يجب أن أنقل كل شيء الآن».** لا داعي للعجلة، ولا يلزمك نقل جميع أموالك دفعة واحدة. يمكنك مواصلة إنفاق عملاتك القديمة ونقلها متى شئت باستخدام أدوات محفظتك.

<br/>

## مسرد المصطلحات

| المصطلح | المعنى المبسط |
|---|---|
| Post-quantum | مصمم ليبقى آمنًا حتى في مواجهة الحواسيب الكمومية |
| Bonsai | توقيع قائم على التجزئة يحمي العناوين الشفافة الجديدة (ZIP 274) |
| Ironwood | أحدث مجمّع محمي، مع notes يمكن استردادها بعد اختراق كمومي (ZIP 2005) |
| Sapling | مجمّع محمي أقدم، مخصص الآن للسحب فقط |
| Tachyon | تصميم مقترح للتوسع في Zcash، تكون الخصوصية ما بعد الكمومية أثرًا جانبيًا له |
| Oblivious synchronization | طريقة جديدة لمزامنة المحافظ مع السلسلة، يستخدمها Tachyon |
| Recovery protocol | بروتوكول مستقبلي لاستعادة الأموال من notes في Ironwood بعد اختراق كمومي |

<br/>

## المصادر

- [ZIP 2005: قابلية الاسترداد الكمومي في Ironwood](https://zips.z.cash/zip-2005)
- [ZIP 219: تعطيل إضافة قيمة جديدة إلى مجمّع قيمة السلسلة في Sapling](https://zips.z.cash/zip-0219)
- [ZIP 280: نشر ترقية الشبكة NU8](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai، مخطط توقيع شفاف ما بعد كمومي](https://zips.z.cash/zip-0274)
- [Zcash منتدى المجتمع: انتقال Zcash إلى الأمان ما بعد الكمومي (ZODL، 4 ديسمبر 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash منتدى المجتمع: NU8 متاح (Zcash Foundation، 17 ديسمبر 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash منتدى المجتمع: الهندسة وراء Ironwood وما بعدها (17 ديسمبر 2026)](https://forum.zcashcommunity.com/t/60255)
- [Project Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon، توسيع Zcash بالمزامنة الغافلة (2 أبريل 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## صفحات ذات صلة

- [NU8، شرح مبسّط](/zcash-tech/nu8)
- [Bonsai، شرح مبسّط](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [هل Zcash ما بعد كمومي؟](/zcash-tech/is-zcash-post-quantum)
- [الأمان ما بعد الكمومي](/zcash-tech/post-quantum-security)

_كتبه [Olly Okeev](https://x.com/OllyOkeev) لصالح ZecHub._
