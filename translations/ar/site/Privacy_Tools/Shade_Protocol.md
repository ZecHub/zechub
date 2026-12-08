[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Shade_Protocol.md)

# Shade Protocol

كان Shade Protocol نظامًا بيئيًا للتمويل اللامركزي يحافظ على الخصوصية، مبنيًا على Secret Network. وقد وفّر رمزًا للحوكمة (governance) والخزينة (treasury)، وعملة مستقرة تركّز على الخصوصية، وخدمات الإقراض والمبادلة، مع إبقاء الأرصدة والمعاملات مشفّرة.

> **الحالة: يجري إيقافه تدريجيًا.** في يونيو 2026، أعلن فريق Shade أن البروتوكول يدخل وضع الصيانة: يجري إيقاف ShadeX، وسكّ SILK، وسندات الضمان، والتحليلات، والتخزين (staking) لرمز SHD تدريجيًا، ويركّز الفريق على Feather، وهو منتج إقراض منفصل ([الطريق إلى Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)). كان بإمكان حاملي SHD حرق رموزهم للتسجيل للحصول على تخصيص مستقبلي من Feather، دون ضمان مبلغ معين؛ ثم جرى تقديم موعد انتهاء هذه الفترة وأُغلقت ([CryptoSlate، 21 أغسطس 2026](https://cryptoslate.com/holders-face-permanent-token-destruction-with-no-guarantee-of-value-as-immediate-deadline-looms-for-shades-privacy-protocol/)). وبشكل منفصل، قالت SCRT Labs إنها ستنهي تطويرها الخاص لـ Secret L1 في 1 سبتمبر 2026. تُحتفظ بهذه الصفحة كسجل لما كان عليه Shade. لا تستخدمها دليلًا لأداة خصوصية نشطة.

## ما كان عليه Shade

كان Shade يعمل على Secret Network، وهي طبقة أولى قائمة على Cosmos وتضم **عقودًا ذكية مشفّرة** (smart contracts). تُشفّر مدخلات العقود ومخرجاتها وحالتها، بحيث تظل البيانات خارج سجل سلسلة الكتل (blockchain) العام. وكان بإمكان المطورين بناء تطبيقات ببيانات مشفّرة على Secret، ومن خلال المراسلة عبر السلاسل، على سلاسل كتل أخرى.

![Secret Network Diagram](/content-images/1-yyZ5hFOw6z8zXX_rgJn5iw-9091067aa1.webp)

كما استخدم مكوّنين قياسيين من Cosmos:

- **Cosmos SDK**، وهو إطار عمل معياري لبناء سلاسل كتل قابلة للتشغيل البيني.
- **Tendermint Core**، الذي يوفر إجماعًا متسامحًا مع الأعطال البيزنطية (BFT) ونهائية سريعة.

![Cosmos SDK and Tendermint Core Diagram](/content-images/83dfbb311bfd6ce22d1c9468160d8e33b4c5ce8e-ed16bb7658.webp)

وقد أتاح ذلك لـ Shade تقديم معاملات مشفّرة، وإدارة خاصة للأصول، والإفصاح الانتقائي، مع البقاء جزءًا من النظام البيئي الأوسع لـ Cosmos.

## الرمزان

| الرمز | الدور |
| --- | --- |
| **Shade (SHD)** | رمز للخزينة والحوكمة وتقاسم الإيرادات. استُخدم للتخزين، ومقترحات الحوكمة، وتوفير السيولة، وسندات الضمان. |
| **Silk (SILK)** | عملة مستقرة تركّز على الخصوصية. وبدلًا من تتبّع عملة واحدة، رُبطت بسلة موزونة (USD وCAD وEUR وJPY، إلى جانب الذهب وBitcoin) لتجنب الاعتماد على ربط واحد. |

استخدم كلاهما **مفاتيح العرض (viewing keys)**، لذلك كانت الأرصدة مخفية ما لم يختر المالك مشاركتها.

![Shade and Silk Tokens - Part 1](/content-images/9wTrxCdx8AoRcCwsGub13QXuY-807ed3b400.webp)

![Shade and Silk Tokens - Part 2](/content-images/IUC9YWfErTebCBsMkdbCnjSWGEY-4ed6d5cedf.webp)

## ما الذي قدّمه

- **الخصوصية.** أبقت المدخلات والمخرجات والحالة المشفّرة الأرصدة وسجل المعاملات خارج سجل سلسلة الكتل العام.
- **قيمة مستقرة.** سعى Silk إلى الحفاظ على قيمته دون الاعتماد على الدولار الأمريكي، باستخدام سلة العملات Silk. ورأى الفريق أن الذهب وBitcoin يحافظان على قيمتهما بشكل أفضل من العملات التقليدية.
- **حوكمة لامركزية.** كان بإمكان حاملي الرموز اقتراح تغييرات والتصويت على توجه البروتوكول.
- **قابلية التشغيل البيني.** أتاح وجوده ضمن النظام البيئي لـ Cosmos لـ Shade التفاعل مع سلاسل أخرى مع الحفاظ على سرية تلك التحويلات.

![Interoperability Diagram](/content-images/3zIwSJHEwP9tkn4aI0do0lhgFTE-2aed930de0.webp)

## سبب ظهوره هنا

Shade مشروع منفصل عن Zcash. وهو مدرج مع أدوات الخصوصية الأخرى لأنه طبّق أفكارًا مماثلة، مثل الحالة المشفّرة والإفصاح الانتقائي، على التمويل اللامركزي. إذا كنت تبحث اليوم عن طرق خاصة للمبادلة أو للاحتفاظ بالقيمة، فتحقق من الوضع الحالي لأي مشروع قبل استخدامه، وفضّل الأدوات التي يمكنك التحقق منها.

## الروابط

- [Shade Protocol الموقع الإلكتروني](https://shadeprotocol.io/)
- [الطريق إلى Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)
- [ما هو Shade Protocol؟ (Medium)](https://medium.com/@shadeprotocoldevs/what-is-shade-protocol-efc1ef7aeabf)
- [Messari الملف الشخصي](https://messari.io/project/shade/profile)
