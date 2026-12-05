<a href="https://github.com/zechub/zechub/edit/main/site/contribute/ZecWeekly_Newsletter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# ZecWeekly Jariar labarai

ZecWeekly jariar labarai ce da ake fitarwa kowace safiyar Lahadi. Tana ƙunshe da duk labaran da suka faru a cikin mako a tsarin halittar Zcash. Membobin al'umma ne ke zaɓar labaran da suka dace a kowane mako, sannan a saka duk hanyoyin haɗi masu alaƙa a cikin jariar labarai. Da fatan za ku yi rajista don jariar labarai [a nan](https://zechub.substack.com/).

## Ba da gudummawa

Gudummawar jariar labarai ta fi kyau idan mai bayar da gudummawa ɗaya ya shirya fitowar makon da ya dace, ya bi zaren neman lada ko daidaita aiki na yanzu, sannan ya aika da pull request bayan an shirya hanyoyin haɗin mako. Kada ku aika da fitowar mako mai zuwa kafin ZecHub ya wallafa ko ya tabbatar da ranar fitowar. Pull request da aka aika da wuri yakan rasa sabbin bayanan ƙarshen mako, ya saɓa da mai tsara labaran da aka ɗora wa alhakin, ko ya yi amfani da wa'adin ƙarshe da ba daidai ba.

### 1. Tabbatar da fitowar yanzu

Kafin ku fara rubutawa:

- Duba [ZEC Bounties](https://bounties.zechub.wiki/) don ganin aikin jariar labarai na yanzu.
- Jira a ba ku aiki.
- Fitowar jariar labarai tana cikin rukunin XS na dokar [adadin lada](https://bounties.zechub.wiki/docs/bounty-amounts). Adadin ZEC da ke kan ladan da ake bayarwa yanzu shi ne kuɗin ladan, ba wani tsohon take a cikin jagororin bayar da gudummawa ba.

![ss](/content-images/149a802c-b64f-4969-ad89-e83ffecf568e-d5d8387145.webp)



### 2. Kwafa ma'ajiyar

Idan kun fara amfani da GitHub ne yanzu, ku bi wannan tsari:

1. Buɗe ma'ajiyar [ZecHub](https://github.com/ZecHub/zechub).
2. Danna **Fork** sannan ku ƙirƙiri kwafi a ƙarƙashin asusunku na GitHub.
3. A cikin kwafinku, ƙirƙiri sabon reshe don fitowar. Sunan reshe mai bayyana manufarsa zai taimaka, kamar `digest-may-30-2026`.
4. Tabbatar cewa pull request ɗinku zai nufi `ZecHub/zechub` a matsayin ma'ajiyar tushe da `main` a matsayin reshen tushe.

Idan kuna amfani da layin umarni, tsarin iri ɗaya zai kasance kamar haka:

```bash
git clone https://github.com/YOUR-USERNAME/zechub.git
cd zechub
git checkout -b digest-month-day-year
```

Sauya `YOUR-USERNAME` da sunan mai amfani na GitHub. URL ɗin da ke sama misali ne kawai, kuma ba zai buɗe kamar yadda aka rubuta ba.

### 3. Ƙirƙiri fayil ɗin jariar labarai

Ku fara da [samfurin jariar labarai](https://github.com/ZecHub/zechub/blob/main/newsletter/newslettertemplate.md). Ana ajiye fitowar jariar labarai a babban fayil ɗin [`newsletter`](https://github.com/ZecHub/zechub/tree/main/newsletter).

Yayin ƙirƙirar fayil ɗin:

- Yi amfani da tsarin sunan fayil ɗin da batun ya nema ko wanda aka yi amfani da shi a fitowar baya da aka amince da su.
- Ku bi tsarin sassan samfurin, sai dai idan aikin ya buƙaci wani tsari dabam.
- Ƙara hanyoyin haɗin da suka shafi makon da ake magana a kai kawai.
- Rubuta taƙaitacciyar bayani mai haske ga kowace hanyar haɗi domin masu karatu su fahimci muhimmancinta.
- Idan ya zama dole, ku fassara ko taƙaita majiyoyin da ba na Turanci ba zuwa Turanci.
- Duba kowace hanyar haɗi kafin buɗe pull request.

### 4. Tattara hanyoyin haɗi a lokacin da ya dace

ZecWeekly kan ƙunshi ayyukan tsarin halittar Zcash na makon da ake ciki, kuma ana wallafa ta kusa da ƙarshen mako. Lokaci mafi aminci shi ne:

- Fara tattara hanyoyin haɗi bayan an wallafa fitowar jariar labarai ko aikin yanzu.
- Ci gaba da sabunta daftari yayin da makon bai ƙare ba.
- Aika da pull request kusa da ranar aika aikin da aka nema, bayan kun bincika sabbin bayanan ƙarshen mako.
- Kada ku aika da jariar labaran mako mai zuwa kafin a samar da aikin ranar ko kafin ZecHub ya tabbatar muku cewa ku shirya ta.

Idan batu ya ce a aika kafin wata takamaiman rana, ku bi ranar. Idan wannan shafi ya saɓa da batun yanzu, ku bi batun yanzu.

### 5. Buɗe pull request

Idan fayil ɗin jariar labaranku ya kammala:

1. Yi commit na canje-canjenku zuwa kwafinku.
2. Buɗe pull request zuwa `ZecHub/zechub` a reshen `main`.
3. Yi amfani da take da ya dace da fitowar, kamar `Zcash Ecosystem Digest | May 30th`.
4. Haɗa batun a cikin bayanin pull request domin masu duba su iya danganta aikin da aikin da aka ba ku.

Misalin bayanin pull request:

```md
Closes #ISSUE_NUMBER

Summary:
- Adds the Zcash Ecosystem Digest for Month Day.
- Uses the newsletter template and the current issue deadline.
- Checks links and descriptions for the requested week.
```

Bayan an buɗe pull request, ku sa ido kan sharhin bita. Idan ZecHub ya nemi gyare-gyare, ku sabunta reshe ɗin nan ɗaya maimakon buɗe wani pull request na daban don fitowar ɗaya.

### Misalai na gaske

Ku yi amfani da waɗannan pull request na jariar labarai da aka haɗa a ma'ajiyar a matsayin misalan gudummawar da aka amince da su:

- [Zcash Takaitaccen bayani kan tsarin halitta | 11 ga Afrilu](https://github.com/ZecHub/zechub/pull/1551)
- [Zcash Takaitaccen bayani kan tsarin halitta | 28 ga Maris](https://github.com/ZecHub/zechub/pull/1544)
- [Zcash Takaitaccen bayani kan tsarin halitta | 14 ga Fabrairu](https://github.com/ZecHub/zechub/pull/1474)


![Merged ZecWeekly newsletter pull request example](/content-images/9230d68d-6406-4c8a-992c-df84e0d318d8-8893d2de55.webp)

Idan kuna kwatanta aikinku da misali, ku kula da wurin fayil ɗin, tsarin take, tsarin sassa, bayanin hanyoyin haɗi, da ko pull request ɗin ya danganta da aikin da ya dace.

### Kurakurai na gama gari da za a guje wa

- Buɗe pull request kafin a tabbatar da ranar fitowa ko aikin.
- Yin aiki a kan batu da ke da pull request ɗin da aka haɗa da shi tuni.
- Aika pull request zuwa kwafinku maimakon zuwa `ZecHub/zechub`.
- Amfani da sunan fayil da bai dace ba ko ajiye fayil ɗin a wajen babban fayil ɗin `newsletter`.
- Kwafe tsohuwar fitowa ba tare da sabunta kowace rana, hanyar haɗi da bayani ba.
- Ƙara hanyoyin haɗi daga makon da bai dace ba.
- Barin hanyoyin haɗi da suka lalace, maimaitattu, ko rubutun wucin gadi daga samfurin.
- Buɗe sabon pull request bayan an samu sharhin bita maimakon sabunta reshe na asali.

### Jerin abubuwan dubawa na ƙarshe

Kafin neman a duba aikinku, ku tabbatar cewa:

- Ranar batun ko aikin ta dace da fayil ɗin jariar labaranku.
- Babu wani buɗaɗɗen pull request da ke kula da batun ko fitowar ɗaya.
- Fayil ɗin yana cikin babban fayil ɗin `newsletter`.
- An kammala sassan samfurin.
- Kowace hanyar haɗi tana aiki kuma tana da bayani mai amfani.
- Bayanin pull request ya haɗa da batun da ya dace.
- Za ku iya yin gyare-gyare idan masu bita suka nemi canje-canje.

## Fitowar baya

[ZecWeekly Taska](https://zechub.substack.com/p/archive)
