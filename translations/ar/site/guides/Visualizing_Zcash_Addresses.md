[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md)

# تصوّر عناوين Zcash

## خلاصة سريعة

- تخبرك البادئة بنوع العنوان: `t1` شفاف، و`zs` هو Sapling، و`u1` موحّد.
- يحتوي العنوان الموحّد (UA) على مستقبل واحد أو أكثر. وكلما زاد عدد المستقبلات، زاد طول العنوان وكثافة رمز QR.
- تبدو العناوين الموحّدة الخمسة في هذه الصفحة غير مترابطة، لكنها تستخدم تركيبات مختلفة من المستقبلات الثلاثة نفسها.
- لا يمكنك معرفة المستقبلات التي يحتوي عليها عنوان `u1` بمجرد النظر إليه. يجب على البرنامج فك ترميزه.
- لا يوجد عنوان Ironwood منفصل. ترسل المحافظ الآن المدفوعات إلى مستقبل Orchard في المجمّع Ironwood، وما زالت العناوين الموحّدة الحالية تعمل.
- هذه العناوين أمثلة. لا ترسل ZEC إليها.

## الشرح الأساسي

يدعم Zcash المعاملات الشفافة والمحمية والمختلطة [transactions](/using-zcash/transactions). تخفي المعاملة المحمية بالكامل ضمن مجمّع واحد المرسل والمستلم والمبلغ. أما المعاملات التي تتضمن عناوين شفافة، فتكشف بعض هذه المعلومات أو كلها، كما أن نقل الأموال بين المجمّعات المحمية يكشف المبلغ.

يمكن أن يحتوي العنوان الموحّد، المحدد في [ZIP 316](https://zips.z.cash/zip-0316)، على مستقبلات شفافة ومحمية. والمستقبِل هو جزء من العنوان يخبر المحفظة بكيفية الدفع لك باستخدام بروتوكول محدد.

### أنواع العناوين الثلاثة الرئيسية

#### شفاف

![QR code of a transparent address that starts with t1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

35 حرفًا:

`t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu`

#### Sapling

![QR code of a Sapling address that starts with zs1](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

78 حرفًا:

`zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53`

#### موحّد، مع المستقبلات الثلاثة كلها

![QR code of a unified address with transparent, Sapling, and Orchard receivers](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)

213 حرفًا:

`u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs`

يحتاج رمز QR إلى مزيد من الوحدات (المربعات الصغيرة) لتخزين عنوان أطول. وعند الطباعة بالحجم نفسه، يصغر كل مربع.

ليس لدى Orchard وIronwood تنسيقات عناوين خاصة بهما. فمستقبِل Orchard يكون دائمًا داخل عنوان موحّد، وتصل المدفوعات إليه الآن في Ironwood المجمّع.

### المستقبلات نفسها بتركيبات مختلفة

يمكن للمحفظة اختيار المستقبلات التي تريد تضمينها. وتعيد العناوين الأربعة أدناه استخدام مستقبلات من العنوان ذي 213 حرفًا أعلاه.

#### شفاف وSapling

![QR code of a unified address with transparent and Sapling receivers](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

141 حرفًا:

`u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e`

#### شفاف وOrchard

![QR code of a unified address with transparent and Orchard receivers](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

141 حرفًا:

`u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws`

#### Sapling وOrchard

![QR code of a unified address with Sapling and Orchard receivers](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

178 حرفًا:

`u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc`

#### Orchard فقط

![QR code of a unified address with only an Orchard receiver](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

106 أحرف:

`u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa`

### مقارنة الأنواع السبعة كلها

| نوع العنوان | شفاف | Sapling | Orchard | عدد الأحرف |
|---|---|---|---|---|
| شفاف | نعم | لا | لا | 35 |
| Sapling | لا | نعم | لا | 78 |
| موحّد | نعم | نعم | نعم | 213 |
| موحّد | نعم | نعم | لا | 141 |
| موحّد | نعم | لا | نعم | 141 |
| موحّد | لا | نعم | نعم | 178 |
| موحّد | لا | لا | نعم | 106 |

يتساوى طول عنوانين موحّدين لأن مستقبِلَي Sapling وOrchard بالحجم نفسه، 43 بايتًا لكل منهما. أما المستقبِل الشفاف فيشغل 20 بايتًا.

وتتطابق العناوين المستقلة أيضًا. فك ترميز العنوان ذي 213 حرفًا، وستجد مستقبِلَي الشفاف وSapling نفسيهما اللذين يرمّزهما عنوانا `t1` و`zs1`.

### أين تصل الدفعة منذ Ironwood

تستخدم محفظة المرسل أفضل مستقبِل تدعمه: Orchard أولًا، ثم Sapling، ثم الشفاف. غيّرت ترقيتان في 2026 المجمّع الذي تصل إليه الأموال:

| المستقبِل | وجهة وصول الدفعة الجديدة |
|---|---|
| Orchard | Ironwood المجمّع، منذ NU6.3 في 28 يوليو 2026 ([ZIP 326](https://zips.z.cash/zip-0326)) |
| Sapling | Sapling المجمّع، ولكن من الأموال الموجودة فيه بالفعل فقط، منذ NU8 في 17 ديسمبر 2026 ([ZIP 219](https://zips.z.cash/zip-0219)) |
| شفاف | المجمّع الشفاف، حيث تكون الدفعة علنية |

[Ironwood](/zcash-tech/ironwood) هو المجمّع المحمي الرئيسي حاليًا. ولم يغيّر تنسيقات العناوين ([ZIP 229](https://zips.z.cash/zip-0229))، لذا ما زالت الأمثلة في هذه الصفحة، التي أُعدّت قبل الترقية، صالحة.

- **إذا كان عنوانك الموحّد يتضمن مستقبِل Orchard،** فيمكنك مواصلة استخدامه. أبقِ محفظتك محدّثة كي تتمكن من العثور على المدفوعات التي تصل في Ironwood.
- **إذا كان يتضمن مستقبِلَين شفافًا وSapling فقط،** فلن يتمكن من تلقي دفعة محمية من أموال Ironwood. احصل على عنوان جديد يتضمن مستقبِل Orchard من محفظة محدّثة. وتنصح ZIP 219 المحافظ أيضًا بعدم تضمين مستقبلات Sapling في العناوين الموحّدة الجديدة.

المجمّع الأقدم Orchard مخصص للإنفاق فقط. إذا كانت محفظتك ما تزال تعرض أموالًا فيه، فاستخدم خيار الترحيل فيها لنقلها إلى Ironwood. سيكون المبلغ الذي تنقله علنيًا.

### لماذا تبدو العناوين المتشابهة مختلفة جدًا

قبل كتابة محتوى العنوان الموحّد كنص، يمر بخطوة تشويش تُسمى F4Jumble. ويؤدي أي تغيير بسيط في المحتوى إلى تغيير السلسلة بأكملها. ولهذا لا تتشابه الأمثلة الخمسة بعد `u1`، رغم اشتراكها في المستقبلات.

لا يخفي التشويش أي شيء. يستطيع أي شخص فك ترميز عنوان موحّد وقراءة مستقبلاته. وإذا أعطيت شخصين عنوانين يشتركان في مستقبِل، فيمكنهما مقارنتهما ومعرفة أنهما يعودان إليك. اطلب من محفظتك إنشاء عنوان جديد بمستقبلات جديدة لكل شخص.

للاطلاع على خطوات فك الترميز، راجع [العنوان الموحّد (ZIP 316) التحقق](/zcash-tech/unified-addresses).

## تشبيه بصري

تخيّل حلقة مفاتيح تضم ما يصل إلى ثلاثة مفاتيح، داخل صندوق معتم محكم الإغلاق. يمكنك تخمين عدد المفاتيح في الصندوق من حجمه، لكنك لا تستطيع رؤية أيّها بداخله. وقد يبدو صندوقان مختلفين تمامًا، مع أن كليهما يحتوي على نسخة من المفتاح نفسه.

الصندوق هو العنوان الموحّد، والمفاتيح هي مستقبلاته.

## أخطاء شائعة

- **الحكم على الخصوصية من بادئة `u1`.** قد يتضمن العنوان مستقبِلًا شفافًا، وتكون الدفعة إلى ذلك المستقبِل علنية.
- **افتراض أن اختلاف السلاسل يعني اختلاف المحافظ.** قد تحتوي العناوين الموحّدة التي تبدو غير مترابطة على المستقبلات نفسها.
- **البحث عن عنوان Ironwood.** يستخدم Ironwood مستقبِل Orchard داخل عنوان موحّد. ويبدو عنوان `u1` كما كان قبل الترقية.

## المصادر

- [ZIP 316: العناوين الموحّدة ومفاتيح العرض الموحّدة](https://zips.z.cash/zip-0316)
- [ZIP 229: تنسيق المعاملات الإصدار 6](https://zips.z.cash/zip-0229)، حول Ironwood وتنسيقات العناوين
- [ZIP 326: عواقب NU6.3 على المحافظ](https://zips.z.cash/zip-0326) (مسودة)
- [ZIP 219: تعطيل إضافة قيمة جديدة إلى مجمّع قيمة سلسلة Sapling](https://zips.z.cash/zip-0219) (حالة المسودة، نشط على Mainnet منذ NU8)
- [Orchard ملاحظات التصميم: المفاتيح والعناوين](https://zcash.github.io/orchard/design/keys.html)
- [خصوصية المعاملات](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e) بقلم Hanh Huynh Huu، 2022

## صفحات ذات صلة

- [العناوين الموحّدة](/using-zcash/unified-addresses): كيفية استخدام العنوان الموحّد في حياتك اليومية.
- [العناوين الموحّدة (تقني)](/zcash-tech/unified-addresses): كيفية ترميز التنسيق والتحقق منه.
- [Zcash العناوين](/zero-to-zero-knowledge/zcash-addresses): مقدمة للمبتدئين عن أنواع العناوين.
- [Ironwood](/zcash-tech/ironwood): المجمّع المحمي الرئيسي الحالي وسبب إنشائه.
- [المجمّعات المحمية](/using-zcash/shielded-pools): الغرض من كل مجمّع وحالته الحالية.
- [Orchard](/zcash-tech/orchard): البروتوكول الذي يقف وراء مستقبِل Orchard.
