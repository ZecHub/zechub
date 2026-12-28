<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Request_URIs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment URI запиту платежу

## Коротко

* URI запиту платежу — це посилання, яке починається з `zcash:` і містить дані платежу: адресу, суму та необов’язкову примітку.
* Якщо поділитися ним як QR-кодом або активним посиланням, гаманець сам заповнить дані платежу. Ви перевірите їх і підтвердите.
* Формат визначають [ZIP 321](https://zips.z.cash/zip-0321). Він виник на основі BIP 21 від Bitcoin.
* Один запит може сплатити кільком отримувачам в одній транзакції.
* На ZecHub є платіжний віджет і генератор, тож магазин може додати кнопку Zcash payment, не створюючи URI вручну.

## Основне пояснення

URI запиту платежу — це посилання `zcash:`, визначене [ZIP 321](https://zips.z.cash/zip-0321). Сумісні гаманці зчитують із посилання або QR-коду адресу, суму й необов’язкову примітку та попередньо заповнюють транзакцію. Жодних додаткових облікових записів і жодного посередника.

<div className="my-6 flex flex-wrap items-center gap-3">
  <a
    href="/zcash-payment-uri"
    className="inline-flex items-center justify-center rounded-xl bg-[#F4B728] px-5 py-3 text-sm font-semibold text-zinc-900 no-underline shadow-sm hover:bg-[#e5a420]"
  >
    Відкрити платіжний віджет
  </a>
  <a
    href="/tools"
    className="inline-flex items-center justify-center rounded-xl border border-slate-300 dark:border-zinc-600 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-zinc-100 no-underline hover:bg-slate-50 dark:hover:bg-zinc-800"
  >
    Створити запит платежу
  </a>
</div>

Демонстрація віджета — це активне модальне вікно ZIP-321: QR-код, копіювання адреси/URI, коротке посилання та відкриття в гаманці. Сторінка інструментів містить генератор, якщо ви хочете спершу вказати власну адресу й суму.

### Структура

```
zcash:<address>?amount=<zec>&memo=<base64url>&label=<text>
```

| Поле | Обов’язкове | Примітки |
| --- | --- | --- |
| address | так | Перевагу варто надавати Unified Address (`u1` / `utest1`) |
| amount | ні | Десяткове ZEC, де `.` є роздільником, і не більше 8 знаків після коми (`0.5`, а не `0,5`) |
| memo | ні | Лише для захищених адрес. Байти UTF-8 примітки (не більше 512) кодуються в base64url без доповнення `=`: `Thanks!` перетворюється на `VGhhbmtzIQ`, а не на звичайний текст |
| label | ні | Зрозуміла людині назва, яку показують деякі гаманці. Пробіли й зарезервовані символи потрібно кодувати у форматі відсотків (`Coffee%20shop`); `+` означає буквальний знак плюс, а не пробіл |

Повні правила: [ZIP 321](https://zips.z.cash/zip-0321).

### Варіанти використання

- Оплата: попередньо заповнити ціну й примітку до замовлення, щоб клієнту залишилося лише підтвердити платіж у гаманці
- Рахунки: надіслати одне посилання або QR-код
- Пожертви: вбудувати віджет на сайт
- P2P: надіслати посилання `zcash:` у чаті

### Вбудовування на сайт

Налаштуйте цей скрипт для власної захищеної адреси. Розміщена копія доступна на ZecHub:

```html
<div id="zcash-pay"></div>
<script
  src="https://zechub.wiki/zcash-payment-request-widget.embed.v2.js"
  data-target="#zcash-pay"
  data-address="u1..."
  data-amount="0.01"
  data-label="Pay with Zcash"
  data-memo="order-42"
  data-theme="dark"
  data-api-base="https://zechub.wiki/api"
></script>
```

Обов’язково: `data-address`, `data-amount`, `data-target`.

Спершу спробуйте розміщену кнопку: [Відкрити платіжний віджет](/zcash-payment-uri).

### Відео

Як створювати запити платежу за допомогою Zcash:

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/l5auYQIzYsQ"
    title="Як створювати запити платежу за допомогою Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

Як додати віджет пожертв Zcash на свій сайт:

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/NbP4BcHC0uM"
    title="Як додати віджет пожертв Zcash на свій сайт"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Візуальне пояснення / аналогія

Уявіть форму банківського переказу з полями для номера рахунку, суми та примітки про призначення платежу. Заповнювати її вручну довго, а одна хибна цифра — і гроші підуть не туди.

URI запиту платежу — це форма, уже заповнена магазином. QR-код — це фотографія форми. Камера телефона зчитує зображення, гаманець переносить усі дані у відповідні поля, а ви перевіряєте цифри й підписуєте.

Посилання на вебсторінці виконує те саме завдання. Натискання на нього передає заповнену форму вашому гаманцю.

## Детальніше

### Реальний приклад

Ось приклад із ZIP 321, створений для тестової мережі:

```
zcash:ztestsapling10yy2ex5dcqkclhc7z7yrnjq2z6feyjad56ptwlfgmy77dmaqqrl9gyhprdx59qgmsnyfska2kez?amount=1&memo=VGhpcyBpcyBhIHNpbXBsZSBtZW1vLg&message=Thank%20you%20for%20your%20purchase
```

Запит просить переказати 1 ZEC на одну захищену адресу Sapling. Примітка декодується як "This is a simple memo." Повідомлення "Thank you for your purchase" — це текст, який гаманець показує на екрані.

### Правила, які перевіряє гаманець

Формат суми суворий. `amount=0.5` і `amount=50` є правильними. `amount=50,000.00`, `amount=.5` і `amount=0.123456789` — неправильними: єдиний допустимий роздільник дробової частини — крапка, а після неї може бути не більше 8 цифр. Сума не може перевищувати 21 000 000 ZEC.

У вихідному URI примітка кодується у форматі base64url; після декодування її розмір може становити до 512 байтів. Примітка, додана до прозорої адреси, робить увесь запит недійсним, оскільки прозорі адреси не можуть містити примітки. Адреси Sprout не дозволені взагалі, а запит, що не відповідає граматиці ZIP 321, потрібно відхилити.

Окрім наведених у таблиці, існують ще два поля. `message` — це опис платежу, який гаманець має показати. `req-asset` зарезервовано для Custom Assets, визначених у ZIP 227.

### Платежі кільком людям одночасно

До назв параметрів кожного додаткового платежу додається індекс, наприклад `address.1`, `amount.1` і `memo.1`. Гаманець створює одну транзакцію, яка сплачує всім зі списку. Це зручно для оплати, поділеної між кількома отримувачами, або для групи пожертв, надісланих разом.

### Походження формату

У Bitcoin є два старіші стандарти запитів платежу: BIP 21 — просте посилання для одного отримувача, і BIP 70 — складніший протокол для комплексних платежів. ZIP 321 — проміжний варіант: формат посилання, що дає змогу вказати кількох отримувачів. Обговорення почалося у 2018 році в репозиторії ZIP Zcash, де номер 321 обрали як відсилання до BIP 21, а сам ZIP створили в серпні 2020 року.

## Пов’язані сторінки

- [Примітки](/using-zcash/memos): для чого потрібне поле примітки в запиті платежу.
- [Платіжні процесори](/using-zcash/payment-processors): сервіси, що обробляють платежі для магазинів.
- [Гаманці](/using-zcash/wallets): скористайтеся фільтром Payment Request, щоб знайти гаманці, які зчитують ці посилання.
- [Zcash Захищені активи](/zcash-tech/zcash-shielded-assets): Custom Assets, про які йдеться в `req-asset`.
- [Що таке адреси Zcash TEX?](/using-zcash/transparent-exchange-addresses): ще одне правило адресації, яке гаманець перевіряє перед оплатою.

**Востаннє оновлено:** жовтень 2026
