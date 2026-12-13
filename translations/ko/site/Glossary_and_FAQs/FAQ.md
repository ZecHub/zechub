# 자주 묻는 질문

Zcash에 관한 가장 자주 묻는 질문을 모았습니다. Zcash 클라이언트의 문제를 해결하려면 [공식 문제 해결 가이드](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html)를 참조하세요.

## 간단한 답변

<FaqGlance items='[{"label":"ZEC 구매","text":"거래소, DEX 또는 스왑 플랫폼에서 구매할 수 있습니다.","href":"#how-can-i-acquire-zcash"},{"label":"프라이버시","text":"거래정보 보호 거래는 발신자, 금액, 수신자를 숨깁니다.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"지원이 종료되었습니다. 대신 Zebra, Zaino, Zallet을 실행하세요.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"2026년 7월 28일부터 적용되었습니다. 거래정보 보호 구역의 자금을 이동해야 할 수 있습니다.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## 기본 사항

<FaqItem q="Zcash이란 무엇인가요?">

Zcash는 빠르고 기밀성이 높은 거래와 낮은 수수료를 제공하는 디지털 화폐입니다. 프라이버시는 Zcash의 핵심 기능입니다. 모든 거래를 암호화하기 위해 영지식 증명(zero-knowledge proofs)을 선구적으로 활용했습니다.

즉각적이고 안전하며 프라이버시를 보호하는 결제를 지원하는 여러 지갑을 이용할 수 있습니다. [지갑](/using-zcash/wallets)

</FaqItem>

<FaqItem q="Zcash은 어떻게 구할 수 있나요?">

ZEC은 [수탁형 거래소](/using-zcash/custodial-exchanges), [DEX](/using-zcash/dex) 또는 [중앙화 스왑 플랫폼](/using-zcash/centralized-swaps)에서 구매할 수 있습니다.

Zcash은 개인 간 거래로 구매하거나 채굴을 통해 얻을 수도 있습니다.

</FaqItem>

<FaqItem q="Zcash은 다른 암호화폐와 어떤 차이가 있나요?">

Zcash은 Bitcoin이나 Ethereum보다 근본적으로 프라이버시가 강합니다. 빠른 블록 생성 시간(NU7이 2026년 11월에 활성화된 이후 25초로 단축되었으며, 이전에는 75초였습니다), 낮은 수수료, 정기적인 업그레이드를 제공합니다.

사용자는 **투명(Transparent)** 거래와 **거래정보 보호(Shielded)** 거래 중에서 선택할 수 있습니다. 자세한 내용은 [거래정보 보호 생태계](https://electriccoin.co/blog/shielded-ecosystem)를 참조하세요.

</FaqItem>

<FaqItem q="Zcash은 정말 프라이버시를 보호하나요?">

**예.** Zcash은 거래정보 보호 거래(shielded transactions)의 발신자, 금액, 수신자 데이터를 암호화합니다.

하지만 Zcash은 다음을 **지원하지 않습니다**.

- 다중 서명 거래를 암호화하지 않습니다(FROST 통합은 아직 진행 중입니다).
- 투명 거래와의 상관관계로부터 보호하지 않습니다.
- IP 주소를 숨기지 않습니다.

더 읽어보기: [거래정보 보호 생태계](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="Zcash 프로토콜은 어떻게 운영되나요?">

프로토콜은 **Zcash 개선 제안(ZIP)** 절차에 따라 운영됩니다. 누구나 ZIP 초안을 제출할 수 있습니다. 초안은 커뮤니티에서 논의한 뒤 ZIP 편집자가 채택하거나 거부합니다.

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

결정 사항은 사양에 기록되며, 네트워크가 이를 채택하면 온체인에서 승인됩니다.

</FaqItem>

## 송금 및 수신

<FaqItem q="내 거래는 어디에 있나요?">

먼저 [블록 탐색기 안내](/guides/blockchain-explorers)를 읽어보세요. 그런 다음 [Zcash 블록 탐색기](https://mainnet.zcashexplorer.app)를 확인하세요.

25분이 지나면 만료되거나 자동으로 환불되는 타이머는 없습니다. 지갑에 기록된 만료 높이와 원래 결제가 채굴되었는지 확인하세요. 채굴되지 않은 상태로 만료되었다면 온체인에서 결제가 완료되지 않은 것입니다. 만료된다고 환불 거래가 생성되지는 않습니다. 재시도 안내를 따르기 전에 지갑 동기화가 끝날 때까지 기다리세요. [거래 문제 해결](/using-zcash/transactions#troubleshooting-stuck-transactions) 및 [ZIP 203](https://zips.z.cash/zip-0203)을 참조하세요.

**거래가 표시되지 않는 일반적인 이유:**

- 연결 끊김
- 거래 수수료가 너무 낮음
- 네트워크 과부하
- 투명 입력이 너무 많음(거래 크기가 너무 큼)

**성공을 위한 팁:**

- 안정적인 연결을 사용하세요.
- 표준 수수료를 지불하세요(우선 처리가 필요하면 더 높은 수수료를 지불하세요).
- 기다렸다가 나중에 다시 시도하세요.
- 입력 수를 줄여 거래 크기를 작게 유지하세요.

</FaqItem>

## 소프트웨어 및 업그레이드

<FaqItem q="zcashd이 작동을 멈췄습니다. 이제 무엇을 실행해야 하나요?">

zcashd은 지원이 종료되었습니다. 버전 6.20.0은 2026년 7월 18일 블록 3417100에서 자동으로 종료되었으며, Ironwood(NU6.3)을 지원한 적이 없으므로 업그레이드할 후속 버전이 없습니다.

대신 Z3 스택을 실행하세요. 3개의 프로그램이 기존에 zcashd 하나가 맡았던 작업을 나누어 처리합니다.

- **[Zebra](/zcash-tech/zebra-full-node)**은 체인을 검증합니다.
- **[Zaino](/zcash-tech/zaino)**은 체인을 색인화하고 지갑 데이터를 제공합니다.
- **[Zallet](/zcash-tech/zallet)**은 자금을 보관합니다.

[Zakura](/zcash-tech/zakura-node)는 또 다른 풀 노드입니다. 자체적으로 zcashd도 실행하므로, 다른 소프트웨어가 여전히 이전 인터페이스를 필요로 할 때 유용합니다.

[마이그레이션 가이드](/guides/migration-guide-zcashd-to-zebrad-zallet)부터 확인하세요.

</FaqItem>

<FaqItem q="zcashd 지갑을 Zallet으로 어떻게 옮기나요?">

Zallet은 기존 `wallet.dat`을 마이그레이션하므로 자금과 주소를 그대로 유지할 수 있습니다.

먼저 `wallet.dat`을 백업한 다음 [마이그레이션 가이드](/guides/migration-guide-zcashd-to-zebrad-zallet)를 따르세요. Zallet에서 잔액을 확인할 때까지 백업을 보관하세요.

이전이 끝난 뒤 일상적으로 사용하는 명령은 [Zallet 간편 참고 자료](/using-zcash/zallet-quick-reference-guide)에서 확인할 수 있습니다.

</FaqItem>

<FaqItem q="Ironwood이란 무엇이며, 제가 해야 할 일이 있나요?">

Ironwood은 네트워크 업그레이드 NU6.3으로, 2026년 7월 28일 블록 3,428,143부터 메인넷에 적용되었습니다. 수정된 회로를 기반으로 하는 거래정보 보호 구역을 추가하고 이전 [Orchard](/using-zcash/shielded-pools) 풀을 봉인하여 누구나 ZEC이 위조되지 않았음을 검증할 수 있게 합니다.

**거래정보 보호 구역에 자금을 보유하고 있다면 이동해야 할 수 있습니다.** 자금은 Orchard에서 [턴스타일](/zcash-tech/the-turnstile)을 통해서만 빠져나올 수 있습니다. 지갑마다 자금 이동을 처리하는 시기와 방식이 다릅니다. 직접 자금을 옮기기 전에 지갑 제공업체에 문의하세요.

변경 사항과 그 이유는 [Ironwood](/zcash-tech/ironwood)에서 확인하세요.

</FaqItem>

<FaqItem q="어떤 풀 노드를 실행해야 하나요?">

**[Zebra](/zcash-tech/zebra-full-node)**은 zcashd을 직접 대체하며, 마이그레이션 가이드에서 전제로 하는 노드입니다. 특별한 이유가 없다면 이 노드를 선택하세요.

**[Zakura](/zcash-tech/zakura-node)**은 확장성에 초점을 둔 두 번째 구현으로, 더 빠른 동기화와 기본 블록 가지치기를 지원합니다. 이러한 기능이 필요하거나 zcashd와 계속 통신하는 소프트웨어에 의존한다면 이 노드를 선택하세요.

두 노드는 모두 동일한 체인을 검증하므로, 이는 합의 방식이 아니라 운영상의 선택입니다.

</FaqItem>

<FaqItem q="릴리스 노트에 나온 용어는 어디에서 찾아볼 수 있나요?">

[Zcash 용어집](/glossary-and-faqs/zcash-library)을 참조하세요. 노드 및 지갑 소프트웨어, 거래정보 보호 구역, 자주 등장하는 ZIP 번호에 관한 내용을 확인할 수 있습니다.

</FaqItem>

## 몇 가지 흔한 오해

| 오해 | 정답 |
| --- | --- |
| Zcash은 중앙화된 코인인가요? | 아닙니다. 상표 계약에 따라 Zcash Foundation 또는 ECC은 커뮤니티 합의에 반하는 조치를 취할 수 없습니다. 거버넌스가 탈중앙화되어 있음은 입증되었습니다([Messari 보고서](https://messari.io/report/decentralizing-zcash) 참조). 커뮤니티 투표, ZecHub, Zcash Foundation A/V Club을 통해 폭넓은 참여가 가능합니다. |
| Zcash에 백도어가 있나요? | 아닙니다. Zcash이나 우리가 만든 어떤 암호화 소프트웨어에도 백도어가 없으며, 앞으로도 없을 것입니다. |
| Zcash은 기업의 통제를 받나요? | 그렇지 않습니다. 연구를 위해 기업과 협력하기도 하지만, Zcash은 탈중앙화를 위해 계속 노력하고 있습니다. 여러 자율 조직이 자기 보관과 프라이버시 권리를 실현하기 위해 협력합니다. |
| Zcash은 다른 프라이버시 코인보다 프라이버시가 제한적입니다. | 그렇지 않습니다. Monero/Grin 방식의 프라이버시는 디코이에 의존하며, 디코이는 무력화될 수 있습니다. Zcash은 모든 거래정보 보호 거래 데이터를 암호화하므로 풀 안의 모든 거래를 서로 구분할 수 없습니다. [프라이버시가 충분하지 않나요?](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/)를 참조하세요. |

**마지막 업데이트:** 2026년 10월  
**기여하고 싶으신가요?** [GitHub에서 이 페이지 수정](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)
