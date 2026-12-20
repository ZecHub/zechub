<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet هي محفظة لعقدة كاملة (full-node) Zcash مكتوبة بلغة Rust. وهي بديل للمحفظة التي كانت مضمّنة في `zcashd`. بعد أن وصلت `zcashd` إلى توقف دعمها في 18 يوليو 2026 عند ارتفاع الكتلة 3417100، فُصلت مهام الإجماع والمحفظة: تتحقق **Zebra** أو **Zakura** من السلسلة، بينما تحتفظ **Zallet** بالمفاتيح، وتمسح الـ note، وتتيح واجهة JSON-RPC للمحفظة.

Zallet حاليًا في **مرحلة تجريبية**. ولم تخضع لمراجعة كاملة. وقد تستلزم التغييرات الكاسرة حذف المحفظة وإنشاءها من جديد. لا تتعامل معها على أنها حل وصائي للإنتاج للمبالغ الكبيرة من ZEC قبل قراءة تحذيرات الأمان في [كتاب Zallet](https://zcash.github.io/zallet/).

---

## خلاصة سريعة

- Zallet هي **محفظة RPC لعقدة كاملة**، وليست محفظة خفيفة للهواتف المحمولة ولا عقدة إجماع.
- تحل محل جانب المحفظة في `zcashd`. أما جانب العقدة فهو [Zebra](/zcash-tech/zebra-full-node) أو [Zakura](/zcash-tech/zakura-node).
- مكتوبة بلغة **Rust**، ومرخصة بترخيصين MIT / Apache-2.0، ويُصان مستودعها في [zcash/zallet](https://github.com/zcash/zallet).
- أحدث إصدار منشور: **v0.1.0-beta.4** (2 نوفمبر 2026). ويتبع [NU7](NU7.md)، ويتطلب `zebrad` **7.0.0 أو إصدارًا أحدث**.
- تقرأ بيانات السلسلة عبر واجهة خلفية واحدة هي **zebra**: `ReadStateService` مقابل دليل الحالة لعقدة `zebrad` على المضيف نفسه، إضافة إلى JSON-RPC الخاص بـ Zebra. أُزيلت الواجهة الخلفية Zaino في v0.1.0-beta.4.
- تتيح مجموعة فرعية من JSON-RPC متوافقة مع **zcashd**. تغيّرت بعض الطرق، وحُذفت أخرى عمدًا.
- تُشفّر مواد المفاتيح دائمًا باستخدام **age**. أما سجل المعاملات والعناوين ومفاتيح العرض، فتُخزّن دون تشفير في `wallet.db`.
- تتضمن ملفان تنفيذيان في أرشيف موقّع واحد: `zallet` (المشغّل) و`zallet-zebra`. **Linux فقط** لمزامنة المحفظة: لا تعمل أي واجهة خلفية للسلسلة على macOS أو Windows حتى الآن.
- يلتقط `zallet backup` (المضاف في beta.4) لقطة متسقة لمحفظة قيد التشغيل أو متوقفة.
- الوثائق الرسمية: [كتاب Zallet](https://zcash.github.io/zallet/).

---

## لماذا وُجدت Zallet

جمعت `zcashd` عقدة إجماع مشتقة من Bitcoin Core ومحفظة في عملية واحدة. لم يعد هذا التصميم قائمًا.

| الدور | الحزمة القديمة | الحزمة الحالية |
|------|-----------|---------------|
| الإجماع / P2P | `zcashd` | Zebra (`zebrad`) أو Zakura |
| المحفظة / المفاتيح / الأرصدة | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| مفهرس العميل الخفيف | `lightwalletd` | Zaino أو `lightwalletd` |

يعني فصل المحفظة عن العقدة ما يلي:

- يمكن تبديل برنامج العقدة (Zebra مقابل Zakura) دون نقل المفاتيح.
- تعمل عملية مسح المحفظة وسلطة الإنفاق ضمن عملية يمكن تأمينها بشكل مستقل.
- يمكن أن تتطور دلالات RPC لتتجه نحو حسابات ZIP 32 والعناوين الموحدة وPCZTs، بدلًا من بقائها مجمّدة على غرائب `zcashd`.

Zallet هي المحفظة المخصصة للمشغّلين الذين سبق لهم تشغيل `zcashd` كمحفظة ساخنة أو واجهة خلفية لمنصة تداول أو صنبور أو محفظة لصرف عوائد التعدين.

---

## الحالة

Zallet في **مرحلة تجريبية**. وتُدرج Zallet v0.1.0-beta.2 (28 يوليو 2026) على أنها متوافقة مع Ironwood في متعقّب المحافظ ضمن [Zcash منتدى المجتمع](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). لا يذكر المتعقّب ولا كتاب Zallet NU7.

ما يعنيه ذلك عمليًا:

- قد تطرأ تغييرات كاسرة في أي إصدار تجريبي. وقد تضطر إلى حذف دليل البيانات والبدء من جديد.
- لم تُنقل بعد كل واجهات RPC الخاصة بمحفظة `zcashd`.
- تختلف دلالات بعض الطرق المنقولة عن `zcashd`. يجب على عمليات التكامل قراءة [صفحة الدلالات المعدّلة](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- لا تزال الحزم قيد التطوير ولم تخضع لمراجعة كاملة.
- Zallet **ليست** مكتبة Rust. ولا توجد ضمانات إذا اعتمدت عليها بهذه الصفة.

أرسل ملاحظاتك إلى [GitHub issues](https://github.com/zcash/zallet/issues/new) أو إلى قناة `#wallet-dev` على [Zcash البحث والتطوير Discord](https://discord.gg/xpzPR53xtU).

من المخطط الانتقال إلى مرحلة مستقرة لاحقًا، بعد توفير واجهة RPC المقصودة. وعندها، سيُتوقع من المستدعين الانتقال إلى طرق Zallet، بما فيها الاختلافات الدلالية الموثقة.

---

## البنية

مُقسّمة Zallet عبر مساحات عمل Cargo، كي تتمكن كل واجهة خلفية للسلسلة من تتبع رسم التبعيات الخاص بها. ومنذ v0.1.0-beta.4، لا تتضمن الإصدارات سوى واجهة zebra الخلفية.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

يفتح الملفان التنفيذيان قاعدة البيانات `wallet.db` نفسها. وحتى v0.1.0-beta.3، كانت هناك أيضًا واجهة خلفية `zallet-zaino`. إذا كان ملف `zallet.toml` لديك يحدد `backend = "zaino"`، فغيّره إلى `backend = "zebra"`. لا تحتاج قاعدة بيانات المحفظة إلى ترحيل، ويمكن حذف المجلد القديم `zaino` من دليل البيانات.

تقرأ واجهة zebra الخلفية قاعدة بيانات الحالة الخاصة بـ `zebrad` مباشرة، لذا تحتاج إلى `zebrad` مبنيّة مع ميزة `indexer`، وإلى وجود دليل الحالة **على المضيف نفسه**. ولا يتوفر إعداد مدعوم لـ Zallet في حاوية يتصل بـ `zebrad` في حاوية أخرى عبر الشبكة، إلى أن تتوفر واجهة خلفية تعمل عبر الشبكة فقط ([zallet#900](https://github.com/zcash/zallet/pull/900)).

إعداد نشر نموذجي:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet هي **محفظة لعقدة كاملة**: تتطلب عقدة محلية للتحقق. وهي ليست عميلًا خفيفًا. للمحافظ الخفيفة وخوادم الكتل الموجزة، راجع [Zaino](/zcash-tech/zaino) و[عقد Lightwallet](/zcash-tech/lightwallet-nodes).

تشغّل حزمة compose لـ Zcash Foundation [Z3](https://github.com/ZcashFoundation/z3) كلًا من Zebra وZallet معًا، مع خيار تشغيل Zaino مستقل لعملاء خفيفين خارجيين. تسبق الصور المثبتة فيها NU7 وZallet beta.4؛ راجع [حزمة Z3](Z3_Stack.md) قبل استخدامها.

---

## الحسابات والعناوين والمفاتيح

بُنيت Zallet حول حسابات ZIP 32، وليس حول الحساب الضمني الوحيد في `zcashd`.

- يمكن أن تضم المحفظة **عبارات تذكّر متعددة من BIP 39**. كل عبارة تذكّر هي جذر إنفاق مستقل، ويُعرّف بواسطة **بصمة البذرة** (`zip32seedfp1…`).
- تُشتق **الحسابات** من بذرة باستخدام فهرس حساب ZIP 32. وداخل مثيل Zallet واحد، يكون لكل حساب أيضًا **UUID** محلي. هوية الحساب القابلة للنقل هي `(seedfp, account index)`.
- العناوين هي عناوين موحدة **ZIP 316**، تُنشأ باستخدام `z_getaddressforaccount`. ويمكن للحساب الواحد امتلاك عناوين متنوعة عديدة؛ ولا يمكن ربط المستقبِلات المحمية بعضها ببعض على السلسلة.
- تصبح مفاتيح الإنفاق المستوردة (`z_importkey`) والعناوين المخصصة للمشاهدة فقط (`z_importaddress`) حسابات UUID لا تغطيها أي عبارة تذكّر.
- يمكن تصدير مفاتيح العرض واستيرادها (`z_exportviewingkey`، `z_importviewingkey`)، بما فيها مفاتيح العرض الكاملة الموحدة ومفاتيح العرض الواردة.

لم يُنفّذ `getnewaddress`. استخدم `z_getnewaccount` و`z_getaddressforaccount`.

إذا كان `keystore.require_backup` مفعّلًا (وهو الشكل المُرحّل من `zcashd` الخاص بـ `walletrequirebackup`)، ترفض Zallet اشتقاق سلطة إنفاق جديدة من عبارة تذكّر لم يُؤكّد نسخها الاحتياطي.

---

## التشفير والنسخ الاحتياطية

مواد المفاتيح **مشفّرة دائمًا**. لا يوجد وضع غير مشفّر ولا واجهة RPC لـ `encryptwallet` — لم تكن تلك الطريقة في `zcashd` مدعومة بالكامل قط.

- ينشئ الإعداد هوية **age**، ومسارها الافتراضي هو `{datadir}/encryption-identity.txt`.
- تُخزّن عبارات التذكّر ومفاتيح الإنفاق المستوردة على شكل نصوص مشفّرة بـ age في `wallet.db`.
- بقية قاعدة البيانات **غير مشفّرة**. ويمكن قراءة سجل المعاملات والعناوين ومفاتيح العرض إذا حصل أحدهم على الملف.
- يمكن حماية الهوية بعبارة مرور (`generate-encryption-identity -p`). ألغِ القفل باستخدام واجهة RPC `walletpassphrase`، وأعِد القفل باستخدام `walletlock`.
- إذا فقدت ملف الهوية أو عبارة مروره، فستتعذر استعادة مفاتيح الإنفاق. أنشئ نسخًا احتياطية من الهوية وكل عبارة تذكّر، ومن أي نسخة `wallet.db` تحتفظ بها (مشفّرة بشكل منفصل).

نسخ `wallet.db` يدويًا بينما Zallet قيد التشغيل ليس نسخة احتياطية آمنة؛ إذ قد تتلف قاعدة بيانات SQLite. منذ v0.1.0-beta.4، استخدم الأمر [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

ينشئ هذا الأمر لقطة متسقة مع المعاملات وخاضعة لفحص السلامة لمحفظة قيد التشغيل أو متوقفة. إذا أعطيته دليلًا، يسمّي الملف `zallet-wallet-backup-<UTC time>.db`، ولا يستبدل أي ملف موجود أبدًا. ويتوقف مع رسالة خطأ بعد عشر دقائق إذا تسببت عمليات الكتابة المستمرة للمحفظة (مثلًا أثناء المزامنة الأولية) في إعادة بدء النسخ؛ أعد المحاولة لاحقًا أو أوقف المحفظة أولًا. لا يتضمن النسخ الاحتياطي ملف هوية age. أنشئ نسخة احتياطية منه مرة واحدة وخزّنه منفصلًا عن نسخ قاعدة البيانات، لأن أي شخص يمتلك كليهما يستطيع فك تشفير المفاتيح.

---

## JSON-RPC

تنفّذ Zallet مجموعة فرعية من واجهات RPC للمحفظة في `zcashd` عبر HTTP مع مصادقة أساسية. اربطها بواجهة loopback. ويجب أن يمر الاستخدام عن بُعد عبر نفق مشفّر. واجهة `rpc.allow_insecure_remote_bind` موجودة وغير آمنة.

اختلافات بارزة عن `zcashd`:

- حقول الأرصدة في `getwalletinfo` فارغة. استخدم `z_getbalances`، `z_getbalanceforaccount`، `z_gettotalbalance`.
- تتبع الرسوم **ZIP 317**. ولا توجد `settxfee`.
- يجري نقل إنشاء الإنفاق إلى **PCZTs** (معاملات Zcash المنشأة جزئيًا، ZIP 374). وقد أُضيفت واجهات RPC الخاصة بـ PCZT ضمن السلسلة التجريبية.
- يمنع **قفل مزامنة** عام واجهات RPC للأرصدة والإنفاق أثناء استدراك المحفظة لما فاتها أو تعافيها من إعادة تنظيم (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

تشمل الطرق المحذوفة عمدًا `createrawtransaction` و`fundrawtransaction` و`getnewaddress` و`getrawchangeaddress` و`keypoolrefill` و`importwallet` و`encryptwallet`. وترد البدائل في [كتاب Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## المتطلبات والمشكلات المعروفة

بحسب صفحة الكتاب [Zebra عن Zallet](https://zebra.zfnd.org/user/zallet.html):

- **طابق الإصدارات.** تقرأ Zallet 0.1.0-beta.3 تنسيق قاعدة البيانات 28، الذي تكتبه إصدارات Zebra 6.x. يكتب Zebra 7.0.0 التنسيق 29، ولذلك لا تستطيع الواجهة الخلفية `zebra` في beta.3 قراءة حالته (ويذكر دليل الترقية الخاص بـ Zebra أن الواجهة الخلفية `zaino` غير متأثرة). تتطلب NU7 الإصدار Zebra 7.0.0 أو أحدث، لذا تحقق من ملاحظات إصدار Zallet لمعرفة إصدار Zebra المدعوم قبل ترقية أي منهما.
- **استخدم الجهاز نفسه.** تقرأ Zallet دليل ذاكرة التخزين المؤقت الخاص بـ zebrad مباشرة، لذا يجب تشغيلها على الجهاز نفسه الذي يعمل عليه zebrad. الواجهة الخلفية البعيدة مجرد اقتراح ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **بناء المفهرس.** يجب بناء zebrad مع ميزة `indexer`. لا تتضمن الملفات التنفيذية للإصدار والصور المنشورة لـ Docker هذه الميزة. ومن دونها، تبدأ Zallet لكنها تقرأ فهرس معاملات الإنفاق فارغًا.
- **أبقِ المفهرس خاصًا.** لا تتضمن خدمة gRPC للمفهرس مصادقة. اربطها بواجهة loopback (يستخدم الكتاب 127.0.0.1:8230، مع JSON-RPC على 127.0.0.1:8232).
- **الواجهات الخلفية.** يذكر الكتاب أن Zebra هي الواجهة الخلفية الوحيدة للسلسلة في Zallet بدءًا من الإصدار التالي لـ beta.3. أما الواجهة الخلفية Zaino الموضحة أدناه، فتخص beta.3 والإصدارات الأقدم.

---

## البدء

ترد طرق التثبيت الرسمية (حزم Debian، وDocker، والملفات التنفيذية للإصدار) في [دليل التثبيت](https://zcash.github.io/zallet/guide/installation/index.html). وتُسمى أرشيفات الإصدارات `zallet-v<version>-linux-<amd64|arm64>.tar.gz`، وتحتوي على `zallet` و`zallet-zebra`. تُنشر صور Docker باسم `zodlinc/zallet`.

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

وجّه `[indexer]` إلى نقطة JSON-RPC المحلية الخاصة بـ `zebrad` باستخدام `validator_address`. هذا الخيار مطلوب ولا يُضبط افتراضيًا على localhost. تحتاج واجهة zebra الخلفية أيضًا إلى `[indexer.read_state_service]` وإلى `zebrad` 7.0.0 أو إصدار أحدث، مبنيّة مع ميزة `indexer`، ويكون دليل حالتها على المضيف نفسه، كي تتمكن Zallet من قراءة حالة السلسلة مباشرة. لم يضبط `indexer.db_path` إلا واجهة Zaino الخلفية المحذوفة؛ لذا يُتجاهل الآن مع تحذير.

يمكن بناء صور قابلة لإعادة الإنتاج باستخدام [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+، ومخزن صور containerd، وGNU Make).

---

## الترحيل من zcashd

احتفظ بدليل بيانات `zcashd` القديم إلى أن تؤكد الأرصدة وتختبر الاستعادة.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

لا يتوفر `migrate-zcashd-wallet` إلا في البِنى التي تتضمن ميزة `zcashd-import`. وتتطلب قراءة `wallet.dat` استخدام `db_dump` من Berkeley DB 6.2، وهو الإصدار الذي استخدمه `zcashd`.

ملاحظات المشغّل خطوة بخطوة: [دليل الترحيل: من zcashd إلى Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## كيف ترتبط Zallet بالبرامج الأخرى

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| ماهيته | محفظة RPC لعقدة كاملة | خادم يعطي الأولوية للمحمي | محافظ للمستخدمين النهائيين | عقدة إجماع | مفهرس / بديل lightwalletd |
| ما يستبدله | محفظة `zcashd` | ليس نسخة مطابقة لـ `zcashd` | تطبيقات الهواتف المحمولة وأجهزة سطح المكتب | عقدة `zcashd` | `lightwalletd` |
| هل يحتاج إلى عقدة محلية | نعم | نعم (Zebra افتراضيًا) | لا (عميل خفيف) | هو العقدة نفسها | نعم |
| توافق RPC مع zcashd | مصمم ليكون مسار التوافق | مجموعة فرعية مختارة صغيرة فقط | لا ينطبق | جزئي / وضع التوافق مع Zakura | واجهة API مختلفة |
| نموذج الحيازة | يحتفظ المشغّل بالمفاتيح في `wallet.db` | خادم يمكن استعادة البذرة منه | مفاتيح على جهاز المستخدم | لا توجد محفظة | لا توجد مفاتيح |

يمكن وضع كل من Zallet و**zecd** أمام Zebra. اختر Zallet عندما تحتاج إلى واجهة محفظة `z_*` ومسار للترحيل من `wallet.dat`. واختر zecd عندما تريد خادمًا يعطي الأولوية للمحمي، ولا يُقصد به صراحةً أن يكون نسخة مطابقة لـ `zcashd`.

يوجد منتج مستقل للمستهلكين على [zallet.io](https://www.zallet.io/) يستخدم الاسم نفسه. هذا التطبيق ليس هذا المشروع.

---

## صفحات ذات صلة

- [العقد الكاملة](/zcash-tech/full-nodes) — Zebra وZakura وعقدة `zcashd` المتقاعدة
- [Zebra عقدة كاملة](/zcash-tech/zebra-full-node) — العقدة التي تقرأ الواجهة الخلفية الافتراضية لـ Zallet
- [Zakura عقدة](/zcash-tech/zakura-node) — عقدة بديلة للتحقق
- [Zaino](/zcash-tech/zaino) — مفهرس وخادم عميل خفيف (لم تعد واجهة خلفية لـ Zallet منذ beta.4)
- [حزمة Z3](Z3_Stack.md) — حزمة compose لـ Zebra + Zallet
- [zecd](/zcash-tech/zecd) — تصميم آخر لخادم محفظة على librustzcash
- [Zcash مزامنة المحفظة](/zcash-tech/zcash-wallet-syncing) — كيفية مسح المحافظ المحمية للسلسلة
- [مفاتيح العرض](/zcash-tech/viewing-keys)

## الموارد

- [كتاب Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet على GitHub](https://github.com/zcash/zallet)
- [الإصدارات](https://github.com/zcash/zallet/releases) · [سجل تغييرات v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [دلالات JSON-RPC المعدّلة](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub دليل الترحيل](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub دليل Pi Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (حزمة compose لـ Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash البحث والتطوير Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
