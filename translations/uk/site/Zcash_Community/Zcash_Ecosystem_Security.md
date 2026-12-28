<a href="https://github.com/Zechub/zechub/edit/main/site/Zcash_Community/Zcash_Ecosystem_Security.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Безпека екосистеми

## Керівник із безпеки екосистеми

Посаду керівника з безпеки екосистеми Zcash було створено завдяки grant ZCG, щоб забезпечити спеціалізовану інженерну підтримку безпеки для ширшої екосистеми Zcash — зокрема для отримувачів grant ZCG — поза межами ECC та ZF.

- **2022–2023:** [earthrise](https://forum.zcashcommunity.com/t/zcash-ecosystem-security-lead/42090) був першим керівником із безпеки екосистеми. Дізнайтеся більше на [zecsec.com](https://zecsec.com).
- **2024–2025:** ZCG обрала [Least Authority](https://leastauthority.com) для продовження роботи на цій посаді за новим [RFP](https://forum.zcashcommunity.com/t/rfp-zcash-ecosystem-security-lead-2023/45723). Оновлення можна знайти [тут](https://forum.zcashcommunity.com/t/grant-update-zcash-ecosystem-security-lead/47541).
- **2026:** Shielded Labs залучила [engaged Taylor Hornby](https://forum.zcashcommunity.com/t/shielded-labs-engages-taylor-hornby-as-security-consultant/55421) як консультанта з безпеки для посилення спроможностей Zcash у сфері безпеки.

## ZCG Ініціатива з безпеки та розкриття вразливостей

[ZCG Ініціатива з безпеки та розкриття вразливостей](https://forum.zcashcommunity.com/t/zcg-security-vulnerability-disclosure-initiative/55545) завершилася 26 травня 2026 року разом із програмою винагород за виявлення вразливостей. Звіти, подані до її завершення, залишаються підпорядкованими початковим умовам. Процес відповідального розкриття залишається відкритим для добросовісних повідомлень про вразливості через відповідні приватні канали. Докладніше див. в [ZCG оголошенні про завершення](https://forum.zcashcommunity.com/t/closing-the-zcg-vulnerability-bounty-program/55855).

## Останні оновлення безпеки (2026)

- **Zebra 4.4.1 (травень 2026):** випущено [критичне виправлення безпеки](https://forum.zcashcommunity.com/t/zebra-4-4-1-critical-security-fix/55588). Усім операторам вузлів рекомендовано негайно оновитися.
- **Zebra 4.3.1 (квітень 2026):** випущено [критичні виправлення безпеки, майнінг у Docker-контейнерах і посилення захисту CI](https://forum.zcashcommunity.com/t/zebra-4-3-1-critical-security-fixes-dockerized-mining-and-ci-hardening/55389).
- **Усунення кількох вразливостей (квітень 2026):** [успішно виправлено кілька вразливостей Zcash](https://forum.zcashcommunity.com/t/several-zcash-vulnerabilities-successfully-remediated/55388), не зачепивши коштів користувачів і приватності.
- **zcashd Рекомендація з безпеки (квітень 2026):** [рекомендація щодо зменшення поверхні для атак zcashd](https://forum.zcashcommunity.com/t/advisory-reduce-your-zcashd-attack-surface-by-shielding-it-behind-zebra/55390) шляхом спрямування трафіку через Zebra.

## Відповідальне розкриття

Electric Coin Company та Zcash Foundation дотримуються цього стандарту [відповідального розкриття](https://github.com/RD-Crypto-Spec/Responsible-Disclosure/tree/d47a5a3dafa5942c8849a93441745fdd186731e6) з таким відхиленням:

> "Zcash — це технологія, що забезпечує високий рівень приватності. Notes шифруються для їхнього адресата, а грошова база зберігається за допомогою доказів із нульовим розголошенням, які, за задумом, може створити лише справжній власник Zcash. Якщо це не спрацює і виникне помилка, що дає змогу підробляти кошти, її можуть використати так, що аналітики Блокчейну не матимуть жодного способу визначити зловмисника або з’ясувати, які саме дані в Блокчейні використали для експлуатації помилки. Тому відкотити зміни до цього моменту, як це робили в подібних випадках у деяких інших проєктах, буде неможливо. Стандарт описує процедуру для осіб, які повідомляють про вразливості, зокрема надання всіх подробиць проблеми, необхідних для її відтворення. Це потрібно, наприклад, коли зовнішній дослідник демонструє та доводить, що проблема безпеки справді існує і справді має заявлений вплив, — це дає команді розробки змогу точно визначити пріоритетність проблеми та усунути її. Однак у разі помилки, що дає змогу підробляти кошти, як і у випадку CVE-2019-7167, ми можемо вирішити не включати ці подробиці до звітів партнерам до скоординованого випуску, якщо будемо впевнені, що вони вразливі."

## Ресурси з безпеки

- [Zcash Рекомендації з безпеки](https://github.com/zcash/zcash/security/advisories)
- [Zebra Рекомендації з безпеки](https://github.com/ZcashFoundation/zebra/security/advisories)
- [Повідомити про вразливість у zcash/zcash](https://github.com/zcash/zcash/security/policy)
- [Повідомити ZF про вразливість](https://github.com/ZcashFoundation/zebra/security/policy)
