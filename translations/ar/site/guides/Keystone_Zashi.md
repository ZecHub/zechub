<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="تحرير الصفحة"/>
</a>

# دليل مستخدم Keystone Zodl (المعروف سابقًا باسم Zashi)

> احتفظ بـ ZEC المحمية في تخزين بارد: أقرن المحفظة المادية Keystone بتطبيق Zodl (المعروف سابقًا باسم Zashi، وأُعيدت تسميته في فبراير 2026) ووقّع المعاملات باستخدام رموز QR.

## خلاصة سريعة

* يعمل Keystone 3 Pro (أو Keystone 3) مع البرنامج الثابت Cypherpunk كجهاز توقيع معزول عن الشبكة لصالح Zodl، ما يتيح إبقاء ZEC المحمية في تخزين بارد.
* منذ ترقية NU7 (5 نوفمبر 2026)، يحتاج Keystone إلى البرنامج الثابت **3.2.2 أو إصدار أحدث** لتوقيع معاملات Zcash. إذا أعددته قبل ذلك، فحدّث الجهاز قبل إرسال معاملتك التالية.
* قبل البدء: تأكد من أن مستوى البطارية يتجاوز 20%، وجهّز كابل USB (أو بطاقة MicroSD من FAT32) لتحديث البرنامج الثابت، وتطبيق Zodl على هاتفك.
* تحقّق من الجهاز أولًا على موقع Keystone. فهذا يضمن عدم العبث به أثناء نقله.
* أنشئ المحفظة على Keystone واكتب عبارة البذور المكوّنة من 24 كلمة دون اتصال بالإنترنت. لا تُدخَل هذه العبارة مطلقًا في Zodl.
* للاتصال: في Keystone، انقر على "..." > Connect Software Wallet > Zodl، ثم في Zodl انقر على Connect Hardware Wallet وامسح رمز QR.
* ينشئ Zodl كل معاملة؛ وتوافق عليها وتوقّعها على شاشة Keystone بمسح رموز QR ذهابًا وإيابًا.

## الشرح الأساسي

تحتفظ المحفظة المادية بمفاتيح الإنفاق على جهاز منفصل لا يتصل بالإنترنت مطلقًا. يعمل Keystone بمعزل عن الشبكة: فهو يتواصل مع هاتفك عبر رموز QR فقط، وليس عبر Bluetooth أو USB.

في هذا الإعداد، يعمل Zodl بوصفه جانب «المشاهدة». فهو يتزامن مع شبكة Zcash، ويعرض رصيدك المحمي، ويجهّز المعاملات. أما Keystone فيحتفظ بعبارة الاسترداد ويوقّع المعاملات. قد يتمكن هاتف مخترق من رؤية رصيدك، لكنه لا يستطيع تحويل الأموال دون موافقة على Keystone.

لا يكفي تحديث تطبيق الهاتف بعد ترقية الشبكة (network upgrade): إذ إن جهاز Keystone يوقّع أيضًا لترقية محددة. بعد تفعيل NU7 في 5 نوفمبر 2026، أفاد المستخدمون بأن Keystone الخاصة بهم لم تعد قادرة على توقيع معاملات Zcash ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). أصلح البرنامج الثابت (firmware) [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 نوفمبر 2026، Web3 وCypherpunk) ذلك بنقل رمز Zcash الخاص بالجهاز إلى مكتبات إصدار NU7. كما يتضمن البرنامج الثابت Cypherpunk التحقق من العنوان المحمي (shielded address) Zcash منذ الإصدار 3.1.4 (أكتوبر 2026): إذ يتحقق الجهاز مما إذا كان العنوان الموحّد ينتمي إلى محفظته الخاصة.

تتناول الخطوات أدناه تجهيز الجهاز والتحقق منه وتحديث البرنامج الثابت وإنشاء المحفظة وربطها بـ Zodl.

## نظرة عامة

دليل Twitter:  => [Zodl (المعروف سابقًا باسم Zashi) x تكامل المحفظة المادية Keystone Twitter دليل](https://x.com/zashi_app/status/1869793574880973144) 

يمثل هذا التكامل تطورًا مهمًا في سهولة استخدام Zcash، إذ يتيح التخزين البارد لـ ZEC المحمية. واجه مجتمع Zcash انتكاسات مع منصات محافظ أجهزة أخرى في الماضي، لكن Keystone برز شريكًا تعاونيًا مستعدًا لتجاوز الحدود والابتكار إلى جانب Electric Coin Company. وحصل فريق Keystone على منحة ZCG لدعم جانبهم من العمل.

## درس تعليمي عن Keystone X Zodl

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="درس تعليمي عن Keystone X Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## التحضير
[اطلب واستلم جهاز Keystone 3 Pro أو Keystone 3](https://keyst.one) 

مستوى البطارية: تأكد من أن مستوى بطارية جهاز keystone يتجاوز 20%.

كابل USB أو بطاقة SD:

- كابل USB لتحديث البرنامج الثابت (مرفق).
- بطاقة MicroSD (بسعة أقل من 1 TB) للترقيات (تُشترى منفصلة).

إمكانية الوصول إلى الموقع الرسمي لـ Keystones للتحقق وتحديث البرنامج الثابت.

إعداد تطبيق Zodl على جهازك المحمول.

## [دليل خطوة بخطوة (جهاز Keystone)](https://keyst.one/get-started) 


**اختر لغتك**

- **التحقق من الجهاز (عبر QR):** يُعد التحقق من الجهاز ضروريًا لاكتشاف أي عبث محتمل أثناء النقل، ومنع هجمات سلسلة التوريد، وضمان سلامة البرنامج الثابت المثبّت.
  - انتقل إلى صفحة التحقق من الجهاز على موقع Keystone.
  - انقر على Scan QR Code في الموقع الرسمي.
  - استخدم كاميرا Keystone لمسح رمز QR الظاهر على الموقع.
  - سيظهر رمز تحقق على شاشة Keystone.
  - أدخل هذا الرمز على الموقع لإكمال عملية التحقق.

- **تحديث البرنامج الثابت:**
  - بالنسبة إلى Zcash، ثبّت الإصدار 3.2.2 أو إصدارًا أحدث. لا يمكن للبرنامج الثابت الأقدم توقيع المعاملات (transactions) منذ NU7 (انظر أعلاه).
  - التحديث عبر بطاقة MicroSD
    - تأكد من أن محفظة Keystone (wallet) لديك تحتوي على شحن بطارية لا يقل عن 20%.
    - أدخل بطاقة SD في حاسوبك ونسّقها بصيغة FAT32.
    - نزّل أحدث إصدار من البرنامج الثابت لـ Cypherpunk من صفحة تحديث البرنامج الثابت لـ [Keystone](https://keyst.one/firmware) واحفظ ملف keystone3.bin في المجلد الجذر لبطاقة MicroSD لديك.
    - ضع بطاقة SD التي تحتوي على البرنامج الثابت في محفظة Keystone لديك.
    - ادخل إلى خيار «الترقية» في محفظة Keystone لديك، ثم اتبع التعليمات الظاهرة على الشاشة لبدء عملية التحديث.
  - **التحديث عبر كابل USB**
    - إذا كان إصدار البرنامج الثابت لديك أقل من 1.0.4، فستحتاج إلى إجراء التحديث الأولي باستخدام بطاقة MicroSD قبل أن تتمكن من المتابعة بالتحديثات عبر USB.
    - تأكد من أن محفظة Keystone لديك تحتوي على شحن بطارية لا يقل عن 20%.
    - اضغط على «عبر USB» واستخدم كابل USB لتوصيل محفظة Keystone لديك بحاسوبك. اضغط على [وافق] لمنح محفظة Keystone لديك إمكانية الوصول عبر USB، إذ قد تسمح بالشحن فقط بخلاف ذلك.
    - افتح متصفح الويب على حاسوبك وانتقل إلى صفحة تحديث البرنامج الثابت لـ [Keystone](https://keyst.one/firmware)
    - في صفحة التحديث، انقر زر «تثبيت التحديث» واتبع التعليمات المقدمة لتثبيت أحدث برنامج ثابت.
- **إنشاء محفظة:**
    - كلمة مرور آمنة: اختر PIN أو كلمة مرور قوية لحماية محفظتك.
    - سمِّ محفظتك (اختياري): يمكنك، اختياريًا، منح محفظتك اسمًا لتسهيل التعرّف إليها أو تخطي هذه الخطوة.
    - اختر «إنشاء محفظة جديدة» إذا كنت تُعدّ محفظة للمرة الأولى.
    - سيُنشئ جهازك عبارة بذور (seed phrase) من 24 كلمة.
    - دوّن عبارة البذور هذه وخزّنها بأمان.
    - أكّد عبارة البذور من خلال التحقق من الكلمات بالترتيب الصحيح كما تظهر على الشاشة.
- **ربط محفظة Zodl + Keystone:**
    - على جهاز Keystone: اضغط على … في الصفحة الرئيسية
    - اضغط على «ربط محفظة برمجية» واختر Zodl. سيظهر رمز QR للاتصال بـ Zodl.
    - في تطبيق Zodl: اضغط على القائمة المنسدلة Zodl (أعلى يسار الشاشة)
    - اضغط على «ربط محفظة مادية»
    - اضغط على «جاهز للمسح»
    - امسح رمز QR المعروض على جهاز Keystone
    - في تطبيق Zodl: أكّد حساب محفظة Keystone بالضغط على الحساب المعروض
    - اضغط على «ربط» في أسفل الشاشة

## مساعدة إضافية

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="ربط المحفظة المادية Keystone بـ Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="توقيع معاملة صادرة باستخدام Keystone"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
