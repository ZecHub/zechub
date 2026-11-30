# Zero to Zero Knowledge: Transparent vs Shielded Transactions і Unified Addresses

**Серія:** Zero to Zero Knowledge

Якщо ви вперше знайомитеся із Zcash, то побачите, що доступні два типи транзакцій: **Transparent** і **Shielded**.  

Сьогодні ми дізнаємося про них і розглянемо одну з нових функцій в екосистемі #Zcash — **Unified Addresses**.

---

## Transparent vs Shielded Transactions

- **Transparent Transactions** використовують **t-addresses** (кодування Base58). Усе є публічно видимим — так само, як у Bitcoin.  
- **Shielded Transactions** використовують адреси, закодовані для пулів **Sapling** або **Orchard**. Вони приховують відправника, отримувача та суму за допомогою доказів з нульовим розголошенням.

**Shielded Transaction** означає будь-яку транзакцію з адресами, закодованими для пулів Sapling/Orchard.

![Вступ до Transparent vs Shielded](/content-images/FpmW00HWIAIZpQD-a244cfd85d.webp)

**Unified Addresses (UAs)** створені для того, щоб **об’єднати** shielded або transparent транзакції в одну адресу.

---

## Типи адрес у Zcash

Використовуються 3 типи адрес:

1. **(T) Transparent** – Base58  
2. **(Z) Sapling** – Bech32  
3. **(UA) Unified Address** – Bech32m  

Кількість символів (і, відповідно, розмір QR-коду) збільшується з кожним типом.

![Порівняння типів адрес](/content-images/FpmXe5bXsAEFeLY-704048927f.webp)

![Порівняння розміру QR-кодів](/content-images/FpmXmDwXoAIWxov-dfc8346ffc.webp)

---

## Як працюють Unified Addresses

Адреси та ключі кодуються як послідовність байтів (**Raw Encoding**).  
**Receiver Encoding** містить усю необхідну інформацію для переказу активу за допомогою конкретного протоколу.

Сире кодування Unified Address — це комбінація кодувань (typecode, length, addr) одержувачів:

- UA: `0x03`  
- Sapling: `0x02`  
- Transparent: `0x01`  

**Важливо**: У кожному UA має бути **принаймні одна shielded платіжна адреса**. (Адреси Sprout більше не підтримуються після оновлення Canopy.)

![Структура кодування UA](/content-images/FpmYW1ZXgAAvALT-70903e29c6.webp)

Повна специфікація: **[ZIP-316: Unified Addresses](https://zips.z.cash/zip-0316)**

---

## Переваги Unified Addresses

- **Простіше для бірж** — тепер вони можуть безпечніше підтримувати shielded депозити/виведення.  
- **Готовність до майбутнього** — нові shielded пули можна додавати без порушення роботи гаманців.  
- **Shielded-by-Default** — кожен UA містить щонайменше одну shielded адресу, тож приватність завжди доступна.

Це фундаментальна зміна, яка вже допомагає більшій кількості ZEC переходити до shielded пулу.

---

## Orchard Transactions і Actions

Orchard представив нову концепцію під назвою **Actions**:

- Вони зменшують витік метаданих, використовуючи **єдиний anchor** для всіх Actions у транзакції.  
- Вони об’єднують поля (V4) Spend + Output в одне value commitment.  
- Це дає змогу оптимізувати продуктивність системи доказів Halo2.

Daira пояснює позиції Anchor (zcon3):

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/f6UToqiIdeY"
    title="Zcon3"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

## Баланс вартості та приватність

У деяких випадках (наприклад, у транзакціях між пулами) суми можуть бути видимими для стороннього спостерігача. Однак `valueBalanceSapling` і `valueBalanceOrchard` використовують **гомоморфні commitments**, щоб довести загальну кількість ZEC у shielded пулах і запобігти підробці.

Докладніше: [ZIP 209: Заборона балансів пулу значень ланцюга поза допустимим діапазоном](https://zips.z.cash/zip-0209)

---

## Попередній перегляд того, що розкриває транзакція

На момент написання цієї гілки команда, тоді ECC (нині ZODL, Zcash Open Development Lab, чий гаманець Zashi тепер має назву Zodl), планувала нові RPC-методи `zcashd`, які дали б користувачам змогу попередньо переглядати запропоновану транзакцію та приймати або відхиляти її на основі її характеристик приватності. На практиці `zcashd` отримав аргумент `privacyPolicy` у [`z_sendmany`](https://zcash.github.io/rpc/z_sendmany.html), який відхиляє будь-яке надсилання, що розкривало б більше, ніж дозволяє політика (типове значення — `FullPrivacy`). Сам `zcashd` досяг [кінця життєвого циклу](https://zcash.github.io/zcash/user/end-of-life.html) 18 липня 2026 року й більше не працює.

Його гаманець-наступник, [Zallet](https://github.com/zcash/zallet) (у бета-версії), дотримується тих самих принципів політики. Його [довідник RPC](https://github.com/zcash/zallet/blob/main/book/src/rpc/methods.md) також описує `pczt_create`, яка створює транзакцію та повідомляє про мінімальну політику конфіденційності, якої вона потребує, і `pczt_sign`, яка підписує лише після того, як викликаюча сторона підтвердила усвідомлення цієї політики. Разом вони забезпечують описаний у треді процес «спочатку перегляд, потім прийняття».

---

## Рекомендація

Ця гілка спочатку вказувала на **YWallet** через план транзакції, який він показував перед тим, як ви натиснете «надіслати». YWallet більше не підтримується й не буде оновлений для Ironwood, тому він більше не може стежити за ланцюгом. Натомість оберіть підтримуваний гаманець зі сторінки [Гаманці](https://zechub.wiki/wallets) і надайте перевагу тому, який повідомляє вам, що розкриє транзакція, перш ніж її буде надіслано.

Чудова стаття про приватність транзакцій: https://medium.com/@hanh.huynh/

---

**Оригінальний тред від ZecHub (@ZecHub)**  
https://x.com/ZecHub/status/1628498645627666432

---

*Цю сторінку було укладено з оригінального треду Zero to Zero Knowledge для вікі ZecHub.*
