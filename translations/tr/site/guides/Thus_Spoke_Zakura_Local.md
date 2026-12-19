<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Thus Spoke Zakura (THS) — Yerel Regtest Geliştirme

Thus Spoke Zakura (`ths`), Zakura, lightwalletd ve cüzdan destekli bir gösterge paneli çalıştıran, geçici bir Zcash **Regtest** ortamıdır. Kendi makinenizde cüzdanları, uygulamaları ve protokol davranışını (NU7 dahil) test etmenin en hızlı yoludur.

**v0.5.0** (25 Kasım 2026), yerel çalışma ortamını varsayılan yapar ve esnek madencilik kontrolleri, yapılandırılabilir bir NU7 etkinleştirme yüksekliği, yeni CLI araçları ve Node.js test entegrasyonu ekler.

> **Uyarı**: Yalnızca Regtest içindir. Test coinlerinin değeri yoktur ve geliştirme anahtarları herkese açıktır. Bu ortamın oluşturduğu bir adrese asla gerçek fon göndermeyin.

---

## Hızlı başlangıç

glibc 2.35+ (Intel veya ARM) ile macOS 12+ ya da Linux üzerinde:

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

Başlangıç birkaç dakika sürebilir. `ths` örneğin hazır olduğunu bildirdiğinde gösterge panelini açar. Kullanırken terminali açık tutun.

Hesap 1, 5 Ironwood ZEC ile başlar. Diğer hesaplara fon aktarmak ve ödeme göndermek için gösterge panelini veya CLI’yi kullanın.

---

## Madencilik kontrolleri

v0.5.0, blok üretimini kontrol etmek için çeşitli yollar ekler:

| Mod | Komut | Kullanım alanı |
|------|---------|----------|
| Manuel | Varsayılan veya `--no-auto-mine` | Blokların ne zaman üretileceğini hassas biçimde kontrol etme |
| Sabit aralık | `ths start --block-time <SECONDS>` | Düzenli blok sürelerini taklit etme |
| Mempool tetiklemeli | `ths start --mine-on-mempool` | Bir işlem görünür görünmez madencilik yapma |
| Otomatik madenciliği devre dışı bırak | `--no-auto-mine` | Tam manuel kontrol |

10 saniyelik blok aralığı için örnek:

```bash
ths start --block-time 10
```

---

## Yapılandırılabilir NU7 etkinleştirmesi

NU7 özelliğinin etkinleşeceği blok yüksekliğini seçebilirsiniz:

```bash
ths start --nu7-height 100
```

Seçilen yükseklik, gösterge panelinin Ağ sayfasında gösterilir. Bu, özel bir Zincir üzerinde NU7 etkinleştirmesinden önceki ve sonraki cüzdan ve protokol davranışını test etmek için kullanışlıdır.

---

## RPC sorgulama

Zakura düğümünü doğrudan sorgulayın:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (veya `--env`), çalışan örneğin yerel API, Zakura RPC ve lightwalletd adreslerini yazdırır.

---

## Diğer kullanışlı CLI komutları

- `ths completions` — kabuk otomatik tamamlama komutları oluşturur
- `ths wallet send --to-address <ADDRESS>` — harici bir adrese gönderir
- `ths wallet quote` — ödeme teklifi alır
- `ths reorg --depth 3` / `ths rollback --depth 3` — Zincir yeniden düzenlemelerini test eder

---

## Node.js testi

`@zcashlabs/thsjs` paketi (kaynaktan edinilebilir), Node.js testlerinden yalıtılmış THS ağlarını başlatıp durdurmanızı sağlar. Temiz bir Regtest Zinciri gerektiren otomatik entegrasyon testleri için kullanışlıdır.

Kullanım ayrıntıları için depoya bakın: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Docker alternatifi

v0.5.0’da yerel çalışma ortamı varsayılandır. Bunun yerine Docker kullanmak için:

```bash
ths start --docker
```

---

## İlgili

- [Zakura Düğümü](/zcash-tech/zakura-node)
- [Thus Spoke Zakura, Akash](/guides/thus-spoke-zakura-akash) üzerinde (bulut dağıtımı)
- [Zcash Düğüm RPC’si ve indeksleme](/guides/zcash-node-rpc-and-indexing)
- Resmî kitap ve belgeler: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Web sitesi: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
