# Jagorar Hijira: Daga zcashd zuwa Zebrad/Zallet

An maye gurbin tsohon full node na zcashd, wanda *Electric Coin Company (ECC)* / *Zodl* ke kula da shi, da Zebra da Zallet. zcashd ya kai ƙarshen tallafinsa a ranar 18 ga Yuli, 2026, kuma yanzu ba ya aiki.

- Zebra sabuwar aiwatarwa ce ta Rust ga yarjejeniyar Zcash wadda Zcash Foundation ta haɓaka
- Zallet wallet ce mai sauƙi da aka gina don yin aiki ba tare da matsala ba da nodes na Zebra, waɗanda Zodl suka haɓaka

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![Diagram: zcashd splitting into zebrad for node duties and Zallet for wallet duties](/content-images/SJNBsSYTel-dfd19f34e4.webp)
</div>

Wannan jagora zai bi da ku ta matakan hijira daga **zcashd** zuwa **Zebrad** da **Zallet**, ciki har da saitawa, shigo da wallet, da warware matsalolin hijira da aka saba fuskanta.

---

## zcashd ya daina aiki a ranar 18 ga Yuli, 2026

**Abin da hakan ke nufi**

- zcashd ya kai ƙarshen tallafinsa a ranar 18 ga Yuli, 2026. Ba zai sake daidaitawa da saman chain ba, kuma ba zai iya aikawa ko karɓar kuɗi ba. An gama da shi; ba shiri ba ne na gaba.
- Ayyukan biyu na zcashd yanzu sun rabu: **zebrad** shi ne full node, kuma **Zallet** ita ce wallet.
- Idan tsarin ku ya dogara da mashigar RPC ta zcashd, wata mafita ita ce [Zakura](/zcash-tech/zakura-node), wani full node da aka ƙirƙira daga Zebra. Yanayin daidaitawa da [zcashd](https://github.com/zakura-core/zakura/blob/main/docs/zcashd-compat.md) yana kwaikwayon tsohuwar mashigar RPC ta zcashd, don haka wallet da haɗe-haɗe na yanzu za su ci gaba da aiki.
- Zallet yana cikin **beta**. Ana iya samun canje-canjen da ke karya jituwa tsakanin nau'ikan da aka fitar, kuma ba a aiwatar da wasu hanyoyin JSON-RPC na zcashd ba tukuna. Ku duba [jadawalin matsayin hanyoyin aiki](https://zcash.github.io/zallet/) kafin ku dogara da wata takamaiman hanya.
- Idan har yanzu kuna riƙe da kuɗin **Sprout**, ku fara karanta gargaɗin da ke mataki na 6. Zallet ba ya goyon bayan pool na Sprout, kuma hanyar da aka saba bi don motsa waɗannan kuɗi tana buƙatar zcashd da ke aiki.

**Dalilin Hijira - Fiye da Dakatar da Tallafi**

Ko da ba mu yi la'akari da dakatar da tallafi ba, akwai dalilai masu ƙarfi na yin hijira:
- Tsaro da Juriya: Kariyar ƙwaƙwalwar ajiya da kayan aikin zamani na Rust suna rage haɗarin raunin tsaro.
- Aiki da Inganci: An tsara Zebrad don aiki a layi daya, amfani da albarkatu yadda ya fi inganci, da saurin daidaitawa.
- Tsarin Gine-gine Mai Rarrabuwa: Raba dabarun node (Zebrad) da manhajar wallet (Zallet) yana fayyace iyakoki kuma yana inganta hanyoyin haɓakawa.
- Dacewa da Tsarin Gaba: Kayan aikin software, ingantawa, da sauran tsarin Zcash za su ƙara karkata zuwa ga Zebrad/Zallet.
- Kwanciyar Hankali: Ku guji ci gaba da gudanar da wani ɓangare da aka daina tallafawa.

### Yanzu mu fara jagorar Hijira

**1. Yi Ajiyar Komai**
* Ku yi ajiyar wallet.dat (ko wani fayil ɗin wallet / ma'ajiyar maɓallai) daga node ɗinku na zcashd.

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![bash (1)](/content-images/SJ_0mUtTxg-1441185a72.svg)
</div>

* Ku adana zcash.conf da duk wani saitin da kuka keɓance.
* Ku fitar da kwafin duk wani rubutun RPC ko aikin sarrafa kai da kuke amfani da shi.
* Ku tabbatar cewa ajiyarku tana da inganci (misali, ku gwada buɗewa ko bincikarta a wani mahalli).
* Ku duba hanyoyin JSON-RPC da kuke dogaro da su a halin yanzu.
* Ku kwatanta su da jadawalin dacewa da aka tsara, wanda ake kula da shi a shafin tallafi na [Zcash](https://z.cash/support/zcashd-deprecation/) 
* Ku shirya don canje-canje ko hanyoyin da ba su nan (wasu na iya buƙatar mafita ta wucin gadi ko gyara).

**2. Buƙatun Tsari da Wurin Faifai**
* Wurin faifai shi ne abin da mutane suka fi raina. Sarkar tubalan ta Zcash ta wuce **270 GB** a watan Agusta, 2026, saboda haka ku tanadi aƙalla **300 GB** na sarari kyauta, a kan SSD idan za ku iya.
* Ku tabbatar cewa kwamfutarku tana da ingantaccen haɗin yanar gizo, CPU, da RAM.
* Haɗin intanet 
* Idan kuna shirin tattarawa daga lambar tushe, ku girka Rust da Cargo.

**3. Girka / Saita Zebrad**
Kuna iya sauke binary da aka riga aka gina ko ku gina daga lambar tushe.
* Zcash Foundation na wallafa nau'ikan da aka fitar da binaries na Zebra. Misali, kuna iya amfani da rubutun girkawa ko ku sauke binary ɗin da ya dace da tsarin aikinku.

* Ku lura cewa a sabbin nau'ikan Zebra, [ba a kunna ƙarshen RPC ta tsohuwa a cikin Docker ba.](https://zfnd.org/zebra-2-3-0-release/)

**Zaɓi A: Girkawa ta binary da aka riga aka gina**  
A kan **Linux**/**macOS**:

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![bash (2)](/content-images/HJhYu8Y6el-d2198f22c9.svg)
</div>

Wannan zai girka sabuwar sigar da ta tabbata ta zebrad.

**Zaɓi B: Gina daga lambar tushe**

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![bash (3)](/content-images/Syg8FUK6eg-b4557e52e0.svg)
</div>

Bayan an gama ginawa, ku matsar da binary ɗin zuwa hanyar umarninku:

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![migration 11](/content-images/BJ0zjLY6ll-f77354d701.webp)
</div>

**4. Tsarawa da Ƙaddamarwa**  
Ku samar da saitin tsoho:

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![migration2](/content-images/HJV1C8tTxx-5823395651.webp)
</div>

Ku gyara **zebrad.toml** yadda kuke so (adireshin sauraro, tashoshi, kundin yanayi, adana bayanai a ma'ajiyar wucin gadi).

**Fara node ɗin:**

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/H1KPkvt6gl-864c48ca40.webp)
</div>

Node ɗin zai fara daidaitawa daga farkon chain - ku yi tsammanin zai ɗauki sa'o'i da dama (ko fiye), gwargwadon na'ura da hanyar sadarwa.

**5. Girka / Saita Zallet (Wallet)**

An tsara Zallet ne don maye gurbin ɓangaren wallet na zcashd.

Ku duba shafin Zallet GitHub / na nau'ikan da aka fitar don binaries.

**Ko ku gina daga lambar tushe:**

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/SyUFxvFTex-5bb10ee1d3.webp)
</div>

* Ku ƙaddamar da manhajar mai zane ko CLI (gwargwadon abin da girkawarku ta tanada).
* Ku saita ta don ta haɗu da node ɗin Zebrad na gida ta RPC ko ƙarshen API.

**6. Shigo da Wallet ɗinku na zcashd zuwa Zallet**

Ba kwa buƙatar zcashd da ke aiki don wannan. Zallet yana karanta fayil ɗin `wallet.dat` kai tsaye, abin da yake da muhimmanci saboda ba za a iya ƙaddamar da zcashd ba kuma.

> **Ku adana `wallet.dat`.** Hijirar tana nuna duk abin da ba za ta iya wakilta a cikin wallet na Zallet ba maimakon ta shigo da shi, kuma waɗannan kayan maɓallai za su kasance ne kawai a cikin `wallet.dat`. Kada ku goge shi bayan hijira.

Ku fara gudanar da `zallet init-wallet-encryption`. Zallet yana ɓoye kayan maɓallai zuwa ga identity na age, kuma dole ne identity ɗin ya wanzu kafin a shigo da kowane maɓalli.

Sai ku sauya saitinku da wallet ɗinku:

```bash
# translate zcash.conf into zallet.toml
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir -o /path/to/zallet/datadir/zallet.toml

# import wallet.dat into Zallet's wallet.db
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` yana samuwa ne kawai a ginin da ke da fasalin `zcashd-import`, kuma karanta `wallet.dat` na buƙatar kayan aikin software na `db_dump` daga Berkeley DB 6.2, sigar da zcashd ya yi amfani da ita. Idan kuna da fayilolin wallet fiye da ɗaya, ku gudanar da umarnin sau ɗaya ga kowane fayil, sannan ku ƙara `--allow-multiple-wallet-imports` a sauran lokutan gudanarwar; kowannensu zai zama rukunin asusu nasa. Ba a ɗauko `rpcuser` da `rpcpassword` ɗinku ba, domin JSON-RPC na Zallet yana amfani da tantancewa ta cookie a matsayin tsoho; ku ƙara bayanan shiga da `zallet add-rpc-user` idan kuna buƙatarsu.

**Abin da za a ɗauko**

* Kalmomin tushen mnemonic da maɓallan da aka samo daga gare su, tare da sake gina asusu don su dace da wallet na zcashd
* Maɓallan kashe kudi na Sapling da aka shigo da kansu da maɓallan bayyane ga jama'a
* Abubuwan bayyane ga jama'a na kallo-kawai waɗanda suka ƙunshi maɓallin jama'a ko rubutun fansa
* Ranakun asusun da aka fara, domin binciken chain ya fara daga tsayin da ya dace

**Abin da ba za a ɗauko ba.** Ana nuna adadinsu maimakon a shigo da su:

* **Maɓallan kashe kudi na Sprout da kuɗinsu.** Zallet ba ya goyon bayan pool na Sprout. Hanyar da aka bayyana ita ce a fitar da kuɗin Sprout ta amfani da zcashd kafin a daina amfani da shi, kuma wannan ba zai yiwu ba kuma. Idan wannan ya shafe ku, ku nemi shawara a [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) ko kuma [dandalin tattaunawa na al'umma](https://forum.zcashcommunity.com/) kafin ku yi wani abu.
* Abubuwan littafin adireshi
* Abubuwan kallo-kawai da aka adana ba tare da maɓallin jama'a ko rubutun fansa ba, da kuma abubuwan da ke da maɓallan jama'a marasa matsawa
* Wallet na regtest

**Ajiyar bayanai daga baya.** Kalmomin mnemonic kaɗai ba cikakkiyar ajiyar bayanai ba ce, domin maɓallan da aka shigo da su suna cikin ma'ajiyar bayanan wallet kaɗai. Ku adana amintattun kwafin `wallet.db`, fayil ɗin identity na ɓoyewar age da aka ambata a zaɓin `keystore.encryption_identity`, da jimlar mnemonic ɗinku, sannan ku adana asalin `wallet.dat`. Ku lura cewa `wallet.db` ba a ɓoye shi; yana ƙunshe da tarihin mu'amalar kudinku da viewing keys a sarari, don haka ku adana kwafinsa a wuri mai aminci.

**Sake Binciken Wallet da Daidaitawa**

* Da zarar an shigo da maɓallan, Zallet zai fara sake binciken chain ta Zebrad.
* Ku ba Zallet ɗan lokaci don sake gina ma'aunin kuɗinku da tarihin mu'amalar kudinku.

**7. Tabbatar da Ma'aunin Kuɗi da Daidaitawa**

Bayan an shigo da su, Zallet zai haɗu da node ɗin Zebrad ɗinku kuma ya sake binciken sarkar tubalan.
Idan daidaitawa ya kammala, ma'aunin kuɗinku da mu'amalar kuɗinku ya kamata su bayyana daidai kamar da.

Kuna iya tabbatar da matsayin daidaitawar node ɗinku ta gudanar da:

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/SyIyVDY6xl-10d6bed7b8.webp)
</div>

Ko ku duba rajistan ayyuka.

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/r1HfVPF6gg-b6b76e9907.webp)
</div>

**8. Warware Matsaloli**

<div className="overflow-x-auto my-8 rounded-2xl border border-slate-200 dark:border-slate-700">
  <table className="w-full min-w-full border-collapse text-sm">
    <thead className="bg-slate-100 dark:bg-slate-800">
      <tr>
        <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">Matsala</th>
        <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">Dalili Mai Yiwuwa</th>
        <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">Magani</th>
      </tr>
    </thead>
    <tbody>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Zebrad ba ya farawa</td>
        <td className="px-6 py-4">Ana amfani da tashar ko saitin ba daidai ba ne</td>
        <td className="px-6 py-4">Ku duba **zebrad.toml** kuma ku yi amfani da tashar da ba a amfani da ita</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Daidaitawa a hankali</td>
        <td className="px-6 py-4">Cunkoson hanyar sadarwa</td>
        <td className="px-6 py-4">Ku tabbatar da ingancin intanet, sannan ku sake kunna Zebrad</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Wallet ba ya nuna wasu mu'amalar kuɗi</td>
        <td className="px-6 py-4">Ba a shigo da dukan maɓallai ba</td>
        <td className="px-6 py-4">Ku sake shigo da maɓallan ko sake bincike a cikin Zallet</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Zallet ba zai iya haɗuwa da node ba</td>
        <td className="px-6 py-4">Node ba ya aiki ko ƙarshen hanyar haɗi ba daidai ba ne</td>
        <td className="px-6 py-4">Ku fara Zebrad kuma ku tabbatar da cewa tashar RPC daidai ce</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Zallet ya fadi</td>
        <td className="px-6 py-4">Ginin ya tsufa</td>
        <td className="px-6 py-4">Ku sabunta zuwa sabuwar sigar da aka fitar daga GitHub</td>
      </tr>
    </tbody>
  </table>
</div>

**9. Kammalawa**

Yin hijira daga zcashd zuwa Zebrad da Zallet yana ba ku gogewar amfani da Zcash da ta fi sauri, aminci, kuma zamani.
Tare da tsaro bisa Rust, tsarin gine-gine mai rarrabuwa, da ingantattun kayan aikin software, wannan saitin yana tabbatar da cewa node da wallet ɗinku za su kasance a shirye don gaba yayin da tsarin Zcash ke ci gaba da sauyawa.

Shawara: Ku ajiye maɓallan wallet ɗinku a wajen layi kuma ku riƙa yin ajiyar bayanan Zallet ɗinku akai-akai.
Ku ziyarci [zebra.zfnd.org](https://zebra.zfnd.org) don Zebra, da [Littafin Zallet](https://zcash.github.io/zallet/) ko ma'ajiyar lambar [Zallet](https://github.com/zcash/zallet) don Zallet. Babi na [Yin hijira daga zcashd](https://zcash.github.io/zallet/) na Littafin Zallet shi ne madogara mafi inganci ga mataki na 6.
