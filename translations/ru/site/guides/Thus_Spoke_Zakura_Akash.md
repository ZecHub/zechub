# Итак, Spoke Zakura на Akash (Regtest)

Запустите стек **Thus Spoke Zakura v0.4.1** на Akash: Zakura Regtest, lightwalletd и кошелёк с **панелью статистики / HTTP API**. Тестовые монеты не имеют ценности. Не отправляйте сюда ZEC основной сети.

Шаблон: [awesome-akash/thus-spoke-zakura](https://github.com/akash-network/awesome-akash/tree/master/thus-spoke-zakura)

Исходный проект: [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura), тег **v0.4.1**

### Образы

| Сервис | Образ |
| --- | --- |
| Панель статистики + API (`app`) | `ghcr.io/zcashlabs/thus-spoke-zakura-app:0.4.1` |
| lightwalletd | `ghcr.io/zcashlabs/thus-spoke-zakura-lightwalletd:0.4.1` |
| Zakura | `zakuracore/zakura:1.6.0` (закреплён в лаунчере 0.4.1) |

### Самостоятельная инициализация

При первом запуске контейнер `app` выполняет `ths-server init` в постоянном томе, а затем `ths-server serve`. Serve повторяет попытки, пока не будут доступны JSON-RPC Zakura и lightwalletd. На провайдере запускать `ths` не нужно: SDL — это среда выполнения.

### Как Akash публикует порты

Порты SDL `port` / `as` — это **порты контейнера**. Приложение прослушивает **8080** (`THS_LISTEN`); lightwalletd — **9067**; RPC Zakura — **18232**, а P2P — **18233**. Внутри развёртывания службы уже используют эти порты (`http://zakura:18232`, `http://lightwalletd:9067`).

Это **не** порты на публичном IP провайдера.

**По умолчанию (этот шаблон):** выделенного IP нет.

| Сервис | Порт прослушивания контейнера | SDL `as` | Как отображается в аренде |
| --- | --- | --- | --- |
| `app` (панель статистики + HTTP API) | 8080 | 80 (HTTP) | Имя хоста для входящего трафика, часто на 80/443 — **откройте этот URI в браузере** |
| `lightwalletd` | 9067 | 9067 (TCP, глобальный) | `host:&lt;random-high-port&gt;` |
| RPC `zakura` | 18232 | 18232 (TCP, глобальный) | `host:&lt;random-high-port&gt;` |
| P2P `zakura` | 18233 | 18233 (TCP, глобальный) | `host:&lt;random-high-port&gt;` |

Когда аренда будет готова, ориентируйтесь на **Leases → URIs**. Откройте URI **`app`** для панели статистики (тот же интерфейс, который `ths` открывает локально). Укажите URI **lightwalletd** для компактных клиентов (`THS_LIGHTWALLETD_TLS=false`). Не вводите `:8080`, `:80` или `:9067` на IP провайдера, если только аренда выделенного IP не сделала эти порты публичными.

**Выделенные IP-адреса** (`endpoints` / `kind: ip`) предоставляются за дополнительную плату и в этот шаблон **не входят**. Они могут закрепить публичный IP и иногда порт `as`. Не подключайте их, если в этом нет необходимости.

### Какой сайт использовать (платежи)

SDL одинаковый. Два веб-интерфейса Akash различаются **способом оплаты**.

| Сайт | Платежи | Кошелёк |
| --- | --- | --- |
| [console.akash.network](https://console.akash.network) | Обычная оплата через веб-интерфейс (карта / доступные в Console способы оплаты фиатом) | Учётная запись Console |
| [air.akash.network](https://air.akash.network) | Нативные платежи в цепочке Akash (AKT / ACT) | **Keplr** |

Используйте **Air**, если хотите платить Keplr ончейн. Используйте **Console**, если предпочитаете обычную оплату через веб-интерфейс.

### Развёртывание

**Оплата через веб-интерфейс (Console)**

[![Deploy on Akash Console](https://raw.githubusercontent.com/akash-network/console/refs/heads/main/apps/deploy-web/public/images/deploy-with-akash-btn.svg)](https://console.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-thus-spoke-zakura)

**Нативные платежи Akash с помощью Keplr (Air)**

[Открыть этот шаблон в Air](https://air.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-thus-spoke-zakura)

Создайте развёртывание из шаблона, примите предложение, дождитесь, пока в журналах `app` будет видно, что `ths-server serve` работает, затем откройте URI **`app`** для панели статистики.

### См. также

- [Zakura на Akash](/guides/akash-network-zakura) — узел-валидатор основной сети/тестовой сети
- [Zebra на Akash](/guides/akash-network-zebra)
- Книга: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
