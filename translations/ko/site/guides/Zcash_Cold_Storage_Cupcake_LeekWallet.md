# Zcash과 Cupcake 및 LeekWallet를 사용한 콜드 스토리지

## 요약

- Cupcake이 설치된 전용 오프라인 휴대폰과 Cake Wallet가 설치된 두 번째 기기를 사용해 QR 코드만으로 설정하세요.
- 테스트넷 프로젝트로 LeekWallet Zcash를 빌드하세요. Android 컴패니언은 USB 또는 Bluetooth로 페어링하며 실험적인 QR 서명을 지원합니다.
- 복구 단어를 오프라인으로 백업하고, 두 설정 중 하나를 신뢰하기 전에 복구를 연습하세요.

콜드 스토리지는 ZEC를 사용할 수 있는 키를 별도의 기기에 보관합니다. 온라인 지갑은 잔액을 확인하고 거래를 준비합니다. 온라인 지갑이 거래를 브로드캐스트하기 전에 서명 기기에서 각 지출을 검토하고 승인합니다.

| 서명 기기 | 온라인 컴패니언 | 사용할 설정 |
| --- | --- | --- |
| 전용 Android 휴대폰 또는 iPhone의 Cupcake | Android, iPhone 또는 iPad의 Cake Wallet | 여분의 휴대폰을 사용하는 QR 전용 설정입니다. Cupcake 1.2.0 및 Cake Wallet 6.5.4 이상이 필요합니다. [지원 버전](https://docs.cakewallet.com/cupcake/zcash) |
| ESP32-S3 CAM 보드의 LeekWallet Zcash | 프로젝트의 LeekWallet Zcash Android 포크 | 학습 및 테스트넷용 실험 빌드입니다. 문서화된 설정에서는 QR 서명을 시도하기 전에 USB 또는 Bluetooth로 페어링합니다. |

컴패니언은 거래를 찾고 수신 주소를 생성할 수 있도록 viewing key를 가져옵니다. 이 키를 얻은 사람은 누구나 지갑 활동을 알 수 있습니다. 결제자에게는 수신 주소를 공유하세요. 페어링 QR 코드와 viewing key는 비공개로 유지하세요. [Zcash 통합 viewing key](https://zips.z.cash/zip-0316)

## Cupcake 설정하기

### 오프라인 휴대폰에서 지갑 만들기

1. 작동하는 카메라와 지원되는 운영체제가 있는 전용 휴대폰에 공식 사이트에서 Cupcake를 설치하세요. 다른 기기에는 Cake Wallet를 설치하세요. Cupcake 설치가 끝나면 서명 기기에 SIM이 있다면 제거하고, 비행기 모드를 켠 다음 Wi-Fi와 Bluetooth가 꺼져 있는지 확인하세요. 이 시점부터 휴대폰을 오프라인 상태로 유지하세요. [Cupcake 다운로드](https://cupcakewallet.com/) · [Cake Wallet 릴리스](https://github.com/cake-tech/cake_wallet/releases)
2. Cupcake에서 **Zcash (ZEC)**를 선택한 다음 **새 지갑 만들기**를 선택하세요. PIN 또는 비밀번호를 설정하고 표시된 12 복구 단어를 순서대로 적으세요. 앱의 백업 확인 절차를 완료하세요. 복구 단어는 안전한 장소에 오프라인으로 보관하세요. 사진, 클라우드 노트 또는 채팅 사본을 만들면 지출 키가 온라인 시스템에 저장됩니다. [Cupcake 설정](https://docs.cakewallet.com/cupcake/getting-started)
3. 백업과 복구 방법을 마련해 두지 않았다면 시드 암호문구 설정을 끄세요. 이 기능을 켜면 복구할 때 단어뿐 아니라 대소문자까지 정확히 일치하는 암호문구도 필요합니다. 기기 PIN은 앱 잠금을 해제합니다. 나중에 유용한 스캔 날짜를 설정할 수 있도록 복구 정보와 함께 대략적인 생성 날짜를 적어 두세요. [Cupcake Zcash 옵션](https://docs.cakewallet.com/cupcake/zcash)

### Cake Wallet 연결하고 ZEC 받기

1. Cupcake 메뉴에서 **Cake Wallet에 연결**을 여세요. 온라인 기기에서 **지갑 → 지갑 복원 → Cupcake 앱**으로 이동한 뒤 오프라인 휴대폰에 표시된 페어링 QR 코드를 스캔하세요. 그러면 viewing key를 가져옵니다. 복구 단어는 오프라인 서명 기기에서만 입력하세요. [Cupcake 페어링 단계](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
2. 복원 날짜는 지갑을 만든 날보다 며칠 앞선 날짜로 설정하세요. Cupcake에서 기존 지갑을 복원했다면 첫 거래보다 앞선 날짜를 사용하세요. 날짜를 너무 늦게 설정하면 오래된 자금을 놓칠 수 있습니다. 블록 높이를 0으로 두면 훨씬 오래 걸립니다. Cake Wallet가 동기화를 마칠 때까지 기다리세요. [Cupcake 스캔 날짜](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
3. Cake Wallet에서 페어링된 Cupcake 계정의 **받기**를 여세요. Ironwood를 지원하는 발신자라면 **거래정보 보호**를 사용하세요. 발신자에게 호환되는 거래정보 보호 옵션이 필요하다면 **통합**을 사용하고, 해당 지갑에서 그 주소로 보낼 수 있는지 확인하세요. **공개**는 투명 주소입니다. 보내기 전에 발신 앱에 표시된 전체 목적지 주소와 페어링된 계정의 주소가 일치하는지 확인하세요. 시험에 써도 괜찮은 소액을 먼저 입금하고 확인을 기다리세요. [Cupcake 주소 유형](https://docs.cakewallet.com/cupcake/zcash#receive-zec)

### 시험 금액 보내기

1. Cake Wallet가 동기화를 마치면 본인이 관리하는 주소로 소액을 보내도록 준비하세요. 주소, 금액, 네트워크 수수료를 확인하세요. Cake Wallet의 보내기 확인 화면에 Cupcake가 스캔할 애니메이션 QR 코드가 표시됩니다.
2. Cupcake의 스캐너로 애니메이션 전체를 읽으세요. Cupcake의 확인 화면에서 목적지가 결제하려던 주소와 일치하는지 비교하세요. 서명하기 전에 금액과 수수료를 검토하세요. 다른 점이 있으면 취소하세요.
3. Cake Wallet에서 **QR 코드 스캔**을 사용해 Cupcake의 서명된 애니메이션을 읽으세요. 스캔이 끝나면 Cake Wallet가 브로드캐스트합니다. Cake Wallet에서 확인을 찾고 수신 지갑에 자금이 도착했는지 확인하세요. [Cupcake 보내기 안내](https://docs.cakewallet.com/cupcake/zcash#send-zec)

투명 주소로 받으면 Cake Wallet에 해당 자금이 별도로 표시됩니다. 거래정보 보호가 적용되지 않은 자금 알림을 열고 거래정보 보호 처리를 시작하세요. Cupcake에서 자기 전송과 수수료를 검토하고 서명한 다음 응답을 Cake Wallet에 스캔하세요. 거래정보 보호 잔액에서 사용하기 전에 확인을 기다리세요. [Cupcake 거래정보 보호 처리 안내](https://docs.cakewallet.com/cupcake/zcash#shield-zec-that-arrives-at-a-public-address)

## 테스트넷용 LeekWallet 빌드하기

LeekWallet는 독립적인 감사를 거치지 않은 DIY 서명 기기입니다. 펌웨어 `v0.1.0`에서는 플래시 암호화와 보안 부팅이 비활성화되어 있습니다. 보드에 물리적으로 접근하면 플래시 메모리가 노출될 수 있으며, 이 상황에서 PIN이 제공하는 보호는 제한적입니다. 새 테스트 시드를 사용하고 이 빌드에는 저축 자금을 넣지 마세요. 10월 컴패니언 빌드는 NU7 네트워크 업그레이드보다 이전 버전입니다. 온체인 테스트를 시도하기 전에 업데이트된 컴패니언이 있는지 호환성 안내를 확인하세요. 10월 컴패니언만 있다면 시뮬레이터부터 시작하세요. [프로젝트 상태](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#status) · [NU7 호환성 안내](https://github.com/0xOucan/leekwallet-zcash/blob/zecathon/docs/zcash/MAINNET.md#nu7)

### 서명 기기 조립, 확인 및 초기화

1. 원래 OLED 빌드에는 OV5640 카메라가 장착된 ESP32-S3-N16R8 CAM 보드와 1.5인치 SH1107 128 × 128 I²C OLED, EC11 로터리 인코더 및 취소 버튼을 사용하세요. 해당 보드의 핀 표를 따라 정확히 배선하고 모듈에는 3.3 V 전원을 공급하세요. 배선을 바꾸기 전에 보드의 전원을 분리하세요. [OLED 빌드 배선](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/firmware/docs/WIRING-S3CAM.md)
2. 해당 보드와 디스플레이용 펌웨어를 확인하세요. 릴리스 체크섬 목록의 서명을 확인한 다음 다운로드한 파일이 서명된 해시와 일치하는지 비교하세요. 비어 있는 보드를 USB로 연결하고 프로젝트의 플래셔 안내를 따르세요. 프로비저닝 이미지는 저장된 지갑을 삭제합니다. 기존 보드라면 복구 백업을 확인하고 해당 보드용 업데이트 안내를 따르세요. [릴리스 확인 안내](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#verifying-a-download) · [프로비저닝 및 업데이트 이미지](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#what-a-release-contains)
3. 플래싱이 끝나면 보드를 컴퓨터에서 분리하세요. QR을 사용할 때는 독립된 전원에 연결하세요. 보드에서 **새 지갑**을 선택하고 새 시드를 생성해 오프라인으로 기록하세요. 지갑 저장 옵션을 사용한다면 PIN을 설정하세요. 이 작업 내내 보드와 컴패니언을 테스트넷에 연결해 두세요. [펌웨어 개요](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#what-works)

### 테스트넷 컴패니언 페어링 및 보내기 검토

1. 프로젝트의 ZODL 포크에서 64비트 Android **LeekWallet Zcash(테스트넷)** 앱을 사용하세요. `3.17.0-leek.2` 프리릴리스는 `leek.1`의 페어링 문제를 수정합니다. 컴패니언의 서명된 릴리스 정보를 사용해 앱을 확인하세요. [Android 릴리스](https://github.com/0xOucan/leekwallet-zcash-android/releases) · [앱 확인 안내](https://github.com/0xOucan/leekwallet-zcash-android/blob/v3.17.0-leek.2/LEEKWALLET-RELEASE.md)
2. 컴패니언에서 **LeekWallet**를 하드웨어 지갑으로 추가하세요. 설정에는 USB 온더고 케이블 또는 Bluetooth를 선택하세요. 두 화면에 표시된 6자리가 일치하는지 확인한 다음 보드에서 승인하세요. 컴패니언은 스캔 시작 블록 높이와 함께 보기 전용 계정을 가져옵니다. [Android 페어링 안내](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#using-it-with-the-board)
3. 연결된 지갑의 받기 화면에서 연결된 상태로 **기기에서 확인**을 사용하고, 보드에 표시된 주소와 휴대폰의 주소를 비교하세요. 네트워크와 호환되는 빌드로 테스트하려면 테스트넷 코인(TAZ)을 사용하세요. 컴패니언이 동기화를 마칠 때까지 기다리세요. [LeekWallet 받기 확인](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)
4. 실험적인 QR 서명을 사용하려면 USB 데이터 연결을 끊고 Bluetooth를 꺼 두세요. 페어링된 LeekWallet 계정에서 시험용 보내기를 준비하고 서명 화면에서 QR을 선택하세요. 보드 카메라가 서명되지 않은 거래의 애니메이션을 읽을 수 있도록 휴대폰을 고정하세요. 승인하기 전에 보드에서 각 출력을 검토하세요. 보드의 응답 QR 코드를 휴대폰으로 스캔하세요. 컴패니언은 서명을 적용하고 거래를 증명한 뒤 브로드캐스트합니다. 다른 보내기를 시도하기 전에 수신 테스트넷 지갑을 확인하세요. [LeekWallet 서명 흐름](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#how-it-works) · [Android QR 지원](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)

사용 가능한 릴리스로 테스트넷에서 보낼 수 없다면 공개 테스트 키가 포함된 프로젝트의 시뮬레이션 보드로 흐름을 살펴보세요. 실제 복구 단어를 시뮬레이터, 컴패니언 앱, 브라우저에 입력하지 마세요. [LeekWallet 시뮬레이터](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon/firmware/sim)

## 콜드 스토리지를 신뢰하기 전에 복구 확인하기

사용한 서명 기기와 네트워크, 지갑 생성 날짜 또는 블록 높이, 서명 기기에 계정이 여러 개 있다면 해당 계정을 기록하세요. 여분의 오프라인 서명 기기에서 복구 단어와 선택 사항인 암호문구를 사용해 복원을 연습하세요. 자금을 더 넣기 전에 동일한 계정이 복원되는지 확인하세요. 온라인 기기만 잃어버린 경우 서명 기기와 다시 페어링해 컴패니언을 만들고 지갑의 원래 날짜부터 다시 스캔하세요. 복구를 시험하려고 유일하게 작동하는 서명 기기를 초기화하지 마세요.

*이 안내의 절차는 릴리스 노트, 프로젝트 문서 및 소스 검토를 바탕으로 작성되었습니다.*

## 관련 페이지

- [Zcash 지갑](/using-zcash/wallets)
- [거래정보 보호 콜드 서명](/zcash-tech/shielded-cold-signing)
