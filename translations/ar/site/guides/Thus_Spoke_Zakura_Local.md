<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Thus Spoke Zakura (THS) — تطوير Regtest محليًا

Thus Spoke Zakura (`ths`) هي بيئة **Regtest** مؤقتة من Zcash تشغّل Zakura وlightwalletd ولوحة معلومات مرتبطة بمحفظة. وهي أسرع طريقة لاختبار المحافظ والتطبيقات وسلوك البروتوكول (بما في ذلك NU7) على جهازك.

يجعل **v0.5.0** (25 November 2026) بيئة التشغيل الأصلية هي الافتراضية، ويضيف عناصر تحكم مرنة في التعدين وارتفاع تفعيل قابلًا للضبط لـ NU7، وأدوات CLI جديدة، وتكامل اختبارات Node.js.

> **تحذير**: Regtest للاختبار فقط. عملات الاختبار بلا قيمة، ومفاتيح التطوير عامة. لا ترسل أبدًا أموالًا حقيقية إلى عنوان تنشئه هذه البيئة.

---

## بدء سريع

على macOS 12+ أو Linux مع glibc 2.35+ (Intel أو ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

قد يستغرق بدء التشغيل بضع دقائق. عندما تطبع `ths` أن النسخة جاهزة، تفتح لوحة المعلومات. أبقِ الطرفية مفتوحة أثناء استخدامها.

يبدأ الحساب 1 برصيد 5 من Ironwood ZEC. استخدم لوحة المعلومات أو CLI لتمويل حسابات أخرى وإرسال المدفوعات.

---

## عناصر التحكم في التعدين

يضيف v0.5.0 عدة طرق للتحكم في إنتاج الكتل:

| الوضع | الأمر | حالة الاستخدام |
|------|---------|----------|
| يدوي | افتراضي أو `--no-auto-mine` | تحكم دقيق في توقيت إنتاج الكتل |
| فاصل زمني ثابت | `ths start --block-time <SECONDS>` | محاكاة أوقات ثابتة للكتل |
| تشغيل عند ظهور معاملة في مجمع المعاملات | `ths start --mine-on-mempool` | التعدين فور ظهور معاملة |
| تعطيل التعدين التلقائي | `--no-auto-mine` | تحكم يدوي كامل |

مثال على فاصل زمني للكتل مدته 10 ثوانٍ:

```bash
ths start --block-time 10
```

---

## تفعيل NU7 القابل للضبط

يمكنك اختيار ارتفاع الكتلة الذي يُفعّل عنده NU7:

```bash
ths start --nu7-height 100
```

يظهر الارتفاع المختار في صفحة الشبكة بلوحة المعلومات. يفيد ذلك في اختبار سلوك المحفظة والبروتوكول قبل تفعيل NU7 وبعده على سلسلة خاصة.

---

## الاستعلام عبر RPC

استعلم مباشرةً من عقدة Zakura:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

يطبع `ths endpoints --json` (أو `--env`) عناوين API المحلي وRPC الخاص بـ Zakura وlightwalletd للنسخة قيد التشغيل.

---

## أوامر CLI مفيدة أخرى

- `ths completions` — إنشاء إكمالات للأوامر في الصدفة
- `ths wallet send --to-address <ADDRESS>` — الإرسال إلى عنوان خارجي
- `ths wallet quote` — الحصول على عرض سعر للدفع
- `ths reorg --depth 3` / `ths rollback --depth 3` — اختبار إعادة تنظيم السلسلة

---

## اختبار Node.js

تتيح حزمة `@zcashlabs/thsjs` (المتاحة من المصدر) بدء شبكات THS معزولة وإيقافها من اختبارات Node.js. وهذا مفيد لاختبارات التكامل المؤتمتة التي تحتاج إلى سلسلة Regtest نظيفة.

راجع المستودع لمعرفة تفاصيل الاستخدام: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## بديل Docker

بيئة التشغيل الأصلية هي الافتراضية في v0.5.0. لاستخدام Docker بدلًا منها:

```bash
ths start --docker
```

---

## مواضيع ذات صلة

- [Zakura عقدة](/zcash-tech/zakura-node)
- [Thus Spoke Zakura على Akash](/guides/thus-spoke-zakura-akash) (النشر السحابي)
- [Zcash واجهة RPC للعقدة والفهرسة](/guides/zcash-node-rpc-and-indexing)
- الكتاب والوثائق الرسمية: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- الموقع الإلكتروني: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
