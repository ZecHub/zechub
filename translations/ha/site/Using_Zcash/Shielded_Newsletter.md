<a href="https://github.com/ZecHub/zechub/edit/main/site/Using_Zcash/Shielded_Newsletter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Jariar Labarai Mai kariya ta sirri

> Ku aika da bayanin kula na markdown zuwa jerin adireshoshin da aka kare ta sirri a matsayin memos na Zcash, ta amfani da Zallet. Jerin masu karɓa da bayanin kula ba sa bayyana a adireshoshin da ke bayyane ga jama'a.

Jariar labarai mai kariya ta sirri jerin mu'amalolin kudi ne masu kariya ta sirri. Kowace fitarwa tana biyan ƙaramin adadi zuwa Unified Address na mai karɓa, kuma tana ɗauke da sashe na gaba na bayanin kula a filin sakon sirri. Zallet ne ke ginawa da aika waɗannan mu'amalolin kudi. Zebra da Zaino suna samar da bayanan chain kawai.

Rubutun suna nan a [`site/tutorials/shieldedNewsletter`](https://github.com/ZecHub/zechub/tree/main/site/tutorials/shieldedNewsletter). An rubuta su ne don wani tsohon sigar Zallet, kuma ba shi da aminci a gudanar da su yadda suke a yanzu da sabon sigar da ake da ita. Wannan shafi ya ƙunshi tsarin da aka sabunta. An tantance shi da Zallet `v0.1.0-beta.3` da littafin Zallet a ranar 7 Oktoba 2026.

## Abin da kuke buƙata

- Zebra ya gama daidaitawa, kuma an ɗaure RPC da localhost.
- Zaino ya daidaita da wannan node na Zebra.
- Zallet `v0.1.0-beta.3` ko sabo, sigar wallet, tare da RPC ɗinsa da aka ɗaure da localhost. Littafin ya nuna cewa an aiwatar da `z_sendmany`. Ana ƙin kuɗin sarrafa mu'amalar da aka saka a matsayin lamba: idan kun bayar da `fee`, dole ne ya zama `null`, domin Zallet kullum yana amfani da kudin sarrafa mu'amalar ZIP 317.
- Asusun da ke da kuɗi, wanda Unified Address ɗinsa zai iya kashe kuɗi masu kariya ta sirri.
- Unified Addresses na masu karɓa. Sakon sirri a adireshin da ke bayyane ga jama'a kuskure ne.

Kada ku saka adireshin da ke da kuɗi ko kuki a wiki ko cikin rubutun da aka yi commit. `txBuilderFromFile.sh` na yanzu yana da Unified Address da aka rubuta kai tsaye a ciki. Ku maye gurbinsa a na'urar ku kawai, kuma kada ku yi commit ɗinsa.

## Saita Zallet

Ku samar da fayil ɗin saituna da Zallet da kuke gudanarwa, sannan ku sa ya yi nuni zuwa Zebra da Zaino. Misalin da ke tsohon koyarwar yana amfani da `as_of_version = "0.0.0"` da hanyar babban fayil ta mutum. Ku ɗauki wannan fayil ɗin a matsayin kwafin yanayi na wani lokaci, ba samfuri ba.

```bash
zallet init
zallet -c ~/.zallet/zallet.toml start
zallet -c ~/.zallet/zallet.toml rpc help
```

`rpc help` dole ne ya lissafo `z_sendmany`, `z_getoperationstatus`, da `z_getoperationresult`. Ku ɗaure RPC da `127.0.0.1` kawai.

## Jerin masu karɓa

Unified Address ɗaya a kowane layi, babu alamomin zance, babu layukan da babu komai. Rubutun yana karanta `daoAddresses.md`. Tsohon readme ya ce `daoAddress.md`. Wannan fayil ɗin ba ya cikin repo, kuma sunayen ba su yi daidai ba.

```text
u1...
u1...
```

## Aika sakon sirri guda ɗaya

`z_sendmany` yana aiki ba tare da kammalawa nan take ba. Yana dawo da ID na aiki. Ku duba `z_getoperationstatus` akai-akai har sai matsayin ya zama `success` ko kuma an sami kuskure. Jira na daƙiƙa 5 kacal, kamar yadda rubutun yake yi, yana sa a rasa sakamakon idan ginin ya ɗauki fiye da haka. `z_getoperationresult` yana cinye aikin, saboda haka kada ku kira shi har sai matsayin ya kai matakin ƙarshe.

An bar kuɗin sarrafa mu'amalar babu. Zallet yana ƙididdige ZIP 317. Kada ku bayar da lamba.

```bash
MEMO_HEX=$(printf '%s' "$NOTE" | xxd -p -c 9999)
zallet -c ~/.zallet/zallet.toml rpc z_sendmany \
  "$FROM_UA" \
  "[{\"address\":\"$TO_UA\",\"amount\":0.0001,\"memo\":\"$MEMO_HEX\"}]"
```

Filin sakon sirri ɗanyen hex ne, kuma iyakarsa ita ce bytes 512. `ascii2hex` yana ɓoye ASCII kawai. Bayanin kula mai kowane harafi da ba na ASCII ba zai gaza. `xxd` ko `python3 -c 'import sys; sys.stdout.write(sys.stdin.buffer.read().hex())'` na iya sarrafa UTF-8.

Manufar sirri tana zuwa da tsohon saitin `FullPrivacy`. Wannan shi ne saitin da ya dace ga mai karɓa mai kariya ta sirri. Kada ku bayar da `AllowFullyTransparent`.

## Kurakuran rubutun

Waɗannan suna cikin bishiyar fayiloli har zuwa 8 Oktoba 2026. Kada ku gudanar da `shieldNewsletter.sh` sai an gyara su.

- `[[ bytesInFile -lt 512 ]]` ba shi da `$`. Bangaren aika sakon sirri guda ɗaya ba ya gudana.
- Madaukin raba saƙo yana adana hex, sannan `hex2ascii` yana warware shi, daga baya kuma `txBuilderFromFile.sh` ya sake ɓoye shi. Ba a aika sashe na ƙarshe sai dai idan wani layi na gaba ya wuce bytes 512. Ba a raba dogon layi. Ana aika shi gaba ɗaya kuma zai iya wuce iyakar sakon sirri ta bytes 512.
- `txBuilderFromFile.sh` yana kiran `./zallet rpc` ba tare da hanyar fayil ɗin saituna ba, kuma yana tsammanin binary ɗin yana cikin babban fayil na yanzu. Ku yi amfani da `zallet -c <config> rpc`.
- `toCurl.sh` yana magana da Zebra a port 8232 tare da kuki, kuma yana kiran `getinfo` da `sendmany`. Zallet ba ya samar da `sendmany`. Madaukin jiran hakar ma'adinai yana kuma amfani da `[[ chainHeight -gt temp ]]` ba tare da `$` ba, don haka ba ya jira.
- Ana miƙa `z_gettotalbalance 0 true` a matsayin ƙarin gardamar matsayi. Ku duba `rpc help z_gettotalbalance` a binary ɗin da kuke gudanarwa kafin amfani da wannan kira.
- Kowane sashe yana aika `0.0001` ZEC ga kowane mai karɓa. Kudin sarrafa mu'amalar ZIP 317 yana ƙaruwa a kai. Dogon bayanin kula da aka aika zuwa adireshoshi da yawa yana kashe kuɗi fiye da ƙananan adadin da aka aika.

## Bayan gyara

Ya kamata ingantaccen shirin gudanarwa ya:

1. Karanta bayanin kula a matsayin bytes, sannan ya raba shi a kan iyakar bytes 512, ba bisa layi ba.
2. Ɓoye kowane sashe zuwa hex sau ɗaya kawai.
3. Kira `zallet -c <config> rpc z_sendmany` da UA mai kuɗi, jerin masu karɓa, kuma ba tare da gardamar kuɗin sarrafa mu'amalar ba.
4. Duba `z_getoperationstatus` akai-akai don ID ɗin wannan aiki.
5. Rubuta txid ne kawai bayan `success`.

Tsohon shafin koyarwar yana nan a [Rubutun jariar labarai mai kariya ta sirri](https://github.com/ZecHub/zechub/blob/main/site/tutorials/shieldedNewsletter/readme.md). Ku yi amfani da wannan shafin don bin tsarin.
