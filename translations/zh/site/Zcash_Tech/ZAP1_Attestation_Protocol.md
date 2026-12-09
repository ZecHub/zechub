# ZAP1 证明协议 [Attestation Protocol]

ZAP1 让应用能够证明某件事已经发生，例如部署、支付[payment]或转账，而无需公开详情。事件会被哈希并写入 Merkle 树，只有树根会写入 Zcash，并放在屏蔽[shielded]备忘录[memo]中。任何持有证明[proof]的人都可以对照链[chain]进行验证。事件数据仍然保密。

> **状态：** ZAP1 是一个开源的第三方项目，并非获认可的 Zcash 标准。其 ZIP 草案 [PR #1243](https://github.com/zcash/zips/pull/1243) 截至2026年11月仍在接受审查。

## 工作原理

1. **注册事件类型 [event types]。** 操作者定义自己关注的事件（部署、支付、转账），并将它们发送到自己的 ZAP1 实例。
2. **对每个事件进行哈希 [hash]。** 每个事件都会成为一个叶子节点，使用域分离的 BLAKE2b-256 进行哈希，然后将叶子节点添加到 Merkle 树中。
3. **锚定根 [anchor the root]。** 达到阈值后，将根编码为 `ZAP1:09` 备忘录 [memo]，并通过屏蔽 [shielded] Orchard 交易 [transaction] 发送。
4. **验证。** 任何拥有叶子哈希值的人都可以沿着从叶子节点到根，再到链上 [on-chain] 锚点的路径进行追溯，而无需信任操作者。

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

每个运营方都运行自己的实例，并使用自己的密钥、树和锚点。运营方之间不会共享任何内容。

## 主要特性

- **与应用无关：** 任何 Zcash 运营方都可以定义自己的事件类型和个性化字符串。
- **保护隐私[privacy]：** 事件负载会先进行哈希，因此只有哈希会写入链上。
- **可独立验证：** 验证证明只需要证明包和链访问权限，无需运营方提供任何内容。
- **迈向 ZIP 302：** 当前的 `ZAP1:09` 备忘录是一种过渡格式。既定目标是，待 ZIP 最终确定后，将该证明注册为 [ZIP 302](https://zips.z.cash/zip-0302) 负载类型。

## 现有内容

| 部分 | 详情 |
|---|---|
| 参考实现 | Rust，采用 MIT 许可 |
| 验证 SDK | 在 crates.io 上发布的 Rust crate，并提供 WASM 构建版本 |
| JavaScript SDK | 已发布到 npm |
| 备忘录解码器 | 可识别 ZAP1、ZIP 302 TVLV、文本、二进制和空备忘录 |
| 一致性测试套件 | 29 项 API 检查和14 项协议检查 |
| 多方锚定 | FROST 用于广播锚点的 2-of-3 门限签名设计 |

截至2026年3月，该项目列出了4个主网锚点，覆盖14个叶子节点。这些数据截至该日期。请查看项目代码库以获取最新数据。

## 资源

- [源代码](https://github.com/Frontier-Compute/zap1)
- [协议规范](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [运营方指南](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [验证 SDK（`zap1-verify`）](https://crates.io/crates/zap1-verify)
- [备忘录解码器（`zcash-memo-decode`）](https://crates.io/crates/zcash-memo-decode)
- [ZIP 草案，PR #1243](https://github.com/zcash/zips/pull/1243)
