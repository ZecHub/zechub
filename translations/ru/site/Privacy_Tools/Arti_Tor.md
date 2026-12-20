# Arti: клиент Tor на Rust

Arti — переписанная на Rust версия клиента Tor проекта Tor. Он спроектирован как модульное, встраиваемое и готовое к промышленному использованию решение с теми же протоколами анонимности, что и реализация на C, и безопасностью памяти, обеспечиваемой языком.

> **Статус.** Последняя версия — Arti 2.6.0 (1 сентября 2026 года), согласно объявлению проекта [Tor](https://blog.torproject.org/arti_2_6_0_released/). Управление перегрузкой и шифрование Counter Galois Onion теперь всегда включены. Разработка режима **ретранслятора** для Arti ещё продолжается, поэтому сейчас это только клиент. **Официальных готовых бинарных файлов нет**: их нужно собрать из исходного кода, как описано ниже.

## Установка и запуск Arti в качестве SOCKS-прокси

<PointList>

<PointItem n="1" title="Установка Rust">

Установите рабочую цепочку инструментов Rust с сайта [Rust](https://www.rust-lang.org/) (в Windows используйте [rustup](https://rustup.rs/) и Visual Studio Build Tools), затем проверьте её:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Клонирование репозитория Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Сборка бинарного файла">

```sh
cargo build -p arti --release
```

Бинарный файл будет создан в `target/release/arti`.

</PointItem>

<PointItem n="4" title="Запуск SOCKS-прокси">

```sh
./target/release/arti proxy -p 9150
```

Это запустит Arti в качестве SOCKS5-прокси на порту 9150 — том же порту, который использует браузер Tor.

</PointItem>

<PointItem n="5" title="Настройка приложений">

В настройках прокси браузера или другого приложения укажите SOCKS5-прокси `localhost:9150`. После этого трафик приложения будет проходить через сеть Tor.

</PointItem>

</PointList>

## Как это устроено

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Приложение взаимодействует с Arti через SOCKS5, а Arti подключается к сети Tor, поэтому исходящий трафик анонимизируется.

## Участие в разработке

Код находится в репозитории [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Кодовая база всё ещё меняется, поэтому по мере добавления функций ожидается рефакторинг.

1. Создайте форк репозитория на GitLab (для этого нужна учётная запись).
2. Добавьте свой форк как удалённый репозиторий, заменив `_name_` своим именем пользователя GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Создайте запрос на слияние из своего форка на `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Во время проверки добавляйте новые коммиты, не выполняя перебазирование и объединение коммитов. При необходимости используйте коммиты `fixup!` или `squash!`, чтобы их можно было автоматически объединить позднее.
