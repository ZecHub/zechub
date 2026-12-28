# ZAP1 Tasdik Protokolü (Attestation Protocol)

ZAP1, bir uygulamanın dağıtım, ödeme veya transfer gibi bir olayın gerçekleştiğini, ayrıntıları yayımlamadan kanıtlamasını sağlar. Olaylar bir Merkle ağacında özetlenir ve ağacın yalnızca kök değeri, korumalı bir memo içinde Zcash üzerine yazılır. Kanıtı (proof) elinde bulunduran herkes bunu Zincir’e karşı doğrulayabilir. Olay verileri gizli kalır.

> **Durum:** ZAP1, kabul edilmiş bir Zcash standardı değil, açık kaynaklı ve üçüncü taraflara ait bir projedir. Projenin ZIP taslağı, [PR #1243](https://github.com/zcash/zips/pull/1243), Kasım 2026’da hâlâ incelemeye açıktı.

## Nasıl çalışır

1. **Olay türlerini kaydedin.** Bir operatör, önem verdiği olayları (dağıtımlar, ödemeler, transferler) tanımlar ve bunları kendi ZAP1 örneğine gönderir.
2. **Her olayı özetleyin.** Her olay, etki alanı ayrıştırılmış BLAKE2b-256 kullanılarak özetlenen bir yaprak hâline gelir ve yapraklar bir Merkle ağacına eklenir.
3. **Kök değeri sabitleyin.** Bir eşik değerine ulaşıldığında kök değer, `ZAP1:09` memo olarak kodlanır ve korumalı bir Orchard işleminde gönderilir.
4. **Doğrulayın.** Yaprak özetine sahip olan herkes, operatöre güvenmek zorunda kalmadan yapraktan köke ve oradan zincir üstü sabitlemeye giden yolu izleyebilir.

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

Her operatör kendi anahtarları, ağacı ve sabitlemeleriyle kendi örneğini çalıştırır. Operatörler arasında hiçbir şey paylaşılmaz.

## Temel özellikler

- **Uygulamadan bağımsız:** Herhangi bir Zcash operatörü kendi olay türlerini ve kişiselleştirme dizelerini tanımlayabilir.
- **Gizliliği korur:** Olay yükleri önce özetlenir; böylece Zincir’e yalnızca özetler ulaşır.
- **Bağımsız olarak doğrulanabilir:** Bir kanıtı doğrulamak için kanıt paketi ve Zincir’e erişim yeterlidir; operatörden başka hiçbir şeye ihtiyaç duyulmaz.
- **ZIP 302’e doğru:** Mevcut `ZAP1:09` memo’su geçiş amaçlı bir biçimdir. Belirtilen hedef, ZIP kesinleştiğinde tasdiki [ZIP 302](https://zips.z.cash/zip-0302) veri yükü türü olarak kaydetmektir.

## Mevcut olanlar

| Bileşen | Ayrıntılar |
|---|---|
| Referans uygulaması | Rust, MIT lisanslı |
| Doğrulama SDK’sı | crates.io’da WASM derlemesi de bulunan Rust paketi |
| JavaScript SDK’sı | npm’de yayımlandı |
| Memo çözücü | ZAP1, ZIP 302 TVLV, metin, ikili ve boş memo’ları tanımlar |
| Uygunluk kiti | 29 API denetimi ve 14 protokol denetimi |
| Çok taraflı sabitleme | Sabitlemeleri yayımlamak için FROST 2/3 eşik imzalama tasarımı |

Mart 2026 itibarıyla proje, 14 yaprağı kapsayan 4 ana ağ sabitlemesi listeliyordu. Bu rakamlar o tarihe aittir. Güncel sayılar için proje deposunu kontrol edin.

## Kaynaklar

- [Kaynak kodu](https://github.com/Frontier-Compute/zap1)
- [Protokol belirtimi](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [Operatör kılavuzu](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [Doğrulama SDK’sı (`zap1-verify`)](https://crates.io/crates/zap1-verify)
- [Memo çözücü (`zcash-memo-decode`)](https://crates.io/crates/zcash-memo-decode)
- [ZIP taslağı, PR #1243](https://github.com/zcash/zips/pull/1243)
