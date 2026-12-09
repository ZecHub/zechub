<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# FROST 2-of-3 에스크로

에스크로를 이용하면 서로 신뢰하지 않는 두 사람이 거래할 수 있습니다. 거래가 완료될 때까지 구매자의 자금이 잠기고, 중립적인 제3자가 분쟁을 해결합니다. [FROST](FROST.md)를 사용하면 일반 거래정보 보호 거래처럼 Zcash에서 이 방식이 작동합니다.

## 설정

구매자, 판매자, 중재자가 2-of-3 임계값을 설정해 FROST 그룹을 만듭니다. 각자 지출 승인 키의 한 조각을 보유하며, 누구도 전체 키를 보유하지 않습니다. 그룹의 주소는 일반 거래정보 보호 주소이며, 이 주소로 전송된 새 자금은 [Ironwood](Ironwood.md) 풀에 들어갑니다. 이 풀은 NU6.3부터 운영 중입니다. Orchard 풀은 더 이상 새 가치를 받지 않습니다([ZIP 258](https://zips.z.cash/zip-0258)). 구매자는 Ironwood을 지원하는 지갑에서 해당 주소로 결제합니다.

FROST은 지출 승인 키만 분할합니다([ZIP 312](https://zips.z.cash/zip-0312)). 주소를 구성하는 다른 키 부분인 `nk`과 `rivk`는 분할하지 않습니다. [ZIP 2005](https://zips.z.cash/zip-2005)에 따라 그룹 구성원들은 비밀 `sk`에 대해 비공개로 합의하고, 이 값에서 해당 키 부분을 도출합니다. 이 방식은 Ironwood의 양자 복구 경로도 유지합니다. 따라서 중재자를 포함한 모든 구성원이 에스크로의 전체 viewing key를 보유합니다.

각 거래마다 새 그룹과 주소를 사용하세요. 그러면 키 조각과 해당 viewing key는 한 건의 거래만 드러내거나 이동할 수 있습니다.

## 지급 방법 세 가지

| 경우 | 서명하는 사람 | 결과 |
|---|---|---|
| 거래가 순조롭게 진행됨 | 구매자 + 판매자 | 판매자에게 지급되며, 중재자는 서명할 필요가 없습니다 |
| 분쟁, 판매자가 물품이나 서비스를 제공하지 않음 | 구매자 + 중재자 | 구매자에게 환불됩니다 |
| 분쟁, 제공 사실이 입증됨 | 판매자 + 중재자 | 판매자에게 지급됩니다 |

중재자를 포함해 어느 한 사람도 단독으로 자금을 이동할 수 없습니다.

## 각 당사자가 볼 수 있는 정보

- **구매자와 판매자:** 에스크로의 전체 viewing key로 입금, 입금에 포함된 메모, 잔액, 지급 내역을 볼 수 있습니다. 서명 요청을 받은 거래(PCZT)도 볼 수 있습니다.
- **중재자:** 같은 정보를 볼 수 있습니다. 중재자의 viewing key로 입금, 메모, 잔액, 지급 내역을 볼 수 있으며, 분쟁이 없어도 마찬가지입니다. 분쟁이 발생하면 당사자들이 보내기로 한 증거도 볼 수 있습니다. 에스크로 주소는 새로 만들어 한 건의 거래에만 사용되므로 당사자들의 다른 자금에 관한 정보는 볼 수 없습니다.
- **체인:** 거래정보 보호 입금 1건과 거래정보 보호 결제 1건을 기록합니다. FROST 서명은 일반 단일 서명 지출 승인 서명처럼 검증되므로, 체인에는 에스크로 거래였는지 또는 분쟁이 있었는지 표시되지 않습니다. 구매자가 Orchard 자금으로 결제하면 Ironwood으로 들어가는 금액은 공개됩니다([ZIP 318](https://zips.z.cash/zip-0318), 초안; [ZecHub: Ironwood](Ironwood.md)).

## 중재자가 서명하는 경우

중재자는 분쟁이 발생한 뒤, 자신이 결정한 지급 건에만 서명합니다. 신중한 서명자는 자신의 키 조각을 내주기 전에 서명 요청을 받은 해시만이 아니라 거래 자체를 확인합니다.

1. PCZT에서 sighash를 다시 계산하고 해당 해시에만 서명합니다. ZIP 312에서는 서명자가 해시가 거래와 일치하는지 확인해야 합니다.
2. 합의된 주소에는 합의된 금액만 정확히 전송됩니다.
3. 수수료는 이 거래의 [ZIP 317](https://zips.z.cash/zip-0317) 일반 수수료입니다.
4. 사용된 모든 노트는 에스크로 주소에 속합니다.
5. 에스크로 주소로 돌려받는 잔돈을 제외하고 다른 출력은 없습니다.
6. 거래에는 만료 높이가 있으므로, 서명된 거래가 채굴되지 않으면 유효하지 않은 상태가 됩니다.

그 밖의 거래는 모두 거부합니다. Zcash Foundation의 `frost-client`는 서명자에게 승인할 16진수 인코딩 메시지만 보여주므로([source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)), 이 확인에는 PCZT을 읽을 수 있는 도구가 필요합니다.

선택 사항으로, 중재자는 누구에게 얼마를 지급할지와 그 이유를 결정문에 서명해 구매자와 판매자에게만 보낼 수 있습니다. 결제 메모에 결정문의 해시를 넣으면 승자는 나중에 결정문과 거래를 연결할 수 있습니다. 결정문 공개는 기본 방식이 아닙니다. 공개하면 분쟁이 있었다는 사실이 드러나기 때문입니다.

## 알아두어야 할 제한 사항

- **담합:** 서명자 중 누구든 2명이 자금을 원하는 곳으로 보낼 수 있습니다. 중재자와 한 당사자가 공모하면 다른 당사자를 속일 수 있습니다. 잃을 것이 있는 중재자를 선택하고, 신뢰 수준에 맞게 거래 규모를 제한하세요.
- **키 생성:** 가능하면 분산 키 생성(DKG)을 사용하세요. 신뢰할 수 있는 딜러를 이용하면 딜러가 모든 키 조각을 볼 수 있습니다.
- **활성 상태 유지:** 당사자 2명이 사라지면 자금이 묶입니다. 거래정보 보호 노트에는 스크립트가 없으므로, “블록 N 이후에는 구매자만 지출 가능”과 같은 시간 잠금 환불이 없습니다. 거래 만료 높이([ZIP 203](https://zips.z.cash/zip-0203))는 채굴되지 않은 거래가 그 높이 이후 무효가 되게 할 뿐, 자금을 돌려보내지는 않습니다. 잠금 시간도 도움이 되지 않습니다. 투명 입력의 시퀀스 번호를 통해서만 적용되므로, 투명 입력이 없는 거래는 잠금 시간과 관계없이 최종 상태입니다([zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780)의 `IsFinalTx` 및 [Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152)의 `Transaction::lock_time` 참조).
- **백업:** 각 당사자는 자신의 키 조각, 그룹 공개 키 패키지, viewing key 자료를 백업해야 합니다. ZIP 2005의 `sk` 또는 최소한 전체 viewing key(`ak`, `nk`, `rivk`)를 백업하세요. 공개 키 패키지에는 그룹 키와 서명자들의 검증 키 조각만 들어 있습니다. `nk`와 `rivk`는 이 패키지로 복구할 수 없으며, 둘 없이는 누구도 에스크로의 노트를 찾거나 지출할 수 없습니다. 현재는 전체 viewing key만으로 노트를 찾아 지출할 수 있지만, ZIP 2005의 양자 복구 경로는 유지되지 않습니다. 이 경로에는 `sk`(또는 `qsk`)가 필요합니다. viewing key가 `zcash-sign`에서 나온 경우(아래 predgeAI 데모처럼), 그룹 키로 다시 계산할 수 없으므로 백업해야 합니다. 키 조각 복구는 명령줄 도구의 기능이 아니라 Zcash Foundation의 FROST 라이브러리 기능입니다. `frost-core`에는 [repair protocol](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html)이 있어 서명자 2명이 다른 서명자의 잃어버린 키 조각을 복구하도록 도울 수 있으며, 도구가 사용하는 `reddsa`의 RedPallas 암호 스위트에도 이 기능이 노출되어 있습니다([`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)). `frost-client`과 `zcash-sign`에는 이 기능을 위한 명령이 없습니다. 키 조각 2개를 잃으면 자금도 잃게 됩니다.

## 구현

- **[Zcash Foundation FROST 도구](https://github.com/ZcashFoundation/frost-tools)** (MIT 또는 Apache-2.0): 시연용 명령줄 도구입니다. 키 생성과 서명에는 `frost-client`를, 참여자 간 메시지 중계에는 `frostd`을, Orchard 또는 Ironwood PCZT에 FROST 서명을 추가하는 데는 `zcash-sign`을 사용합니다. Ironwood (v6) 서명은 [frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593)에서 추가되었습니다. 오늘날의 테스트넷처럼 NU7이 활성화된 네트워크에서는 `main` ([53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf))의 `zcash-sign`이 서명할 수 없습니다. 고정된 의존성이 NU7 합의 브랜치 ID를 알지 못하기 때문입니다 ([frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)). 아래의 predgeAI 시연은 해당 커밋에 librustzcash 개정판으로 이동시키는 [로컬 패치](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch)를 더해 테스트넷에서 서명합니다. `zcash-devtool`에서 사용하는 개정판입니다 (`eb38d7a`). 이 빌드에서는 `sign`만 작동하므로, 키는 여전히 패치되지 않은 `zcash-sign`에서 가져옵니다. 참고: `zcash-sign`의 현재 키 생성 기능은 ZIP 2005 (`use_qsk`) 키를 생성하지 않으므로, 해당 키로 받은 노트는 양자 복구 경로를 잃습니다. Orchard의 [`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed`](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22) 생성자로 viewing key를 만들기 때문입니다 ([frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591) 참조).
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)** (MIT): ZIP 2005 키를 사용해 Ironwood을 위한 FROST 2-of-3 서명자를 시험하는 프로토타입으로, 공동 서명자가 PCZT 자체를 확인합니다. 여기에는 [초안 QR 프로토콜 사양](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md) ([58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7)에서 시작)과 [변조 사례](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper) ([8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9)에서 추가)가 포함됩니다. 변조된 PCZT를 거부하는지 시험할 수 있도록 다른 공동 서명자도 채택할 수 있는 초안 형식입니다. 지금까지는 frost-zec 자체 사례만 병합되었습니다. 프로토타입에서는 키 분할값과 `sk`가 암호화되지 않은 채 저장되므로, 소액에만 사용하십시오. 공개 사항: frost-zec는 Khadim (OpenPGP-Wallet)이 작성하고 유지 관리합니다. 아래에서 predgeAI 시연을 실행하는 Predge는 작성자가 아닙니다. 작성자는 변조 사례의 유지 관리자 목록에 Predge를 올렸으며 ([frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)), Predge은 이들을 위한 사례 하나를 준비하고 있습니다.
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)** (MIT): 서명된 중재자 결정과 스텁 메시지 전송을 사용하는 이 2-of-3 에스크로의 신뢰할 수 있는 딜러 방식 테스트넷 시연입니다. 시연의 중재자는 Predge가 운영합니다. 실제 자금에는 사용하지 마십시오.

## 더 읽을거리

- [ZecHub: FROST](FROST.md)
- [ZecHub: FROST 및 임계값 커스터디](FROST_Threshold_Custody.md)
- [ZecHub: Ironwood](Ironwood.md)
- [ZIP 312: 지출 승인 다중 서명을 위한 FROST](https://zips.z.cash/zip-0312)
- [ZIP 2005: 양자 복구 가능성을 위한 Ironwood](https://zips.z.cash/zip-2005)(“FROST와 함께 사용” 섹션)
- [Zcash Foundation FROST 책: 기술 세부 사항Zcash](https://frost.zfnd.org/zcash/technical-details.html)(키 도출 및 백업)
