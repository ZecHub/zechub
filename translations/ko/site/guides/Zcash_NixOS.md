<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# NixOS에서 Zcash 서비스 실행하기 (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)는 Zcash 노드 스택을 위한 Nix 패키지와 NixOS 모듈 모음으로, [Cypherpunk](https://cypherpunk.com/)에서 MIT 라이선스로 공개했습니다. 각 패키지는 고정된 업스트림 태그나 커밋에서 빌드되며, 모든 서비스는 샌드박스 처리된 systemd 유닛으로 실행됩니다. NixOS에서는 수동 빌드, 사용자 계정, 직접 작성한 서비스 파일을 준비하는 대신 몇 줄의 설정만으로 인덱서와 함께 풀 노드를 실행할 수 있습니다.

## 요약

* 하나의 flake에서 `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer, zpay를 사용할 수 있습니다. `x86_64-linux`, `aarch64-linux`, `aarch64-darwin`용으로 고정된 소스에서 빌드됩니다.
* NixOS에서는 `services.zcash.<service>.<name>`로 인스턴스 하나를 선언합니다. 각 인스턴스는 전용 systemd 유닛 `<service>-<name>`, 상태 디렉터리 `/var/lib/<service>-<name>`, 사용자 계정을 갖습니다. 메인넷 노드와 테스트넷 노드를 나란히 실행할 수 있습니다.
* 각 서비스에 [강화된 Zebra 풀 노드](/guides/hardened-zebrad) 안내서와 같은 종류의 systemd 샌드박싱을 적용합니다. RPC는 쿠키 인증을 사용해 로컬호스트에서만 연결할 수 있고, `openFirewall`는 피어 간 통신 포트만 엽니다.
* 같은 호스트에서 노드에 인덱서를 연결할 수 있습니다. 노드의 RPC가 응답하기 시작한 뒤 인덱서가 시작되고, systemd를 통해 노드의 쿠키를 읽으므로 두 서비스는 서로 다른 사용자 계정을 사용합니다.
* 바이너리 캐시를 사용하면 컴파일 시간을 몇 시간 절약할 수 있습니다. 이를 사용하면 프로젝트의 CI를 신뢰하게 됩니다. 사용하지 않으면 모든 항목을 소스에서 빌드합니다.

## 패키지 구성

2026년 11월 18일 기준으로 `main`에 고정된 버전입니다. 업스트림에서 새 버전이 나오면 프로젝트가 버전을 갱신합니다(11월 17일 하루 동안만 Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4가 출시됨). 최신 버전 고정 정보는 [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)에서 확인하세요.

| 패키지 | 설명 | 고정 버전 | 바이너리 |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) 풀 노드 | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Zcash Foundation의 [Zebra](/zcash-tech/zebra-full-node) 노드 | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labs의 인덱서 및 라이트 지갑 서버([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundation의 알파 버전 인덱서([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | 내장된 Zakura 노드를 갖춘 라이트 지갑 서버 | 불안정 스냅샷(2026년 11월 17일) | `ztreamerd` |
| `lightwalletd` | Go 라이트 클라이언트 서버([라이트월렛 노드](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rust 라이트 클라이언트 서버 | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashd의 지갑을 대체하는 RPC 지갑 | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402 및 MPP용 결제 처리 서비스 | 불안정 스냅샷(2026년 7월 21일) | `zpay-runtime`, `zspend-runtime` |

zcashd 패키지는 없습니다. zcashd는 사용이 중단되었습니다([풀 노드](/zcash-tech/full-nodes) 참조).

## 설치하지 않고 바이너리 사용해 보기

Nix를 설치하고 flakes를 활성화하면 저장소에서 패키지를 바로 실행할 수 있습니다.

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## NixOS에서 노드 실행하기

flake에 입력으로 추가하고 시스템 flake에서 모듈을 가져오세요.

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

RPC를 로컬호스트에서 실행하는 Zebra 메인넷 노드는 다음과 같습니다.

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

이 설정은 `zebra-mainnet` 유닛을 만들고 상태를 `/var/lib/zebra-mainnet`에 저장합니다. `settings`는 노드 전용 TOML 파일로 기록되므로 [Zebra 책](https://zebra.zfnd.org)에 있는 모든 옵션을 사용할 수 있습니다. Zakura도 `services.zcash.zakura.<name>`에서 같은 방식으로 작동합니다. 테스트넷 노드를 함께 실행하려면 `settings.network.network = "Testnet"`를 사용하고 RPC 포트를 다르게 지정해 두 번째 인스턴스를 추가하세요.

`sudo systemctl status zebra-mainnet` 및 `journalctl -u zebra-mainnet -f`에서 노드의 작동 상태를 확인할 수 있습니다.

## 라이트 지갑용 인덱서 추가하기

노드만으로는 라이트 지갑을 지원하지 않습니다([라이트월렛 노드](/zcash-tech/lightwallet-nodes) 참조). Zaino를 위의 노드에 연결할 수 있습니다.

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

`node`를 설정하면 Zaino 유닛은 노드의 RPC가 응답할 때 시작되고, 노드가 재시작되면 함께 재시작되며, systemd가 자격 증명으로 전달하는 노드의 RPC 쿠키를 사용해 인증합니다. lightwalletd와 lightwalletd-rs에도 각각 모듈이 있습니다(`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). TLS 인증서와 키가 없으면 빌드할 수 없습니다(`tls.certFile`, `tls.keyFile`). `insecureNoTLS` 스위치도 있지만, 자체 문서에 따르면 지갑은 이 연결을 통해 viewing key 조회 패턴을 전송합니다. 따라서 같은 호스트에 있는 TLS 종료 리버스 프록시 뒤에서만 사용하거나 테스트에만 사용하세요.

모든 옵션은 [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)에서 확인할 수 있습니다.

## 알아두면 좋은 옵션

* **`services.zcash.binaryCache.enable`**를 사용하면 `cypherpunktech.cachix.org`가 대체 저장소로 추가됩니다. 이를 사용하지 않으면 Zebra만으로 컴파일하는 데 30분 이상 걸릴 수 있습니다. Nix가 신뢰하지 않는 사용자는 flake 자체의 `nixConfig`가 조용히 무시되므로, 모듈은 `nix.settings`를 통해 대체 저장소를 추가합니다. 기본적으로 비활성화되어 있어 모듈을 가져오기만 해서는 신뢰 루트가 추가되지 않습니다.
* **`zakura.<name>.snapshot.enable`**를 사용하면 제네시스 블록부터 동기화하는 대신 공개된 체인 상태 스냅샷을 복원합니다. 이 방식으로 복원한 노드는 스냅샷에 포함된 이력을 게시한 사람을 신뢰합니다. 네트워크에서 동기화한 노드는 해당 이력을 직접 확인합니다. 다운로드 파일은 압축을 풀기 전에 상태 디렉터리 옆에 저장되므로, 한 번은 두 파일을 모두 저장할 공간이 필요합니다.
* **`zakura.<name>.watchdog.enable`**를 사용하면 실행 중이지만 체인 추적을 멈춘 노드를 재시작합니다. `/ready` 상태 확인 엔드포인트를 조회하므로 `settings.health.listen_addr`를 설정해야 합니다. 노드가 한 번 준비 상태가 된 뒤에만 작동하므로, 제네시스 블록부터 동기화 중인 노드가 반복해서 재시작되지 않습니다. `watchdog.stallAfter`(기본값 1800초)는 `/ready`가 먼저 실패해야 하는 시간을 지정합니다.
* **`services.zcash.zallet.acceptBetaRisk`**를 `true`로 설정해야 Zallet 모듈을 빌드할 수 있습니다. Zallet는 spending key를 보관하는 베타 소프트웨어이며, 업스트림은 상당한 자금에 사용하지 말라고 권고합니다.
* **`user`**: 기본적으로 각 인스턴스는 systemd `DynamicUser` 사용자로 실행됩니다. 다른 서비스가 인스턴스 파일을 읽어야 할 때만 고정 사용자를 설정하세요.
* 쿠키 인증을 끈 상태에서 RPC가 루프백 주소가 아닌 주소에서 수신 대기하도록 설정하면, 빌드 과정에서 RPC가 인증 없이 네트워크에 노출된다는 경고가 표시됩니다.

## 보안 강화 범위

모든 서비스는 공통 보안 강화 블록([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix))을 사용하며, 각 줄에는 설명 주석이 있습니다. 간단히 말해 서비스는 자체 상태 디렉터리에만 쓸 수 있고, `/home`와 `/root`는 보이지 않으며, 아무 권한 없이 시작하고 추가 권한도 얻을 수 없습니다. 커널 설정값, 모듈, 로그에도 접근할 수 없고 IPv4 및 IPv6 소켓만 열 수 있습니다. 또한 CI에서 각 모듈을 VM 테스트로 부팅합니다.

## 신뢰해야 하는 항목

프로젝트의 [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)는 이 점을 매우 솔직하게 설명합니다. 프로젝트에서 노드를 실행하기 전에 읽어보세요.

* **감사를 거친 것이 아니라 버전을 고정했습니다.** 각 패키지는 태그나 커밋, 소스 트리의 해시, 벤더 종속 항목의 해시를 고정합니다. 따라서 태그가 다른 곳으로 이동하거나 tarball이 바뀌면 다른 것을 빌드하는 대신 빌드가 실패합니다. 패키징 과정에서 업스트림 코드를 검토하지는 않습니다.
* **서명된 업스트림 태그는 제공되는 경우 확인합니다.** 현재 해당하는 것은 Zinder와 lightwalletd-rs입니다. 다른 업스트림은 바이너리에 서명하거나 아무것도 서명하지 않습니다. 따라서 이들에 대한 버전 고정은 고정된 뒤 소스가 바뀌지 않았다는 점만 입증할 뿐, 관리자가 제공한 소스라는 점까지 입증하지는 않습니다.
* **알려진 취약점이 있는 종속 항목은 패치하지 않고 목록에 기록합니다.** 매일 실행하는 `cargo-audit` 및 `govulncheck`가 각 업스트림의 자체 잠금 파일에 있는 보안 권고를 보고합니다. 수용한 항목과 그 이유, 검토 날짜는 [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)에 있습니다.
* **업스트림 테스트 모음은 실행하지 않습니다.** 테스트에 실제 피어와 체인 상태가 필요하기 때문입니다. 각 바이너리는 한 번씩 실행하고 각 모듈은 VM에서 부팅합니다.
* **바이너리 캐시는 CI에서 빌드한 것을 제공합니다.** `main`에 푸시할 때 실행되는 CI만 캐시에 쓸 수 있습니다. 풀 리퀘스트와 포크는 쓸 수 없습니다. 캐시된 바이너리가 스모크 테스트를 통과했다는 보장은 없습니다. 캐시를 신뢰하지 않고 확인하려면 로컬에서 다시 빌드한 뒤(`nix build --rebuild`) 비교하세요.
* **문제 신고 방법.** 패키징 문제는 zcash.nix 저장소의 보안 권고로 신고하세요. Zebra, Zallet, Zaino 또는 다른 패키지 프로젝트의 취약점은 zcash.nix가 아니라 해당 업스트림에 신고하세요.

## 흔히 하는 실수

* **`nixConfig`가 캐시를 활성화한다고 생각하기.** 신뢰되지 않은 Nix 사용자는 `--accept-flake-config`가 조용히 무시되어 컴파일이 매우 오래 걸려야 처음으로 알아차립니다. 대신 `services.zcash.binaryCache.enable`(또는 자체 `nix.settings`)를 사용하세요.
* **노드만 실행하고 라이트 지갑이 연결되리라 기대하기.** Zaino, Zinder의 lightwalletd 어댑터 또는 lightwalletd를 노드와 함께 추가하세요.
* **연결 문제를 해결하려고 RPC를 외부에 노출하기.** RPC는 `127.0.0.1`에 유지하고, 같은 호스트에서 `node`를 설정해 인덱서를 실행하세요. `openFirewall`는 RPC 포트를 열지 않습니다.
* **상태 확인 주소 없이 감시 기능을 켜기.** `settings.health.listen_addr`를 설정할 때까지 모듈에서 오류가 발생하며 실행이 중단됩니다.
* **고정 버전을 사용 권고로 받아들이기.** Zinder는 알파 버전이고, Zallet은 베타 버전이며, Ztreamer는 미출시 스냅샷입니다. 버전을 고정하면 재현할 수 있지만 안정성이 보장되지는 않습니다.

## 관련 페이지

* [풀 노드](/zcash-tech/full-nodes) - 풀 노드의 역할과 구현체
* [강화된 Zebra 풀 노드](/guides/hardened-zebrad) - Ubuntu에서 직접 설정하는 같은 종류의 systemd 샌드박스
* [Zakura 노드](/zcash-tech/zakura-node) - Zebra에서 포크한 두 번째 노드 구현체
* [Zaino](/zcash-tech/zaino) 및 [Zinder](/zcash-tech/zinder) - zcash.nix로 노드와 함께 실행할 수 있는 인덱서
* [라이트월렛 노드](/zcash-tech/lightwallet-nodes) - 라이트 지갑이 조회하는 서버
* [마이그레이션 안내서: zcashd에서 zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)(으)로 - 사용이 중단된 zcashd에서 이전하기

## 더 알아보려면

* [GitHub](https://github.com/cypherpunktech/zcash.nix)의 zcash.nix - README, CONTRIBUTING, SECURITY
* [모든 NixOS 옵션](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS 안내서: flakes와 모듈](https://nixos.org/manual/nixos/stable/)
