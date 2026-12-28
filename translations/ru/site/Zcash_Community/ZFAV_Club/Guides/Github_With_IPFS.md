<a href="https://github.com/Zechub/zechub/edit/main/site/Zcash_Community/ZFAV_Club/Guides/Github_With_IPFS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Размещение репозитория GitHub с помощью IPFS 

## Введение

В этом руководстве мы узнаем, как создать URL-адрес, по которому можно клонировать репозиторий GitHub, размещённый с использованием CID IPFS. Это полезно, чтобы обеспечить доступность содержимого независимо от географического региона, устойчивость к цензуре и постоянную резервную копию ценной информации!

Примечание: данные, загруженные в IPFS, доступны *всем* пользователям сети. Личные и конфиденциальные данные можно зашифровать локально.


## Установка IPFS Kubo

Следуйте инструкциям по установке [здесь](https://docs.ipfs.tech/install/command-line/#install-official-binary-distributions)

В этом примере мы используем Linux; доступны версии и для других ОС.

Проверьте успешность установки с помощью команды "ipfs --version"


## Клонирование репозитория

Для начала выберите репозиторий Git, который хотите разместить, и клонируйте его:

Выполните команду: "git clone https://github.com/zechub/zechub"

![](/content-images/Screenshot-from-2023-05-20-14-14-46-8503afccc3.webp)


Теперь подготовьте его к клонированию через IPFS.

cd zechub
git update-server-info


Распакуйте объекты Git:

mv objects/pack/*.pack .
git unpack-objects < *.pack
rm -f *.pack objects/pack/*

Это позволит IPFS дедуплицировать объекты, если позднее вы обновите репозиторий Git.


## Добавление в IPFS 

После этого репозиторий готов к размещению. Осталось только добавить его в IPFS:

$ pwd

/code/myrepo

$ ipfs add -r .

![](/content-images/Screenshot-from-2023-05-20-14-22-38-3fc2f72d91.webp)

Полученный CID: Qmbgqox5g3614gjTb43s5mdSmmk95aGWWA9EHksL2T91A2

![](/content-images/Screenshot-from-2023-05-20-14-26-34-6e00fee828.webp)

Отлично! Теперь ваш репозиторий загружен в сеть.


## Клонирование с помощью IPFS 

Теперь вы можете получить репозиторий GitHub с помощью команды:

git clone http://ipfs.io/ipfs/"yourCID"

Кроме того, вы можете искать и получать его с помощью локального узла IPFS.

Заключительное примечание: папка репозитория на IPFS не обновляется вместе с исходным репозиторием GitHub. Рекомендуется регулярно загружать папку заново.
