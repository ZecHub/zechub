# Arti: کلاینت Tor در Rust

Arti بازنویسی پروژهٔ Tor از کلاینت Tor در Rust است. این کلاینت طوری طراحی شده که ماژولار، قابل‌جاسازی و آمادهٔ استفاده در محیط عملیاتی باشد، از همان پروتکل‌های ناشناس‌سازی نسخهٔ C استفاده کند و از ایمنی حافظه‌ای که زبان فراهم می‌کند بهره ببرد.

> **وضعیت.** آخرین نسخه Arti 2.6.0 است (1 سپتامبر 2026)، طبق اعلامیهٔ پروژهٔ [Tor](https://blog.torproject.org/arti_2_6_0_released/). کنترل ازدحام و رمزنگاری Counter Galois Onion اکنون همیشه فعال‌اند. اجرای Arti به‌عنوان **رله** همچنان در دست توسعه است؛ بنابراین، در حال حاضر فقط می‌توان از آن به‌عنوان کلاینت استفاده کرد. **هیچ فایل باینری ازپیش‌ساختهٔ رسمی‌ای وجود ندارد**: باید آن را از کد منبع بسازید، همان‌طور که در ادامه آمده است.

## نصب و اجرای Arti به‌عنوان پراکسی SOCKS

<PointList>

<PointItem n="1" title="Install Rust">

یک زنجیره‌ابزار Rust آمادهٔ کار را از وب‌سایت [Rust](https://www.rust-lang.org/) نصب کنید (در Windows، از [rustup](https://rustup.rs/) و Visual Studio Build Tools استفاده کنید)، سپس آن را بررسی کنید:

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

فایل باینری در `target/release/arti` ایجاد می‌شود.

</PointItem>

<PointItem n="4" title="Start the SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

این دستور Arti را به‌عنوان پراکسی SOCKS5 روی درگاه 9150 راه‌اندازی می‌کند؛ همان درگاهی که مرورگر Tor استفاده می‌کند.

</PointItem>

<PointItem n="5" title="Point your applications at it">

در تنظیمات پراکسی مرورگر یا برنامهٔ دیگری که استفاده می‌کنید، پراکسی SOCKS5 را روی `localhost:9150` تنظیم کنید. سپس ترافیک آن برنامه از شبکهٔ Tor عبور می‌کند.

</PointItem>

</PointList>

## نحوهٔ کارکرد اجزا در کنار هم

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

برنامه از طریق SOCKS5 با Arti ارتباط برقرار می‌کند و Arti با شبکهٔ Tor ارتباط برقرار می‌کند؛ بنابراین، ترافیک شما هنگام خروج ناشناس‌سازی می‌شود.

## مشارکت

کد در مخزن [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti) قرار دارد. پایگاه کد همچنان در حال تغییر است؛ بنابراین، با اضافه‌شدن قابلیت‌ها، انتظار بازآرایی کد را داشته باشید.

1. در GitLab از مخزن انشعاب بگیرید (برای این کار به یک حساب کاربری نیاز دارید).
2. انشعاب خود را به‌عنوان یک مخزن راه‌دور اضافه کنید و `_name_` را با نام کاربری GitLab خود جایگزین کنید:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. از انشعاب خود در `https://gitlab.torproject.org/_name_/arti/-/merge_requests` یک درخواست ادغام باز کنید.

در فرایند بازبینی، به‌جای بازپایه‌گذاری و ادغام کامیت‌ها، کامیت‌های جدید اضافه کنید؛ در صورت نیاز از کامیت‌های `fixup!` یا `squash!` استفاده کنید تا بعداً بتوان آن‌ها را به‌طور خودکار ادغام کرد.
