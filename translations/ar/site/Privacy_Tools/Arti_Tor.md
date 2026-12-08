# Arti: عميل Tor في Rust

Arti هو إعادة كتابة مشروع Tor لعميل Tor في Rust. صُمّم ليكون معياريًا وقابلًا للتضمين وجاهزًا للاستخدام في الإنتاج، مع بروتوكولات إخفاء الهوية نفسها الموجودة في التنفيذ بلغة C، والاستفادة من أمان الذاكرة الذي توفره اللغة.

> **الحالة.** أحدث إصدار هو Arti 2.6.0 (1 سبتمبر 2026)، وفقًا لإعلان مشروع [Tor](https://blog.torproject.org/arti_2_6_0_released/). أصبح التحكم في الازدحام وتشفير (encryption) Counter Galois Onion مفعّلين دائمًا الآن. لا يزال تشغيل Arti كـ **مرحّل** قيد التطوير، لذا فهو اليوم عميل فقط. **لا توجد ملفات ثنائية رسمية جاهزة مسبقًا**: عليك بناؤه من المصدر، كما هو موضح أدناه.

## تثبيت Arti وتشغيله كوكيل SOCKS

<PointList>

<PointItem n="1" title="Install Rust">

ثبّت سلسلة أدوات Rust صالحة للعمل من موقع [Rust](https://www.rust-lang.org/) (على Windows، استخدم [rustup](https://rustup.rs/) وأدوات إنشاء Visual Studio)، ثم تحقّق من عملها:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Clone the Arti repository">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Build the binary">

```sh
cargo build -p arti --release
```

يُنشأ الملف الثنائي في `target/release/arti`.

</PointItem>

<PointItem n="4" title="Start the SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

يبدأ هذا تشغيل Arti كوكيل SOCKS5 على المنفذ 9150، وهو المنفذ نفسه الذي يستخدمه متصفح Tor.

</PointItem>

<PointItem n="5" title="Point your applications at it">

في إعدادات الوكيل في متصفحك أو أي تطبيق آخر، اضبط وكيل SOCKS5 على `localhost:9150`. بعد ذلك، تمر حركة مرور ذلك التطبيق عبر شبكة Tor.

</PointItem>

</PointList>

## كيف يعمل معًا

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

يتصل التطبيق بـ Arti عبر SOCKS5، ويتصل Arti بشبكة Tor، وهكذا تُخفى هوية حركة مرورك أثناء خروجها.

## ساهم

يوجد الكود في مستودع [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). لا تزال قاعدة الكود تتغير، لذا توقّع إعادة هيكلتها مع إضافة الميزات.

1. أنشئ نسخة متفرعة من المستودع على GitLab (تحتاج إلى حساب).
2. أضف نسختك المتفرعة كمستودع بعيد، واستبدل `_name_` باسم المستخدم الخاص بك على GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. افتح طلب دمج من نسختك المتفرعة على `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

أثناء المراجعة، أضف التزامات جديدة بدلًا من إعادة الأساس ودمج الالتزامات؛ واستخدم التزامات `fixup!` أو `squash!` عند الحاجة، كي يتسنى دمجها تلقائيًا لاحقًا.
