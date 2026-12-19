<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet هي محفظة (wallet) ذات عقدة كاملة (full node) لـ Zcash، مكتوبة بلغة Rust. وهي بديل للمحفظة التي كانت مضمّنة سابقًا في `zcashd`. بعد أن توقّف دعم `zcashd` نهائيًا في 18 يوليو 2026 عند ارتفاع الكتلة 3417100، قُسّمت مهام الإجماع (consensus) والمحفظة: **Zebra** أو **Zakura** يتحققان من السلسلة (chain)، بينما تحتفظ **Zallet** بالمفاتيح، وتمسح notes، وتتيح واجهة JSON-RPC للمحفظة.

Zallet حاليًا في **مرحلة تجريبية**. ولم يخضع للمراجعة الكاملة. وقد تتطلب التغييرات غير المتوافقة حذف المحفظة وإعادة إنشائها. لا تعتمد عليه لحفظ مبالغ كبيرة من ZEC في بيئة الإنتاج قبل قراءة تحذيرات الأمان في [دليل Zallet](https://zcash.github.io/zallet/).

---

## خلاصة سريعة

- Zallet هي **محفظة RPC لعقدة كاملة**، وليست محفظة خفيفة للهاتف المحمول ولا عقدة إجماع.
- وهي تحل محل جانب المحفظة في `zcashd`. أما جانب العقدة فهو [Zebra](/zcash-tech/zebra-full-node) أو [Zakura](/zcash-tech/zakura-node).
- مكتوبة بـ **Rust**، ومرخّصة بموجب ترخيصين مزدوجين هما MIT / Apache-2.0، وتُصان في [zcash/zallet](https://github.com/zcash/zallet).
- أحدث إصدار منشور: **v0.1.0-beta.4** (2 نوفمبر 2026). وهو يتبع [NU7](NU7.md) ويتطلب `zebrad` **7.0.0 أو إصدارًا أحدث**.
- يقرأ بيانات السلسلة عبر واجهة خلفية واحدة، هي **zebra**: `ReadStateService` مقابل دليل الحالة لعقدة `zebrad` على المضيف نفسه، إضافةً إلى JSON-RPC الخاص بـ Zebra. أُزيلت الواجهة الخلفية Zaino في v0.1.0-beta.4.
- يتيح مجموعة فرعية من JSON-RPC متوافقة مع **zcashd**. وقد تغيّرت بعض الأساليب، وأُغفلت أساليب أخرى عمدًا.
- تُشفّر المواد الأساسية للمفاتيح دائمًا باستخدام **age**. أما سجل المعاملات والعناوين ومفاتيح العرض، فتُحفظ كنص واضح في `wallet.db`.
- يتضمن الملفان التنفيذيان ضمن أرشيف واحد موقّع: `zallet` (مُشغّل) و`zallet-zebra`. **يعمل Linux فقط** لمزامنة المحفظة: فلا تعمل أي واجهة خلفية للسلسلة على macOS أو Windows حتى الآن.
- يتيح `zallet backup` (ميزة جديدة في beta.4) إنشاء لقطة متسقة لمحفظة قيد التشغيل أو متوقفة.
- الوثائق الرسمية: [دليل Zallet](https://zcash.github.io/zallet/).

---

## لماذا وُجد Zallet

كان `zcashd` يجمع عقدة إجماع مشتقة من Bitcoin Core ومحفظة في عملية واحدة. ولم يعد هذا التصميم قائمًا.

| الدور | الحزمة القديمة | الحزمة الحالية |
|------|-----------|---------------|
| الإجماع / P2P | `zcashd` | Zebra (`zebrad`) أو Zakura |
| المحفظة / المفاتيح / الأرصدة | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| مفهرس العميل الخفيف | `lightwalletd` | Zaino أو `lightwalletd` |

يعني فصل المحفظة عن العقدة ما يلي:

- إمكانية استبدال برنامج العقدة (Zebra مقابل Zakura) دون نقل المفاتيح.
- وجود فحص المحفظة وسلطة الإنفاق في عملية يمكن تأمينها بشكل منفصل.
- إمكانية تطوير دلالات RPC لتناسب حسابات ZIP 32 والعناوين الموحدة وPCZT، بدلًا من بقائها مجمّدة على غرائب `zcashd`.

Zallet هي المحفظة المخصصة للمشغّلين الذين سبق أن استخدموا `zcashd` محفظةً ساخنة أو واجهة خلفية لمنصة تداول أو صنبورًا أو محفظةً لمدفوعات التعدين.

---

## الحالة

Zallet في **مرحلة تجريبية**. ويُدرج Zallet v0.1.0-beta.2 (28 يوليو 2026) على أنه متوافق مع Ironwood في متعقّب المحافظ على [Zcash منتدى المجتمع](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). ولا يذكر المتعقّب ولا دليل Zallet NU7.

ما يعنيه ذلك عمليًا:

- قد تصدر تغييرات غير متوافقة في أي إصدار تجريبي. وقد تضطر إلى حذف دليل البيانات والبدء من جديد.
- لم تُنقل جميع واجهات RPC الخاصة بمحفظة `zcashd`.
- تختلف دلالات بعض الأساليب المنقولة عن `zcashd`. ويجب على عمليات التكامل الاطلاع على [صفحة الدلالات المعدّلة](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- لا تزال الحزم البرمجية قيد التطوير ولم تخضع للمراجعة الكاملة.
- **Zallet ليست** مكتبة Rust. ولا توجد ضمانات إذا اعتمدت عليها بصفتها مكتبة.

أرسل ملاحظاتك إلى [GitHub issues](https://github.com/zcash/zallet/issues/new) أو إلى قناة `#wallet-dev` على [Zcash للبحث والتطوير Discord](https://discord.gg/xpzPR53xtU).

من المخطط الانتقال لاحقًا إلى مرحلة مستقرة بعد توفير واجهة RPC المقصودة. وعندها، سيُتوقع من المستدعين الانتقال إلى أساليب Zallet، بما في ذلك الاختلافات الدلالية الموثقة.

---

## البنية

تُقسّم Zallet على مساحات عمل Cargo، بحيث يمكن لكل واجهة خلفية للسلسلة تتبّع رسم تبعياتها الخاص. ومنذ v0.1.0-beta.4، لا تتضمن الإصدارات سوى واجهة zebra الخلفية.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

يفتح الملفان التنفيذيان قاعدة البيانات `wallet.db` نفسها. وحتى v0.1.0-beta.3، كانت هناك أيضًا واجهة خلفية `zallet-zaino`. إذا كان `zallet.toml` لديك يقول `backend = "zaino"`، فغيّره إلى `backend = "zebra"`. لا تحتاج قاعدة بيانات المحفظة إلى ترحيل، ويمكن حذف مجلد `zaino` القديم من دليل البيانات.

تقرأ واجهة zebra الخلفية قاعدة بيانات الحالة الخاصة بـ `zebrad` مباشرةً، لذا فهي تتطلب `zebrad` مبنيًا بميزة `indexer`، وأن يكون دليل حالته **على المضيف نفسه**. ولا يوجد إعداد مدعوم يتيح لـ Zallet في حاوية الاتصال بـ `zebrad` في حاوية أخرى عبر الشبكة، إلى حين إصدار واجهة خلفية تقتصر على الشبكة ([zallet#900](https://github.com/zcash/zallet/pull/900)).

نشر نموذجي:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet هي **محفظة لعقدة كاملة**: فهي تتطلب عقدة تحقق محلية. وليست عميلًا خفيفًا. للاطلاع على المحافظ الخفيفة وخوادم الكتل المضغوطة، راجع [Zaino](/zcash-tech/zaino) و[عقد العميل الخفيف](/zcash-tech/lightwallet-nodes).

تُشغّل حزمة compose ‏[Z3](https://github.com/ZcashFoundation/z3) الخاصة بـ Zcash Foundation كلًا من Zebra وZallet معًا، مع إمكانية تشغيل Zaino مستقل اختياريًا لعملاء خفيفين خارجيين. وتسبق صورها المثبّتة إصدار NU7 وZallet beta.4: راجع [حزمة Z3](Z3_Stack.md) قبل استخدامها.

---

## الحسابات والعناوين والمفاتيح

صُممت Zallet حول حسابات ZIP 32، لا حول الحساب الضمني الواحد في `zcashd`.

- يمكن للمحفظة أن تضم **عبارات استذكار BIP 39 متعددة**. وكل عبارة استذكار هي جذر إنفاق مستقل، يُعرّف بواسطة **بصمة البذرة** (`zip32seedfp1…`).
- تُشتق **الحسابات** من بذرة باستخدام فهرس حساب ZIP 32. وداخل مثيل Zallet واحد، يكون لكل حساب أيضًا **UUID** محلي. والهوية المحمولة للحساب هي `(seedfp, account index)`.
- العناوين هي **عناوين موحدة لـ ZIP 316**، تُنشأ باستخدام `z_getaddressforaccount`. ويمكن أن يضم الحساب الواحد عناوين متنوعة كثيرة؛ ولا يمكن ربط المستقبِلات المحمية بعضها ببعض على السلسلة.
- تصبح مفاتيح الإنفاق المستوردة (`z_importkey`) والعناوين المخصصة للمشاهدة فقط (`z_importaddress`) حسابات UUID لا تغطيها أي عبارة استذكار.
- يمكن تصدير مفاتيح العرض واستيرادها (`z_exportviewingkey`، `z_importviewingkey`)، بما في ذلك مفاتيح العرض الكاملة الموحدة ومفاتيح العرض الواردة.

لم يُنفذ `getnewaddress`. استخدم `z_getnewaccount` و`z_getaddressforaccount`.

إذا كان `keystore.require_backup` مفعّلًا (وهو الشكل المُرحّل من `zcashd` الخاص بـ `walletrequirebackup`)، يرفض Zallet اشتقاق سلطة إنفاق جديدة من عبارة استذكار لم يُؤكَّد نسخها احتياطيًا.

---

## التشفير والنسخ الاحتياطية

تُشفّر المواد الأساسية للمفاتيح **دائمًا**. ولا يوجد وضع غير مشفر ولا واجهة RPC من نوع `encryptwallet` — إذ لم تكن طريقة `zcashd` مدعومة بالكامل قط.

- ينشئ الإعداد هوية **age**، ومسارها الافتراضي `{datadir}/encryption-identity.txt`.
- تُخزّن عبارات الاستذكار ومفاتيح الإنفاق المستوردة كنصوص مشفرة بـ age في `wallet.db`.
- بقية قاعدة البيانات **غير مشفرة**. ويمكن قراءة السجل والعناوين ومفاتيح العرض إذا حصل أحدهم على الملف.
- يمكن حماية الهوية بعبارة مرور (`generate-encryption-identity -p`). ألغِ قفلها باستخدام واجهة RPC `walletpassphrase`، وأقفِلها باستخدام `walletlock`.
- يؤدي فقدان ملف الهوية أو عبارة مروره إلى تعذّر استعادة مفاتيح الإنفاق. أنشئ نسخًا احتياطية من الهوية وكل عبارة استذكار، وكذلك من أي نسخة `wallet.db` تحتفظ بها (مشفرة على نحو منفصل).

إن نسخ `wallet.db` يدويًا أثناء تشغيل Zallet ليس طريقة آمنة للنسخ الاحتياطي، إذ قد تتلف SQLite أثناء النسخ. ومنذ v0.1.0-beta.4، استخدم الأمر [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

ينشئ هذا الأمر لقطة متسقة للمعاملات، خضعت للتحقق من سلامتها، لمحفظة قيد التشغيل أو متوقفة. وإذا زودته بدليل، يسمّي الملف `zallet-wallet-backup-<UTC time>.db`، ولا يستبدل أي ملف موجود أبدًا. ويتوقف مع إظهار رسالة خطأ بعد عشر دقائق إذا كانت عمليات الكتابة المستمرة إلى المحفظة (مثلًا أثناء المزامنة الأولية) تعيد بدء عملية النسخ؛ عندها أعد المحاولة لاحقًا أو أوقف المحفظة أولًا. ولا تتضمن النسخة الاحتياطية ملف هوية age. أنشئ نسخة احتياطية منه مرة واحدة وخزّنها بعيدًا عن نسخ قاعدة البيانات الاحتياطية، لأن من يحوز الملفين يستطيع فك تشفير المفاتيح.

---

## JSON-RPC

تطبّق Zallet مجموعة فرعية من واجهات RPC لمحفظة `zcashd` عبر HTTP باستخدام المصادقة الأساسية. اربطها بعنوان الاسترجاع المحلي. وينبغي أن يمر الاستخدام عن بُعد عبر نفق مشفر. توجد `rpc.allow_insecure_remote_bind`، لكنها غير آمنة.

الاختلافات الملحوظة عن `zcashd`:

- حقول الرصيد في `getwalletinfo` فارغة. استخدم `z_getbalances` و`z_getbalanceforaccount` و`z_gettotalbalance`.
- تُحدّد الرسوم وفق **ZIP 317**. ولا توجد `settxfee`.
- يجري نقل إنشاء الإنفاق إلى **PCZT** (المعاملات المنشأة جزئيًا، Partially Created Zcash Transactions، ‏ZIP 374). وقد أُضيفت واجهات RPC ‏PCZT في سلسلة الإصدارات التجريبية.
- يمنع **قفل مزامنة** شامل واجهات RPC للرصيد والإنفاق من العمل أثناء استدراك المحفظة لما فاتها أو تعافيها من إعادة تنظيم (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

تشمل الأساليب المستبعدة عمدًا `createrawtransaction` و`fundrawtransaction` و`getnewaddress` و`getrawchangeaddress` و`keypoolrefill` و`importwallet` و`encryptwallet`. وترد البدائل في دليل [Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## المتطلبات والمشكلات المعروفة

من صفحة كتاب [Zebra حول Zallet](https://zebra.zfnd.org/user/zallet.html):

- **طابق الإصدارات.** يقرأ Zallet 0.1.0-beta.3 تنسيق قاعدة البيانات 28، الذي تكتبه إصدارات Zebra 6.x. أما Zebra 7.0.0 فيكتب التنسيق 29، لذا لا تستطيع واجهة `zebra` الخلفية في beta.3 قراءة حالته (ويذكر دليل الترقية الخاص بـ Zebra أن واجهة `zaino` الخلفية غير متأثرة). يتطلب NU7 الإصدار Zebra 7.0.0 أو أحدث، لذا راجع ملاحظات إصدار Zallet لمعرفة إصدار Zebra المدعوم قبل ترقية أيٍّ منهما.
- **على الجهاز نفسه.** تقرأ Zallet دليل ذاكرة التخزين المؤقت الخاص بـ zebrad مباشرةً، لذا يجب تشغيلها على الجهاز نفسه الذي يعمل عليه zebrad. أما الواجهة الخلفية البعيدة فما تزال مجرد اقتراح ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **بناء المفهرس.** يجب بناء zebrad مع ميزة `indexer`. ولا تتضمنها الملفات التنفيذية للإصدار ولا صور Docker المنشورة. ومن دونها، يبدأ Zallet التشغيل، لكنه يقرأ فهرسًا فارغًا لمعاملات الإنفاق.
- **أبقِ المفهرس خاصًا.** لا تتطلب خدمة gRPC الخاصة بالمفهرس مصادقة. اربطها بعنوان الاسترجاع المحلي (يستخدم الكتاب 127.0.0.1:8230، مع JSON-RPC على 127.0.0.1:8232).
- **الواجهات الخلفية.** يذكر الكتاب أنه منذ الإصدار التالي لـ beta.3، أصبحت Zebra واجهة السلسلة الخلفية الوحيدة لـ Zallet. أما واجهة Zaino الخلفية الموضحة أدناه، فتخص beta.3 والإصدارات الأقدم.

---

## البدء

ترد طرق التثبيت الرسمية (حزم Debian وDocker والملفات التنفيذية للإصدارات) في [دليل التثبيت](https://zcash.github.io/zallet/guide/installation/index.html). وتُسمّى أرشيفات الإصدارات `zallet-v<version>-linux-<amd64|arm64>.tar.gz`، وتتضمن `zallet` و`zallet-zebra`. وتُنشر صور Docker باسم `zodlinc/zallet`.

الخطوات الأساسية لإنشاء محفظة جديدة:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

وجّه `[indexer]` إلى نقطة JSON-RPC المحلية الخاصة بـ `zebrad` باستخدام `validator_address`. فهذا الخيار مطلوب ولا يُضبط افتراضيًا على المضيف المحلي. وتتطلب واجهة zebra الخلفية أيضًا `[indexer.read_state_service]` و`zebrad` بالإصدار 7.0.0 أو أحدث، مبنيًا مع ميزة `indexer`، ويكون دليل حالته على المضيف نفسه، حتى يتمكن Zallet من قراءة حالة السلسلة مباشرةً. ولم يضبط `indexer.db_path` سوى واجهة Zaino الخلفية المُزالة؛ ويُتجاهل الآن مع إصدار تحذير.

يمكن إنشاء صور قابلة لإعادة الإنتاج باستخدام [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+، ومخزن صور containerd، وGNU Make).

---

## الترحيل من zcashd

احتفظ بدليل بيانات `zcashd` القديم إلى أن تتأكد من الأرصدة وتختبر الاستعادة.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

لا يتوفر `migrate-zcashd-wallet` إلا في الإصدارات المبنية مع ميزة `zcashd-import`. وتتطلب قراءة `wallet.dat` استخدام `db_dump` من **Berkeley DB 6.2**، وهو الإصدار الذي استخدمه `zcashd`.

ملاحظات المشغّل خطوة بخطوة: [دليل الترحيل: من zcashd إلى Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## علاقة Zallet بالبرامج الأخرى

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| ماهيته | محفظة RPC لعقدة كاملة | خادم يضع الحماية في المقام الأول | محافظ للمستخدم النهائي | عقدة إجماع | مفهرس / بديل lightwalletd |
| ما يحل محله | محفظة `zcashd` | ليس نسخة مطابقة جاهزة من `zcashd` | تطبيقات الهاتف المحمول / سطح المكتب | عقدة `zcashd` | `lightwalletd` |
| هل يحتاج إلى عقدة محلية؟ | نعم | نعم (Zebra افتراضيًا) | لا (عميل خفيف) | هو العقدة نفسها | نعم |
| توافق RPC مع zcashd | صُمم ليكون مسار التوافق | مجموعة فرعية صغيرة مختارة فقط | لا ينطبق | جزئي / وضع التوافق مع Zakura | واجهة API مختلفة |
| نموذج الحفظ | يحتفظ المشغّل بالمفاتيح في `wallet.db` | خادم يمكن استرداده من البذرة | مفاتيح على جهاز المستخدم | لا توجد محفظة | لا توجد مفاتيح |

يمكن أن يعمل كل من Zallet و**zecd** أمام Zebra. اختر Zallet عندما تحتاج إلى واجهة محفظة `z_*` ومسار للترحيل من `wallet.dat`. واختر zecd عندما تريد خادمًا يضع الحماية في المقام الأول، ولا يُعدّ صراحةً نسخة مطابقة من `zcashd`.

يوجد منتج مستقل للمستهلكين على [zallet.io](https://www.zallet.io/) يستخدم الاسم نفسه. وهذا التطبيق ليس هذا المشروع.

---

## صفحات ذات صلة

- [العقد الكاملة](/zcash-tech/full-nodes) — Zebra وZakura وعقدة `zcashd` المتوقفة
- [Zebra للعقدة الكاملة](/zcash-tech/zebra-full-node) — العقدة التي تقرأ واجهتها الخلفية الافتراضية Zallet
- [Zakura للعقدة](/zcash-tech/zakura-node) — عقدة تحقق بديلة
- [Zaino](/zcash-tech/zaino) — مفهرس وخادم للعميل الخفيف (لم تعد واجهة خلفية لـ Zallet منذ beta.4)
- [حزمة Z3](Z3_Stack.md) — حزمة compose لـ Zebra وZallet
- [zecd](/zcash-tech/zecd) — تصميم آخر لخادم محفظة على librustzcash
- [Zcash مزامنة المحفظة](/zcash-tech/zcash-wallet-syncing) — كيفية فحص المحافظ المحمية للسلسلة
- [مفاتيح العرض](/zcash-tech/viewing-keys)

## الموارد

- [دليل Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet على GitHub](https://github.com/zcash/zallet)
- [الإصدارات](https://github.com/zcash/zallet/releases) · [سجل تغييرات v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [دلالات JSON-RPC المعدّلة](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub دليل الترحيل](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub دليل Raspberry Pi ‏(Zebra وZallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (حزمة compose لـ Zebra وZallet)](https://github.com/ZcashFoundation/z3)
- [Zcash للبحث والتطوير Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
