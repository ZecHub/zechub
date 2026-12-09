# Arti：Rust 中的 Tor 客户端

Arti 是 Tor Project 对 Rust 中 Tor 客户端的重写。它采用模块化设计，可嵌入且已达到生产就绪状态，使用与 C 实现相同的匿名协议，并由该语言提供内存安全保障。

> **状态。** 根据 [Tor Project 公告](https://blog.torproject.org/arti_2_6_0_released/)，最新版本是 Arti 2.6.0（2026 年 9 月 1 日）。拥塞控制和 Counter Galois Onion 加密现在始终启用。将 Arti 作为**中继**运行仍在开发中，因此目前它只能作为客户端使用。**没有官方预编译二进制文件**：你需要像下面这样从源代码构建。

## 安装并将 Arti 作为 SOCKS 代理运行

<PointList>

<PointItem n="1" title="Install Rust">

从 [Rust 网站](https://www.rust-lang.org/) 安装可用的 Rust 工具链（在 Windows 上，使用 [rustup](https://rustup.rs/) 和 Visual Studio Build Tools），然后检查是否安装成功：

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

二进制文件会生成在 `target/release/arti`。

</PointItem>

<PointItem n="4" title="Start the SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

这会在 9150 端口上将 Arti 启动为 SOCKS5 代理。Tor Browser 使用的也是这个端口。

</PointItem>

<PointItem n="5" title="Point your applications at it">

在浏览器或其他应用的代理设置中，将 SOCKS5 代理设为 `localhost:9150`。之后，该应用的流量就会经由 Tor 网络传输。

</PointItem>

</PointList>

## 工作原理

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

应用通过 SOCKS5 与 Arti 通信，而 Arti 与 Tor 网络通信，因此你的流量在传出时会被匿名化。

## 参与贡献

代码位于 [Arti GitLab 仓库](https://gitlab.torproject.org/tpo/core/arti)。代码库仍在不断变化，随着功能陆续加入，预计会进行重构。

1. 在 GitLab 上 fork 该仓库（你需要有一个账户）。
2. 将你的 fork 添加为远程仓库，并将 `_name_` 替换为你的 GitLab 用户名：

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. 在 `https://gitlab.torproject.org/_name_/arti/-/merge_requests` 上从你的 fork 发起合并请求。

在审查期间，请添加新的提交，而不要进行变基和压缩；如有需要，可使用 `fixup!` 或 `squash!` 提交，以便之后自动压缩。
