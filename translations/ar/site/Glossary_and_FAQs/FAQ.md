# الأسئلة الشائعة

قائمة بأكثر الأسئلة شيوعًا حول Zcash. لاستكشاف أخطاء عميل Zcash وإصلاحها، يُرجى الاطلاع على [دليل استكشاف الأخطاء وإصلاحها الرسمي](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html).

## إجابات سريعة

<FaqGlance items='[{"label":"Buy ZEC","text":"On exchanges, DEXs or swap platforms.","href":"#how-can-i-acquire-zcash"},{"label":"Privacy","text":"Shielded transactions hide sender, amount and recipient.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"Retired. Run Zebra, Zaino and Zallet instead.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"Live since 28 July 2026. Shielded funds may need to move.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## الأساسيات

<FaqItem q="What is Zcash?">

Zcash عملة رقمية تتيح معاملات سريعة وسرية ورسومًا منخفضة. الخصوصية (privacy) هي السمة المحورية لـ Zcash. وكانت رائدة في استخدام إثباتات المعرفة الصفرية (zero-knowledge proofs) لتشفير جميع المعاملات.

تتوفر عدة محافظ (wallets) لإجراء مدفوعات فورية ومحمولة وآمنة وخاصة: [المحافظ](/using-zcash/wallets)

</FaqItem>

<FaqItem q="How can I acquire Zcash?">

يمكنك شراء ZEC عبر [منصات التداول الوصائية](/using-zcash/custodial-exchanges) أو [منصات التداول اللامركزية](/using-zcash/dex) أو [منصات المبادلة المركزية](/using-zcash/centralized-swaps).

كما يمكنك شراء Zcash من شخص لآخر أو الحصول عليها عن طريق التعدين (mining).

</FaqItem>

<FaqItem q="What is the difference between Zcash and other cryptocurrencies?">

Zcash أكثر خصوصية من Bitcoin أو Ethereum بطبيعته. ويوفر أوقاتًا سريعة لإنتاج الكتل (blocks) (25 ثانية منذ تفعيل NU7 في نوفمبر 2026، بعد أن كانت 75 ثانية)، ورسومًا منخفضة وترقيات منتظمة.

يمكن للمستخدمين الاختيار بين المعاملات الشفافة (transparent) أو المحمية (shielded). لمزيد من المعلومات، راجع [منظومة محمية](https://electriccoin.co/blog/shielded-ecosystem).

</FaqItem>

<FaqItem q="Is Zcash really Private?">

**نعم.** يشفّر Zcash بيانات المرسل والمبلغ والمستلم في المعاملات المحمية.

لكن Zcash **لا**:

- يشفّر المعاملات متعددة التوقيعات (تكامل FROST قيد الانتظار)
- يحمي من الربط بالمعاملات الشفافة
- يخفي عناوين IP

للمزيد من القراءة: [منظومة محمية](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="How is the Zcash protocol governed?">

تُدار البروتوكولات عبر عملية **مقترحات تحسين Zcash (ZIP)**. ويمكن لأي شخص تقديم مسودة ZIP. يناقش المجتمع المسودات، ثم يقبلها محررو ZIP أو يرفضونها:

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

تُدوّن القرارات في المواصفات، وتُعتمد على السلسلة عندما تتبناها الشبكة.

</FaqItem>

## الإرسال والاستلام

<FaqItem q="Where is my Transaction?">

اقرأ أولًا [دليلنا حول مستكشفات الكتل](/guides/blockchain-explorers). ثم تحقّق من [Zcash مستكشف الكتل](https://mainnet.zcashexplorer.app).

لا توجد مهلة انتهاء ثابتة مدتها 25 دقيقة أو مؤقّت استرداد تلقائي. تحقّق من ارتفاع الانتهاء المسجّل في محفظتك، ومن تعدين الدفعة الأصلية. إذا انتهت صلاحيتها قبل تعدينها، فهذا يعني أنها لم تُسوَّ على السلسلة؛ ولا يؤدي انتهاء الصلاحية إلى إنشاء معاملة استرداد. دع المحفظة تزامن بياناتها قبل اتباع إرشادات إعادة المحاولة. راجع [استكشاف أخطاء المعاملات وإصلاحها](/using-zcash/transactions#troubleshooting-stuck-transactions) و[ZIP 203](https://zips.z.cash/zip-0203).

**أسباب شائعة لعدم ظهور معاملة:**

- انقطاع الاتصال
- رسوم المعاملة منخفضة جدًا
- ازدحام الشبكة
- عدد كبير جدًا من المدخلات الشفافة (حجم المعاملة كبير جدًا)

**نصائح لنجاح المعاملة:**

- استخدم اتصالًا مستقرًا
- ادفع الرسوم القياسية (أو رسومًا أعلى للحصول على أولوية)
- انتظر ثم أعد المحاولة لاحقًا
- استخدم عددًا أقل من المدخلات للحفاظ على صغر حجم المعاملة

</FaqItem>

## البرمجيات والترقيات

<FaqItem q="zcashd stopped working, what do I run now?">

تقاعدت zcashd. أوقف الإصدار 6.20.0 نفسه عند الكتلة 3417100 في 18 يوليو 2026، ولم يدعم Ironwood (NU6.3) قط، لذا لا يوجد إصدار أحدث للترقية إليه.

استخدم حزمة Z3 بدلًا منه. إذ توزّع ثلاثة برامج المهام التي كان zcashd ينفذها وحده:

- **[Zebra](/zcash-tech/zebra-full-node)** يتحقق من صحة السلسلة (chain)
- **[Zaino](/zcash-tech/zaino)** يفهرسها ويوفر بيانات المحفظة
- **[Zallet](/zcash-tech/zallet)** يحتفظ بأموالك

[Zakura](/zcash-tech/zakura-node) عقدة كاملة بديلة. كما يشغّل zcashd فوق نفسه، ما يساعد إذا كانت برمجيات أخرى لا تزال تتوقع الواجهة القديمة.

ابدأ بـ [دليل الترحيل](/guides/migration-guide-zcashd-to-zebrad-zallet).

</FaqItem>

<FaqItem q="How do I move my zcashd wallet to Zallet?">

ترحّل Zallet محفظة `wallet.dat` موجودة، لذلك تحتفظ بأموالك وعناوينك.

أنشئ نسخة احتياطية من `wallet.dat` أولًا، ثم اتبع [دليل الترحيل](/guides/migration-guide-zcashd-to-zebrad-zallet). احتفظ بتلك النسخة الاحتياطية حتى تتأكد من رصيدك في Zallet.

يتضمن [Zallet مرجعًا سريعًا](/using-zcash/zallet-quick-reference-guide) للأوامر اليومية بعد إتمام الانتقال.

</FaqItem>

<FaqItem q="What is Ironwood, and do I need to do anything?">

Ironwood هي ترقية الشبكة (network upgrade) NU6.3، وهي مُفعّلة على الشبكة الرئيسية منذ الكتلة 3,428,143 في 28 يوليو 2026. وتضيف مجمّعًا محميًا مبنيًا على دائرة مصححة، وتغلق مجمّع [Orchard](/using-zcash/shielded-pools) الأقدم، ما يتيح لأي شخص التحقق من عدم تزوير أي ZEC.

**إذا كنت تحتفظ بأموال محمية، فقد تحتاج إلى نقلها.** لا تغادر القيمة Orchard إلا عبر [البوابة الدوارة](/zcash-tech/the-turnstile)، وتتولى المحافظ عملية النقل في أوقات وطرق مختلفة. اسأل مزود محفظتك قبل نقل أي شيء يدويًا.

اقرأ [Ironwood](/zcash-tech/ironwood) لمعرفة ما الذي تغير والسبب وراء ذلك.

</FaqItem>

<FaqItem q="Which full node should I run?">

**[Zebra](/zcash-tech/zebra-full-node)** هو البديل المباشر لـ zcashd، وهو العقدة التي يفترضها دليل الترحيل. اختره ما لم يكن لديك سبب لعدم ذلك.

**[Zakura](/zcash-tech/zakura-node)** هو تنفيذ ثانٍ مصمم للتوسع، مع مزامنة أسرع وتقليص أصلي للكتل. اختره إذا كنت بحاجة إلى هذه الميزات، أو إذا كنت تعتمد على برمجيات لا تزال تتصل بـ zcashd.

يتحقق كلاهما من صحة السلسلة نفسها، لذا فهذا خيار تشغيلي وليس خيارًا متعلقًا بالإجماع.

</FaqItem>

<FaqItem q="Where do I look up a term from a release note?">

راجع [Zcash المكتبة](/glossary-and-faqs/zcash-library). فهي تغطي برمجيات العقد والمحافظ، والمجمّعات المحمية، وأرقام ZIP الأكثر شيوعًا.

</FaqItem>

## بعض المفاهيم الخاطئة الشائعة

| المفهوم الخاطئ | الإجابة الصحيحة |
| --- | --- |
| هل Zcash عملة مركزية؟ | لا. يمنع اتفاق العلامة التجارية Zcash Foundation أو ECC من التصرف بما يخالف إجماع المجتمع. وقد ثبتت لامركزية الحوكمة (راجع [Messari التقرير](https://messari.io/report/decentralizing-zcash)). وتتيح استطلاعات المجتمع وZecHub ونادي Zcash Foundation A/V Club مشاركة واسعة. |
| هل لدى Zcash باب خلفي؟ | لا. لا يحتوي Zcash ولا أي برنامج تشفير أنشأناه على باب خلفي، ولن يحتوي عليه أبدًا. |
| هل تسيطر شركة على Zcash؟ | هذا غير صحيح. فمع أننا نتعاون مع شركات في مجال الأبحاث، يظل Zcash ملتزمًا باللامركزية. وتعمل عدة منظمات مستقلة معًا لدعم الحفظ الذاتي وحقوق الخصوصية. |
| تتمتع Zcash بخصوصية محدودة مقارنة بعملات الخصوصية الأخرى | لا. تعتمد الخصوصية على طريقة Monero/Grin على الطُعم (الذي يمكن التغلب عليه). ويشفّر Zcash جميع بيانات المعاملات المحمية، بحيث يتعذر تمييز أي معاملة في المجمّع عن غيرها. راجع [هل الخصوصية غير كافية؟](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/). |

**آخر تحديث:** أكتوبر 2026
**هل ترغب في المساهمة؟** [حرّر هذه الصفحة على GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)
