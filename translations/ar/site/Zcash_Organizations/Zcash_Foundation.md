# Zcash Foundation

مؤسسة **Zcash Foundation (ZF)** هي منظمة أمريكية غير ربحية من نوع 501(c)(3)، تعمل على إنشاء البرمجيات المفتوحة التي تحافظ على الخصوصية (privacy) والبنية التحتية المجتمعية ودعمها. وهي تتولى صيانة **Zebra**، وهي عقدة إجماع مستقلة من Zcash، و**FROST**، وهي مكتبة للتوقيع الرقمي العتبي (signature)، كما تدير لجنة المجتمع الاستشارية التابعة لـ Zcash (ZCAP) وفعاليات مجتمعية مثل Zcon. وتعمل أيضًا خارج نطاق Zcash، مثل تطوير أدوات الخصوصية (privacy) للمساعدات الإنسانية.

<OrgLinks items='[{"label": "Website", "href": "https://zfnd.org/"}, {"label": "Zebra", "href": "https://zebra.zfnd.org/"}, {"label": "FROST", "href": "https://frost.zfnd.org/"}, {"label": "Transparency reports", "href": "https://zfnd.org/category/transparency-reports/"}, {"label": "Donate", "href": "https://zfnd.org/#donate"}]' />

## لمحة سريعة

| | |
|---|---|
| **النوع** | منظمة أمريكية غير ربحية من نوع 501(c)(3) لها مجلس إدارة |
| **القيادة** | عُيّن David Campbell مديرًا تنفيذيًا في 20 October 2026. ويواصل Alex Bornstein، الذي قاد المؤسسة منذ March 2025، أداء دور انتقالي حتى نهاية January 2027 |
| **البرمجيات** | Zebra (عقدة)، وFROST (التواقيع العتبية)، وZaino وZallet ضمن مجموعة Z3 |
| **المجتمع** | استطلاعات ZCAP، وZcon، وZcomm، وقمة المطورين Zcash، ومكالمات المجتمع |
| **أعمال أخرى** | مبادرة المساعدة المحمية، التي توصل أدوات الخصوصية إلى المساعدات الإنسانية |
| **التمويل** | التبرعات. لم تتلقَّ أموالًا من صندوق التنمية منذ November 2024 |

## القيادة

في 20 October 2026، عيّن مجلس الإدارة **David Campbell** مديرًا تنفيذيًا. لديه خبرة تقارب ثلاثة عقود في بناء الأنظمة وتأمينها: أسس شركة الأمن Electric Alchemy، وكان أول مدير تنفيذي في JumpCloud، وشغل منصب كبير مسؤولي الأمن في SendGrid حتى طرحها للاكتتاب العام. وهو ضمن منظومة Zcash منذ 2018، إذ عمل مستشارًا للشركة التي أصبحت ECC، ثم شغل منصب مدير العمليات فيها لأربعة أعوام، وعمل خلال العامين الماضيين مستشارًا تقنيًا للمؤسسة. وتتمثل أولوياته المعلنة في الحفاظ على سرعة Zebra وبنية المؤسسة التحتية وأمنهما وموثوقيتهما، مع تقاسم مزيد من الفرق مسؤولية Zcash، وجعل الخصوصية قابلة للاستخدام من الناس العاديين.

ويخلف **Alex Bornstein**، الذي انضم في 2021 بصفته مدير العمليات، ثم أصبح مديرًا تنفيذيًا في March 2025. وأعلن Bornstein تنحيه عن منصبه، وسيبقى حتى نهاية January 2027 للمساعدة في تسليم المهام.

يرأس مجلس الإدارة Andrew Miller، وأعضاؤه متطوعون لا يتقاضون أجرًا. راجع [صفحة الفريق](https://zfnd.org/#our-team) للاطلاع على قائمة الموظفين.

## ما الذي تفعله

- **Zebra.** تحتفظ المؤسسة بـ Zebra، المكتوب بلغة Rust. انتهى العمر الافتراضي لـ zcashd في يوليو 2026، ويمثل Zebra عقدة المؤسسة (node). وتُغطّى Zakura، وهي عقدة مبنية على Zebra ويقودها فريق آخر، في صفحة مستقلة. عندما اكتُشف في يونيو 2026 خلل في سلامة دائرة إثبات (proof) ضمن Orchard، أصدرت المؤسسة إصدارات طارئة من Zebra أوقفت إجراءات Orchard، ثم فعّلت NU6.2، ونفذت [Ironwood](/zcash-tech/ironwood)، وهي الترقية التي تلته، في Zebra. راجع [Zakura العقدة](/zcash-tech/zakura-node). راجع [Zebra](/zcash-tech/zebra-full-node) و[العقد الكاملة](/zcash-tech/full-nodes).
- **منظومة Z3.** يُراد لـ Zebra وZaino (مفهرس وخادم عميل خفيف (light client)) وZallet (محفظة سطر أوامر (wallet)) أن تحل محل zcashd القديمة. راجع [Zaino](/zcash-tech/zaino) للاطلاع على المفهرس.
- **FROST.** مخطط توقيع رقمي (signature) بعتبة يتيح لمجموعة التوقيع من دون أن يمتلك أي فرد المفتاح كاملًا. نُشر الإصدار 3 من FROST في 2026. تشمل الأهداف استكمال [ZIP 312](https://zips.z.cash/zip-0312)، ودمج FROST في zcash-devtool، ووضع بروتوكول لتوليد المفاتيح الموزع. راجع [FROST](/zcash-tech/frost).
- **مبادرة المساعدة المحمية (Shielded Aid Initiative).** تجارب ميدانية ودعم تقني لمساعدة منظمات الإغاثة على استخدام أدوات مصممة وفقًا لمبدأ الخصوصية منذ البداية (privacy-by-design tools)، والعمل على حل للهوية قائم على المعرفة الصفرية (zero-knowledge).
- **ZCAP.** تُعدّ لوحة المشورة المجتمعية التابعة لـ Zcash آلية الاقتراع لدى المؤسسة. وتُستخدم لانتخاب لجنة [Zcash Community Grants](/zcash-organizations/zcash-community-grants). في 2025، انتقل التصويت في ZCAP من Helios إلى Secure Internet Voting، وسجلت أول انتخابات تُجرى باستخدامه إقبالًا قياسيًا. شارك 14 مرشحًا في انتخابات اللجنة في يونيو 2026، وتولى الفائزان مقعديهما في 1 يوليو.
- **أصول المجتمع.** تولت المؤسسة في 2026 مسؤولية الإشراف على منظمة Zcash GitHub ونطاق z.cash وحساب @Zcash على X. وتتولى ZecHub إدارة الحساب يوميًا بموجب منحة متعددة السنوات (grant).
- **العلامة التجارية.** تطبق المؤسسة سياسة العلامة التجارية لـ [Zcash](https://zfnd.org/new-zcash-trademark-policy/)، التي جاءت مع تبرع ECC بالعلامة التجارية، لمساعدة الأشخاص على التمييز بين المصادر والتطبيقات والخدمات الرسمية وتلك الاحتيالية.

## الفعاليات

تنظم المؤسسة Zcon وتدعم الفعاليات المجتمعية. وأعلنت لعام 2026 عن الفعاليات التالية:

| الفعالية | الموعد والمكان |
|---|---|
| Zcomm | 24 March 2026، افتراضيًا، لمطوري المجتمع |
| قمة المطورين Zcash | 8 May 2026، روما |
| Zcon7 | 27-29 October 2026، كانكون، المكسيك، خلال أسبوع الذكرى السنوية العاشرة لـ Zcash. كانت التذاكر مجانية |

انطلقت قمة المطورين Zcash في صوفيا عام 2025، وعُقدت نسختها الثانية في روما في May 2026. أما Zcon VI، فقد عُقدت عبر الإنترنت في 2025.

## Arborist Calls

تستضيف المؤسسة Zcash **Arborist Calls**، وهي اجتماعات دورية لتطوير البروتوكول تتناول التخطيط لترقيات الشبكة، والعمل على تنفيذ العقد، واعتماديات المحافظ والبنية التحتية، وأبحاث البروتوكول. ويمكن لأي شخص حضورها. وتتناوب مواعيد المكالمات كي يتمكن المساهمون في مناطق مختلفة من المشاركة.

- تتضمن [Arborist Calls صفحة](https://zfnd.org/arborist-calls/) التابعة للمؤسسة التقويم وروابط الاجتماعات، وقد تتغير هذه الروابط.
- توجد جداول الأعمال والمحاضر في مستودع [arboretum-notes](https://github.com/ZcashCommunityGrants/arboretum-notes)، والتسجيلات في [Zcash قائمة تشغيل مكالمات Arborist](https://www.youtube.com/playlist?list=PL40dyJ0UYTLJqD_3PE9qiJTxse-iHnn1G).
- تحتفظ هذه الويكي بـ [Arborist Calls أرشيف قابل للبحث](/arborist-calls) وشرح توضيحي في [Arborist Calls الصفحة](/zcash-community/arborist-calls).

## التمويل والشفافية

حتى November 2024، تلقت المؤسسة جزءًا من صندوق التنمية بموجب [ZIP 1014](https://zips.z.cash/zip-1014). وتعتمد الآن على التبرعات، وتُفصّل أوجه إنفاقها في [تقارير الشفافية](https://zfnd.org/category/transparency-reports/) الفصلية. ويذكر استعراض 2025 أنها نشرت تقارير عن كل ربع سنة من الربع الرابع لعام 2024 حتى الربع الثالث لعام 2025، وأن تصنيفها لدى Charity Navigator هو 4 نجوم. راجع التقارير للاطلاع على الأرصدة والنفقات، إذ تتغير كل ربع سنة.

## العمل الأمني

في 2025، كلّفت المؤسسة Least Authority بإجراء تدقيق على تغييرات Zebra NU6.1، كما أجرت تدقيقًا خارجيًا على أدوات العميل والخادم الخاصة بـ FROST. وذكر تقريرها للربع الأول من 2026 أن Zebra 4.3.0 أصلح عيبين خطيرين: خللًا في حجب الخدمة عن بُعد، وخطأً في الإجماع قد يسمح بانقسام السلسلة. وذكر تقرير الربع الثاني أن سبعة إصدارات من Zebra قد صدرت، بينها إصلاحات أمنية لـ 13 مشكلة أُبلغ عنها عبر الإفصاح المسؤول، وأن الملفات الثنائية للإصدارات قابلة لإعادة الإنتاج وموقعة. إذا كنت تشغّل Zebra، فاحرص دائمًا على قراءة [ملاحظات الإصدار](https://github.com/ZcashFoundation/zebra/releases).

## صفحات ذات صلة

- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): اللجنة التي ينتخبها ZCAP التابع للمؤسسة
- [ZODL](/zcash-organizations/zodl) و[Shielded Labs](/zcash-organizations/shielded-labs): منظمتان تعمل المؤسسة معهما
- [Arborist Calls](/zcash-community/arborist-calls): مكالمات المؤسسة الدورية بشأن البروتوكول
- [نادي ZK AV](/zcash-organizations/zkav): مجموعة إعلامية مجتمعية بدأت باسم نادي A/V التابع للمؤسسة
- [Ironwood](/zcash-tech/ironwood): الترقية التي نفذتها المؤسسة في Zebra

## المصادر

- [Zcash Foundation: استعراض عام 2025](https://forum.zcashcommunity.com/t/zcash-foundation-2025-year-in-review/54401)، منتدى المجتمع Zcash، January 2026
- [Zcash Foundation لعام 2026: الإشراف والابتكار](https://forum.zcashcommunity.com/t/zcash-foundation-2026-stewardship-and-innovation/54477)، منتدى المجتمع Zcash، January 2026
- [Zcash Foundation تعيين David Campbell مديرًا تنفيذيًا](https://zfnd.org/zcash-foundation-names-david-campbell-executive-director/)، Zcash Foundation، 20 October 2026
- [التنحي عن Zcash Foundation](https://forum.zcashcommunity.com/t/stepping-down-from-the-zcash-foundation/58381)، Alex Bornstein، منتدى المجتمع Zcash
- [Zcash Foundation تقرير الربع الثاني من 2026](https://zfnd.org/wp-content/uploads/2026/08/Zcash-Foundation-Q2-2026-Report.pdf)
- [Zcash Foundation تعلن تعيين قيادات جديدة](https://zfnd.org/zcash-foundation-announces-new-leadership-appointments/)، November 2025
- [Zcash Foundation تصلح عيبين خطيرين في Zebra، وتعلن عن نفقات بقيمة 817,000 دولار في الربع الأول](https://news.bitcoin.com/zcash-foundation-patches-2-critical-zebra-flaws-reports-817k-in-q1-spending/)، Bitcoin.com
- [Zcash Foundation](https://zfnd.org/)
