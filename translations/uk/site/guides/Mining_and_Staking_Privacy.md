<a href="https://github.com/zechub/zechub/edit/main/site/guides/Mining_and_Staking_Privacy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редагувати сторінку"/>
</a>

# Приватність [privacy] майнінгу [mining] і стейкінгу [staking]

Виплата вашому майнеру та ваш фіналізатор — це не одне й те саме. Ланцюг [chain] ніколи не пов’язує їх.

<div className="grid gap-3 my-5 sm:grid-cols-3">
  <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-700 dark:bg-emerald-950">
    <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Майнер</div>
    <div className="mt-1 text-lg font-semibold text-emerald-950 dark:text-emerald-50">Прозора виплата</div>
    <p className="mt-1 text-sm text-emerald-900 dark:text-emerald-100">Coinbase здійснює виплату на Zcash адресу. Історія t-адреси є публічною.</p>
  </div>
  <div className="rounded-xl border border-blue-300 bg-blue-50 p-4 dark:border-blue-700 dark:bg-blue-950">
    <div className="text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-300">Фіналізатор</div>
    <div className="mt-1 text-lg font-semibold text-blue-950 dark:text-blue-50">Ключ zfinv1</div>
    <p className="mt-1 text-sm text-blue-900 dark:text-blue-100">Ключ ed25519. Він підписує голоси. Це не Zcash адреса.</p>
  </div>
  <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-950">
    <div className="text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">Бонд [bond]</div>
    <div className="mt-1 text-lg font-semibold text-amber-950 dark:text-amber-50">Захищений [shielded] стейк</div>
    <p className="mt-1 text-sm text-amber-900 dark:text-amber-100">Зберігається в пулі стейкінгу. Вказує цільового фіналізатора.</p>
  </div>
</div>

## Важливий порядок дій

<div className="my-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-600 dark:bg-slate-800">
  <div className="flex flex-wrap items-center gap-2 font-semibold">
    <span className="rounded-full bg-emerald-600 px-3 py-1 text-sm text-white">1 Майнінг</span>
    <span className="text-slate-400">→</span>
    <span className="rounded-full bg-blue-600 px-3 py-1 text-sm text-white">2 Захист</span>
    <span className="text-slate-400">→</span>
    <span className="rounded-full bg-amber-600 px-3 py-1 text-sm text-white">3 Бонд</span>
  </div>
  <p className="mt-3 mb-0 text-slate-800 dark:text-slate-100">Якщо пропустити захист, приватний етап не відбудеться. Бонд не стирає прозорий coinbase.</p>
</div>

## Що є публічним

| Що | Публічне? | Чому |
|---|---|---|
| t-адреса майнера та історія coinbase | Так | Звичайні прозорі виходи |
| Ключ фіналізатора та zfinv1 | Так, після додавання до реєстру | Це необхідно для перевірки голосів |
| Сила голосу та банк винагород | Так | Публікуються для ключа фіналізатора, щоб можна було перевірити розподіл стейку |
| Яка прозора адреса профінансувала бонд | Ні, після захисту | Бонд витрачає захищені notes |
| Зв’язок між вашим майнером і фіналізатором | Не в ланцюзі | Протокол не записує його |

Суми стейку навмисно розкриваються. Для роботи системи загальна сума стейку та його розподіл між фіналізаторами мають бути публічно перевірними. Квантування (степені 10) і фіксовані періоди стейкінгу обмежують обсяг інформації про індивідуальний час або шаблони, що може витекти, водночас даючи змогу провести таку перевірку. Баланси Orchard без стейку залишаються приватними; стейкінг — це навмисне розкриття.

## Стейкайте на себе або на когось іншого

<div className="grid gap-3 my-4 sm:grid-cols-2">
  <div className="rounded-xl border border-slate-300 bg-white p-4 dark:border-slate-600 dark:bg-slate-800">
    <div className="font-semibold text-slate-900 dark:text-slate-50">Бонд на власного фіналізатора</div>
    <p className="mt-2 mb-0 text-sm text-slate-700 dark:text-slate-200">Найпростіший варіант. Ви зберігаєте роль оператора та бонд. Спостерігач усе одно не може лише за даними ланцюга довести, що t-адреса та zfinv1 належать одній особі.</p>
  </div>
  <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-950">
    <div className="font-semibold text-amber-950 dark:text-amber-50">Бонд на іншого учасника</div>
    <p className="mt-2 mb-0 text-sm text-amber-900 dark:text-amber-100">Сила голосу відображається під його ключем. Він отримує 10% комісії активного фіналізатора. Ви зберігаєте 90%, що нараховуються на бонд. Це спростовує очевидне припущення, що майнер, який отримує прозору виплату, і є тією самою особою, яка керує фіналізатором.</p>
  </div>
</div>

Група може майнити на окремі адреси для виплат, захищати кошти та створювати бонди між учасниками. Через це набагато складніше стверджувати за даними ланцюга, що «цей майнер — цей фіналізатор». Це не приховує, хто є фіналізаторами, і не приховує майнінг.

## Чого це не робить

<div className="my-4 rounded-xl border border-rose-300 bg-rose-50 p-4 dark:border-rose-700 dark:bg-rose-950">
  <div className="font-semibold text-rose-700 dark:text-rose-300">Не приховано</div>
  <ul className="mt-2 mb-0 text-rose-950 dark:text-rose-100">
    <li>Хто є фіналізаторами</li>
    <li>Яку силу голосу має кожен із них</li>
    <li>Ваша історія прозорого майнінгу</li>
    <li>Зв’язок, який ви створюєте поза ланцюгом: одна IP-адреса, один шаблон виплат, один оператор</li>
  </ul>
</div>

Цільовий zfinv1 міститься в дії стейкінгу. Тут приватність стосується джерела коштів, а не приховування ключа призначення.

## Коротко

Майніть. Захищайте. Потім створюйте бонд. Адреса майнера та ключ фіналізатора залишаються непов’язаними, якщо ви самі їх не поєднаєте.
