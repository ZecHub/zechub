[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Shade_Protocol.md)

# Shade Protocol

كان Shade Protocol منظومة للتمويل اللامركزي (DeFi) تحافظ على الخصوصية (privacy-preserving)، مبنية على Secret Network. وقد وفّرت رمزًا (token) للحوكمة (governance) والخزينة (treasury)، وعملة مستقرة تركّز على الخصوصية، وخدمات الإقراض والمبادلة (swap)، مع إبقاء الأرصدة والمعاملات (transaction) مشفّرة.

> **الحالة: يجري الإيقاف تدريجيًا.** في يونيو 2026، أعلن فريق Shade أن البروتوكول يدخل وضع الصيانة: يجري إيقاف ShadeX، وإصدار SILK، وسندات الضمان (bond)، والتحليلات، والتخزين (staking) لـ SHD تدريجيًا، ويركز الفريق على Feather، وهو منتج إقراض منفصل ([الطريق إلى Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)). كان بإمكان حاملي SHD حرق رموزهم للتسجيل للحصول على تخصيص مستقبلي من Feather، من دون ضمان مبلغ معين؛ وقد قُدّم موعد إغلاق فترة التسجيل لاحقًا وأُغلقت ([CryptoSlate, 21 August 2026](https://cryptoslate.com/holders-face-permanent-token-destruction-with-no-guarantee-of-value-as-immediate-deadline-looms-for-shades-privacy-protocol/)). وعلى نحو منفصل، قالت SCRT Labs إنها ستنهي تطويرها الخاص لـ Secret L1 في 1 سبتمبر 2026. تُحتفظ بهذه الصفحة سجلًا لما كان عليه Shade. لا تستخدمها دليلًا إلى أداة خصوصية نشطة.

## ما كان عليه Shade

عمل Shade على Secret Network، وهي طبقة أولى مبنية على Cosmos، وتتميز بـ **عقود ذكية (smart contract) مشفّرة**. تُشفّر مدخلات العقود ومخرجاتها وحالتها، لذلك تبقى البيانات خارج سجل سلسلة الكتل (blockchain) العام. كان بإمكان المطورين بناء تطبيقات تستخدم بيانات مشفّرة على Secret، وعبر المراسلات عبر السلاسل (cross-chain messaging)، على سلاسل كتل أخرى.

![Secret Network Diagram](/content-images/1-yyZ5hFOw6z8zXX_rgJn5iw-9091067aa1.webp)

كما استخدم مكوّنين قياسيين من Cosmos:

- **Cosmos SDK**، وهو إطار عمل معياري لبناء سلاسل كتل قابلة للتشغيل البيني.
- **Tendermint Core**، الذي يوفر إجماعًا (consensus) متحمّلًا للأخطاء البيزنطية (BFT) مع نهائية سريعة.

![Cosmos SDK and Tendermint Core Diagram](/content-images/83dfbb311bfd6ce22d1c9468160d8e33b4c5ce8e-ed16bb7658.webp)

أتاحت هذه المكونات مجتمعةً لـ Shade توفير معاملات مشفّرة، وإدارة خاصة للأصول، والإفصاح الانتقائي (selective disclosure)، مع البقاء جزءًا من منظومة Cosmos الأوسع.

## الرمزان

| الرمز | الدور |
| --- | --- |
| **Shade (SHD)** | رمز للخزينة والحوكمة وتقاسم الإيرادات. استُخدم للتخزين، وتقديم مقترحات الحوكمة، وتوفير السيولة، وسندات الضمان. |
| **Silk (SILK)** | عملة مستقرة تركّز على الخصوصية. وبدلًا من تتبع عملة واحدة، رُبطت بسلة موزونة (USD وCAD وEUR وJPY، إضافةً إلى الذهب وBitcoin) لتجنب الاعتماد على ربط واحد. |

استخدم كلاهما **مفاتيح العرض (viewing key)**، لذلك كانت الأرصدة مخفية ما لم يختر مالكها مشاركتها.

![Shade and Silk Tokens - Part 1](/content-images/9wTrxCdx8AoRcCwsGub13QXuY-807ed3b400.webp)

![Shade and Silk Tokens - Part 2](/content-images/IUC9YWfErTebCBsMkdbCnjSWGEY-4ed6d5cedf.webp)

## ما الذي قدمه

- **الخصوصية.** أبقت المدخلات والمخرجات والحالة المشفّرة الأرصدة وسجل المعاملات بعيدًا عن السجل العام.
- **قيمة مستقرة.** استهدف Silk الحفاظ على قيمته من دون الاعتماد على الدولار الأمريكي، باستخدام سلة عملات Silk. ورأى الفريق أن الذهب وBitcoin يحافظان على قيمتهما أفضل من العملات التقليدية.
- **حوكمة لامركزية.** كان بإمكان حاملي الرموز اقتراح تغييرات والتصويت على توجه البروتوكول.
- **قابلية التشغيل البيني.** أتاح وجود Cosmos ضمن المنظومة لـ Shade التفاعل مع سلاسل أخرى مع الحفاظ على سرية عمليات النقل هذه.

![Interoperability Diagram](/content-images/3zIwSJHEwP9tkn4aI0do0lhgFTE-2aed930de0.webp)

## سبب ورود اسمه هنا

Shade مشروع منفصل عن Zcash. أُدرج مع أدوات الخصوصية الأخرى لأنه طبّق أفكارًا مشابهة، وهي الحالة المشفّرة والإفصاح الانتقائي، على التمويل اللامركزي. إذا كنت تبحث اليوم عن طرق خاصة للمبادلة أو للاحتفاظ بالقيمة، فتحقّق من الحالة الراهنة لأي مشروع قبل استخدامه، وفضّل الأدوات التي يمكنك التحقق منها.

## الروابط

- الموقع الإلكتروني لـ [Shade Protocol](https://shadeprotocol.io/)
- [الطريق إلى Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)
- [ما هو Shade Protocol؟ (Medium)](https://medium.com/@shadeprotocoldevs/what-is-shade-protocol-efc1ef7aeabf)
- الملف الشخصي لـ [Messari](https://messari.io/project/shade/profile)
