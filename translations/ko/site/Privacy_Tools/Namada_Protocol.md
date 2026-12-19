[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Namada 프로토콜

Namada은 체인 간, 자산 종류와 무관한 프라이버시를 위해 구축된 지분 증명 방식(proof-of-stake)의 레이어 1 블록체인입니다. 대체 가능 여부와 관계없이 Namada에 도달하는 모든 자산은 Zcash의 Sapling 설계를 개선한 버전을 사용하는 하나의 공용 거래정보 보호 구역을 통해 이동할 수 있습니다.

> **상태.** Namada의 메인넷은 2024년 12월에 출시되었습니다. 아래에 설명된 Zcash와의 제휴는 2023년 제안으로 시작되었습니다. ZEC–NAM 거래정보 보호 에어드롭은 2025년과 2026년에 Zcash 커뮤니티 포럼에서 사양이 계속 논의 중이었으며, Zcash–Namada 브릿지가 운영 중이라는 사실은 확인되지 않았습니다. 어느 쪽에든 의존하기 전에 [forum](https://forum.zcashcommunity.com)과 [namada.net](https://namada.net/blog)을 확인하세요.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Wg_WtPdBig0"
    title="Zcash Explained: Namada-Zcash Strategic Alliance"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 프라이버시 작동 방식

Namada는 Zcash Sapling 회로를 개선한 버전인 **다중 자산 거래정보 보호 구역(Multi-Asset Shielded Pool, MASP)**을 사용합니다. ETH 브릿지를 거친 대체 불가능 토큰을 포함해 지원되는 모든 자산, ATOM 및 NAM은 동일한 거래정보 보호 집합을 공유하므로, 거래정보 보호 전송은 어떤 자산을 옮기든 똑같이 보입니다.

![Shielded Assets Transaction Diagram](/content-images/image-1-512c639d56.webp)

- **하나의 공용 집합.** 프라이버시는 자산별로 나뉘지 않습니다. 거래량이 적은 토큰도 거래량이 많은 토큰과 동일한 보호를 받으며, 사용자가 많아질수록 모두에게 더 나은 집합이 됩니다.
- **모든 토큰을 위한 zk-SNARKs.** Namada는 zk-SNARKs을 사용해 대체 가능 여부와 관계없이 네이티브 토큰과 비네이티브 토큰을 비공개로 전송합니다. 이는 Zcash가 ZEC에 제공하는 기능과 같습니다.
- **거래정보 보호 집합 보상.** 업데이트된 MASP 회로에는 거래정보 보호 자산을 보유한 사람에게 보상을 제공하는 변환 회로(Convert Circuit)가 포함되어 있습니다. Namada는 거래정보 보호 집합을 배타적이지 않고 서로의 가치를 훼손하지 않는 공공재로 취급하며, 프라이버시도 공공재인 만큼 이에 대한 보상을 지급합니다.

Namada의 [프로토콜 소개](https://namada.net/blog/what-is-namada)에서 자세히 알아보세요.

## 다른 체인에 연결하기

- **IBC.** Namada는 인터블록체인 통신(Inter-Blockchain Communication) 프로토콜을 지원하는 모든 빠른 최종성 체인에 연결됩니다.
- **이더리움 브릿지.** 신뢰가 필요 없는 양방향 브릿지는 별도의 시스템이 아니라 프로토콜 자체의 일부입니다. Namada 검증자는 핵심 소프트웨어와 함께 브릿지를 실행하며, Namada으로 들어오는 전송의 릴레이어 역할을 합니다. 이더리움으로 전송할 때는 외부 릴레이어를 이용하며, 이들은 브릿지의 유효성을 검증하거나 보안을 확보할 책임을 지지 않습니다.
- **안전성.** 브릿지는 모든 연결에 흐름 제어를 적용하며, 문제가 있는 이더리움 전송은 삭감으로 이어질 수 있는 위반 행위로 취급됩니다.

![Ethereum Bridge Diagram](/content-images/image-0fd8f754ba.webp)

## 속도와 수수료

Namada는 빠른 증명 생성과 현대적인 비잔틴 장애 허용(BFT) 합의를 결합합니다. 증명 생성 비용이 낮아 거래정보 보호 전송을 빠르게 검증할 수 있으며, BFT 합의는 최종성을 보장합니다. 거래가 확인되면 되돌릴 수 없으므로 이중 지불이나 롤백의 위험이 사라집니다. 프로젝트는 이를 통해 수수료를 낮추고 확인 속도를 높일 수 있다고 설명합니다.

## Namada와 Zcash

[전략적 제휴를 위한 RFC](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash)에서 Namada 팀은 두 자산, 체인 및 커뮤니티 간에 다음 3가지를 제안했습니다.

1. **개발 지원금 풀**을 조성해 Zcash와 Namada 모두에 도움이 되는 프로젝트에 자금을 지원합니다.
2. ZEC 보유자에게 NAM을 에어드롭합니다.
3. Zcash과 Namada 사이에 신뢰 최소화 브릿지를 구축합니다. 그러면 ZEC 보유자(Zolders)는 Namada에서 ZEC를 사용하고, 이를 통해 더 넓은 Cosmos 및 이더리움 생태계에 접근할 수 있습니다.

![Namada-Zcash Strategic Alliance Diagram](/content-images/image-2-68804c60f3.webp)

[Zcash 커뮤니티 포럼](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372)에서 논의가 계속되고 있습니다.

## 링크

- [Namada 웹사이트](https://namada.net/)
- [Namada 블로그](https://namada.net/blog)
- [Namada 문서](https://docs.namada.net/)
- [공식 영상: Namada–Zcash 전략적 제휴](https://www.youtube.com/watch?v=Wg_WtPdBig0)
