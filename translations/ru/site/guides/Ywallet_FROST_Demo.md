# Демонстрация Ywallet FROST

> **Ywallet больше не поддерживается.** Разработчик подтвердил, что Ironwood (NU6.3) не будет обновляться, поэтому программа больше не может следить за цепочкой, а описанные ниже шаги невозможно выполнить в основной сети. Эта страница сохранена для справки. Zkool, созданный тем же разработчиком, — поддерживаемый преемник, который поддерживает мультиподпись FROST.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/3IZgxDqQNbw"
    title="Демонстрация транзакции FROST + Ywallet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## Скомпилируйте исполняемые файлы FROST

[GitHub ссылка](https://github.com/ZcashFoundation/frost-zcash-demo)

Используйте указанный выше репозиторий и следуйте инструкциям по компиляции:

```bash
cargo build --bin trusted-dealer
cargo build --bin dkg
cargo build --bin coordinator
cargo build --bin participant
```

Исполняемые файлы будут находиться в папке target.

## Создайте UA FROST

`./generateFROST_UA.sh`



## Импортируйте UFVK в Ywallet

Accounts -> нажмите + и вставьте UFVK из шага выше

## Создайте транзакцию с помощью Ywallet

Вставьте любой UA и отправьте транзакцию. Сохраните файл.

## Начните процедуру подписания FROST

`./signFROST_tx.sh rawtxs/mytx signedtxs/mysignedtx`

первый ввод — путь к необработанной транзакции из предыдущего шага  
второй ввод — путь и имя подписанной транзакции, которую вы хотите передать в сеть  
Здесь вы указываете FROST, какую транзакцию должны подписать все участники

## Запустите координатор

`./runCoordinator.sh`

Он координирует подписи участников и создает групповую подпись

## Попросите каждого участника подписать эту транзакцию

```bash
./participantSign.sh key-package-1.json
./participantSign.sh key-package-2.json
```

## Завершите подписание транзакции

В окне координатора скопируйте выведенную групповую подпись и вставьте ее в окно подписания FROST.  
Это завершит подписание FROST и создаст файл «mysingedtx».


## Передайте транзакцию в сеть с помощью Ywallet

Нажмите «More» в правом нижнем углу Ywallet и выберите «Broadcast». Найдите «mysignedtx» и нажмите «ОК».

Если все пройдет успешно, вы получите идентификатор транзакции :)
