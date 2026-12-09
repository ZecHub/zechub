<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>



# VPN 및 dVPN

VPN은 다른 사람이 운영하는 서버를 통해 데이터 트래픽(traffic)을 전송해 인터넷 서비스 제공업체(Internet service provider)와 네트워크로부터 사용자의 활동을 숨깁니다. 탈중앙화 VPN(decentralized VPN, dVPN)은 이 역할을 여러 독립 노드(node)에 분산합니다. 이 페이지에서는 둘의 차이점과 서비스를 선택할 때 고려할 사항, 그리고 Zcash로 결제할 수 있는 서비스를 설명합니다.

> **결제 전에 확인하세요.** 한때 여기에서 Zcash를 받는다고 소개된 여러 서비스가 현재는 이를 받지 않습니다. 결제 옵션은 변경될 수 있으므로, 자금을 보내기 전에 해당 서비스의 결제 페이지에서 확인하세요.

## VPN과 dVPN 중 무엇을 선택해야 할까요?

| | 기존 VPN | 탈중앙화 VPN(dVPN) |
| --- | --- | --- |
| 작동 방식 | 사용자 기기와 제공업체가 운영하는 서버 1대 사이에 암호화된 터널(encrypted tunnel)을 만듭니다 | 트래픽이 독립 노드로 이루어진 네트워크를 통과하며, 블록체인(blockchain) 기반 인센티브가 적용되는 경우가 많습니다 |
| 숨기는 정보 | 해커, 인터넷 서비스 제공업체, 로컬 네트워크로부터 사용자의 활동을 숨깁니다 | 같은 정보를 숨기며, 단일 주체가 전체 경로를 감시하기 더 어렵습니다 |
| 주요 신뢰 위험 | 제공업체가 사용자의 트래픽을 기록하거나 공유하지 않는다고 믿어야 합니다 | 신뢰가 분산되지만, 노드의 품질과 인센티브는 제각각입니다 |
| 검열 | 서버가 차단되거나 규정 준수를 명령받을 수 있습니다 | 네트워크를 통제하는 중앙 기관이 없어 검열에 더 잘 견딥니다 |
| 일반적인 용도 | 프라이빗 브라우징, 지역 제한 콘텐츠 이용, 공용 Wi-Fi에서의 보호 | 같은 용도에 더해 검열 저항성도 제공합니다 |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## VPN을 선택할 때 고려할 사항

1. **강력한 암호화.** WireGuard 또는 OpenVPN 같은 최신 프로토콜을 사용하세요.
2. **로그 미보관 정책.** 가능하면 독립적인 감사를 받은 정책을 선택하세요.
3. **관할권.** 제공업체가 어디에 기반을 두고 있는지, 어떤 데이터 보존법이 적용되는지 확인하세요.
4. **킬 스위치(kill switch).** VPN 연결이 끊길 때 연결을 차단해 정보가 유출되지 않도록 합니다.
5. **유출 방지.** DNS 및 WebRTC 유출을 막는 기능을 확인하세요.
6. **서버 위치.** 다른 지역의 콘텐츠를 이용하고 지연 시간(latency)을 줄이는 데 도움이 됩니다.
7. **가격과 기능.** 사용 목적에 맞는 요금제를 선택하세요.

## Zcash로 결제하기

### NymVPN

[NymVPN](https://nym.com/)은 믹스넷(mixnet)을 통해 트래픽을 전송할 수 있는 탈중앙화 VPN입니다. 개인정보를 요구하지 않으며, BTCPay를 통해 결제 시 거래정보 보호 ZEC를 받습니다([결제 방법](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- **거래정보 보호 주소**에서 보내세요. 투명 주소에서 보내도 결제가 처리될 수 있지만, 이 경우 주소와 금액이 블록체인에 공개됩니다. Nym의 안내서가 작성된 당시에는 통합 주소를 지원하지 않았습니다.
- 표시된 정확한 금액을 보내고 확인을 1회 받을 때까지 기다리세요. 보통 몇 분 정도 걸립니다. 그러면 구독이 충전되고 액세스 코드를 만들 수 있습니다.
- 누구나 노드를 운영하고 보상을 받을 수 있어 네트워크의 탈중앙화를 유지합니다.

Zcash 지갑의 트래픽을 Nym을 통해 전송하려면 [Zcash 지갑 트래픽을 Nym 믹스넷으로 전송하기](/guides/nym-mixnet-wallet-setup)를 참고하세요. 설정 방법은 [Nym VPN](/guides/nym-vpn)을 참고하세요.

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/)는 2018년에 Zcash 거래정보 보호 결제를 지원한다고 발표했습니다([발표](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). 현재도 지원하는지 확인할 수 없었으므로 결제 페이지에서 확인하세요.

## ZEC를 받지 않는 프라이버시 VPN

프라이버시 보호를 위해 자주 추천되는 서비스이지만, 결제 페이지에 Zcash가 결제 수단으로 나와 있지 않습니다.

| 서비스 | 결제 수단 |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning, 현금. 계정은 무작위 번호로 구성되며 개인정보를 요구하지 않습니다. |
| [NordVPN](https://nordvpn.com/) | CoinGate를 통해 암호화폐로 결제할 수 있습니다. Bitcoin, Ethereum, Litecoin, 스테이블코인, Dogecoin을 지원합니다. |
| [ExpressVPN](https://www.expressvpn.com/) | BitPay를 통한 Bitcoin 결제. |

이 중 한 서비스를 이용한다면 먼저 스왑 서비스를 통해 ZEC로 해당 서비스가 받는 코인을 구매할 수 있습니다. [중앙화 스왑](/using-zcash/centralized-swaps)을 참고하세요. 다만 이 경우 결제 내역이 사용자와 연결될 수 있다는 점에 유의하세요.
