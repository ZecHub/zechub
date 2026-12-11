# Zcash 지갑 자금 복구

> **NU7은 2026년 11월 6일(UTC), 블록 3,543,405에서 메인넷에 활성화되었습니다.** 이 업그레이드는 버전 4 거래([ZIP 2003](https://zips.z.cash/zip-2003))를 허용하지 않습니다. Sprout 자금은 버전 4 거래에서만 사용할 수 있으므로, 기존 Sprout 풀에서 벗어나는 마이그레이션 경로는 더 이상 작동하지 않습니다.
>
> **Sprout은 이제 얼음 속에 갇혔습니다.** 기존 도구로는 Sprout 자금을 Sapling, 투명 주소 또는 다른 목적지로 옮길 수 없습니다. ZIP 2003은 Sprout 자금을 소각하지 않으며 향후 복구 방법이 생길 가능성은 열어 두지만, 현재 계획된 방법은 없습니다. Sprout 키를 보유하고 있다면 안전하게 보관하세요.

사용 가능한 복구 경로는 현재 보유한 자료와 자금이 있는 위치에 따라 다릅니다. 시드, spending key, viewing key, 지갑 파일은 서로 대체할 수 없습니다. seed phrase로 여러 지갑의 키를 파생할 수 있지만, 모든 레거시 키나 지갑 파일을 대신하지는 않습니다. viewing key로 거래정보 보호 활동을 확인할 수는 있지만, 자금 사용을 승인할 수는 없습니다.

## 보안과 책임

사용자는 개인 키를 다룰 때 따르는 위험을 반드시 이해하고, 이 키가 무단 접근으로부터 보호되도록 해야 합니다. 자금의 보안은 사용자가 개인 키를 안전하게 보관할 책임에 달려 있습니다. 복구하려면 해당 자금을 보유한 풀에 대해 올바른 사용 권한과 현재 지원되는 경로가 필요합니다. 복구 자료는 비공개로 보관하고, 신뢰하지 않는 사람에게 seed, spending key 또는 지갑 파일을 절대 공유하지 마세요.

## 보유한 자료부터 확인하기

> **시작하기 전에:** 먼저 **무엇을 복구하려는지, 어떤 복구 자료를 아직 보유하고 있는지** 확인하세요. 현재 지갑의 시드나 지원되는 비Sprout spending key라면 일반적인 복원만으로 충분할 수 있습니다. Zecwallet Lite 시드, 레거시 `wallet.dat` 또는 독립형 Sapling이나 Sprout spending key와 같은 오래된 자료에는 전용 복구 경로가 필요할 수 있습니다.
>
> 자금이 **Sprout**에 있다고 생각한다면, 복구에 시간을 들이기 전에 자금 사용 권한이 아직 있는지 확인하세요. `zc...` 주소나 viewing 자료만으로는 자금을 옮길 수 없습니다.
>
> **YWallet은 Ironwood 이후 Zcash을 더 이상 지원하지 않습니다.** 지원되는 시드와 키를 일반적인 비Sprout 복원하려면 **Zkool**을 사용하세요. Zecwallet Lite 복구, 레거시 지갑 파일, 독립형 Sapling/Sprout spending key에는 **Argos**을 사용하세요. Sprout의 경우 먼저 Argos을 시도하세요. 전체 현장 안내서에는 레거시 사이드카 대체 경로가 나와 있습니다.
>
> 아래 표는 기억하는 복구 도구가 아니라 **실제로 보유한 자료**를 기준으로 확인하세요.

| 보유한 자료 | 여기서 시작하세요 |
| --- | --- |
| 현재 또는 최근까지 관리된 지갑의 seed phrase나 지원되는 **비Sprout spending key**. 오래된 YWallet Zcash 자료 포함 | [Zkool](#fund-recovery-with-zkool) |
| **viewing key만 보유** | Zkool은 읽기 전용 접근을 위해 지원되는 viewing key를 가져올 수 있지만, viewing key로는 복구를 위한 자금 사용을 승인할 수 없습니다. 이에 해당하는 시드나 spending key를 찾으세요. |
| 24단어 **Zecwallet Lite** 시드 | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Zecwallet Lite 또는 zcashd `wallet.dat`, 혹은 독립형 Sapling / Sprout spending key | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). 2026년 9월 18일 기준으로 v1.3.0이 최신 권장 버전입니다. `wallet.dat` 및 Sprout 복구에는 v1.2.0 이상을 사용하세요. |
| Argos에서 처리할 수 없는 Sprout 자료, 또는 레거시 구성 요소를 직접 관리하고 싶은 복구 | [전체 현장 안내서](/research/zec-pool-migration/view)에 설명된 레거시 사이드카 경로를 사용하세요. |
| 작동하는 시드나 spending key는 없지만 잠긴 기기, 잊어버린 비밀번호 또는 고장 난 디스크가 있음 | [전문 복구](#professional-recovery-when-you-do-not-have-the-seed). 먼저 연락해 온 사람에게 작동하는 시드나 spending key를 절대 보내지 마세요. |

## 레거시 거래정보 보호 자금: Sprout, Sapling 및 Orchard

오래된 거래정보 보호 ZEC은 복구 과정에서 마이그레이션해야 할 수 있습니다. 경로는 현재 자금이 어느 거래정보 보호 구역에 있는지에 따라 다릅니다.

### 풀별 마이그레이션 경로

| 자금이 있는 곳 | 마이그레이션 경로 | 해야 할 일 |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | `wallet.dat` 또는 독립형 Sprout spending key가 있다면 먼저 현재 Argos 복구 경로를 시도하세요. Argos이 적합하지 않다면 전체 현장 안내서에 설명된 레거시 사이드카 경로를 사용하세요. Sprout은 먼저 Sapling에 도착한 다음 Ironwood으로 옮겨야 합니다. NU7이 활성화된 이후(블록 3,543,405), Sprout 자금은 메인넷에서 옮길 수 없습니다. 위의 안내를 확인하세요. |
| **Sapling** | **Sapling → Ironwood** | Sprout 복구 환경은 필요하지 않습니다. 해당 Sapling 계정을 복구하거나 사용할 수 있고 Ironwood 거래를 구성할 수 있는 최신 지갑을 사용하세요. Ironwood 지원만으로 레거시 Sapling 복구까지 지원한다고 볼 수는 없습니다. |
| **Orchard** | **Orchard → Ironwood** | Orchard은 출금 전용입니다. 호환되는 최신 지갑에 내장된 Orchard에서 Ironwood으로의 마이그레이션 절차를 사용하세요. [복구한 자금과 Ironwood 풀](#recovered-funds-and-the-ironwood-pool)을 확인하세요. |

### 5가지 질문으로 결정하기

1. **Sprout인가요?** seed phrase만 있다면 Sprout가 아니라 이후의 Sapling/Orchard 시대 복구 경로를 이용할 수 있습니다. `zc...` 주소나 복원한 지갑에 Sprout 잔액이 표시된다면 Sprout을 가리킵니다.
2. **어떤 복구 자료를 보유하고 있나요?** `wallet.dat`, 오래된 컴퓨터나 데이터 디렉터리, `z_exportwallet` 백업 또는 내보낸 Sprout spending key를 찾아보세요. `zc...` 주소만으로는 충분하지 않습니다.
3. **Argos을 사용할까요, 레거시 사이드카를 사용할까요?** `wallet.dat` 또는 독립형 Sprout spending key가 있고 자금을 옮기기만 하면 된다면, 먼저 [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos)을 시도하세요. Argos에서 자료를 처리할 수 없거나 전체 복구 스택을 직접 관리하고 싶다면 전체 현장 안내서의 레거시 사이드카 경로를 사용하세요.
4. **이미 동기화된, 가지치기되지 않은 zcashd 데이터 디렉터리가 있나요?** 이 사항은 레거시 사이드카 경로에만 해당합니다. 정상적으로 종료한 뒤에만 기존 노드 데이터를 복사하세요. 그렇지 않으면 현장 안내서에 스냅샷 또는 처음부터 시작하는 방법이 나와 있습니다.
5. **자금은 어디로 이동하나요?** **Ironwood.** 단일 Sprout-대-Ironwood 직접 거래는 없으므로 Sprout은 먼저 Sapling을 거칩니다. Sapling에서 멈추지 마세요.

### 전체 ZEC 풀 마이그레이션 현장 안내서

상세한 복구 경로, 명령어, 수수료, 하드웨어 요구 사항, 프라이버시 고려 사항, 문제 해결 방법과 출처 정보가 포함된 전체 마이그레이션 참고 자료는 전체 안내서를 확인하세요.

**버전 1.1 · 2026년 9월 18일 업데이트**

[ZecHub](/research/zec-pool-migration/view)에서 전체 ZEC 풀 마이그레이션 현장 안내서 읽기

## Zkool로 자금 복구하기

[Zkool](https://github.com/hhanh00/zkool2/releases)는 같은 개발자가 만든 YWallet의 관리 중인 Zcash 후속 프로젝트입니다. 레거시 Sapling 키를 포함해 투명 및 최신 거래정보 보호 복구 경로를 지원하지만, **Sprout은 지원하지 않습니다.**

여기서는 다음 두 가지 상황을 다룹니다.

1. seed phrase, 개인 키 또는 viewing key로 **계정 복원하기**
2. 투명 주소만 지원했던 지갑에서 **자금 쓸어내기**

### 1) 계정 복원하기

1. [출시 페이지](https://github.com/hhanh00/zkool2/releases)에서 Zkool을 설치하고 여세요
2. **Account Manager**(기본 페이지)에서 **+** 버튼을 눌러 **New Account** 화면으로 이동하세요
3. 이 계정을 식별할 **Account Name**을 입력하세요
4. **Restore Account?**를 켜세요. 그러면 키와 생성 시점 블록 높이 입력란이 나타납니다
5. 키를 **Key (Seed Phrase, Private Key, or Viewing Key)**에 붙여 넣으세요. Zkool은 seed phrase, Sapling 비밀 키, 투명 확장 키와 지원되는 viewing key를 받습니다. viewing key는 읽기 전용이며 자금 사용을 승인할 수 없습니다.
6. 오래된 계정이라면 **Birth Height**를 입력하세요. Zkool은 이 높이 이전의 블록을 검색하지 않으므로, 잘 모르겠다면 지갑에서 처음 활동한 시점보다 앞선 높이를 선택하세요. 생성 시점 블록 높이를 너무 늦게 설정하면 실제 거래가 누락된 것처럼 보일 수 있습니다.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. 계정을 저장한 다음 동기화하세요

### 다른 지갑의 시드 복원하기

ZIP 316를 따르는 지갑에서 시드를 가져온 경우, ZODL(이전 이름 Zashi), Zingo 또는 zcashd를 포함해 **Advanced Options**를 켜고 저장하기 전에 **Use Internal Change**를 활성화하세요.

ZIP 316은 별도의 내부/잔돈 주소를 사용합니다. **Use Internal Change**를 켜지 않고 이 계정 중 하나를 복원하면 자금이 아직 남아 있는데도 잔돈 출력이 누락된 것처럼 보일 수 있습니다.

**Advanced Options** 아래에는 필드가 2개 더 있습니다.

- **Extra Passphrase (optional)**. 원래 지갑에서 사용한 경우에만 입력하세요
- **Account Index**. 원래 시드 하나로 여러 계정을 보유했다면 입력하세요. 자금이 다른 인덱스에 있을 수 있습니다

> **이 두 필드는 Key 입력란에 유효한 seed phrase가 있을 때만 표시됩니다.** 입력란이 비어 있거나 개인 키 또는 viewing key가 들어 있으면 Zkool에는 **Use Internal Change**와 **H/W Ledger**만 표시됩니다. 먼저 시드를 붙여 넣은 다음 Advanced Options를 여세요.

### 2) 투명 주소만 지원하는 지갑에서 자금 쓸어내기

오래된 지갑이나 계정에 **투명 ZEC만** 있었다면, 먼저 계정을 복원하고 사용된 투명 주소를 모두 찾은 다음 자금을 본인이 관리하는 최신 거래정보 보호 목적지로 옮기세요. 오래된 지갑 브랜드가 항상 투명 주소만 지원했다고 단정하지 마세요. 일부 제품은 이후 버전에서 거래정보 보호 기능을 추가했습니다.

1. 위 단계에 따라 계정을 복원하세요
2. 계정을 열고 **Receive Funds** 페이지로 이동하세요
3. 상단 바의 돋보기 아이콘(**Find other transparent addresses**)을 누르세요. Ledger 및 Exodus처럼 주소를 순환 사용하는 지갑은 하나의 시드에서 여러 투명 주소를 생성합니다. 이 기능을 사용하면 자금이 있는 주소를 찾을 수 있습니다
4. **그런 다음 계정을 초기화하고 동기화하세요.** 새로 찾은 주소의 잔액은 다음 검색부터 반영됩니다. 이 단계를 건너뛰면 자금을 쓸어내도 아무것도 찾지 못한 것처럼 보입니다
5. **Send** 페이지로 이동하세요. 잔액 옆에 아이콘 버튼 3개가 있습니다. 텍스트 설명은 없으므로 이름을 보려면 마우스를 올리거나 길게 누르세요:
   - **Shield One**(윤곽선 방패)은 한 번에 투명 주소 하나의 자금을 옮깁니다
   - **Shield All**(채워진 방패)은 모든 투명 주소의 자금을 한 번에 옮깁니다
   - **Unshield All**(열린 자물쇠)은 반대 방향으로, 투명 주소로 옮깁니다

> **Shield One이 더 프라이버시를 보호하는 선택입니다.** 여러 주소를 한 거래로 보호하면 해당 주소들이 같은 사람의 소유라는 사실이 공개적으로 연결됩니다. Zkool은 Shield All을 실행하기 전에 이 점을 직접 경고합니다.

6. 거래 내용을 확인한 뒤 전송하세요

Unshield All은 투명 주소만 받는 거래소로 출금할 때 유용합니다. Shield 버튼은 계정에 거래정보 보호 주소가 있을 때만 표시되며, Unshield All은 투명 주소가 있을 때만 표시됩니다.

## Zecwallet Lite 및 Argos을 사용한 레거시 지갑 복구

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite)는 더 이상 관리되지 않으며 저장소가 보관 처리되었습니다. 시드 파생 방식이 현재 지갑의 구조와 다르므로, 같은 문구를 최신 지갑에 가져오면 Zecwallet Lite의 추가 파생 주소에 있는 자금을 찾지 못할 수 있습니다. Sovright의 [Argos](https://argos.sovright.com)은 이 문제와 그 밖의 레거시 복구 사례를 위해 만든 데스크톱 복구 작업 공간입니다.

Argos은 Zecwallet Lite 시드와 지갑 파일, zcashd `wallet.dat`, 독립형 Sapling 확장 spending key, Sprout spending 자료를 읽습니다. Sprout의 경우 Zecwallet Lite 시드만으로는 충분하지 않습니다. 해당 키는 별도로 생성되었기 때문입니다. Argos은 복구 도구이지 일상적으로 사용하는 지갑이 아닙니다. 원본 자료를 로컬에서 확인하고 검색한 다음, 본인이 관리하는 최신 지갑으로 자금을 쓸어내세요.

Least Authority은 이 도구를 [감사](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf)했습니다. 복구 자체는 무료입니다. 쓸어내는 과정에서 Sovright에 기부하는 선택지가 표시될 수 있습니다.

> **웹사이트에 시드를 입력하지 마세요.** Argos 사이트는 다운로드와 [사용자 안내서](https://argos.sovright.com/guide.html)만 제공합니다. 키는 서명된 데스크톱 앱 안에 보관됩니다. BIP-39 체크섬 검증은 로컬에서 수행됩니다. 검색이 시작되면 시드 입력란이 지워집니다. “자금 복구를 도와주겠다”며 시드를 요구하는 메시지를 보내는 사람은 사기꾼입니다.

### Argos을 열기 전에

1. [공식 Argos 사이트](https://argos.sovright.com) 또는 [GitHub 출시 페이지](https://github.com/sovright/argos/releases)에서 데스크톱 앱을 다운로드하세요. 체크섬이나 서명이 공개되어 있다면 확인하세요.
2. 최신 Argos 버전을 사용하세요. 2026년 9월 18일 기준으로 **v1.3.0**이 최신 권장 버전입니다. **`wallet.dat` 및 Sprout 복구에는 v1.2.0 이상을 사용하세요.** 1.1.0보다 오래된 빌드로도 검색은 할 수 있지만, 네트워크가 거부하는 Ironwood 이전 방식의 쓸어내기 거래를 구성합니다. 업데이트한 뒤 다시 시도하세요.
3. 신뢰할 수 있는 컴퓨터에서 작업하세요. 전체 디스크 암호화를 권장합니다. 시드, 패스프레이즈 또는 spending key가 보이는 동안 화면을 공유하지 마세요.
4. Argos에 붙여 넣기 전에, 본인이 관리하는 최신 지갑에서 통합 주소를 준비하세요. 예: [ZODL](https://zodl.com/). 해당 지갑에서 주소를 확인하세요.

### 시드 복구

1. Argos을 열고 **I have my 24-word seed phrase**를 선택하세요. 시드 복구에는 지갑 파일이 필요하지 않습니다.
2. 문구를 붙여 넣고 **Validate seed**를 클릭하세요. 시드가 유효하다는 메시지가 나오면 계속 진행하세요.
3. **birthday block height** 또는 지갑을 만든 시점의 대략적인 높이를 입력하세요. 더 이른 높이는 느리지만 너무 늦게 추정하는 것보다 안전합니다.
4. 서버 설정에서 현재 서버 사전 설정을 사용하거나 lightwalletd URL을 입력하세요. 쉼표로 구분한 URL은 입력 순서대로 시도합니다. 공개된 예시:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. 목적지 통합 주소를 붙여 넣으세요.
6. **start scan**을 클릭하세요. birthday 높이에 따라 몇 분에서 며칠까지 걸릴 수 있습니다. 작업 공간을 종료했다가 다시 열어도 검색은 이어집니다.
7. 검색이 끝나면 잔액, 예상 수수료와 목적지를 확인한 뒤 **sweep**를 클릭하세요.

쓸어내기 거래를 브로드캐스트하면 되돌릴 수 없습니다. 관련된 모든 풀이 쓸어내지고 목적지 지갑에 예상한 자금이 표시될 때까지 원래 지갑 파일을 보관하세요. 복구가 끝나면 새 활동에 레거시 비밀 자료를 계속 사용하지 말고 폐기하세요.

### 지갑 파일과 독립형 키

시작 화면의 **I have a wallet file**은 Zecwallet Lite 파일, zcashd `wallet.dat` 또는 독립형 Sapling 확장 spending key를 다룹니다. 독립형 Sprout spending key 복구는 Argos의 Sprout 복구 경로/CLI에서 처리합니다.

Argos은 지갑 파일을 수정하지 않고 읽습니다. 지갑이 암호화되어 있다면 요청에 따라 패스프레이즈를 입력하세요. 패스프레이즈는 메모리에 사용되며 디스크에 기록되지 않습니다. 검색을 시작하기 전에 투명, Sapling 및 Sprout 키의 개수를 확인하세요.

viewing key는 자금 사용을 승인할 수 없으므로 쓸어내기에 사용할 수 없습니다.

### Sprout 노트

Zecwallet Lite 시드는 Sprout 키를 파생하지 않습니다. 해당 키는 별도로 생성되었습니다. Sprout은 zcashd `wallet.dat`에서 복구하거나 CLI에서 독립형 spending key를 사용해 복구하세요.

파일에 이미 사용할 수 있는 노트 데이터와 캐시된 witness가 있다면 Argos은 체인을 검색하지 않고 **Sprout 자금 쓸어내기**를 제공할 수 있습니다. 그렇지 않으면 P2P 네트워크에서 재개 가능한 전체 블록 검색을 수행할 수 있습니다. 이 검색은 규모가 크고 느립니다. 여기에 기록되는 체크포인트는 자금 사용 권한을 부여하므로 원래 지갑처럼 안전하게 보호하세요.

Sprout 가치는 Sapling에만 도착할 수 있습니다. Sapling 자금이 확인되어 사용할 수 있게 되면, 복구한 Sapling 계정을 지원하는 최신 지갑을 사용해 **Ironwood**으로 옮기세요. Sapling에서 멈추지 마세요.

## 복구한 자금과 Ironwood 풀

Ironwood (NU6.3) 업그레이드가 2026년 7월 28일 활성화된 이후 Orchard 풀은 자금을 사용할 수만 있는 상태입니다. 새 가치는 이 풀에 들어올 수 없으며, 기존 가치는 턴스타일을 거쳐 Ironwood으로 나갑니다.

복구한 자금이 Orchard에 있다면 **최신 지갑에 내장된 마이그레이션 절차**를 사용해 Ironwood으로 옮기세요. Orchard은 NU6.3 이후 출금 전용입니다.

Zkool 6.37.0은 2026년 11월 12일 기준 최신 버전이며 Ironwood을 지원합니다. 6.35.0 이상을 사용하세요. 이전 빌드는 NU7의 메인넷 활성화 높이(블록 3,543,405)를 알지 못하므로 NU7 이전 규칙에 따라 거래를 구성합니다([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). 이 지갑의 마이그레이션 설계는 프라이버시에 중점을 두지만 ZIP 318 준수를 주장하는 것과는 다릅니다. 다른 최신 지갑은 ZIP 318 방식의 단계별 마이그레이션을 사용할 수 있습니다. 임의로 금액이나 일정을 정하지 말고 설치된 지갑의 최신 마이그레이션 화면과 출시 정보를 따르세요.

단계별 마이그레이션은 여러 거래를 사용할 수 있으므로 한 번에 옮길 때보다 총수수료가 높을 수 있습니다.

> **마이그레이션 금액은 공개됩니다.** 가치가 턴스타일을 통과할 때 송신자와 수신자는 거래정보 보호 상태로 남아 있어도 금액과 블록 높이는 온체인에 표시됩니다. 프라이버시가 중요하다면 지갑에 내장된 비공개 단계별 마이그레이션 정책을 사용하고, 필요한 경우 Tor 같은 네트워크 수준 프라이버시 기능이나 신뢰할 수 있는 다른 프라이버시 계층을 사용하세요. 네트워크 프라이버시는 IP 연결을 숨길 수 있지만, 공개된 이동 금액까지 숨기지는 않습니다.

## ZExCavator을 사용한 심층 복구

[ZExCavator](https://github.com/zingolabs/zexcavator)는 현재 Zecwallet Lite 지갑 파일과 지갑 형식 마이그레이션에 집중하는 **개발 중** Zingo Labs 복구 프로젝트입니다. 전체 ZeWIF 지원이 계속 개발 중인 가운데 README는 현재 자금 복구 사용자에게 **Zingolib** 내보내기 옵션을 안내합니다.

이 도구는 기본 복구 경로가 아니라 고급 사용자나 특수 사례를 위한 도구로 취급하세요. 일반적인 Zecwallet Lite 시드, 지갑 파일, zcashd `wallet.dat` 및 지원되는 독립형 spending key에는 먼저 Argos을 시도하세요. ZExCavator으로 복구한 자료는 사용하기 전에 관리 중인 지갑에서 확인하세요.

## 시드가 없을 때 전문 복구 이용하기

시드나 키가 사라졌다면 자체 호스팅 복원을 시작할 수 없습니다. 이런 상황에 놓인 사람들은 잊어버린 비밀번호, 하드웨어 고장 또는 읽을 수 없는 디스크 문제를 해결하기 위해 전문 복구 업체를 이용하기도 합니다.

이 방법은 아직 보유하고 있는 시드를 복원하는 것과 다릅니다. 작동하는 시드를 “복구”해 주겠다는 사람에게 넘기지 마세요. 이런 서비스를 가장한 사기가 흔합니다.

[Unciphered](https://unciphered.com)은 이 작업을 자체적으로 수행하는 업체로, Wired 등에서 다뤄진 적이 있습니다. 이 업체는 일반 암호화폐 복구 서비스이며 Zcash 전용 도구가 아닙니다. 작업 비용도 청구합니다. ZecHub는 어떤 복구 업체도 보증하지 않습니다. 이 방법을 이용한다면 공식 도메인을 직접 확인하고 먼저 다이렉트 메시지를 보내는 사람은 사기꾼이라고 생각하세요.

작동하는 시드나 spending key를 아직 보유하고 있다면, 대신 Zkool 또는 Argos 같은 자체 호스팅 복구 경로를 본인 컴퓨터에서 시작하세요.

## YWallet은 더 이상 관리되지 않습니다

오랫동안 이 페이지에서 권장한 복구 도구는 YWallet이었으며, 오래된 안내서 상당수가 여전히 이 도구를 안내합니다.

개발자는 이제 Ironwood 업데이트 이후 YWallet이 더 이상 Zcash을 지원하지 않는다고 밝혔으며, Zcash 사용자에게 관리 중인 후속 도구인 **Zkool**을 안내합니다. 오래된 YWallet 시드/키 자료는 보존하되, YWallet에서 새로운 Zcash 마이그레이션을 시작하지 마세요.

YWallet에서 가져온 Zcash 복구 자료가 이미 있다면 위에서 안내한 지원 시드/키 경로를 사용해 Zkool에서 복원하세요.

## 관련 페이지

- [지갑](/using-zcash/wallets) - 유지 관리되는 지갑과 Ironwood 지원 여부, Argos 포함
- [Ironwood](/zcash-tech/ironwood) - 업그레이드로 무엇이 바뀌었고 자금이 마이그레이션되는 이유
- [메모](/using-zcash/memos) - 암호화된 메모의 작동 방식
- [Viewing Keys](/zcash-tech/viewing-keys) - 자금 사용 권한 없이 읽기 전용으로 접근
- [라이트월렛 노드](/zcash-tech/lightwallet-nodes) - 공개 lightwalletd 엔드포인트로 Argos에서 사용할 수 있음
- [Argos 사용자 가이드](https://argos.sovright.com/guide.html) - Sovright의 공식 안내서
- [Naomi Brockwell의 복구 도구 안내](https://x.com/naomibrockwell/status/2079146521405333526) - Argos 안내와 전문 복구에 관한 설명
