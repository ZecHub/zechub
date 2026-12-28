<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# 신뢰할 수 있는 거래정보 보호 Zcash payment 처리: 개발자를 위한 구현 가이드

## 핵심 요약

- 모든 청구서에 계정 하나에서 생성한 Orchard 전용 주소 (address)를 하나씩 발급하고, 해당 주소를 기준으로 결제를 확인하세요. 메모를 기준으로 확인하지 마세요.
- 금액은 정수 자토시 (zatoshi)로 저장하세요. 상태를 수동으로 설정하지 말고, 동기화할 때마다 결제 내역을 바탕으로 청구서 상태를 계산하세요.
- Zallet의 `z_listtransactions`를 조회하고 `z_listunspent`는 조회하지 마세요. 지갑 (wallet)이 동기화된 상태라고 보고할 때만 그 결과에 따라 처리하세요.
- 일반 주문은 확인을 약 30회 받을 때까지 기다리세요 (12.5분). 이는 블록 (block) 생성 속도가 빨라지기 전에 지갑들이 기다리던 것과 같은 시간입니다. 온체인 (on-chain)에서 사라진 결제가 집계된 상태로 남지 않도록, 확인 횟수가 적은 결제의 블록 해시를 자체 노드와 대조하세요.
- 부분 결제, 중복 결제, 늦은 결제, 누락된 결제가 발생할 수 있다고 예상하세요. 거래정보 보호 결제 (shielded payment)에는 송신자 주소가 포함되지 않으므로, 환불하려면 고객에게 주소를 받아야 합니다.
- Zallet는 아직 Orchard viewing key를 가져올 수 없습니다. [수신 계정 설정](#set-up-a-receiving-account)에서 대신 할 일을 설명합니다.

이 가이드에서는 상점이나 앱에서 “고객이 ZEC을 보냈다”를 “이 주문은 결제 완료”로 처리하는 부분, 즉 청구서, 결제 감지, 확인, 리오그, 그리고 실제 고객 때문에 생기는 까다로운 상황을 다룹니다. 자체 [Zebra](/zcash-tech/zebra-full-node) 노드와 [Zallet](/zcash-tech/zallet) 지갑을 운영하는 개발자 (developer)를 위한 내용입니다. 이런 구성 요소를 직접 운영하고 싶지 않다면, [BTCPay Server의 Zcash 플러그인](/guides/btcpayserver-zcash-plugin)이나 [결제 지원 서비스](/using-zcash/payment-processors) 중 하나를 이용하면 됩니다.

아래 각 규칙에는 소규모 Node.js 결제 엔진의 실제 동작 코드가 함께 제공됩니다. 의존성이 없고, 이 페이지의 모든 시나리오를 실행해 보는 테스트 스위트도 포함되어 있습니다. [관련 코드와 테스트](https://github.com/pearl-max468/zec-shielded-payments-example)를 확인하세요.

[거래정보 보호 결제 감지](/zcash-tech/detecting-shielded-payments)에서는 주소를 기준으로 색인할 수 없는 체인에서 지갑이 결제를 찾는 방법과 그에 따른 비용을 설명합니다. 이 페이지는 그 설명이 끝나는 지점에서 시작합니다.

## 구현할 내용

```text
customer wallet ──pays──▶ Zcash network
                               │
                        zebrad (node)   ◀── tip and block hashes, for reorg checks
                               │
                        zallet (wallet) ◀── invoice addresses, received payments
                               │  JSON-RPC over localhost
                        payment service ──  database: invoices, payments, events
                               │  signed webhooks
                           your shop
```

설계를 뒷받침하는 원칙은 세 가지입니다.

1. **청구서마다 주소를 하나씩 사용합니다.** 청구서의 주소로 들어온 결제는 해당 청구서에 속합니다. 메모를 분석하거나 금액을 기준으로 대조하지 않습니다.
2. **상태는 지정하는 것이 아니라 계산합니다.** 동기화할 때마다 해당 청구서에 기록된 결제 내역을 바탕으로 미결 청구서의 상태를 다시 계산합니다. 같은 동기화를 두 번 실행하거나, 장애 후 다시 실행해도 결과는 같습니다.
3. **온체인 상태는 자체 노드가 판단합니다.** 지갑은 어떤 결제를 찾았는지 알려줍니다. 결제가 포함된 블록이 여전히 체인에 속하는지는 자체 Zebra 노드가 알려줍니다.

## 시작하기 전에

- **버전.** 이 문서의 내용은 Zallet v0.1.0-beta.5 (2026년 12월 17일) 및 Zebra v8.0.1을 기준으로 확인했습니다. Zallet beta.5를 사용하려면 `zebrad` 8.0.0 이상이 필요합니다. 단, 8.0.0 릴리스 후보 버전은 Mainnet에서 NU8를 활성화하지 않으므로 사용할 수 없습니다. `indexer` 기능을 사용하도록 `zebrad`을 빌드하고, `indexer_listen_addr`을 설정한 다음, [Zallet 문서](https://zcash.github.io/zallet/)에 설명된 대로 Zallet와 같은 컴퓨터에서 실행하세요. Zallet 체인 백엔드는 Linux에서만 실행됩니다.
- **Zallet는 베타 버전입니다.** RPC 이름과 필드는 릴리스마다 바뀝니다. 이 페이지의 필드 이름을 신뢰하기 전에 [Zallet 빠른 참조](/using-zcash/zallet-quick-reference-guide)의 권장 사항에 따라 자체 바이너리에서 `zallet rpc help`을 실행하세요.
- **Zebra를 최신 상태로 유지하세요.** Zebra 릴리스는 오래된 합의 규칙을 사용하는 일이 없도록 특정 높이에서 실행을 중단합니다. v8.0.1 릴리스 노트에 따르면 8.0.x는 블록 3,752,931 이후 경고를 표시하고 블록 3,777,123 이후, 즉 2027년 1월 12일경에 작동을 멈춥니다. 중단된 노드에서 결제 서버는 결제를 더 이상 확인할 수 없으므로 노드 높이에 대한 알림을 설정하세요.
- **모든 포트를 비공개로 유지하세요.** Zallet와 Zebra의 JSON-RPC는 Basic 인증을 사용하는 일반 HTTP입니다. Zallet가 체인 상태를 읽는 데 사용하는 Zebra의 인덱서 포트 (`indexer_listen_addr`)는 인증 기능이 전혀 없습니다. 모든 포트를 `127.0.0.1`에 바인딩하세요. Zallet는 `allow_insecure_remote_bind`을 설정하지 않으면 루프백이 아닌 `bind`를 거부합니다. `zallet add-rpc-user <name>`를 사용해 Zallet 인증 정보를 생성하세요.
- **Zebra의 JSON-RPC를 활성화하세요.** `listen_addr`를 설정하기 전까지는 비활성 상태이며, Mainnet에서 권장되는 값은 `127.0.0.1:8232`입니다. 기본적으로 Zebra는 인증용 쿠키 파일을 작성합니다. 또는 `rpc_user`과 `rpc_password`을 설정할 수 있습니다. Zallet는 이 기능을 멤풀 조회와 거래 전송에 사용하며, 서비스는 블록 해시를 확인하는 데 사용합니다.

## 수신 계정 설정

결제 서버는 들어오는 결제를 확인하고 주소를 발급해야 합니다. 하지만 결제를 지출할 수 있어서는 안 됩니다. 이를 구현하는 방법은 현재 Zallet에 있는 한 가지 제약에 따라 달라집니다.

**Zallet는 아직 Orchard viewing key를 가져올 수 없습니다.** v0.1.0-beta.5에서 `z_importviewingkey`가 허용하는 것은 Sapling 확장 전체 viewing key (`zxviews…`)뿐입니다. 통합 전체 viewing key나 incoming viewing key를 사용하면 “Invalid viewing key” 오류가 발생합니다. Sapling 전용 보기 계정으로는 Orchard 결제나 Ironwood 결제를 확인할 수 없습니다. NU8 이후에는 Sapling 풀에 새로운 자금이 들어올 수 없으므로, 아직 Sapling 자금을 보유한 고객만 Sapling 주소로 결제할 수 있습니다. Sapling 전용 계정은 거의 모든 결제를 놓치게 됩니다. [Zallet 페이지](/zcash-tech/zallet)에는 통합 viewing key를 가져올 수 있다고 나와 있지만, beta.5 소스 코드는 이를 지원하지 않습니다.

따라서 제대로 작동하는 설정은 두 가지입니다.

### 옵션 1: 수신 계정을 별도로 둔 잠금 상태의 Zallet

Zallet는 항상 니모닉과 spending key를 [`age`](https://age-encryption.org) ID로 암호화하며, 이 ID는 암호 구문으로 보호할 수 있습니다. ID를 잠금 해제하지 않은 Zallet도 시작되어 블록과 멤풀을 스캔하고, 이 가이드에서 사용하는 `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers`, `getwalletstatus` 호출에 모두 응답합니다. 스캔에는 viewing key만 필요하며, Zallet는 이를 `wallet.db`에 암호화하지 않은 상태로 보관합니다. `z_sendmany`나 `z_sendfromaccount`처럼 지출을 수행하는 호출은 모두 오류 -13, “Wallet is locked”를 반환합니다.

서버가 실제 트래픽을 처리하기 전에 다음 설정을 완료하세요.

1. Zallet를 중지한 상태에서 암호 구문으로 보호되는 ID와 니모닉을 생성하세요. 길고 강력한 암호 구문을 선택하고 서버에 저장하지 마세요.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. 니모닉을 백업하세요. Zallet는 니모닉을 표시하지 않으므로, 니모닉을 내보내고 `age` 도구로 내보낸 파일을 복호화한 다음, 단어를 오프라인에 기록하고 복호화된 사본은 보관하지 마세요. 그런 다음 Zallet를 계속 중지한 상태에서 백업을 확인하세요. 이 작업을 마치기 전까지는 `z_getnewaccount`와 `z_getaddressforaccount`가 오류 -18을 반환합니다.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Zallet를 시작하고 동기화가 완료될 때까지 기다리세요. 1분 동안 잠금을 해제한 뒤, 고객 결제 수신 전용 계정을 생성하고 다시 잠그세요. `@-`를 사용하면 `zallet rpc`가 암호 구문을 화면에 표시하지 않고 입력하도록 요청하므로 셸 기록에 남지 않습니다.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

그 이후에는 결제 서버에서 이 지갑의 잠금을 해제하지 마세요. Zallet는 시작할 때 암호 구문을 묻지 않으므로, 재시작하면 지갑은 잠긴 상태로 돌아갑니다.

자금을 옮길 때는 다른 곳에서 서명하세요.

- 다른 컴퓨터의 지갑에 니모닉을 복원하고 자금을 콜드 스토리지로 옮기거나,
- 서버에서 키가 필요 없는 `pczt_create`와 `pczt_prove`를 사용해 거래를 구성하세요. 시드를 보유한 지갑에서 `pczt_sign`으로 서명하세요. 서버에서 `pczt_extract`를 다시 실행해 지갑에 지출 내역을 기록한 다음, Zebra의 `sendrawtransaction`로 거래를 브로드캐스트하세요.

수신 계정에 자금이 오래 머물지 않도록 자주 옮기세요. 자금을 옮겨도 의존하는 정보가 지워지지는 않습니다. `z_listtransactions`에는 지출된 결제도 계속 표시됩니다.

이 설정에서 서버를 도난당했을 때 노출되는 정보는 다음과 같습니다.

- 계정이 지금까지 받았고 앞으로 받을 모든 결제. viewing key와 거래 내역이 `wallet.db`에 암호화되지 않은 상태로 보관되기 때문입니다.
- 암호화된 니모닉. 자금의 안전은 암호 구문을 안전하게 지키는 데 달려 있습니다.

### 옵션 2: 통합 viewing key를 받는 스캐너

지출 관련 정보는 암호화된 상태라도 서버에 두어서는 안 된다면, 통합 viewing key를 받는 스캐너를 사용하세요. [BTCPay Server Zcash 플러그인](/guides/btcpayserver-zcash-plugin)은 Zkool 백엔드와 UFVK를 사용해 이를 지원합니다. 이 가이드의 엔진에는 지갑 호출 `addressForIndex`, `status`, `listReceived` 세 가지만 필요하므로, Zallet 어댑터를 다른 스캐너로 교체하고 나머지는 그대로 사용할 수 있습니다. Zallet가 통합 viewing key를 가져올 수 있게 되면 incoming viewing key로 만든 계정이 가장 간단한 설정이 됩니다.

대신 스캔을 수행하는 도구는 무엇이든 Ironwood를 이해해야 합니다. Ironwood 노트는 Orchard 노트와 일반 텍스트 선행 바이트가 다르므로 ([ZIP 2005](https://zips.z.cash/zip-2005)), 스캐너가 이를 읽으려면 Ironwood를 지원해야 합니다. 스캐너를 신뢰하기 전에 이 점을 확인하세요. [Viewing key](/zcash-tech/viewing-keys)에는 Zkool가 버전 6.24.0에서 Ironwood 지원을 추가했다고 나와 있습니다. viewing key 자체에는 문제가 없습니다. NU6.3 이전에 만든 viewing key도 Ironwood 결제를 찾습니다 ([ZIP 326](https://zips.z.cash/zip-0326)).

## 청구서 만들기

### 금액을 자토시 단위 정수로 고정하기

청구서를 생성할 때 가격을 ZEC로 한 번 변환하고, 정수 자토시로 저장하세요 (1 ZEC = 100,000,000 자토시). ZEC를 부동소수점 숫자로 더하거나 비교하지 마세요. JavaScript `0.1 + 0.2 !== 0.3`에서 문제가 발생할 수 있습니다.

청구서의 유효 기간은 기본값으로 15분처럼 짧게 설정해 제시한 환율이 지나치게 달라지지 않도록 하세요. ZIP 321 요청으로 결제하는 지갑은 네트워크 수수료 (fee)를 금액에 추가하므로 전체 금액이 도착합니다. 출금 수수료를 결제 금액에서 빼는 거래소는 금액을 적게 보내며, 이 경우 청구서에는 `underpaid`로 표시됩니다.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### 새 주소 발급하기

계정 하나에서 사실상 무제한으로 다양한 주소를 생성할 수 있습니다. viewing key가 없다면 이 주소들이 같은 지갑에 속한다는 사실을 알 수 없으며, 모든 주소를 스캔하는 데 드는 비용은 주소 하나를 스캔할 때와 같습니다. 청구서 번호에 해당하는 슬롯인 다양화 인덱스를 사용해 청구서마다 새 주소를 생성하세요.

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

`["orchard"]`만 요청하고 다른 것은 요청하지 마세요.

- **Ironwood 결제는 Orchard 수신자로 도착합니다.** 별도의 Ironwood 수신자 유형은 없습니다. 수신자는 풀에 속하는 것이 아니라 Orchard 프로토콜에 속합니다. NU6.3부터 송신 지갑은 Ironwood 풀로 전달해야 합니다 ([ZIP 326](https://zips.z.cash/zip-0326)).
- **Sapling는 새로운 자금을 받지 않습니다.** [NU8](/zcash-tech/nu8)가 2026년 12월에 활성화된 이후 Sapling 풀은 새로운 자금을 받지 않으며, 지갑은 Sapling 수신자가 포함된 통합 주소를 생성하지 않아야 합니다 ([ZIP 219](https://zips.z.cash/zip-0219)).
- **투명 수신자를 사용하면 결제가 공개됩니다.** `receiver_types`를 비워 두어도 하나가 추가됩니다. 그러면 Zallet가 투명 주소 간격 제한에 걸려 결국 새 주소를 생성하지 못하게 됩니다.

같은 수신자 유형을 지정해 인덱스를 두 번 요청하면 같은 주소가 반환됩니다. 따라서 호출을 안전하게 재시도할 수 있습니다. 인덱스를 청구서와 함께 저장하고, 같은 인덱스를 두 개의 청구서에 발급하지 마세요.

화면에 표시한 주소 문자열과 정확히 일치하는지 기준으로 결제를 확인하지 마세요. `z_listtransactions`는 각 노트에 대해 지갑이 저장한 주소를 보고하지만, 표시한 주소와 같은 문자열이라는 보장은 없습니다. 대신 주소에 대해 `z_listunifiedreceivers`가 반환하는 `orchard` 값을 기준으로 대조하세요. 이는 해당 수신자 하나만 포함하는 통합 주소입니다.

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

“결제” 버튼을 두 번 눌러도 청구서가 두 개 생성되어서는 안 됩니다. 데이터베이스에서 주문 ID를 고유하게 설정하고, 이미 존재한다면 기존 청구서를 반환하세요.

### 시간과 블록 높이 기준으로 만료 시점 설정하기

만료 값을 두 개 기록하세요.

- `expires_at`: 결제 페이지에서 사용할 벽시계 기준 시간입니다.
- `expiry_height`: 현재 높이에 유효 기간을 25초로 나눈 값을 더한 높이입니다. 백엔드가 중단된 동안 고객이 결제한 경우를 처리할 수 있는 체인 기준 마감 시점입니다.

`expires_at` 전에 확인한 결제이거나 `expiry_height` 이하 높이에서 채굴된 결제라면 청구서에 반영합니다. [예외 상황](#edge-cases) 섹션에서 두 값이 모두 필요한 이유를 설명합니다.

### 결제 요청 표시하기

주소와 금액을 [ZIP 321](https://zips.z.cash/zip-0321) URI에 넣고 QR 코드와 링크로 표시하세요. 그러면 고객의 지갑에 모든 정보가 입력되어 고객은 확인만 하면 됩니다. [결제 요청 URI](/using-zcash/payment-request-uris)에서 사용자용 형식을 설명합니다.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

금액은 소수점 이하 최대 8자리까지의 일반 십진수 ZEC로 작성하세요. 메모를 추가한다면 패딩 없는 base64url 형식으로 작성하며, 길이는 최대 512바이트입니다. 투명 주소에 메모를 넣으면 URI 전체가 유효하지 않게 됩니다. 관련 코드는 이런 방식으로 URI를 만들고 ZIP 321 자체의 예제와 대조해 확인합니다.

메모는 필수가 아닙니다. 주소가 이미 청구서를 식별하며, 고객 지갑에서 메모를 관리하므로 메모를 신뢰할 수 없습니다. 고객이 개인 기록을 위해 메모를 원한다면 주문 참조 번호만 넣고 개인정보는 절대 넣지 마세요.

## 결제 감지

### 짧은 간격으로 폴링하기

Zallet에는 `walletnotify`와 같은 기능인 `external.notify` 설정이 있지만, 아직 구현되지 않았습니다. Zallet는 해당 옵션이 사용되지 않는다는 경고를 기록합니다. 구독 API도 없으므로 폴링(polling)해야 합니다. Zallet 자체가 매초 노드의 멤풀(mempool)을 확인하므로, 5~10초마다 폴링하면 충분합니다. 한 프로세스에서 두 번의 폴링이 겹치지 않도록 하세요.

### `z_listunspent`가 아니라 `z_listtransactions` 읽기

`z_listunspent`는 당연한 선택처럼 보이지만, beta.5에서는 감지에 적합하지 않습니다.

- `minconf`를 0으로 설정해도 멤풀의 결제 내역은 표시하지 않습니다.
- 1,000자토시 이하의 노트를 숨깁니다. ZIP가 2009년에 수수료를 5,000에서 낮춘 이후 ZIP 317의 한계 수수료가 적용되기 때문입니다.
- 해당 결제 금액을 사용하는 거래를 생성하는 즉시 목록에서 결제가 사라지므로, 자금을 한데 모으면 결제 내역이 지워집니다.
- `addresses` 필터는 주소를 1개보다 많이 전달하면 아무것도 찾지 못합니다.

`z_listtransactions`(소스에서 실험적 기능으로 표시됨)은 채굴된 거래와 채굴되지 않은 거래를 나열하며, 각 출력의 주소와 자토시 단위 금액을 포함합니다. `end_height`는 생략하세요. Zallet는 이를 생략했을 때만 채굴되지 않은 거래를 포함합니다. 그런 다음 실제 고객 결제인 출력만 남기세요.

```js
for (const tx of page) {
  for (const o of tx.outputs) {
    if (o.to_account !== accountUuid) continue;    // outputs are listed per transaction, not per account
    if (o.is_change || !o.to_address) continue;     // change and internal outputs
    if (o.from_account === accountUuid) continue;   // your own transfers
    rows.push({
      txid: tx.txid, pool: o.pool, outputIndex: o.output_index,
      receiver: await orchardReceiver(o.to_address),
      valueZats: BigInt(o.value),                   // zatoshis (z_listunspent's `value` is ZEC)
      minedHeight: tx.mined_height,                 // null while unmined
      expired: tx.expired_unmined,
    });
  }
}
```

`from_account` 및 `is_change` 확인을 거치면 자체적인 관리용 거래도 장부에서 제외됩니다. 계정에 NU6.3 이전의 Orchard 자금이 남아 있다면, 해당 자금을 [턴스타일(거래정보 보호 구역과 투명 풀 사이에서 자금을 옮기는 기능)](/zcash-tech/the-turnstile)로 옮기는 과정에서 고객이 Orchard 자금으로 결제한 것처럼 보이는 거래가 생성될 수 있습니다([ZIP 318](https://zips.z.cash/zip-0318)). 차이는 자금이 어디로 가는지에 있습니다. 마이그레이션 출력은 내부 거스름돈 수신 주소로 전송되며, 이 주소는 고객에게 절대 제공하지 않습니다. 그러므로 거래의 모양이 아니라 도달한 수신 주소에 따라 결제를 분류하세요. NU6.3 이후에 생성된 수신 계정에는 Orchard 자금이 전혀 없으므로 이런 거래가 나타나지 않습니다.

각 결제를 `(txid, pool, output_index)` 키로 저장하세요. 이 키가 있으면 대조 작업의 멱등성(idempotency)이 보장됩니다. 다시 스캔하거나, 같은 행이 반복되거나, 동기화가 재실행되어도 하나의 출력을 두 번 집계하지 않습니다. 하나의 거래에서 같은 청구서에 출력 2개로 결제하면 행 2개로 기록되며, 둘 다 집계됩니다.

### 동기화된 지갑과만 대조하기

Zallet가 동기화를 따라잡거나 재구성(reorg)에서 복구하는 동안에는 동기화 잠금(sync lock)이 설정됩니다. `getwalletstatus`에서 이를 확인할 수 있습니다.

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

여기서 `locked`는 “동기화되지 않음”을 뜻하며, 지갑 암호화를 의미하지 않습니다. 다음과 같은 경우에는 동기화 전체를 건너뛰세요.

- `locked`가 true이거나, `wallet_tip` 또는 `fully_synced_height`가 누락된 경우.
- `fully_synced_height`가 노드보다 블록 몇 개 이상 뒤처진 경우.
- 해당 높이에 노드에 `wallet_tip.blockhash`가 없는 경우. 이는 지갑이 노드에서 제외된 분기를 따라가고 있다는 뜻입니다.

건너뛴 동기화에서는 청구서 만료 처리를 절대 하지 마세요. 아직 스캔하지 않은 결제가 지갑이 도달하지 못한 블록에 있을 수 있습니다.

## 확인 횟수 선택하기

[ZIP 218](https://zips.z.cash/zip-0218)에서는 NU7가 2026년 11월에 활성화되면서 블록 간격(block spacing)이 25초로 단축되었습니다. 블록 생성이 빨라지면 폐기되는 블록도 늘어납니다. ZIP 218에 따르면 이론상 폐기율은 약 3.3%로, NU7 이전에 관찰된 0.4%보다 높으며, 99개 노드로 구성된 개발넷 테스트에서는 4.9%가 측정되었습니다. 따라서 확인 1회인 결제는 과거보다 되돌려질 가능성이 높습니다.

가맹점을 위한 공식 확인 횟수는 없습니다. 가장 가까운 지침은 다음과 같습니다.

- [ZIP 315](https://zips.z.cash/zip-0315)에서는 지갑이 다른 사람에게서 받은 자금을 사용 가능하다고 처리하기 전에 확인 10회를 권장합니다. 이 수치는 블록 생성 간격이 25초로 바뀌기 전의 것으로, 당시 블록 10개를 기다리는 데 12.5분이 걸렸습니다.
- ZIP 218에서는 이를 환산하는 방법을 설명합니다. 해시 파워 기반 모델에서는 롤백에 대한 동일한 보호 수준을 얻는 데 이제 이전 시간의 3분의 1보다 조금 더 걸립니다. 경제 모델에서는 필요한 시간이 거의 같습니다. 예전처럼 12.5분을 기다리면 블록 약 30개가 생성됩니다.
- [ZIP 203](https://zips.z.cash/zip-0203): “사용자 인터페이스와 서비스는 Zcash에서 확인 0회 거래에 절대 의존해서는 안 됩니다.”

| 확인 횟수 | 25초 기준 소요 시간 | 적절한 용도 |
|:--|:--|:--|
| 0 (확인됨, 미채굴) | 몇 초 | “결제가 접수되었습니다. 확인 중입니다.”라고 표시합니다. 이 상태로는 절대 상품을 배송하지 마세요 |
| 10 | 약 4분 | 드물게 결제가 취소되어도 감수할 수 있는 소액 결제 |
| 30 | 12.5분 | 일반 주문: NU7 이전 블록 10개를 기다리는 것과 같은 시간 |
| 60회 이상 | 25분 이상 | 고액 결제 또는 취소할 수 없는 배송 |

[NU7 페이지](/zcash-tech/nu7)에서도 같은 점을 강조합니다. 습관적으로 횟수를 정하지 말고 필요한 시간과 보안 수준에 따라 선택하세요. 무엇을 선택하든 노드의 최신 블록이 아니라 `fully_synced_height`까지의 확인 횟수를 계산해야 지갑이 아직 스캔하지 않은 블록을 결제 완료로 처리하지 않습니다.

## 재구성 처리하기

재구성은 가장 최근 블록들을 다른 블록들로 대체하는 일입니다. 대체된 블록에 포함된 결제는 새 블록에 다시 나타나거나(흔함), 충돌하는 거래가 채택되어 사라집니다(드묾).

Zallet가 지갑 측 처리를 담당합니다. 최신 블록이 바뀔 때마다 분기점(fork point)을 찾아 되감은 다음 다시 스캔합니다. 되감기 지점보다 높은 블록의 거래는 삭제되지 않고 미채굴 상태로 표시되며, 다시 채굴되거나 만료될 때까지 `mined_height: null`와 함께 계속 목록에 표시됩니다.

재구성이 얼마나 깊이 진행될 수 있는지에 따라 감시를 얼마나 오래 유지해야 하는지가 달라집니다. Zebra는 로컬 노드 정책에 따라 약 7시간에 해당하는 최대 1,000개 블록까지 되돌릴 수 있도록 보관합니다. 부하가 높을 때는 100개만 보관할 수도 있습니다. ZIP 218에서는 구현체가 최소 600개 블록을 되돌릴 수 있어야 한다고 명시합니다. 아직 Mainnet의 어떤 기능도 최종성을 제공하지 않습니다. Crosslink는 Shielded Labs의 Feature Net에서만 실행됩니다.

지갑이 알려준 내용을 저장하는 것은 서비스이므로, 서비스 자체에서도 확인해야 합니다. 엔진은 채굴된 각 결제의 블록 해시를 기록하고 동기화할 때마다 다음 두 가지 간단한 검사를 수행합니다.

1. 마지막 동기화에서 확인한 최신 블록이 같은 높이에서 여전히 체인에 있습니까? 그렇다면 그보다 아래쪽은 변경되지 않았으므로 저장된 결제가 재구성으로 사라졌을 수 없습니다. RPC 호출 1회만 필요합니다.
2. 그렇지 않다면 아직 오래되지 않은 각 결제의 저장된 블록 해시를 해당 높이에 있는 노드의 해시와 비교합니다. 블록이 사라진 결제는 미채굴 상태로 되돌아가고 확인 횟수도 다시 계산됩니다.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions`는 블록 해시를 제공하지 않으므로 `getblockhash <height>`를 사용해 Zebra에서 가져오세요.

재구성으로 이미 결제 완료 처리한 청구서의 결제가 사라지면 상태를 조용히 바꾸지 말고 경고를 발생시키세요. 확인 30회라면 이런 일은 사실상 발생하지 않아야 하지만, 상품을 이미 배송했다면 담당자가 알아야 합니다.

## Edge 상황

| 발생 상황 | 엔진의 처리 | 수행할 작업 |
|:--|:--|:--|
| 고객이 정확한 금액을 결제함 | `confirming`한 다음, 필요한 확인 횟수를 채우면 `paid` | 배송 |
| 고객이 일부 금액만 결제함 | `underpaid`하고 만료될 때까지 나머지를 기다림 | 잔액을 표시하고 같은 주소를 유지 |
| 일부 금액을 결제한 후 청구서가 만료됨 | `expired`. 일부 결제 금액은 `refund_due`로 처리 | 환불하거나 새 청구서로 결제하도록 요청 |
| 고객이 두 번 결제하거나 초과 결제함 | `paid`. 초과 금액은 `refund_due`로 처리 | 차액 환불 |
| 만료 후 결제가 도착함 | 결제로 인정하지 않습니다. `refund_due`로 기록 | 환불하거나 수동으로 결제를 인정 |
| 만료 전에 결제가 확인됐지만 이후 채굴됨 | 제시간에 확인됐으므로 결제로 인정 | 조치 불필요 |
| 고객 결제 당시 백엔드가 중단된 상태였음 | `expiry_height`까지 채굴되었다면 결제로 인정 | 조치 불필요 |
| 거래가 채굴되지 않음(만료되었거나 충돌 거래가 채택됨) | Zallet가 `expired_unmined`를 보고하면 집계를 중단하거나, 미채굴 상태로 블록 240개가 지나면 `payment.stuck` 이벤트를 발생시킴 | 조사합니다. 나중에 채굴되면 다시 집계됩니다 |
| 한 거래에서 하나의 청구서에 여러 출력이 전송됨 | 합산 | 조치 불필요 |
| 거스름돈 또는 턴스타일 마이그레이션 출력 | 무시 | 조치 불필요 |
| 재구성으로 정산된 결제가 취소됨 | `confirming` 또는 `awaiting_payment` 상태로 되돌리고 `payment_reversed` 이벤트 발생 | 다른 상품을 배송하기 전에 조사 |

잘 드러나지 않는 몇 가지 상황에 대한 설명입니다.

- **채굴되지 않는 거래.** 미채굴 거래는 만료 높이에 도달하면 효력이 사라집니다. NU7의 경우 ZIP 218에서는 지갑의 기본 만료 차이를 블록 40개에서 120개로 늘릴 것을 권장합니다. 그래도 약 50분입니다([ZIP 203](https://zips.z.cash/zip-0203)). Zallet는 해당 높이에 도달할 때까지 미채굴 거래를 계속 표시한 다음 `expired_unmined`로 설정합니다. 만료 높이가 0이면 거래가 만료되지 않으므로 Zallet는 이를 절대 표시하지 않습니다. 미채굴 결제에는 자체 기한을 설정하세요. 엔진은 블록 240개가 지나면 해당 결제의 집계를 중단하고 담당자가 검토하도록 `payment.stuck`를 발생시킵니다.
- **누락된 행.** Zallet는 미채굴 거래를 삭제하지 않습니다. 따라서 한 목록에서 결제가 누락된 것은 보통 새 거래가 들어오는 동안 페이지 사이에서 행의 위치가 바뀐 오류입니다. 엔진은 결제 집계를 중단하기 전에 두 번째 누락을 기다립니다. 이는 행이 실제로 누락되는 스캐너에도 적합합니다.
- **시간 기반 기한.** 기한보다 늦었는지 일렀는지는 서버 시계만이 아니라 서버 시계와 체인을 함께 기준으로 판단합니다. 서버가 중단되어 있었더라도 제시간에 결제한 고객을 거부해서는 안 됩니다.

### 환불

거래정보 보호 결제는 출처가 드러나지 않으므로, 그 자금의 출처로 되돌려 보낼 수 없습니다. 환불이 필요할 때 환불 주소를 요청하거나 결제 단계에서 선택 항목으로 받을 수 있습니다. 일부 지갑은 메모에 회신 주소를 넣지만, 이를 보장하는 표준은 없으며 해당 주소는 송신자가 지정합니다. 송금하기 전에 자체 계정 시스템을 통해 고객에게 환불 주소를 확인하세요.

## 상점에 알림 보내기

동기화 내부에서 상점 API를 호출하지 마세요. 상태 변경과 동일한 거래 안에서 아웃박스(outbox) 테이블에 이벤트를 기록한 다음, 별도로 전달하세요.

- **최소 1회 전달.** 전송에 성공한 뒤 이벤트를 전달 완료로 표시하기 전에 프로세스가 중단되면 이벤트가 다시 전송됩니다. 수신 측에서는 이미 처리한 이벤트 ID를 무시해야 합니다.
- **백오프(backoff)를 적용해 재시도.** 상점이 1시간 동안 중단되어도 결제를 잃어서는 안 됩니다.
- **모든 요청에 서명.** 타임스탬프와 정확한 본문에 대한 HMAC를 계산하고, 수신 측에서 오래된 타임스탬프를 거부하도록 하세요. 이렇게 하면 위조 및 재전송 웹훅(webhook)을 차단할 수 있습니다.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

엔진은 `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed` 및 `payment.stuck`를 발생시킵니다. 각 이벤트에는 해당 청구서의 금액이 자토시 단위 문자열로 포함됩니다.

## viewing key와 지갑 파일 관리하기

viewing key는 자금을 이동할 수는 없지만, 계정에 도달하는 모든 정보를 영구적으로 보여줍니다. 고객 데이터처럼 다루세요.

- **필요한 범위가 가장 좁은 키를 사용하세요.** 수신 viewing key(UIVK)는 주소로 들어오는 결제를 보여줍니다. full viewing key(UFVK)는 거스름돈과 사용자가 보낸 모든 내역도 보여줍니다([ZIP 316](https://zips.z.cash/zip-0316)). 결제 감지에는 수신 결제 정보만 필요합니다. [Viewing keys](/zcash-tech/viewing-keys)에서는 각 키가 어떤 정보를 드러내는지 설명합니다.
- **`wallet.db`를 보호하세요.** Zallet는 viewing key, 주소 및 거래 내역을 암호화하지 않은 상태로 저장합니다. 파일 권한을 제한하고 디스크를 암호화하세요. 또한 Zallet가 실행 중일 때 파일을 복사하는 대신 `zallet backup`를 사용해 백업하세요. 백업도 암호화해야 합니다.
- **키를 다른 곳에 노출하지 마세요.** viewing key를 브라우저로 보내지 말고 로그, 오류 추적 도구, 분석 시스템 및 지원 티켓에도 포함하지 마세요. 결제 기록도 똑같이 주의해서 다뤄야 합니다. 주문 ID 옆에 주소가 있으면 누가 얼마를 결제했는지 정확히 드러납니다.
- **계정 경계를 의도적으로 설정하세요.** 계정의 viewing key를 가진 사람은 해당 계정의 모든 주소로 들어오는 모든 결제를 볼 수 있습니다. 감사 담당자나 파트너에게 상점 1곳의 정보만 보여줘야 한다면 해당 상점 전용 계정을 제공하세요. [Detecting shielded payments](/zcash-tech/detecting-shielded-payments)에서는 각 설계에 따른 비용을 설명합니다.
- **정보 유출에 대비하세요.** viewing key는 폐기할 수 없습니다. 키가 유출되면 새 계정을 만들고, 새 계정으로 새 청구서를 발행한 다음 기존 계정의 자금을 모두 옮기세요. 기존 계정에서 받은 모든 정보는 키를 가진 사람이 계속 볼 수 있습니다.
- **키를 보유한 다른 주체를 파악하세요.** viewing key를 보유한 호스팅 결제 서비스도 사용자의 결제 내역을 볼 수 있습니다. 이는 자체 노드를 운영하지 않는 대가입니다.

## 운영 체크리스트

- [ ] Zebra 및 Zallet을 지원되는 버전에서 사용하고, Zebra의 지원 종료 중단 높이에 도달하기 전에 알림 설정
- [ ] RPC를 localhost 또는 사설 네트워크에 바인딩하고, `zallet add-rpc-user`에서 자격 증명 가져오기
- [ ] 청구서마다 Orchard 전용 주소를 하나씩 사용하고, 인덱스를 저장하며, 주문 ID를 고유하게 설정
- [ ] 웹훅을 포함해 모든 금액을 정수 자토시 단위로 저장
- [ ] `z_listtransactions`를 통해 감지하고, `getwalletstatus`을 기준으로 처리 여부 결정
- [ ] 주문 금액에 따라 확인 횟수 설정. 확인이 0회인 상태에서는 어떤 상품도 발송하지 않음
- [ ] 블록 해시를 저장하고 자체 노드에서 확인
- [ ] 부분 결제, 중복 결제, 지연 결제 및 만료된 결제를 위한 환불 절차 마련
- [ ] 웹훅에 서명하고, 재시도하며, 이벤트 ID로 중복 제거
- [ ] spending key를 결제 서버에 두지 않고, 지갑 데이터베이스와 백업을 보호
- [ ] 채굴되지 않은 상태로 남아 있는 결제에 대한 마감 시간 설정
- [ ] 다음 항목에 대한 알림 설정: 몇 분 넘게 동기화가 건너뛰어진 경우, 노드가 중단되거나 뒤처진 경우, `payment_reversed`, `payment.stuck`, 환불 기한 도래
- [ ] 실제 주문을 받기 전에 테스트넷에서 테스트 결제를 하고, Mainnet에서 소액 결제를 수행

## 테스트하기

함께 제공되는 코드는 의존성 없이 Node.js 24에서 실행됩니다: `npm test`. 테스트 모음은 블록을 채굴하고 체인을 재구성할 수 있는 가짜 체인과, Zallet처럼 데이터를 읽는 가짜 지갑을 사용합니다. 엣지 케이스 표의 모든 행은 물론, 얕은 재구성과 깊은 재구성, 지연되거나 다른 분기에 있는 지갑, 불안정한 목록 조회, 채굴되지 않은 상태로 남아 있는 결제, 중복 RPC 행, 동시 결제 및 웹훅 재시도를 재현합니다. 테스트 자체를 확인하기 위해 엔진의 각 보호 장치를 차례로 비활성화했으며, 그렇게 변경할 때마다 적어도 하나의 테스트가 실패했습니다.

Zallet 어댑터는 Zallet v0.1.0-beta.5 소스에 있는 응답 형식으로 응답하는 로컬 HTTP 서버를 대상으로 테스트합니다. 이 테스트는 파싱과 필터링을 확인할 뿐, 실제 지갑을 대상으로 하지는 않습니다. 서비스를 실제로 운영하기 전에 테스트넷에서 Zallet를 대상으로 실행하고 실제 결제를 보내 보세요. 전체 금액 결제, 부분 결제, 중복 결제, 지연 결제를 각각 테스트하세요.

## 관련 페이지

- [거래정보 보호 결제 감지](/zcash-tech/detecting-shielded-payments): 시험 복호화가 작동하는 방식, 스캔 비용, 계정 설계를 선택하는 방법
- [Zallet](/zcash-tech/zallet) 및 [Zallet 빠른 참조](/using-zcash/zallet-quick-reference-guide)
- [마이그레이션 안내: zcashd에서 Zebrad 및 Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)으로
- [viewing key](/zcash-tech/viewing-keys)
- [결제 요청 URI](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [턴스타일](/zcash-tech/the-turnstile) 및 [NU8](/zcash-tech/nu8)
- [BTCPay Server Zcash 플러그인](/guides/btcpayserver-zcash-plugin) 및 [결제 지원 서비스](/using-zcash/payment-processors). 직접 구축하고 싶지 않다면 참고하세요.

## 참고 자료

- [ZIP 203: 거래 만료](https://zips.z.cash/zip-0203)
- [ZIP 218: 블록 목표 간격 25초](https://zips.z.cash/zip-0218)
- [ZIP 219: Sapling 체인 가치 풀에 새로운 가치 추가 비활성화](https://zips.z.cash/zip-0219)
- [ZIP 315: 지갑 구현 모범 사례](https://zips.z.cash/zip-0315)
- [ZIP 302: 표준 메모 필드 형식](https://zips.z.cash/zip-0302)
- [ZIP 316: 통합 주소 및 통합 viewing key](https://zips.z.cash/zip-0316)
- [ZIP 317: 비례 송금 수수료 방식](https://zips.z.cash/zip-0317)
- [ZIP 318: Orchard에서 Ironwood으로 마이그레이션](https://zips.z.cash/zip-0318)
- [ZIP 321: 결제 요청 URI](https://zips.z.cash/zip-0321)
- [ZIP 326: NU6.3이 지갑에 미치는 영향](https://zips.z.cash/zip-0326)
- [ZIP 2005: Ironwood 양자 복구 가능성](https://zips.z.cash/zip-2005)
- [Zallet 소스](https://github.com/zcash/zallet) 및 [Zallet 도서](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
