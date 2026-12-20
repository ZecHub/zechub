<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Zcash 金融政策

## 要約

* Zcashの供給量は2,100万ZECに固定されており、Bitcoinと同じ上限です。
* NU7が2026年11月6日に有効化されて以降、約25秒ごとに新しいブロックが生成され、0.52083333ZECが発行されます。
* これは1日あたり約1,800ZECに相当し、NU7以前の日次発行量と同じです。
* NU8（2026年12月17日のブロック3,685,000）以降、各ブロック報酬はマイナーに80%、Future Dev and Legal Defense Fund Lockboxに8%、Deferred Dev Fund Lockboxに12%の割合で分配されます。
* ブロック報酬は約4年ごとに半減します。次の半減期は2028年11月下旬ごろと予想されています。

## 基本説明

### Zcashの経済的な仕組みとは？

Zcashの通貨基盤は、Bitcoinと同じく、2,100万ZECの固定供給量です。平均して25秒ごとに（NU7が2026年11月6日に有効化される前は75秒ごとに）、新しい[ブロック](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.)がZcashブロックチェーン上でマイニングされ、0.52083333ZECのブロック報酬が流通に加わります。NU7以前は、ブロックあたりの報酬は1.5625ZECでした。[ZIP 218](https://zips.z.cash/zip-0218)によってブロック時間とともに報酬も3分の1になったため、1日あたりの新規ZEC発行量は変わりませんでした。

NU8が2026年12月17日にブロック3,685,000で有効化されて以降、0.52083333ZECは、マイナーに80%（0.41666668ZECに加えてトランザクション手数料）、Future Dev and Legal Defense Fund Lockboxに8%（0.04166666ZEC）、Deferred Dev Fund Lockboxに12%（0.06249999ZEC）の割合で分配されます。Zcash Community Grantsの8%の配分はNU8（[ZIP 1018](https://zips.z.cash/zip-1018)）で終了しました。12%のDeferred Lockboxは変更されていません。

ブロック報酬は約4年ごとに半減し、2,100万ZECすべてが流通するまで続きます。Zcashのインフレ率はBitcoinのそれとほぼ完全に一致しています。新しいコインが発行されるにつれてインフレ率は低下し、半減期のたびに大きく下がることにご注意ください。

## 図解 / たとえ

封印された金庫の前にあるコインのディスペンサーを想像してください。金庫には合計2,100万ZECが保管されており、誰もコインを1枚たりとも追加できません。

25秒ごとに、ディスペンサーから新しいコインがひとつかみ、0.52083333ZEC出てきます。ブロックを見つけたマイナーは、そのうち80%を受け取ります。8%はFuture Dev and Legal Defense Fund Lockboxに入ります。残りの12%はDeferred Dev Fund Lockboxに入ります。

約4年ごとに、そのひとつかみの量が半分になります。これが半減期です。

NU7によって、コインのひとつかみが出てくる頻度は3倍になり、1回あたりの量は3分の1になりました。1日あたりの新規コイン発行量は変わりませんでした。

## 詳細

### 時期ごとの1日あたりの新規ZEC発行量

半減期によってブロックあたりの報酬が減ります。ブロックの高速化（2019年のBlossom、2026年のNU7）でも、ブロック時間とともにブロックあたりの報酬が減ります。そのため、日次発行量は変わりません。

| 期間 | ブロック時間 | ブロックあたりの報酬 | 1日あたりの新規ZEC |
|:--|:--|:--|:--|
| ローンチ期、2016年から2019年 | 150秒 | 12.5ZEC | 7,200 |
| [Blossom](/zcash-tech/blossom)、2019年12月から2020年11月 | 75秒 | 6.25ZEC | 7,200 |
| 第1回半減期（[Canopy](/zcash-tech/canopy)）、2020年11月から2024年11月 | 75秒 | 3.125ZEC | 3,600 |
| 第2回半減期（[NU6](/zcash-tech/nu6)）、2024年11月から2026年11月 | 75秒 | 1.5625ZEC | 1,800 |
| [NU7](/zcash-tech/nu7)、2026年11月から2028年11月下旬 | 25秒 | 0.52083333ZEC | 1,800 |
| 第3回半減期、2028年11月下旬の見込み | 25秒 | 現在の報酬の半分 | 約900 |

各日次発行量は、ブロックあたりの報酬に1日のブロック数（86,400秒をブロック時間で割った値）を掛けて算出しています。実際のブロック時間には多少のばらつきがあるため、実際の日次発行量もこれらの数値の前後で少し変動します。

NU8以降、8%の配分はZcash Community Grantsに送られなくなります。第3回半減期までFuture Dev and Legal Defense Fund Lockboxに蓄積されます。12%のDeferred Lockboxは変更されていません。

### 次の半減期の時期

NU7によってブロックの生成頻度が3倍になったため、次の半減期のブロック番号も変わりました。次の半減期はブロック6,132,390で予定されており、2028年11月下旬ごろと予測されています（[ZIP 259](https://zips.z.cash/zip-0259)）。以前の記事にはブロック4,406,400と記載されています。この番号はNU7以前は正しいものでした。

### 手数料とネットワーク持続可能性メカニズム

NU7以降、各ブロックのトランザクション手数料の60%が流通から取り除かれ、公開準備金として保管されます。ブロック8,939,664（2031年2月ごろの見込み）以降、各ブロックでは通常のブロック報酬に加えて、準備金の一定割合がマイナーに支払われます。2,100万の上限は変わりません。[ネットワーク持続可能性メカニズム](/zcash-tech/network-sustainability-mechanism)のページでは、その仕組みを説明しています。

## 関連ページ

- [NU7](/zcash-tech/nu7)：25秒ブロックと現在のブロック報酬を導入したアップグレードです。
- [NU8](/zcash-tech/nu8)：以前のZCGの8%の配分をFuture Dev and Legal Defense Fund Lockboxに移したアップグレードです。
- [ネットワーク持続可能性メカニズム](/zcash-tech/network-sustainability-mechanism)：各ブロックの手数料の60%がどこに送られ、いつ戻るのかを説明しています。
- [開発基金](/start-here/development-fund)：ブロック報酬の開発分配の歴史です。
- [ネットワークアップグレード](/start-here/network-upgrades)：日付とブロック高を含むすべてのZcashアップグレードです。
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants)：NU8まで8%の配分を受け取っていた組織です。
- [Zcashマイニングプール](/using-zcash/zcash-mining-pools)：大半のマイナーがブロック報酬の分け前を得ている場所です。

### リソース

[Zcashの経済的な仕組みとは？](https://z.cash/support/faq/#:~:text=Zcash's%20monetary%20base%20is%20the,3.125%20ZEC%20comes%20into%20circulation.)

[ZIP 218：25秒のブロック目標間隔](https://zips.z.cash/zip-0218)

[ZIP 259：NU7ネットワークアップグレード](https://zips.z.cash/zip-0259)の展開

[ZIP 1015](https://zips.z.cash/zip-1015)

[ZIP 1018：Future Dev and Legal Defense Fund Lockbox](https://zips.z.cash/zip-1018)

**最終更新日：** 2026年12月
