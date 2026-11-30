<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 서비스 실행하기 (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)는 [Cypherpunk](https://cypherpunk.com/)에서 MIT 라이선스로 공개한 Zcash 노드 스택용 Nix 패키지와 NixOS 모듈 모음입니다. 모든 패키지는 고정된 업스트림 태그 또는 커밋에서 빌드되며, 모든 서비스는 샌드박스가 적용된 systemd 유닛으로 실행됩니다. NixOS에서는 풀 노드와 인덱서를 몇 줄의 설정만으로 함께 실행할 수 있으므로, 직접 빌드하고 사용자 계정을 만들고 서비스 파일을 작성할 필요가 없습니다.

## 요약

* 하나의 플ake로 `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer, zpay를 사용할 수 있습니다. 모두 `x86_64-linux`, `aarch64-linux`, `aarch64-darwin`용으로 고정된 소스에서 빌드됩니다.
* NixOS에서 `services.zcash.<service>.<name>`는 인스턴스 하나를 선언합니다. 각 인스턴스에는 자체 systemd 유닛 `<service>-<name>`, 상태 디렉터리 `/var/lib/<service>-<name>`, 사용자 계정이 있습니다. 메인넷과 테스트넷 노드를 나란히 실행할 수 있습니다.
* 각 서비스에 [강화된 Zebra 풀 노드](/guides/hardened-zebrad) 가이드와 같은 유형의 systemd 샌드박싱이 적용됩니다. RPC는 쿠키 인증을 사용해 로컬호스트에서만 열리고, `openFirewall`는 피어 투 피어 포트만 엽니다.
* 같은 호스트에서 노드 뒤에 인덱서를 실행할 수 있습니다. 노드의 RPC가 응답한 뒤 인덱서가 시작되며, systemd를 통해 노드의 쿠키를 읽습니다. 따라서 두 서비스는 서로 다른 사용자로 실행됩니다.
* 선택 사항인 바이너리 캐시를 사용하면 컴파일 시간을 크게 줄일 수 있습니다. 이 캐시를 사용한다는 것은 프로젝트의 CI를 신뢰한다는 뜻입니다. 사용하지 않으면 모든 항목이 소스에서 빌드됩니다.

## 패키지 구성

2026년 11월 18일 기준으로 `main`에 고정된 버전입니다. 업스트림에서 새 버전이 나오면 프로젝트도 버전을 올립니다(11월 17일에만 Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4가 공개됨). 현재 고정 버전은 [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)에서 확인하세요.

| 패키지 | 설명 | 고정 버전 | 바이너리 |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) 풀 노드 | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Zcash Foundation의 [Zebra](/zcash-tech/zebra-full-node) 노드 | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labs의 인덱서 및 라이트 지갑 서버([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundation의 알파 버전 인덱서([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | 내장 Zakura 노드를 포함한 라이트 지갑 서버 | 불안정 스냅샷(2026년 11월 17일) | `ztreamerd` |
| `lightwalletd` | Go 라이트 클라이언트 서버([라이트월렛 노드](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rust 라이트 클라이언트 서버 | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashd의 지갑을 대체하는 RPC 지갑 | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402 및 MPP 결제 지원 서비스 | 불안정 스냅샷(2026년 7월 21일) | `zpay-runtime`, `zspend-runtime` |

zcashd 패키지는 없습니다. zcashd는 지원이 종료되었습니다([풀 노드](/zcash-tech/full-nodes) 참조).

## 설치 없이 바이너리 실행하기

Nix가 설치되어 있다면(flakes 활성화), 저장소에서 바로 패키지를 실행할 수 있습니다.

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## NixOS에서 노드 실행하기

시스템 플레이크에 입력으로 플레이크를 추가하고 해당 모듈을 가져오세요.

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

RPC가 로컬호스트에서만 열리는 Zebra 메인넷 노드 설정입니다.

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

이 설정은 `zebra-mainnet` 유닛을 만들고, 상태를 `/var/lib/zebra-mainnet`에 저장합니다. `settings`는 노드 전용 TOML 파일로 기록되므로 [Zebra 책](https://zebra.zfnd.org)에 나온 모든 옵션을 사용할 수 있습니다. Zakura도 `services.zcash.zakura.<name>`에서 같은 방식으로 설정합니다. 옆에 테스트넷 노드를 추가하려면 `settings.network.network = "Testnet"`를 사용하고 RPC 포트는 다르게 지정해 인스턴스를 하나 더 추가하세요.

`sudo systemctl status zebra-mainnet`와 `journalctl -u zebra-mainnet -f`에서 노드의 작동 상태를 확인할 수 있습니다.

## 라이트 지갑용 인덱서 추가하기

노드만으로는 라이트 지갑을 지원하지 않습니다([라이트월렛 노드](/zcash-tech/lightwallet-nodes) 참조). 위에서 설정한 노드에 Zaino를 연결할 수 있습니다.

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

`node`를 설정하면 Zaino 유닛은 노드의 RPC가 응답한 뒤 시작하고, 노드가 재시작되면 함께 재시작합니다. 또한 systemd가 자격 증명으로 전달하는 노드의 RPC 쿠키를 사용해 인증합니다. lightwalletd와 lightwalletd-rs에는 자체 모듈(`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`)이 있습니다. TLS 인증서와 키가 없으면 빌드되지 않습니다(`tls.certFile`, `tls.keyFile`). `insecureNoTLS` 스위치도 있지만, 자체 문서에서는 지갑이 이 연결을 통해 viewing key 조회 패턴을 보낸다고 경고합니다. 따라서 같은 호스트의 TLS 종료 리버스 프록시 뒤에서만 사용하거나 테스트 용도로만 사용하세요.

전체 옵션 목록은 [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)에서 확인할 수 있습니다.

## 알아둘 만한 옵션

* **`services.zcash.binaryCache.enable`**를 설정하면 `cypherpunktech.cachix.org`가 대체재로 추가됩니다. 이 옵션이 없으면 Zebra만 빌드하는 데 30분 이상 걸릴 수 있습니다. Nix가 신뢰하지 않는 사용자는 플레이크 자체의 `nixConfig`가 조용히 무시되므로, 모듈은 `nix.settings`를 통해 캐시를 추가합니다. 기본값은 꺼짐이므로 모듈을 가져와도 신뢰 루트가 자동으로 추가되지는 않습니다.
* **`zakura.<name>.snapshot.enable`**는 제네시스부터 동기화하는 대신 공개된 체인 상태 스냅샷을 복원합니다. 이렇게 복원한 노드는 스냅샷에 포함된 기록에 대해 스냅샷 게시자를 신뢰합니다. 네트워크에서 동기화하는 노드는 해당 기록을 직접 확인합니다. 다운로드 파일은 압축을 풀기 전까지 상태 디렉터리 옆에 보관되므로, 한 번은 두 파일 모두 저장할 공간이 필요합니다.
* **`zakura.<name>.watchdog.enable`**는 실행 중이지만 체인 동기화를 멈춘 노드를 재시작합니다. `/ready` 상태 확인 엔드포인트를 주기적으로 조회하므로 `settings.health.listen_addr`를 설정해야 합니다. 노드가 한 번 준비 완료 상태가 된 뒤에만 작동하므로 제네시스부터 동기화하는 노드를 반복해서 재시작하지 않습니다. `watchdog.stallAfter`(기본값 1,800초)은 `/ready`가 실패해야 하는 시간을 정합니다.
* Zallet 모듈을 빌드하려면 **`services.zcash.zallet.acceptBetaRisk`**를 `true`으로 설정해야 합니다. Zallet는 spending key를 보관하는 베타 소프트웨어이며, 업스트림은 상당한 금액을 보관하는 용도로 사용하지 말라고 권고합니다.
* **`user`**: 기본적으로 각 인스턴스는 systemd `DynamicUser`로 실행됩니다. 다른 서비스가 해당 인스턴스의 파일을 읽어야 할 때만 고정 사용자를 지정하세요.
* 쿠키 인증을 끈 상태에서 RPC가 루프백이 아닌 주소를 수신하도록 설정하면, RPC가 인증되지 않은 채 네트워크에서 접근 가능하다는 경고가 빌드 중에 표시됩니다.

## 보안 강화 범위

모든 서비스에는 공통 보안 강화 블록([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix))이 적용되며, 각 줄에 설명 주석이 있습니다. 간단히 말해 서비스는 자체 상태 디렉터리에만 쓸 수 있고, `/home`와 `/root`는 보이지 않습니다. 권한 없이 시작하며 권한을 추가로 얻을 수도 없습니다. 커널 설정값, 모듈, 로그에 접근할 수 없고 IPv4 및 IPv6 소켓만 열 수 있습니다. CI에서는 각 모듈을 가상 머신 테스트에서도 부팅합니다.

## 신뢰해야 하는 대상

프로젝트의 [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)는 이 점을 매우 솔직하게 설명하므로, 이 프로젝트에서 노드를 실행하기 전에 읽어보는 것이 좋습니다.

* **감사된 것이 아니라 버전을 고정합니다.** 각 패키지는 태그 또는 커밋과 소스 트리의 해시, 벤더 종속성의 해시를 고정합니다. 따라서 태그가 다른 곳을 가리키도록 바뀌거나 tarball이 변경되면 다른 소스가 빌드되는 대신 빌드가 실패합니다. 이 패키징은 업스트림 코드를 검토하지 않습니다.
* **서명된 업스트림 태그가 있는 경우 확인합니다.** 현재 해당하는 것은 Zinder와 lightwalletd-rs입니다. 다른 업스트림은 바이너리에 서명하거나 서명하지 않으므로, 버전 고정으로 확인할 수 있는 것은 고정 후 소스가 바뀌지 않았다는 점뿐이며 관리자가 제공한 소스라는 점까지 확인되지는 않습니다.
* **취약한 것으로 알려진 종속성은 목록에 기록하지만 패치하지 않습니다.** 매일 실행되는 `cargo-audit` 및 `govulncheck` 작업은 각 업스트림의 잠금 파일에 있는 보안 권고를 보고합니다. 허용된 항목과 그 사유 및 검토 날짜는 [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)에서 확인할 수 있습니다.
* **업스트림 테스트 스위트는 실행하지 않습니다**(실시간 피어와 체인 상태가 필요하기 때문입니다). 각 바이너리는 한 번씩 실행하고, 각 모듈은 가상 머신에서 부팅합니다.
* **바이너리 캐시는 CI가 빌드한 결과를 제공합니다.** `main`에 푸시가 발생했을 때 CI만 캐시에 쓸 수 있습니다. 풀 리퀘스트와 포크는 쓸 수 없습니다. 캐시된 바이너리가 스모크 테스트를 통과했으리라는 보장은 없습니다. 캐시를 신뢰하지 않고 바이너리를 확인하려면 로컬에서 다시 빌드(`nix build --rebuild`)한 뒤 비교하세요.
* **취약점 신고처.** 패키징 문제는 zcash.nix 저장소의 보안 권고로 신고하세요. Zebra, Zallet, Zaino 또는 다른 패키지 프로젝트의 취약점은 zcash.nix가 아니라 해당 업스트림에 신고하세요.

## 흔히 하는 실수

* **`nixConfig`가 캐시를 활성화한다고 생각하기.** 신뢰되지 않은 Nix 사용자의 경우 `--accept-flake-config`는 조용히 무시되며, 처음에는 컴파일이 매우 오래 걸리는 것으로 알게 됩니다. 대신 `services.zcash.binaryCache.enable`(또는 자체 `nix.settings`)를 사용하세요.
* **노드만 실행하면서 라이트 지갑이 연결되기를 기대하기.** Zaino, Zinder의 lightwalletd 어댑터 또는 lightwalletd를 노드와 함께 실행하세요.
* **연결 문제를 해결하려고 RPC를 외부에 공개하기.** RPC는 `127.0.0.1`에서만 열고, 같은 호스트에서 `node`를 설정해 인덱서를 실행하세요. `openFirewall`는 의도적으로 RPC 포트를 열지 않습니다.
* **상태 확인 주소를 설정하지 않고 워치독 켜기.** `settings.health.listen_addr`를 설정할 때까지 모듈은 오류와 함께 중단됩니다.
* **고정 버전을 권장 버전으로 여기기.** Zinder는 알파, Zallet은 베타, Ztreamer는 아직 공개되지 않은 스냅샷입니다. 버전을 고정하면 재현 가능해지지만 안정성이 보장되지는 않습니다.

## 관련 페이지

* [풀 노드](/zcash-tech/full-nodes) - 풀 노드의 역할과 사용할 수 있는 구현
* [강화된 Zebra 풀 노드](/guides/hardened-zebrad) - Ubuntu에서 직접 설정하는, 같은 유형의 systemd 샌드박스
* [Zakura 노드](/zcash-tech/zakura-node) - Zebra에서 포크한 두 번째 노드 구현
* [Zaino](/zcash-tech/zaino) 및 [Zinder](/zcash-tech/zinder) - zcash.nix에서 노드와 함께 실행할 수 있는 인덱서
* [라이트월렛 노드](/zcash-tech/lightwallet-nodes) - 라이트 지갑이 조회하는 서버
* [마이그레이션 가이드: zcashd에서 zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)로 - 지원이 종료된 zcashd에서 이전하기

## 더 알아보기

* [GitHub의 zcash.nix](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING, SECURITY
* [모든 NixOS 옵션](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS 설명서: flakes와 모듈](https://nixos.org/manual/nixos/stable/)
