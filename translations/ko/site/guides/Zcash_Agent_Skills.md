<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# Zcash 에이전트 스킬: AI 코딩 에이전트를 위한 최신 Zcash 지식

[zcash-skills](https://github.com/zcashlabs/zcash-skills)은 [Zcash Labs](/zcash-organizations/zcash-labs)에서 공개한 오픈 소스 에이전트 스킬 모음입니다. 스킬은 AI 코딩 에이전트가 작업을 시작하기 전에 읽는 `SKILL.md` 파일이며, 그 옆에는 더 자세한 참고 자료가 있습니다. 이 모음이 만들어진 이유는 대부분의 모델이 이전 Zcash을 학습했기 때문입니다. 그 자체의 표현을 빌리면, “`zcashd`은 더 이상 사용되지 않으며, Orchard 풀은 NU6.3에서 봉인되었고 Ironwood으로 대체되었습니다. 개발 스택은 Zakura + lightwalletd/Zaino + `librustzcash`/`zakura-*` 크레이트입니다.”

이 페이지에서는 스킬이 다루는 내용과 설치 방법, 그리고 스킬을 어디까지 신뢰할 수 있는지 설명합니다. 2026년 11월 말 기준으로 저장소를 살펴보았습니다(스킬은 2026년 11월 26일에 마지막으로 검증되었습니다). 프로젝트의 [README](https://github.com/zcashlabs/zcash-skills#readme)가 기준 자료입니다.

## 요약

- **2개 그룹에 14개 스킬이 있습니다.** 일반 스킬 8개(지갑, 결제, 라이트 클라이언트, 프로토콜 규칙, Zakura 노드, zcash.js SDK, Sprout 마이그레이션, 적절한 스킬을 선택하는 라우터)와 [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura) Regtest 스택 작업용 스킬 6개입니다.
- **폴더 전체를 설치하세요.** 스킬끼리 서로 연결되어 있으므로 일부만 복사하면 라우팅이 제대로 작동하지 않습니다.
- **사실 정보는 하나의 표에서 관리합니다.** 버전과 날짜에 따라 달라지는 주장은 [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)에 정리되어 있으며, 검사기와 야간 작업이 스킬 내용과 표가 서로 일치하지 않는 부분을 표시합니다.
- **의존하기 전에 날짜를 확인하세요.** 스킬 저장소는 2026년 11월 26일에 사실 정보를 마지막으로 검증했으며, 이제 NU7가 활성화되었음을 정확히 기록하고 있습니다. NU7는 2026년 11월 6일 블록 3,543,405에서 메인넷에 활성화되었습니다([NU7](/zcash-tech/nu7) 참조). 이미지 태그와 패키지 버전은 여전히 바뀔 수 있으므로 블록 높이나 버전과 관련된 내용은 다시 확인하세요.
- **MIT 라이선스가 적용됩니다.** 기본 브랜치는 `add-initial-skills`이며, `main`가 아닙니다.

## 스킬

| 스킬 | 다루는 내용 |
|:--|:--|
| `zcash` | 작업이 지갑, 결제, 라이트 클라이언트, 노드 또는 프로토콜의 경계를 넘나들거나 담당 계층이 불분명할 때 시작점으로 사용 |
| `zcash-wallet` | 계정, 시드, 키, viewing key, 통합 주소, 수신자 선택 및 ZIP 321 결제 요청 |
| `zcash-payments` | 결제 생성, 서명, 전송, 재시도 및 추적: 입력 선택, ZIP 317 수수료, 메모, 만료, 확인 |
| `zcash-light-client` | lightwalletd 또는 Zaino을 기준으로 하는 컴팩트 블록 동기화, 생일 높이, 노트 검색, 커밋먼트 트리, 체인 재구성 및 지갑 복구 |
| `zcash-protocol` | 합의 규칙, 네트워크 업그레이드 활성화, 거래 형식(v5/v6), 증명 검증 및 노드 검증 |
| `zcashjs` | Node.js와 브라우저에서 사용하는 [`@zcashlabs/zcash.js`](/guides/zcash-js) SDK: 체인 조회, 로컬 지갑, 전송, 거래정보 보호, PCZT 서명 |
| `zakura` | [Zakura](/zcash-tech/zakura-node) 풀 노드 실행 또는 통합: zcashd 호환 모드, 프루닝과 스냅샷, Regtest, 실험적인 P2P v2 스택 |
| `sprout-rescue` | zcashd의 마이그레이션 도구(`z_setmigration`, `z_getmigrationstatus`)로 기존 Sprout 자금을 옮기고, 투명하게 노출되는 대가를 살펴봅니다([Sprout](/zcash-tech/sprout) 참조). |
| `ths` 및 `ths-*` 스킬 5개 | Thus Spoke Zakura 저장소 내부의 변경 사항: `ths` 실행 도구, 지갑 서버, 대시보드, 실시간 Docker 검증 및 릴리스 |

`zcash-*` 스킬은 프로젝트에서 사용하는 노드나 라이브러리에 관계없이 사용할 수 있도록 작성되었습니다. `ths-*` 스킬은 하나의 저장소를 설명하며, 프로젝트에서는 에이전트가 해당 저장소 자체의 `AGENTS.md`와 소스 코드를 기준으로 동작을 확인하도록 안내합니다.

각 스킬은 에이전트가 흔히 잘못 처리하는 규칙을 설명합니다. 일반 스킬의 예를 몇 가지 들면, 금액은 정수 자토시로 유지하고 ZEC는 표시할 때만 형식화합니다. 전송 시간이 초과되면 실패로 간주해 무작정 재시도하지 말고, 결과가 불분명한 상태로 보고 확인해야 합니다. 알 수 없는 `req-` 매개변수가 포함된 ZIP 321 요청은 요청 전체가 유효하지 않습니다. ZIP 317의 통상 수수료는 지갑 정책이지 합의 규칙이 아닙니다.

## 설치

저장소를 복제한 다음 `skills/` 폴더 전체를 에이전트의 스킬 디렉터리에 복사하세요. README에는 설치 위치가 2곳 나와 있습니다.

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

대신 URL을 읽는 에이전트라면 [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md)를 지정하세요. 이 루트 파일은 개별 스킬로 연결하는 진입점이며, 그 자체가 스킬은 아닙니다. 같은 스킬 모음은 [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/)에서도 둘러볼 수 있습니다.

실제 스택에서 스킬을 시험하려면 [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura)를 실행하세요. 이는 여러 스킬이 기반으로 작성된 일회용 Regtest 환경으로, 노드, 경량 지갑 서버, 대시보드, 파우셋 및 개발용 지갑을 포함합니다. 호스팅 방법의 한 가지 예는 ZecHub의 [Thus Spoke Zakura on Akash](/guides/thus-spoke-zakura-akash) 안내에서 확인할 수 있습니다.

## 사실 정보를 최신 상태로 유지하는 방법

업그레이드 높이, 브랜치 ID, 이미지 태그 및 패키지 버전처럼 오래될 수 있는 주장은 값, “검증” 날짜, 출처와 함께 하나의 표 `docs/versioned-facts.md`에서 관리합니다. `python3 docs/check-facts.py`은 표와 상충하는 스킬 내용을 알려주며, `--upstream`은 표에 적힌 출처와 대조해 표 자체도 확인합니다. 야간 드리프트 워크플로는 어느 쪽이든 불일치가 발견되면 실패합니다. 2026년 11월 5일부터 검사기는 공식 Zcash 조직의 GitHub 출처만 허용합니다.

이 검사기는 스킬 내용과 표의 불일치는 찾아내지만, 표가 네트워크의 최신 상태를 반영하지 못하는 경우까지 찾아내지는 못합니다. 스킬 저장소는 2026년 11월 26일에 사실 정보를 마지막으로 검증했으며, 현재 NU7가 메인넷에서 활성화되었다고 기록합니다. 이전 표 스냅샷에는 NU7가 여전히 초안으로 적혀 있었고, Thus Spoke Zakura 노드 이미지의 버전은 `zakuracore/zakura:1.7.0`로 고정되어 있었습니다(이후 Zakura가 1.8.x를 출시했습니다). 관련 조치를 하기 전에 블록 높이, 버전 또는 업그레이드와 관련된 내용은 [NU7](/zcash-tech/nu7), [Zakura 노드](/zcash-tech/zakura-node) 및 [네트워크 업그레이드](/start-here/network-upgrades) 페이지나 ZIP 파일에서 확인하세요.

## 평가

저장소에는 사실 검사기와 별도로 [에이전트 평가](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)가 포함되어 있습니다. Thus Spoke Zakura에 대한 소스 조사 작업 3개가 있으며, 각 작업에는 검토 기준 4개가 있습니다. 또한 특정 스킬을 선택해야 하는 요청 10개와 선택하지 않아야 하는 유사한 요청 7개를 포함해 라우팅 요청 17개가 있습니다. 각 작업은 동일하게 고정된 소스를 사용해 새 읽기 전용 `codex exec` 세션에서 같은 모델 설정으로 2회 실행합니다. 한 번은 후보 스킬을 사용하고, 한 번은 사용하지 않습니다. README는 이를 “기본 스킬 자동 호출을 평가하는 테스트가 아니라, 스킬을 명시적으로 불러오는 방식의 제거 실험”이라고 설명합니다. 즉, 에이전트가 스스로 스킬을 찾아내는지가 아니라 스킬을 불러온 뒤 도움이 되는지를 측정합니다.

## 한계

- **명세가 아니라 안내 자료입니다.** 기준은 [프로토콜 명세](https://zips.z.cash/protocol/protocol.pdf)와 [ZIP](https://zips.z.cash)입니다. 루트 `SKILL.md`도 초안 ZIP, 지갑 관례, 합의 규칙의 중요도가 서로 다르다고 에이전트에 경고합니다.
- **특정 시점의 정보입니다.** 사실 정보 표의 “검증” 날짜를 확인하세요. 한 릴리스에서 맞는 스킬도 다음 네트워크 업그레이드 이후에는 틀릴 수 있습니다.
- **의도적으로 범위가 좁습니다.** 스킬 14개 중 6개는 Thus Spoke Zakura에만 해당합니다. Zebra, Zallet 또는 모바일 SDK 기반 프로젝트에는 일반 스킬만 적용됩니다.

## 이력

`zcash-*` 및 `ths-*` 스킬은 [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills)에서 시작되었으며, 현재 Thus Spoke Zakura 소스를 기준으로 업데이트되었습니다. Zcash Labs는 2026년 9월 30일에 저장소를 만들고 10월에 `zcashjs` 및 `sprout-rescue` 스킬을 추가했으며, 현재 ShieldedScan 탐색기 스킬에 대한 풀 리퀘스트가 열려 있습니다.

## 관련 페이지

- [Zcash Labs](/zcash-organizations/zcash-labs): 스킬을 만든 조직, zcash.js 및 Thus Spoke Zakura.
- [Zcash JS 개발자 안내](/guides/zcash-js): `zcashjs` 스킬이 다루는 SDK.
- [Thus Spoke Zakura on Akash](/guides/thus-spoke-zakura-akash): `ths-*` 스킬이 설명하는 Regtest 스택 호스팅 방법.
- [Zakura 노드](/zcash-tech/zakura-node): `zakura` 스킬이 다루는 풀 노드.
- [개발자 자료](/start-here/developer-resources): Zcash 개발자 도구에 대한 개요.

## 자료

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (저장소)
- [스킬 색인 사이트](https://zcashlabs.github.io/zcash-skills/)
- [버전별 사실 정보 표](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [에이전트 평가](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**마지막 업데이트:** 2026년 11월
