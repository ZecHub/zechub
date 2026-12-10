<a href="https://github.com/Zechub/zechub/edit/main/site/ZFAV_Club/Guides_for_Creators/Serve_Github_Repo_with_IPFS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редагувати сторінку"/>
</a>

# Розміщення репозиторію GitHub за допомогою IPFS

## Вступ

У цьому посібнику ми дізнаємося, як створити URL-адресу, за якою можна клонувати ваш репозиторій GitHub, розміщений за допомогою CID IPFS.

Це корисно, щоб забезпечити доступність вмісту незалежно від географічного регіону, стійкість до цензури та постійне резервне копіювання цінної інформації!

Примітка: Дані, завантажені на IPFS, доступні всім користувачам мережі. Ви можете зашифрувати особисті/чутливі дані локально.

## Встановлення Kubo IPFS

Дотримуйтеся інструкцій зі встановлення, наведених [тут](https://docs.ipfs.tech/install/command-line/#install-official-binary-distributions)

У цьому прикладі ми використовуємо Linux, доступні й версії для інших ОС.

Перевірте успішність встановлення за допомогою ipfs –version

## Клонування репозиторію

Для початку виберіть репозиторій Git, який хочете розмістити, і клонуйте його:

Виконайте команду: “git clone https://github.com/zechub/zechub”

![https://i.ibb.co/HxFX37b/Screenshot-from-2023-05-20-14-14-46.png](/content-images/Screenshot-from-2023-05-20-14-14-46-8503afccc3.webp)

Тепер підготуйте його до клонування через IPFS.

cd zechub git update-server-info

Розпакуйте об’єкти Git:

![](/content-images/image-2024-04-20-175848513-2ceb90dd7b.webp)

Це дасть змогу IPFS дедуплікувати об’єкти, якщо згодом ви оновите репозиторій Git.

## Додавання до IPFS

Після цього репозиторій буде готовий до розміщення. Залишилося лише додати його до IPFS:

$ pwd

/code/myrepo

$ ipfs add -r 

![https://i.ibb.co/LJgK1q3/Screenshot-from-2023-05-20-14-22-38.png](/content-images/Screenshot-from-2023-05-20-14-22-38-3fc2f72d91.webp)

Отриманий CID: Qmbgqox5g3614gjTb43s5mdSmmk95aGWWA9EHksL2T91A2

![https://i.ibb.co/GvhCLwn/Screenshot-from-2023-05-20-14-26-34.png](/content-images/Screenshot-from-2023-05-20-14-26-34-6e00fee828.webp)

Чудово! Тепер ваш репозиторій завантажено в мережу.

## Клонування за допомогою IPFS

Тепер ви маєте змогу отримати репозиторій GitHub за допомогою:

git clone http://ipfs.io/ipfs/yourCID

Також ви можете шукати й отримувати його за допомогою локального вузла IPFS.

Наостанок: Папка репозиторію на IPFS не оновлюється разом із фактичним репозиторієм на GitHub. Рекомендуємо регулярно повторно завантажувати папку.
