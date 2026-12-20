# Arti: عميل Tor في Rust

Arti هو إعادة كتابة مشروع Tor لعميل Tor في Rust. صُمم ليكون معياريًا وقابلًا للتضمين وجاهزًا للإنتاج، مع بروتوكولات إخفاء الهوية نفسها الموجودة في تطبيق C، والاستفادة من أمان الذاكرة الذي توفره اللغة.

> **الحالة.** أحدث إصدار هو Arti 2.6.0 (1 سبتمبر 2026)، وفقًا لإعلان مشروع [Tor](https://blog.torproject.org/arti_2_6_0_released/). أصبح التحكم في الازدحام وتشفير Counter Galois Onion مفعّلين دائمًا الآن. لا يزال تشغيل Arti بوصفه **مرحّلًا** قيد التطوير، لذا فهو اليوم عميل فقط. لا توجد **ملفات تنفيذية رسمية مبنية مسبقًا**: عليك بناؤه من المصدر كما هو موضح أدناه.

## تثبيت Arti وتشغيله كوكيل SOCKS

<PointList>

<PointItem n="1" title="تثبيت Rust">

ثبّت سلسلة أدوات Rust صالحة من موقع [Rust](https://www.rust-lang.org/) (على Windows، استخدم [rustup](https://rustup.rs/) وأدوات بناء Visual Studio)، ثم تحقق منها:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="استنساخ مستودع Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="بناء الملف التنفيذي">

```sh
cargo build -p arti --release
```

يُنشأ الملف التنفيذي في `target/release/arti`.

</PointItem>

<PointItem n="4" title="بدء وكيل SOCKS">

```sh
./target/release/arti proxy -p 9150
```

يبدأ هذا تشغيل Arti كوكيل SOCKS5 على المنفذ 9150، وهو المنفذ نفسه الذي يستخدمه متصفح Tor.

</PointItem>

<PointItem n="5" title="توجيه تطبيقاتك إليه">

في إعدادات الوكيل بمتصفحك أو تطبيقك الآخر، عيّن وكيل SOCKS5 إلى `localhost:9150`. سيمر بعد ذلك اتصال هذا التطبيق عبر شبكة Tor.

</PointItem>

</PointList>

## كيف يعمل

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

يتصل التطبيق بـ Arti عبر SOCKS5، ويتصل Arti بشبكة Tor، وبذلك تُخفى هوية اتصالك أثناء خروجه.

## المساهمة

يوجد الكود في مستودع [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). لا تزال قاعدة الكود تتغير، لذا توقّع إعادة هيكلة مع إضافة الميزات.

1. أنشئ تفرعًا للمستودع على GitLab (تحتاج إلى حساب).
2. أضف تفرعك كمستودع بعيد، واستبدل `_name_` باسم المستخدم الخاص بك على GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. افتح طلب دمج من تفرعك على `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

أثناء المراجعة، أضف التزامات جديدة بدلًا من إعادة تأسيس الفروع ودمج الالتزامات؛ استخدم التزامات `fixup!` أو `squash!` عند الحاجة لكي تُدمج تلقائيًا لاحقًا.
