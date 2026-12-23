<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Изменить страницу"/>
</a>

# MetaMask Zcash Snap: руководство по интеграции

> Храните и отправляйте защищённые ZEC из расширения браузера MetaMask, используя Zcash Snap от ChainSafe и веб-кошелёк WebZjs.

## Кратко

* ChainSafe Zcash Snap добавляет защищённые ZEC в MetaMask для настольных компьютеров (Chrome, Edge, Firefox). Отдельное программное обеспечение Zcash не требуется.
* Ваши ключи Zcash выводятся из вашей фразы восстановления MetaMask. Теперь эта фраза защищает и ваши ETH, и ваши ZEC.
* Управляйте ZEC через кошелёк WebZjs на webzjs.red.dev, а не в собственном списке активов MetaMask.
* Для вашего аккаунта создаётся единый адрес, поэтому отправители платят вам из наиболее приватного пула, который они поддерживают.
* Пополните его, выполнив своп (например, ETH на ZEC) или выведя ZEC с биржи на свой защищённый адрес.
* Восстановление: переустановите MetaMask и Snap, затем импортируйте существующую фразу восстановления.

## Основное объяснение

MetaMask Snap — это небольшое изолированное дополнение, которое добавляет MetaMask поддержку нового блокчейна. Zcash Snap, созданный ChainSafe и прошедший аудит Hacken, позволяет MetaMask выводить ключи Zcash из существующей фразы восстановления и подписывать транзакции Zcash.

Сам по себе MetaMask не отображает баланс ZEC. Вместо этого веб-кошелёк WebZjs подключается к Snap, синхронизируется с сетью Zcash через сервер lightwalletd и показывает ваши адреса и баланс. Защищённые доказательства вычисляются в браузере с помощью WebAssembly, поэтому отправка может занять некоторое время.

Ниже описаны установка Snap, подключение WebZjs, пополнение кошелька, отправка и получение средств, а также проверка компонентов вашего единого адреса.

## Полное руководство

Подробную инструкцию с наглядными пояснениями смотрите в этом [**руководстве YouTube**](https://www.youtube.com/watch?v=UJh9Ilkohdw): 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="Как пользоваться ZEC в MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

Теперь MetaMask поддерживает **защищённые Zcash (ZEC)** через **ChainSafe Zcash Snap**, позволяя отправлять, получать и управлять приватными ZEC прямо в браузерном кошельке. Решение прошло аудит **Hacken** и включено в **официальный каталог Snaps MetaMask**; отдельное программное обеспечение **Zcash не требуется** — нужны только MetaMask и Snap.

---

## **Предварительные требования**


> [**расширение MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (только для настольных компьютеров) — Chrome, Edge или Firefox.
> Аккаунт MetaMask — сид-фраза сохранена в надёжном месте; Snap выводит из неё ключи Zcash.  
> Стабильное подключение к интернету — для синхронизации с сетью Zcash.  
> Средства — ETH для свопа на ZEC или ZEC с биржи.

> **Совет:** защитите свою фразу восстановления MetaMask — она управляет и ETH, и ZEC.

---

## **1. Установка Zcash Snap**

1. Перейдите в [**каталог Snaps MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. Найдите [**«Zcash WebZjs Wallet»**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) или [**«WebZjs Zcash Snap»**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. Нажмите **«Установить/Добавить в MetaMask»**.
4. Подтвердите разрешения, например:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. Добавлять сеть не нужно**

Добавлять сеть Zcash в MetaMask не требуется. Форма **«Добавить сеть»** в MetaMask принимает только адреса RPC Ethereum-совместимых сетей (EVM) и проверяет идентификатор цепочки для каждого из них. У Zcash нет ни того, ни другого, поэтому сервер Zcash отклоняется с сообщением «Не удалось получить идентификатор цепочки. Проверьте правильность URL RPC». Snap и кошелёк WebZjs подключаются к Zcash самостоятельно.

Кошелёк WebZjs обращается к Zcash через `https://zjs.zec.rocks/mainnet` — сервер lightwalletd, совместимый с WebZjs (gRPC-web), который поддерживает [zec.rocks](https://zec.rocks) (@emersonian). Для тестовой сети используйте `https://zjs.zec.rocks/testnet`. Если вы самостоятельно запускаете веб-кошелёк WebZjs, укажите это значение для `LIGHTWALLETD_PROXY`.

---

## **3. Подключение к кошельку WebZjs**

1. Перейдите на [webzjs.red.dev](https://webzjs.red.dev) — сайт кошелька, указанный для этого Snap в каталоге Snaps MetaMask. Старый сайт webzjs.chainsafe.dev запрашивает другой Snap, который MetaMask отказывается устанавливать («Этот snap отсутствует в списке разрешённых»).  
2. Нажмите **«Подключить MetaMask Snap»**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Подтвердите подключение.  
4. Просмотрите сводку по аккаунту Zcash, включая:
   - Единые адреса и прозрачный адрес

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Дождитесь завершения синхронизации.




---

## **4. Пополнение кошелька**

> **Своп ETH -> ZEC** — воспользуйтесь такими сервисами, как **LeoDex**, и отправьте средства на защищённый адрес.  
> **Вывод с биржи** — выведите купленные ZEC на свой защищённый адрес WebZjs.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => Для **полной приватности** используйте защищённые адреса (z).

---

## **5. Отправка и получение ZEC**

1. В **WebZjs** перейдите в раздел **«Перевод баланса»**.  
2. Введите:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. Подтвердите транзакцию в MetaMask (подпишите транзакцию).  
5. После подтверждения полученные средства появятся в WebZjs.

---

## **6. Проверка и устранение неполадок**

> Проверьте **WebZjs**, чтобы увидеть актуальные балансы **(MetaMask не включает ZEC напрямую)** .  
> При возникновении проблем:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Совет по безопасности:** устанавливайте только **прошедший аудит кошелёк Zcash WebZjs Snap** из каталога Snaps MetaMask; перед подтверждением проверяйте разрешения.

---

## **7. Проверка компонентов адреса**

1. Перейдите в раздел **«Получить»** — по умолчанию будет показан ваш единый адрес.  
2. Скопируйте единый адрес и откройте [Zcash обозреватель блоков](https://mainnet.zcashexplorer.app/).  
3. Вставьте единый адрес в строку поиска.  
4. Вы увидите все компоненты единого адреса, в том числе:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Дополнительные примечания**

> Используйте [**последнюю версию MetaMask**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) — общедоступный выпуск поддерживает Snaps.  
> Вычисление защищённых доказательств может занять время: WebAssembly выполняет вычисления в браузере.  
> Восстановление несложное: установите MetaMask и Snap, затем импортируйте существующую сид-фразу.  
> По умолчанию Snap использует **защищённые ZEC**; прозрачные адреса **не являются основным вариантом**.  
> Для подтверждения транзакций используйте [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app).
