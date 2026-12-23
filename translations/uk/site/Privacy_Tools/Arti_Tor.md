# Arti: клієнт Tor у Rust

Arti — це переписаний мовою Rust клієнт Tor від проєкту Tor. Він модульний, вбудовуваний і готовий до використання у production. Він використовує ті самі протоколи анонімності, що й реалізація мовою C, а також забезпечує безпеку пам’яті завдяки мові програмування.

> **Статус.** Останній випуск — Arti 2.6.0 (1 вересня 2026 року), згідно з [Tor оголошенням проєкту](https://blog.torproject.org/arti_2_6_0_released/). Керування перевантаженням і шифрування Counter Galois Onion тепер завжди ввімкнені. Запуск Arti як **ретранслятора** все ще розробляється, тож наразі це лише клієнт. **Офіційних попередньо зібраних бінарних файлів немає**: збирайте його з вихідного коду, як описано нижче.

## Встановлення та запуск Arti як SOCKS-проксі

<PointList>

<PointItem n="1" title="Install Rust">

Встановіть робочий набір інструментів Rust із сайту [Rust](https://www.rust-lang.org/) (у Windows скористайтеся [rustup](https://rustup.rs/) та Visual Studio Build Tools), а потім перевірте його:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Clone the Arti repository">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Build the binary">

```sh
cargo build -p arti --release
```

Бінарний файл буде створено в `target/release/arti`.

</PointItem>

<PointItem n="4" title="Start the SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

Ця команда запускає Arti як SOCKS5-проксі на порту 9150 — тому самому порту, який використовує браузер Tor.

</PointItem>

<PointItem n="5" title="Point your applications at it">

У налаштуваннях проксі браузера чи іншої програми вкажіть SOCKS5-проксі `localhost:9150`. Тоді трафік цієї програми проходитиме через мережу Tor.

</PointItem>

</PointList>

## Як це працює

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Програма взаємодіє з Arti через SOCKS5, а Arti — з мережею Tor, тож ваш трафік анонімізується під час передавання назовні.

## Як долучитися

Код міститься в репозиторії [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Кодова база все ще змінюється, тож зі зростанням кількості функцій очікуйте рефакторингу.

1. Створіть форк репозиторію на GitLab (для цього потрібен обліковий запис).
2. Додайте свій форк як віддалений репозиторій, замінивши `_name_` на своє ім’я користувача GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Створіть запит на злиття зі свого форку за адресою `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Під час перевірки додавайте нові коміти замість перебазування та об’єднання комітів; за потреби використовуйте коміти `fixup!` або `squash!`, щоб їх можна було автоматично об’єднати пізніше.
