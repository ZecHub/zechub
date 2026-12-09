<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>



# Tor 및 I2P

Tor와 I2P는 트래픽의 출처를 숨기는 두 네트워크입니다. 이 페이지에서는 두 네트워크의 차이점, Tor를 통해 Zcash 지갑을 연결하는 방법, 그리고 현재 Zcash 노드로 할 수 없는 일을 설명합니다.

> **간단한 답변.** 지갑 연결을 익명화하거나 웹을 탐색할 때는 Tor가 실용적인 선택입니다. 현재 I2P를 지원하는 Zcash 노드는 없습니다. 지금은 Tor를 통해 노드를 실행할 수 없습니다. zcashd은 2026년 7월 18일에 지원이 종료되었고, Zebra의 Tor 기능은 여전히 업스트림에서 비활성화되어 있습니다. Tor는 *현재 위치*를 숨길 뿐, *온체인에서 하는 일*을 숨기지는 않으므로 투명 거래는 계속 공개됩니다.

## Tor와 I2P 비교

| | Tor | I2P |
| --- | --- | --- |
| 무엇인가요 | 3개의 릴레이를 통해 트래픽을 라우팅하는 네트워크 | 완전히 암호화된 피어 투 피어 오버레이 네트워크 |
| 일반 웹에 접속할 수 있나요 | 예. 어니언 서비스에도 접속할 수 있습니다 | 아니요. I2P 내부 서비스(이메일, 채팅, 토렌트)를 위해 만들어졌습니다 |
| Zcash 지원 | 지갑이 이를 통해 연결할 수 있습니다. 아래 내용을 참조하세요 | 현재 이를 지원하는 Zcash 노드는 없습니다 |
| 가장 적합한 용도 | 지갑 연결과 웹 탐색 익명화 | 주소를 공개하지 않고 사이트와 서비스에 접속 |

자세한 비교는 [I2P 프로젝트의 Tor](https://geti2p.net/en/comparison/tor) 비교와 [Privacy Guides의 Tor](https://www.privacyguides.org/en/tor/) 페이지를 참조하세요.

## Tor

[Tor](https://www.torproject.org/)는 프록시 네트워크(Proxy network)입니다. 애플리케이션은 이 네트워크를 통해 연결되고, 트래픽은 Tor 네트워크를 거쳐 라우팅됩니다. 이를 통해 사용자가 접속하는 사이트와 서버에 사용자의 IP 주소가 공개되지 않습니다.

### Orbot로 모바일 지갑을 Tor를 통해 연결하기

Orbot는 스마트폰용 무료 가상 사설망(VPN)으로, 기기의 모든 애플리케이션에서 발생하는 트래픽을 Tor 네트워크를 통해 라우팅합니다.

다음 안내에 따라 Tor를 통해 Zcash 지갑을 연결하세요. 이 가이드의 이전 버전에서 사용한 YWallet는 더 이상 유지 관리되지 않으며 Ironwood 이후에는 네트워크를 따라가지 않으므로, [지갑](/using-zcash/wallets) 페이지에서 유지 관리되는 지갑을 선택하세요.

<PointList>

<PointItem n="1" title="Install Orbot">

앱 스토어에서 Orbot을 다운로드하고 설치합니다.

</PointItem>

<PointItem n="2" title="Open Tor Enabled Apps">

설치가 완료되면 환영 메시지가 표시됩니다. *Orbot* 홈 페이지로 이동한 다음 *‘Tor 사용 앱’*을 클릭합니다.

</PointItem>

<PointItem n="3" title="Select your wallet">

화면에 Tor 호환 애플리케이션이 표시된 페이지가 나타납니다. 목록에서 Zcash 지갑을 찾아 선택되어 있는지 확인합니다.

</PointItem>

<PointItem n="4" title="Approve the VPN request">

VPN을 설정하기 위한 연결 요청이 표시됩니다. 이를 허용하면 *Orbot*가 네트워크 트래픽을 모니터링할 수 있습니다. 이 권한을 승인하면 *Orbot*이 초기화됩니다.

</PointItem>

<PointItem n="5" title="Check the connection">

작업 표시줄이나 Orbot 홈페이지에서 Tor가 실행 중인지 확인합니다. ‘Tor 네트워크에 연결됨’이 표시되면 연결된 것입니다.

</PointItem>

</PointList>

*참고: 모바일 네트워크에서 Tor가 차단된 경우, 대체 연결 방법으로 브릿지 서버를 사용할 수 있습니다.*

### 컴퓨터에 Tor 설치하기

* Tor 브라우저는 공식 웹사이트에서 다운로드할 수 있습니다. [여기](https://download.torproject.org/)에서 링크에 접속할 수 있습니다.

 Tor를 설치하는 가장 편리한 방법은 Tor 브라우저 번들을 이용하는 것입니다. 헤드리스 설치를 원한다면 Tor 데몬을 별도로 설치할 수 있습니다.

*참고: 기본 설정에서 Tor 브라우저는 tcp/9150에서 SOCKS 리스너를 열고, Tor 데몬은 tcp/9050에서 SOCKS 리스너를 엽니다.*

* 운영 체제에 맞는 설치 [안내](https://support.torproject.org/little-t-tor/getting-started/installing/)는 Tor Project에서 확인하세요.

## I2P

[보이지 않는 인터넷 프로젝트](https://geti2p.net/en/about/intro)는 관찰자로부터 메시지의 내용, 출처, 목적지를 숨깁니다.

### I2P 설치하기

구현체는 2가지가 있습니다. 원본인 [Java I2P](https://geti2p.net/en/download)는 Windows, macOS, Linux, Android에서 실행됩니다. C++로 작성된 [i2pd](https://i2pd.website/)는 더 가볍고, 서버나 저전력 기기에서 주로 선택하는 구현체입니다.

실행되면 I2P는 `127.0.0.1:7657`에서 로컬 콘솔을 열고, `127.0.0.1:4444`(HTTP) 및 `127.0.0.1:4447`(SOCKS)에서 프록시를 제공합니다. 처음 시작할 때는 몇 분 정도 걸릴 수 있습니다. I2P가 제대로 작동하려면 네트워크를 통해 터널을 먼저 구축해야 하며, 온라인 상태로 오래 유지할수록 속도가 빨라집니다.

### I2P와 Zcash

**현재 I2P를 기본 지원하는 Zcash 노드는 없습니다.** Zebra는 I2P를 지원하지 않으며, zcashd도 마찬가지였습니다. I2P를 통해 Zcash 노드를 실행한다고 안내하는 가이드를 보더라도, 해당 소프트웨어가 실제로는 지원하지 않는 기능을 설명하는 것입니다.

이 경우 I2P는 지갑을 둘러싼 모든 활동에 유용합니다. 주소를 공개하지 않고 사이트, 포럼 또는 서비스에 접속할 수 있습니다. 지갑 연결 자체를 익명화하려면 현재는 Tor가 실용적인 선택이며, 아래 절에서 자세히 다룹니다.

## Tor를 통해 노드 실행하기

가장 크게 달라진 부분이며, 솔직히 말하면 현재는 예전보다 더 어렵습니다.

**zcashd는 더 이상 제공되지 않습니다.** 2026년 7월 18일 블록 3,417,100에서 지원이 종료되고 작동이 중단되었습니다. 다시 시작되지 않으며 다운로드 페이지는 404 오류를 반환하고 apt 저장소도 더 이상 제공되지 않습니다. `zcashd -proxy=127.0.0.1:9050`를 실행하라는 안내는 이제 더 이상 유효하지 않습니다.

**Zebra도 아직 지원하지 않습니다.** Zebra는 유지 관리되는 노드이며, 네트워크 크레이트에는 Tor를 위한 격리 연결 코드가 있지만, 이 기능은 `zebra-network/Cargo.toml`에서 주석 처리되어 있습니다.

```
# tor = ["arti-client", "tor-rtcompat"]
```

크레이트 문서에도 같은 내용이 명시되어 있습니다. *“`arti-client`의 의존성인 `x25519-dalek v1.2.0`가 업데이트될 때까지 Tor 연결은 현재 비활성화되어 있습니다.”* `connect_isolated_tor` 함수도 함께 주석 처리되어 있습니다. 따라서 현재 Tor를 통해 Zcash 노드를 실행할 수 있는 지원되는 방법은 없습니다.

지금 노드 수준의 익명성이 필요하다면, 노드 자체를 설정하는 대신 운영 체제 수준에서 전체 기기를 Tor 또는 VPN 뒤에 두는 방법이 현실적입니다. 이렇게 하면 구현되지 않은 노드 기능에 의존하지 않고 네트워크상 위치를 보호할 수 있습니다.

## 지금도 할 수 있는 일

- 위에서 설명한 대로 모바일에서 Orbot를 사용해 지갑을 Tor를 통해 연결합니다. 대부분의 사람에게 실용적인 선택이며, 지갑이 통신하는 lightwalletd 서버에 IP 주소를 공개하지 않습니다
- 블록 탐색기, 포럼 등 주소를 통해 신원이 연결되지 않도록 하고 싶은 모든 활동에 Tor 브라우저를 사용합니다
- Tor가 숨기지 못하는 정보를 기억하세요. 네트워크상 위치를 익명화할 뿐 온체인 활동을 숨기지는 않습니다. 투명 주소에서 보내는 거래는 여전히 공개되며, 거래정보 보호 구역 사이를 이동하는 금액도 공개됩니다. 계속 표시되는 정보를 알아보려면 [거래정보 보호 구역](/using-zcash/shielded-pools)을 참조하세요

## 관련 페이지

- [VPN과 DVPN](/privacy-tools/vpn-and-dvpn): VPN 대안과 비교
- [웹 브라우저](/privacy-tools/web-browsers): 일상적인 프라이버시를 위한 브라우저 보안 강화
- [Arti](/privacy-tools/arti-tor): Tor Project의 Rust 클라이언트
- [보안 메신저](/privacy-tools/secure-messengers): 비공개 통신 도구
- [블록 탐색기가 볼 수 있는 정보](/zcash-tech/what-a-block-explorer-can-see): 네트워크 수준의 프라이버시로 보호되는 정보와 보호되지 않는 정보
- [거래정보 보호 구역](/using-zcash/shielded-pools): 네트워크 계층에서 익명성을 확보해도 온체인에서 계속 표시되는 정보
