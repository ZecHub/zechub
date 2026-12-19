<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# تشغيل خدمات Zcash على NixOS (zcash.nix)

إن [zcash.nix](https://github.com/cypherpunktech/zcash.nix) هو مجموعة من حزم Nix ووحدات NixOS لمكدس عقدة Zcash، نشرها [Cypherpunk](https://cypherpunk.com/) بموجب رخصة MIT. تُبنى كل حزمة من وسم أو التزام مثبت من المصدر الرئيسي، وتعمل كل خدمة كوحدة systemd معزولة. على NixOS، تصبح العقدة الكاملة (full node) مع مفهرس بجانبها بضعة أسطر من الإعداد بدلاً من بناء يدوي وحساب مستخدم وملف خدمة مكتوب يدوياً.

## الخلاصة

* يمنحك flake واحد `zebrad` وZakura وZaino وZinder وlightwalletd وlightwalletd-rs وZallet وZtreamer وzpay، مبنية من مصدر مثبت لـ `x86_64-linux` و`aarch64-linux` و`aarch64-darwin`.
* على NixOS، يعرّف `services.zcash.<service>.<name>` مثيلاً واحداً: وحدة systemd الخاصة به `<service>-<name>`، ودليل الحالة الخاص به `/var/lib/<service>-<name>`، ومستخدمه الخاص. يمكن لعقدة Mainnet وعقدة Testnet العمل جنباً إلى جنب.
* تحمل الوحدات النوع نفسه من عزل systemd الموجود في دليل [Hardened Zebra Full Node](/guides/hardened-zebrad)، والمكتوب مرة واحدة لكل خدمة. يبقى RPC على localhost مع مصادقة cookie، ولا يفتح `openFirewall` إلا منفذ الند للند.
* يمكن لمفهرس متابعة عقدة على المضيف نفسه: يبدأ بعد استجابة RPC الخاصة بالعقدة، ويقرأ cookie العقدة عبر systemd، لذلك يحتفظ الاثنان بمستخدمين منفصلين.
* توفر ذاكرة تخزين مؤقت ثنائية اختيارية ساعات من الترجمة. يعني استخدامها الثقة في CI الخاص بالمشروع. ومن دونها، يُبنى كل شيء من المصدر.

## ما الذي يحزمه

الإصدارات مثبتة على `main` اعتباراً من 18 نوفمبر 2026. يحدّثها المشروع عند صدور إصدارات المصدر الرئيسي (في 17 نوفمبر وحده: Zebra 7.1.0، وZakura 1.8.9، وZinder 0.16.4)، لذا تحقق من [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) لمعرفة التثبيتات الحالية.

| الحزمة | ماهيتها | المثبت | الملفات الثنائية |
| --- | --- | --- | --- |
| `zakura` | عقدة كاملة لـ [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`، `zakura-prune-state`، `zakura-rollback-state` |
| `zebra` | عقدة Zcash Foundation الخاصة بـ [Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | مفهرس Zingo Labs وخادم المحفظة الخفيفة ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | مفهرس alpha الخاص بـ Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`، `zinder-projector`، `zinder-query`، `zinder-compat-lightwalletd` |
| `ztreamer` | خادم محفظة خفيفة مع عقدة Zakura مضمنة | لقطة غير مستقرة (17 نوفمبر 2026) | `ztreamerd` |
| `lightwalletd` | خادم العميل الخفيف بلغة Go ([Lightwallet Nodes](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | خادم عميل خفيف لـ Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | محفظة RPC التي تستبدل محفظة zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | مُيسّر المدفوعات لـ x402 وMPP | لقطة غير مستقرة (21 يوليو 2026) | `zpay-runtime`، `zspend-runtime` |

لا توجد حزمة zcashd: فقد أُحيل zcashd إلى التقاعد (راجع [Full Nodes](/zcash-tech/full-nodes)).

## تجربة ملف ثنائي دون تثبيت

مع تثبيت Nix (مع تمكين flakes)، تعمل أي حزمة مباشرة من المستودع:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## تشغيل عقدة على NixOS

أضف flake كمدخل واستورد وحدته في flake نظامك:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

عقدة Mainnet لـ Zebra، مع RPC الخاص بها على localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

ينشئ هذا الوحدة `zebra-mainnet` مع حالتها في `/var/lib/zebra-mainnet`. يُكتب `settings` كملف TOML خاص بالعقدة، لذا يعمل فيه كل خيار من كتاب [Zebra](https://zebra.zfnd.org). يعمل Zakura بالطريقة نفسها تحت `services.zcash.zakura.<name>`. لإضافة عقدة Testnet بجانبها، أضف مثيلاً ثانياً باستخدام `settings.network.network = "Testnet"` ومنفذ RPC مختلف.

يوضح `sudo systemctl status zebra-mainnet` و`journalctl -u zebra-mainnet -f` ما تفعله العقدة.

## إضافة مفهرس للمحافظ الخفيفة

لا تخدم العقدة وحدها المحافظ الخفيفة (راجع [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). يمكن لـ Zaino متابعة العقدة أعلاه:

```nix
services.zcash.zaino.mainnet = {
  enable = true;
  node = "zebra-mainnet";   # the node's unit name
  settings = {
    grpc_settings.listen_address = "127.0.0.1:8137";
    validator_settings.validator_jsonrpc_listen_address = "127.0.0.1:8232";
  };
};
```

عند ضبط `node`، تبدأ وحدة Zaino حالما يستجيب RPC الخاص بالعقدة، وتُعاد تشغيلها عند إعادة تشغيل العقدة، وتُصادق باستخدام cookie RPC الخاص بالعقدة الذي يمرره systemd كبيانات اعتماد. لدى lightwalletd وlightwalletd-rs وحداتهما الخاصة (`services.zcash.lightwalletd.<name>`، `services.zcash.lightwalletd-rs.<name>`). لن تُبنى من دون شهادة ومفتاح TLS (`tls.certFile`، `tls.keyFile`). يوجد المفتاح `insecureNoTLS`، لكن وثائقه تحذر من أن المحافظ ترسل أنماط استعلام مفتاح العرض عبر ذلك الاتصال، لذا استخدمه فقط خلف وكيل عكسي ينهي TLS على المضيف نفسه، أو في اختبار.

توجد القائمة الكاملة للخيارات في [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## خيارات يجدر معرفتها

* **`services.zcash.binaryCache.enable`** يضيف `cypherpunktech.cachix.org` كبديل. من دونه، قد يستغرق Zebra وحده نصف ساعة أو أكثر للترجمة. تضيفه الوحدة عبر `nix.settings` لأن `nixConfig` الخاص بـ flake يُتجاهل بصمت للمستخدمين الذين لا يثق بهم Nix. وهو معطل افتراضياً، لذلك لا يضيف استيراد الوحدة أبداً جذر ثقة بمفرده.
* **`zakura.<name>.snapshot.enable`** يستعيد لقطة منشورة لحالة السلسلة بدلاً من المزامنة من التكوين. تثق العقدة المستعادة بهذه الطريقة في ناشر اللقطة للتاريخ الذي تحتويه؛ أما العقدة التي تتزامن من الشبكة فتتحقق منه. يوجد التنزيل بجانب الحالة قبل فك حزمه، لذا يحتاج القرص إلى مساحة لكليهما في الوقت نفسه.
* **`zakura.<name>.watchdog.enable`** يعيد تشغيل عقدة تعمل لكنها توقفت عن متابعة السلسلة. يستطلع نقطة نهاية الصحة `/ready`، لذا يجب ضبط `settings.health.listen_addr`، ولا يتصرف إلا بعد أن تصبح العقدة جاهزة مرة واحدة، لذلك لا تُعاد تشغيل عقدة تتزامن من التكوين في حلقة. يحدد `watchdog.stallAfter` (الافتراضي 1800 ثانية) مدة فشل `/ready` أولاً.
* **`services.zcash.zallet.acceptBetaRisk`** يجب ضبطه على `true` قبل أن تُبنى وحدة Zallet أصلاً. إن Zallet برنامج beta يحتفظ بمفاتيح الإنفاق، وينصح المصدر الرئيسي بعدم استخدامه لأموال كبيرة.
* **`user`**: يعمل كل مثيل افتراضياً كمستخدم systemd هو `DynamicUser`. اضبط مستخدماً ثابتاً فقط عندما تحتاج خدمة أخرى إلى قراءة ملفات المثيل.
* إذا عطلت مصادقة cookie بينما يستمع RPC على عنوان غير loopback، يحذر البناء من أن RPC غير مُصادَق عليه ويمكن الوصول إليه من الشبكة.

## ما الذي تغطيه الحماية

تشترك كل خدمة في كتلة حماية واحدة ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix))، مع تعليق يشرح كل سطر. باختصار: لا تستطيع الخدمة الكتابة إلا في دليل الحالة الخاص بها، ويكون `/home` و`/root` غير مرئيين، وتبدأ من دون قدرات ولا يمكنها اكتساب أي منها، وتكون إعدادات kernel ووحداته وسجلاته محظورة، ولا يمكنها فتح سوى مقابس IPv4 وIPv6. يُشغّل كل module أيضاً في اختبار VM ضمن CI.

## ما الذي تثق به

إن [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) الخاص بالمشروع مباشر على نحو غير مألوف في هذا الشأن، ويستحق القراءة قبل تشغيل عقدة منه:

* **مثبت، لا مُدقَّق.** تثبت كل حزمة وسماً أو التزاماً وبصمة شجرة مصدره، إضافة إلى بصمة تبعياته الموردة، لذلك يفشل البناء عند نقل وسم أو تغيير tarball بدلاً من بناء شيء آخر. لا تراجع الحزم البرمجية المصدرية الرئيسية.
* **تُفحَص وسوم المصدر الرئيسي الموقعة حيثما وجدت.** ينطبق هذا اليوم على Zinder وlightwalletd-rs؛ توقع المصادر الرئيسية الأخرى ملفات ثنائية أو لا توقع شيئاً، لذا يثبت التثبيت بالنسبة إليها أن المصدر لم يتغير بعد تثبيته، لا أنه أتى من المشرف.
* **تُدرج التبعيات المعروفة بوجود ثغرات فيها، ولا تُرقَّع.** تعرض عمليات `cargo-audit` و`govulncheck` اليومية الإرشادات في ملف القفل الخاص بكل مصدر رئيسي. توجد المقبولة منها، مع الأسباب وتواريخ المراجعة، في [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **لا تُشغَّل مجموعات اختبارات المصدر الرئيسي** (فهي تحتاج إلى أنداد مباشرين وحالة السلسلة). يُشغَّل كل ملف ثنائي مرة واحدة، وتُشغَّل كل وحدة في VM.
* **تقدم ذاكرة التخزين المؤقت الثنائية ما بناه CI.** لا يستطيع الكتابة إليها إلا CI عند الدفع إلى `main`؛ ولا تستطيع طلبات السحب والفروع ذلك. ليس بالضرورة أن يكون الملف الثنائي المخزن مؤقتاً قد اجتاز اختبار smoke. للتحقق من أحدها دون الثقة في الذاكرة المؤقتة، أعد بناءه محلياً (`nix build --rebuild`) وقارن.
* **مكان الإبلاغ.** تُبلَّغ مشكلة الحزم عبر security advisory في مستودع zcash.nix. أما ثغرة في Zebra أو Zallet أو Zaino أو مشروع آخر محزم فتُبلَّغ إلى المصدر الرئيسي، لا إلى zcash.nix.

## أخطاء شائعة

* **توقع أن يفعّل `nixConfig` الذاكرة المؤقتة.** بالنسبة إلى مستخدم Nix غير موثوق به، يُتجاهل `--accept-flake-config` بصمت، وتكون أول علامة هي ترجمة طويلة جداً. استخدم `services.zcash.binaryCache.enable` (أو `nix.settings` الخاص بك) بدلاً من ذلك.
* **تشغيل عقدة فقط وتوقع اتصال المحافظ الخفيفة.** أضف Zaino، أو محول lightwalletd الخاص بـ Zinder، أو lightwalletd بجانبها.
* **كشف RPC لإصلاح مشكلة اتصال.** أبق RPC على `127.0.0.1` وشغّل المفهرسات على المضيف نفسه مع ضبط `node`. لا يفتح `openFirewall` منفذ RPC عمداً أبداً.
* **تشغيل المراقب دون عنوان صحة.** تتوقف الوحدة مع خطأ حتى يتم ضبط `settings.health.listen_addr`.
* **اعتبار إصدار مثبت توصية.** إن Zinder هو alpha، وZallet هو beta، وZtreamer لقطة غير منشورة. يجعلها التثبيت قابلة لإعادة الإنتاج، لا مستقرة.

## صفحات ذات صلة

* [Full Nodes](/zcash-tech/full-nodes) - ما تفعله العقدة الكاملة، والتنفيذات الموجودة
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - النوع نفسه من عزل systemd، مُعد يدوياً على Ubuntu
* [Zakura Node](/zcash-tech/zakura-node) - تنفيذ العقدة الثاني، المتشعب من Zebra
* [Zaino](/zcash-tech/zaino) و[Zinder](/zcash-tech/zinder) - المفهرسات التي يستطيع zcash.nix تشغيلها بجانب عقدة
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - الخوادم التي تستعلم منها المحافظ الخفيفة
* [Migration Guide: zcashd to zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - الانتقال من zcashd المُحال إلى التقاعد

## أين يمكنني معرفة المزيد؟

* [zcash.nix على GitHub](https://github.com/cypherpunktech/zcash.nix) - README وCONTRIBUTING وSECURITY
* [جميع خيارات NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [دليل NixOS: flakes والوحدات](https://nixos.org/manual/nixos/stable/)
