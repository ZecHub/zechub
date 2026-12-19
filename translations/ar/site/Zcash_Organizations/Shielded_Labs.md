# Shielded Labs

**Shielded Labs** منظمة مستقلة (organization) تموّلها التبرعات، وتتخذ من سويسرا مقرًا لها، وتضيف قدرات هندسية وبحثية إلى Zcash. وتتمثل مهمتها المعلنة في بناء أموال خاصة لا يمكن إيقافها، تعزز الحرية الإنسانية والسيادة الذاتية، مع التركيز على استدامة الشبكة وأمنها وقابليتها للتوسع.

<OrgLinks items='[{"label": "Website", "href": "https://shieldedlabs.net/"}, {"label": "Projects", "href": "https://shieldedlabs.net/projects/"}, {"label": "Team", "href": "https://shieldedlabs.net/team/"}, {"label": "GitHub", "href": "https://github.com/ShieldedLabs"}]' />

## لمحة سريعة

| | |
|---|---|
| **المقر** | سويسرا، تأسست كجمعية سويسرية |
| **التمويل** | تبرعات من حاملي Zcash وداعميه |
| **صندوق التطوير** | تعمل باستقلال عن صندوق التطوير ومكافآت الكتل |
| **العلاقة بالجهات الأخرى** | ليست جزءًا من Electric Coin Company أو Zcash Foundation أو Zcash Community Grants |
| **التركيز** | أبحاث البروتوكول والهندسة، لا المنتجات الاستهلاكية |

## المشاريع

| المشروع | ماهيته |
|---|---|
| [آلية استدامة الشبكة](https://shieldedlabs.net/nsm/) | تغييرات مقترحة لدعم استدامة سقف المعروض البالغ 21 مليون ZEC على المدى الطويل لدى Zcash، وتشمل عمليات حرق طوعية، ومنحنى إصدار أكثر سلاسة، وحرق الرسوم، كما هو موضح في ZIPs 233 و234 و235 |
| [Crosslink](https://shieldedlabs.net/crosslink-faq/) | ترقية مقترحة هجينة للإجماع تضيف نهائية إثبات الحصة (proof-of-stake) إلى إنتاج كتل إثبات العمل لدى Zcash. راجع بروتوكول [Crosslink](/zcash-tech/crosslink-protocol) |
| [الرسوم الديناميكية](https://shieldedlabs.net/fees/) | العمل على رسوم المعاملات المدفوعة بالسوق، بناءً على معاملات مماثلة |
| [Zero](https://shieldedlabs.net/zero/) | مجموعة من برمجيات البنية التحتية مفتوحة المصدر لـ Zcash، مخصصة لمنصات التداول ومجمّعات التعدين ومزودي المحافظ والمؤسسات الأخرى |
| [Ironwood](https://shieldedlabs.net/ironwood/) | ترقية الشبكة (network upgrade) والمجمّع المحمي (shielded pool) الجديد الذي أعادا سلامة المعروض المتداول القابلة للتحقق، بعد ثغرة Orchard |
| [Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) | أبحاث وهندسة لتطوير تشفير ما بعد الكم عالي الضمانات لـ Zcash |

كما تدعم Shielded Labs مشغّلي العقد ببنية تحتية تعمل لفترات طويلة ودعم على مستوى المؤسسات.

## Epoch

أُعلن عن Epoch في 1 October 2026. وهدفه تطوير تشفير عالي الضمانات وجاهز للإنتاج، يظل آمنًا مع تغير قدرات المهاجمين، بما في ذلك الحواسيب الكمومية والهجمات المدعومة بالذكاء الاصطناعي والجهات المعادية على مستوى الدول. ويستخدم التحقق الرسمي لإثبات تطابق التطبيقات مع التصميم التشفيري.

ويقوده ثلاثة من علماء التشفير:

- **Ulrich Haböck**، كبير علماء التشفير. عمل سابقًا عالم تشفير في StarkWare وعالم تشفير تطبيقيًا في Polygon Labs (Polygon Zero).
- **Luke Edwards**، مهندس تشفير. عمل سابقًا ضمن فريق هندسة التشفير في Aztec منذ عام 2022، وكان مؤخرًا قائدًا تقنيًا.
- **Suyash Bagad**، مهندس تشفير. عمل سابقًا في Aztec، حيث عمل على مكتبة التشفير Barretenberg وعائلة أنظمة الإثبات PLONK.

المرحلة 1 مخصصة للأبحاث والتصميم: استعراض الأبحاث القائمة، وتقييم الإنشاءات المرشحة وفقًا لمتطلبات Zcash الأمنية ومتطلبات الأداء، وكتابة مقترح تصميم محدد لما بعد الكم، بالتنسيق مع [مشروع Tachyon](/zcash-tech/project-tachyon) والجهود الأخرى. والهدف هو توفير تطبيق جاهز للإنتاج بحلول نهاية عام 2027، يمكن أن يشكل أساسًا لترقية مستقبلية للشبكة. وتقول Shielded Labs إنه ينبغي أن يوفر أمانًا لا يقل عن 128 بت، وأن يعتمد على افتراضات محدودة ومفهومة جيدًا، وأن يخضع للتحقق الرسمي.

## Ironwood

في عام 2026، اكتشف الباحث الأمني Taylor Hornby من Shielded Labs ثغرة حرجة تسمح بالتزوير في المجمّع المحمي لدى Orchard. وعولجت الثغرة من خلال ترقية طارئة للشبكة قادتها ZODL.

ثم أعادت [Ironwood](/zcash-tech/ironwood) الثقة المستقلة بالمعروض المتداول. فهي تنشئ مجمّعًا محميًا جديدًا يستخدم دارة Orchard المصححة، وتغلق المجمّع الأصلي Orchard، بحيث لا يمكن للأموال مغادرته إلا عبر البوابة الدوارة القائمة لدى Zcash. وأسهم مشروع Tachyon وValar Group وZODL في وضع البنية، وكتابة قواعد الإجماع، وإجراء التحقق الرسمي. ونفّذ Zcash Foundation Ironwood في Zebra. وشاركت Shielded Labs في اكتشاف الثغرة وإصلاحها، وتصميم الحل ومراجعته، وإعداد المنظومة لتفعيله.

## معلومات الحوكمة

تنشر Shielded Labs [صفحة حوكمة](https://shieldedlabs.net/governance/) تتعقب استطلاعات البروتوكول، ومشاركة ZCAP، والتمويل الذي يوجّهه حاملو العملات، والمحافظ التي تدعم التصويت.

لا تستخدم Zcash الحوكمة التلقائية على السلسلة (on-chain) لإجراء تغييرات على البروتوكول. فالاستطلاعات ومدخلات المجتمع إشارات استشارية تسهم في عملية توافق تقريبي، وتهدف صفحة Shielded Labs إلى تسهيل متابعة هذه الإشارات والتحقق منها. راجع [تصويت حاملي العملات المحمية](/zcash-tech/shielded-coinholder-voting) و[نظرة عامة على التمويل والحوكمة](/zcash-community/zcash-governance).

## التمويل

تُموّل Shielded Labs من التبرعات. وقد أُعلن عن تبرعين:

- في 20 January 2026، تبرع Tyler وCameron Winklevoss بمبلغ 3,221 ZEC، أي نحو 1.2 مليون دولار أمريكي حينها، لدعم آلية استدامة الشبكة وCrosslink والرسوم الديناميكية. وكان هذا ثاني تبرع لهما؛ أما الأول، في عام 2023، فأسهم في تشكيل فريق Crosslink ([The Block](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492)).
- في 6 February 2026، قدم Vitalik Buterin تبرعًا ثانيًا إلى Crosslink، للمساعدة على نقل المشروع من مرحلة النموذج الأولي إلى شبكة اختبار دائمة ذات حوافز، ثم المضي به نحو الجاهزية للإنتاج.

## آلية العمل مع الجهات الأخرى

تحدد Shielded Labs أولوياتها بنفسها، وتتبع عملية ZIP، وتقول إنها تعمل عن كثب مع ZODL وZcash Foundation.

## صفحات ذات صلة

- [Crosslink بروتوكول](/zcash-tech/crosslink-protocol): تصميم نهائية إثبات الحصة الذي تعمل عليه Shielded Labs
- [Ironwood](/zcash-tech/ironwood): الترقية التي أعادت المعروض المتداول
- [مشروع Tachyon](/zcash-tech/project-tachyon): جهود التوسع التي تنسق معها Epoch
- [ZODL](/zcash-organizations/zodl) و[Zcash Foundation](/zcash-organizations/zcash-foundation): المؤسسات التي تعمل معها Shielded Labs
- [Obscura Labs](/zcash-organizations/obscura-labs): منظمة مستقلة في نيجيريا يشكر إعلانها Shielded Labs على دعمها

## المصادر

- [Shielded Labs: المشاريع](https://shieldedlabs.net/projects/)، و[Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/)، و[Ironwood](https://shieldedlabs.net/ironwood/)
- [Shielded Labs: منظمة مستقلة غير أمريكية](https://forum.zcashcommunity.com/t/shielded-labs-an-independent-non-us-organization/43855)، منتدى المجتمع Zcash
- [تبرع توأمي Winklevoss بمبلغ 1.2 مليون دولار من ZEC لدعم تطوير Zcash المستقل](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492)، The Block
