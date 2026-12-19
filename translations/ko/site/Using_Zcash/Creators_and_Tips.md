<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Creators_and_Tips.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# Zcash 크리에이터를 위한 도구

커뮤니티 도구 2가지를 사용하면 크리에이터가 수입을 공개하지 않고 ZEC로 대금을 받을 수 있습니다. Zcash.me에서는 주소가 포함된 프로필을 게시하고, TIPZ에서는 팬이 다른 암호화폐로 팁을 보내면 크리에이터는 거래정보 보호 ZEC를 받습니다. 두 서비스 모두 서드파티 프로젝트이므로 자금을 보내기 전에 직접 사이트를 확인하시기 바랍니다.

## 한눈에 보기

| | Zcash.me | TIPZ |
|---|---|---|
| **서비스 설명** | 인증된 Zcash 프로필 디렉터리 | 비공개 팁 링크 |
| **웹사이트** | [zcash.me](https://zcash.me/) | [tipz.cash](https://tipz.cash/) |
| **X 계정** | [@zcashme](https://x.com/zcashme) | [@tipz_cash](https://x.com/tipz_cash) |
| **내 링크** | `zcash.me/[username]` | `tipz.cash/@[username]` |
| **결제 방식** | 보낸 사람이 자신의 지갑을 사용해 ZEC를 전송 | 팬이 ETH, USDC, USDT 또는 SOL로 결제하고, ZEC로 환전 |
| **플랫폼 수수료** | 명시된 수수료 없음 | 플랫폼 수수료 0% |

## Zcash.me

Zcash.me는 프로필 디렉터리로, “Zcash를 위한 Linktree”입니다. 각 프로필에는 이름, 간단한 소개, 소셜 링크, 복사 가능한 통합 주소(unified address)가 표시되며, 인증된 계정에는 인증 배지가 표시됩니다.

### 프로필 설정하기

1. [zcash.me](https://zcash.me/)을 열고 **가입**을 선택합니다.
2. 사용자 이름을 정하고 소개와 프로필 사진을 추가합니다.
3. 통합 주소를 붙여넣습니다(`u1...`). 결제가 비공개로 유지되도록 거래정보 보호 수신처를 사용합니다.
4. 인증 배지를 받으려면 X 계정과 다른 프로필을 연결합니다.
5. 링크 `zcash.me/[yourusername]`를 공유합니다.

## TIPZ

TIPZ는 크리에이터를 위한 비공개 팁 프로토콜입니다. 팬은 링크를 열고 금액을 선택한 다음 암호화된 노트를 선택적으로 추가할 수 있습니다. ETH, USDC, USDT 또는 SOL로 결제할 수 있으며, 결제는 크리에이터가 거래정보 보호 ZEC를 받을 수 있도록 전달되고 환전됩니다.

| 팬이 결제하는 암호화폐 | 네트워크 |
|---|---|
| ETH | Ethereum |
| USDC, USDT | 여러 체인 |
| SOL | Solana |
| ZEC | Zcash로 직접 |

프로젝트가 안내하는 내용:

- **플랫폼 수수료 없음**. 또한 팁은 비수탁형이므로 자금은 본인의 지갑으로 전송됩니다.
- **거래정보 보호 방식으로 전달**되므로 잔액과 수입이 온체인(on-chain)에 공개되지 않습니다.
- 팁과 함께 전달되는 **비공개 노트**.
- **KYC 없음**, 정지될 수 있는 계정도 없습니다.

사이트에 따르면 환전은 시장 시세로 이뤄지며 정산에는 몇 분이 걸립니다. 팬에게 네트워크 수수료와 브릿지(bridge) 비용이 부과될 수 있습니다.

## 팁은 어떻게 전달되나요?

카페 카운터 위의 팁 병은 유리로 되어 있어, 누가 동전을 넣었는지와 얼마나 찼는지 모두가 볼 수 있습니다. 거래정보 보호 주소는 투입구가 있는 잠긴 우편함과 같습니다. 팬은 동전과 노트를 넣고, 주인만 우편함을 열 수 있습니다. TIPZ는 입구에 환전 서비스를 더해 팬이 ETH나 SOL을 가지고 와도 우편함에는 ZEC가 들어가게 합니다.

```
Fan (ETH / USDC / USDT / SOL)  ->  TIPZ routing and conversion  ->  Your shielded ZEC address
```

## 관련 페이지

- [통합 주소](/using-zcash/unified-addresses): 두 도구에서 요청하는 `u1...` 주소입니다.
- [지갑](/using-zcash/wallets): 거래정보 보호 팁을 받을 지갑을 선택합니다.
- [메모](/using-zcash/memos): 비공개 노트가 거래정보 보호 결제와 함께 전달되는 방식입니다.
- [결제 요청 URI](/using-zcash/payment-request-uris): 정해진 금액을 요청하는 `zcash:` 링크 또는 QR 코드입니다.
- [결제 지원 서비스](/using-zcash/payment-processors): ZEC를 받고 상품과 서비스를 판매하기 위한 도구입니다.
