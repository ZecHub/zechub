# Arti：Rust 中的 Tor 客户端

Arti 是 Tor Project 对 Rust 中 Tor 客户端的重写版本。它采用模块化设计，可嵌入其他程序并适用于生产环境，使用与 C 实现相同的匿名协议，并具有该语言带来的内存安全性。

> **状态。** 根据 [Tor Project 的公告](https://blog.torproject.org/arti_2_6_0_released/)，最新版本是 Arti 2.6.0（2026 年 9 月 1 日）。拥塞控制和 Counter Galois Onion 加密现已始终启用。将 Arti 作为 **中继** 运行仍在开发中，因此目前它只能作为客户端使用。**没有官方预编译二进制文件**：你需要像下面这样从源代码构建。

## 安装并将 Arti 作为 SOCKS 代理运行

<PointList>

<PointItem n="1" title="安装 Rust">

从 [Rust 网站](https://www.rust-lang.org/) 安装可用的 Rust 工具链（在 Windows 上，使用 [rustup](https://rustup.rs/) 和 Visual Studio Build Tools），然后检查安装情况：

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="克隆 Arti 仓库">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="构建二进制文件">

```sh
cargo build -p arti --release
```

二进制文件将创建在 `target/release/arti`。

</PointItem>

<PointItem n="4" title="启动 SOCKS 代理">

```sh
./target/release/arti proxy -p 9150
```

这会将 Arti 启动为端口 9150 上的 SOCKS5 代理，与 Tor Browser 使用的端口相同。

</PointItem>

<PointItem n="5" title="将应用程序指向该代理">

在浏览器或其他应用程序的代理设置中，将 SOCKS5 代理设为 `localhost:9150`。该应用程序的流量随后会经由 Tor 网络传输。

</PointItem>

</PointList>

## 工作原理

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

应用程序通过 SOCKS5 与 Arti 通信，而 Arti 与 Tor 网络通信，因此你的流量在传出时会被匿名化。

## 参与贡献

代码位于 [Arti GitLab 仓库](https://gitlab.torproject.org/tpo/core/arti)。代码库仍在不断变化，随着功能推出，可能会进行重构。

1. 在 GitLab 上 Fork 该仓库（你需要一个账户）。
2. 将你的 Fork 添加为远程仓库，并将 `_name_` 替换为你的 GitLab 用户名：

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. 在 `https://gitlab.torproject.org/_name_/arti/-/merge_requests` 从你的 Fork 发起合并请求。

评审期间，请添加新的提交，而不是变基并压缩提交；如有需要，可使用 `fixup!` 或 `squash!` 提交，以便之后自动压缩。
