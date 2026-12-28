# Zingo Labs

**Zingo Labs** فريق مفتوح المصدر يبني برمجيات Zcash من أجل المحافظ (wallets) والبنية التحتية. يطوّر محفظة **Zingo** للهاتف المحمول وسطح المكتب، ومكتبة المحفظة **Zingolib**، و**Zaino**، وهو مفهرس يخدم المحافظ ومستكشفي الكتل (block explorers) انطلاقًا من عقدة Zebra (node).

<OrgLinks items='[{"label": "الموقع الإلكتروني", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## لمحة سريعة

| | |
|---|---|
| **المنتجات** | محفظة Zingo (للهاتف المحمول وسطح المكتب)، Zingolib، Zaino، zingo-cli |
| **مشاريع أخرى** | العمل على حزمة Z3، وZeWIF، وZExCavator، وChasqui، وzcash-local-net |
| **التمويل** | Zcash Community Grants وتمويل آخر من المنظومة |
| **يعمل مع** | Zcash Foundation، وShielded Labs، وBlockchain Commons، وNym |

## محفظة Zingo

Zingo محفظة Zcash لـ Android وiOS وسطح المكتب. وهي مبنية على Zingolib وتضم دفتر عناوين (address book) ومذكرات محمية (shielded memos) وعدة لغات. تجد التنزيلات على [zingolabs.org](https://zingolabs.org/).

- **Ironwood.** أطلقت Zingo دعم Ironwood عند تفعيل ترقية الشبكة (network upgrade) في 28 يوليو 2026. الأموال التي ترسلها تذهب إلى Ironwood، ويبقى الباقي في Orchard. وقد تأخّر إصدار iOS في مراجعة Apple. وقال Zingo إن ذلك الإصدار لم يكن يتضمّن بعد خصوصية (privacy) mixnet Nym.
- **Zingo 3.0 (31 أكتوبر).** أضاف تطبيق الهاتف المحمول دعمًا لـ NU7 وتبويب المبادلة (Swap) مع عروض الأسعار والودائع والتتبّع المباشر والسجل، مرتبطًا بمستكشف SwapKit. كما أعاد تصميم الشاشات الرئيسية.

لمعرفة كيف يُقارن بغيره من المحافظ، انظر إلى [قائمة المحافظ](/wallets). احصل دائمًا على التطبيق من الموقع الرسمي أو صفحات المتجر، واقرأ ملاحظات الإصدار قبل التحديث.

## Zingolib وzingo-cli

**Zingolib** هي مكتبة Rust التي تقف خلف Zingo. وهي تكشف وظائف المحفظة أمام التطبيقات الأخرى، و**zingo-cli** محفظة خفيفة تعمل من سطر الأوامر وتتحدّث إلى مفهرس مثل Zaino. انظر إلى [Zingolib وZaino دليل تعليمي](/guides/zingolib-and-zaino-tutorial).

## Zaino

**Zaino** هو مفهرس Rust لسلسلة كتل Zcash (blockchain). يقرأ بيانات السلسلة (chain) من مُدقّق [Zebra](/zcash-tech/zebra-full-node) ويخدم المحافظ والمستكشفات وعملاء آخرين، بما في ذلك السلسلة النهائية وmempool. وهو جزء من [حزمة Z3](/zcash-tech/z3-stack) ويمثل مسار الاستبدال لـ lightwalletd، منذ أن وصل zcashd إلى نهاية دعمه في 18 يوليو 2026. انظر إلى [Zaino](/zcash-tech/zaino).

حصل Zaino على تمويل عبر Zcash Community Grants. وقد أُرجئت منحة (grant) صيانة لمدة سنة قُدّمت في مايو 2026، في يونيو 2026، حتى يصبح Zaino جاهزًا للاستخدام في الإنتاج. تحقّق من ملاحظات إصدار المشروع لمعرفة حالته الراهنة.

## مشاريع أخرى

| المشروع | ما هو |
|---|---|
| Z3 | الجهد المبذول لاستبدال zcashd بـ Zebra، وZaino، وZallet. ويقول فريق Zingo إنه يقضي معظم وقت تطوير Rust على ذلك |
| ZeWIF | صيغة لتبادل المحافظ، طُوّرت مع Blockchain Commons |
| ZExCavator | مشروع لاستعادة ملفات المحافظ القديمة، بدأه James Katz مع مجتمع Zcash في البرازيل. وهو عمل قيد التنفيذ. وللاستعادة، انظر إلى [استعادة الأموال](/using-zcash/recovering-funds) |
| Chasqui | مشروع يجمع إحصاءات Zcash وينقّحها |
| zcash-local-net | أدوات (tools) تشغّل وتدير عقد Zcash والمفهرسات والعملاء الخفيفين (light clients) لاختبار التكامل |

## هاكاثون في روما

موّلت منحة Zcash Community Grants أُقرّت في فبراير 2026 هاكاثون Zingo Labs استمر أسبوعين في روما في مايو. وبحسب منشور المتابعة، دمج المشاركون شبكة mixnet Nym في Zingolib، بحيث تستطيع المحافظ القائمة على Zingolib إرسال المعاملات (transactions) إلى الشبكة عبر Nym، وحضروا قمة Zcash للمطوّرين، وZKProof، وEurocrypt.

## صفحات ذات صلة

- [Zaino](/zcash-tech/zaino): المفهرس بالتفصيل
- [حزمة Z3](/zcash-tech/z3-stack): Zebra، وZaino، وZallet
- [Zcash Foundation](/zcash-organizations/zcash-foundation): يتولّى صيانة Zebra ويعمل مع Zingo Labs على Zaino
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): يموّل مشاريع Zingo Labs
- [استعادة الأموال](/using-zcash/recovering-funds): أدوات للمحافظ القديمة

## المصادر

- [Ironwood في Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833)، منتدى مجتمع Zcash، 28 يوليو 2026
- [Zingo إصدار 3.0.0](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324)، GitHub
- [Zingo Labs: Zcash من الجميع وللجميع](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698)، منتدى مجتمع Zcash
- [Zingo Labs هاكاثون، مقترح منحة](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602) و[Zaino Unchained](https://forum.zcashcommunity.com/t/zaino-unchained/55849)، منتدى مجتمع Zcash
