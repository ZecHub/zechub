# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> 거래정보 보호 ZEC로 AI 서비스를 비공개로 결제하기

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  초급 - 10분
</span>


NanoGPT에서는 계정이나 이메일 없이 거래정보 보호 ZEC를 직접 사용할 수 있으며, CrossPay를 사용하면 ZEC를 전혀 받지 않는 서비스에도 결제할 수 있습니다. 이 가이드에서는 두 가지 방법과 각 방법에서 온체인에 공개되는 정보를 살펴봅니다.

카드로 AI 서비스 요금을 결제하면 작성하는 모든 프롬프트가 법적 신원과 연결되고, 결제 처리 업체도 이를 볼 수 있습니다. 거래정보 보호 ZEC에서 결제하면 이를 피할 수 있습니다. AI 구독을 실명과 연결하고 싶지 않은 분, 법인 카드 없이 추론 서비스를 결제하는 개발자, AI 서비스에 대한 카드 결제가 되지 않는 국가에 거주하는 분을 위한 방법입니다.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> 왜 Zcash인가요?

거래정보 보호 결제는 송신자, 수신자, 금액을 숨깁니다. 서비스는 결제를 받고, 체인을 지켜보는 누구도 누가 결제했는지 또는 얼마를 결제했는지 알 수 없습니다.

이 내용은 거래정보 보호 자금**에서** 결제할 때만 적용됩니다. 이 페이지에서는 언제 적용되고 언제 적용되지 않는지 구체적으로 설명합니다.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> 준비물

- **거래정보 보호** 잔액에 있는 ZEC
- 통합 주소로 보낼 수 있는 지갑. 이 안내에서는 브라우저 확장 프로그램인 **Noir Wallet**을 사용하므로 전체 절차를 한 창에서 진행할 수 있습니다. Zkool와 Zodl도 같은 방식으로 사용할 수 있습니다
- 따라 해 볼 수수료 약 $1

> **거래소에서 시작하시나요?** Binance를 포함한 대부분의 거래소는 ZEC를 **투명** 주소로만 출금하며, 목적지로 `u1...` 주소를 받지 않습니다. 먼저 본인의 투명 주소로 출금한 다음, 지갑에서 거래정보를 보호하고 거래정보 보호 잔액에서 결제하세요.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 방법 1: NanoGPT에서 직접 결제하기

[NanoGPT](https://nano-gpt.com/)에서는 GPT, Claude, Gemini 및 이미지 모델을 포함한 200개 이상의 모델을 이용할 수 있고, ZEC를 기본적으로 지원합니다.

### 1단계: 열어서 바로 사용하기. 가입할 필요가 없습니다

nano-gpt.com에 접속해 사용을 시작하세요. 모든 세션은 기본적으로 익명이며, 앱에서도 이를 명시합니다. *“이미 NanoGPT를 비공개로 사용하고 있습니다.”* 계정을 만들거나 이메일을 제공할 필요가 없습니다.

### 2단계: 먼저 로그인 토큰 저장하기

잔액을 충전하기 전에 **설정**을 열어 로그인 토큰을 만든 다음 안전한 곳에 저장하세요.

> **이 단계는 자금을 보호합니다.** 익명 잔액은 브라우저의 로컬 데이터에 저장됩니다. 토큰을 저장하지 않은 채 쿠키를 지우면 잔액이 사라지고, 복구할 계정도 없습니다. 입금한 다음이 아니라 입금하기 전에 이 단계를 완료하세요.

### 3단계: 잔액 충전하기

**잔액**을 열고 **사용자 지정**을 선택한 다음 금액을 입력하세요. 최소 금액은 **$0.10**이고 최대 금액은 $5,000입니다. NanoGPT에서 충전 금액으로 이용할 수 있는 분량을 확인할 수 있습니다. $1로 GPT 5.5 프롬프트 약 12개 또는 이미지 18개를 이용할 수 있습니다.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### 4단계: Zcash 선택하기

**디지털 통화**를 선택한 다음 목록에서 **Zcash**을 선택하세요.

선택한 금액에 대한 QR 코드, 결제 주소, **최소 송금액**이 ZEC로 표시됩니다. 이 금액은 페이지를 불러온 시점의 시세를 기준으로 산정됩니다.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### 5단계: 지갑에서 보내기

주소를 지갑에 복사하고 금액을 입력한 다음 전송하세요. 네트워크 수수료는 약 **0.00015 ZEC**입니다.

> **최소 금액보다 조금 더 보내세요.** 페이지를 불러올 때 견적이 산정되며, 거래가 확인되기 전에 ZEC의 시세가 변동할 수 있습니다. 테스트에서는 최소 금액만 정확히 보냈을 때 $1.00 대신 **$0.99**가 적립되었습니다. 명목 금액이 똑같이 $1인 경우에도 조금 더 보내면 $1.17이 적립되었습니다. NanoGPT에서 실제로 보낸 금액을 적립하기 때문입니다.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### 6단계: 약 30초 기다리기

지갑에 거래가 대기 중으로 표시된 다음 확인 중으로 바뀝니다. NanoGPT에서는 **첫 번째 확인**이 끝나면 잔액을 적립하므로, 세 번 모두 확인될 때까지 기다릴 필요가 없습니다.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

잔액이 표시되면 즉시 사용할 수 있습니다.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> 방법 2: ZEC를 받지 않는 서비스

대부분의 AI 서비스는 ZEC를 받지 않습니다. **Venice.ai**와 **OpenRouter**는 모두 대신 USDC를 받으며, OpenRouter에서는 결제 시 사용할 체인을 선택할 수 있습니다.

이런 서비스에는 [Zodl](/zcash-organizations/zodl)에서 **CrossPay**을 사용하세요. 거래정보 보호 ZEC를 사용하면 중앙화 거래소나 KYC 없이 NEAR Intents를 거쳐 수신자가 요청한 자산으로 결제할 수 있습니다.

1. 서비스의 결제 주소와 필요한 자산 및 체인을 확인하세요. 예: Base의 USDC
2. Zodl를 열고 **CrossPay**을 선택하세요
3. 해당 주소를 입력하고, 서비스에서 요청한 자산을 선택한 다음 금액을 입력하세요
4. 거래정보 보호 잔액에서 보내세요

ZEC가 거래정보 보호 상태로 나갑니다. 서비스에는 일반적인 USDC 결제가 들어오는 것으로 보이며, 결제가 ZEC에서 시작되었다는 사실은 알 수 없습니다.

> 스왑 단계는 도착지 체인에 공개되므로 USDC 결제 자체는 다른 USDC 결제와 마찬가지로 공개됩니다. 비공개로 유지되는 것은 Zcash 쪽과 두 거래 사이의 연결입니다.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> 단계별로 공개되는 정보

대부분의 가이드에서 건너뛰는 내용입니다.

| 진행 상황 | 서비스가 알게 되는 정보 | 온체인에 기록되는 정보 |
|---|---|---|
| 둘러보기 및 프롬프트 입력 | 없음. 계정도 이메일도 없음 | 없음 |
| 입금 주소 발급 | 없음 | 없음 |
| **Sapling에서** 결제 | 사용한 입금 주소 | 없음. 거래정보 보호 상태에서 거래정보 보호 상태로 전송 |
| **Ironwood에서** 결제 | 위와 같음 | **금액과 블록 높이** |
| **투명 주소에서** 결제 | 위와 같음 | 금액과 사용자의 t 주소 |
| 위의 모든 경우 | Tor 또는 VPN을 사용하지 않으면 IP 주소 | 해당 없음 |

### 풀이 중요한 이유

NanoGPT의 입금 주소는 통합 주소입니다. 2026년 8월에 발급된 주소를 디코딩하면 수신자가 정확히 2개 표시됩니다. **Sapling**와 **Orchard**입니다.

[Ironwood](/zcash-tech/ironwood) 업그레이드가 2026년 7월 28일에 활성화된 이후, Orchard는 보내기 전용이며 새로운 자금은 들어올 수 없습니다. 따라서 **Sapling만 실제로 결제가 도착할 수 있는 수신자**로 남습니다.

그러므로 ZEC가 이미 Sapling에 있다면 결제는 Sapling에서 Sapling로 이루어져 아무 정보도 공개되지 않습니다. 하지만 Ironwood로 마이그레이션한 경우에는 결제 과정에서 풀이 바뀌며, 송신자와 수신자는 계속 숨겨져도 [턴스타일](/zcash-tech/the-turnstile)이 금액과 블록 높이를 공개합니다.

두 경우 모두 화면은 똑같이 보입니다. 결제용으로 소량의 Sapling 잔액을 유지하는 것이 가장 간단한 해결책입니다.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> 피해야 할 흔한 실수

- 로그인 토큰을 저장하기 전에 입금한 다음 쿠키를 지우기
- 최소 송금액만 정확히 보내 1센트 부족하게 적립되기
- 거래소에서 `u1...` 주소로 바로 출금하려고 하기
- 어느 풀에서 지출했는지 확인하지 않은 채 결제가 비공개라고 생각하기
- 신원을 밝히지 않는 것이 목적이었는데 일반 연결을 통해 결제하기

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> 관련 문서

- [Ironwood](/zcash-tech/ironwood) - 자금이 보관되는 풀이 바뀐 이유
- [턴스타일](/zcash-tech/the-turnstile) - 자금이 풀 사이를 이동할 때 공개되는 정보
- [지갑](/using-zcash/wallets) - 유지 관리 중인 지갑
- [ZODL](/zcash-organizations/zodl) - CrossPay의 기반이 되는 지갑

<br/>

## 다음 단계

- [신원 연결 없이 송금하기](/zcash-use-cases/send-money-without-linking-identity)

<br/>
