<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Wallet_Birthday_Height.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# 지갑 생일 블록 높이

> 지갑이 잔액을 다시 구성할 때 검색을 시작하는 블록입니다. 복구 문구와 함께 적어 두세요.

이 문서에서 알아볼 내용: 생일 블록 높이란 무엇인지, 거래정보 보호 지갑에 왜 필요한지, 너무 늦거나 이르면 어떤 문제가 생기는지, 그리고 ZODL, Zkool, zingo-cli 및 Zallet에서 찾거나 추정하고 수정하는 방법입니다.

지갑의 생일 블록 높이는 블록 번호로, 체인에서 지갑이 자체 거래를 찾기 시작하는 지점입니다. [ZIP 326](https://zips.z.cash/zip-0326)에서는 이를 계정이 자금을 받을 수 있었던 첫 블록의 하한으로 정의하며, 지갑이 그 값을 알고 있어야 합니다. 지갑을 만들면 앱이 생일 블록 높이를 기록합니다. 복구 문구나 viewing key로 지갑을 복원할 때는 대개 이 값을 다시 입력해야 합니다. 복구 문구에는 생일 블록 높이가 들어 있지 않기 때문입니다.

중요한 이유: 생일 블록 높이가 너무 늦으면 복원한 지갑에 잔액이 실제보다 적게 표시되거나 0으로 표시됩니다. 자금은 체인에 안전하게 남아 있습니다. 반대로 너무 이르면 몇 분이면 끝날 복원에 몇 시간이 걸릴 수 있습니다. 복구 문구를 백업할 때 이 숫자를 함께 적어 두면 몇 초면 충분하며 두 문제를 모두 피할 수 있습니다.

## 요약

- 생일 블록 높이는 지갑이 검색을 시작하는 블록입니다. 지갑의 첫 거래가 포함된 블록과 같거나 그보다 낮아야 합니다.
- 너무 늦으면 그보다 먼저 받은 결제를 찾지 못해 잔액이 잘못 표시됩니다. 자금은 여전히 있습니다. 더 이른 높이로 복원하거나 다시 검색하세요.
- 너무 이르면 놓치는 것은 없고, 첫 동기화에 시간이 더 걸립니다.
- 복구 문구에는 생일 블록 높이가 포함되지 않습니다. ZODL에서는 복구 문구 화면에 표시되고, Zkool에서는 “생일 높이”라고 부르며, zingo-cli에서는 `--birthday`를 사용하고, Zallet에서는 계정을 복구할 때 `birthday_height`가 필요합니다.
- 모르는 경우 확실히 더 이른 높이를 선택하세요. ZODL의 월 단위 추정, 위키의 [Wallet Birthday 도구](https://zechub.wiki/tools?tool=wallet-birthday) 또는 사용을 시작하기 전에 있었던 네트워크 업그레이드의 높이를 이용할 수 있습니다.

## 비유로 이해하기

우편물 보관실에 지금까지 자신에게 온 편지를 모두 찾아 달라고 요청한다고 상상해 보세요. 봉투 겉면에는 이름이 없으므로 직원은 기록에 있는 모든 봉투에 열쇠를 대 봐야 합니다. “이사 온 날부터 찾아 주세요”라고 하면 검색이 빠르고 빠짐없습니다. “지난달부터 찾아 주세요”라고 하면 그보다 오래된 편지는 확인하지 않습니다. “건물이 문을 연 날부터 찾아 주세요”라고 하면 빠지는 편지는 없지만 검색에 훨씬 오래 걸립니다.

## 거래정보 보호 지갑에 시작 지점이 필요한 이유

거래정보 보호 결제는 수신자만 해독할 수 있도록 암호화되며, 체인에는 어떤 출력이 누구에게 속하는지 표시되지 않습니다. 지갑은 각 거래정보 보호 출력을 viewing key로 해독해 보고, 해독에 성공한 출력을 보관하는 시험 복호화로 자체 자금을 찾습니다([ZIP 307](https://zips.z.cash/zip-0307)). 라이트 지갑은 검색하는 모든 블록의 데이터를 라이트 지갑 서버에서 내려받아야 하므로, 검색에는 시간뿐 아니라 대역폭도 듭니다.

생일 블록 높이는 지갑이 안전하게 검색을 시작할 지점을 알려 줍니다. Zkool 문서에서는 생일 높이 이전의 블록을 건너뛴다고 설명합니다. 그 이전 블록에는 확인해야 할 거래가 수백만 개 있을 수 있기 때문입니다. 또한 지갑은 생일 블록 바로 전 블록 시점의 노트 커밋먼트 트리 상태를 보관합니다. 그래야 나중에 찾은 노트를 사용할 때 필요한 Merkle 경로를 만들 수 있습니다. Zcash 지갑 라이브러리에서는 이 트리 상태가 생일 기록의 일부입니다([`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html)).

복구 문구에는 생일 블록 높이를 담을 수 없습니다. [BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) 문구는 무작위 엔트로피와 체크섬만 인코딩하므로 생일 블록 높이는 별도로 기록해야 합니다. ZODL에서는 백업을 24개 단어와 선택 항목인 블록 높이, 즉 지갑 생일을 함께 기록하는 것으로 설명합니다([ZODL 지원](https://support.zodl.com/article/12-backing-up-zodl)).

## 너무 늦거나 너무 이른 경우

| 입력한 생일 블록 높이 | 결과 | 조치 |
|---|---|---|
| 첫 거래와 같거나 약간 이전 | 모든 거래를 찾으며 동기화 시간이 가능한 한 짧습니다 | 조치할 필요 없음 |
| 첫 거래보다 훨씬 이전 | 모든 거래를 찾지만 첫 동기화에 시간이 더 걸리고 데이터를 더 많이 사용합니다 | 조치할 필요 없음, 또는 끝날 때까지 기다리기 |
| 첫 거래보다 이후 | 생일 블록 높이 전에 받은 자금을 찾지 못해 잔액과 거래 내역이 잘못 표시됩니다 | 더 이른 높이로 복원하거나 다시 검색하세요(아래 참조) |

ZIP 326에서는 지갑이 넉넉히 이른 생일 블록 높이를 사용해도 전통적으로 안전했다고 설명합니다. Zkool 안내서도 사용자 관점에서 같은 내용을 말합니다. 값이 정확할 필요는 없지만 실제 생일 높이보다 낮아야 합니다.

생일 블록 높이가 늦어서 보이지 않는 자금도 잃어버린 것이 아닙니다. 자금은 여전히 체인에 있고 키로 제어할 수 있습니다. 지갑이 해당 블록들을 검색하지 않았을 뿐입니다.

지갑은 생일 블록 높이를 기준으로 검색할 풀도 결정합니다. 아직 초안인 ZIP 326에서는 Ironwood 업그레이드 이후에 생일이 설정된 계정에 대해 Orchard 풀을 아예 검색하지 말라고 지갑에 안내합니다(NU6.3, 블록 3,428,143). 해당 업그레이드 이후에 생성된 계정은 Orchard 풀에서 자금을 받을 수 없기 때문입니다.

## 생일 블록 높이 찾기

- **ZODL.** 생일 블록 높이는 복구 문구 백업 화면에 표시됩니다([ZODL 지원](https://support.zodl.com/article/13-recovering-your-zodl-wallet)). “...” 메뉴에서 언제든 이 화면을 열 수 있습니다. 더보기 > 고급 설정 > Zodl 복구 문구([ZODL 지원](https://support.zodl.com/article/12-backing-up-zodl)).
- **Zkool.** 모든 계정에는 생일 높이가 있으며, 계정 수정 페이지에서 확인하고 변경할 수 있습니다([Zkool 문서](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `birthday` 명령으로 생일 높이를 출력하고, `recovery_info` 명령으로 seed phrase와 생일 블록 높이, 계정 수를 함께 출력합니다([zingo-cli 명령](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/src/commands.rs)).
- **Zallet.** 백업 안내서에서는 계정마다 seed 지문, ZIP 32 계정 인덱스, 계정 이름, 생일 블록 높이를 기록하도록 안내합니다([Zallet 책](https://zcash.github.io/zallet/guide/backup.html)).
- **다른 지갑.** 백업 또는 설정 화면에서 “생일”, “생일 높이” 또는 블록 높이를 찾아보세요. 지갑에 표시되지 않으면 지갑을 만든 날짜를 적어 두세요.
- **위키 도구.** [Wallet Birthday 도구](https://zechub.wiki/tools?tool=wallet-birthday)에서는 입력한 날짜를 기준으로 블록 높이를 추정합니다.

## 생일 블록 높이를 모르는 경우

1. 지갑이 ZEC를 받을 수 있었던 가장 이른 날짜를 찾으세요. 거래소에서 처음 출금한 날, 오래된 결제 날짜 또는 앱을 설치한 날이 될 수 있습니다.
2. 위키의 [Wallet Birthday 도구](https://zechub.wiki/tools?tool=wallet-birthday)를 사용하세요. 대략적인 날짜를 입력하면 블록 높이를 반환합니다.
3. ZODL에서 복원 중 **블록 높이 추정**을 사용하고 지갑을 사용하기 시작한 연도와 월을 선택하세요([ZODL 지원](https://support.zodl.com/article/13-recovering-your-zodl-wallet)).
4. 또는 해당 날짜보다 앞선 네트워크 업그레이드의 블록 높이를 사용하세요. 첫 거래보다 앞선 블록이면 모두 사용할 수 있으며, 아래 높이는 쉽게 확인할 수 있습니다.

| 업그레이드 | 블록 높이 | 날짜(UTC) |
|---|---|---|
| Sapling | 419,200 | 2018년 10월 29일 |
| Canopy | 1,046,400 | 2020년 11월 18일 |
| NU5 | 1,687,104 | 2022년 5월 31일 |
| NU6 | 2,726,400 | 2024년 11월 23일 |
| NU6.1 | 3,146,400 | 2025년 11월 24일 |
| Ironwood (NU6.3) | 3,428,143 | 2026년 7월 28일 |
| NU7 | 3,543,405 | 2026년 11월 6일 |

각 업그레이드의 ZIP에서 높이를 확인할 수 있으며, [네트워크 업그레이드](../start-here/network-upgrades) 페이지에 전체 목록이 있습니다. 더 정확히 추정하려면 알려진 높이에서 거꾸로 계산하세요. 2019년 12월 Blossom 이후 목표 블록 간격은 75초이며 하루 약 1,152개 블록입니다([ZIP 208](https://zips.z.cash/zip-0208)). NU7 이후에는 25초이며 하루 약 3,456개 블록입니다([ZIP 218](https://zips.z.cash/zip-0218)). 실제 블록 생성 시간은 달라지므로 넉넉히 일찍, 더 낮은 블록 쪽으로 반올림하세요.

5. 전혀 짐작할 수 없다면 Sapling의 활성화 높이인 419,200을 사용하세요. 복구 문구로 복원하는 모든 지갑의 거래정보 보호 자금을 찾기에 충분히 이른 높이입니다. seed에서 파생된 거래정보 보호 키([ZIP 32](https://zips.z.cash/zip-0032))는 Sapling에서 시작합니다. Sprout에 지정되었던 시드 파생 방식은 사용된 적이 없기 때문입니다. 하지만 여기서부터 검색하면 휴대전화에서는 오래 걸립니다. zingo-cli에서는 `--birthday 0`도 사용할 수 있어 체인 시작부터 검색할 수 있으며, README에서는 이 방법이 느리다고 설명합니다. 투명 주소는 출시 때부터 존재했으며, zcashd 지갑은 Sapling보다 오래되었을 수도 있습니다. Zallet 책에서는 zcashd 이전 시 생일 블록 높이를 정하는 방법을 설명하면서 이 점을 언급합니다.

## 너무 늦게 설정한 생일 블록 높이 수정하기

- **ZODL.** 더 이른 생일 블록 높이로 다시 복원하세요. 복구 문구를 백업했는지 확인한 다음 “...” 메뉴(더보기 > 고급 설정 > Zodl 초기화)에서 앱을 초기화하고 더 이른 높이로 복원하세요. ZODL의 기존 Keystone 계정 재검색 지원 문서에서도 이 절차를 안내합니다([ZODL 지원](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)).
- **Keystone와 ZODL 사용.** 이미 ZEC가 있는 Keystone를 새로 설치한 ZODL에 페어링하면 ZODL에는 페어링한 시점부터의 Keystone 자금만 표시됩니다. 같은 문서에서 안내하는 해결 방법은 다음과 같습니다. 초기화한 다음 Keystone에 입금을 시작한 시점에 맞춰 충분히 이른 생일 블록 높이로 복원하고, 곧바로 휴대전화를 비행기 모드로 전환한 뒤 Keystone를 페어링합니다. 그런 다음 비행기 모드를 끄고 동기화가 끝날 때까지 기다리세요.
- **Zkool.** 계정 수정 페이지에서 생일 높이를 변경하세요. 그러면 Zkool가 계정의 동기화 데이터를 지우고 새 높이부터 다시 동기화하며, 자금은 잃어버리지 않습니다([Zkool 문서](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `rescan`는 체인 데이터를 지우고 저장된 생일 블록 높이부터 다시 동기화합니다. 더 이른 생일 블록 높이를 사용하려면 더 낮은 `--birthday`로 새 `--data-dir`에 복원하세요. 이미 지갑이 있는 디렉터리에 복원하면 실패합니다([zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)).

## zcashd 지갑을 Zallet로 이전하기

Zallet가 zcashd 지갑을 이전할 때 지갑 자체 거래를 바탕으로 생일 블록 높이를 추정합니다. Zallet 책에서는 zebrad가 해당 거래가 있는 블록까지 동기화되지 않은 경우, 오류 없이 지갑의 거래 내역보다 늦은 생일 블록 높이를 선택할 수 있다고 경고합니다. 예를 들어 가장 이른 활동이 Overwinter 이전에 있었던 경우가 이에 해당합니다. 이전하기 전에 zebrad가 체인 끝까지 동기화되도록 하세요([Zallet 책](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)). 나머지 이전 절차는 [이전 안내서](../guides/migration-guide-zcashd-to-zebrad-zallet)에서 확인할 수 있습니다.

## 백업과 함께 보관하기

- 복구 문구와 지갑 앱 이름 옆에 생일 블록 높이를 적어 두세요. ZODL에서는 24개 단어와 블록 높이를 하나의 백업으로 취급합니다.
- 나중에 계정을 추가하면 각 계정의 생일 블록 높이를 기록하세요. Zallet에서는 계정마다 하나씩 기록하고, Zkool에서도 계정마다 하나씩 보관합니다.
- 생일 블록 높이는 블록 번호일 뿐입니다. 지갑을 만든 시점을 짐작하게 할 수는 있지만 자금을 사용하거나 정보를 드러내지는 않습니다. 다만 복원할 때 필요하므로 복구 문구와 함께 보관하세요.

## 흔한 실수

- 생일 블록 높이를 입력하지 않고 오래된 지갑을 복원하는 경우. 예를 들어 Zkool에서는 복원할 때 입력란을 비워 두면 현재 높이를 사용합니다(먼저 확인을 요청함). 따라서 그보다 오래된 모든 블록은 건너뜁니다.
- 날짜로 생일 블록 높이를 추정한 뒤 잘못된 방향으로 반올림하는 경우. 항상 더 이른 블록 쪽으로 반올림하고, 더 늦은 블록 쪽으로는 반올림하지 마세요.
- 복원 후 잔액이 0이면 자금이 사라졌다고 생각하는 경우. 먼저 생일 블록 높이를 확인하세요.
- 사용을 시작한 시점을 대략 알고 있는데도 휴대전화에서 블록 0 또는 Sapling부터 검색하는 경우. 작동은 하지만 필요한 시간보다 훨씬 오래 걸릴 수 있습니다.
- 복구 문구만 적고 생일 블록 높이는 기록하지 않는 경우.

## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| Birthday height | 지갑이 검색을 시작하는 블록이며, 지갑의 첫 거래가 포함된 블록과 같거나 그보다 낮아야 합니다 |
| Block height | 제네시스 블록(블록 0)부터 세는 체인 내 블록 번호입니다 |
| Trial decryption | 각 거래정보 보호 출력을 키로 해독해 보고 어느 것이 자신의 것인지 확인하는 방법입니다 |
| Rescan | 지갑의 동기화 데이터를 지우고 지정한 높이부터 체인을 다시 검색하는 것입니다 |
| Note commitment tree | 거래정보 보호 노트의 온체인 기록입니다. 지갑은 노트를 사용할 때 해당 노트가 존재함을 증명하기 위해 이 트리의 상태가 필요합니다 |

## 자주 묻는 질문

생일 블록 높이는 복구 문구에 포함되나요? 아니요. BIP 39 문구에는 무작위 데이터와 체크섬만 인코딩됩니다. 생일 블록 높이는 별도로 적어 두세요.

지갑을 복원했는데 잔액이 0입니다. 자금이 사라졌나요? 반드시 그런 것은 아닙니다. 입력한 생일 블록 높이가 받은 결제보다 늦다면 지갑이 해당 블록을 검색하지 않은 것입니다. 위에서 설명한 대로 더 이른 높이로 복원하거나 다시 검색하세요.

보기 전용 지갑에도 생일 블록 높이가 필요한가요? 네. Zkool에서는 키로 계정을 복원할 때 생일 높이를 요청하며, zingo-cli에서는 `--viewkey`와 함께 `--birthday`가 필요합니다. [보기 키](../zcash-tech/viewing-keys)를 참조하세요.

생일 블록 높이가 너무 이르면 문제가 되나요? 시간과 데이터 사용량만 늘어납니다. 놓치는 것은 없습니다.

다른 사람이 생일 블록 높이를 악용할 수 있나요? 그 자체로는 블록 번호일 뿐입니다. 자금이나 거래에 접근할 수 없으며, 기껏해야 지갑을 사용하기 시작한 시점을 짐작할 수 있습니다.

## 이해도 확인

2024년 3월에 처음 사용한 지갑을 복원하면서 NU6 높이인 2,726,400을 생일 블록 높이로 입력했습니다. 어떤 결과가 나타날까요?

<details>
<summary>정답</summary>

NU6는 첫 결제를 받은 뒤인 2024년 11월에 활성화되었습니다. 따라서 블록 2,726,400 전에 받은 모든 결제가 잔액과 거래 내역에서 누락됩니다. NU5 높이인 1,687,104(2022년 5월)을 사용했다면 안전했을 것입니다. 이 높이나 2024년 3월 이전의 다른 높이로 다시 복원하세요.
</details>

### 참고 자료

- [ZIP 326: NU6.3 지갑에 미치는 영향](https://zips.z.cash/zip-0326), 생일 높이의 정의와 Orchard 및 Ironwood 풀의 스캔 규칙(초안)
- [ZIP 307: 결제 감지를 위한 라이트 클라이언트 프로토콜](https://zips.z.cash/zip-0307)
- [ZIP 32: 거래정보 보호 계층적 결정론적 지갑](https://zips.z.cash/zip-0032)
- [BIP 39: 결정론적 키 생성을 위한 니모닉 코드](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [ZODL 지원: Zodl 복구 구문 백업](https://support.zodl.com/article/12-backing-up-zodl)
- [ZODL 지원: Zodl 지갑 복구](https://support.zodl.com/article/13-recovering-your-zodl-wallet)
- [ZODL 지원: 기존 Keystone 지갑 다시 스캔하기](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)
- [Zkool 문서: 계정 관리자](https://hhanh00.github.io/zkool2/guide/accounts.html) 및 [계정 편집](https://hhanh00.github.io/zkool2/recipe/account.html)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)
- [Zallet 책: 백업](https://zcash.github.io/zallet/guide/backup.html) 및 [zcashd 지갑 마이그레이션](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)
- [`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html) zcash_client_backend의
- 활성화 높이: [ZIP 205](https://zips.z.cash/zip-0205), [ZIP 251](https://zips.z.cash/zip-0251), [ZIP 252](https://zips.z.cash/zip-0252), [ZIP 253](https://zips.z.cash/zip-0253), [ZIP 255](https://zips.z.cash/zip-0255), [ZIP 258](https://zips.z.cash/zip-0258), [ZIP 259](https://zips.z.cash/zip-0259)
- [지갑 생일 도구](https://zechub.wiki/tools?tool=wallet-birthday) ZecHub 위키에서

### 함께 보기

[Zcash 지갑 동기화](../zcash-tech/zcash-wallet-syncing)

[자금 복구](../using-zcash/recovering-funds)

[니모닉 시드 문구](../zero-to-zero-knowledge/mnemonic-seed-phrases)

[보기 키](../zcash-tech/viewing-keys)

[네트워크 업그레이드](../start-here/network-upgrades)

[지갑](../using-zcash/wallets)

[Wallet Birthday 도구](https://zechub.wiki/tools?tool=wallet-birthday)
