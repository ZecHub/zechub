<a href="https://github.com/zechub/zechub/edit/main/site/guides/Verifying_Zcash_Releases.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Tabbatar da Sakin Zcash

## Taƙaitaccen bayani

- Sauke fayil ɗin binary na Zcash ba ɗaya yake da samun wanda aikin ya wallafa ba. Tabbatarwa ce ke nuna bambancin.
- Checksum yana tabbatar da cewa fayil ɗin ya iso ba tare da lalacewa ba. **Tabbacin dijital (signature)** yana tabbatar da wanda ya samar da shi. Kuna buƙatar duka biyun, kuma checksum shi kaɗai ba ya tabbatar da abu mai yawa.
- Zebra yana wallafa fayil ɗin `SHA256SUMS` tare da tarin **Sigstore** da ke danganta sakin da takamaiman workflow na GitHub Actions, alama da commit — ba a buƙatar sarrafa maɓallai.
- Zallet yana wallafa sa hannun **GPG** da aka ware (`.asc`) tare da bayanan asalin gini na SLSA da kuma SBOM.
- Maɓallin sa hannun Zcash ya sauya a 2026 daga Electric Coin Company zuwa Zcash Open Development Lab (ZODL). Idan kun tabbatar da tsofaffin sakin, kuna buƙatar sabon maɓalli — kuma bayanin miƙa mulki yana da sa hannun maɓallan biyu, don haka za ku iya tabbatar da sauyin kansa.
- `gpg` yana nuna **subkey** ɗin da ya sa wa fayil hannu, ba maɓallin farko da aka ambata a sanarwa ba. Sawun yatsa da ya yi kama da ba daidai ba yawanci subkey ne, ba hari ba.
- Idan tabbatarwa ta gaza, kada ku gudanar da binary ɗin.

*An tabbatar da wannan bisa Zebra `v6.3.0` da Zallet `v0.1.0-beta.2` a 2026-08-18.*

## Dalilin da ya sa wannan ya fi muhimmanci ga Zcash

Fayil ɗin binary na wallet da aka yi wa katsalandan zai iya fitar da maballin kashe kudi ko viewing key. Ba kamar kalmar sirri da aka saci ba, wannan asarar ta dindindin ce: babu juyawa baya, babu mayar da kuɗi, kuma babu teburin tallafi. Mu'amalar kudi masu kariya ta sirri suna kare abin da ke faruwa *a kan chain* — amma ba sa ba da kariya ko kaɗan idan an sauya manhajar da kuke amfani da ita kafin ta iso gare ku.

Wannan na ɗaya daga cikin hanyoyin kai hari kaɗan da sirrin kudi da ƙa'idar ke tabbatarwa ba su da wani amfani a kai. Tabbatarwa ita ce matakin da ke magance wannan.

## Samfurin barazana — abin da tabbatarwa ke ganowa da abin da ba ta ganowa

**Tana ganowa:**

- Madubin da aka yi wa katsalandan ko fayil ɗin da aka sauya, wanda aka kawo daga wani wuri dabam da shafin sakin aikin.
- Swap da aka yi tsakanin kwamfutoci yayin saukewa.
- CDN da aka kutsa ko uwar garken rarrabawa da aka ƙwace.
- Lalacewar bazata yayin jigilar fayil.

**Ba ta ganowa:**

- Mai kula da aikin da ya sa hannu kan lambar cutarwa. Tabbacin dijital zai yi nasarar tabbatarwa; yana tabbatar da asali, ba niyya ba.
- Uwar garken gini da aka kutsa da ke samar da fayil mai sa hannun dijital amma mai cutarwa. Ana amfani da ginannun da za a iya maimaitawa da shaidun asalin gini domin rage wannan haɗari.
- Maɓallin da kuka samo daga tushen da aka kutsa iri ɗaya da na binary ɗin. Idan maharin yana sarrafa fayil ɗin da maɓallin da kuke gwada shi da su, tabbatarwa ba za ta gaya muku komai ba.

Wannan batu na ƙarshe shi ne abin da yawancin jagorori ke tsallakewa. **Inda kuka samo maɓallin yana da muhimmanci kamar gudanar da umarnin.**

---

## Sashe na 1 — Zebra: checksums da Sigstore

Zebra yana wallafa waɗannan fayiloli ga kowane sakin:

| Fayil | Manufa |
|---|---|
| `zebrad-<version>-<arch>.tar.gz` | rumbun binary |
| `zebrad-<version>-<arch>.tar.gz.sha256` | checksum na kowane fayil |
| `SHA256SUMS` | checksums na dukkan tsarin kwamfuta |
| `SHA256SUMS.sigstore.json` | tarin Sigstore mai sa hannu `SHA256SUMS` |

### Mataki na 1 — Saukewa

```bash
BASE=https://github.com/ZcashFoundation/zebra/releases/download/v6.3.0
curl -sLO $BASE/zebrad-6.3.0-x86_64-unknown-linux-gnu.tar.gz
curl -sLO $BASE/SHA256SUMS
curl -sLO $BASE/SHA256SUMS.sigstore.json
```

### Mataki na 2 — Duba checksum

```bash
sha256sum -c --ignore-missing SHA256SUMS
```

Fitowar gaske:

```
zebrad-6.3.0-x86_64-unknown-linux-gnu.tar.gz: OK
```

Ana buƙatar `--ignore-missing` a nan saboda `SHA256SUMS` ya ƙunshi dukkan tsarin kwamfuta, alhali fayil ɗaya kawai kuka sauke. Ba tare da shi ba, `sha256sum` zai nuna rumbun aarch64 da ba ya nan a matsayin gazawa, kuma kuna iya ɗaukar nasara a matsayin gazawa.

Nau'in kowane fayil ma yana aiki:

```bash
sha256sum -c zebrad-6.3.0-x86_64-unknown-linux-gnu.tar.gz.sha256
```

```
zebrad-6.3.0-x86_64-unknown-linux-gnu.tar.gz: OK
```

**Wannan matakin shi kaɗai bai isa ba.** Kun sauke checksum daga wuri ɗaya da binary ɗin. Duk wanda zai iya sauya ɗaya zai iya sauya ɗayan. Checksum yana tabbatar da cewa fayil ɗin bai lalace ba; mataki na gaba yana tabbatar da asalin sa.

### Mataki na 2b — Duba iri ɗaya a kan Windows

PowerShell ba shi da yanayin tabbatarwa na `-c`, don haka za ku kwatanta da hannu:

```powershell
Get-FileHash .\zebrad-6.3.0-x86_64-unknown-linux-gnu.tar.gz -Algorithm SHA256 | Format-List
```

Fitowar gaske:

```
Algorithm : SHA256
Hash      : 86326F5324F4E59CC2008C15F94407CC8D5FEACF75D64942164BB5F08ECA8C5E
Path      : \\wsl$\Ubuntu\home\briefking\verify\zebrad-6.3.0-x86_64-unknown-linux-gnu.tar.gz
```

Kwatanta wannan da sakamakon Linux da aka nuna a baya a wannan shafi:

```
86326f5324f4e59cc2008c15f94407cc8d5feacf75d64942164bb5f08eca8c5e
86326F5324F4E59CC2008C15F94407CC8D5FEACF75D64942164BB5F08ECA8C5E
```

**Darajoji iri ɗaya ne.** Haruffan hex ba sa bambanta da manya ko ƙanana, kuma wannan ce mafi yawan abin da ke sa a yi ƙarar ƙarya a kan Windows.

Ga wasu tarkuna biyu na musamman ga Windows:

- **Babu lambar fita da za a duba.** A kan Linux, `sha256sum -c` yana mayar da 1 idan an samu kuskure, kuma rubutun umarni zai iya aiki bisa hakan. `Get-FileHash` yana buga hash kawai — ku ne za ku kwatanta shi, kuma ku ne za ku iya yin kuskure ta hanyar dubawa a gaggauce.
- **Ba abin dogaro ba ne a karanta haruffan hex 64 da ido.** Ku bar umarnin harsashi ya yi hakan:

```powershell
$expected = "86326f5324f4e59cc2008c15f94407cc8d5feacf75d64942164bb5f08eca8c5e"
$actual = (Get-FileHash .\zebrad-6.3.0-x86_64-unknown-linux-gnu.tar.gz -Algorithm SHA256).Hash.ToLower()
if ($actual -eq $expected) { "OK" } else { "MISMATCH" }
```

> **A kan macOS:** tsarin aiki iri ɗaya ne, amma BSD userland yana zuwa da `shasum` maimakon `sha256sum` — ku yi amfani da `shasum -a 256 -c --ignore-missing SHA256SUMS`. Marubucin wannan shafi bai samu kwamfutar macOS ba, don haka an rubuta wannan umarni daga bayanan kayan aikin Apple maimakon a gwada shi. Idan kun tabbatar da fayil a macOS, ku buɗe PR don tabbatarwa ko gyara wannan umarni.

### Mataki na 3 — Tabbatar da tarin Sigstore

Sigstore yana maye gurbin maɓallan sa hannu na dogon lokaci da takardun shaidar gajeren lokaci da aka ɗaure da asalin CI, waɗanda aka rubuta a cikin kundin gaskiya na jama'a. Babu wanda ke riƙe da maɓallin sakin da za a iya sata.

Hanya mafi sauƙi tana amfani da `cosign`:

```bash
cosign verify-blob \
  --bundle SHA256SUMS.sigstore.json \
  --certificate-identity-regexp '^https://github\.com/ZcashFoundation/zebra/' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  SHA256SUMS
```

Tutocin `--certificate-*` biyu su ne ainihin abin da ake buƙata. **Ba tare da su ba, kuna tabbatar da cewa wani a wani wuri ya sa wa fayil hannu ne kawai.** Da su kuwa, kuna tabbatar da cewa workflow a cikin rumbun ajiyar Zebra ne ya sa hannu, kuma mai bayar da takardar shaida GitHub na OIDC ne ya tabbatar da shi.

> ⚠️ **Sigogi suna da muhimmanci.** Tsofaffin sigogin cosign ba za su iya karanta tsarin tarin Sigstore na yanzu ba. Gudanar da umarnin da ke sama da cosign `v2.4.1` zai samar da:
>
> ```
> Error: bundle does not contain cert for verification, please provide public key
> ```
>
> Tarin yana ƙunshe da takardar shaida — tana ƙarƙashin `verificationMaterial.certificate.rawBytes`, inda tsofaffin sigogi ba sa dubawa. Wannan iyaka ce ta manhajar abokin ciniki, ba matsalar sakin ba. Idan kun gamu da wannan, ku sabunta cosign maimakon ku yanke hukuncin cewa saukewar ta lalace. Cosign da aka rarraba ta fakitin tsarin aiki sau da yawa yana da tsohon sigar da ke nesa da na asali.

Matakai biyu na gaba suna nuna yadda za ku tabbatar da wannan tarin da hannu, domin yana da kyau ku fahimci yadda yake aiki — kuma hanya ce ta madadin da za ta yi aiki idan sigar cosign ɗinku ba ta haɗin kai ba.

### Mataki na 4 — Karanta ainihin abin da takardar shaidar ke tabbatarwa

Za ku iya duba tarin ba tare da `cosign` ba, wanda ke taimaka wa fahimtar abin da kuke dogaro da shi. Ciro takardar shaidar:

```bash
python3 -c "
import json,base64
d=json.load(open('SHA256SUMS.sigstore.json'))
open('cert.der','wb').write(base64.b64decode(d['verificationMaterial']['certificate']['rawBytes']))"

openssl x509 -in cert.der -inform DER -noout -issuer -ext subjectAltName
```

Fitowar gaske ta Zebra v6.3.0:

```
issuer=O = sigstore.dev, CN = sigstore-intermediate
X509v3 Subject Alternative Name: critical
    URI:https://github.com/ZcashFoundation/zebra/.github/workflows/zfnd-release-binaries.yml@refs/tags/v6.3.0
```

Sunan Madadin Mai Ganowa shi ne ainihin shaida. Yana bayyana rumbun ajiyar, ainihin fayil ɗin workflow, da alamar. Sigstore yana saka ƙarin bayanan gini a cikin kari na musamman:

| Filin | Darajar v6.3.0 |
|---|---|
| OIDC issuer | `https://token.actions.githubusercontent.com` |
| Source repository | `https://github.com/ZcashFoundation/zebra` |
| Build commit | `f5c5277fe41eba9c74f37098738f93f35dd70d60` |
| Ref | `refs/tags/v6.3.0` |
| Runner environment | `github-hosted` |
| Workflow run | `.../actions/runs/31424510487/attempts/1` |
| Repository visibility | `public` |

Ana iya duba kowanne daga cikin waɗannan. Hash ɗin commit ya kamata ya yi daidai da alamar da ke cikin rumbun ajiya; gudun workflow ya kamata ya wanzu kuma ya kasance na jama'a.

### Mataki na 5 — Tabbatar da sa hannun da lissafi

Za ku iya tabbatar da sa hannun kai tsaye da OpenSSL:

```bash
python3 -c "
import json,base64
d=json.load(open('SHA256SUMS.sigstore.json'))
open('sig.bin','wb').write(base64.b64decode(d['messageSignature']['signature']))"

openssl x509 -in cert.der -inform DER -pubkey -noout > pub.pem
openssl dgst -sha256 -verify pub.pem -signature sig.bin SHA256SUMS
```

Fitowar gaske:

```
Verified OK
```

Tarin yana kuma rubuta digest ɗin da aka sa wa hannu. Tabbatar cewa ya yi daidai da fayil ɗin da ke na'urar ku:

```
bundle digest : 3eb5de0634f637e793d0411b6c7108802a36e1219f9151803ecc6108fd0f59f6
local  digest : 3eb5de0634f637e793d0411b6c7108802a36e1219f9151803ecc6108fd0f59f6
```

### Mataki na 6 — Shigarwar kundin gaskiya

Tarin yana ɗauke da shigarwar Rekor da ke tabbatar da cewa an wallafa sa hannun a kundin jama'a da ba a iya gyarawa:

| Filin | Daraja |
|---|---|
| Rekor log index | `2412071838` |
| Entry type | `hashedrekord v0.0.1` |
| Integrated at | 2026-08-10 19:43:09 UTC |

Wannan ne ke sa a iya gano amfani da maɓalli a ɓoye. Sa hannun da bai taɓa bayyana a kundin ba, ko wanda ya bayyana a lokacin da bai dace ba, alama ce da ta cancanci ɗaukar mataki. Kwatanta lokacin shigarwar da sanarwar sakin.

> **Bayani kan hanyar OpenSSL:** Tana tabbatar da sa hannun da maɓallin jama'a na takardar shaidar, amma ita kaɗai ba ta tabbatar da jerin takardun shaida har zuwa tushen Sigstore ko duba shaidar shigarwa a kundin ba. `cosign verify-blob` yana yin duka ukun. Ku yi amfani da OpenSSL don fahimtar yadda tsarin yake aiki; ku yi amfani da `cosign` a matsayin ainihin bincikenku.

---

## Sashe na 2 — Zallet: sa hannun GPG

Zallet yana wallafa wani jerin fayiloli dabam:

| Fayil | Manufa |
|---|---|
| `zallet-<version>-<platform>.tar.gz` | rumbun binary |
| `.tar.gz.asc` | sa hannun GPG da aka ware |
| `.tar.gz.intoto.jsonl` | shaidar asalin gini ta SLSA |
| `.tar.gz.provenance.json` | bayanan asalin gini |
| `.tar.gz.sbom.spdx` | jerin kayan aikin manhaja |

### Mataki na 1 — Gano maɓallin sa hannu kafin ku fara neman sa

Ku fara gudanar da tabbatarwa ba tare da shigo da maɓalli ba:

```bash
gpg --verify zallet-v0.1.0-beta.2-linux-amd64.tar.gz.asc \
             zallet-v0.1.0-beta.2-linux-amd64.tar.gz
```

Fitowar gaske:

```
gpg: Signature made Tue Jul 28 19:18:44 2026 WAT
gpg:                using RSA key 1FE99324758F296718B457067F4BBBBA23F0617F
gpg:                issuer "sysadmin@zodl.com"
gpg: Can't check signature: No public key
```

Wannan ba gazawa ba ce. Yana gaya muku cewa akwai sa hannu, kuma yana bayyana ainihin maɓallin da kuke buƙata, **kafin** ku fara nema. Ku lura da sawun yatsa da mai bayar da takardar shaida, sannan ku samo maɓallin daga wani tushe dabam da na saukewar.

> `gpg` yana nuna lokuta bisa yankin agogon ku. Fitowar da ke sama tana nuna `WAT` (UTC+1); a wani wuri sa hannun ɗaya zai nuna `18:18:44 UTC`. Lokaci ɗaya ne. Kada ku ɗauki bambancin yankin lokaci a matsayin rashin daidaito.

### Mataki na 2 — Shigo da maɓalli kuma ku tabbatar

```bash
curl -sL https://apt.z.cash/zodl.asc -o zodl.asc
gpg --import zodl.asc
gpg --verify zallet-v0.1.0-beta.2-linux-amd64.tar.gz.asc \
             zallet-v0.1.0-beta.2-linux-amd64.tar.gz
```

Fitowar gaske:

```
gpg: Signature made Tue Jul 28 19:18:44 2026 WAT
gpg:                using RSA key 1FE99324758F296718B457067F4BBBBA23F0617F
gpg:                issuer "sysadmin@zodl.com"
gpg: Good signature from "Zcash Open Development Lab (ZODL) (Dallas, Texas) <sysadmin@zodl.com>" [unknown]
gpg: WARNING: The key's User ID is not certified with a trusted signature!
gpg:          There is no indication that the signature belongs to the owner.
Primary key fingerprint: 0338 34DD 49DE CF9D BB99  34BC 6C93 CA8E 58E2 6AB1
     Subkey fingerprint: 1FE9 9324 758F 2967 18B4  5706 7F4B BBBA 23F0 617F
```

`Good signature` shi ne abin da kuke nema. Akwai abubuwa biyu a cikin wannan fitowar da ke ruɗar da mutane, kuma dukansu al'ada ne.

### Dalilin da ya sa sawun yatsa bai yi daidai da sanarwar ba

Bayanin miƙa mulkin maɓallin ZODL ya ambaci sawun yatsa `0338 34DD 49DE CF9D BB99 34BC 6C93 CA8E 58E2 6AB1`. Amma `gpg --verify` ya nuna `1FE9 9324 …  23F0 617F`. Wannan yana kama da rashin daidaito, amma ba haka ba ne.

`gpg` yana nuna **subkey** ɗin da ya sa hannu. Sanarwar tana ambaton **maɓallin farko**. Ku tabbatar da alaƙar da kanku:

```bash
gpg --list-keys --with-subkey-fingerprints sysadmin@zodl.com
```

Fitowar gaske:

```
pub   rsa4096 2026-03-23 [SCEA]
      033834DD49DECF9DBB9934BC6C93CA8E58E26AB1
uid           [ unknown] Zcash Open Development Lab (ZODL) (Dallas, Texas) <sysadmin@zodl.com>
sub   rsa4096 2026-03-23 [SEA]
      1FE99324758F296718B457067F4BBBBA23F0617F
```

Layin `sub` na nuna subkey ɗin sa hannu; layin `pub` kuwa na nuna maɓallin farko. Shaida ɗaya ce, fakitin maɓalli ɗaya. Wannan shi ya sa fitowar tabbatarwa ke nuna sawun yatsa **biyu** — ku kwatanta na *maɓallin farko* da duk wata sanarwa da aka wallafa, sannan ku ɗauki layin subkey a matsayin bayanin ɓangaren maɓallin da ya yi aikin.

An raba maɓallan da gangan ta wannan hanya: ana iya sauya ko soke subkey na sa hannu ba tare da watsar da ainihin maɓallin farko da amintaccen tarihinsa ba.

### Ma'anar gargaɗin `[unknown]`

```
gpg: WARNING: The key's User ID is not certified with a trusted signature!
```

Wannan **ba** matsala ce ta sa hannun ba. Sa hannun yana aiki bisa lissafin sirri — abin da `Good signature` ke tabbatarwa kenan. Gargadin yana nufin wani abu dabam: ba ku gaya wa GnuPG na na'urarku cewa kun yarda maɓallin nan na wanda yake ikirarin shi ne ba.

GnuPG yana rarrabe tambayoyi biyu:

1. **Shin wannan maɓalli ne ya sa wa wannan fayil hannu?** — `Good signature` ne ke amsa. Lissafin sirri ne, ba ya buƙatar hukuncin mutum.
2. **Shin wannan maɓallin na ZODL ne?** — lissafin sirri ba ya amsa wannan ko kaɗan. Za ku tabbatar da shi ta hanyar kwatanta sawun yatsa da tushe mai zaman kansa.

Za ku ga wannan gargaɗi a kusan kowace tabbatarwa sai kun sa wa maɓallin hannu da kanku a na'urar. Kada ku ɗauke shi a matsayin gazawa. **Ku ɗauki rashin `Good signature` a matsayin gazawa.**

### Mataki na 3 — Tabbatar da miƙa mulkin maɓallin kansa

Sa hannun sakin Zcash ya sauya daga Electric Coin Company zuwa Zcash Open Development Lab a 2026, bayan an kafa ZODL a Janairu 2026 ta tsohuwar ƙungiyar aikin injiniya da samfura ta ECC.

| | Tsohon maɓalli | Sabon maɓalli |
|---|---|---|
| Sawun yatsa | `B1C9 095E AA18 48DB B54D 9DDA 1D05 FDC6 6B37 2CFE` | `0338 34DD 49DE CF9D BB99 34BC 6C93 CA8E 58E2 6AB1` |
| UID | Zcash Master Signing Key (ECC) `<sysadmin@z.cash>` | Zcash Open Development Lab (ZODL) `<sysadmin@zodl.com>` |
| Nau'i | RSA 3072-bit, an ƙirƙira 2023-06-19 | RSA 4096-bit, an ƙirƙira 2026-03-23, zai ƙare 2028-03-22 |
| An wallafa a | `https://apt.z.cash/zcash.asc` | `https://apt.z.cash/zodl.asc` |

Jadawalin da aka wallafa: an ƙirƙiri sabon maɓalli 2026-03-23, an sanar da shi 2026-03-27, an fara amfani da shi shi kaɗai wajen sa hannu daga 2026-04-23, an shirya soke tsohon maɓallin ECC a 2026-06-23.

Sanarwar sauyin maɓalli a gidan yanar gizo tana da amincin da gidan yanar gizon yake da shi ne kawai. Hanyar da ta dace ita ce bayani **da maɓallan biyu suka sa wa hannu a bayyane**, domin tsohon maɓallin ya tabbatar da sabon. ZODL yana wallafa ainihin irin wannan:

```bash
curl -sL https://zodl.com/security/key-transition.txt.asc -o key-transition.txt.asc
curl -sL https://apt.z.cash/zcash.asc -o zcash.asc
gpg --import zcash.asc
gpg --verify key-transition.txt.asc
```

Fitowar gaske (an taƙaita — sa hannu biyu a kan takarda ɗaya):

```
gpg: Signature made Fri Mar 27 01:11:14 2026 WAT
gpg:                using RSA key B1C9095EAA1848DBB54D9DDA1D05FDC66B372CFE
gpg:                issuer "sysadmin@z.cash"
gpg: Good signature from "Zcash Master Signing Key (Electric Coin Company) <sysadmin@z.cash>" [unknown]
Primary key fingerprint: B1C9 095E AA18 48DB B54D  9DDA 1D05 FDC6 6B37 2CFE

gpg: Signature made Fri Mar 27 01:11:14 2026 WAT
gpg:                using RSA key 1FE99324758F296718B457067F4BBBBA23F0617F
gpg:                issuer "sysadmin@zodl.com"
gpg: Good signature from "Zcash Open Development Lab (ZODL) (Dallas, Texas) <sysadmin@zodl.com>" [unknown]
Primary key fingerprint: 0338 34DD 49DE CF9D BB99  34BC 6C93 CA8E 58E2 6AB1
     Subkey fingerprint: 1FE9 9324 758F 2967 18B4  5706 7F4B BBBA 23F0 617F
```

Sakamakon `Good signature` guda biyu a kan takarda ɗaya, daga tsohon maɓalli da sabon. Idan kun amince da maɓallin ECC don tsofaffin sakin, wannan amincewa yanzu tana ci gaba zuwa maɓallin ZODL ba tare da kun amince da `zodl.com`, `apt.z.cash` ko wani rubutu a dandalin tattaunawa ba. Wannan ita ce siffar da za a nema duk lokacin da wani aiki ya sauya maɓallai — kuma idan ba ta nan, ya dace a tambayi dalili.

### Inda za a samo maɓalli — da inda ba za a samo shi ba

An jera daga mafi kyau zuwa mafi muni:

1. **Bayani da tsohon maɓalli ya sa wa hannu**, kamar na sama. Mafi ƙarfi bayan sauyin maɓalli.
2. **Tushen da ya bambanta da na saukewar.** Binary ya fito daga GitHub; maɓalli ya fito daga `apt.z.cash`. Maharin zai buƙaci sarrafa duka biyun.
3. **Uwar maɓallai, tare da kwatanta da sawun yatsa da aka wallafa.** Kowa zai iya loda maɓalli mai ikirarin kowace shaida a mafi yawan uwar maɓallai. Kwatanta sawun yatsa ne ke sa wannan ya zama amintacce — ba uwar maɓallin ba.
4. **Shafi ɗaya da binary ɗin.** Kusan babu tabbaci. Duk wanda zai iya sauya ɗaya zai iya sauya ɗayan.

Koyaushe ku kwatanta sawun yatsa **cikakke** da na maɓallin **farko**. Ana iya haɗa gajerun ID na maɓalli cikin sauƙi, kuma an yi amfani da su a hare-hare na gaske.

## Sashe na 3 — Tabbatarwar da ta gaza

Tabbatarwa tana da amfani ne kawai idan kun san yadda gazawa take. Ga ainihin misali, wanda aka samar ta ƙara byte null guda ɗaya a ƙarshen rumbun da yake da inganci:

```bash
cp zebrad-6.3.0-x86_64-unknown-linux-gnu.tar.gz tampered.tar.gz
sha256sum tampered.tar.gz > tampered.sha256
printf '\x00' >> tampered.tar.gz
sha256sum -c tampered.sha256
```

Fitowar gaske:

```
tampered.tar.gz: FAILED
sha256sum: WARNING: 1 computed checksum did NOT match
```

Lambar fita: `1`.

Ajiye digest ɗin biyun gefe da gefe:

```bash
sha256sum zebrad-6.3.0-x86_64-unknown-linux-gnu.tar.gz tampered.tar.gz
```

```
86326f5324f4e59cc2008c15f94407cc8d5feacf75d64942164bb5f08eca8c5e  zebrad-6.3.0-x86_64-unknown-linux-gnu.tar.gz
8d4e2e22adcb014e006fafc71a974f987ba11297587f593cf89eb9bb1feff0b5  tampered.tar.gz
```

An ƙara byte guda ɗaya a fayil mai girman byte 66,992,676. Hash ɗin biyu ba su da kamanceceniya — ba farkonsu, ba tsarin haruffansu. Babu daidaituwar wani ɓangare ko “kusan ya yi”: checksum ko dai ya yi daidai daidai ko kuma fayil ɗin ba shi ne wanda kuke nema ba.

### Abin da za ku yi idan wannan ya faru

1. **Kada ku gudanar da binary ɗin.** Kada ku cire abin da ke cikinsa, kada ku `chmod +x`.
2. **Ku sake gwadawa daga shafin sakin hukuma.** Mafi yawan gazawa saukewa ce da aka katse.
3. **Idan ya sake gaza, ku canja hanyar sadarwa.** Yi amfani da wata haɗi dabam ko VPN. Gazawar da ke biyo ku a dukkan hanyoyin sadarwa ta bambanta da wadda ba ta biyo ku.
4. **Ku tabbatar kuna da fayil ɗin checksum na sigar da ta dace.** Kwatanta v6.3.0 da jimillar v6.2.3 zai gaza daidai yadda ya kamata.
5. **Idan har yanzu ya gaza, ku kai rahoto.** Ku buɗe matsala a rumbun ajiyar aikin, ko ku yi amfani da lambar tuntuɓar tsaro a `SECURITY.md` idan kuna zargin an yi hakan da gangan. Ku duba shafin [Zcash Tsaron Mu'amala](/zcash-community/zcash-ecosystem-security) don hanyoyin bayar da rahoto.
6. **Ku riƙe fayil ɗin.** Binary da aka yi wa katsalandan shaida ce. Kada ku goge shi kafin ku kai rahoto.

Gazawar sa hannun dijital ta fi gazawar checksum tsanani. Rashin daidaiton checksum yawanci lalacewa ce; fayil mai inganci amma sa hannunsa mara kyau ba ya faruwa bisa kuskure.

---

## Sashe na 4 — Teburin tunani

| Aiki | Ana wallafa sakin a | Hanya | Inda maɓalli ya fito |
|---|---|---|---|
| **Zebra** | `github.com/ZcashFoundation/zebra/releases` | `SHA256SUMS` + Sigstore bundle | Babu maɓalli — asalin CI ta GitHub OIDC |
| **Zallet** | `github.com/zcash/zallet/releases` | Detached GPG `.asc`, SLSA provenance, SBOM | `apt.z.cash/zodl.asc` — `0338 34DD…58E2 6AB1` na farko, subkey na sa hannu `1FE9 9324…23F0 617F` |
| **zcashd** | *an daina amfani da shi* | — | An dakatar da shi a tubalin bayanai na 3,417,100 a 2026-07-18. Kada ku girka. |
| **Zodl** (wanda a da ake kira Zashi) | App Store / Google Play; `zodl-inc` a kan GitHub | Store signing; standalone Android binaries GPG-signed | Maɓallin ZODL bisa bayanin sauyin maɓalli |

> **Bayani kan suna:** An sauya sunan Zashi zuwa **Zodl** a 2026 — da farko a App Store, sannan a Google Play. Tsofaffin jagorori da suka ambaci “Zashi” suna nufin wannan silsilar wallet ɗin.

---

## Sashe na 5 — Wallet na wayar hannu da na na'urar ajiya

Tabbatarwa tana aiki dabam idan kun daina saukewa kai tsaye.

**Shagunan manhaja.** Ba za ku iya duba sa hannu da kanku ba. Shagon ne ke sa wa kunshin hannu, kuma kuna dogaro da binciken shagon da amincin asusun mai habbaka manhaja. Abin da *za ku iya* tabbatarwa shi ne ko kuna da manhajar da ta dace: ku tabbatar da sunan mai wallafawa da mai gano kunshin ta amfani da shafin hukuma na aikin, ba sakamakon bincike ba. Manhajojin kwaikwayo sun zama ruwan dare, kuma ganin manhaja a shago ba hujjar sahihancinta ba ce.

**Fayilolin APK na Android marasa zaman kansu.** Ana iya tabbatar da waɗannan. ZODL yana wallafa fayilolin binary na Android masu sa hannun GPG ta hanyar GitHub Releases, don haka tsarin Mataki na 2 ya shafi su. Ku fi son wannan hanya idan kuna son samun chain da za a iya dubawa.

**Wallet na na'urar ajiya.** Na'urar tana tabbatar da firmware ɗinta, don haka abin dogaro shi ne na'urar kanta, ba fayil a kwamfutarku ba. Ku duba [Keystone Zashi](/guides/keystone-zashi) don tsarin tabbatar da na'urar. Ku saya kai tsaye daga kamfanin da ya ƙera ta — ana yin katsalandan ga sarkar samarwa tsakanin masana'anta da mai saya.

---

## Ƙarin karatu

- [Zcash Tsaron Mu'amala](/zcash-community/zcash-ecosystem-security) — manufar bayyana matsala da hanyoyin tuntuɓar tsaro
- [Zebra Cikakken Node](/zcash-tech/zebra-full-node) — girka Zebra bayan tabbatar da shi
- [Zallet Jagorar Taƙaitaccen Bayani](/using-zcash/zallet-quick-reference-guide) — amfani da Zallet
- [Sigstore takardun bayanai](https://docs.sigstore.dev/)
- [SLSA matakan asalin gini](https://slsa.dev/)

---

*An gudanar da umarnin wannan shafi bisa Zebra `v6.3.0` da Zallet `v0.1.0-beta.2` a 2026-08-18. Kayan aikin sakin na iya sauyawa: idan fitowar ta bambanta da abin da aka nuna a nan, ku dogara da gwajin da kuka yi, kuma ku buɗe PR.*
