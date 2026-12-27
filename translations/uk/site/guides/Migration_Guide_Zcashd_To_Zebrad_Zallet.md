# Посібник з міграції: з zcashd на Zebrad/Zallet

Традиційний повний вузол zcashd, який підтримували *Electric Coin Company (ECC)* / *Zodl*, замінили Zebra і Zallet. zcashd припинив роботу після завершення підтримки 18 липня 2026 року й більше не працює.

- Zebra — сучасна реалізація Rust протоколу Zcash, розроблена Zcash Foundation
- Zallet — легкий гаманець, створений для безперешкодної взаємодії з вузлами Zebra, розроблений Zodl

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![Diagram: zcashd splitting into zebrad for node duties and Zallet for wallet duties](/content-images/SJNBsSYTel-dfd19f34e4.webp)
</div>

Цей посібник проведе вас через міграцію з **zcashd** на **Zebrad** і **Zallet**, зокрема налаштування, імпорт гаманця та усунення поширених проблем міграції.

---

## zcashd припинив роботу 18 липня 2026 року

**Що це означає**

- zcashd припинив роботу після завершення підтримки 18 липня 2026 року. Він більше не синхронізуватиметься з верхівкою ланцюга й не зможе надсилати чи отримувати кошти. Це вже сталося, а не лише заплановано.
- Два завдання zcashd тепер розділено: **zebrad** — це повний вузол, а **Zallet** — гаманець.
- Якщо ваші системи залежать від інтерфейсу RPC zcashd, альтернативою є [Zakura](/zcash-tech/zakura-node) — повний вузол, створений на основі Zebra. Режим сумісності [zcashd](https://github.com/zakura-core/zakura/blob/main/docs/zcashd-compat.md) відтворює застарілий інтерфейс RPC zcashd, тож наявні гаманці та інтеграції продовжують працювати.
- Zallet перебуває в **бета-версії**. Між випусками можуть з’являтися несумісні зміни, а деякі методи zcashd JSON-RPC ще не реалізовано. Перш ніж покладатися на певний виклик, перевірте [матрицю статусу методів](https://zcash.github.io/zallet/).
- Якщо у вас іще є кошти в **Sprout**, спершу прочитайте попередження в кроці 6. Zallet не підтримує пул Sprout, а звичайний спосіб перемістити ці кошти вимагав запущеного zcashd.

**Навіщо мігрувати — не лише через припинення підтримки**

Навіть якщо не зважати на припинення підтримки, є вагомі причини перейти:
- Безпека й надійність: безпека роботи з пам’яттю та сучасні інструменти Rust зменшують ризик вразливостей.
- Продуктивність та ефективність: Zebrad розроблено для паралельного виконання, ефективнішого використання ресурсів і швидшої синхронізації.
- Модульна архітектура: розділення логіки вузла (Zebrad) та інтерфейсу гаманця (Zallet) забезпечує чіткіші межі й кращі шляхи оновлення.
- Сумісність із майбутньою екосистемою: інструменти, вдосконалення та решта екосистеми Zcash дедалі більше орієнтуватимуться на Zebrad/Zallet.
- Спокій: не доведеться й надалі користуватися застарілим компонентом без підтримки.

### Переходьмо до посібника з міграції

**1. Зробіть резервні копії всього**
* Зробіть резервну копію wallet.dat (або будь-якого іншого файла гаманця / сховища ключів) вашого вузла zcashd.

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![bash (1)](/content-images/SJ_0mUtTxg-1441185a72.svg)
</div>

* Збережіть файл zcash.conf і всі власні налаштування.
* Експортуйте копії RPC-скриптів чи автоматизацій, якими користуєтеся.
* Переконайтеся, що резервні копії справні (наприклад, спробуйте відкрити або перевірити їх в іншому середовищі).
* Перегляньте, на які методи JSON-RPC ви зараз покладаєтеся.
* Звірте їх із запланованою таблицею сумісності, яку підтримують на сайті підтримки [Zcash](https://z.cash/support/zcashd-deprecation/) 
* Підготуйтеся до змін або відсутності деяких методів (для частини з них можуть знадобитися обхідні рішення чи адаптація).

**2. Системні вимоги та місце на диску**
* Вимога до місця на диску — те, що часто недооцінюють. У серпні 2026 року ланцюг Zcash перевищив **270 GB**, тож звільніть щонайменше **300 GB**, бажано на SSD.
* Переконайтеся, що ваш комп’ютер має стабільне мережеве з’єднання, достатньо процесорної потужності й оперативної пам’яті.
* Підключення до інтернету 
* Якщо плануєте компілювати з вихідного коду, встановіть Rust і Cargo.

**3. Встановлення / налаштування Zebrad**
Можна завантажити готовий двійковий файл або зібрати його з вихідного коду.
* Zcash Foundation публікує випуски й двійкові файли для Zebra. Наприклад, можна скористатися скриптом встановлення або завантажити відповідний двійковий файл для своєї ОС.

* Зверніть увагу: у новіших версіях Zebra кінцеву точку RPC більше не ввімкнено за замовчуванням у [Docker.](https://zfnd.org/zebra-2-3-0-release/)

**Варіант A: встановлення готового двійкового файла**  
На **Linux**/**macOS**:

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![bash (2)](/content-images/HJhYu8Y6el-d2198f22c9.svg)
</div>

Так буде встановлено останню стабільну версію zebrad.

**Варіант B: збірка з вихідного коду**

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![bash (3)](/content-images/Syg8FUK6eg-b4557e52e0.svg)
</div>

Після збірки перемістіть двійковий файл у каталог, що входить до шляху пошуку команд:

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![migration 11](/content-images/BJ0zjLY6ll-f77354d701.webp)
</div>

**4. Налаштування та запуск**  
Згенеруйте типовий файл конфігурації:

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![migration2](/content-images/HJV1C8tTxx-5823395651.webp)
</div>

Налаштуйте **zebrad.toml** відповідно до своїх уподобань (адреса прослуховування, порти, каталог стану, кешування).

**Запустіть вузол:**

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/H1KPkvt6gl-864c48ca40.webp)
</div>

Вузол почне синхронізацію від генезису — залежно від обладнання та мережі це може тривати кілька годин або довше.

**5. Встановлення / налаштування Zallet (гаманця)**

Zallet створено як заміну гаманцевої частини zcashd.

Перегляньте сторінку Zallet GitHub / випуску, щоб завантажити двійкові файли.

**Або зберіть із вихідного коду:**

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/SyUFxvFTex-5bb10ee1d3.webp)
</div>

* Запустіть графічний інтерфейс або CLI (залежно від способу встановлення).
* Налаштуйте підключення до локального вузла Zebrad через RPC або кінцеву точку API.

**6. Імпорт гаманця zcashd до Zallet**

Для цього не потрібно, щоб zcashd працював. Zallet читає файл `wallet.dat` безпосередньо; це важливо, оскільки zcashd більше неможливо запустити.

> **Збережіть `wallet.dat`.** Під час міграції звітується про все, що неможливо перенести до гаманця Zallet, замість імпорту; ці ключові дані залишаються лише в `wallet.dat`. Не видаляйте його після міграції.

Спершу запустіть `zallet init-wallet-encryption`. Zallet шифрує ключові дані для ідентифікатора age, який має існувати до імпорту будь-яких ключів.

Потім конвертуйте конфігурацію та гаманець:

```bash
# translate zcash.conf into zallet.toml
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir -o /path/to/zallet/datadir/zallet.toml

# import wallet.dat into Zallet's wallet.db
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` доступний лише у збірках із функцією `zcashd-import`, а для читання `wallet.dat` потрібна утиліта `db_dump` з Berkeley DB 6.2 — саме цю версію використовував zcashd. Якщо у вас більше одного файла гаманця, виконайте команду окремо для кожного файла й під час наступних запусків додайте `--allow-multiple-wallet-imports`; кожен файл стане окремим набором облікових записів. Ваші `rpcuser` і `rpcpassword` не переносяться, оскільки JSON-RPC у Zallet за замовчуванням використовує автентифікацію за cookie; якщо вони потрібні, додайте облікові дані за допомогою `zallet add-rpc-user`.

**Що буде перенесено**

* Мнемонічні seed-фрази та похідні від них ключі, а облікові записи буде відновлено відповідно до гаманця zcashd
* Окремі імпортовані ключі витрачання Sapling та прозорі ключі
* Прозорі записи лише для перегляду, що містять відкритий ключ або скрипт погашення
* Дати створення облікових записів, щоб сканування ланцюга починалося з правильної висоти

**Що не буде перенесено.** Для цих даних буде зазначено кількість, але їх не буде імпортовано:

* **Ключі витрачання Sprout та кошти.** Zallet не підтримує пул Sprout. Задокументований спосіб перемістити кошти Sprout перед виведенням його з експлуатації вимагав zcashd, і тепер це вже неможливо. Якщо це стосується вас, перш ніж робити щось інше, зверніться на [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) або на [форум спільноти](https://forum.zcashcommunity.com/).
* Записи адресної книги
* Записи лише для перегляду, збережені без відкритого ключа або скрипту погашення, а також записи з нестиснутими відкритими ключами
* Гаманці regtest

**Резервне копіювання після імпорту.** Самої мнемонічної фрази недостатньо для повної резервної копії, оскільки імпортовані ключі зберігаються лише в базі даних гаманця. Зберігайте в надійному місці копії `wallet.db`, файла ідентифікатора шифрування age, зазначеного в параметрі `keystore.encryption_identity`, і мнемонічної фрази, а також збережіть оригінал `wallet.dat`. Зверніть увагу: `wallet.db` сам по собі не зашифрований: він містить історію транзакцій і ключі перегляду у відкритому вигляді, тож зберігайте резервну копію в безпечному місці.

**Повторне сканування та синхронізація гаманця**

* Після імпорту ключів Zallet ініціює повторне сканування ланцюга за допомогою Zebrad.
* Дайте Zallet час відновити ваш баланс та історію транзакцій.

**7. Перевірка балансу та синхронізації**

Після імпорту Zallet підключиться до вашого вузла Zebrad і повторно просканує Блокчейн.
Після завершення синхронізації ваші баланси та транзакції мають відображатися так само, як і раніше.

Перевірити статус синхронізації вузла можна командою:

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/SyIyVDY6xl-10d6bed7b8.webp)
</div>

Або перегляньте журнали.

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/r1HfVPF6gg-b6b76e9907.webp)
</div>

**8. Усунення несправностей**

<div className="overflow-x-auto my-8 rounded-2xl border border-slate-200 dark:border-slate-700">
  <table className="w-full min-w-full border-collapse text-sm">
    <thead className="bg-slate-100 dark:bg-slate-800">
      <tr>
        <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">Проблема</th>
        <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">Можлива причина</th>
        <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">Рішення</th>
      </tr>
    </thead>
    <tbody>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Zebrad не запускається</td>
        <td className="px-6 py-4">Порт зайнятий або помилкова конфігурація</td>
        <td className="px-6 py-4">Перевірте **zebrad.toml** і скористайтеся вільним портом</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Повільна синхронізація</td>
        <td className="px-6 py-4">Перевантаження мережі</td>
        <td className="px-6 py-4">Переконайтеся, що інтернет-з’єднання стабільне, перезапустіть Zebrad</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">У гаманці відсутні транзакції</td>
        <td className="px-6 py-4">Імпортовано не всі ключі</td>
        <td className="px-6 py-4">Повторно імпортуйте ключі або запустіть повторне сканування в Zallet</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Zallet не може підключитися до вузла</td>
        <td className="px-6 py-4">Вузол не запущений або неправильно вказано кінцеву точку</td>
        <td className="px-6 py-4">Запустіть Zebrad і перевірте правильність порту RPC</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Zallet аварійно завершує роботу</td>
        <td className="px-6 py-4">Застаріла збірка</td>
        <td className="px-6 py-4">Оновіть до останнього випуску з GitHub</td>
      </tr>
    </tbody>
  </table>
</div>

**9. Висновок**

Перехід з zcashd на Zebrad і Zallet забезпечить швидшу, безпечнішу та сучаснішу роботу з Zcash.
Завдяки безпеці на основі Rust, модульній архітектурі та кращим інструментам ця конфігурація допоможе вашому вузлу й гаманцю залишатися готовими до майбутнього, поки екосистема Zcash продовжує розвиватися.

Порада: Зберігайте ключі гаманця офлайн і регулярно створюйте резервні копії даних Zallet.
Відвідайте [zebra.zfnd.org](https://zebra.zfnd.org), щоб дізнатися про Zebra, а також зверніться до [Книги Zallet](https://zcash.github.io/zallet/) або репозиторію [Zallet](https://github.com/zcash/zallet), щоб дізнатися про Zallet. Розділ [«Міграція з zcashd»](https://zcash.github.io/zallet/) у Книзі Zallet є авторитетним довідковим джерелом для кроку 6.
