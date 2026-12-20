# Як запустити Zakura у мережі Akash

Покроковий шлях до запуску повного вузла Zcash для **Zakura** із використанням шаблону [awesome-akash zcash-zakura](https://github.com/akash-network/awesome-akash/tree/master/zcash-zakura).

Zakura — це сумісний із консенсусом вузол Zcash (форк Zebra) із швидшою синхронізацією, вбудованим обрізанням даних і початковим завантаженням зі знімка. У цьому шаблоні зафіксовано **`zakuracore/zakura:1.8.1`** (із прив’язаним до дайджесту образом; не використовуйте `:latest` або `1.1.1`).

### Що ви отримаєте

- P2P Mainnet: контейнерний порт **8233**, доступний глобально (див. зіставлення портів нижче)
- Постійний стан із обрізаними даними (64 GiB за замовчуванням) із початковим завантаженням зі знімка Valar під час першого запуску
- Prometheus **9999** і перевірка працездатності **8080** (внутрішні, без публічного URI)
- JSON-RPC **8232** — внутрішній для розміщеного поруч **lightwalletd**; LWD прослуховує контейнерний порт **9067**, який доступний глобально

Прапорці функцій у SDL (true/false): `ENABLE_METRICS`, `ENABLE_HEALTH`, `ENABLE_RPC`, `ENABLE_LIGHTWALLETD`. Автентифікацію за cookie вимкнено, коли ввімкнено lightwalletd, оскільки lightwalletd не може читати файли cookie.

### Який сайт використовувати (платежі)

SDL однаковий. Два вебінтерфейси Akash відрізняються **способом оплати**.

| Сайт | Платежі | Гаманець |
| --- | --- | --- |
| [console.akash.network](https://console.akash.network) | Звичайне оформлення оплати через вебінтерфейс (картка / фіатні платіжні канали, які пропонує Console) | Обліковий запис Console |
| [air.akash.network](https://air.akash.network) | Нативні платежі в ланцюгу Akash (AKT / ACT) | **Keplr** |

Використовуйте **Air**, якщо хочете платити Keplr ончейн. Використовуйте **Console**, якщо вам потрібен звичайний спосіб оплати через вебінтерфейс. Не очікуйте нативних розрахунків Keplr у Console.

### Розгортання

**Оплата через вебінтерфейс (Console)**

[![Deploy on Akash Console](https://raw.githubusercontent.com/akash-network/console/refs/heads/main/apps/deploy-web/public/images/deploy-with-akash-btn.svg)](https://console.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zakura)

**Нативні платежі Akash за допомогою Keplr (Air)**

[Відкрити цей шаблон в Air](https://air.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zakura)

1. Відкрийте відповідне посилання вище (Console або Air).
2. В Air під’єднайте **Keplr** і переконайтеся, що маєте AKT/ACT для депозиту та оренди. У Console завершіть оформлення оплати, яке пропонує інтерфейс.
3. Завантажте `zcash-zakura/deploy.yaml`, якщо його ще не заповнено.
4. Внесіть депозит, прийміть пропозицію, дочекайтеся оренди.
5. У журналах має відображатися завантаження знімка (під час першого запуску), а потім `zakurad start`.
6. Відкрийте **Leases → URIs**. Використовуйте призначені провайдером адресу й порт, а не 8233 чи 9067 на публічній IP-адресі.

### Як Akash публікує порти

Порти SDL `port` / `as` (8233, 9067, 8232) — це **контейнерні** порти. Zakura і далі прослуховує 8233; lightwalletd — 9067; RPC — 8232 для допоміжного контейнера LWD (`zakura:8232`).

Це **не** порти на публічній IP-адресі провайдера.

**За замовчуванням (у цьому шаблоні):** виділеної IP-адреси немає. Кожен TCP-порт `global: true`, відкритий назовні, зіставляється з **випадковим високим портом** на спільному вузлі провайдера. Console/Air показують їх як URI оренди, наприклад:

```
zakura-8233: provider.example:31482
lightwalletd-9067: provider.example:32011
```

Вузли мережі під’єднуються до URI порту **8233** (`provider.example:31482`). Компактні гаманці використовують URI порту **9067** (TLS вимкнено, якщо ви самостійно не налаштували завершення TLS). Для `ZAKURA_NETWORK__EXTERNAL_ADDR` укажіть зіставлений URI P2P, а не `:8233`.

**Внутрішні** порти, відкриті для `8232` RPC, `9999` метрик і `8080` перевірки працездатності, залишаються в мережі розгортання. Публічного URI немає.

**Виділені IP-адреси** (`endpoints` / `kind: ip`) доступні за додаткову плату й у цьому шаблоні **не використовуються**. Вони можуть закріпити публічну IP-адресу, а іноді й порт `as`. Додавайте їх лише за потреби у стабільній `host:8233`.

### Архівний режим і режим з обрізанням даних

За замовчуванням використовується режим **з обрізанням даних** (знімок приблизно 11 GiB, диск 64 GiB). Для повної історії встановіть `SNAPSHOT_KIND=archive`, збільште обсяг диска до 350 GiB або більше та встановіть `ZAKURA_STATE__STORAGE_MODE=archive`.

### Пов’язані матеріали

- [Zebra у Akash](/guides/akash-network-zebra) — Zcash Foundation `zebrad` (повна історія, без знімка)
- [Thus Spoke Zakura у Akash](/guides/thus-spoke-zakura-akash) — панель і застосунок Regtest (v0.4.1)
- Zakura вихідний код: [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- Знімки: [zakura.com/snapshots/](https://zakura.com/snapshots/)
