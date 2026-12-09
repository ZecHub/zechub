<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# BTCPay Server의 Zcash 지원: 전체 설치 및 통합 안내

BTCPay Server를 사용하면 판매자가 청구서(invoice)를 만들고 자신이 관리하는 지갑(wallet)으로 ZEC를 직접 받을 수 있습니다. Zcash 플러그인은 viewing key를 통해 각 상점을 별도의 수신 계정에 연결하므로, 결제 서버는 결제(payment)를 지출하는 데 필요한 키를 보유하지 않고도 결제를 감지할 수 있습니다.

이 안내는 **Zcash 플러그인 2.0.0** 및 **2026년 11월 30일**에 출시된 공식 Docker 배포 환경을 다룹니다. 버전 2.0에는 여러 상점 지갑, Zkool GraphQL 백엔드, 멤풀 알림이 추가되었습니다. 선언된 최소 BTCPay Server 버전은 **2.3.7**입니다. [릴리스 노트](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) 및 [플러그인 요구 사항](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs)을 참조하십시오.

> 이전 플러그인으로 이미 ZEC를 받고 계십니까? 플러그인이나 지갑 서비스를 변경하기 전에 [기존 상점 업그레이드](#upgrading-an-existing-store)를 읽으십시오. 이전 전역 지갑은 독립적인 상점 지갑으로 자동 변환되지 않습니다.

<a id="table-of-contents"></a>

## 목차

- [프라이버시 및 자금 관리](#privacy-and-control-of-funds)
- [BTCPay Server를 Zcash와 함께 설치하기](#installing-btcpay-server-with-zcash)
- [lightwalletd 연결 선택하기](#choosing-a-lightwalletd-connection)
- [상점 지갑 연결하기](#connecting-a-store-wallet)
- [기존 상점 업그레이드](#upgrading-an-existing-store)
- [결제 테스트하기](#testing-a-payment)
- [웹사이트 연결하기](#connecting-your-website)
- [집에서 호스팅하기](#hosting-at-home)
- [문서](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## 프라이버시 및 자금 관리 (Zcash payment)

완전히 거래정보 보호된 Zcash 결제 (Zcash payment)는 공개 블록체인(blockchain) 관찰자로부터 송금자, 수취인 및 전송 금액을 숨깁니다. 거래(transaction)는 여전히 블록체인에 존재하며, 수수료(fee) 같은 정보는 공개 상태로 남습니다. 투명 주소(address)가 포함된 결제는 해당 투명 측의 정보를 노출합니다. [Zcash 거래의 구조](https://zodl.com/anatomy-of-zcash/)를 참조하십시오.

거래정보 보호는 고객이 상점에 제공하는 정보를 없애지 않습니다. 판매자는 여전히 주문 및 결제 세부 정보를 알며, 결제 서버와 웹 트래픽을 처리하는 모든 서비스도 각자의 가시성을 가집니다. 결제 데이터뿐 아니라 고객 기록도 보호하십시오.

<a id="how-btcpay-server-works"></a>

플러그인 2.0에서 결제 경로는 다음과 같습니다.

1. 웹사이트가 BTCPay Server에 청구서 생성을 요청합니다.
2. 플러그인이 상점의 감시 전용 Zkool 계정에 수신 주소를 요청합니다.
3. Zkool가 공개 또는 자체 호스팅 `lightwalletd` 서비스가 제공하는 Zcash 데이터를 스캔합니다.
4. BTCPay가 결제를 추적하고 확인 설정에 따라 청구서를 업데이트합니다.
5. 웹사이트가 알림을 받거나 API를 통해 청구서를 확인합니다.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

지출용 지갑과 해당 seed phrase를 서버와 분리해 두십시오. **통합 Full Viewing Key (UFVK)**만 BTCPay로 가져오십시오. viewing key는 지갑 정보를 드러내지만 지출을 승인할 수는 없습니다. 그래도 민감한 정보입니다. 이를 획득한 사람은 해당 키가 포괄하는 활동을 조사할 수 있습니다.

각 상점에는 고유한 Zcash 계정이 필요합니다. 여러 상점이 호스트의 Zkool 서비스를 공유할 수 있지만, 호스트 관리자는 해당 상점의 결제 정보를 볼 수 있습니다. 이는 공유 서비스 내 상점 계정 간 분리이며 서버 운영자로부터의 비밀 보장이 아닙니다. [플러그인 README](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration)에서 이 구성을 설명합니다.

spending key를 서버에 두지 않으면 탈취된 viewing key로 기존 자금이 지출되는 것을 막을 수 있습니다. 하지만 결제 페이지가 침해되어도 무해해지는 것은 아닙니다. 웹사이트를 제어하는 공격자는 이후 고객에게 표시되는 주소를 바꿀 수 있습니다.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## BTCPay Server를 Zcash와 함께 설치하기

### 호스트 준비

지원되는 Linux 호스트, 관리용 셸 접근 권한, 도메인, 그리고 BTCPay 데이터베이스와 지갑 데이터를 위한 영구 저장소를 사용하십시오. 플러그인과 호환되는 최신 BTCPay 릴리스를 사용하십시오. 아래의 공개 HTTPS 설정에서는 도메인이 호스트를 가리키도록 하고 BTCPay의 포트 및 방화벽 요구 사항을 따르십시오. 운영 체제 사전 요구 사항 및 Docker 설치는 [공식 Docker 배포 지침](https://docs.btcpayserver.org/Docker/installation/)을 따르십시오.

기본 Zcash 구성은 공개 `lightwalletd` 서비스를 사용하며 전체 Zcash 노드를 내려받지 않습니다. 자체 Zebra 노드를 실행하려면 훨씬 더 많은 메모리와 디스크 공간이 필요합니다. 해당 호스트의 규모를 산정할 때 최신 [Zebra 요구 사항](https://zebra.zfnd.org/user/requirements.html)을 사용하십시오.

### 새 서버 설치

BTCPay Docker 지침에서 설명한 관리용 셸에서 다음을 실행하십시오. `btcpay.example.com`를 자신의 도메인으로 바꾸십시오.

```bash
mkdir -p ~/BTCPayServer
cd ~/BTCPayServer
git clone https://github.com/btcpayserver/btcpayserver-docker
cd btcpayserver-docker

export BTCPAY_HOST="btcpay.example.com"
export NBITCOIN_NETWORK="mainnet"
export BTCPAYGEN_CRYPTO1="zec"
export BTCPAYGEN_LIGHTNING="none"
export BTCPAYGEN_REVERSEPROXY="nginx"

. ./btcpay-setup.sh -i
```

이 예시는 ZEC를 활성화합니다. Bitcoin도 받으려면 설정을 실행하기 전에 `export BTCPAYGEN_CRYPTO2="btc"`를 실행하고 추가 노드에 필요한 자원을 확보하십시오. 기존 설치에서는 활성화된 통화와 기타 설정을 유지하고, 사용하지 않는 `BTCPAYGEN_CRYPTO` 슬롯에 ZEC를 추가하십시오.

**공식 `btcpayserver/btcpayserver-docker` 저장소**를 사용하십시오. 현재 [Zcash 조각](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)은 Zkool GraphQL를 실행합니다. `btcpay-zcash` 포크의 `feat/zec` 브랜치를 사용하는 이전 지침은 이전 지갑 백엔드를 설명합니다.

HTTPS 주소를 열고 즉시 첫 계정을 등록하십시오. 이 계정이 서버 관리자가 됩니다. 상점을 만든 뒤 **Plugins → Plugin Directory**를 열고 **Zcash**를 설치하십시오. [플러그인 디렉터리 항목](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin)에 표시된 대로 선택한 패키지가 **2.0.0**인지 확인하고, 요청되면 BTCPay를 다시 시작하십시오. **Plugins → Installed Plugins**에서 결과를 확인하십시오.

### 지갑 서비스 확인

현재 Docker 조각은 다음 BTCPay 설정을 제공합니다.

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

GraphQL 엔드포인트는 공개 결제 페이지 엔드포인트가 아니라 지갑 관리 서비스입니다. 기본 조각은 Docker 네트워크 내부에서 인증되지 않은 접근을 허용하며 포트 8000을 호스트에 공개하지 않습니다. 접근은 신뢰할 수 있는 서비스로 제한하십시오. 전용 수신 데이터베이스를 사용하고 지출 지갑 서비스를 연결하지 마십시오.

별도로 관리되는 JWT 인증 Zkool 서비스의 경우, 플러그인은 `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`를 지원합니다. [구성 참조](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration)에 설명된 대로 연결을 보호하고 토큰 만료를 관리하십시오.

## lightwalletd 연결 선택하기

### 기본 공개 서비스 사용

표준 `zcash` 조각은 `--lwd-url https://zec.rocks:443`와 함께 Zkool를 시작합니다. 추가 조각은 필요하지 않습니다. 가용성과 동기화는 자체 호스트뿐 아니라 해당 서비스에도 좌우됩니다.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### 다른 서비스에 연결

사용자 지정 전에 현재 Zcash 조각을 복사하십시오.

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

`zcash-external.custom.yml`에서 `--lwd-url` 바로 뒤 URL을 선택한 `lightwalletd` 엔드포인트로 변경하십시오. 파일의 Zkool 서비스, 볼륨 및 BTCPay GraphQL 설정은 유지하십시오. 공개 네트워크를 통한 연결에는 TLS를 사용하십시오.

그 외에 사용자 지정하지 않은 배포 환경에서는 다음으로 선택하십시오.

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

이미 다른 선택적 조각을 사용 중이라면 세미콜론으로 구분된 목록에 유지하고 충돌하는 Zcash 선택 항목을 제거하십시오. `ZCASH_LIGHTWALLETD`라는 `.env` 항목은 현재 조각의 엔드포인트를 변경하지 않습니다.

<a id="running-your-own-zcash-full-node"></a>

### 자체 노드 실행

공식 배포 환경에는 Zebra, `lightwalletd` 및 Zkool를 포함하는 [Zcash 풀 노드 조각](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml)도 포함되어 있습니다. 활성화하기 전에 현재 이미지, 리소스 요구 사항 및 구성을 검토하십시오. 다른 선택적 조각이 없는 구성에서는 다음으로 선택하십시오.

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

기존 호스트에서는 관련 없는 조각 선택 항목을 유지하십시오. 결제를 받기 전에 노드와 수신 지갑이 모두 동기화될 때까지 기다리십시오. 노드 RPC, `lightwalletd` 및 지갑 관리 인터페이스는 비공개로 유지하십시오. 번들된 로컬 연결은 암호화되지 않습니다. 신뢰할 수 있는 호스트 네트워크 밖으로 `lightwalletd`를 노출한다면 [프로덕션 지침](https://github.com/zcash/lightwalletd#production-usage)을 따르십시오.

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## 상점 지갑 연결하기

1. 지출용 지갑에서 이 상점을 위한 고유한 수신 계정을 만들고 복구 정보를 백업하십시오. 해당 계정의 **UFVK**를 내보낼 수 있는 지갑을 사용하십시오.
2. BTCPay에서 올바른 상점을 선택한 다음 **Wallets → ZEC**를 여십시오. 키를 가져오려면 상점 수정 권한이 필요합니다.
3. UFVK를 붙여 넣으십시오. 메인넷 UFVK는 `uview1`로 시작합니다. seed phrase, spending key, 일반 결제 주소 또는 레거시 독립형 Sapling viewing key를 입력하지 마십시오.
4. **Birth Height**를 제공하는 경우 계정의 첫 활동 시점 또는 그 이전의 블록 높이를 사용하십시오. 새로 만든 계정의 경우 첫 결제를 받기 전에 체인 높이를 기록하십시오. 기존 계정의 경우 스캔에 이전 결제가 포함되도록 원래 생일 높이 또는 그보다 이른 높이를 사용하십시오.
5. **Add account**를 클릭하여 키를 가져오십시오. 수신 계정이 표시되면 **Enabled**를 선택하고 확인 정책을 선택한 뒤 **Save**를 클릭하십시오. 고객 청구서를 발행하기 전에 동기화가 완료될 때까지 기다리십시오.

예를 들어 Zkool에서 상점 계정을 열고 계정 메뉴에서 **Backup**을 선택한 후 **Viewing Keys** 페이지에서 **Full**을 선택하십시오. 수신 전용 키가 아닌 통합 전체 viewing key를 복사하십시오. [Zkool의 키 내보내기 지침](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys)을 참조하십시오.

플러그인은 수신 계정이 이 상점에 속하는지 확인하고, 다른 곳에 이미 할당된 중복 수신 키를 거부합니다. 독립적인 상점에는 별도 계정을 사용하십시오. [지갑 설정 구현](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs)을 참조하십시오.

버전 2.0은 채굴되기 전에 결제를 감지할 수 있습니다. ZEC 설정에는 **Zero Confirmation** 옵션, 확인된 결제 옵션 및 사용자 지정 확인 임곗값이 포함됩니다. 채굴을 기다리는 설정의 경우 **At Least One** 또는 더 높은 임곗값을 선택하십시오. 0-확인 정산은 블록에 포함되기 전에 결제를 받는 것을 의미하므로, 이 방식이 주문 이행 정책에 맞는 경우에만 활성화하십시오.

## 기존 상점 업그레이드

[2.0.0 릴리스 노트](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)는 기존 운영자에게 ZEC 결제를 비활성화하고, 기존 청구서가 만료되도록 두며, 새 지갑과 viewing key로 전환하도록 안내합니다. [마이그레이션 문서](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20)는 레거시 `walletd` 설치와 이미 Zkool를 사용하는 상점을 구분합니다.

레거시 설치의 경우:

1. 새 ZEC 청구서 생성을 중단하십시오. 미결 청구서가 완료되거나 만료되도록 두고 해당 결제를 조정하십시오.
2. BTCPay PostgreSQL 데이터베이스와 일치하는 지갑 데이터를 함께 백업하십시오. 지연 결제를 위해 이전 지갑과 spending key 백업을 계속 사용할 수 있도록 보관하십시오. 복원된 사본에서 업그레이드를 테스트하십시오.
3. 플러그인을 **2.0.0**으로 업데이트하고 공식 Docker 배포 환경에서 `btcpay-update.sh`를 실행하여 새 지갑 조각을 가져오십시오. 사용자 지정 조각을 사용한다면 해당 구성도 업데이트하십시오.
4. 새 수신 계정을 만드십시오. 기존 BTCPay 상점을 재사용하는 경우 **Wallets → ZEC**에서 새 UFVK를 가져오기 전에 아래 설명에 따라 이전 ZEC 구성을 지우십시오.
5. 새 청구서를 테스트한 뒤 미지급 주문에 대한 대체 청구서를 발행하고 ZEC 결제 페이지를 다시 여십시오.

이전 ZEC 구성이 남아 있는 상점을 재사용하려면 문서화된 Greenfield 작업인 `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`를 사용하십시오. 전환 준비를 완료한 후 사용하고 새 키를 가져오십시오. 이 작업은 청구서 기록을 보존하면서 상점의 결제 수단 설정을 제거합니다. 이는 일반 설치 단계가 아니라 마이그레이션 작업입니다.

이전 주소로 보낸 결제는 여전히 이전 지갑에 도착합니다. 그곳에서 조정하십시오. 플러그인 업그레이드는 이전 주소를 리디렉션하거나 자금을 이전하지 않습니다.

이미 사전 릴리스 Zkool 백엔드를 사용하는 상점의 경우 README의 별도 지침을 따르십시오. 수신 데이터베이스와 상점/계정 ID를 보존하십시오. 검증된 가져오기는 주소를 유지할 수 있지만, 이전 계정 번호와 레이블만으로는 해당 계정이 감시 전용으로 가져와졌음을 증명하기에 충분하지 않습니다. 롤백하는 경우 일치하는 데이터베이스, 지갑 데이터 및 플러그인을 함께 복원하십시오.

<a id="test-your-zec-payment-flow"></a>

## 결제 테스트하기

**ZEC**에서 소액 청구서를 만들고 다른 지갑으로 결제하십시오. 금액과 주소, 수신 지갑에 표시된 결제, 최종 BTCPay 청구서 상태를 확인하십시오.

확인된 결제 정책에서는 일반적으로 결제가 감지되면 청구서가 **New**에서 **Processing**으로 이동하고, 필요한 확인 임곗값에 도달하면 **Settled**로 이동합니다. 시각적 결제 페이지 애니메이션은 청구서 상태 확인을 대체하지 않습니다. 0-확인 정산이 활성화된 경우 **Settled** 상태만으로는 블록 포함을 증명하지 않습니다.

고객 주문을 연결하기 전에 통합이 만료된 청구서, 부분 결제 및 중복 알림을 어떻게 처리하는지도 확인하십시오. 주문을 해당 청구서와 연결하고, 주문 이행 전에 결제 예외를 확인하십시오. [BTCPay 청구서 문서](https://docs.btcpayserver.org/Users/invoices/)를 참조하십시오.

<a id="integrating-btcpay-server-with-your-website"></a>

## 웹사이트 연결하기

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

청구서를 만들고 볼 수 있는 상점 범위 API 키를 만드십시오. 이를 백엔드에 보관하십시오. 브라우저 JavaScript 또는 공개 페이지에 넣지 마십시오. 통합에 필요한 경우에만 다른 권한을 추가하십시오.

<a id="example-creating-an-invoice-via-api"></a>

다음으로 청구서 요청을 보내십시오.

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

예시:

```json
{
  "amount": "0.01",
  "currency": "ZEC",
  "metadata": {
    "orderId": "order-123"
  },
  "checkout": {
    "paymentMethods": ["ZEC-CHAIN"]
  }
}
```

`ZEC-CHAIN`는 플러그인의 결제 수단 식별자입니다. 응답에는 **`id`** 및 **`checkoutLink`**가 포함됩니다. 청구서 ID를 주문과 함께 저장하고 고객을 해당 결제 링크로 보내십시오. 새 주문마다 새 청구서를 만드십시오. 완료되었거나 만료된 청구서를 영구적인 결제 버튼으로 사용하지 마십시오. [Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice)를 참조하십시오.

<a id="setting-up-a-webhook-optional"></a>

### 결제 알림

상점 설정에 웹훅을 추가하여 백엔드가 청구서 이벤트를 받도록 하십시오. 신뢰할 수 있는 폴링 통합도 API를 통해 청구서 상태를 읽을 수 있습니다.

웹훅 통합의 경우:

- 웹훅 시크릿과 원본 요청 본문의 `HMAC-SHA256`를 사용해 `BTCPay-Sig` 헤더를 검증하십시오.
- 동일한 주문을 두 번 이행하지 않도록 반복 전송을 처리하십시오.
- 주문 이행 전에 `InvoiceSettled`를 사용하고 청구서, 예상 주문, 금액, 통화 및 결제 예외를 검증하십시오. 감지 이벤트만으로는 충분하지 않습니다.
- 결제 처리는 브라우저 리디렉션과 독립적으로 유지하십시오. 고객이 결제 페이지를 닫을 수 있습니다.

[Greenfield 통합 안내](https://docs.btcpayserver.org/Developers/api/)에서 청구서 이벤트와 웹훅 처리를 다룹니다.

<a id="cms-integration"></a>

### WooCommerce

유지 관리되는 **WooCommerce용 BTCPay Server V2** 통합을 사용하십시오. WordPress에서 **WooCommerce → Settings → BTCPay Settings**를 열고 연결 마법사를 따르십시오. 인증 흐름은 통합에 필요한 API 키와 웹훅을 생성합니다. 그런 다음 **WooCommerce → Settings → Payments**에서 게이트웨이를 활성화하십시오.

연결된 BTCPay 상점에서 ZEC를 활성화한 뒤 테스트 주문을 생성하고 결제가 의도한 대로 WooCommerce 주문 상태를 변경하는지 확인하십시오. [공식 WooCommerce V2 안내](https://docs.btcpayserver.org/WooCommerce/)를 따르십시오.

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### 버튼 및 간단한 상점

정적 웹사이트 또는 기부 페이지의 경우 BTCPay가 생성한 **Pay Button** 또는 **Point of Sale** 앱을 사용하십시오. 이들은 결제용 청구서를 만듭니다. 버튼의 경우 **Plugins → Pay Button**을 열고 지침에 따라 상점의 공개 청구서 생성을 활성화한 다음 생성된 양식을 복사하십시오. 상점에서 ZEC를 활성화한 상태로 버튼 또는 앱 링크를 테스트하십시오.

일반 `/i/{invoiceId}` 링크는 하나의 청구서에 속합니다. 해당 결제를 위해 그 고객에게 보낼 수는 있지만, 모든 방문자를 위한 재사용 가능한 결제 페이지는 아닙니다. [결제 버튼](https://docs.btcpayserver.org/Apps/#payment-button) 및 [판매 시점](https://docs.btcpayserver.org/Apps/#point-of-sale-app)을 참조하십시오.

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## 집에서 호스팅하기

BTCPay는 고객이 결제할 때 계속 사용할 수 있다면 가정용 서버에서 실행할 수 있습니다. Cloudflare Tunnel은 인바운드 포트 포워딩 없이 웹 인터페이스에 접근할 수 있게 해 줍니다. Docker 스택에 맞는 배포를 위해 [BTCPay Cloudflare Tunnel 지침](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/)을 따르십시오.

수동으로 관리하는 터널의 경우 `cloudflared tunnel login`는 계정 인증서를 만들고, `cloudflared tunnel create`는 터널의 `<UUID>.json` 자격 증명 파일을 만듭니다. 구성에 해당 실제 파일 경로를 사용하고 DNS 경로를 명시적으로 만드십시오. 이들은 서로 다른 자격 증명과 단계입니다. Cloudflare의 [로컬 터널 안내](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/)를 참조하십시오.

Cloudflare는 웹사이트 HTTPS 트래픽의 중개자가 됩니다. 터널은 일반 방문자에게 원본 주소를 숨길 수 있지만 Cloudflare에 대한 결제 페이지를 익명으로 만들지는 않습니다. BTCPay 웹 인터페이스는 터널을 통해 노출하되, Zkool GraphQL 엔드포인트나 노드 RPC는 노출하지 마십시오.

<a id="conclusion"></a>
<a id="resources"></a>

## 문서

- [Zcash 플러그인 2.0.0 릴리스](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [플러그인 구성 및 마이그레이션](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [공식 BTCPay Docker 배포](https://github.com/btcpayserver/btcpayserver-docker)
- [현재 Zcash Docker 조각](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Greenfield API 참조](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [BTCPay 백업 및 복원](https://docs.btcpayserver.org/Docker/backup-restore/)
