[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Namada پروتکل

Namada یک بلاک‌چین لایه 1 مبتنی بر اثبات سهام است که برای حریم خصوصی بین‌زنجیره‌ای و مستقل از دارایی ساخته شده است. هر دارایی که به Namada برسد، چه قابل‌تعویض باشد و چه نباشد، می‌تواند از یک استخر محافظت‌شده مشترک عبور کند که از نسخه‌ای ارتقایافته از طراحی Sapling Zcash استفاده می‌کند.

> **وضعیت.** شبکه اصلی Namada در دسامبر 2024 راه‌اندازی شد. اتحاد با Zcash که در ادامه شرح داده شده، با پیشنهادی در سال 2023 آغاز شد. ایردراپ محافظت‌شده ZEC–NAM هنوز در رشته‌های انجمن کامیونیتی Zcash در سال‌های 2025 و 2026 در دست مشخص‌شدن بود و فعال‌بودن پل Zcash–Namada تأیید نشده است. پیش از اتکا به هرکدام، [انجمن](https://forum.zcashcommunity.com) و [namada.net](https://namada.net/blog) را بررسی کنید.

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

## حریم خصوصی آن چگونه کار می‌کند

Namada از **استخر محافظت‌شده چنددارایی (MASP)** استفاده می‌کند؛ نسخه‌ای ارتقایافته از مدار Sapling Zcash. همه دارایی‌های پشتیبانی‌شده، از جمله NFTهای پل‌خورده از ETH‏، ATOM و NAM‏، در یک مجموعه محافظت‌شده مشترک قرار می‌گیرند؛ بنابراین یک انتقال محافظت‌شده، فارغ از دارایی‌ای که جابه‌جا می‌کند، همیشه یکسان به نظر می‌رسد.

![Shielded Assets Transaction Diagram](/content-images/image-1-512c639d56.webp)

- **یک مجموعه مشترک.** حریم خصوصی میان دارایی‌ها تقسیم نمی‌شود. یک توکن با حجم کم از همان محافظتی برخوردار است که یک توکن پرکاربرد دارد و کاربران بیشتر، این مجموعه را برای همه بهتر می‌کنند.
- **zk-SNARKs برای همه توکن‌ها.** Namada توکن‌های بومی و غیربومی، قابل‌تعویض و غیرقابل‌تعویض را با zk-SNARKs به‌صورت خصوصی منتقل می‌کند؛ همان‌طور که Zcash این کار را برای ZEC انجام می‌دهد.
- **پاداش‌های مجموعه محافظت‌شده.** مدار MASP به‌روزشده شامل یک مدار تبدیل است که به افراد برای نگهداری دارایی‌های محافظت‌شده پاداش می‌دهد. Namada مجموعه محافظت‌شده را یک کالای عمومیِ غیرانحصاری و ضد رقابت می‌داند و پاداش‌ها هزینه حریم خصوصی را نیز تأمین می‌کنند.

در [مقدمه Namada بر پروتکل](https://namada.net/blog/what-is-namada) بیشتر بخوانید.

## اتصال به زنجیره‌های دیگر

- **IBC.** Namada به هر زنجیره‌ای با نهایی‌شدن سریع که از پروتکل ارتباطات بین‌بلاک‌چینی پشتیبانی می‌کند، متصل می‌شود.
- **پل اتریوم.** یک پل دوطرفه بدون نیاز به اعتماد، بخشی از خود پروتکل است، نه یک سامانه جداگانه. اعتبارسنج‌های Namada آن را در کنار نرم‌افزار اصلی اجرا می‌کنند و برای انتقال‌ها به Namada نقش رله را دارند. انتقال‌ها به اتریوم از رله‌های خارجی استفاده می‌کنند که مسئولیتی در قبال اعتبارسنجی یا ایمن‌سازی پل ندارند.
- **ایمنی.** پل برای هر اتصال کنترل جریان اعمال می‌کند و انتقال‌های معیوب اتریوم تخلف محسوب می‌شوند که می‌تواند به جریمه اسلشینگ منجر شود.

![Ethereum Bridge Diagram](/content-images/image-0fd8f754ba.webp)

## سرعت و کارمزدها

Namada تولید سریع اثبات را با اجماع مدرن تحمل‌پذیر در برابر خطای بیزانسی (BFT) ترکیب می‌کند. اثبات‌های ارزان‌تر، تأیید انتقال‌های محافظت‌شده را سریع می‌کنند و اجماع BFT نهایی‌شدن را فراهم می‌کند: پس از تأیید یک تراکنش، برگشت‌ناپذیر است و خطر دوبار خرج‌کردن یا بازگردانی را از میان می‌برد. به‌گفته این پروژه، این ویژگی‌ها کارمزدهای پایین و تأیید سریع را به همراه دارند.

## Namada و Zcash

در [RFC برای یک اتحاد راهبردی](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash)‏، تیم Namada سه پیشنهاد درباره دو دارایی، زنجیره و کامیونیتی مطرح کرد:

1. **یک استخر گرنت** برای تأمین مالی پروژه‌هایی که به نفع هر دوِ Zcash و Namada هستند.
2. **ایردراپ NAM** به دارندگان ZEC.
3. **یک پل با حداقل نیاز به اعتماد** میان Zcash و Namada. دارندگان ZEC (Zolders) می‌توانستند با استفاده از ZEC در Namada‏، از طریق آن به اکوسیستم‌های گسترده‌تر Cosmos و اتریوم دسترسی پیدا کنند.

![Namada-Zcash Strategic Alliance Diagram](/content-images/image-2-68804c60f3.webp)

بحث در [Zcash انجمن کامیونیتی](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372) ادامه دارد.

## پیوندها

- [Namada وب‌سایت](https://namada.net/)
- [Namada وبلاگ](https://namada.net/blog)
- [Namada مستندات](https://docs.namada.net/)
- [ویدیوی رسمی: ائتلاف راهبردی Namada–Zcash](https://www.youtube.com/watch?v=Wg_WtPdBig0)
