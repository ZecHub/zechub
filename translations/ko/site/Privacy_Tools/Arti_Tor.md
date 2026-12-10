# Arti: Rust의 Tor 클라이언트

Arti는 Tor Project에서 Rust용 Tor 클라이언트를 다시 작성한 것입니다. 모듈식으로 구성되어 다른 프로그램에 포함할 수 있고 실제 서비스에 바로 사용할 수 있도록 설계되었습니다. C 구현과 동일한 익명성 프로토콜을 제공하며, 언어 차원의 메모리 안전성도 갖추고 있습니다.

> **상태.** [Tor Project의 발표](https://blog.torproject.org/arti_2_6_0_released/)에 따르면 최신 릴리스는 Arti 2.6.0(2026년 9월 1일)입니다. 혼잡 제어와 Counter Galois Onion 암호화는 이제 항상 활성화됩니다. Arti를 **릴레이**로 실행하는 기능은 아직 개발 중이므로, 현재는 클라이언트로만 사용할 수 있습니다. **공식 사전 빌드 바이너리는 없습니다**. 아래 설명처럼 소스 코드에서 직접 빌드해야 합니다.

## Arti를 SOCKS 프록시로 설치하고 실행하기

<PointList>

<PointItem n="1" title="Rust 설치하기">

[Rust 웹사이트](https://www.rust-lang.org/)에서 정상적으로 작동하는 Rust 도구 모음을 설치합니다(Windows에서는 [rustup](https://rustup.rs/)과 Visual Studio Build Tools를 사용합니다). 그런 다음 설치를 확인합니다.

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Arti 저장소 복제하기">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="바이너리 빌드하기">

```sh
cargo build -p arti --release
```

바이너리는 `target/release/arti`에 생성됩니다.

</PointItem>

<PointItem n="4" title="SOCKS 프록시 시작하기">

```sh
./target/release/arti proxy -p 9150
```

이 명령은 Arti를 포트 9150에서 SOCKS5 프록시로 실행합니다. 이 포트는 Tor Browser에서 사용하는 포트와 같습니다.

</PointItem>

<PointItem n="5" title="애플리케이션에서 프록시 사용하도록 설정하기">

브라우저나 다른 애플리케이션의 프록시 설정에서 SOCKS5 프록시를 `localhost:9150`으로 설정합니다. 그러면 해당 애플리케이션의 트래픽이 Tor 네트워크를 거치게 됩니다.

</PointItem>

</PointList>

## 구성 방식

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

애플리케이션은 SOCKS5를 통해 Arti와 통신하고, Arti는 Tor 네트워크와 통신하므로 외부로 나가는 트래픽이 익명화됩니다.

## 기여하기

코드는 [Arti GitLab 저장소](https://gitlab.torproject.org/tpo/core/arti)에 있습니다. 코드베이스는 아직 계속 바뀌고 있으므로, 기능이 추가되는 동안 리팩터링이 진행될 수 있습니다.

1. GitLab에서 저장소를 포크합니다(계정이 필요합니다).
2. `_name_`을 본인의 GitLab 사용자 이름으로 바꾸어 포크를 원격 저장소로 추가합니다.

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. 포크한 저장소에서 `https://gitlab.torproject.org/_name_/arti/-/merge_requests`로 병합 요청을 엽니다.

검토 중에는 리베이스하고 스쿼시하는 대신 새 커밋을 추가합니다. 나중에 자동으로 스쿼시할 수 있도록 필요한 경우 `fixup!` 또는 `squash!` 커밋을 사용합니다.
