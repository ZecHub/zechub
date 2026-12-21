# MetaMask Zcash Snap: посібник з інтеграції

Використовуйте приватні, захищені ZEC безпосередньо в MetaMask. Zcash Snap, створений ChainSafe, перевірений Hacken і розміщений в офіційному каталозі Snaps MetaMask, додає до вашого наявного гаманця облікові записи Zcash. Окреме програмне забезпечення Zcash не потрібне.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="Як користуватися ZEC у MetaMask"></iframe>
</div>

## Перш ніж почати

- **MetaMask на комп’ютері.** Розширення для Chrome, Edge або Firefox з [останньою версією](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en), яка підтримує Snaps.
- **Резервна seed-фраза для відновлення.** Snap виводить ваші ключі Zcash з облікового запису MetaMask.
- **Стабільне з’єднання.** Гаманець має синхронізуватися з мережею Zcash.
- **Кошти.** ETH для обміну на ZEC або ZEC, виведені з біржі.

> **Захистіть seed-фразу для відновлення.** Вона дає контроль і над вашими ETH, і над ZEC.

## 1. Встановіть Zcash Snap

1. Відкрийте каталог Snaps [MetaMask](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Знайдіть **Zcash Shielded Wallet** (також зазначений як **WebZjs Zcash Snap**), опублікований ChainSafe.
3. Натисніть **Додати до MetaMask**.
4. Перегляньте й підтвердьте дозволи: **Керування обліковими записами Zcash** і **Зберігання даних на вашому пристрої**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Додайте мережу (необов’язково)

Додавати мережу необов’язково. Це надає MetaMask дані мережі та посилання на оглядач блоків. У MetaMask виберіть **Додати мережу** й введіть наведені нижче значення.

**BNB Smart Chain**

| Поле | Значення |
| --- | --- |
| Назва | BNB Smart Chain |
| URL RPC | `https://bsc-dataseed.binance.org` |
| ID ланцюга | 56 |
| Символ | BNB |
| Оглядач блоків | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| Поле | Значення |
| --- | --- |
| Назва | Zcash Mainnet |
| URL RPC | `https://zjs.zec.rocks` |
| Символ | ZEC |

`https://zjs.zec.rocks` — це сумісний із WebZjs сервер lightwalletd (gRPC-web), який підтримує zec.rocks (@emersonian). Для тестової мережі використовуйте `https://zjs.zec.rocks/testnet`. Якщо ви самостійно розміщуєте вебгаманець WebZjs, задайте це значення як `LIGHTWALLETD_PROXY`.

## 3. Під’єднайте гаманець WebZjs

1. Перейдіть на [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Натисніть **Під’єднати MetaMask Snap**.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Підтвердьте під’єднання в MetaMask.
4. Перегляньте зведення облікового запису, де показано вашу уніфіковану адресу та прозору адресу.
5. Дочекайтеся завершення синхронізації, перш ніж користуватися гаманцем.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Поповніть гаманець

- **Обміняйте ETH на ZEC.** Скористайтеся таким сервісом, як LeoDex, і надішліть ZEC на свою захищену адресу.
- **Виведіть кошти з біржі.** Надішліть придбані ZEC на свою захищену адресу WebZjs.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Зберігайте захист.** Для повної приватності використовуйте захищену адресу.

## 5. Надсилайте й отримуйте ZEC

1. У WebZjs відкрийте **Transfer Balance**.
2. Введіть **захищену адресу отримувача** та **суму**.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Підтвердьте транзакцію, підписавши її в MetaMask.

Отримані кошти з’являться в WebZjs після підтвердження транзакції.

## 6. Перевірка та усунення несправностей

MetaMask не показує ZEC безпосередньо, тому перевірте **WebZjs**, щоб побачити оновлений баланс. Якщо щось піде не так:

- Переконайтеся, що встановили офіційний ChainSafe Snap.
- Перевірте правильність налаштувань мережі.
- Перевірте правильність формату адреси.
- За потреби під’єднайтеся знову за допомогою **Під’єднати Snap**.

> **Порада з безпеки.** Встановлюйте лише перевірений ChainSafe Snap і переглядайте його дозволи, перш ніж підтвердити їх.

## 7. Перевірте компоненти адреси

1. Відкрийте розділ **Отримати**. За замовчуванням показано вашу уніфіковану адресу.
2. Скопіюйте її та вставте в рядок пошуку [ZecBlock](https://zecblock.com).
3. Оглядач показує кожен компонент уніфікованої адреси: адреси **Orchard**, **Sapling** і **прозору**.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Корисно знати

- Обчислення захищених доказів може тривати певний час. WebAssembly виконує обчислення у вашому браузері.
- Відновлення просте: встановіть MetaMask і Snap, а потім імпортуйте наявну seed-фразу.
- Snap за замовчуванням використовує захищені ZEC. Прозорі адреси не є його основним призначенням.
- Використовуйте [zecblock.com](https://zecblock.com), щоб підтверджувати транзакції.
