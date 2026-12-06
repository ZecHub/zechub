# Zero to Zero Knowledge: Muhallin Aiwatarwa Amintattu (TEEs)

**Jeri:** Zero to Zero Knowledge

Zero to Zero Knowledge ya dawo da sabon batu!  
A wannan makon za mu bincika **Muhallin Aiwatarwa Amintattu (TEEs)** - yadda ake amfani da su a cikin kuɗaɗen crypto masu kare sirrin kudi da sauran manhajojin sarkar tubalan.

![Trusted Execution Environments intro](/content-images/Fquj-h2WcAIgSnL-b80c8614cd.webp)

---

## TEEs da Sarkar Tubalan: Kadarori Masu Haɗin Kai

Sarkar tubalan da TEEs suna da ƙarfi da ke dacewa sosai:

- **Sarkar tubalan** tana tabbatar da samuwa da ci gaba da adana yanayi, kuma tana ba da damar tantance duk yanayin a bainar jama'a - amma ƙarfin lissafinta yana da iyaka.  
- **TEEs** na iya aiwatar da ayyukan lissafi masu nauyi a asirce - amma ba su da damar adana yanayi na asali.

Tare za su iya ƙirƙirar tsare-tsare masu ƙarfi da ke kare sirrin kudi.

---

## Secret Network: Sirrin Kudi da TEE ke Ƙarfafawa

**Secret Network** yana amfani da fasahar TEE (musamman Intel SGX) don aiwatar da lissafi kan bayanan shigarwa, fitarwa, da yanayi da aka rufaffen.

Kowane node mai tantancewa yana amfani da guntayen kwamfuta na Intel SGX. An haɗa yarjejeniyar nodes da matakan lissafi:

- Ana sarrafa mu'amalar kudi a cikin keɓaɓɓun wuraren kwamfuta masu tsaro.  
- Ana warware rufaffen bayanai **a cikin TEE kawai**.

Wannan ya bambanta da Zcash, wanda ke amfani da **proofs na zero-knowledge** don kare sirrin kudi. A cikin Zcash, ana watsa mu'amalar kudi Mai kariya ta sirri kuma a tantance su a bainar jama'a ba tare da bayyana ƙarin bayanai ga hanyar sadarwa ba. Zcash Shielded Assets suna bin wannan ƙa'ida.

![Secret Network TEE diagram](/content-images/FqulPjNX0AEfjRp-c7085732a2.webp)

Don cikakken bayani kan yadda ake aiwatar da TEEs a Secret Network, karanta wannan kyakkyawan labarin na @l_woetzel:  
https://carter-woetzel.medium.com/secret-network-tees-lets-talk-fud-vulnerability-33ca94b6df38

---

## Yadda Secret Network ke Kare Maɓallai da Yanayi

- Ana adana **iri na rufaffen yarjejeniyar nodes** na hanyar sadarwar a cikin TEE na kowane mai tantancewa.  
- Kwangiloli suna amfani da maɓallan rufaffen bayanai na musamman waɗanda ba za a iya ƙirƙirar na bogi ba.  
- Kwangilolin Secret suna aiki a kan tsarin lissafi na Cosmos SDK amma suna goyon bayan bayanan shigarwa/fitarwa da yanayin da aka rufaffen.

---

## Tabbatarwa Daga Nesa

**Tabbatarwa Daga Nesa** ita ce hanyar tabbatar da cewa wurin aiwatarwa yana gudana a cikin ingantaccen muhallin na'urorin kwamfuta masu tsaro.

Tana ba wani ɓangare na nesa damar tabbatar da cewa:
- Aikace-aikacen da ya dace yana gudana  
- Ba a yi wa aikace-aikacen kutse ko sauya shi ba  
- Ana aiwatar da shi cikin tsaro a cikin wurin aiwatarwa na Intel SGX

![Remote Attestation explanation](/content-images/FqumRjoWwAAeT-M-6eff73af4d.webp)

Wuraren aiwatarwa kuma suna ƙunshe da maɓallan sa hannu na sirri da na tabbatarwa waɗanda ba za a iya samu daga waje ba.

![Enclave key protection](/content-images/Fqumv83XoAQq-MO-47c3ab77e0.webp)

---

## Rufe Bayanai Don Adanawa

Tun da wuraren aiwatarwa ba sa adana yanayi, a wasu lokuta dole ne a adana bayanai a waje cikin ƙwaƙwalwar ajiya marar aminci.  

**Rufe Bayanai Don Adanawa** yana rufaffen bayanai a cikin wurin aiwatarwa ta amfani da maɓalli da aka samo daga CPU. Za a iya buɗe tubalin bayanai da aka rufaffen a kan **tsarin guda ɗaya kawai**.

![Data Sealing diagram](/content-images/FqunBwyWYAA-TR3-933c2b0e6f.webp)

---

## Oasis Network

**Oasis Network** ma yana amfani da TEEs ta hanyar ParaTime nasa na sirri (misali, Sapphire da Cipher).

Bayanan da aka rufaffen suna shiga TEE tare da kwangilar dijital Mai sarrafa kanta. Ana warware su, sarrafa su, sannan a sake rufaffen su kafin su fita daga wurin aiwatarwa.

![Oasis Network TEE flow](/content-images/FqunJRDXwAMt4Ob-0e7969c7a8.webp)

---

## TEEs a Cikin Hanyoyin Sadarwar Proof-of-Stake

Yawancin sarkokin tubalan na Proof-of-Stake (ciki har da Secret da Oasis) suna amfani da **Tendermint** a matsayin tsarin yarjejeniyar nodes.

Ga masu tantancewa na PoS:
- Dole ne a sarrafa maɓallai cikin tsaro, kuma kada a taɓa bayyana su a rubutaccen bayani marar rufaffen tsaro.  
- Dole ne masu tantancewa su ci gaba da kasancewa a kan layi (ana hukunta lokacin da ba su kan layi).  
- Sa hannu kan saƙonni masu karo da juna na iya jawo rage kuɗin jingina.

**TEEs** sun dace sosai don ƙirƙira da amfani da maɓallan masu tantancewa cikin tsaro.

![Tendermint & PoS security](/content-images/Fqun0HEX0AAooxW-7f6163ae1e.webp)

---

## Zcash da Binciken Proof-of-Stake

Zcash na gudanar da bincike kan ƙaura zuwa Proof-of-Stake.

- Karanta binciken: https://electriccoin.co/blog/zcash-proof-of-stake-research/  
- Kalli wannan ɓangare daga Taron Al'ummar Zcash Foundation wanda ke bayyana nau'ikan ƙirar PoS da tasirinsu ga sirrin kudi:
  
<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/22a-ROcb3AQ"
    title="PoS designs"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

**Zaren Tattaunawa Na Asali na ZecHub (@ZecHub)**  
https://x.com/ZecHub/status/1633579659282587651

---

*An tattara wannan shafi daga zaren tattaunawa na asali na Zero to Zero Knowledge don wikin ZecHub.*
