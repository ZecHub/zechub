# Zcash 지갑 자금 복구

> **NU7은 2026년 11월 6일(UTC), 블록 3,543,405에서 메인넷에 활성화되었습니다.** 이 업그레이드는 버전 4 거래([ZIP 2003](https://zips.z.cash/zip-2003))를 허용하지 않습니다. Sprout 자금은 버전 4 거래로만 사용할 수 있으므로, 레거시 Sprout 풀에서 벗어나는 마이그레이션 경로는 더 이상 작동하지 않습니다.
>
> **Sprout은 이제 얼음 속에 갇혔습니다.** 기존 도구로는 Sprout 자금을 Sapling, 투명 주소 또는 다른 목적지로 옮길 수 없습니다. ZIP 2003은 Sprout 자금을 소각하지 않으며 향후 복구 방법이 마련될 가능성은 열어 두지만, 현재 계획된 방법은 없습니다. Sprout 키를 보유하고 있다면 안전하게 보관하세요.

사용할 수 있는 복구 경로는 현재 보유한 자료와 자금이 있는 위치에 따라 달라집니다. 시드, spending key, viewing key, 지갑 파일은 서로 대체할 수 없습니다. seed phrase로 여러 지갑의 키를 파생할 수 있지만, 모든 레거시 키나 지갑 파일을 대신하지는 않습니다. viewing key로 거래정보 보호 활동을 확인할 수는 있지만 자금 사용을 승인할 수는 없습니다.

## 보안과 책임

사용자는 개인 키를 다룰 때 따르는 위험을 이해하고, 무단 접근으로부터 키를 보호해야 합니다. 자금의 보안은 사용자가 개인 키를 안전하게 보관하는 책임을 다하는 데 달려 있습니다. 복구하려면 자금을 보유한 풀에 맞는 사용 권한과 현재 지원되는 경로가 있어야 합니다. 복구 자료는 비공개로 보관하고, 신뢰하지 않는 사람과 시드, spending key 또는 지갑 파일을 절대로 공유하지 마세요.

## 보유한 자료부터 확인하기

> **시작하기 전에:** 먼저 **무엇을 복구하려는지, 어떤 복구 자료를 아직 보유하고 있는지** 확인하세요. 현재 지갑의 시드나 지원되는 비Sprout spending key라면 일반적인 복원만으로 충분할 수 있습니다. Zecwallet Lite 시드, 레거시 `wallet.dat` 또는 별도의 Sapling이나 Sprout spending key처럼 오래된 자료는 전용 복구 경로가 필요할 수 있습니다.
>
> 자금이 **Sprout**에 있다고 생각한다면, 복구에 시간을 들이기 전에 자금 사용 권한이 아직 있는지 확인하세요. `zc...` 주소나 viewing 자료만으로는 자금을 옮길 수 없습니다.
>
> **YWallet은 Ironwood 이후 Zcash을 더 이상 지원하지 않습니다.** 지원되는 시드와 키를 일반적인 비Sprout 복원에 사용하려면 **Zkool**을 이용하세요. Zecwallet Lite 복구, 레거시 지갑 파일, 별도의 Sapling spending key에는 **Argos** 2.0.0 이상을 이용하세요. Sprout 자금은 NU7 이후 옮길 수 없습니다(위 참고 사항 참조). Argos은 지갑 파일에서 Sprout 기록을 계속 식별하지만, 더 이상 이를 검색하거나 사용할 수 없습니다.
>
> 기억하는 복구 도구가 아니라 **실제로 보유한 자료**에 따라 아래 표를 이용하세요.

| 보유한 자료 | 여기서 시작하세요 |
| --- | --- |
| 현재 또는 최근까지 유지 관리된 지갑의 seed phrase 또는 지원되는 **비Sprout spending key**. 오래된 YWallet Zcash 자료 포함 | [Zkool](#fund-recovery-with-zkool) |
| **viewing key만 보유** | Zkool은 읽기 전용으로 지원되는 viewing key를 가져올 수 있지만, viewing key로는 복구 자금 사용을 승인할 수 없습니다. 해당 seed 또는 spending key를 찾으세요. |
| 24단어 **Zecwallet Lite** 시드 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite 또는 zcashd `wallet.dat`, 또는 별도의 Sapling spending key | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0)(2026년 11월 13일) 이상을 이용하세요. 이는 NU7 릴리스이며, Argos 팀은 1.6.1 이하 버전을 사용하는 사용자에게 새 스윕을 시작하기 전에 업그레이드할 것을 요청합니다. |
| Sprout 자료(`wallet.dat` 안의 `zc...` 잔액 또는 Sprout spending key) | NU7 이후 이를 옮길 수 있는 도구는 없습니다. 이 페이지 상단의 참고 사항을 확인하세요. 안전하게 보관하세요. [전체 현장 가이드](/research/zec-pool-migration/view)의 레거시 사이드카 경로는 메인넷에서 더 이상 작동하지 않습니다. |
| 작동하는 시드나 spending key는 없지만 잠긴 기기, 잊어버린 비밀번호 또는 고장 난 디스크가 있음 | [전문 복구](#professional-recovery-when-you-do-not-have-the-seed). 먼저 연락해 온 사람에게 작동하는 시드나 spending key를 절대 보내지 마세요. |

## 레거시 거래정보 보호 자금: Sprout, Sapling 및 Orchard

오래된 거래정보 보호 ZEC는 복구 과정에서 마이그레이션해야 할 수 있습니다. 경로는 현재 자금이 들어 있는 거래정보 보호 구역에 따라 달라집니다.

### 구역별 경로

| 자금이 있는 곳 | 마이그레이션 경로 | 해야 할 일 |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (더 이상 불가능) | NU7이 활성화된 뒤(블록 3,543,405)에는 메인넷에서 Sprout 자금을 옮길 수 없습니다. 위 참고 사항을 확인하세요. `wallet.dat` 또는 Sprout spending key를 안전하게 보관하세요. Argos 2.0.0에서는 Sprout 검색과 사용 기능이 제거되었으며, 레거시 사이드카 경로는 NU7이 허용하지 않는 버전 4 거래에 의존합니다. |
| **Sapling** | **Sapling → Ironwood** | Sprout 복구 환경은 필요하지 않습니다. 보유한 특정 Sapling 계정을 복구하거나 자금을 사용할 수 있고 Ironwood 거래를 구성할 수 있는 최신 지갑을 이용하세요. Ironwood 지원만으로 레거시 Sapling 복구를 지원한다고 볼 수는 없습니다. |
| **Orchard** | **Orchard → Ironwood** | Orchard은 출금 전용입니다. 현재 호환되는 지갑에 내장된 Orchard-Ironwood 마이그레이션 절차를 이용하세요. [복구한 자금과 Ironwood 풀](#recovered-funds-and-the-ironwood-pool)을 참조하세요. |

### 5가지 질문으로 확인하는 결정 흐름

1. **Sprout인가요?** seed phrase만 있다면 Sapling/Orchard 시대의 복구 경로를 가리키며, Sprout 경로는 아닙니다. `zc...` 주소나 복원한 지갑에 Sprout 잔액이 표시된다면 Sprout 경로를 가리킵니다.
2. **어떤 복구 자료를 보유하고 있나요?** `wallet.dat`, 예전 컴퓨터나 데이터 디렉터리, `z_exportwallet` 백업 또는 내보낸 Sprout spending key를 찾아보세요. `zc...` 주소만으로는 충분하지 않습니다.
3. **Argos인가요, 레거시 사이드카인가요?** Sprout의 경우 NU7 이후 둘 다 작동하지 않습니다. 키를 안전하게 보관하고 여기서 멈추세요. 투명, Sapling 또는 Orchard 자금이 `wallet.dat`에 있는 경우, Zecwallet Lite 시드나 파일 또는 별도의 Sapling spending key가 있는 경우에는 [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 이상을 이용하세요.
4. **동기화되었고 가지치기되지 않은 zcashd 데이터 디렉터리가 이미 있나요?** 이는 레거시 사이드카 경로에서만 중요합니다. 정상적으로 종료한 뒤에만 기존 노드 데이터를 복사하세요. 그렇지 않다면 현장 가이드에서 스냅샷 또는 처음부터 시작하는 방법을 확인하세요.
5. **자금은 어디에 도착하나요?** **Ironwood.** 단일한 직접 Sprout-Ironwood 거래가 없으므로 Sprout는 먼저 Sapling을 거칩니다. Sapling에서 멈추지 마세요.

### 전체 ZEC 풀 마이그레이션 현장 가이드

상세한 복구 경로, 명령어, 수수료, 하드웨어 요구 사항, 프라이버시 고려 사항, 문제 해결 방법 및 출처 메모를 포함한 전체 마이그레이션 참고 자료는 전체 가이드에서 확인하세요.

**버전 1.1 · 2026년 9월 18일 업데이트**

[ZecHub](/research/zec-pool-migration/view)에서 전체 ZEC 풀 마이그레이션 현장 가이드 읽기

## Zkool을 이용한 자금 복구

[Zkool](https://github.com/hhanh00/zkool2/releases)은 같은 개발자가 만든 YWallet의 유지 관리 중인 Zcash 후속 도구입니다. 레거시 Sapling 키를 포함해 투명 및 최신 거래정보 보호 복구 경로를 지원하지만, **Sprout은 지원하지 않습니다.**

여기서는 다음 두 가지 상황을 다룹니다.

1. seed phrase, 개인 키 또는 viewing key를 이용한 **계정 복원**
2. 투명 주소만 지원했던 지갑에서 자금을 **스윕**

### 1) 계정 복원

1. [릴리스 페이지](https://github.com/hhanh00/zkool2/releases)에서 Zkool을 설치하고 실행합니다.
2. **Account Manager**(기본 페이지)에서 **+** 버튼을 눌러 **New Account** 화면으로 이동합니다.
3. 이 계정을 식별할 **Account Name**을 입력합니다.
4. **Restore Account?**를 켭니다. 그러면 키와 시작 높이 입력란이 표시됩니다.
5. 키를 **Key (Seed Phrase, Private Key, or Viewing Key)**에 붙여넣습니다. Zkool은 seed phrase, Sapling 비밀 키, 투명 확장 키 및 지원되는 viewing key를 받을 수 있습니다. viewing key는 읽기 전용이며 자금 사용을 승인할 수 없습니다.
6. 오래된 계정이라면 **Birth Height**를 입력합니다. Zkool은 이 높이 이전의 블록을 검색하지 않으므로, 확실하지 않다면 지갑에서 처음 활동한 시점보다 이른 높이를 선택하세요. 시작 높이를 너무 늦게 설정하면 실제 거래가 없는 것처럼 보일 수 있습니다.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. 계정을 저장한 다음 동기화합니다.

### 다른 지갑의 시드 복원

ZIP 316을 따르는 지갑에서 가져온 시드라면 ZODL(이전 이름 Zashi), Zingo 또는 zcashd을 포함해 **Advanced Options**를 켜고 저장하기 전에 **Use Internal Change**를 활성화하세요.

ZIP 316은 별도의 내부/잔돈 주소를 사용합니다. **Use Internal Change**를 켜지 않고 이런 계정을 복원하면 자금이 여전히 있는데도 잔돈 출력이 누락된 것처럼 보일 수 있습니다.

**Advanced Options**에는 다음 두 항목도 있습니다.

- **Extra Passphrase (optional)**. 원래 지갑에서 사용한 경우에만 입력합니다.
- **Account Index**. 원래 지갑에서 시드 하나로 여러 계정을 보유했던 경우 입력합니다. 자금이 다른 인덱스에 있을 수 있습니다.

> **이 두 항목은 Key 입력란에 유효한 seed phrase가 있을 때만 표시됩니다.** 입력란이 비어 있거나 개인 키 또는 viewing key가 있으면 Zkool에는 **Use Internal Change**와 **H/W Ledger**만 표시됩니다. 먼저 시드를 붙여넣은 다음 Advanced Options를 여세요.

### 2) 투명 주소 전용 지갑에서 자금 스윕

이전 지갑이나 계정에 **투명 ZEC만** 있었다면 먼저 계정을 복원하고, 사용한 투명 주소를 모두 찾은 다음, 자금을 직접 관리하는 최신 거래정보 보호 주소로 옮기세요. 오래된 지갑 브랜드가 항상 투명 주소만 지원했다고 가정하지 마세요. 일부 제품은 이후 버전에서 거래정보 보호 기능을 추가했습니다.

1. 위 단계를 따라 계정을 복원합니다.
2. 계정을 열고 **Receive Funds** 페이지로 이동합니다.
3. 상단 바의 돋보기(**Find other transparent addresses**)를 누릅니다. Ledger 및 Exodus처럼 주소를 순환하는 지갑은 하나의 시드에서 여러 투명 주소를 생성하며, 이 기능으로 자금이 있는 주소를 찾을 수 있습니다.
4. **그 후 계정을 재설정하고 동기화합니다.** 새로 찾은 주소의 잔액은 다음 검색에서만 반영되므로, 이 단계를 건너뛰면 스윕 결과가 없는 것처럼 보입니다.
5. **Send** 페이지로 이동합니다. 잔액 옆에 아이콘 버튼 3개가 있습니다. 버튼에 텍스트 레이블이 없으므로, 이름을 보려면 마우스를 올리거나 길게 누르세요.
   - **Shield One**(테두리만 있는 방패)은 한 번에 투명 주소 하나의 자금을 옮깁니다.
   - **Shield All**(채워진 방패)은 모든 투명 주소의 자금을 한꺼번에 옮깁니다.
   - **Unshield All**(열린 자물쇠)은 반대 방향으로 투명 주소에 자금을 옮깁니다.

> **Shield One이 프라이버시를 더 잘 보호하는 선택입니다.** 한 거래에서 여러 주소를 거래정보 보호 구역으로 옮기면, 이 주소들이 같은 사람의 것임을 공개적으로 연결하게 됩니다. Shield All을 실행하기 전에 Zkool도 이를 직접 경고합니다.

6. 거래를 검토하고 전송합니다.

Unshield All은 투명 주소만 받는 거래소로 출금할 때 유용합니다. Shielding 버튼은 계정에 거래정보 보호 주소가 있을 때만 표시되며, Unshield All은 투명 주소가 있을 때만 표시됩니다.

## Zecwallet Lite 및 Argos을 이용한 레거시 지갑 복구

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite)은 더 이상 유지 관리되지 않으며 저장소가 보관 처리되었습니다. 시드 파생 방식이 현재 지갑에서 사용하는 구조와 다르므로, 같은 구문을 최신 지갑으로 가져오면 Zecwallet Lite의 추가 파생 주소에 있는 자금을 찾지 못할 수 있습니다. Sovright의 [Argos](https://argos.sovright.com)는 이 문제와 그 밖의 레거시 복구 사례를 위해 만든 데스크톱 복구 작업 공간입니다.

Argos은 Zecwallet Lite 시드와 지갑 파일, zcashd `wallet.dat`, 별도의 Sapling 확장 spending key를 읽고, 이 자료에서 투명, Sapling 및 Orchard 자금을 복구합니다. 2.0.0부터는 Sprout을 검색하거나 사용할 수 없습니다. 지갑 파일에 Sprout 기록이 있으면 Argos은 이를 식별하고 NU7 제한을 설명한 뒤 나머지 키를 복구합니다. Argos은 일상적으로 사용하는 지갑이 아니라 복구 도구입니다. 원본 자료를 로컬에서 확인하고 검색한 다음, 직접 관리하는 유지 관리 중인 지갑으로 스윕하세요.

Least Authority [감사](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf)에서 이 도구를 검토했습니다. 복구 자체는 무료입니다. 스윕 중에 Sovright에 선택적으로 기부할 수 있습니다.

> **웹사이트에 시드를 입력하지 마세요.** Argos 사이트에는 다운로드와 [사용자 가이드](https://argos.sovright.com/guide.html)만 있습니다. 키는 서명된 데스크톱 앱 안에 보관됩니다. 유효성 검사는 BIP-39 체크섬을 기준으로 로컬에서 수행됩니다. 검색이 시작되면 시드 입력란은 비워집니다. “자금 복구를 돕겠다”며 시드를 요구하는 메시지를 보내는 사람은 사기꾼입니다.

### Argos을 열기 전에

1. [공식 Argos 사이트](https://argos.sovright.com) 또는 [GitHub 릴리스 페이지](https://github.com/sovright/argos/releases)에서 데스크톱 앱을 다운로드합니다. 체크섬이나 서명이 공개되어 있다면 확인하세요.
2. **Argos 2.0.0 이상**을 사용하세요. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0)(2026년 11월 13일)은 거래 분기 선택, 만료 및 거래정보 보호 작업 한도를 포함해 NU7의 합의 일정을 업데이트하고, 대규모 스윕을 여러 묶음으로 나눕니다. 1.6.1 이하 버전을 사용하는 사용자는 새 스윕을 하기 전에 업그레이드해야 합니다. 이전 빌드에서 복구 작업이 중단되었다면 원래 지갑과 이전 복구 데이터를 보관하세요. 업데이트해도 이전에 서명한 거래가 유효해지지는 않습니다. 저장된 거래 상태를 확인하고, 새로 검색한 다음, 다시 스윕하기 전에 제안 내용을 검토하세요.
3. 신뢰할 수 있는 기기에서 작업하세요. 전체 디스크 암호화를 사용하는 것이 좋습니다. 시드, 암호 구문 또는 spending key가 보이는 동안 화면을 공유하지 마세요.
4. [ZODL](https://zodl.com/)처럼 직접 관리하는 유지 관리 중인 지갑에서 통합 주소를 준비하세요. 주소를 Argos에 붙여넣기 전에 해당 지갑에서 주소를 확인하세요.

### 시드 복구

1. Argos을 열고 **I have my 24-word seed phrase**를 선택합니다. 시드 복구에는 지갑 파일이 필요하지 않습니다.
2. 구문을 붙여넣고 **Validate seed**를 클릭합니다. 시드가 유효하다고 표시되면 계속 진행합니다.
3. [**생성 시점 블록 높이**](../using-zcash/wallet-birthday-height) 또는 지갑이 만들어진 시점의 가장 가까운 추정치를 입력합니다. 높이를 이르게 설정하면 더 오래 걸리지만, 너무 늦게 추측하는 것보다 안전합니다.
4. 서버 설정에서 현재 서버 프리셋을 사용하거나 lightwalletd URL을 입력합니다. 쉼표로 구분한 URL은 순서대로 시도됩니다. 공개 예시:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. 목적지 통합 주소를 붙여넣습니다.
6. **start scan**을 클릭합니다. 생성 시점 블록 높이에 따라 몇 분에서 며칠까지 걸릴 수 있습니다. 종료한 뒤 같은 작업 공간을 다시 열면 검색이 이어집니다.
7. 검색이 끝나면 잔액, 수수료 추정치 및 목적지를 확인한 뒤 **sweep**를 클릭합니다.

스윕을 브로드캐스트하면 되돌릴 수 없습니다. 관련된 모든 풀을 스윕하고 목적지 지갑에서 예상한 자금이 보일 때까지 원래 지갑 파일을 보관하세요. 복구가 끝나면 새 활동에 레거시 비밀 키를 계속 사용하지 말고 안전하게 폐기하세요.

### 지갑 파일 및 별도 키

시작 화면에서 **I have a wallet file**은 Zecwallet Lite 파일, zcashd `wallet.dat` 또는 별도의 Sapling 확장 spending key에 해당합니다. 별도의 Sprout spending key는 더 이상 스윕할 수 없습니다([Sprout 참고 사항](#sprout-notes) 참조).

Argos은 지갑 파일을 수정하지 않고 읽습니다. 지갑이 암호화되어 있다면 요청에 따라 암호 구문을 입력하세요. 암호 구문은 메모리에서 사용되며 디스크에 기록되지 않습니다. 검색을 시작하기 전에 투명, Sapling 및 Sprout 키 개수를 확인하세요.

viewing key는 자금 사용을 승인할 수 없으므로 스윕에 사용할 수 없습니다.

### Sprout 노트

Argos 1.x는 Sprout 노트를 검색해 Sapling으로 스윕할 수 있었습니다. NU7은 Sprout 자금을 사용할 수 있는 유일한 형식인 버전 4 거래를 허용하지 않습니다. 따라서 [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0)에서는 Sprout 검색과 사용 기능을 제거했습니다. 지갑을 가져오면 지원되는 키를 복구하는 동안 Sprout 기록을 식별하고 제한 사항을 설명합니다.

Sprout 자금을 보유하고 있다면 `wallet.dat`, Sprout spending key 및 이전 Argos이 기록한 자금 사용이 가능한 체크포인트를 보관하세요. ZIP 2003은 Sprout 자금을 소각하지 않으며 향후 복구 방법이 마련될 가능성을 열어 두지만, 현재 계획된 방법은 없습니다.

## 복구한 자금과 Ironwood 풀

2026년 7월 28일 Ironwood(NU6.3) 업그레이드가 활성화된 이후, Orchard 풀에서는 자금을 보내기만 할 수 있습니다. 새 자금은 이 풀에 들어올 수 없으며, 기존 자금은 턴스타일을 거쳐 Ironwood로 이동합니다.

복구한 자금이 Orchard에 있다면 **현재 지갑에 내장된 마이그레이션 기능**을 사용해 Ironwood로 옮기세요. Orchard은 NU6.3 이후 출금만 가능합니다.

Zkool 6.37.0은 2026년 11월 12일 기준 최신 버전이며 Ironwood을 지원합니다. 6.35.0 이상을 사용하세요. 그보다 이전 빌드는 NU7의 메인넷 활성화 높이(블록 3,543,405)를 알지 못하므로, NU7 이전 규칙에 따라 거래를 구성합니다([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). 이 버전의 마이그레이션 설계는 프라이버시를 중시하지만, ZIP 318 준수와 같은 것은 아닙니다. 다른 최신 지갑은 ZIP 318 방식의 단계적 마이그레이션을 사용할 수 있습니다. 수동으로 금액이나 일정을 정하지 말고, 설치된 지갑의 최신 마이그레이션 화면과 릴리스 노트를 따르세요.

단계적 마이그레이션에는 여러 거래가 필요할 수 있으므로, 한 번에 옮기는 경우보다 총수수료가 더 높을 수 있습니다.

> **마이그레이션 금액은 공개됩니다.** 자금이 턴스타일을 통과하면 송신자와 수신자는 거래정보 보호 상태로 유지되더라도 금액과 블록 높이는 온체인에 공개됩니다. 프라이버시가 중요하다면 지갑에 내장된 비공개·단계적 마이그레이션 정책을 사용하고, 필요한 경우 Tor 또는 신뢰할 수 있는 다른 프라이버시 계층과 같은 네트워크 수준의 프라이버시 보호 기능을 사용하세요. 네트워크 프라이버시는 IP 연결 정보를 숨길 수 있지만, 공개된 통과 금액은 숨기지 못합니다.

## ZExCavator을 이용한 심층 복구

[ZExCavator](https://github.com/zingolabs/zexcavator)은 현재 Zecwallet Lite 지갑 파일과 지갑 형식 마이그레이션에 초점을 맞춘 **개발 중** Zingo Labs 복구 프로젝트입니다. 더 폭넓은 ZeWIF 지원을 개발하는 동안, README에서는 자금 복구 사용자에게 **Zingolib** 내보내기 옵션을 안내하고 있습니다.

이 도구는 기본 복구 방법이 아니라 고급 사용자나 특수 사례를 위한 도구로 여기세요. 일반적인 Zecwallet Lite 시드, 지갑 파일, zcashd `wallet.dat`, 그리고 지원되는 독립형 spending key에는 먼저 Argos을 사용해 보세요. ZExCavator으로 복구한 내용은 사용하기 전에 유지 관리되는 지갑에서 확인하세요.

## 시드가 없을 때 전문 복구 서비스 이용하기

시드나 키가 사라졌다면 자체 호스팅 복원을 시작할 수 없습니다. 이런 상황에서 비밀번호 분실, 하드웨어 고장 또는 읽을 수 없는 디스크 문제를 해결하기 위해 전문 복구 업체를 이용하는 사람들도 있습니다.

이 방법은 여전히 보유하고 있는 시드를 복원하는 것과 다릅니다. 작동하는 시드를 대신 “복구”해 주겠다는 사람에게 넘기지 마세요. 이런 서비스를 사칭한 사기가 흔합니다.

[Unciphered](https://unciphered.com)은 복구 작업을 자체적으로 수행하는 업체 중 하나이며, Wired와 같은 매체에서 소개된 바 있습니다. 이 업체는 Zcash 전용 도구가 아니라 일반 암호화폐 복구 서비스를 제공하며, 작업 비용을 청구합니다. ZecHub은 어떤 복구 업체도 보증하지 않습니다. 이 방법을 이용한다면 공식 도메인을 직접 확인하고, 먼저 DM을 보내는 사람은 사기꾼이라고 생각하세요.

작동하는 시드나 spending key를 아직 가지고 있다면, 대신 Zkool 또는 Argos과 같은 자체 호스팅 복구 방법을 자신의 컴퓨터에서 시작하세요.

## YWallet은 더 이상 유지 관리되지 않습니다

YWallet은 오랫동안 이 페이지에서 권장한 복구 도구였으며, 오래된 안내서 중 상당수가 여전히 이 도구를 안내합니다.

개발자는 이제 Ironwood 업데이트 이후 YWallet이 Zcash을 더 이상 지원하지 않는다고 밝혔으며, Zcash 사용자에게 유지 관리되는 후속 도구인 **Zkool**을 안내합니다. 기존 YWallet 시드·키 자료는 보존하되, YWallet에서 새로운 Zcash 마이그레이션을 시작하지 마세요.

YWallet에서 복구 자료를 이미 Zcash에 보관했다면, 위에서 설명한 지원되는 시드·키 경로를 사용해 Zkool에서 복원하세요.

## 관련 페이지

- [지갑](/using-zcash/wallets) - 유지 관리되는 지갑과 Ironwood 지원 현황, Argos 포함
- [Ironwood](/zcash-tech/ironwood) - 업그레이드로 바뀐 점과 자금이 마이그레이션되는 이유
- [메모](/using-zcash/memos) - 암호화된 메모의 작동 방식
- [보기 키](/zcash-tech/viewing-keys) - 자금 사용 권한 없이 읽기 전용으로 접근하는 방법
- [라이트월렛 노드](/zcash-tech/lightwallet-nodes) - 공개 lightwalletd 엔드포인트를 Argos에서 사용할 수 있습니다
- [Argos 사용자 가이드](https://argos.sovright.com/guide.html) - Sovright의 공식 단계별 안내
- [복구 도구에 관한 Naomi Brockwell의 설명](https://x.com/naomibrockwell/status/2079146521405333526) - Argos 안내와 전문 복구에 관한 설명
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - THORChain 스왑 또는 NEAR Omni 브릿지를 거친 ZEC 거래 추적(무료, 키 불필요, 읽기 전용)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - 입금이 반영되지 않은 ZEC 건에 대한 NEAR Omni 브릿지 자체 환불 절차(무료, 키 불필요, 읽기 전용)
