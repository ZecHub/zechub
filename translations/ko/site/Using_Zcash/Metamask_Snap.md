# MetaMask Zcash Snap 연동 가이드

MetaMask 안에서 비공개 거래정보 보호 ZEC를 사용하세요. ChainSafe에서 만들고 Hacken의 감사를 받았으며 공식 MetaMask Snaps 디렉터리에 등록된 Zcash Snap은 기존 지갑에 Zcash 계정을 추가합니다. 별도의 Zcash 소프트웨어는 필요하지 않습니다.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="ZEC을(를) MetaMask에서 사용하는 방법"></iframe>
</div>

## 시작하기 전에

- **데스크톱에서 MetaMask을 사용하세요.** Snaps를 지원하는 [최신 버전](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en)의 Chrome, Edge 또는 Firefox용 확장 프로그램이 필요합니다.
- **백업된 복구 구문.** Snap은(는) MetaMask 계정에서 Zcash 키를 파생합니다.
- **안정적인 연결.** 지갑을 Zcash 네트워크와 동기화해야 합니다.
- **자금.** ZEC(으)로 스왑할 ETH 또는 거래소에서 출금한 ZEC이 필요합니다.

> **복구 구문을 안전하게 보관하세요.** 복구 구문은 ETH와 ZEC을(를) 모두 제어합니다.

## 1. Zcash Snap 설치

1. [MetaMask Snaps 디렉터리](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/)를 여세요.
2. ChainSafe에서 게시한 **Zcash Shielded Wallet**(또는 **WebZjs Zcash Snap**)을 찾으세요.
3. **MetaMask에 추가**를 클릭하세요.
4. 권한을 검토하고 승인하세요: **Zcash 계정 관리** 및 **기기에 데이터 저장**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. 네트워크 추가(선택 사항)

네트워크 추가는 선택 사항입니다. 추가하면 MetaMask 네트워크 정보와 블록 탐색기 링크를 사용할 수 있습니다. MetaMask에서 **네트워크 추가**를 선택하고 아래 값을 입력하세요.

**BNB Smart Chain**

| 항목 | 값 |
| --- | --- |
| 이름 | BNB Smart Chain |
| RPC URL | `https://bsc-dataseed.binance.org` |
| 체인 ID | 56 |
| 기호 | BNB |
| 블록 탐색기 | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash 메인넷**

| 항목 | 값 |
| --- | --- |
| 이름 | Zcash 메인넷 |
| RPC URL | `https://zjs.zec.rocks` |
| 기호 | ZEC |

`https://zjs.zec.rocks`은(는) zec.rocks(@emersonian)이 운영하는 WebZjs 호환(gRPC-web) lightwalletd 서버입니다. 테스트넷에는 `https://zjs.zec.rocks/testnet`을(를) 사용하세요. WebZjs 웹 지갑을 직접 호스팅하는 경우 이 값을 `LIGHTWALLETD_PROXY`(으)로 설정하세요.

## 3. WebZjs 지갑에 연결

1. [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev)(으)로 이동하세요.
2. **MetaMask Snap에 연결**을 클릭하세요.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. MetaMask에서 연결을 승인하세요.
4. 통합 주소와 투명 주소가 표시된 계정 요약을 확인하세요.
5. 지갑을 사용하기 전에 동기화가 완료될 때까지 기다리세요.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. 지갑에 자금 넣기

- **ETH를 ZEC(으)로 스왑하세요.** LeoDex 같은 서비스를 이용하고 ZEC을(를) 거래정보 보호 주소로 보내세요.
- **거래소에서 출금하세요.** 구매한 ZEC을(를) WebZjs 거래정보 보호 주소로 보내세요.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **거래정보 보호를 유지하세요.** 프라이버시를 온전히 보호하려면 거래정보 보호 주소를 사용하세요.

## 5. ZEC 보내고 받기

1. WebZjs에서 **잔액 전송**을 여세요.
2. **거래정보 보호 수신자 주소**와 **금액**을 입력하세요.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. MetaMask에서 서명하여 거래를 확인하세요.

거래가 확인되면 수신한 자금이 WebZjs에 표시됩니다.

## 6. 확인 및 문제 해결

MetaMask에는 ZEC이(가) 직접 표시되지 않으므로, 잔액이 갱신되었는지 **WebZjs**에서 확인하세요. 문제가 발생하면 다음을 확인하세요.

- 공식 ChainSafe Snap을(를) 설치했는지 확인하세요.
- 네트워크 설정이 올바른지 확인하세요.
- 주소 형식이 올바른지 확인하세요.
- 필요한 경우 **Snap에 연결**로 다시 연결하세요.

> **보안 팁.** 감사를 받은 ChainSafe Snap만 설치하고, 권한을 승인하기 전에 검토하세요.

## 7. 주소 구성 요소 확인

1. **받기** 섹션을 여세요. 통합 주소가 기본으로 표시됩니다.
2. 주소를 복사해 [ZecBlock](https://zecblock.com)의 검색창에 붙여 넣으세요.
3. 블록 탐색기에 통합 주소의 각 구성 요소인 **Orchard**, **Sapling**, **투명** 주소가 표시됩니다.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## 알아두면 좋은 점

- 거래정보 보호 증명은 처리에 시간이 조금 걸릴 수 있습니다. WebAssembly은(는) 브라우저에서 계산을 수행합니다.
- 복구는 간단합니다. MetaMask과 Snap을(를) 설치한 다음 기존 seed phrase를 가져오세요.
- Snap은(는) 기본적으로 거래정보 보호 ZEC을 사용합니다. 투명 주소에 중점을 두지 않습니다.
- 거래를 확인하려면 [zecblock.com](https://zecblock.com)을 사용하세요.
