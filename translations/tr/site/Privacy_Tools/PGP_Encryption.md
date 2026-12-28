<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP), güvenli olmayan kanallar üzerinden güvenli iletişim sağlayan bir kriptografik yazılım paketidir. PGP, yalnızca hedeflenen alıcının mesajı okuyabilmesini ve gönderenin söylediği kişi olmasını sağlamak için Şifreleme (encryption) ve dijital imzaların birleşimini kullanır.

> **Sınırlarını bilin.** PGP, mesajın gövdesini ve eklerini şifreler. Kimin kime yazdığını veya konu satırını gizlemez ve ileriye dönük gizlilik sağlamaz: Özel anahtarınızı sonradan ele geçiren biri, diske kaydedilmiş eski mesajları okuyabilir. Canlı sohbet için [Güvenli Mesajlaşma Uygulamaları](/privacy-tools/secure-messengers) sayfasına bakın.

## Araçlar

| Araç | Platform | Notlar |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | Ücretsiz, açık kaynaklı referans uygulaması. Windows üzerinde [Gpg4win](https://www.gpg4win.org/) ile, macOS üzerinde ise [GPG Suite](https://gpgtools.org/) ile birlikte gelir. |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | OpenPGP desteği 78. sürümden beri yerleşiktir, bu nedenle ek yazılım gerekmez. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Gmail gibi web posta hizmetlerine PGP ekleyen ücretsiz, açık kaynaklı tarayıcı eklentisi. |

Diğer seçenekler [openpgp.org/software](https://www.openpgp.org/software/) adresinde listelenmiştir.

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Anahtarlarınızı oluşturun

PGP bir anahtar çiftiyle çalışır: Paylaştığınız bir **açık anahtar** ve gizli tuttuğunuz bir **özel anahtar**.

<PointList>

<PointItem n="1" title="PGP yazılımınızı açın">

Yukarıdaki araçlardan birini kullanın.

</PointItem>

<PointItem n="2" title="Yeni bir anahtar oluşturun">

**Generate Key** düğmesine tıklayın ve adınızı ve e-posta adresinizi girin.

</PointItem>

<PointItem n="3" title="Anahtar türünü seçin">

Yazılımınız sunuyorsa modern varsayılanı (Curve25519) kabul edin. RSA'yı seçerseniz en az 3072 bit kullanın; 4096 yaygın bir seçenektir. Daha uzun anahtar daha güçlüdür, ancak bunun da bir sınırı vardır.

</PointItem>

<PointItem n="4" title="Parola ile koruyun">

**Generate** düğmesine tıklayın. Belirlediğiniz parola, özel anahtarınızı diskte şifreler; bu nedenle uzun ve benzersiz bir parola seçin.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## E-posta için PGP kullanın

Birine yazmak için onun **açık anahtarına** ihtiyacınız vardır. PGP aracınız bu anahtarı mesajı şifrelemek için kullanır ve ortaya çıkan mesaj, alıcının **özel anahtarı** olmadan okunamaz. Alıcı, mesajın şifresini kendi özel anahtarıyla çözer.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Bir e-postayı şifreleyin

1. PGP yazılımınızı ve şifrelemek istediğiniz e-postayı açın.
2. Alıcının açık anahtarını seçin.
3. **Encrypt** düğmesine tıklayın.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Bir e-postanın şifresini çözün

1. PGP yazılımınızı ve şifrelenmiş e-postayı açın.
2. **Decrypt** düğmesine tıklayın.
3. Parolanızı girin. Özel anahtarınız anahtarlığınızda kalır; hiçbir yere yapıştırmanız gerekmez.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## En iyi uygulamalar

- **Özel anahtarınızı güvende tutun.** Anahtar çiftinin en önemli parçasıdır. Anahtarı ele geçiren herkes, açık anahtarınıza şifrelenmiş tüm mesajları okuyabilir.
- **Güçlü bir parolayla koruyun.** Anahtar dosyanızı kopyalayan birinin dosyayı kullanmasını parola engeller.
- **Açık anahtarınızı güvendiğiniz kişilerle**, doğrudan veya bir PGP anahtar sunucusu aracılığıyla paylaşın ve güvenmeden önce parmak izini başka bir kanaldan anahtarın sahibiyle doğrulayın.
- **Anahtarı oluşturduğunuzda bir iptal sertifikası oluşturun** ve çevrimdışı saklayın; böylece anahtar kaybolur veya çalınırsa kullanımdan kaldırabilirsiniz.
- **Yazılımınızı güncel tutun.** Güncellemeler hataları ve güvenlik sorunlarını giderir.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## PGP, Zcash içinde nerelerde kullanılır

PGP, bazı Zcash yazılım sürümlerinin imzalanma yöntemidir. [doğrulama kılavuzu](/guides/verifying-zcash-releases), indirdiğiniz dosyayı çalıştırmadan önce bir GPG imzasını nasıl denetleyeceğinizi gösterir.
