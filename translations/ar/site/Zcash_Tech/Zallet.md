<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet هي محفظة عقدة كاملة Zcash مكتوبة بـ Rust. وهي بديل للمحفظة التي كانت مضمّنة في `zcashd`. بعد أن وصلت `zcashd` إلى التوقف عند نهاية الدعم في 18 يوليو 2026، عند ارتفاع الكتلة 3417100، فُصلت مهام الإجماع والمحفظة: تتحقق **Zebra** أو **Zakura** من السلسلة، بينما تحتفظ **Zallet** بالمفاتيح، وتمسح notes، وتتيح واجهة JSON-RPC للمحفظة.

Zallet حاليًا في **مرحلة تجريبية**. ولم تخضع للمراجعة الكاملة. قد تتطلب التغييرات الكاسرة حذف المحفظة وإعادة إنشائها. لا تعتمد عليها لحفظ مبالغ كبيرة من ZEC في بيئة الإنتاج قبل قراءة التحذيرات الأمنية في [كتاب Zallet](https://zcash.github.io/zallet/).

---

## خلاصة سريعة

- Zallet هي **محفظة RPC لعقدة كاملة**، وليست محفظة خفيفة للهاتف المحمول ولا عقدة إجماع.
- تحل محل جزء المحفظة من `zcashd`. أما جزء العقدة فهو [Zebra](/zcash-tech/zebra-full-node) أو [Zakura](/zcash-tech/zakura-node).
- مكتوبة بـ **Rust**، ومرخصة بترخيص مزدوج MIT / Apache-2.0، ويجري صيانتها في [zcash/zallet](https://github.com/zcash/zallet).
- أحدث إصدار منشور: **v0.1.0-beta.4** (2 نوفمبر 2026). يتبع [NU7](NU7.md) ويتطلب `zebrad` **7.0.0 أو إصدارًا أحدث**.
- تقرأ بيانات السلسلة عبر خلفية واحدة هي **zebra**: `ReadStateService` مقابل دليل الحالة الخاص بـ `zebrad` على المضيف نفسه، بالإضافة إلى JSON-RPC الخاص بـ Zebra. أُزيلت خلفية Zaino في v0.1.0-beta.4.
- تتيح مجموعة فرعية متوافقة مع **zcashd من JSON-RPC**. تغيّرت بعض الأساليب، وحُذفت أساليب أخرى عمدًا.
- تُشفّر مواد المفاتيح دائمًا باستخدام **age**. أما سجل المعاملات والعناوين ومفاتيح العرض، فتُحفظ دون تشفير في `wallet.db`.
- تتضمن الملفّة الثنائية أرشيفًا موقّعًا واحدًا يضم ملفين ثنائيين: `zallet` (المشغّل) و`zallet-zebra`. المزامنة متاحة على **Linux فقط**: لا تعمل أي خلفية للسلسلة على macOS أو Windows حتى الآن.
- يلتقط `zallet backup` (ميزة جديدة في beta.4) لقطة متسقة لمحفظة قيد التشغيل أو متوقفة.
- الوثائق الرسمية: [كتاب Zallet](https://zcash.github.io/zallet/).

---

## لماذا وُجدت Zallet

جمعت `zcashd` عقدة إجماع مشتقة من Bitcoin Core ومحفظة في عملية واحدة. لم يعد هذا التصميم قائمًا.

| الدور | الحزمة القديمة | الحزمة الحالية |
|------|-----------|---------------|
| الإجماع / P2P | `zcashd` | Zebra (`zebrad`) أو Zakura |
| المحفظة / المفاتيح / الأرصدة | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| مفهرس العميل الخفيف | `lightwalletd` | Zaino أو `lightwalletd` |

يتيح فصل المحفظة عن العقدة ما يلي:

- إمكانية استبدال برنامج العقدة (Zebra مقابل Zakura) دون نقل المفاتيح.
- وجود مسح المحفظة وسلطة الإنفاق في عملية يمكن تأمينها على نحو مستقل.
- تطور دلالات RPC باتجاه الحسابات الـ 32 في ZIP، والعناوين الموحّدة، وPCZTs، بدلًا من بقائها مجمدة عند غرائب `zcashd`.

Zallet هي المحفظة المخصصة للمشغّلين الذين سبق لهم تشغيل `zcashd` كمحفظة ساخنة أو خلفية لمنصة تداول أو صنبور أو محفظة لمدفوعات التعدين.

---

## الحالة

Zallet في **مرحلة تجريبية**.

ما يعنيه ذلك عمليًا:

- قد تطرأ تغييرات كاسرة في أي إصدار تجريبي. وقد تضطر إلى حذف دليل البيانات والبدء من جديد.
- لم تُنقل كل واجهات RPC الخاصة بمحفظة `zcashd`.
- تختلف دلالات بعض الأساليب المنقولة عن `zcashd`. يجب على عمليات التكامل قراءة [صفحة تغييرات الدلالات](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- الحزم البرمجية قيد التطوير ولم تخضع للمراجعة الكاملة.
- Zallet **ليست** مكتبة Rust. ولا توجد ضمانات إذا اعتمدت عليها بوصفها مكتبة.

تُرسل الملاحظات إلى [GitHub المشكلات](https://github.com/zcash/zallet/issues/new) أو قناة `#wallet-dev` على [Zcash للبحث والتطوير Discord](https://discord.gg/xpzPR53xtU).

من المخطط الانتقال إلى مرحلة مستقرة لاحقًا، بعد توفير واجهة RPC المقصودة. وعندها سيُتوقع من المستدعين الانتقال إلى أساليب Zallet، بما فيها الاختلافات الدلالية الموثّقة.

---

## البنية

Zallet مقسمة بين مساحات عمل Cargo حتى تتمكن كل خلفية للسلسلة من تتبع رسم اعتمادياتها الخاص. لا تُضمّن منذ v0.1.0-beta.4 سوى خلفية zebra.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

يفتح الملفان الثنائيان `wallet.db` نفسه. وحتى v0.1.0-beta.3، كانت هناك أيضًا خلفية `zallet-zaino`. إذا كان `zallet.toml` لديك يقول `backend = "zaino"`، فغيّره إلى `backend = "zebra"`. لا تحتاج قاعدة بيانات المحفظة إلى ترحيل، ويمكن حذف مجلد `zaino` القديم من دليل البيانات.

تقرأ خلفية zebra قاعدة بيانات الحالة الخاصة بـ `zebrad` مباشرة، لذا فهي تتطلب `zebrad` مبنيًا مع ميزة `indexer`، وأن يكون دليل الحالة على **المضيف نفسه**. لا يوجد إعداد مدعوم يتيح لـ Zallet في حاوية الاتصال بـ `zebrad` في حاوية أخرى عبر الشبكة، إلى أن تتوفر خلفية تعمل عبر الشبكة فقط ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet هي **محفظة عقدة كاملة**: تتطلب عقدة محلية للتحقق. وهي ليست عميلًا خفيفًا. للاطلاع على المحافظ الخفيفة وخوادم الكتل المضغوطة، راجع [Zaino](/zcash-tech/zaino) و[عقد Lightwallet](/zcash-tech/lightwallet-nodes).

تشغّل حزمة compose الخاصة بـ Zcash Foundation، وهي [Z3](https://github.com/ZcashFoundation/z3)، كلًا من Zebra وZallet معًا، مع خيار تشغيل Zaino مستقل لعملاء خفيفين خارجيين. صورها المثبتة أقدم من NU7 وZallet beta.4: راجع [حزمة Z3](Z3_Stack.md) قبل استخدامها.

---

## الحسابات والعناوين والمفاتيح

تتمحور Zallet حول حسابات ZIP 32، لا حول الحساب الضمني الوحيد في `zcashd`.

- يمكن للمحفظة الاحتفاظ **بعدة عبارات استذكار BIP 39**. كل عبارة استذكار هي جذر إنفاق مستقل، يُعرّف بواسطة **بصمة البذرة** (`zip32seedfp1…`).
- تُشتق **الحسابات** من بذرة باستخدام فهرس حساب ZIP 32. وفي مثيل Zallet واحد، يكون لها أيضًا **UUID** محلي. هوية الحساب القابلة للنقل هي `(seedfp, account index)`.
- العناوين هي **عناوين موحّدة ZIP 316**، تُنشأ باستخدام `z_getaddressforaccount`. يمكن أن يكون للحساب الواحد عناوين متنوعة كثيرة؛ ولا يمكن ربط العناوين المستقبِلة المحمية بعضها ببعض على السلسلة.
- تصبح مفاتيح الإنفاق المستوردة (`z_importkey`) والعناوين المخصصة للمشاهدة فقط (`z_importaddress`) حسابات UUID لا تغطيها أي عبارة استذكار.
- يمكن تصدير مفاتيح العرض واستيرادها (`z_exportviewingkey`، `z_importviewingkey`)، بما فيها مفاتيح العرض الكاملة الموحّدة ومفاتيح العرض الواردة.

لم يُنفّذ `getnewaddress`. استخدم `z_getnewaccount` و`z_getaddressforaccount`.

إذا كان `keystore.require_backup` مفعّلًا (وهو الصيغة المُرحّلة من `zcashd` الخاص بـ `walletrequirebackup`)، ترفض Zallet اشتقاق سلطة إنفاق جديدة من عبارة استذكار لم يُؤكَّد الاحتفاظ بنسخة احتياطية منها.

---

## التشفير والنسخ الاحتياطي

مواد المفاتيح **مشفرة دائمًا**. لا يوجد وضع غير مشفر ولا واجهة RPC من نوع `encryptwallet` — فلم تكن طريقة `zcashd` مدعومة بالكامل قط.

- ينشئ الإعداد هوية **age**، ومسارها الافتراضي هو `{datadir}/encryption-identity.txt`.
- تُخزّن العبارات الاستذكارية ومفاتيح الإنفاق المستوردة كبيانات مشفرة بـ age في `wallet.db`.
- بقية قاعدة البيانات **غير مشفرة**. ويمكن قراءة السجل والعناوين ومفاتيح العرض إذا حصل شخص ما على الملف.
- يمكن حماية الهوية بكلمة مرور (`generate-encryption-identity -p`). أزل القفل باستخدام واجهة RPC `walletpassphrase`، وأعد قفله باستخدام `walletlock`.
- يؤدي فقدان ملف الهوية أو كلمة مروره إلى استحالة استعادة مفاتيح الإنفاق. احتفظ بنسخة احتياطية من الهوية وكل عبارة استذكار، وكذلك من أي نسخة `wallet.db` تحتفظ بها، مشفرة على نحو منفصل.

لا يُعد نسخ `wallet.db` يدويًا أثناء تشغيل Zallet نسخة احتياطية آمنة؛ فقد تتلف قاعدة بيانات SQLite أثناء النسخ. منذ v0.1.0-beta.4، استخدم الأمر [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

ينشئ هذا الأمر لقطة متسقة مع المعاملات، بعد التحقق من سلامتها، لمحفظة قيد التشغيل أو متوقفة. إذا أعطيته دليلًا، فسيُسمّي الملف `zallet-wallet-backup-<UTC time>.db`، ولن يستبدل أبدًا ملفًا موجودًا. وإذا استمرت عمليات الكتابة إلى المحفظة (مثلًا أثناء المزامنة الأولية) في إعادة بدء النسخ، فسيتوقف بعد عشر دقائق مع إظهار رسالة واضحة. أعد المحاولة لاحقًا أو أوقف المحفظة أولًا. لا تتضمن النسخة الاحتياطية ملف هوية age. احتفظ بنسخة احتياطية منه مرة واحدة وخزّنه منفصلًا عن نسخ قاعدة البيانات، إذ يمكن لأي شخص لديه الملفان فك تشفير المفاتيح.

---

## JSON-RPC

تنفّذ Zallet مجموعة فرعية من واجهات RPC لمحفظة `zcashd` عبر HTTP مع المصادقة الأساسية. اربطها بعنوان loopback. ينبغي أن يمر الاستخدام عن بُعد عبر نفق مشفر. واجهة `rpc.allow_insecure_remote_bind` موجودة وغير آمنة.

أبرز الاختلافات عن `zcashd`:

- حقول الرصيد في `getwalletinfo` فارغة. استخدم `z_getbalances`، `z_getbalanceforaccount`، `z_gettotalbalance`.
- تتبع الرسوم **ZIP 317**. لا يوجد `settxfee`.
- يجري نقل إنشاء الإنفاق إلى **PCZTs** (معاملات Zcash المنشأة جزئيًا، ZIP 374). أُضيفت واجهات RPC الخاصة بـ PCZT ضمن الإصدارات التجريبية.
- يمنع **قفل مزامنة** عام واجهات RPC الخاصة بالرصيد والإنفاق أثناء اللحاق بركب السلسلة أو التعافي من إعادة تنظيم (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

تشمل الأساليب المحذوفة عمدًا `createrawtransaction`، `fundrawtransaction`، `getnewaddress`، `getrawchangeaddress`، `keypoolrefill`، `importwallet`، و`encryptwallet`. وترد البدائل في [كتاب Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## المتطلبات والمشكلات المعروفة

من صفحة كتاب [Zebra عن Zallet](https://zebra.zfnd.org/user/zallet.html):

- **طابق الإصدارات.** يتبع Zallet 0.1.0-beta.4 إصدار NU7، وتتطلب خلفية `zebra` الإصدار zebrad 7.0.0 أو أحدث ([ملاحظات الإصدار](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). تقرأ الإصدارات التجريبية الأقدم (0.1.0-beta.3) تنسيق قاعدة البيانات 28، الذي يكتبه Zebra 6.x، ولا يمكنها قراءة حالة التنسيق 29 التي يكتبها Zebra 7.0.0.
- **استخدم الجهاز نفسه.** تقرأ Zallet دليل ذاكرة التخزين المؤقت الخاص بـ zebrad مباشرة، لذا يجب تشغيلها على الجهاز نفسه الذي يعمل عليه zebrad. لا يزال استخدام خلفية بعيدة مجرد اقتراح ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **بناء المفهرس.** يجب بناء zebrad مع ميزة `indexer`. لا تتضمنها الملفات الثنائية للإصدار ولا صور Docker المنشورة. ومن دونها، تبدأ Zallet لكنها تقرأ فهرسًا فارغًا لمعاملات الإنفاق.
- **أبقِ المفهرس خاصًا.** لا تتضمن خدمة gRPC الخاصة بالمفهرس مصادقة. اربطها بعنوان loopback (يستخدم الكتاب 127.0.0.1:8230، وJSON-RPC على 127.0.0.1:8232).
- **الخلفيات.** منذ 0.1.0-beta.4، أصبحت Zebra خلفية السلسلة الوحيدة لـ Zallet. أُزيلت خلفية Zaino.

---

## البدء

تجد طرق التثبيت الرسمية (حزم Debian وDocker والملفات الثنائية للإصدار) في [دليل التثبيت](https://zcash.github.io/zallet/guide/installation/index.html). تُسمّى أرشيفات الإصدارات `zallet-v<version>-linux-<amd64|arm64>.tar.gz` وتتضمن `zallet` و`zallet-zebra`. تُنشر صور Docker باسم `zodlinc/zallet`.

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

وجّه `[indexer]` إلى نقطة نهاية JSON-RPC المحلية الخاصة بـ `zebrad` باستخدام `validator_address`. هذا الخيار مطلوب، ولا تكون قيمته الافتراضية localhost. تحتاج خلفية zebra أيضًا إلى `[indexer.read_state_service]` و`zebrad` بالإصدار 7.0.0 أو أحدث، مبنيًا مع ميزة `indexer`، ويكون دليل حالته على المضيف نفسه، حتى يتمكن Zallet من قراءة حالة السلسلة مباشرة. لم يضبط `indexer.db_path` سوى خلفية Zaino التي أُزيلت؛ لذا يُتجاهل الآن مع إظهار تحذير.

يمكن بناء صور قابلة لإعادة الإنتاج باستخدام [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+، ومخزن صور containerd، وGNU Make).

---

## الترحيل من zcashd

احتفظ بدليل بيانات `zcashd` القديم حتى تتأكد من الأرصدة وتختبر الاستعادة.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

لا يتوفر `migrate-zcashd-wallet` إلا في الإصدارات المبنية مع ميزة `zcashd-import`. تتطلب قراءة `wallet.dat` وجود `db_dump` من **Berkeley DB 6.2**، وهو الإصدار الذي استخدمه `zcashd`.

ملاحظات تفصيلية للمشغّلين خطوة بخطوة: [دليل الترحيل: zcashd إلى Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## علاقة Zallet بالبرامج الأخرى

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| ماهيته | محفظة RPC لعقدة كاملة | خادم يضع الحماية في المقام الأول | محافظ للمستخدم النهائي | عقدة إجماع | مفهرس / بديل لـ lightwalletd |
| ما يحل محله | محفظة `zcashd` | ليس نسخة مطابقة جاهزة للاستخدام من `zcashd` | تطبيقات الهاتف المحمول / الحاسوب | عقدة `zcashd` | `lightwalletd` |
| هل يحتاج إلى عقدة محلية | نعم | نعم (Zebra افتراضيًا) | لا (عميل خفيف) | هو العقدة نفسها | نعم |
| التوافق مع RPC الخاصة بـ zcashd | مصمم ليكون مسار التوافق | مجموعة فرعية صغيرة ومختارة فقط | لا ينطبق | توافق جزئي / وضع توافق Zakura | واجهة API مختلفة |
| نموذج الحفظ | يحتفظ المشغّل بالمفاتيح في `wallet.db` | خادم يمكن استعادته من البذرة | مفاتيح على جهاز المستخدم | بلا محفظة | بلا مفاتيح |

يمكن لكل من Zallet و**zecd** العمل أمام Zebra. اختر Zallet عندما تحتاج إلى واجهات محفظة `z_*` ومسار للترحيل من `wallet.dat`. واختر zecd عندما تريد خادمًا يضع الحماية في المقام الأول، ولا يُقصد به صراحةً أن يكون نسخة مطابقة من `zcashd`.

---

## صفحات ذات صلة

- [العقد الكاملة](/zcash-tech/full-nodes) — Zebra وZakura والعقدة `zcashd` المتوقفة
- [Zebra العقدة الكاملة](/zcash-tech/zebra-full-node) — العقدة التي تقرأ خلفية Zallet الافتراضية بياناتها
- [Zakura العقدة](/zcash-tech/zakura-node) — عقدة تحقق بديلة
- [Zaino](/zcash-tech/zaino) — مفهرس وخادم للعميل الخفيف (لم تعد خلفية لـ Zallet منذ beta.4)
- [حزمة Z3](Z3_Stack.md) — حزمة compose لـ Zebra وZallet
- [zecd](/zcash-tech/zecd) — تصميم آخر لخادم محفظة يعتمد على librustzcash
- [Zcash مزامنة المحفظة](/zcash-tech/zcash-wallet-syncing) — كيف تمسح المحافظ المحمية السلسلة
- [مفاتيح العرض](/zcash-tech/viewing-keys)

## الموارد

- [كتاب Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet على GitHub](https://github.com/zcash/zallet)
- [الإصدارات](https://github.com/zcash/zallet/releases) · [سجل تغييرات v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [تغييرات دلالات JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub دليل الترحيل](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub دليل Pi الخاص بـ Raspberry (Zebra وZallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (حزمة compose لـ Zebra وZallet)](https://github.com/ZcashFoundation/z3)
- [Zcash للبحث والتطوير Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
