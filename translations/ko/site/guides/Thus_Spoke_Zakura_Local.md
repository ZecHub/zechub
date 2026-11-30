<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# Thus Spoke Zakura (THS) — 로컬 Regtest 개발

Thus Spoke Zakura (`ths`)은 Zakura, lightwalletd, 지갑이 연결된 대시보드를 실행하는 일회용 Zcash **Regtest** 환경입니다. 자체 컴퓨터에서 지갑, 애플리케이션, 프로토콜 동작(NU7 포함)을 테스트하는 가장 빠른 방법입니다.

**v0.5.0** (2026년 11월 25일)에서는 네이티브 런타임이 기본값이 되었으며, 유연한 채굴 제어 기능, 설정 가능한 NU7 활성화 높이, 새로운 CLI 도구, Node.js 테스트 통합 기능이 추가되었습니다.

> **경고**: Regtest 전용입니다. 테스트 코인은 가치가 없으며 개발용 키는 공개되어 있습니다. 이 환경에서 생성된 주소로 실제 자금을 절대 보내지 마세요.

---

## 빠른 시작

macOS 12 이상 또는 glibc 2.35 이상(Linux, Intel 또는 ARM) 환경에서 실행하세요.

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

시작하는 데 몇 분 정도 걸릴 수 있습니다. `ths`에서 인스턴스가 준비되었다고 표시되면 대시보드가 열립니다. 사용하는 동안 터미널을 열어 두세요.

계정 1에는 Ironwood ZEC 5개가 미리 들어 있습니다. 대시보드 또는 CLI를 사용해 다른 계정에 자금을 넣고 결제를 보내세요.

---

## 채굴 제어

v0.5.0에서는 블록 생성을 제어하는 여러 방법이 추가되었습니다.

| 모드 | 명령어 | 사용 사례 |
|------|---------|----------|
| 수동 | 기본값 또는 `--no-auto-mine` | 블록 생성 시점을 정밀하게 제어 |
| 고정 간격 | `ths start --block-time <SECONDS>` | 일정한 블록 시간을 시뮬레이션 |
| 멤풀 트리거 | `ths start --mine-on-mempool` | 거래가 나타나는 즉시 채굴 |
| 자동 채굴 비활성화 | `--no-auto-mine` | 완전한 수동 제어 |

블록 간격을 10초로 설정하는 예시:

```bash
ths start --block-time 10
```

---

## 설정 가능한 NU7 활성화

NU7가 활성화되는 블록 높이를 선택할 수 있습니다.

```bash
ths start --nu7-height 100
```

선택한 높이는 대시보드의 네트워크 페이지에 표시됩니다. 비공개 체인에서 NU7 활성화 전후의 지갑 및 프로토콜 동작을 테스트할 때 유용합니다.

---

## RPC 조회

Zakura 노드를 직접 조회합니다.

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json`(또는 `--env`)을 실행하면 현재 인스턴스의 로컬 API, Zakura RPC, lightwalletd 주소가 표시됩니다.

---

## 그 밖의 유용한 CLI 명령어

- `ths completions` — 셸 자동 완성 기능 생성
- `ths wallet send --to-address <ADDRESS>` — 외부 주소로 전송
- `ths wallet quote` — 결제 견적 받기
- `ths reorg --depth 3` / `ths rollback --depth 3` — 체인 재구성 테스트

---

## Node.js 테스트

`@zcashlabs/thsjs` 패키지(소스에서 이용 가능)를 사용하면 Node.js 테스트에서 격리된 THS 네트워크를 시작하고 중지할 수 있습니다. 깨끗한 Regtest 체인이 필요한 자동화 통합 테스트에 유용합니다.

사용법은 저장소를 참조하세요: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Docker 대안

v0.5.0에서는 네이티브 런타임이 기본값입니다. 대신 Docker을 사용하려면 다음을 실행하세요.

```bash
ths start --docker
```

---

## 관련 항목

- [Zakura 노드](/zcash-tech/zakura-node)
- [Spoke Zakura: Akash](/guides/thus-spoke-zakura-akash)에서(클라우드 배포)
- [Zcash 노드 RPC 및 인덱싱](/guides/zcash-node-rpc-and-indexing)
- 공식 책 및 문서: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- 웹사이트: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
