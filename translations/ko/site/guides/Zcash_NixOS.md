<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NixOS에서 Zcash 서비스 실행하기 (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)는 Zcash 노드 스택을 위한 Nix 패키지 및 NixOS 모듈 모음으로, [Cypherpunk](https://cypherpunk.com/)가 MIT 라이선스로 공개했습니다. 모든 패키지는 고정된 업스트림 태그 또는 커밋에서 빌드되며, 모든 서비스는 샌드박스 처리된 systemd 유닛으로 실행됩니다. NixOS에서는 인덱서를 곁들인 풀 노드를 수동 빌드, 사용자 계정 및 직접 작성한 서비스 파일 대신 몇 줄의 구성만으로 실행할 수 있습니다.

## 요약

* 하나의 flake로 `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer 및 zpay를 이용할 수 있으며, `x86_64-linux`, `aarch64-linux` 및 `aarch64-darwin`용으로 고정된 소스에서 빌드됩니다.
* NixOS에서 `services.zcash.<service>.<name>`는 인스턴스 하나를 선언합니다. 자체 systemd 유닛 `<service>-<name>`, 자체 상태 디렉터리 `/var/lib/<service>-<name>` 및 자체 사용자를 갖습니다. Mainnet 노드와 Testnet 노드를 나란히 실행할 수 있습니다.
* 유닛에는 [Hardened Zebra Full Node](/guides/hardened-zebrad) 가이드와 동일한 유형의 systemd 샌드박싱이 적용되며, 각 서비스에 한 번씩 작성됩니다. RPC는 쿠키 인증을 사용하여 localhost에 유지되며, `openFirewall`는 피어 투 피어 포트만 엽니다.
* 인덱서는 같은 호스트에서 노드를 따를 수 있습니다. 노드의 RPC가 응답한 후 시작되며 systemd를 통해 노드의 쿠키를 읽으므로, 두 서비스는 별도의 사용자를 유지합니다.
* 선택적 바이너리 캐시를 사용하면 컴파일 시간을 몇 시간 절약할 수 있습니다. 이를 사용한다는 것은 프로젝트의 CI를 신뢰한다는 뜻입니다. 사용하지 않으면 모든 것이 소스에서 빌드됩니다.

## 포함된 패키지

버전은 `main` 기준 18년 2026월에 고정되었습니다. 프로젝트는 업스트림 릴리스가 나올 때마다 이를 갱신하므로(17월에만 Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), 현재 고정 버전은 [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)에서 확인하십시오.

| 패키지 | 설명 | 고정 버전 | 바이너리 |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) 풀 노드 | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Zcash Foundation의 [Zebra](/zcash-tech/zebra-full-node) 노드 | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labs의 인덱서 및 라이트 지갑 서버([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundation의 알파 인덱서([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | 내장된 Zakura 노드를 갖춘 라이트 지갑 서버 | 불안정한 스냅샷(17년 2026월) | `ztreamerd` |
| `lightwalletd` | Go 라이트 클라이언트 서버([Lightwallet Nodes](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rust 라이트 클라이언트 서버 | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashd의 지갑을 대체하는 RPC 지갑 | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402 및 MPP를 위한 결제 지원 서비스 | 불안정한 스냅샷(21년 2026월) | `zpay-runtime`, `zspend-runtime` |

zcashd 패키지는 없습니다. zcashd는 폐기되었습니다([Full Nodes](/zcash-tech/full-nodes) 참조).

## 설치하지 않고 바이너리 사용하기

Nix가 설치되어 있고 flakes가 활성화되어 있다면, 모든 패키지를 저장소에서 바로 실행할 수 있습니다.

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## NixOS에서 노드 실행하기

시스템 flake에 flake를 입력으로 추가하고 해당 모듈을 가져오십시오.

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

그러면 상태를 `/var/lib/zebra-mainnet`에 저장하는 유닛 `zebra-mainnet`가 생성됩니다. `settings`는 노드 전용 TOML 파일로 기록되므로 [Zebra 책](https://zebra.zfnd.org)의 모든 옵션을 այնտեղ에서 사용할 수 있습니다. Zakura도 `services.zcash.zakura.<name>` 아래에서 같은 방식으로 작동합니다. 그 옆에 Testnet 노드를 두려면 `settings.network.network = "Testnet"` 및 다른 RPC 포트를 사용하여 두 번째 인스턴스를 추가하십시오.

`sudo systemctl status zebra-mainnet` 및 `journalctl -u zebra-mainnet -f`에서 실행 중인 작업을 확인할 수 있습니다.

## 라이트 지갑용 인덱서 추가하기

노드만으로는 라이트 지갑을 서비스할 수 없습니다([Lightwallet Nodes](/zcash-tech/lightwallet-nodes) 참조). Zaino는 위의 노드를 따를 수 있습니다.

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

`node`가 설정되면 Zaino 유닛은 노드의 RPC가 응답할 때 시작하고, 노드가 재시작하면 재시작하며, systemd가 자격 증명으로 전달하는 노드 RPC 쿠키로 인증합니다. lightwalletd 및 lightwalletd-rs에는 자체 모듈이 있습니다(`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). TLS 인증서와 키(`tls.certFile`, `tls.keyFile`) 없이는 빌드되지 않습니다. `insecureNoTLS` 스위치가 존재하지만, 자체 문서에서 지갑이 해당 연결을 통해 viewing key 질의 패턴을 전송한다고 경고하므로, 같은 호스트에서 TLS를 종료하는 리버스 프록시 뒤에서 또는 테스트에서만 사용하십시오.

전체 옵션 목록은 [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)에 있습니다.

## 알아둘 만한 옵션

* **`services.zcash.binaryCache.enable`**는 `cypherpunktech.cachix.org`를 대체 서버로 추가합니다. 이를 사용하지 않으면 Zebra만 컴파일하는 데도 30분 이상 걸릴 수 있습니다. 모듈은 Nix가 신뢰하지 않는 사용자의 경우 flake 자체 `nixConfig`가 조용히 무시되므로 `nix.settings`를 통해 이를 추가합니다. 기본적으로 꺼져 있으므로 모듈을 가져오기만 해서는 신뢰 루트가 추가되지 않습니다.
* **`zakura.<name>.snapshot.enable`**는 제네시스부터 동기화하는 대신 공개된 체인 상태 스냅샷을 복원합니다. 이 방식으로 복원한 노드는 스냅샷에 포함된 이력에 대해 스냅샷 발행자를 신뢰하며, 네트워크에서 동기화하는 노드는 이를 검증합니다. 다운로드 파일은 압축을 풀기 전에 상태 데이터 옆에 있으므로 디스크에는 한 번에 둘 모두를 위한 공간이 필요합니다.
* **`zakura.<name>.watchdog.enable`**는 실행 중이지만 체인을 더 이상 따라가지 않는 노드를 재시작합니다. `/ready` 상태 점검 엔드포인트를 폴링하므로 `settings.health.listen_addr`를 설정해야 하며, 노드가 한 번 준비된 이후에만 작동하므로 제네시스부터 동기화하는 노드가 반복 재시작되지 않습니다. `watchdog.stallAfter`(기본값 1800초)는 `/ready`가 먼저 실패해야 하는 시간을 설정합니다.
* **`services.zcash.zallet.acceptBetaRisk`**는 Zallet 모듈이 빌드되기 전에 반드시 `true`로 설정해야 합니다. Zallet는 spending key를 보관하는 베타 소프트웨어이며, 업스트림은 상당한 자금에 사용하는 것을 권장하지 않습니다.
* **`user`**: 기본적으로 각 인스턴스는 systemd `DynamicUser`로 실행됩니다. 다른 서비스가 인스턴스 파일을 읽어야 할 때만 고정 사용자를 설정하십시오.
* RPC가 루프백이 아닌 주소에서 수신 중일 때 쿠키 인증을 끄면, 빌드에서 RPC가 인증되지 않았고 네트워크에서 접근 가능하다는 경고가 표시됩니다.

## 강화 설정의 적용 범위

모든 서비스는 각 줄을 설명하는 주석이 포함된 하나의 강화 블록([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix))을 공유합니다. 간단히 말해 서비스는 자체 상태 디렉터리에만 쓸 수 있고, `/home` 및 `/root`는 보이지 않으며, 아무 권한 없이 시작하고 어떤 권한도 얻을 수 없으며, 커널 조정값, 모듈 및 로그에 접근할 수 없고 IPv4 및 IPv6 소켓만 열 수 있습니다. 각 모듈은 CI에서 VM 테스트로도 부팅됩니다.

## 신뢰하는 대상

프로젝트의 [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)는 이 점을 매우 직설적으로 설명하므로, 여기에서 노드를 실행하기 전에 읽어볼 가치가 있습니다.

* **고정되었지만 감사되지는 않았습니다.** 각 패키지는 태그 또는 커밋과 해당 소스 트리의 해시, 그리고 벤더링된 종속성의 해시를 고정합니다. 따라서 이동된 태그나 변경된 tarball은 다른 것을 빌드하는 대신 빌드에 실패합니다. 패키징은 업스트림 코드를 검토하지 않습니다.
* **존재하는 경우 서명된 업스트림 태그를 확인합니다.** 현재는 Zinder 및 lightwalletd-rs가 해당합니다. 다른 업스트림은 바이너리에 서명하거나 아무것도 서명하지 않으므로, 이들에 대해 고정은 고정된 뒤 소스가 변경되지 않았음을 증명할 뿐 유지 관리자가 제공했음을 증명하지는 않습니다.
* **알려진 취약한 종속성은 패치하지 않고 목록화합니다.** 매일 실행되는 `cargo-audit` 및 `govulncheck`는 각 업스트림 자체 lockfile의 권고를 보고합니다. 이유와 검토 날짜가 포함된 허용 항목은 [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)에 있습니다.
* **업스트림 테스트 모음은 실행하지 않습니다**(라이브 피어와 체인 상태가 필요합니다). 각 바이너리는 한 번 실행되고, 각 모듈은 VM에서 부팅됩니다.
* **바이너리 캐시는 CI가 빌드한 것을 제공합니다.** `main`로 푸시하는 CI만 여기에 쓸 수 있으며, pull request와 포크는 쓸 수 없습니다. 캐시된 바이너리가 반드시 스모크 테스트를 통과한 것은 아닙니다. 캐시를 신뢰하지 않고 확인하려면 로컬에서 다시 빌드하고(`nix build --rebuild`) 비교하십시오.
* **보고 위치.** 패키징 문제는 zcash.nix 저장소의 보안 권고로 보고하십시오. Zebra, Zallet, Zaino 또는 다른 패키지화된 프로젝트의 취약점은 zcash.nix가 아니라 업스트림에 보고하십시오.

## 흔한 실수

* **`nixConfig`가 캐시를 활성화할 것이라고 기대하는 경우.** 신뢰되지 않는 Nix 사용자의 경우 `--accept-flake-config`는 조용히 무시되며, 첫 징후는 매우 긴 컴파일 시간입니다. 대신 `services.zcash.binaryCache.enable`(또는 자체 `nix.settings`)를 사용하십시오.
* **노드만 실행하고 라이트 지갑이 연결될 것이라고 기대하는 경우.** 그 옆에 Zaino, Zinder의 lightwalletd 어댑터 또는 lightwalletd를 추가하십시오.
* **연결 문제를 해결하려고 RPC를 노출하는 경우.** RPC는 `127.0.0.1`에 유지하고, `node`를 설정하여 같은 호스트에서 인덱서를 실행하십시오. `openFirewall`는 의도적으로 RPC 포트를 절대 열지 않습니다.
* **상태 확인 주소 없이 watchdog를 켜는 경우.** `settings.health.listen_addr`가 설정될 때까지 모듈은 오류와 함께 중지됩니다.
* **고정된 버전을 권장 사항으로 취급하는 경우.** Zinder는 알파, Zallet는 베타, Ztreamer는 공개되지 않은 스냅샷입니다. 고정은 재현 가능하게 만들 뿐 안정적으로 만들지는 않습니다.

## 관련 페이지

* [Full Nodes](/zcash-tech/full-nodes) - 풀 노드가 수행하는 작업과 이용 가능한 구현
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - Ubuntu에서 직접 설정하는 동일한 유형의 systemd 샌드박스
* [Zakura Node](/zcash-tech/zakura-node) - Zebra에서 포크된 두 번째 노드 구현
* [Zaino](/zcash-tech/zaino) 및 [Zinder](/zcash-tech/zinder) - zcash.nix가 노드 옆에서 실행할 수 있는 인덱서
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - 라이트 지갑이 질의하는 서버
* [마이그레이션 가이드: zcashd에서 zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)로 - 폐기된 zcashd에서 이전하기

## 어디에서 더 알아볼 수 있나요?

* [GitHub의 zcash.nix](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING 및 SECURITY
* [모든 NixOS 옵션](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS 매뉴얼: flakes 및 모듈](https://nixos.org/manual/nixos/stable/)
