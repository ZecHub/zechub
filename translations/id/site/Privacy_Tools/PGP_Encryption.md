<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) adalah paket perangkat lunak kriptografi yang menyediakan komunikasi aman melalui saluran yang tidak aman. PGP menggunakan kombinasi enkripsi dan tanda tangan digital untuk memastikan bahwa hanya penerima yang dituju yang dapat membaca pesan dan bahwa pengirim adalah orang yang mereka akui.

> **Ketahui batasannya.** PGP mengenkripsi isi pesan dan lampiran apa pun. PGP tidak menyembunyikan siapa yang berkomunikasi dengan siapa, atau baris subjek, dan tidak menyediakan kerahasiaan ke depan: siapa pun yang nantinya mendapatkan kunci privatmu dapat membaca pesan lama yang tersimpan di disk. Untuk obrolan langsung, lihat [Secure Messengers](/privacy-tools/secure-messengers).

## Alat

| Alat | Platform | Catatan |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | Implementasi referensi gratis dan bersumber terbuka. Di Windows, perangkat ini disertakan bersama [Gpg4win](https://www.gpg4win.org/), sedangkan di macOS disertakan bersama [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | Dukungan OpenPGP sudah tersedia sejak versi 78, jadi tidak diperlukan perangkat lunak tambahan. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Add-on browser gratis dan bersumber terbuka yang menambahkan PGP ke layanan webmail seperti Gmail. |

Pilihan lainnya tercantum di [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Buat kunci kamu

PGP menggunakan sepasang kunci: **kunci publik** yang kamu bagikan dan **kunci privat** yang kamu rahasiakan.

<PointList>

<PointItem n="1" title="Open your PGP software">

Gunakan salah satu alat di atas.

</PointItem>

<PointItem n="2" title="Create a new key">

Klik **Generate Key**, lalu masukkan nama dan alamat emailmu.

</PointItem>

<PointItem n="3" title="Choose the key type">

Terima pengaturan modern bawaan (Curve25519) jika perangkat lunakmu menawarkannya. Jika memilih RSA, gunakan setidaknya 3072 bit; 4096 bit adalah pilihan umum. Kunci yang lebih panjang lebih kuat, tetapi hanya sampai batas tertentu.

</PointItem>

<PointItem n="4" title="Protect it with a passphrase">

Klik **Generate**. Frasa sandi yang kamu tetapkan akan mengenkripsi kunci privatmu di disk, jadi buatlah yang panjang dan unik.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Gunakan PGP untuk email

Untuk menulis kepada seseorang, kamu memerlukan **kunci publik** mereka. Alat PGP milikmu menggunakannya untuk mengenkripsi pesan, dan hasilnya tidak dapat dibaca oleh siapa pun yang tidak memiliki **kunci privat** penerima. Penerima mendekripsinya dengan kunci privat mereka sendiri.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Enkripsi email

1. Buka perangkat lunak PGP dan email yang ingin kamu enkripsi.
2. Pilih kunci publik penerima.
3. Klik **Encrypt**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Dekripsi email

1. Buka perangkat lunak PGP dan email terenkripsi.
2. Klik **Decrypt**.
3. Masukkan frasa sandimu. Kunci privatmu tetap tersimpan di keyring; kamu tidak perlu menempelkannya di mana pun.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Praktik terbaik

- **Jaga keamanan kunci privatmu.** Kunci ini adalah bagian terpenting dari pasangan tersebut. Siapa pun yang mendapatkannya dapat membaca semua pesan yang dienkripsi dengan kunci publikmu.
- **Lindungi kunci dengan frasa sandi yang kuat.** Frasa sandi mencegah orang yang menyalin file kuncimu menggunakannya.
- **Bagikan kunci publikmu kepada orang yang kamu percaya**, secara langsung atau melalui keyserver PGP, dan periksa sidik jarinya bersama pemiliknya melalui saluran lain sebelum mengandalkannya.
- **Buat sertifikat pencabutan** saat membuat kunci dan simpan secara luring, agar kamu dapat menonaktifkan kunci jika hilang atau dicuri.
- **Perbarui perangkat lunakmu.** Pembaruan memperbaiki bug dan masalah keamanan.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Di mana PGP digunakan di Zcash

PGP juga digunakan untuk menandatangani beberapa rilis perangkat lunak Zcash. [panduan verifikasi](/guides/verifying-zcash-releases) menjelaskan cara memeriksa tanda tangan GPG sebelum menjalankan unduhan.
