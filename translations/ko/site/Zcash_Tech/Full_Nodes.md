<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# 풀 노드

## 요약

- 풀 노드는 Zcash 블록체인의 전체 복사본을 보관하고, 새로운 블록과 거래가 합의 규칙을 따르는지 확인합니다.
- Zebra (`zebrad`)가 현재 설치해야 할 노드입니다. Zakura는 Zebra에서 포크된 두 번째 구현체입니다.
- zcashd은 지원이 종료되었습니다. 지원 종료 시점은 2026년 7월 18일 블록 높이 3417100에 도달했으며, 해당 노드들은 더 이상 시작되지 않습니다.
- 노드와 지갑은 이제 별도의 프로그램입니다. [Zallet](https://github.com/zcash/zallet)은 노드에 연결해 실행되며 키를 보관합니다.
- 직접 노드를 실행하면 독립적으로 검증할 수 있고 다른 사람의 서버를 신뢰할 필요가 없습니다.


## 버전 및 네트워크 업그레이드

항상 프로젝트의 GitHub 릴리스 페이지에서 **최신 릴리스**를 설치하세요. Zebra 및 Zakura 릴리스는 내장된 지원 종료 블록 높이에 도달하면 메인넷에서 실행을 멈춥니다(대개 릴리스 후 몇 주 이내). 따라서 가이드에 나온 버전 번호는 시간이 지나면 오래된 정보가 됩니다.

- [Zebra 릴리스](https://github.com/ZcashFoundation/zebra/releases)
- [Zakura 릴리스](https://github.com/zakura-core/zakura/releases)

> **NU8 업그레이드**  
> NU8은 2026년 12월 17일 03:22 UTC경, 메인넷 블록 **3,685,000**에서 활성화됩니다.  
> - Zebra 8.0.0 이상 버전은 이를 지원합니다. 해당 높이 이후에도 합의 체인을 따라가려면 메인넷 노드에서 NU8을 지원하는 버전을 실행해야 합니다.  
> - Zakura 1.10.0 이상 버전은 이를 지원합니다.  
>  
> NU8은 V7 거래와 양자 내성 투명 결제(Bonsai 서명)를 추가합니다. 이미 Sapling에 있는 자금은 옮길 수 있지만, 새로운 가치는 Sapling 거래정보 보호 구역으로 들어갈 수 없습니다.  
>  
> **데이터베이스(Zebra):** Zebra 8.0.0은 처음 시작할 때 상태 데이터베이스를 형식 v29에서 v30으로 옮깁니다(재동기화가 필요하지 않습니다). 이 변경은 되돌릴 수 없으므로 이전 릴리스에서는 v30을 읽을 수 없습니다. 업그레이드하기 전에 `state/v29`(캐시 디렉터리 외부에 있는 것)을 백업하세요. Zebra 6.x에서 바로 업그레이드하려면 전체 재동기화가 필요합니다.  
>  
> 현재 버전과 이후 지원 종료 시점은 위 릴리스 페이지에서 확인하세요.

## 핵심 설명

풀 노드는 암호화폐 블록체인의 전체 복사본을 실행하는 소프트웨어로, 프로토콜의 기능을 사용할 수 있게 해줍니다.

풀 노드는 제네시스 이후 발생한 모든 거래 기록을 보관하므로 블록체인에 추가되는 새 거래와 블록의 유효성을 검증할 수 있습니다.

## 노드 구현체

### Zebra

Zebra은 Zcash 프로토콜의 독립적이고 운영 환경에서 사용할 수 있는 풀 노드 구현체입니다. Zcash Foundation이 만들었으며 Rust로 작성되었습니다. zcashd이 지원 종료됨에 따라, 신규 배포에는 Zebra (`zebrad`)를 권장합니다.

Zebra은 블록과 거래를 검증하고, 피어 투 피어 네트워크에 참여하며, 애플리케이션용 RPC 인터페이스를 제공합니다. 지갑은 별도 구성 요소입니다. [Zallet](https://github.com/zcash/zallet)은 Zebra 노드에 연결해 실행되며 키와 잔액을 관리합니다. 이 구조는 노드와 지갑을 하나의 프로세스로 묶었던 zcashd을 대체합니다.

거래정보 보호 경량 지갑을 지원하려면 노드와 함께 인덱서를 실행해야 합니다. 기존의 [lightwalletd](https://github.com/zcash/lightwalletd) 또는 새로 나온 [Zaino](/zcash-tech/zaino)를 사용할 수 있습니다.

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[The Zebra Book](https://zebra.zfnd.org)  
[Zebra 풀 노드](/zcash-tech/zebra-full-node) — 설치 단계, 구성 및 하드웨어 요구 사항

### Zakura

Zakura은 Zebra에서 포크되어 Valar Group와 Project Tachyon이 함께 개발한 두 번째 합의 호환 풀 노드입니다. 동일한 프로토콜 규칙을 따르며 더 빠른 동기화, 블록 가지치기, zcashd RPC 호환성 계층을 추가합니다. [Zakura 노드를 참조하세요](/zcash-tech/zakura-node).

### zcashd (지원 종료)

> **참고:** zcashd은 지원이 종료되었습니다. Electric Coin Company [지원 종료를 발표했으며](https://z.cash/support/zcashd-deprecation/), 자동 지원 종료 시점은 2026년 7월 18일 블록 높이 3417100에 도달했습니다. 수정되지 않은 zcashd 6.20.0 노드는 모두 해당 높이에서 종료되었고 다시 시작되지 않습니다. 이 소프트웨어는 NU6.3을 지원하지 않습니다. Zebra을 사용하세요. zcashd `wallet.dat`을 보유하고 있다면 [마이그레이션 가이드를 따르세요: zcashd에서 zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)로.

zcashd은 Zcash의 원래 풀 노드 구현체로, Electric Coin Company이 개발하고 유지 관리했습니다. 메인넷에서는 더 이상 사용할 수 없습니다.

[The zcashd 책](https://zcash.github.io/zcash/) (역사 자료)  
[RPC 문서](https://zcash.github.io/rpc/) (역사 자료)

## 실제 영향

### 네트워크

풀 노드를 실행하면 탈중앙화를 지원하여 Zcash 네트워크를 강화하는 데 기여합니다. 이는 적대적인 통제를 막고 일부 형태의 교란에도 네트워크가 견고하게 유지되도록 돕습니다.

DNS 시더는 신뢰할 수 있는 다른 노드의 목록을 제공합니다. Zcash Foundation의 시더는 [Zeeder](https://github.com/ZcashFoundation/zeeder)을 실행합니다. 이는 Rust로 작성된 DNS 시더로, CoreDNS 기반 dnsseeder를 대체했습니다. 해당 이미지는 `zfnd/zeeder`로 게시되며, 이전 `zfnd/dnsseeder` 이름은 단계적으로 폐지되고 있습니다.

### 네트워크 통계

Zcash 네트워크 데이터에 접근할 수 있는 플랫폼의 예:

- [ZecHub 대시보드](https://zechub.wiki/dashboard)
- [ZecHub 체인 통계](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- [Coin Metrics 네트워크 데이터](https://docs.coinmetrics.io/network-data/network-data-overview)

테스트 실행, 개선 사항 제안, 메트릭 제공으로도 기여할 수 있습니다.

### 채굴

채굴자는 `getblocktemplate` 및 `getmininginfo`과 같은 채굴 관련 RPC에 접근하려면 풀 노드가 필요합니다.

[채굴 가이드](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html)를 읽거나 [Zcash 채굴자](https://forum.zcashcommunity.com/c/mining/13) 포럼 섹션에 참여하세요.

### 프라이버시

풀 노드를 실행하면 Zcash 네트워크의 모든 거래와 블록을 독립적으로 검증할 수 있으며, 타사 서비스와 관련된 일부 프라이버시 위험을 피할 수 있습니다.

[Tor](https://zcash.github.io/zcash/user/tor.html)을 통해 네트워크에 연결할 수도 있습니다. 이를 사용하면 다른 사용자가 사용자의 `.onion` 주소로 노드에 접속할 수 있습니다.

## 흔한 실수

- 오래된 지침에 따라 zcashd을 빌드하고 정상 작동하는 노드를 기대하는 것. 해당 바이너리는 지원 종료 높이에서 멈춥니다.
- 노드를 실행한 뒤 모바일 지갑도 이제 그 노드를 사용한다고 생각하는 것. 경량 지갑은 직접 설정을 바꾸기 전까지 구성된 서버와 계속 통신합니다. [경량 지갑 노드](/zcash-tech/lightwallet-nodes)를 참조하세요.
- `zebrad`만 실행하고 경량 지갑이 연결되기를 기대하는 것. 노드 옆에서 인덱서를 실행해야 하며, lightwalletd 또는 [Zaino](/zcash-tech/zaino)를 사용할 수 있습니다.
- 노드에서 지갑 RPC를 찾는 것. 키와 잔액은 Zallet으로 옮겨졌습니다.

## 관련 가이드

**설정 및 변형**
- [Zebra 풀 노드](/zcash-tech/zebra-full-node) — 권장 노드 설치, 구성 및 실행
- [Raspberry Pi 4에서 풀 노드 실행(Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [강화된 Zebra 풀 노드](/guides/hardened-zebrad) — systemd 샌드박싱
- [Z3 스택](/zcash-tech/z3-stack) — 패키지로 구성된 Zebra + Zallet (+ 선택 사항인 Zaino)
- [NixOS에서 Zcash 서비스 실행](/guides/zcash-nixos)
- [Zakura 노드](/zcash-tech/zakura-node)

**마이그레이션 및 운영**
- [마이그레이션 가이드: zcashd에서 zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)로
- [실전 가이드: Zcash 노드 RPC 및 블록체인 인덱싱](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — Kubernetes / Docker Compose 배포

**관련 구성 요소**
- [경량 지갑 노드](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Zcash 지갑 동기화](/zcash-tech/zcash-wallet-syncing)
- [Zcash 채굴 가이드](/using-zcash/zcash-mining-guide)

## 더 알아보기

- [지원 문서](https://zcash.readthedocs.io/en/latest/)
- [Discord 서버](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
