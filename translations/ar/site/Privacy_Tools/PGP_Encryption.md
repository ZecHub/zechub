<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) حزمة برمجية للتشفير توفر اتصالات آمنة عبر قنوات غير آمنة. يستخدم PGP مزيجًا من التشفير (encryption) والتواقيع الرقمية لضمان ألا يقرأ الرسالة إلا المستلم المقصود، وأن يكون المرسل هو فعلًا من يدّعي أنه.

> **اعرف حدودها.** يشفر PGP متن الرسالة وأي مرفقات. لكنه لا يخفي هوية المرسل أو المستلم، ولا سطر الموضوع، ولا يوفر السرية المستقبلية: فأي شخص يحصل لاحقًا على مفتاحك الخاص يمكنه قراءة الرسائل القديمة المحفوظة على القرص. للمحادثات المباشرة، راجع [تطبيقات المراسلة الآمنة](/privacy-tools/secure-messengers).

## الأدوات

| الأداة | المنصة | ملاحظات |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux، macOS، Windows | التطبيق المرجعي المجاني والمفتوح المصدر. يأتي مع [Gpg4win](https://www.gpg4win.org/) على Windows، ومع [GPG Suite](https://gpgtools.org/) على macOS. |
| [Thunderbird](https://www.thunderbird.net/) | Windows، macOS، Linux | دعم OpenPGP مدمج منذ الإصدار 78، لذلك لا تحتاج إلى برامج إضافية. |
| [Mailvelope](https://mailvelope.com/) | Chrome، Edge، Firefox | إضافة مجانية ومفتوحة المصدر للمتصفح، تضيف PGP إلى بريد الويب مثل Gmail. |

تجد خيارات أخرى في [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## أنشئ مفاتيحك

يعمل PGP باستخدام زوج من المفاتيح: **مفتاح عام** تشاركه، و**مفتاح خاص** تحتفظ به سرًا.

<PointList>

<PointItem n="1" title="Open your PGP software">

استخدم إحدى الأدوات (tools) أعلاه.

</PointItem>

<PointItem n="2" title="Create a new key">

انقر على **Generate Key** وأدخل اسمك وعنوان بريدك الإلكتروني.

</PointItem>

<PointItem n="3" title="Choose the key type">

اقبل الخيار الافتراضي الحديث (Curve25519) إذا كان برنامجك يتيحه. وإذا اخترت RSA، فاستخدم 3072 بت على الأقل؛ و4096 بت خيار شائع. المفتاح الأطول أقوى، لكن ذلك صحيح إلى حد معين فقط.

</PointItem>

<PointItem n="4" title="Protect it with a passphrase">

انقر على **Generate**. تشفر عبارة المرور التي تحددها مفتاحك الخاص على القرص، لذا اجعلها طويلة وفريدة.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## استخدم PGP للبريد الإلكتروني

لإرسال رسالة إلى شخص ما، تحتاج إلى **مفتاحه العام**. يستخدمه برنامج PGP لتشفير الرسالة، فتكون غير مقروءة لأي شخص لا يملك **المفتاح الخاص** للمستلم. ويفك المستلم تشفيرها باستخدام مفتاحه الخاص.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### شفّر رسالة بريد إلكتروني

1. افتح برنامج PGP والرسالة التي تريد تشفيرها.
2. اختر المفتاح العام للمستلم.
3. انقر على **Encrypt**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### فك تشفير رسالة بريد إلكتروني

1. افتح برنامج PGP ورسالة البريد الإلكتروني المشفرة.
2. انقر على **Decrypt**.
3. أدخل عبارة المرور. يبقى مفتاحك الخاص في حلقة مفاتيحك؛ ولا تلصقه في أي مكان.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## أفضل الممارسات

- **حافظ على أمان مفتاحك الخاص.** فهو أهم جزء في زوج المفاتيح. ويمكن لأي شخص يحصل عليه قراءة كل رسالة مشفرة بمفتاحك العام.
- **احمه بعبارة مرور قوية.** فهي ما يمنع أي شخص ينسخ ملف مفتاحك من استخدامه.
- **شارك مفتاحك العام مع أشخاص تثق بهم**، مباشرة أو عبر خادم مفاتيح PGP، وتحقق من بصمته مع مالكه عبر قناة أخرى قبل الاعتماد عليه.
- **أنشئ شهادة إبطال** عند إنشاء المفتاح، وخزنها دون اتصال بالإنترنت، لتتمكن من إيقاف استخدام المفتاح إذا فُقد أو سُرق.
- **احرص على تحديث برنامجك.** تعالج التحديثات الأخطاء والمشكلات الأمنية.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## أين يظهر PGP في Zcash

يُستخدم PGP أيضًا لتوقيع بعض إصدارات البرامج الخاصة بـ Zcash. يوضح [دليل التحقق](/guides/verifying-zcash-releases) كيفية التحقق من توقيع GPG قبل تشغيل ملف تم تنزيله.
