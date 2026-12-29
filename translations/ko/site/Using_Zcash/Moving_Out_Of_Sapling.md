<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# ZEC을 Sapling 밖으로 옮기기

> 2027년 1월 12일부터 모든 Sapling 지출을 일시 중지하자는 제안이 나왔습니다. 아직 결정된 사안은 아닙니다. Sapling ZEC을 보유하고 있다면 그 전에 Ironwood으로 옮기세요.

## 요약

- **제안 내용:** 2027년 1월 12일부터 양자 복구 기능이 가동될 때까지 모든 Sapling 거래를 일시 중지합니다.
- **결정된 사안인가요?** 아닙니다. 두 차례의 자문 투표가 2027년 1월 5일에 마감되며, 채굴자도 변경 사항을 채택해야 합니다.
- **해야 할 일:** 지갑을 업데이트하고 Sapling ZEC을 Ironwood으로 옮기세요. ZODL, Zkool, Cake Wallet, Vizor, Nozy에서 옮길 수 있습니다.
- **기다리면 안 되는 사람:** zcashd에서 내보낸 키를 보유한 사람이나, 아직 가지고 있는 seed phrase에서 생성되지 않은 키를 보유한 사람입니다.
- **공개되는 정보:** Sapling에서 나가는 금액은 공개됩니다. 그 금액이 Ironwood 안에서 어디로 가는지는 공개되지 않습니다.

_마지막 확인일: 2026년 12월 28일._

## Sapling ZEC을 보유하고 계신가요?

Sapling은 오래된 거래정보 보호 구역입니다. 2026년 12월 17일 [NU8](/zcash-tech/nu8)이 활성화된 이후로 새로운 ZEC은 이곳에 들어갈 수 없지만, 이미 안에 있는 ZEC은 계속 지출할 수 있습니다.

다음 중 하나라도 해당하면 확인해 보세요.

- `zs`로 시작하는 주소에서 ZEC을 받았습니다
- 지갑에 Sapling 잔액이 표시되거나, Sapling 자금을 옮기라는 배너가 표시됩니다
- 오래된 지갑, `wallet.dat` 파일 또는 몇 년 동안 열어보지 않은 seed phrase가 있습니다

통합 주소(`u1...`)에는 Sapling 수신 주소도 포함될 수 있으므로, 통합 주소를 사용한다고 해서 해당 사항이 없다고 단정할 수는 없습니다. 가장 확실한 방법은 업데이트된 앱에서 지갑을 열고 동기화가 완료되도록 하는 것입니다.

Ironwood의 ZEC, Orchard 또는 투명 주소는 이 제안의 대상이 아닙니다.

## 제안 내용

2026년 12월 22일, Zcash개 [단체가](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414) 2027년 1월 12일부터 Sapling 인출을 일시 중지하자고 제안했습니다. Sapling은 Orchard 및 Ironwood와 다른 종류의 타원 곡선을 사용하며, 해당 종류의 곡선에 대한 알려진 최선의 공격 기법은 11월 이후 빠르게 개선되었습니다. Zcash Foundation은 현재 진행 중인 공격을 알고 있지 않으며 알려진 공격은 현재로서는 현실성이 없다고 밝혔습니다. 따라서 이번 일시 중지는 예방 조치입니다. 양자 안전 복구 방식이 가동되면 Sapling을 다시 열 예정입니다.

| 질문 | 답변 |
| --- | --- |
| 확정된 사안인가요? | 아닙니다. Zcash 커뮤니티 자문 패널 투표와 코인 보유자 투표는 [자문](https://zfnd.org/the-sapling-pause-poll) 투표이며, 2027년 1월 5일에 마감됩니다. 채굴자도 변경 사항을 채택해야 합니다. |
| 날짜를 놓치면 어떻게 되나요? | 일시 중지가 시행되면 구역이 다시 열릴 때까지 Sapling ZEC을 지출할 수 없습니다. 재개 날짜는 정해지지 않았습니다. |
| 복구를 통해 제 자금도 복구할 수 있나요? | seed phrase가 있는 표준 소프트웨어 지갑의 자금은 복구할 수 있을 것으로 예상됩니다. 예를 들어 `z_exportkey`을 사용해 zcashd에서 내보낸 일부 키는 복구되지 않을 수 있습니다. |

## 지금 옮길 수 있는 지갑

| 지갑 | Sapling에서 Ironwood로 | 방법 |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24 이상(iPhone 및 Android) | 가능, 한 번에 전송 | 동기화가 완료되면 홈 화면에 표시되는 안내를 따르세요. 소프트웨어 지갑에서만 사용할 수 있습니다. |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1 이상 | 가능, 소액씩 전송 | Note Migration을 여세요. 출발지로 Sapling을, 도착지로 Ironwood를 선택하세요. |
| [Cake Wallet](https://cakewallet.com) 6.7.0 이상 | 자동 | 앱을 최신 상태로 유지하고 동기화하세요. 누를 버튼은 없습니다. |
| [Vizor](https://vizor.cash/) 0.0.73 이상 | 가능, 한 단계로 전송 | 홈 화면의 배너를 따르세요. Keystone 또는 Ledger 계정에서는 사용할 수 없습니다. |
| [Nozy](https://www.nozywallet.com/) 데스크톱 beta.13 | 가능, 노트 한 개씩 전송 | Sapling 탭을 열고 Shield Sapling을 누른 뒤 잔액이 없어질 때까지 반복하세요. Zebra 노드가 필요하므로 고급 사용자에게 적합합니다. |
| Zingo | 아직 불가 | Zingo PC 3.1.2와 Zingo 모바일 3.1.1은 Orchard 자금만 옮깁니다. |
| YWallet | 불가 | 더 이상 Zcash을 지원하지 않습니다. 대신 Zkool에서 seed phrase를 복원하세요. |

Sapling 지원 여부는 Edge, Unstoppable, Noir에서 확인되지 않았습니다. 해당 지갑을 믿고 진행하기 전에 지갑 팀에 문의하세요.

## 단계별로 옮기기

1. **먼저 백업하세요.** seed phrase를 적어 두었는지 확인하세요.
2. **공식 사이트나 앱 스토어에서 지갑을 업데이트하세요.** NU8 이전 버전에서는 전송할 수 없습니다.
3. **동기화가 완전히 끝날 때까지 기다리세요.** 오래된 지갑은 시간이 걸릴 수 있습니다. 잔액이 너무 적어 보이면 [지갑 생일 높이](/using-zcash/wallet-birthday-height)를 확인하세요.
4. **위 표를 참고해 옮기기를 시작하세요.** 확인하기 전에 금액과 수수료를 확인하세요.
5. **거래가 확인될 때까지 기다리세요.** 그런 다음 Sapling 잔액이 0이거나 거의 0인지 확인하세요. 수수료보다 가치가 낮은 아주 적은 금액은 남을 수 있습니다.
6. **새 주소를 공유하세요.** `zs` 주소를 더는 알려주지 마세요. 이미 Sapling에 있는 ZEC만 그 주소로 지불할 수 있습니다.

1월 11일까지 미루지 마세요. 잔액이 많거나 오래된 지갑은 거래를 여러 번 해야 할 수 있습니다.

## 개인정보 보호하기

Sapling에서 자금을 옮길 때마다 금액이 공개 체인에 표시됩니다. 주소나 Ironwood 안에서 ZEC이 어디로 가는지는 표시되지 않습니다.

- **한 번에 전송하면** 가장 빠르지만 전체 금액이 한꺼번에 공개됩니다
- **며칠에 걸쳐 소액씩 전송하면** 공개되는 정보가 줄어듭니다. Zkool에서 옮기기를 나눠 처리할 수 있습니다
- **투명 주소로 보내지 마세요.** 금액과 새 잔액이 모두 공개됩니다

마감일이 가까우면 완벽하게 나눠 보내는 것보다 제때 옮기는 일이 더 중요합니다.

## 오래된 지갑 파일 및 내보낸 키

본인에게 해당하는 경우 여기서부터 시작하세요. 이런 키는 복구 대상에 포함되지 않을 수 있습니다.

- **zcashd `wallet.dat`, Zecwallet Lite 또는 단일 Sapling 키:** [Argos](https://argos.sovright.com/) 2.1.0 이상을 사용하세요. 파일이나 키를 스캔한 뒤 찾은 자금을 선택한 주소로 보냅니다. 업데이트된 지갑에서 새 통합 주소를 사용하세요
- **오래된 지갑의 seed phrase:** Zkool에서 복원한 다음 Note Migration을 사용하세요

전체 단계는 [자금 복구](/using-zcash/recovering-funds)에서 확인하세요.

## 안전하게 이용하기

마감일이 다가오면 사기꾼이 나타납니다.

- 자금 이동은 본인의 지갑 안에서 진행됩니다. 도움을 준다며 seed phrase를 요구하는 사람은 없습니다
- seed phrase나 키를 웹사이트에 입력하지 마세요. 대신 옮겨 주겠다며 접근하는 사람에게 ZEC을 보내지 마세요
- 지갑은 공식 페이지에서만 다운로드하세요

## 출처

- [1월 12일 Sapling 인출 중단 제안(Zcash 커뮤니티 포럼)](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)
- [Sapling 일시 중지 투표(Zcash Foundation)](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219: Sapling 체인 가치 풀에 새 가치 추가 중단](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0 Android용: 변경 기록](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [iPhone용 ZODL: App Store 버전 기록](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkool 변경 기록](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet: Ironwood 마이그레이션](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor: Sapling 마이그레이션](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy: Sapling에서 Ironwood로 소스 코드](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC 3.1.1 릴리스 노트](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [Shield 가능 여부: 출처가 포함된 지갑별 메모](https://canishield.app/sapling), 이 페이지 작성자가 관리

## 관련 페이지

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [거래정보 보호 구역](/using-zcash/shielded-pools)
- [자금 복구](/using-zcash/recovering-funds)
- [지갑](/using-zcash/wallets)
