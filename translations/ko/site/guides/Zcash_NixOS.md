<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NixOS에서 Zcash 서비스 실행하기 (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)은 MIT 라이선스로 [Cypherpunk](https://cypherpunk.com/)이(가) 공개한 Zcash 노드 스택용 Nix 패키지와 NixOS 모듈 모음입니다. 모든 패키지는 고정된 업스트림 태그 또는 커밋에서 빌드되며, 모든 서비스는 샌드박스 처리된 systemd 유닛으로 실행됩니다. NixOS에서는 인덱서가 함께 있는 풀 노드를 수동 빌드, 사용자 계정, 직접 작성한 서비스 파일 대신 몇 줄의 구성만으로 실행할 수 있습니다.

## 요약

* 하나의 flake로 `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer 및 zpay를 제공합니다. 이들은 `x86_64-linux`, `aarch64-linux` 및 `aarch64-darwin`용으로 고정된 소스에서 빌드됩니다.
* NixOS에서 `services.zcash.<service>.<name>`은(는) 하나의 인스턴스를 선언합니다. 각 인스턴스에는 자체 systemd 유닛 `<service>-<name>`, 자체 상태 디렉터리 `/var/lib/<service>-<name>` 및 자체 사용자가 있습니다. Mainnet 노드와 Testnet 노드를 나란히 실행할 수 있습니다.
* 유닛에는 서비스별로 한 번씩 작성된 [Hardened Zebra Full Node](/guides/hardened-zebrad) 가이드와 같은 종류의 systemd 샌드박싱이 적용됩니다. RPC는 쿠키 인증을 사용해 localhost에 유지되며, `openFirewall`은(는) 피어 투 피어 포트만 엽니다.
* 인덱서는 같은 호스트에서 노드를 추적할 수 있습니다. 노드의 RPC가 응답한 후 시작하며, systemd를 통해 노드의 쿠키를 읽으므로 두 서비스는 별도의 사용자를 유지합니다.
* 선택적 바이너리 캐시는 컴파일 시간을 몇 시간 절약합니다. 이를 사용한다는 것은 프로젝트의 CI를 신뢰한다는 뜻입니다. 사용하지 않으면 모든 것이 소스에서 빌드됩니다.

## 패키지로 제공되는 항목

`main` 기준 18년 2026월에 고정된 버전입니다. 프로젝트는 업스트림 릴리스가 나올 때마다 버전을 올리므로(17월에만 Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), 현재 고정 버전은 [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)에서 확인하십시오.

| 패키지 | 설명 | 고정 버전 | 바이너리 |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) 풀 노드 | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Zcash Foundation의 [Zebra](/zcash-tech/zebra-full-node) 노드 | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labs의 인덱서 및 라이트 지갑 서버([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundation의 알파 인덱서([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | 내장된 Zakura 노드를 갖춘 라이트 지갑 서버 | 불안정한 스냅샷(17년 2026월) | `ztreamerd` |
| `lightwalletd` | Go 라이트 클라이언트 서버([라이트 지갑 노드](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rust 라이트 클라이언트 서버 | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashd의 지갑을 대체하는 RPC 지갑 | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402 및 MPP용 결제 지원 서비스 | 불안정한 스냅샷(21년 2026월) | `zpay-runtime`, `zspend-runtime` |

zcashd 패키지는 없습니다. zcashd은(는) 은퇴했습니다([풀 노드](/zcash-tech/full-nodes) 참조).

## 설치하지 않고 바이너리 사용해 보기

Nix가 설치되어 있고 flakes가 활성화되어 있다면, 모든 패키지를 저장소에서 바로 실행할 수 있습니다.

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## NixOS에서 노드 실행하기

시스템 flake에 해당 flake를 입력으로 추가하고 모듈을 가져오십시오.

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

RPC가 localhost에 있는 Zebra Mainnet 노드는 다음과 같습니다.

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

이렇게 하면 상태가 `/var/lib/zebra-mainnet`에 있는 `zebra-mainnet` 유닛이 생성됩니다. `settings`은(는) 노드 전용 TOML 파일로 작성되므로 [Zebra 책](https://zebra.zfnd.org)의 모든 옵션을 여기서 사용할 수 있습니다. Zakura도 `services.zcash.zakura.<name>` 아래에서 같은 방식으로 작동합니다. 그 옆에 Testnet 노드를 두려면 `settings.network.network = "Testnet"` 및 다른 RPC 포트로 두 번째 인스턴스를 추가하십시오.

`sudo systemctl status zebra-mainnet` 및 `journalctl -u zebra-mainnet -f`은(는) 실행 중인 작업을 보여 줍니다.

## 라이트 지갑용 인덱서 추가하기

노드만으로는 라이트 지갑에 서비스를 제공하지 않습니다([라이트 지갑 노드](/zcash-tech/lightwallet-nodes) 참조). Zaino은(는) 위의 노드를 추적할 수 있습니다.

```nix
services.zcash.zaino.mainnet = {
  enable = true;
  node = "zebra-mainnet";   # the node's unit name
  settings = {
    grpc_settings.listen_address = "127.0.0.1:8137";
    validator_settings.validator_jsonrpc_listen_address = "127.0.0.1:8232";
  };
};
```

`node`이 설정되면, Zaino 유닛은 노드의 RPC가 응답하는 즉시 시작하고 노드가 재시작될 때 재시작하며, systemd가 자격 증명으로 전달한 노드의 RPC 쿠키로 인증합니다. lightwalletd 및 lightwalletd-rs에는 자체 모듈(`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`)이 있습니다. TLS 인증서와 키(`tls.certFile`, `tls.keyFile`) 없이는 빌드되지 않습니다. `insecureNoTLS` 스위치가 존재하지만, 해당 문서에서는 지갑이 그 연결을 통해 viewing key 질의 패턴을 전송한다고 경고합니다. 따라서 같은 호스트에서 TLS를 종료하는 리버스 프록시 뒤에서 또는 테스트에서만 사용하십시오.

전체 옵션 목록은 [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)에 있습니다.

## 알아둘 만한 옵션

* **`services.zcash.binaryCache.enable`**은(는) `cypherpunktech.cachix.org`을(를) substituter로 추가합니다. 이를 사용하지 않으면 Zebra만 컴파일하는 데도 30분 이상 걸릴 수 있습니다. 이 모듈은 Nix가 신뢰하지 않는 사용자의 경우 flake 자체의 `nixConfig`이(가) 조용히 무시되므로 `nix.settings`을(를) 통해 이를 추가합니다. 기본적으로 꺼져 있으므로 모듈을 가져온다고 해서 자체적으로 신뢰 루트가 추가되지는 않습니다.
* **`zakura.<name>.snapshot.enable`**은(는) 제네시스부터 동기화하는 대신 공개된 체인 상태 스냅샷을 복원합니다. 이 방식으로 복원된 노드는 해당 스냅샷에 포함된 이력에 대해 스냅샷 게시자를 신뢰하며, 네트워크에서 동기화하는 노드는 이를 검증합니다. 다운로드는 압축을 풀기 전에 상태 옆에 위치하므로 디스크에는 한 번에 둘 다를 위한 공간이 필요합니다.
* **`zakura.<name>.watchdog.enable`**은(는) 실행 중이지만 체인을 더 이상 추적하지 않는 노드를 재시작합니다. `/ready` 상태 엔드포인트를 폴링하므로 `settings.health.listen_addr`을 설정해야 하며, 노드가 한 번 준비된 후에만 동작하므로 제네시스부터 동기화하는 노드가 반복 재시작되지는 않습니다. `watchdog.stallAfter`(기본값 1800초)은 `/ready`이(가) 먼저 실패해야 하는 시간을 설정합니다.
* **`services.zcash.zallet.acceptBetaRisk`**은(는) Zallet 모듈이 빌드되기 전에 `true`으로 설정해야 합니다. Zallet은(는) spending key를 보관하는 베타 소프트웨어이며, 업스트림은 상당한 규모의 자금에 사용하지 말 것을 권고합니다.
* **`user`**: 기본적으로 각 인스턴스는 systemd `DynamicUser`으로 실행됩니다. 다른 서비스가 인스턴스의 파일을 읽어야 할 때만 고정 사용자를 설정하십시오.
* RPC가 루프백이 아닌 주소에서 수신 대기하는 동안 쿠키 인증을 끄면, 빌드는 RPC가 인증되지 않았으며 네트워크에서 접근할 수 있다는 경고를 표시합니다.

## 하드닝의 적용 범위

모든 서비스는 각 줄을 설명하는 주석이 포함된 하나의 하드닝 블록([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix))을 공유합니다. 요약하면 서비스는 자체 상태 디렉터리에만 쓸 수 있고, `/home` 및 `/root`은(는) 보이지 않으며, 아무 capability 없이 시작해 이를 얻을 수 없고, 커널 튜너블, 모듈 및 로그에 접근할 수 없으며 IPv4 및 IPv6 소켓만 열 수 있습니다. 각 모듈은 CI에서 VM 테스트로도 부팅됩니다.

## 신뢰하는 대상

프로젝트의 [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)은(는) 이 문제를 매우 직접적으로 다루므로, 여기서 노드를 실행하기 전에 읽어 볼 가치가 있습니다.

* **고정되었지만 감사되지는 않았습니다.** 각 패키지는 태그 또는 커밋과 해당 소스 트리의 해시, 그리고 vendored 의존성의 해시를 고정합니다. 따라서 이동된 태그나 변경된 tarball은 다른 것을 빌드하는 대신 빌드에 실패합니다. 패키징은 업스트림 코드를 검토하지 않습니다.
* **서명된 업스트림 태그는 존재하는 경우 검증됩니다.** 현재 이는 Zinder 및 lightwalletd-rs에 해당합니다. 다른 업스트림은 바이너리에 서명하거나 아무것도 서명하지 않으므로, 이들에게 고정은 소스가 고정된 이후 변경되지 않았음을 증명할 뿐 유지 관리자가 제공했음을 증명하지는 않습니다.
* **알려진 취약한 의존성은 패치하지 않고 목록화합니다.** 매일 실행되는 `cargo-audit` 및 `govulncheck`은(는) 각 업스트림의 자체 lockfile에서 권고 사항을 보고합니다. 이유와 검토 날짜를 포함한 허용된 항목은 [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)에 있습니다.
* **업스트림 테스트 모음은 실행되지 않습니다**(라이브 피어와 체인 상태가 필요합니다). 각 바이너리는 한 번 실행되며, 각 모듈은 VM에서 부팅됩니다.
* **바이너리 캐시는 CI가 빌드한 결과를 제공합니다.** `main`으로의 푸시에서 실행되는 CI만 여기에 쓸 수 있으며, pull request와 포크는 쓸 수 없습니다. 캐시된 바이너리가 반드시 스모크 테스트를 통과한 것은 아닙니다. 캐시를 신뢰하지 않고 하나를 검증하려면 로컬에서 다시 빌드하고(`nix build --rebuild`) 비교하십시오.
* **보고 위치.** 패키징 문제는 zcash.nix 저장소의 보안 권고로 보고하십시오. Zebra, Zallet, Zaino 또는 다른 패키지화된 프로젝트의 취약점은 zcash.nix가 아니라 업스트림에 보고하십시오.

## 흔한 실수

* **`nixConfig`이(가) 캐시를 활성화할 것으로 기대하는 경우.** 신뢰되지 않는 Nix 사용자에게는 `--accept-flake-config`이(가) 조용히 무시되며, 첫 징후는 매우 긴 컴파일 시간입니다. 대신 `services.zcash.binaryCache.enable`(또는 자체 `nix.settings`)을 사용하십시오.
* **노드만 실행하고 라이트 지갑이 연결될 것으로 기대하는 경우.** 옆에 Zaino, Zinder의 lightwalletd 어댑터 또는 lightwalletd을 추가하십시오.
* **연결 문제를 해결하려고 RPC를 노출하는 경우.** RPC는 `127.0.0.1`에 유지하고, `node`을 설정한 상태로 같은 호스트에서 인덱서를 실행하십시오. `openFirewall`은(는) 의도적으로 RPC 포트를 절대 열지 않습니다.
* **상태 주소 없이 watchdog을 켜는 경우.** `settings.health.listen_addr`이 설정될 때까지 모듈은 오류와 함께 중지됩니다.
* **고정된 버전을 권장 사항으로 취급하는 경우.** Zinder은(는) 알파이고, Zallet은(는) 베타이며, Ztreamer은(는) 출시되지 않은 스냅샷입니다. 고정은 이들을 재현 가능하게 만들 뿐 안정적으로 만들지는 않습니다.

## 관련 페이지

* [풀 노드](/zcash-tech/full-nodes) - 풀 노드가 수행하는 작업과 उपलब्ध한 구현체
* [강화된 Zebra 풀 노드](/guides/hardened-zebrad) - Ubuntu에서 수동으로 설정하는 동일한 유형의 systemd 샌드박스
* [Zakura 노드](/zcash-tech/zakura-node) - Zebra에서 포크된 두 번째 노드 구현체
* [Zaino](/zcash-tech/zaino) 및 [Zinder](/zcash-tech/zinder) - zcash.nix가 노드 옆에서 실행할 수 있는 인덱서
* [라이트 지갑 노드](/zcash-tech/lightwallet-nodes) - 라이트 지갑이 조회하는 서버
* [마이그레이션 가이드: zcashd에서 zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)로zcashd에서 이전하기

## 어디에서 더 알아볼 수 있나요?

* [GitHub의 zcash.nix](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING 및 SECURITY
* [모든 NixOS 옵션](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS 매뉴얼: flakes 및 모듈](https://nixos.org/manual/nixos/stable/)
