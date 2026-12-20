<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# Zingo 2.0 - Pepper 동기화

Pepper Sync는 Zingo Labs가 개발하고 pepper-sync Rust 크레이트로 배포한 Zingo 지갑의 동기화 엔진입니다. 블록을 스캔해 거래정보 보호 자금과 거래를 찾지만, 체인을 처음부터 끝까지 읽지는 않습니다. 우선순위에 따라 스캔하므로, 결제에 중요한 항목을 먼저 처리합니다.

<FaqGlance items='[{"label":"스캔","text":"비선형: 블록 범위에 우선순위가 부여되며, 가장 높은 범위부터 처리"},{"label":"동기화 전에 결제","text":"예, 이미 스캔된 노트에 한해 가능"},{"label":"일시 중지 및 재개","text":"예. 동기화를 일시 중지하거나 재개하거나 중단할 수 있음"},{"label":"크레이트","text":"docs.rs의 pepper-sync, MIT 라이선스","href":"https://docs.rs/pepper-sync"}]' />

> **요약:** Pepper Sync는 중요한 블록을 먼저 스캔하고, 이미 발견한 노트를 결제에 사용할 수 있게 하며, 일시 중지했다가 재개할 수 있습니다. 크레이트 문서에는 속도 수치가 없으며, 이 페이지에도 없습니다. 2026년 11월 마지막으로 확인했습니다.

## 작동 방식

지갑은 주소로 들어오는 결제를 확인하기 위해 모든 블록을 살펴봐야 합니다. 크레이트 문서에 따르면 Pepper Sync는 이를 6단계로 수행합니다.

1. **범위를 설정합니다.** 지갑은 블록 범위를 추적합니다. 마지막 높이보다 1 높은 높이부터 체인 높이까지의 범위 하나로 시작하고, 진행하면서 범위를 나누고 합칩니다.
2. **재구성을 확인합니다.** 엔진은 마지막 스캔 높이 이후의 첫 10개 블록을 다시 검증합니다. 연속성이 깨지면 이전 블록을 확인하고 더 이상 체인에 없는 지갑 데이터를 제거합니다.
3. **우선순위에 따라 선택합니다.** 범위의 우선순위는 체인 끝, 검증, 발견한 노트, 과거, 스캔 완료 순으로 정해집니다. 우선순위가 가장 높은 범위를 항상 먼저 스캔합니다.
4. **가져와 복호화합니다.** 로더는 출력 예산에 따라 제한된 배치로 압축 블록을 스트리밍하여 메모리 사용량을 일정하게 유지합니다. 작업 스레드는 노트의 시험 복호화를 수행하고 거래를 병렬로 구성합니다.
5. **샤드별로 스캔합니다.** 서버에서 받은 서브트리 데이터로 지갑의 노트 트리를 초기화합니다. 스캔은 샤드별로 구성되므로 복호화된 출력을 더 빨리 결제에 사용할 수 있습니다.
6. **사용 여부를 감지합니다.** nullifier 및 아웃포인트 맵을 통해 노트가 사용되었는지 확인합니다. 사용된 노트가 발견되면 해당 노트 주변의 블록 범위가 발견한 노트 우선순위로 올라갑니다.

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Pepper Sync의 간략한 흐름" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>상세 흐름 표시</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Pepper Sync의 상세 흐름" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

기존의 선형 동기화는 어떤 내용이든 말하기 전에 긴 책을 첫 페이지부터 읽는 것과 같습니다. Pepper Sync는 읽은 페이지를 기록하고, 무엇을 결제할 수 있는지 결정하는 장을 먼저 읽어 마지막 페이지에 도달하기 전에도 그 내용을 바탕으로 작업할 수 있게 합니다.

## 설정

- **성능 수준.** 낮음, Medium, 높음 또는 최대입니다. 한 번에 불러오는 출력의 수와 nullifier 맵이 커질 수 있는 크기를 설정합니다. 낮음 및 Medium에서는 맵에 체인 끝만 저장됩니다.
- **투명 주소 검색.** 갭 한도와 주소 범위(외부, 내부, 환불 또는 임시)가 엔진이 투명 주소를 어디까지 찾을지 제어합니다.

## 프라이버시

시험 복호화는 기기에서 이루어지므로 키는 사용자에게만 남습니다. 동기화할 때는 여전히 라이트 지갑 서버와 통신하므로, 서버는 거래정보 보호 금액이나 메모를 읽을 수는 없지만 IP 주소와 활동 시점은 확인할 수 있습니다. [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)에서 이에 대한 설명과 노출을 줄이는 방법을 확인할 수 있습니다.

## 자주 묻는 질문

<FaqItem q="동기화가 끝나기 전에 결제할 수 있나요?">

예, 이미 스캔된 노트에 한해 가능합니다. 아직 스캔 대기 중인 범위에 있는 자금은 아직 사용할 수 없습니다.

</FaqItem>

<FaqItem q="앱을 닫거나 연결이 끊기면 어떻게 되나요?">

동기화를 처음부터 다시 시작하지 않습니다. 엔진을 일시 중지했다가 재개할 수 있으며, 지갑은 스캔한 블록 범위를 추적합니다.

</FaqItem>

<FaqItem q="최초 동기화에는 얼마나 걸리나요?">

기기, 연결 상태, 서버, 지갑의 사용 기간에 따라 다릅니다. 크레이트 문서에는 처리량 수치가 없고 이 페이지에도 벤치마크가 없으므로, 제시할 수 있는 구체적인 수치는 없습니다.

</FaqItem>

<FaqItem q="Pepper Sync는 지갑인가요?">

아닙니다. Zingo 안에서 작동하는 엔진입니다. Zingo를 설치하면 Pepper Sync가 그 아래에서 실행됩니다.

</FaqItem>

<FaqItem q="더 빠르게 스캔하면 서버가 확인할 수 있는 정보가 달라지나요?">

아닙니다. Pepper Sync는 블록을 스캔하는 순서를 바꿀 뿐, 서버가 연결에 관해 알아내는 정보는 바꾸지 않습니다.

</FaqItem>

## 시작하기

1. 공식 [Zingo Labs](https://github.com/zingolabs) 채널에서 Zingo를 받습니다.
2. 지갑을 만들거나 seed phrase를 사용해 지갑을 복원합니다. Zingo Labs에서 [Zingo 2.0 동영상](https://www.youtube.com/watch?v=FREwMzf_LlM)을 확인할 수 있습니다.
3. 최초 동기화를 실행합니다. 이 [Zingo Labs 게시물](https://x.com/ZingoLabs/status/1961871338441724191)처럼 앱에서 진행 상황을 확인할 수 있습니다.
4. 노트가 스캔되면 거래정보 보호 ZEC를 보내고 받을 수 있습니다.

## 관련 페이지

- [Zcash 지갑 동기화](/zcash-tech/zcash-wallet-syncing): Zcash 생태계 전반에서 지갑 동기화가 작동하는 방식
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes): Zingo 같은 라이트 지갑이 동기화에 사용하는 서버
- [Zaino](/zcash-tech/zaino): Zingo 팀이 개발한 인덱서
- [지갑](/using-zcash/wallets): Zcash 지갑 디렉터리

## 더 알아보기

- [pepper-sync 크레이트 문서](https://docs.rs/pepper-sync)
- [Zingo Labs 코드 저장소](https://github.com/zingolabs)
- [Zingo Labs X에서](https://twitter.com/ZingoLabs)
- [Zcash 커뮤니티 포럼](https://forum.zcashcommunity.com/)
