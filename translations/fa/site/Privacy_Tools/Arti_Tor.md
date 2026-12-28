# Arti: کلاینت Tor در Rust

Arti بازنویسی پروژهٔ Tor از کلاینت Tor در Rust است. این کلاینت ماژولار، قابل‌جاسازی و آمادهٔ استفاده در محیط عملیاتی طراحی شده است؛ با همان پروتکل‌های ناشناس‌سازی پیاده‌سازی C و ایمنی حافظه‌ای که زبان فراهم می‌کند.

> **وضعیت.** آخرین نسخه، طبق اطلاعیهٔ پروژهٔ [Tor](https://blog.torproject.org/arti_2_6_0_released/)‏، Arti 2.6.0 (1 سپتامبر 2026) است. کنترل ازدحام و رمزنگاری Counter Galois Onion اکنون همیشه فعال‌اند. اجرای Arti به‌عنوان **رله** هنوز در دست توسعه است؛ بنابراین در حال حاضر فقط یک کلاینت است. **هیچ فایل باینری رسمی و ازپیش‌ساخته‌ای وجود ندارد**: باید آن را از کد منبع بسازید، همان‌طور که در ادامه آمده است.

## نصب و اجرای Arti به‌عنوان پراکسی SOCKS

<PointList>

<PointItem n="1" title="نصب Rust">

یک زنجیره‌ابزار Rust قابل‌استفاده را از وب‌سایت [Rust](https://www.rust-lang.org/) نصب کنید (در Windows‏، از [rustup](https://rustup.rs/) و Visual Studio Build Tools استفاده کنید)‏، سپس آن را بررسی کنید:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="کلون‌کردن مخزن Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="ساخت فایل باینری">

```sh
cargo build -p arti --release
```

فایل باینری در `target/release/arti` ساخته می‌شود.

</PointItem>

<PointItem n="4" title="راه‌اندازی پراکسی SOCKS">

```sh
./target/release/arti proxy -p 9150
```

این کار Arti را به‌عنوان پراکسی SOCKS5 روی درگاه 9150 راه‌اندازی می‌کند؛ همان درگاهی که مرورگر Tor استفاده می‌کند.

</PointItem>

<PointItem n="5" title="هدایت برنامه‌ها به پراکسی">

در تنظیمات پراکسی مرورگر یا برنامهٔ دیگر، پراکسی SOCKS5 را روی `localhost:9150` تنظیم کنید. سپس ترافیک آن برنامه از شبکهٔ Tor عبور می‌کند.

</PointItem>

</PointList>

## اجزای کار

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

برنامه از طریق SOCKS5 با Arti ارتباط برقرار می‌کند و Arti با شبکهٔ Tor ارتباط می‌گیرد؛ بنابراین ترافیک شما هنگام خروج ناشناس‌سازی می‌شود.

## مشارکت

کد در مخزن [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti) قرار دارد. کدبیس همچنان در حال تغییر است؛ بنابراین با اضافه‌شدن قابلیت‌ها، انتظار بازآرایی کد را داشته باشید.

1. در GitLab از مخزن فورک بگیرید (به حساب کاربری نیاز دارید).
2. فورک خود را به‌عنوان یک ریموت اضافه کنید و `_name_` را با نام کاربری GitLab خود جایگزین کنید:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. از فورک خود در `https://gitlab.torproject.org/_name_/arti/-/merge_requests` یک درخواست ادغام باز کنید.

در طول بازبینی، به‌جای بازپایه‌گذاری و ادغام کامیت‌ها، کامیت‌های جدید اضافه کنید؛ در صورت نیاز از کامیت‌های `fixup!` یا `squash!` استفاده کنید تا بعداً بتوان آن‌ها را به‌طور خودکار ادغام کرد.
