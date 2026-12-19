# MetaMask Zcash Snap 통합 안내서

MetaMask 안에서 프라이버시를 보호하는 거래정보 보호 ZEC를 사용하세요. ChainSafe가 개발하고 Hacken의 감사를 받았으며 공식 MetaMask Snaps 디렉터리에 등록된 Zcash Snap는 기존 지갑에 Zcash 계정을 추가합니다. 별도의 Zcash 소프트웨어는 필요하지 않습니다.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="How to use ZEC on Metamask"></iframe>
</div>

## 시작하기 전에

- **데스크톱에 MetaMask가 설치되어 있어야 합니다.** Chrome, Edge 또는 Firefox용 확장 프로그램을 사용하고, Snaps를 지원하도록 [최신 버전](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en)을 설치하세요.
- **복구 문구(recovery phrase)를 백업해 두세요.** Snap는 MetaMask 계정에서 Zcash 키를 파생합니다.
- **안정적인 연결이 필요합니다.** 지갑은 Zcash 네트워크와 동기화해야 합니다.
- **자금이 필요합니다.** ETH를 스왑해 ZEC를 얻거나, 거래소에서 인출한 ZEC를 준비하세요.

> **복구 문구를 안전하게 보관하세요.** 복구 문구로 ETH와 ZEC를 모두 제어할 수 있습니다.

## 1. Zcash Snap 설치하기

1. [MetaMask Snaps 디렉터리](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/)를 여세요.
2. ChainSafe가 게시한 **Zcash 거래정보 보호 지갑**(또는 **WebZjs Zcash Snap**으로 등록됨)을 찾으세요.
3. **MetaMask에 추가**를 클릭하세요.
4. 권한을 검토하고 승인하세요. 권한은 **Zcash 계정 관리**와 **기기에 데이터 저장**입니다.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. 네트워크 추가하기(선택 사항)

네트워크 추가는 선택 사항입니다. 추가하면 MetaMask 네트워크 정보와 블록 탐색기 링크를 이용할 수 있습니다. MetaMask에서 **네트워크 추가**를 선택한 다음 아래 값을 입력하세요.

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

`https://zjs.zec.rocks`는 zec.rocks(@emersonian)이 운영하는 WebZjs 호환(gRPC-web) lightwalletd 서버입니다. 테스트넷에는 `https://zjs.zec.rocks/testnet`을 사용하세요. WebZjs 웹 지갑을 직접 호스팅하는 경우, 이 값을 `LIGHTWALLETD_PROXY`으로 설정하세요.

## 3. WebZjs 지갑에 연결하기

1. [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev)로 이동하세요.
2. **MetaMask Snap 연결**을 클릭하세요.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. MetaMask에서 연결을 승인하세요.
4. 통합 주소(Unified Address)와 투명 주소(Transparent address)가 표시되는 계정 요약을 확인하세요.
5. 지갑을 사용하기 전에 동기화가 완료될 때까지 기다리세요.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. 지갑에 자금 넣기

- **ETH를 스왑해 ZEC를 얻으세요.** LeoDex와 같은 서비스를 이용하고 ZEC를 거래정보 보호 주소로 보내세요.
- **거래소에서 인출하세요.** 구매한 ZEC를 WebZjs 거래정보 보호 주소로 보내세요.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **거래정보 보호를 유지하세요.** 프라이버시를 완전히 보호하려면 거래정보 보호 주소를 사용하세요.

## 5. ZEC 보내고 받기

1. WebZjs에서 **잔액 이체**를 여세요.
2. **거래정보 보호 수신자 주소**와 **금액**을 입력하세요.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. MetaMask에서 서명해 거래를 확인하세요.

거래가 확인되면 받은 자금이 WebZjs에 표시됩니다.

## 6. 확인 및 문제 해결

MetaMask에는 ZEC가 직접 표시되지 않으므로, 잔액이 업데이트되었는지 **WebZjs**에서 확인하세요. 문제가 발생하면 다음을 확인하세요.

- 공식 ChainSafe Snap를 설치했는지 확인하세요.
- 네트워크 설정이 올바른지 확인하세요.
- 주소 형식이 올바른지 확인하세요.
- 필요한 경우 **Snap 연결**을 눌러 다시 연결하세요.

> **보안 팁.** 감사를 받은 ChainSafe Snap만 설치하고, 권한을 승인하기 전에 검토하세요.

## 7. 주소 구성 요소 확인하기

1. **받기** 섹션을 여세요. 기본적으로 통합 주소가 표시됩니다.
2. 주소를 복사해 [ZecBlock](https://zecblock.com)의 검색창에 붙여 넣으세요.
3. 블록 탐색기에 통합 주소의 각 구성 요소인 **Orchard**, **Sapling**, **투명 주소**가 표시됩니다.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## 알아두면 좋은 점

- 거래정보 보호 증명을 생성하는 데 약간의 시간이 걸릴 수 있습니다. WebAssembly가 브라우저에서 계산을 수행합니다.
- 복구는 간단합니다. MetaMask와 Snap를 설치한 다음 기존 seed phrase를 가져오세요.
- Snap는 기본적으로 거래정보 보호 ZEC를 사용합니다. 투명 주소는 주요 기능이 아닙니다.
- [zecblock.com](https://zecblock.com)에서 거래를 확인하세요.
