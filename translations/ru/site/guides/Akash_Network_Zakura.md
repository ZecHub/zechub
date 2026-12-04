# Как запустить Zakura в сети Akash

Пошаговая инструкция по запуску полного узла **Zakura** Zcash с помощью шаблона [awesome-akash zcash-zakura](https://github.com/akash-network/awesome-akash/tree/master/zcash-zakura).

Zakura — совместимый с консенсусом узел Zcash (ответвление от Zebra) с более быстрой синхронизацией, встроенной очисткой истории и начальной загрузкой из снимка. В этом шаблоне закреплена версия **`zakuracore/zakura:1.8.1`** (зафиксированная по дайджесту; не используйте `:latest` или `1.1.1`).

### Что вы получите

- P2P в основной сети: контейнер **8233**, опубликованный глобально (см. сопоставление портов ниже)
- Сохраняемое состояние с очищенной историей (по умолчанию 64 ГиБ), начальная загрузка из снимка Valar при первом запуске
- Prometheus **9999** и проверка работоспособности **8080** (внутренние, без общедоступных URI)
- JSON-RPC **8232** для размещённого рядом **lightwalletd**; LWD прослушивает порт контейнера **9067** и опубликован глобально

Флаги функций в SDL (true/false): `ENABLE_METRICS`, `ENABLE_HEALTH`, `ENABLE_RPC`, `ENABLE_LIGHTWALLETD`. Если включён lightwalletd, аутентификация по cookie отключена, поскольку lightwalletd не может читать файлы cookie.

### Какой сайт использовать (платежи)

SDL одинаковый. Два веб-интерфейса Akash различаются **способом оплаты**.

| Сайт | Платежи | Кошелёк |
| --- | --- | --- |
| [console.akash.network](https://console.akash.network) | Обычная оплата на сайте (карта / доступные в Console способы оплаты в фиатной валюте) | Учётная запись Console |
| [air.akash.network](https://air.akash.network) | Нативные платежи в цепочке Akash (AKT / ACT) | **Keplr** |

Используйте **Air**, если хотите платить Keplr ончейн. Используйте **Console**, если предпочитаете обычную оплату на сайте. Не рассчитывайте на нативные расчёты Keplr в Console.

### Развёртывание

**Оплата на сайте (Console)**

[![Deploy on Akash Console](https://raw.githubusercontent.com/akash-network/console/refs/heads/main/apps/deploy-web/public/images/deploy-with-akash-btn.svg)](https://console.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zakura)

**Нативные платежи Akash с помощью Keplr (Air)**

[Откройте этот шаблон в Air](https://air.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zakura)

1. Откройте соответствующую ссылку выше (Console или Air).
2. В Air подключите **Keplr** и убедитесь, что у вас есть AKT/ACT для депозита и аренды. В Console завершите оплату на сайте, следуя подсказкам интерфейса.
3. Загрузите `zcash-zakura/deploy.yaml`, если он ещё не заполнен.
4. Внесите депозит, примите предложение, дождитесь аренды.
5. В журналах должна отображаться загрузка снимка (при первом запуске), а затем `zakurad start`.
6. Откройте **Аренда → URI**. Используйте назначенный провайдером адрес хост:порт, а не 8233 или 9067 на общедоступном IP.

### Как Akash публикует порты

Порты SDL `port` / `as` (8233, 9067, 8232) — это порты **контейнера**. Zakura по-прежнему прослушивает 8233; lightwalletd — 9067; RPC — 8232 для дополнительного контейнера LWD (`zakura:8232`).

Это **не** порты общедоступного IP провайдера.

**По умолчанию (в этом шаблоне):** выделенного IP нет. Каждый TCP-порт `global: true`, открытый наружу, сопоставляется со **случайным портом из верхнего диапазона** на общем хосте провайдера. Console/Air показывают их как URI аренды, например:

```
zakura-8233: provider.example:31482
lightwalletd-9067: provider.example:32011
```

Узлы подключаются к URI **8233** (`provider.example:31482`). Компактные кошельки используют URI **9067** (TLS отключён, если вы сами не настроите завершение TLS). Укажите `ZAKURA_NETWORK__EXTERNAL_ADDR` в качестве сопоставленного URI P2P, а не `:8233`.

**Внутренние** открытые порты (RPC `8232`, метрики `9999`, проверка работоспособности `8080`) остаются в сети развёртывания. Общедоступного URI нет.

**Выделенные IP-адреса** (`endpoints` / `kind: ip`) доступны за дополнительную плату и в этот шаблон **не входят**. С их помощью можно закрепить общедоступный IP, а иногда и порт `as`. Добавляйте эту возможность, только если вам нужен стабильный `host:8233`.

### Архивный режим и очищенная история

По умолчанию используется режим **с очищенной историей** (снимок ~11 ГиБ, диск 64 ГиБ). Чтобы сохранить всю историю, установите `SNAPSHOT_KIND=archive`, увеличьте объём диска до 350 ГиБ или больше и задайте `ZAKURA_STATE__STORAGE_MODE=archive`.

### Связанные материалы

- [Zebra в Akash](/guides/akash-network-zebra) — Zcash Foundation `zebrad` (полная история, без снимка)
- [Таким образом, Spoke Zakura в Akash](/guides/thus-spoke-zakura-akash) — панель статистики и приложение Regtest (v0.4.1)
- Zakura исходный код: [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- Снимки: [zakura.com/snapshots/](https://zakura.com/snapshots/)
