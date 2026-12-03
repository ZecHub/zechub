<a href="https://github.com/zechub/zechub/edit/main/site/guides/Mining_and_Staking_Privacy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редактировать страницу"/>
</a>

# Конфиденциальность майнинга и стейкинга

Выплата вам как майнеру и ваш финализатор — разные сущности. Блокчейн никогда не связывает их.

<div className="grid gap-3 my-5 sm:grid-cols-3">
  <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-700 dark:bg-emerald-950">
    <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Майнер</div>
    <div className="mt-1 text-lg font-semibold text-emerald-950 dark:text-emerald-50">Прозрачная выплата</div>
    <p className="mt-1 text-sm text-emerald-900 dark:text-emerald-100">Coinbase-транзакция выплачивает вознаграждение на адрес Zcash. История t-адреса публична.</p>
  </div>
  <div className="rounded-xl border border-blue-300 bg-blue-50 p-4 dark:border-blue-700 dark:bg-blue-950">
    <div className="text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-300">Финализатор</div>
    <div className="mt-1 text-lg font-semibold text-blue-950 dark:text-blue-50">Ключ zfinv1</div>
    <p className="mt-1 text-sm text-blue-900 dark:text-blue-100">Ключ ed25519. Он подписывает голоса. Это не адрес Zcash.</p>
  </div>
  <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-950">
    <div className="text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">Заблокированный стейк (bond)</div>
    <div className="mt-1 text-lg font-semibold text-amber-950 dark:text-amber-50">Защищённый стейк</div>
    <p className="mt-1 text-sm text-amber-900 dark:text-amber-100">Находится в пуле стейкинга. Указывает целевого финализатора.</p>
  </div>
</div>

## Важный порядок

<div className="my-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-600 dark:bg-slate-800">
  <div className="flex flex-wrap items-center gap-2 font-semibold">
    <span className="rounded-full bg-emerald-600 px-3 py-1 text-sm text-white">1 Майнинг</span>
    <span className="text-slate-400">→</span>
    <span className="rounded-full bg-blue-600 px-3 py-1 text-sm text-white">2 Перевод в защищённый пул</span>
    <span className="text-slate-400">→</span>
    <span className="rounded-full bg-amber-600 px-3 py-1 text-sm text-white">3 Блокировка стейка</span>
  </div>
  <p className="mt-3 mb-0 text-slate-800 dark:text-slate-100">Если пропустить перевод в защищённый пул, приватного этапа не будет. Блокировка стейка не стирает прозрачную coinbase-транзакцию.</p>
</div>

## Что является публичным

| Сущность | Публичная? | Почему |
|---|---|---|
| t-адрес майнера и история наград за блок | Да | Обычные прозрачные выходы |
| Ключ финализатора и zfinv1 | Да, после появления в реестре | Это необходимо для проверки голосов |
| Вес голоса и накопленные вознаграждения | Да | Публикуются для ключа финализатора, чтобы можно было проверить распределение стейка |
| С какого прозрачного адреса поступили средства для стейка | Нет, после перевода в защищённый пул | При блокировке стейка расходуются защищённые записи о суммах (note) |
| Связь между вашим майнером и финализатором | Не в цепочке | Протокол нигде её не записывает |

Суммы в стейкинге намеренно раскрываются. Для этой схемы необходимо, чтобы общий объём стейкинга и его распределение между финализаторами можно было публично проверить. Квантование (степени 10) и фиксированные периоды стейкинга ограничивают объём раскрываемой информации об индивидуальных сроках или паттернах, сохраняя возможность такой проверки. Балансы Orchard вне стейкинга остаются приватными; стейкинг является намеренным раскрытием информации.

## Делегирование себе или другому участнику

<div className="grid gap-3 my-4 sm:grid-cols-2">
  <div className="rounded-xl border border-slate-300 bg-white p-4 dark:border-slate-600 dark:bg-slate-800">
    <div className="font-semibold text-slate-900 dark:text-slate-50">Делегирование стейка собственному финализатору</div>
    <p className="mt-2 mb-0 text-sm text-slate-700 dark:text-slate-200">Самый простой вариант. Вы остаётесь оператором и владельцем заблокированного стейка. Наблюдатель всё равно не может доказать, что t-address и zfinv1 принадлежат одному человеку, основываясь лишь на данных блокчейна.</p>
  </div>
  <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-950">
    <div className="font-semibold text-amber-950 dark:text-amber-50">Делегирование стейка другому участнику</div>
    <p className="mt-2 mb-0 text-sm text-amber-900 dark:text-amber-100">Право голоса отображается под его ключом. Он получает комиссию активного финализатора в размере 10%. Вам остаются 90%, начисляемые на заблокированный стейк. Это разрушает очевидное предположение, что майнер, получающий прозрачную выплату, — тот же человек, который управляет финализатором.</p>
  </div>
</div>

Участники группы могут майнить с выплатами на отдельные адреса, переводить средства в защищённый пул и делегировать стейк друг другу. Это значительно усложняет вывод «этот майнер — этот финализатор» на основе данных блокчейна. Это не скрывает, кто является финализаторами, и не скрывает майнинг.

## Чего это не делает

<div className="my-4 rounded-xl border border-rose-300 bg-rose-50 p-4 dark:border-rose-700 dark:bg-rose-950">
  <div className="font-semibold text-rose-700 dark:text-rose-300">Не скрывается</div>
  <ul className="mt-2 mb-0 text-rose-950 dark:text-rose-100">
    <li>Кто является финализаторами</li>
    <li>Какой силой голоса обладает каждый из них</li>
    <li>Ваша прозрачная история майнинга</li>
    <li>Связь, созданная вами вне цепочки: один IP, один шаблон выплат, один оператор</li>
  </ul>
</div>

Целевой zfinv1 находится внутри действия стейкинга. Конфиденциальность здесь касается источника средств, а не сокрытия ключа назначения.

## Кратко

Майните. Переводите средства в защищённый пул. Затем блокируйте стейк. Адрес майнера и ключ финализатора остаются несвязанными, пока вы сами их не свяжете.
