<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Creators_and_Tips.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 크리에이터를 위한 도구

커뮤니티 도구 2가지를 이용하면 수입을 공개하지 않고도 ZEC로 대금을 받을 수 있습니다. Zcash.me에서는 주소 (address)가 포함된 프로필을 만들 수 있으며, TIPZ를 이용하면 팬들이 다른 암호화폐로 팁을 보내고 크리에이터는 거래정보 보호 방식의 ZEC를 받을 수 있습니다. 두 도구 모두 제3자 프로젝트이므로, 자금을 보내기 전에 직접 사이트를 확인하시기 바랍니다.

## 한눈에 보기

| | Zcash.me | TIPZ |
|---|---|---|
| **서비스 설명** | 인증된 Zcash 프로필 디렉터리 | 비공개 팁 링크 |
| **웹사이트** | [zcash.me](https://zcash.me/) | [tipz.cash](https://tipz.cash/) |
| **X 계정** | [@zcashme](https://x.com/zcashme) | [@tipz_cash](https://x.com/tipz_cash) |
| **내 링크** | `zcash.me/[username]` | `tipz.cash/@[username]` |
| **결제하는 사람** | 보낸 사람이 자신의 지갑 (wallet)을 사용해 ZEC를 보냅니다 | 팬이 ETH, USDC, USDT 또는 SOL로 결제하면 ZEC로 환전됩니다 |
| **플랫폼 수수료** | 표시된 수수료 없음 | 플랫폼 수수료 0% |

## Zcash.me

Zcash.me는 프로필 디렉터리로, “”Zcash를 위한 Linktree””입니다. 각 프로필에는 이름, 짧은 소개, 소셜 링크, 복사할 수 있는 통합 주소가 표시되며, 계정 인증이 완료되면 인증 배지가 표시됩니다.

### 프로필 설정하기

1. [zcash.me](https://zcash.me/)에 접속해 **Join**을 선택합니다.
2. 사용자 이름을 정하고 소개와 프로필 사진을 추가합니다.
3. 통합 주소 (unified address)를 붙여 넣습니다 (`u1...`). 결제 정보가 비공개로 유지되도록 거래정보 보호 수신처를 사용합니다.
4. 인증 배지를 받으려면 X 계정과 다른 프로필을 연결합니다.
5. 링크 `zcash.me/[yourusername]`를 공유합니다.

## TIPZ

TIPZ는 크리에이터를 위한 비공개 팁 프로토콜입니다. 팬은 링크를 열고 금액을 선택한 다음, 원한다면 암호화된 노트 (note)를 추가할 수 있습니다. ETH, USDC, USDT 또는 SOL로 결제할 수 있으며, 결제가 전달 및 환전되어 크리에이터는 거래정보 보호 방식의 ZEC를 받습니다.

| 팬의 결제 수단 | 네트워크 |
|---|---|
| ETH | Ethereum |
| USDC, USDT | 여러 체인 |
| SOL | Solana |
| ZEC | Zcash로 직접 |

프로젝트에서 안내하는 내용:

- **플랫폼 수수료 없음**. 팁은 비수탁형이므로 자금은 크리에이터의 지갑으로 전달됩니다.
- **거래정보 보호 방식으로 전달**되므로 잔액과 수입이 온체인 (on-chain)에 공개되지 않습니다.
- 팁과 함께 전달되는 **비공개 노트**.
- **KYC 없음**. 정지될 수 있는 계정도 없습니다.

사이트에 따르면 환전은 시장 환율로 이루어지고 정산에는 몇 분이 걸립니다. 팬에게 네트워크 및 브릿지 비용이 부과될 수도 있습니다.

## 팁 전달 방식

카페 계산대에 놓인 팁 병은 유리로 되어 있어 누가 동전을 넣었는지, 얼마나 찼는지 누구나 볼 수 있습니다. 거래정보 보호 주소는 투입구가 달린 잠긴 우편함과 같습니다. 팬은 동전과 노트를 넣고, 소유자만 상자를 열 수 있습니다. TIPZ는 입구에 통화 교환 서비스를 더해 팬이 ETH나 SOL을 가지고 와도 우편함에는 ZEC가 들어가게 합니다.

```
Fan (ETH / USDC / USDT / SOL)  ->  TIPZ routing and conversion  ->  Your shielded ZEC address
```

## 관련 페이지

- [통합 주소](/using-zcash/unified-addresses): 두 도구에서 요청하는 `u1...` 주소입니다.
- [지갑](/using-zcash/wallets): 거래정보 보호 팁을 받을 지갑을 선택합니다.
- [메모](/using-zcash/memos): 비공개 노트가 거래정보 보호 결제와 함께 전달되는 방식입니다.
- [결제 요청 URI](/using-zcash/payment-request-uris): 지정된 금액을 요청하는 `zcash:` 링크 또는 QR 코드입니다.
- [결제 지원 서비스](/using-zcash/payment-processors): ZEC로 상품과 서비스를 판매하는 도구입니다.
