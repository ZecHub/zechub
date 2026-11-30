<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# NixOS에서 Zcash 서비스 실행하기 (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)는 Zcash 노드 스택용 Nix 패키지와 NixOS 모듈 모음으로, [Cypherpunk](https://cypherpunk.com/)에서 MIT 라이선스로 공개합니다. 모든 패키지는 고정된 업스트림 태그나 커밋을 기반으로 빌드되며, 모든 서비스는 샌드박스로 격리된 systemd 유닛으로 실행됩니다. NixOS에서는 수동 빌드, 사용자 계정, 직접 작성한 서비스 파일 대신 몇 줄의 설정만으로 풀 노드와 그 옆의 인덱서를 실행할 수 있습니다.

## 요약

* 하나의 flake에서 `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer, zpay를 제공합니다. 모두 `x86_64-linux`, `aarch64-linux`, `aarch64-darwin`용으로 고정된 소스를 기반으로 빌드됩니다.
* NixOS에서 `services.zcash.<service>.<name>`는 하나의 인스턴스를 선언합니다. 각 인스턴스는 자체 systemd 유닛 `<service>-<name>`, 상태 디렉터리 `/var/lib/<service>-<name>`, 사용자 계정을 가집니다. Mainnet과 Testnet 노드를 나란히 실행할 수 있습니다.
* 각 유닛에는 모든 서비스에 한 번씩 작성된 [강화된 Zebra 풀 노드](/guides/hardened-zebrad) 가이드와 같은 종류의 systemd 샌드박스 설정이 적용됩니다. RPC는 쿠키 인증을 사용해 localhost에서만 제공되며, `openFirewall`는 피어 간 통신 포트만 엽니다.
* 같은 호스트에서 인덱서를 노드 뒤에 둘 수 있습니다. 노드의 RPC가 응답한 뒤 인덱서가 시작되며, systemd를 통해 노드의 쿠키를 읽으므로 두 서비스는 서로 다른 사용자를 유지합니다.
* 선택 사항인 바이너리 캐시를 사용하면 컴파일에 드는 시간을 몇 시간 줄일 수 있습니다. 캐시를 사용하면 프로젝트의 CI를 신뢰하게 됩니다. 캐시를 사용하지 않으면 모든 항목을 소스에서 빌드합니다.

## 패키지 구성

2026년 11월 18일 기준으로 `main`에 고정된 버전입니다. 업스트림 릴리스가 나오면 프로젝트에서 버전을 갱신합니다(11월 17일 하루에만 Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4가 릴리스됨). 현재 고정 버전은 [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)에서 확인하세요.

| 패키지 | 설명 | 고정 버전 | 바이너리 |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) 풀 노드 | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Zcash Foundation의 [Zebra](/zcash-tech/zebra-full-node) 노드 | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labs의 인덱서 및 라이트 지갑 서버([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundation의 알파 버전 인덱서([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | 내장 Zakura 노드를 갖춘 라이트 지갑 서버 | 불안정 스냅샷(2026년 11월 17일) | `ztreamerd` |
| `lightwalletd` | Go 라이트 클라이언트 서버([경량 지갑 노드](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rust 라이트 클라이언트 서버 | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashd의 지갑을 대체하는 RPC 지갑 | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402 및 MPP 결제 지원 서비스 | 불안정 스냅샷(2026년 7월 21일) | `zpay-runtime`, `zspend-runtime` |

zcashd 패키지는 없습니다. zcashd는 폐기되었습니다([풀 노드](/zcash-tech/full-nodes) 참고).

## 설치하지 않고 바이너리 실행하기

Nix가 설치되어 있고 flakes가 활성화되어 있다면, 저장소에서 패키지를 바로 실행할 수 있습니다.

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## NixOS에서 노드 실행하기

flake를 입력으로 추가하고 시스템 flake에서 해당 모듈을 가져오세요.

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

localhost에서 RPC를 제공하는 Zebra Mainnet 노드입니다.

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

이 설정은 상태를 `/var/lib/zebra-mainnet`에 저장하는 `zebra-mainnet` 유닛을 만듭니다. `settings`는 노드 전용 TOML 파일로 작성되므로 [Zebra 책](https://zebra.zfnd.org)의 모든 옵션을 사용할 수 있습니다. Zakura도 `services.zcash.zakura.<name>`에서 같은 방식으로 작동합니다. Testnet 노드를 옆에 추가하려면 `settings.network.network = "Testnet"`와 다른 RPC 포트를 사용해 두 번째 인스턴스를 추가하세요.

`sudo systemctl status zebra-mainnet`와 `journalctl -u zebra-mainnet -f`에서 현재 상태를 확인할 수 있습니다.

## 라이트 지갑용 인덱서 추가하기

노드만으로는 라이트 지갑에 서비스를 제공할 수 없습니다([경량 지갑 노드](/zcash-tech/lightwallet-nodes) 참고). 위의 노드에 Zaino를 연결할 수 있습니다.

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

`node`를 설정하면 Zaino 유닛은 노드의 RPC가 응답할 때 시작하고, 노드가 다시 시작되면 재시작하며, systemd가 자격 증명으로 전달하는 노드의 RPC 쿠키를 사용해 인증합니다. lightwalletd와 lightwalletd-rs에도 각자의 모듈이 있습니다(`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). TLS 인증서와 키가 없으면 빌드되지 않습니다(`tls.certFile`, `tls.keyFile`). `insecureNoTLS` 스위치도 있지만, 자체 문서에서는 지갑이 viewing key 조회 패턴을 해당 연결로 전송한다고 경고합니다. 따라서 같은 호스트에서 TLS를 종료하는 리버스 프록시 뒤에서만 사용하거나 테스트에서만 사용하세요.

전체 옵션 목록은 [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)에 있습니다.

## 알아두면 좋은 옵션

* **`services.zcash.binaryCache.enable`**는 `cypherpunktech.cachix.org`를 대체 저장소로 추가합니다. 이 옵션이 없으면 Zebra만 컴파일하는 데도 30분 이상 걸릴 수 있습니다. Nix가 신뢰하지 않는 사용자는 flake 자체의 `nixConfig`가 무시되므로, 모듈은 `nix.settings`를 통해 저장소를 추가합니다. 기본값은 꺼짐이므로, 모듈을 가져와도 신뢰 루트가 자동으로 추가되지 않습니다.
* **`zakura.<name>.snapshot.enable`**는 제네시스부터 동기화하는 대신 공개된 체인 상태 스냅샷을 복원합니다. 이렇게 복원한 노드는 스냅샷에 포함된 이력에 대해 게시자를 신뢰합니다. 네트워크에서 동기화하는 노드는 해당 이력을 직접 확인합니다. 다운로드 파일은 압축을 풀기 전 상태 디렉터리 옆에 저장되므로, 한 번은 두 파일 모두를 위한 디스크 공간이 필요합니다.
* **`zakura.<name>.watchdog.enable`**는 실행 중인 노드가 체인을 더 이상 따라가지 못할 때 노드를 재시작합니다. `/ready` 상태 확인 엔드포인트를 폴링하므로 `settings.health.listen_addr`를 설정해야 합니다. 노드가 한 번 준비 상태가 된 뒤에만 작동하므로, 제네시스부터 동기화 중인 노드가 반복해서 재시작되지는 않습니다. `watchdog.stallAfter`(기본값 1800초)는 `/ready`가 얼마 동안 실패해야 하는지 설정합니다.
* Zallet 모듈을 빌드하려면 `services.zcash.zallet.acceptBetaRisk`를 `true`으로 설정해야 합니다. Zallet는 spending key를 보관하는 베타 소프트웨어이며, 업스트림은 상당한 자금을 넣어 사용하지 말라고 권고합니다.
* **`user`**: 기본적으로 각 인스턴스는 systemd `DynamicUser`로 실행됩니다. 다른 서비스가 인스턴스 파일을 읽어야 하는 경우에만 고정 사용자를 설정하세요.
* 쿠키 인증을 끈 상태에서 RPC가 루프백이 아닌 주소를 수신하면, 빌드 과정에서 RPC가 인증 없이 네트워크에 노출된다는 경고가 표시됩니다.

## 보안 강화 적용 범위

모든 서비스에는 한 곳에 작성된 공통 보안 강화 설정([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix))이 적용되며, 각 줄에 설명이 달려 있습니다. 요약하면 서비스는 자체 상태 디렉터리에만 쓸 수 있고, `/home`와 `/root`는 보이지 않으며, 기능 없이 시작해 추가 기능을 얻을 수 없습니다. 커널 조정 항목, 모듈, 로그에는 접근할 수 없고 IPv4 및 IPv6 소켓만 열 수 있습니다. CI에서는 각 모듈을 VM 테스트로 부팅하기도 합니다.

## 무엇을 신뢰하게 되는가

프로젝트의 [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)는 이 점을 상당히 솔직하게 설명하므로, 이 프로젝트로 노드를 실행하기 전에 읽어볼 만합니다.

* **고정은 했지만 감사는 하지 않았습니다.** 각 패키지에는 태그나 커밋, 소스 트리의 해시, 벤더링된 종속 항목의 해시가 고정됩니다. 따라서 태그가 이동하거나 tarball이 바뀌면 다른 것을 빌드하는 대신 빌드가 실패합니다. 패키징 과정에서 업스트림 코드를 검토하지는 않습니다.
* **서명된 업스트림 태그가 있는 경우 확인합니다.** 현재 해당하는 것은 Zinder와 lightwalletd-rs입니다. 다른 업스트림은 바이너리에 서명하거나 아무것도 서명하지 않습니다. 따라서 이들에 대한 고정은 소스가 고정된 뒤 바뀌지 않았음을 증명할 뿐, 관리자가 제공한 소스임을 증명하지는 않습니다.
* **알려진 취약점이 있는 종속 항목은 수정하지 않고 목록에 기록합니다.** 매일 실행되는 `cargo-audit`와 `govulncheck`에서 각 업스트림의 자체 잠금 파일에 포함된 보안 권고를 보고합니다. 사유와 검토 날짜가 기재된 수용 항목은 [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)에 있습니다.
* **업스트림 테스트 모음은 실행하지 않습니다**(실시간 피어와 체인 상태가 필요하기 때문입니다). 각 바이너리를 한 번 실행하고 각 모듈을 VM에서 부팅합니다.
* **바이너리 캐시는 CI가 빌드한 항목을 제공합니다.** `main`에 푸시할 때 CI만 캐시에 기록할 수 있으며, 풀 리퀘스트와 포크는 기록할 수 없습니다. 캐시된 바이너리가 스모크 테스트를 통과했다고 단정할 수는 없습니다. 캐시를 신뢰하지 않고 확인하려면 로컬에서 다시 빌드한 뒤(`nix build --rebuild`) 비교하세요.
* **취약점 보고처.** 패키징 문제는 zcash.nix 저장소의 보안 권고로 보고하세요. Zebra, Zallet, Zaino 또는 다른 패키지 프로젝트의 취약점은 zcash.nix가 아니라 해당 업스트림에 보고하세요.

## 자주 하는 실수

* **`nixConfig`가 캐시를 활성화한다고 생각하기.** 신뢰되지 않은 Nix 사용자의 경우 `--accept-flake-config`가 무시되며, 처음 나타나는 징후는 아주 긴 컴파일 시간입니다. 대신 `services.zcash.binaryCache.enable`(또는 직접 운영하는 `nix.settings`)을 사용하세요.
* **노드만 실행하고 라이트 지갑이 연결될 것으로 기대하기.** 옆에 Zaino, Zinder의 lightwalletd 어댑터 또는 lightwalletd를 추가하세요.
* **연결 문제를 해결하려고 RPC를 외부에 공개하기.** RPC는 `127.0.0.1`에 두고, `node`를 설정해 같은 호스트에서 인덱서를 실행하세요. `openFirewall`는 RPC 포트를 의도적으로 열지 않습니다.
* **상태 확인 주소 없이 감시 기능 켜기.** `settings.health.listen_addr`를 설정할 때까지 모듈이 오류와 함께 중단됩니다.
* **고정 버전을 권장 버전으로 여기기.** Zinder는 알파 버전이고, Zallet은 베타 버전이며, Ztreamer는 아직 릴리스되지 않은 스냅샷입니다. 버전을 고정하면 재현할 수 있지만 안정성이 보장되지는 않습니다.

## 관련 페이지

* [풀 노드](/zcash-tech/full-nodes) - 풀 노드의 역할과 존재하는 구현
* [강화된 Zebra 풀 노드](/guides/hardened-zebrad) - Ubuntu에서 직접 설정하는 같은 종류의 systemd 샌드박스
* [Zakura 노드](/zcash-tech/zakura-node) - Zebra에서 포크한 두 번째 노드 구현
* [Zaino](/zcash-tech/zaino) 및 [Zinder](/zcash-tech/zinder) - zcash.nix에서 노드 옆에 실행할 수 있는 인덱서
* [경량 지갑 노드](/zcash-tech/lightwallet-nodes) - 라이트 지갑이 질의하는 서버
* [마이그레이션 가이드: zcashd에서 zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)으로 - 폐기된 zcashd에서 이전하기

## 더 알아보기

* [GitHub](https://github.com/cypherpunktech/zcash.nix)의 zcash.nix - README, CONTRIBUTING, SECURITY
* [모든 NixOS 옵션](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS 매뉴얼: flakes와 모듈](https://nixos.org/manual/nixos/stable/)
