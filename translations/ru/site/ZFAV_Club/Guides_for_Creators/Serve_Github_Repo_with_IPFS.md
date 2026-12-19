<a href="https://github.com/Zechub/zechub/edit/main/site/ZFAV_Club/Guides_for_Creators/Serve_Github_Repo_with_IPFS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редактировать страницу"/>
</a>

# Размещение репозитория GitHub с помощью IPFS

## Введение

В этом руководстве мы узнаем, как создать URL, по которому можно клонировать ваш репозиторий GitHub, размещённый с использованием CID IPFS.

Это полезно, чтобы обеспечить доступность контента независимо от географического региона, устойчивость к цензуре и постоянную резервную копию важной информации!

Примечание: данные, загруженные в IPFS, доступны всем пользователям сети. При необходимости вы можете локально зашифровать личные или конфиденциальные данные.

## Установка Kubo IPFS

Следуйте инструкциям по установке, приведённым [здесь](https://docs.ipfs.tech/install/command-line/#install-official-binary-distributions)

В этом примере мы используем Linux, доступны и другие версии для ОС.

Убедитесь, что установка прошла успешно, выполнив команду   ipfs –version

## Клонирование репозитория

Для начала выберите репозиторий Git, который хотите разместить, и клонируйте его:

Выполните команду: «git clone https://github.com/zechub/zechub”

![https://i.ibb.co/HxFX37b/Screenshot-from-2023-05-20-14-14-46.png](/content-images/Screenshot-from-2023-05-20-14-14-46-8503afccc3.webp)

Теперь подготовьте его к клонированию через IPFS.

cd zechub git update-server-info

Распакуйте объекты Git:

![](/content-images/image-2024-04-20-175848513-2ceb90dd7b.webp)

Это позволит IPFS удалять дубликаты объектов, если позднее вы обновите репозиторий Git.

## Добавление в IPFS

После этого репозиторий будет готов к размещению. Осталось только добавить его в IPFS:

$ pwd

/code/myrepo

$ ipfs add -r 

![https://i.ibb.co/LJgK1q3/Screenshot-from-2023-05-20-14-22-38.png](/content-images/Screenshot-from-2023-05-20-14-22-38-3fc2f72d91.webp)

Полученный CID: Qmbgqox5g3614gjTb43s5mdSmmk95aGWWA9EHksL2T91A2

![https://i.ibb.co/GvhCLwn/Screenshot-from-2023-05-20-14-26-34.png](/content-images/Screenshot-from-2023-05-20-14-26-34-6e00fee828.webp)

Отлично! Теперь ваш репозиторий загружен в сеть.

## Клонирование с помощью IPFS

Теперь вы можете получить репозиторий GitHub с помощью команды:

git clone http://ipfs.io/ipfs/yourCID

Также можно искать и получать данные с помощью локального узла IPFS.

Заключительное примечание: папка репозитория в IPFS не обновляется вместе с исходным репозиторием GitHub. Рекомендуется регулярно загружать папку заново.
