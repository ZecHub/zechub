# MetaMask Zcash Snap Руководство по интеграции

Используйте приватные защищённые ZEC прямо из MetaMask. Zcash Snap, созданный ChainSafe, прошедший аудит Hacken и размещённый в официальном каталоге Snaps MetaMask, добавляет Zcash-аккаунты в ваш существующий кошелёк. Отдельное программное обеспечение Zcash не требуется.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="Как использовать ZEC в MetaMask"></iframe>
</div>

## Перед началом

- **MetaMask на компьютере.** Расширение для Chrome, Edge или Firefox, с [последней версией](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en), поддерживающей Snaps.
- **Резервная копия фразы восстановления.** Snap выводит ваши ключи Zcash из аккаунта MetaMask.
- **Стабильное подключение.** Кошельку нужно синхронизироваться с сетью Zcash.
- **Средства.** ETH для обмена на ZEC или ZEC, выведенные с биржи.

> **Защитите фразу восстановления.** Она даёт доступ и к вашим ETH, и к ZEC.

## 1. Установите Zcash Snap

1. Откройте каталог Snaps [MetaMask](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Найдите **Zcash Shielded Wallet** (также указанный как **WebZjs Zcash Snap**), опубликованный ChainSafe.
3. Нажмите **Добавить в MetaMask**.
4. Проверьте и одобрите разрешения: **Управление аккаунтами Zcash** и **Хранение данных на устройстве**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Добавьте сеть (необязательно)

Добавление сети необязательно. Оно предоставляет сведения о сети MetaMask и ссылки на обозреватель. В MetaMask выберите **Добавить сеть** и введите значения ниже.

**BNB Smart Chain**

| Поле | Значение |
| --- | --- |
| Название | BNB Smart Chain |
| URL RPC | `https://bsc-dataseed.binance.org` |
| Идентификатор цепочки | 56 |
| Символ | BNB |
| Обозреватель блоков | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| Поле | Значение |
| --- | --- |
| Название | Zcash Mainnet |
| URL RPC | `https://zjs.zec.rocks` |
| Символ | ZEC |

`https://zjs.zec.rocks` — совместимый с WebZjs сервер lightwalletd (gRPC-web), которым управляет zec.rocks (@emersonian). Для тестовой сети используйте `https://zjs.zec.rocks/testnet`. Если вы размещаете веб-кошелёк WebZjs самостоятельно, укажите это значение как `LIGHTWALLETD_PROXY`.

## 3. Подключитесь к кошельку WebZjs

1. Перейдите на [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Нажмите **Подключить MetaMask Snap**.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Одобрите подключение в MetaMask.
4. Проверьте сводку аккаунта: в ней указаны ваш единый адрес и прозрачный адрес.
5. Дождитесь завершения синхронизации, прежде чем пользоваться кошельком.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Пополните кошелёк

- **Обменяйте ETH на ZEC.** Воспользуйтесь таким сервисом, как LeoDex, и отправьте ZEC на свой защищённый адрес.
- **Выведите средства с биржи.** Отправьте купленные ZEC на свой защищённый адрес WebZjs.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Сохраняйте защиту.** Для полной приватности используйте защищённый адрес.

## 5. Отправляйте и получайте ZEC

1. В WebZjs откройте **Перевод баланса**.
2. Введите **защищённый адрес получателя** и **сумму**.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Подтвердите транзакцию, подписав её в MetaMask.

Полученные средства отобразятся в WebZjs после подтверждения транзакции.

## 6. Проверка и устранение неполадок

MetaMask не отображает ZEC напрямую, поэтому проверьте **WebZjs**, чтобы увидеть обновлённый баланс. Если что-то пошло не так:

- Убедитесь, что установили официальное приложение ChainSafe Snap.
- Проверьте правильность настроек сети.
- Проверьте правильность формата адреса.
- При необходимости подключитесь снова, нажав **Подключить Snap**.

> **Совет по безопасности.** Устанавливайте только прошедшее аудит ChainSafe Snap и проверяйте его разрешения, прежде чем одобрить их.

## 7. Проверьте компоненты адреса

1. Откройте раздел **Получение**. По умолчанию отображается ваш единый адрес.
2. Скопируйте его и вставьте в строку поиска [ZecBlock](https://zecblock.com).
3. Обозреватель перечисляет все компоненты единого адреса: адреса **Orchard**, **Sapling** и **Transparent**.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Полезно знать

- На вычисление защищённых доказательств может уйти немного времени. WebAssembly выполняет вычисления в браузере.
- Восстановить доступ просто: установите MetaMask и Snap, затем импортируйте существующую сид-фразу.
- По умолчанию Snap использует защищённые ZEC. Прозрачные адреса — не его основной сценарий.
- Используйте [zecblock.com](https://zecblock.com) для проверки транзакций.
