# Arti: Rust의 Tor 클라이언트

Arti은 Tor 프로젝트가 Rust의 Tor 클라이언트를 새로 작성한 버전입니다. 모듈식으로 설계되어 애플리케이션에 포함할 수 있고 실제 서비스 환경에 바로 사용할 수 있으며, C 구현과 동일한 익명성 프로토콜을 사용하고 언어가 제공하는 메모리 안전성도 갖추고 있습니다.

> **상태.** [Tor 프로젝트의 발표](https://blog.torproject.org/arti_2_6_0_released/)에 따르면 최신 릴리스는 Arti 2.6.0(2026년 9월 1일)입니다. 혼잡 제어와 카운터 갈루아 어니언 암호화(Counter Galois Onion encryption)는 이제 항상 활성화됩니다. Arti을 **릴레이(relay, 다른 노드로 트래픽을 전달하는 중계 노드)**로 실행하는 기능은 아직 개발 중이므로, 현재는 클라이언트로만 사용할 수 있습니다. **공식 사전 빌드 바이너리는 없습니다.** 아래와 같이 소스 코드에서 직접 빌드해야 합니다.

## Arti을 SOCKS 프록시로 설치하고 실행하기

<PointList>

<PointItem n="1" title="Install Rust">

[Rust 웹사이트](https://www.rust-lang.org/)에서 작동하는 Rust 도구 모음을 설치하세요(Windows에서는 [rustup](https://rustup.rs/)과 Visual Studio Build Tools를 사용하세요). 그런 다음 다음 명령으로 확인하세요.

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Clone the Arti repository">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Build the binary">

```sh
cargo build -p arti --release
```

바이너리는 `target/release/arti`에 생성됩니다.

</PointItem>

<PointItem n="4" title="Start the SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

이 명령을 실행하면 Arti이 SOCKS5 프록시로 시작되며, 포트는 Tor Browser와 같은 9150번을 사용합니다.

</PointItem>

<PointItem n="5" title="Point your applications at it">

브라우저나 다른 애플리케이션의 프록시 설정에서 SOCKS5 프록시를 `localhost:9150`으로 지정하세요. 그러면 해당 애플리케이션의 트래픽이 Tor 네트워크를 통과합니다.

</PointItem>

</PointList>

## 구성 방식

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

애플리케이션은 SOCKS5를 통해 Arti과 통신하고, Arti은 Tor 네트워크와 통신하므로, 나가는 트래픽은 익명화됩니다.

## 기여하기

코드 저장소는 [Arti GitLab 저장소](https://gitlab.torproject.org/tpo/core/arti)에 있습니다. 코드베이스는 계속 변경되고 있으므로 기능이 추가되는 동안 리팩터링이 진행될 수 있습니다.

1. GitLab에서 저장소를 포크하세요(계정이 필요합니다).
2. `_name_`을 본인의 GitLab 사용자 이름으로 바꿔 포크를 원격 저장소로 추가하세요.

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. `https://gitlab.torproject.org/_name_/arti/-/merge_requests`에서 포크한 저장소로부터 병합 요청(merge request)을 여세요.

검토 중에는 리베이스(rebase)하고 스쿼시(squash)하는 대신 새 커밋을 추가하세요. 나중에 자동으로 스쿼시할 수 있도록 필요한 경우 `fixup!` 또는 `squash!` 커밋을 사용하세요.
