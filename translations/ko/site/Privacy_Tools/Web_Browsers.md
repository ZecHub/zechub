<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# 웹 브라우저

브라우저(browser)는 온라인에서 하시는 모든 일을 볼 수 있으며, 사이트가 사용자를 추적하기 가장 쉬운 곳이기도 합니다. 이 페이지에서는 프라이버시(privacy)를 중시하는 브라우저 3가지를 비교하고, 브라우저를 선택할 때 확인할 점을 정리하며, Zcash가 어떤 역할을 하는지 설명합니다.

## 세 가지 선택지 비교

| 브라우저 | 적합한 용도 | 기능 |
| --- | --- | --- |
| [Brave](https://brave.com/) | 일상적인 사용 | 프라이버시를 침해하는 광고와 추적기, 제3자 데이터 저장을 차단합니다. Zcash을 지원하는 암호화폐 지갑이 내장되어 있습니다. |
| [Mullvad Browser](https://mullvad.net/en/browser) | 추적 및 지문 채취 방지 | Mullvad VPN과 Tor Project가 함께 개발했습니다. Tor Browser의 지문 채취 방지 설계를 사용하지만 Tor 네트워크는 사용하지 않으므로 VPN과 함께 사용하는 것을 전제로 합니다. |
| [Tor Browser](https://www.torproject.org/download/) | 익명성 | 트래픽을 Tor 네트워크를 통해 전송하여 방문하는 사이트에 IP 주소를 숨깁니다. |

Tor Browser에서는 추가 기능이나 플러그인을 설치하지 마세요. 이러한 기능은 사이트에서 브라우저가 어떻게 보이는지를 바꿔 사용자를 더 쉽게 식별하도록 만들 수 있으며, 일부는 실제 IP 주소를 노출할 수 있습니다. Tor에 관한 자세한 내용은 [Tor 및 I2P](/privacy-tools/tor-and-i2p)를 참조하세요. 휴대전화에서는 브라우저가 운영체제에 포함되어 있습니다. [GrapheneOS](/privacy-tools/grapheneos)를 참조하세요.

## 브라우저에서 확인할 사항

- **지문 채취 방지.** 사이트는 사용자의 소프트웨어, 하드웨어 및 설정을 바탕으로 사용자를 식별할 수 있습니다. 사용자가 서로 비슷하게 보이도록 하거나 사이트에서 읽을 수 있는 정보를 제한하는 브라우저를 선택하세요.
- **모든 곳에서 HTTPS 사용.** HTTPS는 연결을 암호화하므로 네트워크에 있는 다른 사람이 콘텐츠를 읽거나 사용자가 어떤 페이지를 이용하는지, 어떤 쿠키를 사용하는지 볼 수 없습니다. HTTPS를 강제 적용하고 사이트가 HTTPS를 지원하지 않을 때 경고하는 브라우저를 선택하세요.
- **추적기 및 쿠키 차단.** 많은 페이지에는 사이트를 넘나들며 사용자를 추적하기 위해 쿠키를 읽고 쓰는 숨겨진 제3자 추적기가 있습니다. 이러한 추적기를 차단하는 브라우저를 선택하세요.
- **사이트 간 추적 방지.** 링크를 클릭하면 브라우저 기능을 통해 두 번째 사이트에 사용자가 어디에서 왔는지 알려질 수 있습니다. 이런 방식으로 사이트가 추적 데이터를 공유하지 못하도록 하는 브라우저를 선택하세요.
- **확장 프로그램을 신중하게 선택하세요.** 확장 프로그램은 보안 취약점을 만들 수 있습니다. 신뢰할 수 있는 출처에서만 설치하고, 설치 목록을 짧게 유지하세요.
- **업데이트.** 브라우저 취약점은 정기적으로 발견되므로 브라우저를 최신 상태로 유지하세요.

## Brave 및 Zcash

Brave Wallet는 Brave 브라우저에 내장된 지갑이며, 거래정보 보호 Zcash을 지원합니다. Brave의 [발표](https://brave.com/blog/shielded-zcash/)에 따르면, 2025년 4월 버전 1.77에서 데스크톱에 거래정보 보호 거래 기능이 도입되었으며, Android와 iOS는 이후 지원될 예정이라고 발표되었습니다. Brave Wallet는 NEAR Intents을 통해 Zcash을 포함한 크로스체인 스왑도 지원합니다.

2025년 8월 Zcash Community Forum에서 일부 사용자가 몇 가지 제한 사항을 보고했으며, 이후 변경되었을 수 있습니다. seed phrase로 지갑을 복원하면 투명 자금만 복구되었고, 거래정보 보호 계정은 하나만 허용되었으며, 거래정보 보호 주소에서 투명 주소로 보낼 수 없었습니다([forum post](https://forum.zcashcommunity.com/t/current-limitations-of-zcash-support-in-brave-wallet/51908)). [Brave Wallet 안내서](/guides/brave-wallet-guide)를 읽고, 자금을 보관하기 전에 현재 상태를 확인하세요.

## 관련 페이지

- [Tor 및 I2P](/privacy-tools/tor-and-i2p)
- [VPN 및 dVPN](/privacy-tools/vpn-and-dvpn)
- [GrapheneOS](/privacy-tools/grapheneos)
- [보안 메신저](/privacy-tools/secure-messengers)
