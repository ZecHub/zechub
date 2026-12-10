# MetaMask Zcash Snap: посібник з інтеграції

Використовуйте приватні захищені ZEC у MetaMask. Zcash Snap, створений ChainSafe, перевірений Hacken і представлений в офіційному каталозі Snaps MetaMask, додає Zcash-акаунти до вашого наявного гаманця. Вам не потрібне окреме програмне забезпечення Zcash.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="Як користуватися ZEC у Metamask"></iframe>
</div>

## Перш ніж почати

- **MetaMask на комп’ютері.** Розширення для Chrome, Edge або Firefox з [найновішою версією](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en), що підтримує Snaps.
- **Резервна seed-фраза відновлення.** Snap виводить ваші Zcash ключі з вашого MetaMask-акаунта.
- **Стабільне з’єднання.** Гаманець має синхронізуватися з мережею Zcash.
- **Кошти.** ETH для обміну на ZEC або ZEC, виведений з біржі.

> **Захистіть свою seed-фразу відновлення.** Вона дає доступ і до ваших ETH, і до ZEC.

## 1. Установіть Zcash Snap

1. Відкрийте каталог Snaps [MetaMask](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Знайдіть **Zcash захищений гаманець** (також зазначений як **WebZjs Zcash Snap**), опублікований ChainSafe.
3. Натисніть **Додати до MetaMask**.
4. Перегляньте й схваліть дозволи: **Керування Zcash-акаунтами** та **Зберігання даних на пристрої**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Додайте мережу (необов’язково)

Додавати мережу необов’язково. Це надає MetaMask дані мережі та посилання на блокчейн-оглядачі. У MetaMask виберіть **Додати мережу** та введіть наведені нижче значення.

**BNB Smart Chain**

| Поле | Значення |
| --- | --- |
| Назва | BNB Smart Chain |
| RPC URL | `https://bsc-dataseed.binance.org` |
| ID ланцюга | 56 |
| Символ | BNB |
| Блокчейн-оглядач | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Основна мережа Zcash**

| Поле | Значення |
| --- | --- |
| Назва | Основна мережа Zcash |
| RPC URL | `https://zjs.zec.rocks` |
| Символ | ZEC |

`https://zjs.zec.rocks` — це сумісний із WebZjs (gRPC-web) сервер lightwalletd, яким керує zec.rocks (@emersonian). Для тестової мережі використовуйте `https://zjs.zec.rocks/testnet`. Якщо ви самостійно розміщуєте вебгаманець WebZjs, установіть це значення як `LIGHTWALLETD_PROXY`.

## 3. Під’єднайтеся до гаманця WebZjs

1. Перейдіть на [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Натисніть **Під’єднати MetaMask Snap**.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Схваліть під’єднання в MetaMask.
4. Перегляньте зведення облікового запису, де показано вашу уніфіковану адресу та прозору адресу.
5. Дочекайтеся завершення синхронізації, перш ніж користуватися гаманцем.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Поповніть гаманець

- **Обміняйте ETH на ZEC.** Скористайтеся таким сервісом, як LeoDex, і надішліть ZEC на свою захищену адресу.
- **Виведіть кошти з біржі.** Надішліть ZEC, який ви придбали, на свою захищену адресу WebZjs.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Зберігайте захист.** Для повної приватності використовуйте свою захищену адресу.

## 5. Надсилайте й отримуйте ZEC

1. У WebZjs відкрийте **Переказ балансу**.
2. Укажіть **захищену адресу отримувача** та **суму**.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Підтвердьте транзакцію, підписавши її в MetaMask.

Отримані кошти з’являться в WebZjs після підтвердження транзакції.

## 6. Перевірка та усунення несправностей

MetaMask не показує ZEC безпосередньо, тож перевірте **WebZjs**, щоб побачити оновлений баланс. Якщо щось не працює:

- Переконайтеся, що ви встановили офіційний ChainSafe Snap.
- Перевірте правильність налаштувань мережі.
- Перевірте правильність формату адреси.
- За потреби повторно під’єднайтеся, натиснувши **Під’єднати Snap**.

> **Порада з безпеки.** Установлюйте лише перевірений ChainSafe Snap і переглядайте його дозволи, перш ніж схвалювати їх.

## 7. Перевірте компоненти адреси

1. Відкрийте розділ **Отримати**. За замовчуванням тут показано вашу уніфіковану адресу.
2. Скопіюйте її та вставте в рядок пошуку [ZecBlock](https://zecblock.com).
3. Блокчейн-оглядач показує кожен компонент уніфікованої адреси: адреси **Orchard**, **Sapling** і **прозору** адресу.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Корисно знати

- Обчислення захищених доказів може тривати певний час. WebAssembly виконує обчислення у вашому браузері.
- Відновити гаманець просто: установіть MetaMask і Snap, а потім імпортуйте наявну seed-фразу.
- За замовчуванням Snap використовує захищені ZEC. Прозорі адреси не є його основним призначенням.
- Використовуйте [zecblock.com](https://zecblock.com) для підтвердження транзакцій.
