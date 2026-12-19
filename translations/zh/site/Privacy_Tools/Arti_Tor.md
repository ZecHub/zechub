# Arti：Rust中的Tor客户端

Arti是Tor Project 对Rust中的Tor客户端进行重写的版本。它采用与 C 实现相同的匿名协议，并利用该语言的内存安全特性，旨在实现模块化、可嵌入且适用于生产环境。

> **状态。** 根据[Tor Project 公告](https://blog.torproject.org/arti_2_6_0_released/)，最新版本是Arti 2.6.0（2026 年 9 月 1 日）。拥塞控制和计数器伽罗瓦洋葱加密现已始终启用。以**中继**模式运行Arti仍在开发中，因此目前它只能作为客户端使用。**没有官方预编译二进制文件**：你需要像下面这样从源代码构建。

## 安装并将Arti作为 SOCKS 代理运行

<PointList>

<PointItem n="1" title="安装 Rust">

从[Rust网站](https://www.rust-lang.org/)安装可正常工作的Rust工具链（在Windows上，使用[rustup](https://rustup.rs/)和 Visual Studio Build Tools），然后检查是否安装成功：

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

二进制文件会生成在`target/release/arti`。

</PointItem>

<PointItem n="4" title="启动 SOCKS 代理">

```sh
./target/release/arti proxy -p 9150
```

这会将Arti作为 SOCKS5 代理运行在 9150 端口上，该端口与Tor Browser 使用的端口相同。

</PointItem>

<PointItem n="5" title="将应用程序连接到代理">

在浏览器或其他应用程序的代理设置中，将 SOCKS5 代理设为`localhost:9150`。随后，该应用程序的流量会通过Tor网络传输。

</PointItem>

</PointList>

## 工作原理

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

应用程序通过 SOCKS5 与Arti通信，而Arti则与Tor网络通信，因此你的流量在传出时会经过匿名化处理。

## 参与贡献

代码托管在[Arti GitLab仓库](https://gitlab.torproject.org/tpo/core/arti)中。代码库仍在持续变化，随着功能陆续加入，预计会进行重构。

1. 在GitLab上 fork 该仓库（你需要一个账户）。
2. 将你的 fork 添加为远程仓库，并将`_name_`替换为你的GitLab用户名：

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. 在`https://gitlab.torproject.org/_name_/arti/-/merge_requests`上从你的 fork 发起合并请求。

评审期间，请添加新的提交，而不是变基并压缩提交；如有需要，可使用`fixup!`或`squash!`提交，以便之后自动压缩。
