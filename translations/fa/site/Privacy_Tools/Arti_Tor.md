# Arti: کلاینت Tor در Rust

Arti بازنویسی کلاینت Tor در Rust توسط پروژه Tor است. این کلاینت به‌گونه‌ای طراحی شده است که ماژولار، قابل‌جاسازی و آمادهٔ استفاده در محیط عملیاتی باشد، با همان پروتکل‌های ناشناس‌سازیِ پیاده‌سازی C و ایمنی حافظه‌ای که زبان فراهم می‌کند.

> **وضعیت.** آخرین نسخهٔ منتشرشده، Arti 2.6.0 است (1 سپتامبر 2026)‏، طبق اعلامیهٔ پروژهٔ [Tor](https://blog.torproject.org/arti_2_6_0_released/). کنترل ازدحام و رمزنگاری Counter Galois Onion اکنون همیشه فعال هستند. اجرای Arti به‌عنوان **رله** همچنان در دست توسعه است؛ بنابراین در حال حاضر فقط کلاینت است. **هیچ فایل دودوییِ ازپیش‌ساختهٔ رسمی‌ای وجود ندارد**: باید آن را از کد منبع بسازید، همان‌طور که در ادامه آمده است.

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

<PointItem n="3" title="ساخت فایل دودویی">

```sh
cargo build -p arti --release
```

فایل دودویی در `target/release/arti` ساخته می‌شود.

</PointItem>

<PointItem n="4" title="راه‌اندازی پراکسی SOCKS">

```sh
./target/release/arti proxy -p 9150
```

این دستور Arti را به‌عنوان پراکسی SOCKS5 روی درگاه 9150 راه‌اندازی می‌کند؛ همان درگاهی که مرورگر Tor استفاده می‌کند.

</PointItem>

<PointItem n="5" title="تنظیم برنامه‌ها برای استفاده از آن">

در تنظیمات پراکسی مرورگر یا برنامهٔ دیگری که استفاده می‌کنید، پراکسی SOCKS5 را روی `localhost:9150` تنظیم کنید. سپس ترافیک آن برنامه از شبکهٔ Tor عبور می‌کند.

</PointItem>

</PointList>

## نحوهٔ کارکرد

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

برنامه از طریق SOCKS5 با Arti ارتباط برقرار می‌کند و Arti با شبکهٔ Tor ارتباط دارد؛ بنابراین ترافیک شما هنگام خروج ناشناس می‌شود.

## مشارکت

کد در مخزن [Arti GitLab قرار دارد](https://gitlab.torproject.org/tpo/core/arti). پایگاه کد هنوز در حال تغییر است، پس با اضافه‌شدن قابلیت‌ها، انتظار بازآرایی کد را داشته باشید.

1. مخزن را در GitLab فورک کنید (برای این کار به حساب کاربری نیاز دارید).
2. فورک خود را به‌عنوان یک ریموت اضافه کنید و `_name_` را با نام کاربری GitLab خود جایگزین کنید:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. از فورک خود در `https://gitlab.torproject.org/_name_/arti/-/merge_requests` یک درخواست ادغام باز کنید.

در جریان بازبینی، به‌جای بازپایه‌گذاری و ادغام کامیت‌ها، کامیت‌های جدید اضافه کنید؛ در صورت نیاز از کامیت‌های `fixup!` یا `squash!` استفاده کنید تا بعداً بتوان آن‌ها را به‌طور خودکار ادغام کرد.
