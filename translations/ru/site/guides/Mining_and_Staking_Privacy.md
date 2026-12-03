<a href="https://github.com/zechub/zechub/edit/main/site/guides/Mining_and_Staking_Privacy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Приватность майнинга и стейкинга

Выплата майнеру и ваш финализатор — не одно и то же. Цепочка никогда не связывает их.

<div className="grid gap-3 my-5 sm:grid-cols-3">
  <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-700 dark:bg-emerald-950">
    <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Майнер</div>
    <div className="mt-1 text-lg font-semibold text-emerald-950 dark:text-emerald-50">Прозрачная выплата</div>
    <p className="mt-1 text-sm text-emerald-900 dark:text-emerald-100">Coinbase выплачивает на Zcash адрес. История t-адреса общедоступна.</p>
  </div>
  <div className="rounded-xl border border-blue-300 bg-blue-50 p-4 dark:border-blue-700 dark:bg-blue-950">
    <div className="text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-300">Финализатор</div>
    <div className="mt-1 text-lg font-semibold text-blue-950 dark:text-blue-50">Ключ zfinv1</div>
    <p className="mt-1 text-sm text-blue-900 dark:text-blue-100">Ключ ed25519. Он подписывает голоса. Это не Zcash адрес.</p>
  </div>
  <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-950">
    <div className="text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">Заблокированный стейк</div>
    <div className="mt-1 text-lg font-semibold text-amber-950 dark:text-amber-50">Защищённый стейк</div>
    <p className="mt-1 text-sm text-amber-900 dark:text-amber-100">Хранится в пуле стейкинга. Указывает целевой финализатор.</p>
  </div>
</div>

## Важный порядок действий

<div className="my-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-600 dark:bg-slate-800">
  <div className="flex flex-wrap items-center gap-2 font-semibold">
    <span className="rounded-full bg-emerald-600 px-3 py-1 text-sm text-white">1 Майнить</span>
    <span className="text-slate-400">→</span>
    <span className="rounded-full bg-blue-600 px-3 py-1 text-sm text-white">2 Защитить</span>
    <span className="text-slate-400">→</span>
    <span className="rounded-full bg-amber-600 px-3 py-1 text-sm text-white">3 Заблокировать в стейк</span>
  </div>
  <p className="mt-3 mb-0 text-slate-800 dark:text-slate-100">Если пропустить защиту, приватный этап не состоится. Заблокированный стейк не стирает прозрачную coinbase.</p>
</div>

## Что видно всем

| Объект | Общедоступно? | Причина |
|---|---|---|
| t-адрес майнера и история coinbase | Да | Обычные прозрачные выходы |
| Ключ финализатора и zfinv1 | Да, после добавления в реестр | Они нужны для проверки голосов |
| Голосующая сила и банк вознаграждений | Да | Публикуются вместе с ключом финализатора, чтобы можно было проверить распределение стейка |
| Какой прозрачный адрес профинансировал заблокированный стейк | Нет, после защиты | Для заблокированного стейка расходуются защищённые notes |
| Связь между вашим майнером и финализатором | Не в цепочке | Протокол нигде её не записывает |

Суммы стейка раскрываются намеренно. Для проверки конструкции необходимо, чтобы общая сумма стейка и его распределение между финализаторами были общедоступны. Квантование (степени 10) и фиксированные окна стейкинга ограничивают утечку сведений об индивидуальном времени или шаблонах, сохраняя возможность такой проверки. Балансы незастейканных Orchard остаются приватными; стейкинг — это намеренное раскрытие.

## Стейкинг на себя или на другого участника

<div className="grid gap-3 my-4 sm:grid-cols-2">
  <div className="rounded-xl border border-slate-300 bg-white p-4 dark:border-slate-600 dark:bg-slate-800">
    <div className="font-semibold text-slate-900 dark:text-slate-50">Заблокировать стейк на своём финализаторе</div>
    <p className="mt-2 mb-0 text-sm text-slate-700 dark:text-slate-200">Самый простой вариант. Вы сохраняете роль оператора и заблокированный стейк. Наблюдатель всё равно не сможет доказать, что t-адрес и zfinv1 принадлежат одному человеку, располагая только данными из цепочки.</p>
  </div>
  <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-950">
    <div className="font-semibold text-amber-950 dark:text-amber-50">Заблокировать стейк на финализаторе другого участника</div>
    <p className="mt-2 mb-0 text-sm text-amber-900 dark:text-amber-100">Голосующая сила учитывается за их ключом. Они получают комиссию активного финализатора 10%. Вы сохраняете 90%, которые начисляются на заблокированный стейк. Это разрушает очевидное предположение, что майнер, получающий прозрачную выплату, — тот же человек, который управляет финализатором.</p>
  </div>
</div>

Группа может майнить, используя отдельные адреса для выплат, защищать средства и блокировать стейк между участниками. Так гораздо сложнее утверждать на основании данных из цепочки, что «этот майнер — этот финализатор». При этом личности финализаторов и сам майнинг остаются видимыми.

## Чего это не делает

<div className="my-4 rounded-xl border border-rose-300 bg-rose-50 p-4 dark:border-rose-700 dark:bg-rose-950">
  <div className="font-semibold text-rose-700 dark:text-rose-300">Не скрыто</div>
  <ul className="mt-2 mb-0 text-rose-950 dark:text-rose-100">
    <li>Кто является финализаторами</li>
    <li>Сколько голосующей силы у каждого</li>
    <li>Ваша прозрачная история майнинга</li>
    <li>Связь, которую вы создаёте вне цепочки: один IP-адрес, один шаблон выплат, один оператор</li>
  </ul>
</div>

Целевой zfinv1 указан в действии стейкинга. Здесь приватность касается источника средств, а не сокрытия ключа назначения.

## Кратко

Майнить. Защитить. Затем заблокировать в стейк. Адрес майнера и ключ финализатора остаются несвязанными, если только вы сами их не свяжете.
