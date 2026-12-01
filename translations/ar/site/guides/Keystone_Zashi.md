<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="تحرير الصفحة"/>
</a>

# دليل مستخدم Keystone Zodl (المعروف سابقًا باسم Zashi)

> احتفظ بـ ZEC المحمية (shielded) في تخزين بارد: أقرِن محفظة Keystone مادية (hardware wallet) بتطبيق Zodl (المعروف سابقًا باسم Zashi، وأُعيدت تسميته في فبراير 2026)، ووقّع المعاملات باستخدام رموز QR.

## خلاصة سريعة

* يعمل Keystone 3 Pro (أو Keystone 3) مع البرنامج الثابت Cypherpunk كجهاز توقيع معزول عن الشبكة لـ Zodl، مما يتيح إبقاء ZEC المحمية في تخزين بارد.
* منذ ترقية NU7 (5 نوفمبر 2026)، يحتاج Keystone إلى البرنامج الثابت **3.2.2 أو أحدث** لتوقيع معاملات Zcash. إذا أعددته قبل ذلك، فحدّث الجهاز قبل إرسال معاملتك التالية.
* قبل البدء: تأكد من أن شحن البطارية يتجاوز 20%، وجهّز كابل USB (أو بطاقة MicroSD من FAT32) لتحديثات البرنامج الثابت، وتطبيق Zodl على هاتفك.
* تحقّق من الجهاز على موقع Keystone أولًا. فهذا يؤكد أنه لم يتعرض للعبث أثناء النقل.
* أنشئ المحفظة على Keystone واكتب عبارة البذور (seed phrase) المؤلفة من 24 كلمة دون اتصال بالإنترنت. لن تُدخَل أبدًا في Zodl.
* للاتصال: في Keystone، انقر على "..." > Connect Software Wallet > Zodl، ثم في Zodl انقر على Connect Hardware Wallet وامسح رمز QR.
* ينشئ Zodl كل معاملة؛ وتوافق عليها وتوقّعها على شاشة Keystone عبر مسح رموز QR بالتبادل بين الجهازين.

## شرح أساسي

تحفظ المحفظة المادية مفاتيح الإنفاق على جهاز منفصل لا يتصل بالإنترنت مطلقًا. جهاز Keystone معزول عن الشبكة: فهو يتواصل مع هاتفك عبر رموز QR فقط، وليس عبر Bluetooth أو USB.

في هذا الإعداد، يؤدي Zodl دور «المراقب». إذ يتزامن مع شبكة Zcash، ويعرض رصيدك المحمي ويجهّز المعاملات. أما Keystone فيحتفظ بعبارة البذور ويوقّع المعاملات. يمكن لهاتف مخترق الاطلاع على رصيدك، لكنه لا يستطيع نقل الأموال دون موافقتك على Keystone.

لا يكفي تحديث تطبيق الهاتف بعد ترقية الشبكة: إذ يوقّع Keystone المعاملات وفقًا لترقية محددة أيضًا. وبعد تفعيل NU7 في 5 نوفمبر 2026، أبلغ المستخدمون أن Keystone لم يعد قادرًا على توقيع معاملات Zcash ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). عالج البرنامج الثابت [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 نوفمبر 2026، Web3 وCypherpunk) هذه المشكلة بنقل شيفرة Zcash الخاصة بالجهاز إلى مكتبات إصدار NU7. كما يدعم البرنامج الثابت Cypherpunk التحقق من العناوين المحمية Zcash منذ الإصدار 3.1.4 (أكتوبر 2026): إذ يتحقق الجهاز مما إذا كان العنوان الموحّد تابعًا لمحفظته.

تشرح الخطوات أدناه كيفية تجهيز الجهاز والتحقق منه وتحديث برنامجه الثابت وإنشاء المحفظة وربطها بـ Zodl.

## نظرة عامة

دليل Twitter:  => [Zodl (المعروف سابقًا باسم Zashi) × تكامل محفظة Keystone المادية Twitter دليل](https://x.com/zashi_app/status/1869793574880973144) 

يمثل هذا التكامل تطورًا مهمًا في سهولة استخدام Zcash، إذ يتيح تخزين ZEC المحمية في مكان بارد. واجه مجتمع Zcash انتكاسات في الماضي مع منصات محافظ مادية أخرى، لكن Keystone برز شريكًا تعاونيًا مستعدًا لتجاوز الحدود والابتكار جنبًا إلى جنب مع Electric Coin Company. وحصل فريق Keystone على منحة ZCG لدعم مساهمته في هذا العمل.

## البرنامج التعليمي لـ Keystone × Zodl

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="البرنامج التعليمي لـ Keystone × Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## التحضير
[اطلب واستلم جهاز Keystone 3 Pro أو Keystone 3](https://keyst.one) 

مستوى البطارية: تأكد من أن شحن بطارية جهاز Keystone يتجاوز 20%.

كابل USB أو بطاقة SD:

- كابل USB لتحديث البرنامج الثابت (مرفق).
- بطاقة Micro SD (بسعة تقل عن 1 TB) للترقيات (تُشترى على حدة).

إمكانية الوصول إلى الموقع الرسمي لـ Keystone للتحقق من الجهاز وتحديث البرنامج الثابت.

إعداد تطبيق Zodl على جهازك المحمول.

## [دليل خطوة بخطوة (جهاز Keystone)](https://keyst.one/get-started) 


**اختر لغتك**

- **التحقق من الجهاز (عبر QR):** يُعد التحقق من الجهاز ضروريًا لاكتشاف أي تلاعب محتمل أثناء النقل، ومنع الهجمات على سلسلة التوريد، وضمان سلامة البرنامج الثابت المثبّت.
  - انتقل إلى صفحة التحقق من الجهاز على موقع Keystone.
  - انقر على Scan QR Code في الموقع الرسمي.
  - استخدم كاميرا Keystone لمسح رمز QR الظاهر على الموقع.
  - سيظهر رمز تحقق على شاشة Keystone.
  - أدخل هذا الرمز على الموقع لإكمال عملية التحقق.

- **تحديث البرنامج الثابت:**
  - بالنسبة إلى Zcash، ثبّت الإصدار 3.2.2 أو أحدث. لا يمكن للبرنامج الثابت الأقدم توقيع المعاملات منذ NU7 (راجع أعلاه).
  - التحديث عبر بطاقة MicroSD
    - تأكد من أن شحن بطارية محفظة Keystone يبلغ 20% على الأقل.
    - أدخل بطاقة SD في حاسوبك وهيّئها بنظام الملفات FAT32.
    - نزّل أحدث إصدار من البرنامج الثابت Cypherpunk من صفحة تحديث البرنامج الثابت لـ [Keystone](https://keyst.one/firmware) واحفظ ملف keystone3.bin في المجلد الجذر لبطاقة MicroSD.
    - أدخل بطاقة SD التي تحتوي على البرنامج الثابت في محفظة Keystone.
    - انتقل إلى خيار "Upgrade" في محفظة Keystone، ثم اتبع التعليمات الظاهرة على الشاشة لبدء التحديث.
  - **التحديث عبر كابل USB**
    - إذا كان إصدار البرنامج الثابت لديك أقدم من 1.0.4، فستحتاج إلى إجراء التحديث الأولي باستخدام بطاقة MicroSD قبل أن تتمكن من متابعة التحديث عبر USB.
    - تأكد من أن شحن بطارية محفظة Keystone يبلغ 20% على الأقل.
    - انقر على via USB واستخدم كابل USB لتوصيل محفظة Keystone بحاسوبك. انقر على [Approve] لمنح محفظة Keystone صلاحية الوصول إلى USB، إذ قد لا تسمح بخلاف ذلك إلا بالشحن.
    - افتح متصفح الويب على حاسوبك وانتقل إلى صفحة تحديث البرنامج الثابت لـ [Keystone](https://keyst.one/firmware)
    - في صفحة التحديث، انقر على زر Install Update واتبع التعليمات المقدمة لتثبيت أحدث برنامج ثابت.
- **إنشاء محفظة:**
    - كلمة مرور آمنة: اختر رقم PIN أو كلمة مرور قوية لحماية محفظتك.
    - سمِّ محفظتك (اختياري): يمكنك تسمية محفظتك لتسهيل التعرّف عليها، أو تخطي هذه الخطوة.
    - اختر Create New Wallet إذا كنت تُعد محفظة للمرة الأولى.
    - سينشئ جهازك عبارة بذور مؤلفة من 24 كلمة.
    - اكتب عبارة البذور هذه واحفظها في مكان آمن.
    - أكّد عبارة البذور بالتحقق من الكلمات بالترتيب الصحيح كما تظهر على الشاشة.
- **ربط محفظة Zodl + Keystone:**
    - على جهاز Keystone: انقر على … في الصفحة الرئيسية.
    - انقر على Connect Software Wallet واختر Zodl. سيظهر رمز QR للاتصال بـ Zodl.
    - في تطبيق Zodl: انقر على القائمة المنسدلة Zodl (أعلى يسار الشاشة).
    - انقر على Connect Hardware Wallet.
    - انقر على Ready to Scan.
    - امسح رمز QR المعروض على جهاز Keystone.
    - في تطبيق Zodl: أكّد حساب محفظة Keystone بالنقر على الحساب المعروض.
    - انقر على Connect أسفل الشاشة.


## مساعدة إضافية

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="ربط محفظة Keystone المادية بـ Zodl"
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
