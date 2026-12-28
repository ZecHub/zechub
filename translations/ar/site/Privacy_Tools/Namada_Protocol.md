[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# بروتوكول Namada

Namada هي سلسلة كتل (blockchain) من الطبقة 1 (Layer 1)، تعتمد على إثبات الحصة (proof-of-stake)، ومصممة للخصوصية (privacy) عبر السلاسل (interchain)، بصرف النظر عن نوع الأصل. يمكن نقل أي أصل يصل إلى Namada، سواء أكان قابلا للاستبدال أم لا، عبر مجمّع محمي (shielded pool) مشترك واحد يستخدم نسخة محسّنة من تصميم Sapling الخاص بـ Zcash.

> **الحالة.** أُطلقت الشبكة الرئيسية (mainnet) لـ Namada في ديسمبر 2024. بدأ التحالف مع Zcash، الموصوف أدناه، بوصفه مقترحا في عام 2023. ظل الإنزال الجوي المحمي لـ ZEC–NAM قيد التحديد في نقاشات منتدى مجتمع Zcash في عامي 2025 و2026، ولم يُؤكَّد تشغيل جسر Zcash–Namada. تحقّق من [المنتدى](https://forum.zcashcommunity.com) و[namada.net](https://namada.net/blog) قبل الاعتماد على أيٍّ منهما.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Wg_WtPdBig0"
    title="Zcash Explained: Namada-Zcash Strategic Alliance"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## كيف تعمل الخصوصية

يستخدم Namada **المجمّع المحمي متعدد الأصول (MASP)**، وهو نسخة محسّنة من دائرة Sapling الخاصة بـ Zcash. تتشارك جميع الأصول المدعومة، بما فيها الرموز غير القابلة للاستبدال (NFTs) المرتبطة بـ ETH عبر جسر، وATOM وNAM، مجموعة محمية واحدة، لذا يبدو التحويل المحمي متماثلا مهما كان الأصل المنقول.

![Shielded Assets Transaction Diagram](/content-images/image-1-512c639d56.webp)

- **مجموعة واحدة مشتركة.** لا تتوزع الخصوصية بين الأصول. يحصل الرمز ذو حجم التداول المنخفض على مستوى الحماية نفسه الذي يحصل عليه الرمز النشط، وتُحسّن زيادة عدد المستخدمين المجموعة لصالح الجميع.
- **zk-SNARKs لجميع الرموز.** تنقل Namada الرموز الخاصة وغير الخاصة، القابلة للاستبدال وغير القابلة للاستبدال، عبر معاملات (transactions) خاصة باستخدام zk-SNARKs، مثلما تفعل Zcash مع ZEC.
- **مكافآت المجموعة المحمية.** تتضمن دائرة MASP المحدّثة دائرة تحويل تكافئ من يحتفظون بأصول محمية. وتتعامل Namada مع المجموعة المحمية على أنها منفعة عامة غير حصرية ولا تنتقص قيمة استخدامها بازدياد المستخدمين، وتدفع المكافآت مقابل الخصوصية بوصفها منفعة عامة.

اقرأ المزيد في [مقدمة Namada إلى البروتوكول](https://namada.net/blog/what-is-namada).

## الاتصال بسلاسل أخرى

- **IBC.** يتصل Namada بأي سلسلة ذات نهائية سريعة تدعم بروتوكول الاتصال بين سلاسل الكتل.
- **جسر Ethereum.** يُعد الجسر ثنائي الاتجاه الذي لا يتطلب الثقة جزءا من البروتوكول نفسه، وليس نظاما منفصلا. يشغّله مدقّقو Namada بالتوازي مع البرمجيات الأساسية، ويعملون كمرحّلين للتحويلات الواردة إلى Namada. أما التحويلات إلى Ethereum فتستخدم مرحّلين خارجيين، لا تقع على عاتقهم أي مسؤولية عن التحقق من الجسر أو تأمينه.
- **السلامة.** يفرض الجسر ضوابط على التدفقات في كل اتصال، وتُعامل التحويلات المعيبة إلى Ethereum على أنها مخالفة قد تؤدي إلى خفض الحصة.

![Ethereum Bridge Diagram](/content-images/image-0fd8f754ba.webp)

## السرعة والرسوم

يجمع Namada بين توليد الإثباتات بسرعة وإجماع (consensus) حديث متحمّل للأخطاء البيزنطية (BFT). تجعل الإثباتات الأقل كلفة التحقق من التحويلات المحمية سريعا، ويوفر إجماع BFT النهائية: فبمجرد تأكيد معاملة (transaction)، تصبح غير قابلة للعكس، ما يزيل مخاطر الإنفاق المزدوج أو التراجع. ويقول المشروع إن ذلك يوفر رسوما (fees) منخفضة وتأكيدات سريعة.

## Namada وZcash

في [طلب التعليقات (RFC) بشأن تحالف استراتيجي](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash)، اقترح فريق Namada ثلاثة أمور تجمع بين الأصلين والسلسلتين والمجتمعين:

1. **مجمّع منح** لتمويل المشاريع التي تعود بالنفع على كل من Zcash وNamada.
2. **إنزال جوي لرموز NAM** إلى حاملي ZEC.
3. **جسر يقلل الاعتماد على الثقة** بين Zcash وNamada. ويمكن لحاملي ZEC (Zolders) عندئذ استخدام ZEC على Namada، والوصول من خلالها إلى منظومتي Cosmos وEthereum الأوسع.

![Namada-Zcash Strategic Alliance Diagram](/content-images/image-2-68804c60f3.webp)

يتواصل النقاش في [Zcash منتدى المجتمع](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372).

## الروابط

- [Namada الموقع الإلكتروني](https://namada.net/)
- [Namada المدونة](https://namada.net/blog)
- [Namada الوثائق](https://docs.namada.net/)
- [الفيديو الرسمي: التحالف الاستراتيجي بين Namada وZcash](https://www.youtube.com/watch?v=Wg_WtPdBig0)
