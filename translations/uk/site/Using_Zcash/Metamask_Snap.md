<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редагувати сторінку"/>
</a>

# MetaMask Zcash Snap Посібник з інтеграції

> Зберігайте й надсилайте захищені ZEC із розширення браузера MetaMask, використовуючи ChainSafe Zcash Snap і вебгаманець WebZjs.

## Коротко

* ChainSafe Zcash Snap додає захищені ZEC до MetaMask на комп’ютері (Chrome, Edge, Firefox). Окреме програмне забезпечення Zcash не потрібне.
* Ваші ключі Zcash походять із фрази відновлення MetaMask. Тепер ця фраза захищає і ваші ETH, і ваші ZEC.
* Ви керуєте ZEC через гаманець WebZjs на webzjs.red.dev, а не у власному списку активів MetaMask.
* Ваш обліковий запис отримує уніфіковану адресу, тож відправники надсилають кошти в пул із найвищим рівнем приватності, який вони підтримують.
* Поповнити гаманець можна через обмін (наприклад, ETH на ZEC) або знявши ZEC з біржі на свою захищену адресу.
* Відновлення: повторно встановіть MetaMask і Snap, а потім імпортуйте наявну фразу відновлення.

## Основне пояснення

MetaMask Snap — це невелике ізольоване доповнення, яке навчає MetaMask працювати з новим blockchain. Zcash Snap, створений ChainSafe і перевірений Hacken, дає змогу MetaMask виводити ключі Zcash з наявної фрази відновлення та підписувати транзакції Zcash.

MetaMask сам по собі не показує баланс ZEC. Натомість вебгаманець WebZjs підключається до Snap, синхронізується з мережею Zcash через сервер lightwalletd і показує ваші адреси та баланс. Захищені докази обчислюються у вашому браузері за допомогою WebAssembly, тому надсилання може тривати певний час.

Наведені нижче кроки охоплюють встановлення Snap, підключення WebZjs, поповнення гаманця, надсилання й отримання коштів, а також перевірку складових вашої уніфікованої адреси.

## Повний посібник

Щоб переглянути повний огляд із поясненнями та ілюстраціями, подивіться цей [посібник YouTube](https://www.youtube.com/watch?v=UJh9Ilkohdw): 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="Як користуватися ZEC на MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMask тепер підтримує **захищені Zcash (ZEC)** через **ChainSafe-розроблений Zcash Snap**, що дає змогу надсилати, отримувати й керувати приватними ZEC безпосередньо у браузерному гаманці. Цей продукт перевірений Hacken і внесений до **офіційного каталогу MetaMask Snaps**, для роботи йому **не потрібне окреме програмне забезпечення Zcash** — лише MetaMask і Snap.

---

## **Передумови**


> [**Розширення MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (лише для комп’ютерів) — Chrome, Edge або Firefox.
> Обліковий запис MetaMask — seed-фразу надійно збережено; Snap виводить із неї ключі Zcash.  
> Стабільне підключення до Інтернету — для синхронізації з мережею Zcash.  
> Кошти — ETH для обміну на ZEC або ZEC із біржі.

> **Порада:** Захистіть фразу відновлення MetaMask — вона контролює і ETH, і ZEC.

---

## **1. Встановлення Zcash Snap**

1. Перейдіть до **каталогу MetaMask Snaps**[](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. Знайдіть [**"Zcash WebZjs Wallet"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) або [**"WebZjs Zcash Snap"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. Натисніть **Install/Add to MetaMask**.
4. Надайте дозволи, наприклад:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. Додавати мережу не потрібно**

Вам не потрібно додавати мережу Zcash у MetaMask. Форма **Add Network** у MetaMask приймає лише RPC-адреси Ethereum-сумісних мереж (EVM) і перевіряє кожну з них на наявність ідентифікатора ланцюга. У Zcash немає ні того, ні іншого, тому сервер Zcash відхиляється з повідомленням "Could not fetch chain ID. Is your RPC URL correct?". Snap і гаманець WebZjs підключаються до Zcash самостійно.

Гаманець WebZjs отримує доступ до Zcash через `https://zjs.zec.rocks/mainnet` — сумісний із WebZjs (gRPC-web) сервер lightwalletd, яким керує [zec.rocks](https://zec.rocks) (@emersonian). Для testnet використовуйте `https://zjs.zec.rocks/testnet`. Якщо ви самостійно запускаєте вебгаманець WebZjs, це значення слід задати для `LIGHTWALLETD_PROXY`.

---

## **3. Підключення до гаманця WebZjs**

1. Відвідайте [webzjs.red.dev](https://webzjs.red.dev) — сайт гаманця, зазначений для цього Snap у каталозі MetaMask Snaps. Старий сайт webzjs.chainsafe.dev запитує інший Snap, який MetaMask відмовляється встановлювати ("The snap is not on the allowlist").  
2. Натисніть **Підключити MetaMask Snap**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Підтвердьте підключення.  
4. Перегляньте зведення облікового запису Zcash, зокрема:
   - Уніфіковані адреси та прозору адресу

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Дочекайтеся завершення синхронізації.




---

## **4. Поповнення гаманця**

> **Обмін ETH -> ZEC** — скористайтеся такими сервісами, як **LeoDex**, і надішліть кошти на свою захищену адресу.  
> **Зняття з біржі** — зніміть придбані ZEC на свою захищену адресу WebZjs.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => Для **повної приватності** використовуйте захищені адреси (z).

---

## **5. Надсилання й отримання ZEC**

1. У **WebZjs** перейдіть до розділу **Transfer Balance**.  
2. Введіть:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. Підтвердьте транзакцію в MetaMask (підпишіть транзакцію).  
5. Отримані кошти з’являться в WebZjs після підтвердження.

---

## **6. Перевірка й усунення проблем**

> Перевірте **WebZjs**, щоб побачити оновлені баланси **(MetaMask не вказав ZEC безпосередньо)** .  
> Якщо виникли проблеми:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Порада з безпеки:** Встановлюйте лише **перевірений Zcash WebZjs Wallet Snap** із каталогу MetaMask Snaps; перед підтвердженням перегляньте дозволи.

---

## **7. Перевірка складових адреси**

1. Перейдіть до розділу **Отримати** — за замовчуванням відображатиметься ваша уніфікована адреса.  
2. Скопіюйте уніфіковану адресу та перейдіть до [Zcash Block Explorer](https://mainnet.zcashexplorer.app/).  
3. Вставте уніфіковану адресу в рядок пошуку.  
4. Ви побачите всі складові уніфікованої адреси, зокрема:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Додаткові примітки**

> Використовуйте [**найновішу версію MetaMask**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) — публічний випуск підтримує Snaps.  
> Обчислення захищених доказів може тривати певний час; WebAssembly виконує його у браузері.  
> Відновити гаманець просто: встановіть MetaMask і Snap, а потім імпортуйте наявну seed-фразу.  
> У Snap за замовчуванням використовуються **захищені ZEC**; прозорі адреси **не є основним призначенням**.  
> Використовуйте [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) для підтвердження транзакцій.
