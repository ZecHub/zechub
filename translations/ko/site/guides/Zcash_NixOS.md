<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NixOS에서 Zcash 서비스 실행하기(zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)는 Zcash 노드 스택을 위한 Nix 패키지와 NixOS 모듈 모음으로, [Cypherpunk](https://cypherpunk.com/)가 MIT 라이선스로 공개했습니다. 모든 패키지는 고정된 원본 프로젝트의 태그나 커밋에서 빌드되며, 모든 서비스는 격리된 시스템디(systemd) 유닛으로 실행됩니다. NixOS에서는 풀 노드(full node)와 그 옆에서 실행할 인덱서를 수동 빌드, 사용자 계정, 직접 작성한 서비스 파일 대신 몇 줄의 설정으로 구성할 수 있습니다.

## 요약

* 하나의 플래이크(flake)로 `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer, zpay를 사용할 수 있습니다. 이 패키지들은 `x86_64-linux`, `aarch64-linux`, `aarch64-darwin`용으로 고정된 소스에서 빌드됩니다.
* NixOS에서 `services.zcash.<service>.<name>`는 인스턴스 하나를 선언합니다. 각 인스턴스에는 자체 시스템디 유닛 `<service>-<name>`, 상태 디렉터리 `/var/lib/<service>-<name>`, 사용자가 있습니다. 메인넷(Mainnet) 노드와 테스트넷(Testnet) 노드를 나란히 실행할 수 있습니다.
* 유닛에는 [보안 강화 Zebra 풀 노드](/guides/hardened-zebrad) 안내서와 같은 방식의 시스템디 격리 설정이 모든 서비스에 공통으로 적용됩니다. RPC는 쿠키 인증을 사용하며 로컬호스트에서만 수신하고, `openFirewall`는 피어 간 통신 포트만 엽니다.
* 인덱서는 같은 호스트의 노드를 따라갈 수 있습니다. 노드의 RPC가 응답한 뒤 시작하고 시스템디를 통해 노드의 쿠키를 읽으므로, 두 서비스는 서로 다른 사용자 계정을 유지합니다.
* 선택 사항인 바이너리 캐시를 사용하면 컴파일 시간을 몇 시간 절약할 수 있습니다. 캐시를 사용한다는 것은 프로젝트의 CI를 신뢰한다는 뜻입니다. 캐시를 사용하지 않으면 모든 항목을 소스에서 빌드합니다.

## 포함된 패키지

18년 11월 2026일 기준 `main`에 고정된 버전입니다. 프로젝트는 원본 프로젝트의 새 버전이 출시되면 이를 갱신합니다(11월 17일에만 Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4 갱신). 현재 고정된 버전은 [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)에서 확인하세요.

| 패키지 | 설명 | 고정된 버전 | 실행 파일 |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) 풀 노드 | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Zcash Foundation의 [Zebra](/zcash-tech/zebra-full-node) 노드 | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labs의 인덱서 및 라이트 지갑 서버([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundation의 알파 버전 인덱서([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Zakura 노드가 내장된 라이트 지갑 서버 | 미출시 스냅샷(17년 11월 2026일) | `ztreamerd` |
| `lightwalletd` | Go 라이트 클라이언트(light client) 서버([라이트 지갑 노드](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rust 라이트 클라이언트 서버 | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashd의 지갑을 대체하는 RPC 지갑 | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402 및 MPP용 결제 지원 서비스 | 미출시 스냅샷(21년 7월 2026일) | `zpay-runtime`, `zspend-runtime` |

zcashd 패키지는 없습니다. zcashd는 지원이 종료되었습니다([풀 노드](/zcash-tech/full-nodes) 참조).

## 설치하지 않고 실행 파일 사용해 보기

Nix가 설치되어 있고 플래이크가 활성화되어 있다면 저장소에서 바로 모든 패키지를 실행할 수 있습니다.

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## NixOS에서 노드 실행하기

플래이크를 입력 항목으로 추가하고 시스템 플래이크에서 해당 모듈을 가져오세요.

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

RPC가 로컬호스트에서 수신하는 Zebra 메인넷 노드는 다음과 같이 설정합니다.

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

그러면 상태가 `/var/lib/zebra-mainnet`에 저장되는 유닛 `zebra-mainnet`이 생성됩니다. `settings`는 노드 전용 TOML 파일로 작성되므로 [Zebra 안내서](https://zebra.zfnd.org)의 모든 옵션을 여기서 사용할 수 있습니다. Zakura도 `services.zcash.zakura.<name>` 아래에서 같은 방식으로 작동합니다. 테스트넷 노드를 나란히 실행하려면 `settings.network.network = "Testnet"`와 다른 RPC 포트를 사용하는 두 번째 인스턴스를 추가하세요.

`sudo systemctl status zebra-mainnet`와 `journalctl -u zebra-mainnet -f`에서 작동 상태를 확인할 수 있습니다.

## 라이트 지갑용 인덱서 추가하기

노드만으로는 라이트 지갑에 서비스를 제공할 수 없습니다([라이트 지갑 노드](/zcash-tech/lightwallet-nodes) 참조). Zaino가 위 노드를 따라가도록 설정할 수 있습니다.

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

`node`를 설정하면 Zaino 유닛은 노드의 RPC가 응답한 뒤 시작하고, 노드가 다시 시작되면 함께 다시 시작합니다. 인증에는 시스템디가 자격 증명으로 전달하는 노드의 RPC 쿠키를 사용합니다. lightwalletd와 lightwalletd-rs에는 각각 자체 모듈(`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`)이 있습니다. 이 모듈들은 TLS 인증서와 키(`tls.certFile`, `tls.keyFile`)가 없으면 빌드되지 않습니다. `insecureNoTLS` 설정은 제공되지만, 해당 문서에서는 지갑이 그 연결을 통해 viewing key 조회 패턴을 전송한다고 경고합니다. 따라서 같은 호스트에서 TLS 연결을 종료하는 리버스 프록시 뒤에 두거나 테스트할 때만 사용하세요.

전체 옵션 목록은 [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)에 있습니다.

## 알아두면 좋은 옵션

* **`services.zcash.binaryCache.enable`**는 `cypherpunktech.cachix.org`를 대체 바이너리 제공처로 추가합니다. 이를 사용하지 않으면 Zebra 하나를 컴파일하는 데도 매우 오랜 시간이 걸릴 수 있습니다. Nix가 신뢰하지 않는 사용자의 경우 플래이크 자체의 `nixConfig`가 아무 알림 없이 무시되므로, 모듈은 `nix.settings`를 통해 캐시를 추가합니다. 기본값은 꺼짐이므로 모듈을 가져오는 것만으로 신뢰할 공급처가 추가되지는 않습니다.
* **`zakura.<name>.snapshot.enable`**는 처음부터 동기화하는 대신 공개된 체인 상태 스냅샷을 복원합니다. 이렇게 복원한 노드는 스냅샷에 포함된 기록에 대해 게시자를 신뢰합니다. 네트워크에서 동기화하는 노드는 해당 기록을 검증합니다. 압축을 풀기 전에는 다운로드한 파일이 상태 데이터 옆에 놓이므로, 디스크에는 한때 두 파일을 모두 저장할 공간이 필요합니다.
* **`zakura.<name>.watchdog.enable`**는 실행 중이지만 체인을 더 이상 따라가지 않는 노드를 다시 시작합니다. `/ready` 상태 확인 엔드포인트를 주기적으로 조회하므로 `settings.health.listen_addr`를 설정해야 합니다. 또한 노드가 한 번 준비 상태에 도달한 뒤에만 작동하므로 처음부터 동기화하는 노드를 반복해서 다시 시작하지 않습니다. `watchdog.stallAfter`(기본값 1800초)은 `/ready`의 실패가 얼마 동안 지속되어야 하는지 설정합니다.
* **`services.zcash.zallet.acceptBetaRisk`**를 `true`로 설정해야 Zallet 모듈을 빌드할 수 있습니다. Zallet는 spending key를 보관하는 베타 소프트웨어이며, 원본 프로젝트는 큰 금액에 사용하지 말 것을 권고합니다.
* **`user`**: 기본적으로 각 인스턴스는 시스템디 `DynamicUser`로 실행됩니다. 다른 서비스가 해당 인스턴스의 파일을 읽어야 할 때만 고정 사용자를 설정하세요.
* RPC가 로컬호스트 이외의 주소에서 수신하도록 설정하면서 쿠키 인증을 끄면, 인증되지 않은 RPC에 네트워크에서 접근할 수 있다는 빌드 경고가 표시됩니다.

## 보안 강화 범위

모든 서비스는 각 줄을 설명하는 주석이 달린 하나의 보안 강화 설정([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix))을 공유합니다. 요약하면, 서비스는 자체 상태 디렉터리에만 쓸 수 있고 `/home`와 `/root`는 볼 수 없습니다. 서비스는 시스템 권한 없이 시작하며 새 권한도 얻을 수 없습니다. 커널 설정값, 모듈, 로그에는 접근할 수 없고 IPv4 및 IPv6 소켓만 열 수 있습니다. CI에서는 각 모듈을 가상 머신에서도 부팅해 봅니다.

## 신뢰하게 되는 대상

이 프로젝트의 [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)는 이 문제를 매우 분명하게 설명하므로, 여기서 제공하는 노드를 실행하기 전에 읽어볼 만합니다.

* **버전은 고정되지만 감사를 받은 것은 아닙니다.** 각 패키지는 태그나 커밋, 소스 트리의 해시, 함께 제공되는 의존성의 해시를 고정합니다. 따라서 태그가 이동하거나 압축 파일이 바뀌면 다른 내용을 빌드하는 대신 빌드가 실패합니다. 패키징 과정에서 원본 프로젝트의 코드를 검토하지는 않습니다.
* **원본 프로젝트가 서명한 태그가 있으면 확인합니다.** 현재 해당하는 것은 Zinder와 lightwalletd-rs입니다. 다른 원본 프로젝트는 실행 파일에 서명하거나 아무것도 서명하지 않습니다. 따라서 이들에 대해서는 버전 고정으로 고정 이후 소스가 바뀌지 않았다는 사실만 확인할 수 있고, 소스가 유지관리자에게서 왔는지는 확인할 수 없습니다.
* **알려진 취약 의존성은 목록에 기록하며 패치하지 않습니다.** 매일 실행되는 `cargo-audit`와 `govulncheck`는 각 원본 프로젝트의 잠금 파일에 있는 의존성에 관한 보안 권고를 보고합니다. 허용된 항목과 그 사유 및 검토 날짜는 [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)에 있습니다.
* **원본 프로젝트의 테스트 모음은 실행하지 않습니다.** 실제 피어와 체인 상태가 필요하기 때문입니다. 대신 각 실행 파일을 한 번씩 실행하고 각 모듈을 가상 머신에서 부팅합니다.
* **바이너리 캐시는 CI가 빌드한 결과물을 제공합니다.** `main`로 푸시할 때 실행되는 CI만 캐시에 쓸 수 있으며, 풀 리퀘스트와 포크는 쓸 수 없습니다. 캐시된 실행 파일이 반드시 기본 동작 테스트를 통과한 것은 아닙니다. 캐시를 신뢰하지 않고 확인하려면 로컬에서 다시 빌드(`nix build --rebuild`)하여 비교하세요.
* **문제 보고처.** 패키징 문제는 zcash.nix 저장소의 보안 권고로 보고하세요. Zebra, Zallet, Zaino 또는 다른 포함 프로젝트의 취약점은 zcash.nix가 아닌 해당 원본 프로젝트에 보고하세요.

## 흔한 실수

* **`nixConfig`가 캐시를 활성화한다고 생각하는 경우.** 신뢰할 수 없는 Nix 사용자의 경우 `--accept-flake-config`는 아무 알림 없이 무시되며, 처음 나타나는 징후는 매우 긴 컴파일 시간입니다. 대신 `services.zcash.binaryCache.enable`(또는 직접 설정한 `nix.settings`)를 사용하세요.
* **노드만 실행하고 라이트 지갑이 연결될 것으로 기대하는 경우.** 노드 옆에 Zaino, Zinder의 lightwalletd 어댑터 또는 lightwalletd를 추가하세요.
* **연결 문제를 해결하려고 RPC를 외부에 노출하는 경우.** RPC는 `127.0.0.1`에서만 수신하도록 유지하고, `node`를 설정한 인덱서를 같은 호스트에서 실행하세요. `openFirewall`는 의도적으로 RPC 포트를 열지 않습니다.
* **상태 확인 주소 없이 감시 기능을 켜는 경우.** `settings.health.listen_addr`를 설정할 때까지 모듈이 오류와 함께 중단됩니다.
* **고정된 버전을 사용 권장으로 받아들이는 경우.** Zinder는 알파 버전, Zallet는 베타 버전, Ztreamer는 미출시 스냅샷입니다. 버전을 고정하면 같은 결과를 재현할 수 있지만 안정성이 보장되지는 않습니다.

## 관련 문서

* [풀 노드](/zcash-tech/full-nodes) - 풀 노드의 역할과 제공되는 구현
* [보안 강화 Zebra 풀 노드](/guides/hardened-zebrad) - Ubuntu에서 같은 방식의 시스템디 격리를 직접 설정하는 방법
* [Zakura 노드](/zcash-tech/zakura-node) - Zebra에서 분기한 두 번째 노드 구현
* [Zaino](/zcash-tech/zaino) 및 [Zinder](/zcash-tech/zinder) - zcash.nix에서 노드와 함께 실행할 수 있는 인덱서
* [라이트 지갑 노드](/zcash-tech/lightwallet-nodes) - 라이트 지갑이 조회하는 서버
* [이전 안내서: zcashd에서 zebrad/Zallet로](/guides/migration-guide-zcashd-to-zebrad-zallet) - 지원이 종료된 zcashd에서 이전하기

## 더 알아보기

* [GitHub의 zcash.nix](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING, SECURITY
* [모든 NixOS 옵션](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS 설명서: 플래이크와 모듈](https://nixos.org/manual/nixos/stable/)
