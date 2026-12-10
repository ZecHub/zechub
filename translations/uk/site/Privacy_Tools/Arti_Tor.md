# Arti: клієнт Tor у Rust

Arti — це переписаний клієнт Tor у Rust, створений проєктом Tor. Він має модульну структуру, може вбудовуватися в інші програми та готовий до використання у виробничому середовищі. Він використовує ті самі протоколи анонімності, що й реалізація мовою C, а мова забезпечує безпеку пам’яті.

> **Статус.** Останній випуск — Arti 2.6.0 (1 вересня 2026 року), згідно з оголошенням проєкту [Tor](https://blog.torproject.org/arti_2_6_0_released/). Керування перевантаженням і шифрування Counter Galois Onion тепер завжди ввімкнені. Запуск Arti у режимі **ретранслятора** ще розробляється, тож наразі це лише клієнт. **Офіційних попередньо зібраних бінарних файлів немає**: їх потрібно зібрати з вихідного коду, як описано нижче.

## Установлення та запуск Arti як SOCKS-проксі

<PointList>

<PointItem n="1" title="Установлення Rust">

Установіть робочий набір інструментів Rust із вебсайту [Rust](https://www.rust-lang.org/) (у Windows скористайтеся [rustup](https://rustup.rs/) і Visual Studio Build Tools), а потім перевірте його:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Клонування репозиторію Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Збирання бінарного файлу">

```sh
cargo build -p arti --release
```

Бінарний файл буде створено за адресою `target/release/arti`.

</PointItem>

<PointItem n="4" title="Запуск SOCKS-проксі">

```sh
./target/release/arti proxy -p 9150
```

Це запускає Arti як SOCKS5-проксі на порту 9150 — тому самому порту, який використовує Tor Browser.

</PointItem>

<PointItem n="5" title="Налаштування програм для роботи з проксі">

У налаштуваннях проксі браузера або іншої програми вкажіть SOCKS5-проксі `localhost:9150`. Після цього трафік цієї програми проходитиме через мережу Tor.

</PointItem>

</PointList>

## Як це працює

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Програма взаємодіє з Arti через SOCKS5, а Arti взаємодіє з мережею Tor, тож вихідний трафік анонімізується.

## Участь у розробці

Код зберігається в репозиторії [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Кодова база ще змінюється, тож із появою нових функцій очікуйте рефакторингу.

1. Створіть форк репозиторію на GitLab (для цього потрібен обліковий запис).
2. Додайте свій форк як віддалений репозиторій, замінивши `_name_` на своє ім’я користувача в GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Створіть запит на злиття зі свого форку за адресою `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Під час перевірки додавайте нові коміти замість перебазування зі squash. За потреби використовуйте коміти `fixup!` або `squash!`, щоб їх можна було автоматично об’єднати в один пізніше.
