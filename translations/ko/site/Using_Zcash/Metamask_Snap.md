<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# MetaMask Zcash Snap 통합 안내서

> MetaMask 브라우저 확장 프로그램에서 ChainSafe의 Zcash Snap와 WebZjs 웹 지갑을 사용해 거래정보 보호 ZEC를 보관하고 전송하세요.

## 요약

* ChainSafe Zcash Snap를 사용하면 데스크톱(Chrome, Edge, Firefox)의 MetaMask에 거래정보 보호 ZEC 기능이 추가됩니다. 별도의 Zcash 소프트웨어는 필요하지 않습니다.
* Zcash 키는 MetaMask 복구 문구에서 파생됩니다. 이제 이 문구 하나로 ETH와 ZEC를 모두 보호할 수 있습니다.
* ZEC는 WebZjs 지갑(webzjs.red.dev)에서 관리하며, MetaMask 자체 자산 목록에서는 관리하지 않습니다.
* 계정에 통합 주소가 부여되므로, 송금자는 지원하는 주소 중 가장 프라이버시가 높은 풀로 송금합니다.
* 스왑(예: ETH를 ZEC로)하거나 거래소에서 ZEC를 거래정보 보호 주소로 출금해 자금을 입금하세요.
* 복구하려면 MetaMask와 Snap를 다시 설치한 다음 기존 복구 문구를 가져오세요.

## 핵심 설명

MetaMask Snap는 MetaMask에 새로운 블록체인을 지원하게 하는, 샌드박스에서 실행되는 작은 추가 기능입니다. ChainSafe가 개발하고 Hacken의 감사를 받은 Zcash Snap를 사용하면 MetaMask가 기존 복구 문구에서 Zcash 키를 파생하고 Zcash 거래에 서명할 수 있습니다.

MetaMask 자체에서는 ZEC 잔액을 볼 수 없습니다. 대신 WebZjs 웹 지갑이 Snap에 연결되고, lightwalletd 서버를 통해 Zcash 네트워크와 동기화한 뒤 주소와 잔액을 표시합니다. 거래정보 보호 증명은 브라우저에서 WebAssembly로 계산되므로 송금에 시간이 조금 걸릴 수 있습니다.

아래 단계에서는 Snap 설치, WebZjs 연결, 지갑에 자금 입금, 송금 및 수신, 통합 주소의 구성 요소 확인 방법을 안내합니다.

## 전체 안내

전체 과정을 따라가며 시각적 설명을 보려면 이 [**YouTube 안내 영상**](https://www.youtube.com/watch?v=UJh9Ilkohdw)을 시청하세요: 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="MetaMask에서 ZEC 사용하는 방법"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMask에서 이제 **거래정보 보호 Zcash(ZEC)**를 **ChainSafe가 개발한 Zcash Snap**를 통해 사용할 수 있습니다. 브라우저 지갑에서 직접 프라이버시가 보호되는 ZEC를 보내고, 받고, 관리할 수 있습니다. **Hacken의 감사**를 받았으며 **MetaMask 공식 Snaps 디렉터리**에 등록되어 있습니다. **별도의 Zcash 소프트웨어는 필요하지 않으며**, MetaMask와 Snap만 있으면 됩니다.

---

## **준비 사항**


> [**MetaMask 확장 프로그램**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/)(데스크톱 전용) - Chrome, Edge 또는 Firefox.
> MetaMask 계정 - seed phrase를 안전하게 보관해야 합니다. Snap가 여기서 Zcash 키를 파생합니다.  
> 안정적인 인터넷 연결 - Zcash 네트워크와 동기화할 때 필요합니다.  
> 자금 - ZEC로 스왑할 ETH 또는 거래소에서 출금할 ZEC.

> **팁:** MetaMask 복구 문구를 안전하게 보관하세요. ETH와 ZEC를 모두 관리합니다.

---

## **1. Zcash Snap 설치**

1. [**MetaMask Snaps 디렉터리**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/)로 이동합니다.  
2. [**“Zcash WebZjs 지갑”**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) 또는 [**“WebZjs Zcash Snap”**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/)를 검색합니다.  
3. **설치/MetaMask에 추가**를 클릭합니다.
4. 다음과 같은 권한을 승인합니다:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. 네트워크 추가 불필요**

MetaMask에서 Zcash 네트워크를 추가할 필요가 없습니다. MetaMask의 **네트워크 추가** 양식은 이더리움 방식(EVM)의 RPC 엔드포인트만 허용하고, 각 엔드포인트의 체인 ID를 확인합니다. Zcash에는 둘 다 없으므로 Zcash 서버를 입력하면 “체인 ID를 가져올 수 없습니다. RPC URL이 올바른가요?”라는 오류와 함께 거부됩니다. Snap와 WebZjs 지갑은 자체적으로 Zcash에 연결됩니다.

WebZjs 지갑은 [zec.rocks](https://zec.rocks)(@emersonian)이 운영하는 WebZjs 호환(gRPC-web) lightwalletd 서버인 `https://zjs.zec.rocks/mainnet`을 통해 Zcash에 연결됩니다. 테스트넷에서는 `https://zjs.zec.rocks/testnet`을 사용하세요. WebZjs 웹 지갑을 직접 실행하는 경우, `LIGHTWALLETD_PROXY`로 설정할 값입니다.

---

## **3. WebZjs 지갑에 연결**

1. [webzjs.red.dev](https://webzjs.red.dev)를 방문합니다. 이 지갑 사이트는 MetaMask Snaps 디렉터리의 해당 Snap 항목에 등록되어 있습니다. 이전 사이트인 webzjs.chainsafe.dev에서는 MetaMask가 설치를 거부하는 다른 Snap를 요청합니다(“이 snap은 허용 목록에 없습니다”).  
2. **MetaMask Snap에 연결**을 클릭합니다.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. 연결을 승인합니다.  
4. 다음 항목을 포함한 Zcash 계정 요약을 확인합니다:
   - 통합 주소 및 투명 주소

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. 동기화가 완료될 때까지 기다립니다.




---

## **4. 지갑에 자금 입금**

> **ETH를 ZEC로 스왑** - **LeoDex** 같은 서비스를 이용해 거래정보 보호 주소로 보냅니다.  
> **거래소 출금** - 구매한 ZEC를 WebZjs 거래정보 보호 주소로 출금합니다.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => **완전한 프라이버시**를 위해 거래정보 보호(z) 주소를 사용하세요.

---

## **5. ZEC 송금 / 수신**

1. **WebZjs**에서 **잔액 이체**로 이동합니다.  
2. 다음을 입력합니다:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. MetaMask에서 거래를 확인합니다(거래에 서명합니다).  
5. 확인이 완료되면 수신한 자금이 WebZjs에 표시됩니다.

---

## **6. 확인 / 문제 해결**

> 잔액이 최신 상태인지 **WebZjs**에서 확인하세요(**MetaMask에는 ZEC가 직접 등록되어 있지 않습니다**).  
> 문제가 발생하면:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **보안 팁:** MetaMask Snaps 디렉터리에서 **감사를 받은 Zcash WebZjs 지갑 Snap**만 설치하고, 승인 전에 권한을 확인하세요.

---

## **7. 주소 구성 요소 확인**

1. **수신** 섹션으로 이동합니다. 통합 주소가 기본으로 표시됩니다.  
2. 통합 주소를 복사하고 [Zcash 블록 탐색기](https://mainnet.zcashexplorer.app/)를 방문합니다.  
3. 검색창에 통합 주소를 붙여 넣습니다.  
4. 통합 주소를 구성하는 다음 항목을 모두 확인할 수 있습니다:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **추가 참고 사항**

> [**최신 MetaMask 버전**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en)을 사용하세요. 공개 버전은 Snaps를 지원합니다.  
> 거래정보 보호 증명은 계산에 시간이 걸릴 수 있으며, WebAssembly가 브라우저에서 계산을 처리합니다.  
> 복구는 간단합니다. MetaMask와 Snap를 설치한 다음 기존 seed를 가져오세요.  
> Snap는 기본적으로 **거래정보 보호 ZEC**를 사용하며, 투명 주소에는 **중점을 두지 않습니다**.  
> 거래 확인에는 [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app)을 사용하세요.
