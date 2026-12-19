<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Ɖoɖoƒe

Mɔ 8 siwo dzi wòate ŋu axɔ ZEC abe asitsala ene, woato wo ɖe eve ƒe akpa eve me. Wokpɔ ɖe sia ɖe le ame si wɔe ƒe nyatakakadzraɖoƒe kple API dzi le **29 July 2026**. Privacy coinwo ƒe kpekpeɖeŋu trɔna zi geɖe, eye wòle be nàkpɔe ɖe ame si wɔe ƒe nyatakakadzraɖoƒe dzi hafi nàde eme.

## Ekema wòle be nàtia ka?

Ne wòdi ɣaɣla kple dziɖuɖu geɖe wu la, zã **BTCPay Server**, **CipherPay** si wòɖoa ɖe wò ŋutɔ ƒe kɔmputa dzi, alo **Zcash Payment Service** ne wòate ŋu akpe ɖe kɔde sue aɖe ŋu le wò nyatakakadzraɖoƒe. Wo katã ɣaɣla, wo ƒe source kɔde ƒuƒoƒo le ʋuʋu me, eye womelɔ̃ wò ga o.

Ne wòdi be nàxɔ fexexe le asitsadɔme, ke menye le Internet dzi o la, zã **Flexa**.

Ne wòdi gateway si ame aɖe wɔna na wò, eye fexexe siwo ɖo nuwo ƒe ʋuʋuɖi me nye nu si wòate ŋu akpɔ la, zã **NOWPayments**. **Plisio** ɖe fexexe dzi (kpɔ nyatakaka si ɖe ŋkeke si wɔe le eƒe akpa si le anyi la), eye mele be nàtiae fifia o.

Nyateƒe aɖe si wòle be woagaɖo ŋku edzi: processor si ƒe fexexe nyateƒe ɖe nuwo ƒe ʋuʋuɖi ko la, ena fexexe ɖesiaɖe ƒe ga sɔsɔ kple gaɖoƒe ƒe dzesi le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu me. Eye ne wòzã processor si ame aɖe wɔna na wò, eye wòɖe wò nukpɔsafui na wo, ale be dɔwɔla la ate ŋu akpɔ wò fexexewo, gake mate ŋu axɔ wo o. Woɖe dɔwɔnuwo ɖe wò ŋutɔ ƒe kɔmputa dzi ko ate ŋu aɖe wò ɖa le esia me.

**ZGo ƒe dɔwɔwɔ ŋuti nyatakaka, 29 July 2026.** ZGo ƒe backend si le api.zgo.cash la ɖo HTTP 503 le endpoint ɖesiaɖe dzi esime wokpɔ nyatakaka sia. Womeɖe project la ɖa o, eye eƒe dzikpɔla wɔ dɔ le habɔbɔ me le ɣleti sia me, gake kpɔe be dɔwɔwɔ la le edzi hafi nàde ŋu ɖe eŋu.

## Zãɖoɖowo ƒe ɖoɖo

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbW1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgT3JjaGFyZCB2aWEgVW5pZmllZCBBZGRyZXNzZXMiXSxbIlNlbGYtaG9zdCIsIlllcywgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIjElIHBlciBwYXltZW50LCBmcmVlIGlmIHNlbGYtaG9zdGVkIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDLCByZWdpb25zIG5vdCBzdGF0ZWQiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIvY29udGVudC1pbWFnZXMvY2lwaGVycGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkMifSx7Im5hbWUiOiJCVENQYXkgU2VydmVyIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9idGNwYXkte mNhc2gvYnRjcGF5c2VydmVyLXpjYXNoLXBsdWdpbiIsImFuY2hvciI6ImJ0Y3BheS1zZXJ2ZXIiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZywgT3JjaGFyZCwgVUEpIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCJOb25lLCB5b3UgcGF5IG5ldHdvcmsgZmVlcyBvbmx5Il0sWyJSZWdpb25zIC8gS1lDIiwiR2xvYmFsLCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIvY29udGVudC1pbWFnZXMvYnRjcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifSx7Im5hbWUiOiJaY2FzaCBQYXltZW50IFNlcnZpY2UiLCJocmVmIjoiaHR0cHM6Ly9naXRodWIuY29tL25lcmRjYXNoL3pjYXNoLXBheW1lbnQtc2VydmljZSIsImFuY2hvciI6InpjYXNoLXBheW1lbnQtc2VydmljZSIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCwgaW5jb21pbmcgdmlldyBrZXkgb25seSJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBzaGllbGRlZCBvbmx5IChTYXBsaW5nIGFuZCBPcmNoYXJkKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBzZWxmLWhvc3RlZCBvbmx5LCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIGFjY291bnQsIG5vIEtZQyJdXSwidmVyaWZpZWQiOiIyMDI2LTExLTAxIiwibG9nbyI6IiIsImluaXRpYWwiOiJaIn0seyJuYW1lIjoiWkdvIiwiaHJlZiI6Imh0dHBzOi8vemdvLmNhc2gvIiwiYW5jaG9yIjoiemdvIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIFNhcGxpbmcgYW5kIE9yY2hhcmQiXSxbIlNlbGYtaG9zdCIsIk5vLCBob3N0ZWQgc2VydmljZSJdLFsiTWVyY2hhbnQgZmVlIiwiUHJlcGFpZCBzZXNzaW9uLCBwcmljZSBub3QgcHVibGlzaGVkIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHN0YXRlZCwgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL3pnby1wcnAyLTQ5NzY3OTAzOWIud2VicCIsImluaXRpYWwiOiJaIn0seyJuYW1lIjoiRmxleGEiLCJocmVmIjoiaHR0cHM6Ly9mbGV4YS5jby8iLCJhbmNob3IiOiJmbGV4YSIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9tZXIgc2VsZi1jdXN0b2R5LCBtZXJjaGFudCBzZXR0bGVzIGluIGZpYXQiXSxbIlNoaWVsZGVkIFpFQyIsIkN1c3RvbWVyIHNwZW5kcyBzaGllbGRlZCwgcmVjZWl2aW5nIHNpZGUgbm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCJdLFsiUmVnaW9ucyAvIEtZQyIsIlVTIGFuZCAzNyBTRVBBIGNvdW50cmllcywgWkVDIGluIEVVIHVuY29uZmlybWVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2ZsZXhhLW1hcmsucG5nIiwiaW5pdGlhbCI6IkYifSx7Im5hbWUiOiJOT1dQYXltZW50cyIsImhyZWYiOiJodHRwczovL25vd3BheW1lbnRzLmlvL3N1cHBvcnRlZC1jb2lucy96Y2FzaC1wYXltZW50cyIsImFuY2hvciI6Im5vd3BheW1lbnRzIiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCBieSBkZWZhdWx0Il0sWyJTaGllbGRlZCBaRUMiLCJObywgdHJhbnNwYXJlbnQgYWRkcmVzcyBvbmx5Il0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMC41JSwgb3IgMSUgd2l0aCBjb252ZXJzaW9uIl0sWyJSZWdpb25zIC8gS1lDIiwiR2xvYmFsIGV4Y2VwdCB3aGVyZSBwcm9oaWJpdGVkLCBubyBLWUMgdG8gc3RhcnQiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiTiJ9LHsibmFtZSI6IlBsaXNpbyDigJQgcGF5bWVudHMgc3VzcGVuZGVkIiwiaHJlZiI6Imh0dHBzOi8vcGxpc2lvLm5ldC8iLCJhbmNob3IiOiJwbGlzaW8iLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvZGlhbCwgZGVzcGl0ZSBtYXJrZXRpbmciXSxbIlNoaWVsZGVkIFpFQyIsIk5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMC41JSBBUEksIDEuNSUgd2hpdGUgbGFiZWwiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBLWUMgdG8gcmVjZWl2ZSJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6IiIsImluaXRpYWwiOiJQIn0seyJuYW1lIjoiQmluYW5jZSBQYXkiLCJocmVmIjoiaHR0cHM6Ly9wYXkuYmluYW5jZS5jb20vZW4iLCJhbmNob3IiOiJiaW5hbmNlLXBheSIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvZGlhbCwgb2ZmLWNoYWluIl0sWyJTaGllbGRlZCBaRUMiLCJObywgc2hpZWxkZWQgZGVwb3NpdHMgcmVqZWN0ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCJGcmVlIHdhbGxldCB0byB3YWxsZXQsIDAuOCUgcGF5b3V0cyJdLFsiUmVnaW9ucyAvIEtZQyIsIkdlby1yZXN0cmljdGVkLCBaRUMgZGVsaXN0ZWQgaW4gRlIsIEVTLCBJVCwgUEwiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIvY29udGVudC1pbWFnZXMvYmluYW5jZXBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn1d]]

### Ka wòle be nànya le kaɖiwo ŋuti

- **Kplɔɖoɖo** nye ne processor la lɔ̃ wò ZEC. Asikplɔ-dzralá menye be ga la yi gakotoku si wò ɖu dzi o.
- **ZEC ɣaɣla** nye ne wòate ŋu axɔ fexexe ɖe pool si ɣaɣla la me. Nuwo ƒe ʋuʋuɖi ko gɔme nye be ga sɔsɔ kple gaɖoƒe ƒe dzesiwo le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi ʋuʋu me.
- **Ɖe dɔwɔnuwo ɖe wò ŋutɔ ƒe kɔmputa dzi** nye ne wòate ŋu azã software la le wò ŋutɔ ƒe kɔmputa dzi, ame aɖeke manɔ wò dome o.
- **Asitsala ƒe adzɔ** medo Zcash ƒe network adzɔ si ame aɖe le be wòaxe le nyawo katã me o.

Ne ame si wɔe meɖe nu aɖe ɖe go o la, ŋɔŋlɔ la gblɔe be "womegblɔ o" alo "womeŋlɔe ɖe go o", eye menye be woɖo nya aɖe ɖe eŋu o. Esia menye nya si gɔme nye "ao" o.

## [CipherPay](https://www.cipherpay.app)

*Xɔ Zcash le mɔxenu me, asikplɔ-dzralá menye o, ezã wò ŋutɔ ƒe nyatakaka ɖeke o, ame aɖeke mele wò dome o.*

Nàɖe CipherPay view-only key, ale be fexexeawo ayi ɖe wò ŋutɔ ƒe gakotoku me, eye emaxɔ ga aɖeke o. Ezã gaɖoƒe ƒe dzesi yeyea le invoice ɖesiaɖe me.

Orchard ko. Sapling mele eme o, eye kpekpeɖeŋu aɖeke si le nuwo ƒe ʋuʋuɖi me mele eme o, togbɔ be repository README gblɔ Sapling hã.

Eƒe asi xɔna 1% le fexexe ɖesiaɖe ŋu, eye ne wò ɖe eŋu le wò ŋutɔ ƒe kɔmputa dzi la, wòaxɔ ga aɖeke o. Eƒe nu katã ƒe source kɔde ʋuʋu me, abe Rust binary si zã SQLite alo Docker image ene. KYC mele eme o, eye wɔnɔviwo mele be woaŋlɔ akɔnta o.

Integrationwo ƒe akpa ɖo Shopify, WooCommerce, REST API, checkout si ame aɖe wɔna na wò, fexexe linkwo, kple QR si wozãna le asi me.

Nu eve siwo wòle be nàbu kpɔ. Wodo eƒe dɔgbedzedze le February 2026, eye security audit aɖeke meɖe go o. Eye le hosted akpa la, dɔwɔla la lɔ wò viewing key, ale be eate ŋu akpɔ wò fexexe. Ne èɖe dɔwɔnuwo ɖe wò ŋutɔ ƒe kɔmputa dzi la, èɖe esia ɖa. Fexexe ɣaɣla hã tsɔna ɖe asi, ale be ne wòdi be wòatrɔ ga la, wɔnɔvi la ele be wòana wò gaɖoƒe ƒe dzesi.

**Womekpɔe mlɔetɔ:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server nye cryptocurrency payment processor si ƒe source kɔde ʋuʋu me, eye wòate ŋu aɖe eŋu le wò ŋutɔ ƒe kɔmputa dzi.*

Esi wòle asikplɔɖoɖo ŋu la, eyae nye mɔ si sesẽ wu. Eƒe gakotoku ƒe backend nye view-only, eye meɖo seed alo key ɣaɣla aɖeke o, ale be ne woɖu server la dzi hã, womate ŋu axɔ wò ga o.

Ɣaɣla ko, eɖo Sapling, Orchard kple Unified Addresses. Nuwo ƒe ʋuʋuɖi ƒe mɔ aɖeke mele eme o, ale be mègaɖo wò ɖoɖowo ɖe eŋu o.

Ne èdi be nàde eŋu la, ele be nàxɔ btcpay-zcash Docker fork le feat/zec branch me, kple viewing key si nàtsɔ ɖe go tso gakotoku aɖe me abe Zkool alo Zingo ene. Le mɔ si wozãna zi geɖe me la, etsoa nya tso remote lightwalletd aɖe me, alo wò ŋutɔ ate ŋu azã Zebra kple lightwalletd.

Nu si wòle be nànya ŋuti: plugin la zã Zcash gakotoku ɖeka na asitsadɔ ɖesiaɖe le instance ɖeka me, ale be mègaɖo eŋu le server si asitsala bubuwo hã zãna dzi o. Wole dɔ wɔm be wò akpa ɖesiaɖe nakpɔ eya ŋutɔ ƒe gakotoku.

Software la ƒe adzɔ mele eme o. Wòaxe Zcash network adzɔ kple hosting ƒe asixɔxɔ si wòaxɔ.

**Womekpɔe mlɔetɔ:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Zcash payment processor si xɔna ga aɖeke o, eye asitsala siwo zãna le Internet dzi la ate ŋu azãe, wòazãe abe Docker container ene alo wòadee eme abe Rust crate ene.*

Processor si xɔna ga aɖeke o, eye eƒe source kɔde ʋuʋu me (MIT), Andrew Arnott wɔe; wò ŋutɔ ezãe xɔ fexexe le eƒe app me.

Ezã incoming viewing key (UIVK) ko. Ete ŋu akpɔ fexexe siwo va, gake mate ŋu azã wo o, ale be ne woɖu server la dzi hã, womate ŋu akɔ wò ga o. Key la nɔ wò ŋutɔ ƒe server dzi, ale be dɔwɔla aɖeke makpɔ wò fexexe o.

Checkout ɖesiaɖe xɔ unified address yeyea si le Sapling kple Orchard ƒe receiverwo, eye nuwo ƒe ʋuʋuɖi tɔ aɖeke mele eme o. Fexexeawo yi ɖe wò ŋutɔ ƒe gakotoku me.

Adzɔ aɖeke mele eme o, akɔnta aɖeke mele eme o, eye meter si tsɔna fia ale si wozã dɔwɔnu la mele eme o. Wòaxe Zcash network adzɔ kple hosting ƒe asixɔxɔ.

Wò ŋutɔ ɖe eŋu: container Docker ɖeka, alo crate Rust le app si wòzãna xoxo me. Exɔ nya tso ɖoɖonu la me le lightwalletd server si wò tia dzi, ale be full node mehiã na wò o.

Eƒe ɖoɖo dze nuŋɔŋlɔ kple kɔde, menye plugin o. Le checkout me, wò nyatakakadzraɖe bia gaɖoƒe ƒe dzesi kple QR kɔde tso dɔwɔnu la me, eye dɔwɔnu la gblɔ na wò nyatakakadzraɖe ne ga la va to webhooks si woɖo dzesi dzi. Npm client aɖe li na JavaScript kple TypeScript backendwo, eye [demo store](https://github.com/nerdcash/zcash-payment-demo-store) si eƒe source kɔde ʋuʋu me li, si nàte ŋu asrɔ̃ tso eme. Shopify alo WooCommerce plugin aɖeke mele eme o, ale be ele be wò ŋutɔ dziɖuɖu nàkpɔ le wò nyatakakadzraɖe ƒe kɔde dzi, alo mɔ̃ ƒe ɖoɖoŋlɔla si kpɔ eŋu nàle esi.

Nu siwo wòle be nàbu kpɔ. Eyae nye yeyea: repository la dze le June 2026, npm client la le version 0.1, release siwo woŋlɔ tag ɖe wo ŋu mele eme o, eye security audit aɖeke meɖe go o. Eƒe API me login aɖeke mele eme o, ale be zãe le private network me, eye mègaɖe eŋu ɖe Internet dzi o. Eye abe fexexe ɣaɣla bubu ene la, ne wòdi be wòatrɔ ga la, wɔnɔvi la ele be wòana wò gaɖoƒe ƒe dzesi.

**Womekpɔe mlɔetɔ:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo nye fexexe ƒe dɔwɔnu si wòzã le Internet browsa me, eye wòɖo ga tso wò asitsala me va wò gbɔ, ame bubu aɖeke mewɔ dɔ le eme o.*

Tɔtrɔ aɖe si wòzã le browsa me, ale be laptop, tablet alo phone ate ŋu atrɔ zu checkout. WooCommerce plugin kple REST API hã li. Vergara Technologies wɔe, eye Zcash Community Grants na eƒe ga, si kpe ɖe tɔtrɔ si tso zcashd va Zebra ŋu hã.

Ga la tsoa asitsala la gbɔ yi wò gakotoku me tẽ, ame aɖeke menɔ mia dome o.

Ɣaɣla, eɖo Sapling kple Orchard to Unified Addresses dzi, eye edze ZIP 321 ɖoɖowo. Nyatakakadzraɖe yeyea aɖeke meɖe go o si gblɔ be eɖoa gaɖoƒe ƒe dzesi siwo le nuwo ƒe ʋuʋuɖi me, ale be nyatakakadzraɖe sia megblɔ fifia be eɖoa wo o.

Mèate ŋu aɖe eŋu le wò ŋutɔ ƒe kɔmputa dzi o. ZGo ɖoa Zcash infrastructure ɖi na wò, eye meɖe ɖoɖoŋlɔ si wòate ŋu azã ɖe go o. Nyatakakadzraɖe la ʋuʋu le dzikpɔla la ŋutɔ ƒe Git server dzi, gake GitLab version si ame geɖe kpɔna la nye 2022 ƒe mirror si xɔ xɔxɔ.

Menye free hã o. ZGo tsɔna prepaid sessionwo, eye ehiã Pro session na WooCommerce, gake fifia wo mate ŋu ade ŋgɔ ɖe pricing page la o, ale be mele be woagblɔ asixɔxɔ aɖeke le afisia o.

**Womekpɔe mlɔetɔ:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa nye fexexe network si na wɔnɔviwo ate ŋu azã digital ga, si ɖo Zcash hã, le asitsadɔme tso gakotoku si wɔnɔvi la kpɔna ŋutɔ me.*

Flexa menye checkout gateway o, ale be menye ɖɔli ɖɔli na zãɖoɖo bubuwo le afisia o. Wɔnɔvi la ʋu gakotoku si zã Flexa, abe Zodl ene, fia kɔde si wozãna zi ɖeka, eye asitsala la tsɔnae. ZEC invoice aɖeke mele eme o, eye plugin aɖeke na e-commerce mele eme o.

Wɔnɔvi la lɔ ŋutɔ eƒe gaƒuƒowo va se ɖe ɣeyiɣi si wòaxe ga. Wò abe asitsala ene mèxɔ ZEC o. Flexa ɖoa ga na wò le ga si wò tia me, ale be womewɔ crypto akpa la le wò ŋuti o.

Flexa ŋutɔ ƒe nyatakakagblɔɖi gblɔ be Zcash integration la na wɔnɔviwo ate ŋu aɖe ga le ZEC ɣaɣla dzi. Gaɖoƒe ƒe dzesi ƒomevi si Flexa xɔna meɖe go le teƒe aɖeke o.

Eƒe adzɔ nye 1% le fexexe ɖesiaɖe ŋu, eye conversion kple asikplɔɖoɖo hã de eme le asixɔxɔ aɖeke megbe o.

Ewɔa dɔ le United States, eye tso July 2026 me la, le SEPA siwo le 37 me kple woƒe anyigba dzi. Womegblɔe o ne ZEC ŋutɔ ate ŋu azã le Europe.

**Womekpɔe mlɔetɔ:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments nye crypto payment gateway si na asitsala ate ŋu axɔ Zcash payments kple gaɖoɖowo le bɔbɔe me.*

Kpekpeɖeŋu aɖeke na ɣaɣla mele eme o. Woƒe nyatakakadzraɖe gblɔ na wò be nàɖo gaɖoƒe ƒe dzesi si le nuwo ƒe ʋuʋuɖi me na Zcash, eye ZEC ko nye ga si wotsɔ ɖe eteƒe vevie le mɔ sia dzi. Fexexe ɖesiaɖe si wòxɔ la le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi ʋuʋu me.

Asikplɔ-dzralá menye o le mɔ si wozãna zi geɖe me. Woƒe FAQ gblɔ be womeɖoa ga ɖe asi o, eye womelɔna private key aɖeke o. Asikplɔ ga aɖe si wòate ŋu azã hã li, ale be kpɔ wò akɔnta ƒe ɖoɖowo ne wòdi be nàkpɔ nyateƒe la.

Adzɔ nye 0.5% ne wòɖo fexexe tẽ, alo 1% ne wòɖo multi-currency, fixed-rate, alo fexexe si asitsala xe adzɔ na la; network adzɔwo hã de ete.

Ewɔa dɔ le xexeame katã, negbe teƒewo si se de asi le wo me. Mèhiã KYC o hafi nàxɔ crypto, ke hã wòhiãe ko hafi nàɖe fiat ga ɖe go.

**Womekpɔe mlɔetɔ:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio nye cryptocurrency payment gateway si ɖe Zcash ƒe kpekpeɖeŋu ɖe go. Wole fexexe ɖoɖo ŋu fifia; kpɔ nyatakaka si ɖe ŋkeke si wɔe le etsɔ.*

> **Wodze fexexe nu — wokpɔe ɖe 12 November 2026.** Plisio ƒe [homepage](https://plisio.net/) gblɔ be wode fexexe siwo woxɔna kple siwo wotsɔna ɖa ɖe nu ɣeyiɣi kpui aɖe me, esime woɖoa dɔɖoɖo ɖo. Dze agbalẽ kple ame si wɔe la hafi nàɖo ga. Eƒe Zcash-ŋuti page la trɔ 404 fifia; esia meɖo eŋu be woɖe ZEC ɖa tso zãɖoɖo me o. Wokpɔ adzɔ, asikplɔɖoɖo kple gaɖoƒe ƒe dzesi ŋuti nyatakakawo si le anyi la mlɔetɔ le 29 July 2026, eye womekpɔ wo ake o.

Bu eŋu be asikplɔ-dzralá. Plisio ƒe marketing gblɔ be asikplɔ-dzralá menye o, gake eƒe help pagewo ŋutɔ gblɔ ga si wòle platform la dzi, cold storage kple mɔ si wozãna ɖe ga ɖe go. Womeɖo asikplɔ-dzralá menye o la nyateƒe ɖeɖe o.

Plisio megblɔ akpa aɖeke be kaŋ Zcash gaɖoƒe ƒe dzesi ƒomeviwo wozãna o, ale be bu eŋu be nuwo ƒe ʋuʋuɖi tsɔ va se ɖe esime ame aɖe ɖo eŋu.

Gakotoku la xɔna ga aɖeke o, gateway kple API ƒe asi nye 0.5%, eye White Label ƒe asi nye 1.5%. White Label nye mɔ si wozãna trɔa hosted dɔwɔnu la ƒe ŋkɔ, menye be wò ŋutɔ ɖe eŋu le wò kɔmputa dzi o.

Mèhiã KYC o hafi nàxɔ fexexe, eye teƒe siwo womeɖe asi na o ƒe ŋkɔwo meɖe go o.

**Womekpɔe mlɔetɔ:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay nye cryptocurrency payment platform si lɔ̃ Zcash payments.*

Binance ƒoa ZEC si woɖo tso gaɖoƒe si ɣaɣla la me ɖa. Eƒe fexexe ɖeɖe siae na wodzi TEX addresswo.

Asikplɔ-dzralá blibo. Fexexeawo yia tso ɖoɖonu dzi le Binance Pay gakotokuwo dome, eye wòhiã akɔnta si woɖo eƒe nyateƒe ɖe eŋu le Binance.

Gakotokuwo dome ƒe gaɖoɖo xɔna ga aɖeke o, asitsala ƒe gaɖeɖewo ƒe asi nye 0.8%, eye 5 USD nye eƒe akpa taɖoɖo; asitsala si zã Mini Program ƒe asi nye 1%.

Kpɔ ne ète ŋu azãe le afi si nèle hafi nàde ŋu ɖe eŋu. Binance Pay mewɔa dɔ le dukɔwo kple dɔwɔɖoɖo aɖewo me o, ZEC wodee ɖa le France, Spain, Italy kple Poland wɔnɔviwo ƒe zãɖoɖo me tso 2023, eye MiCA kpe ɖe EEA me ƒe dɔwɔwɔ ŋu.

**Womekpɔe mlɔetɔ:** 2026-07-29

## Mexɔa ZEC fifia o

Wode eve siawo ɖe afisia xoxo. Wokpɔ ame ɖesiaɖe ƒe ga ƒe ŋkɔwo ƒe list si dɔwɔna la dzi le 29 July 2026, eye Zcash mele eve siawo katã me fifia o.

**CoinPayments** meɖo ZEC ɖe eƒe v2 coin list me o, eƒe list xoxo me o, alo eƒe live currencies API me o; eye eƒe Zcash article la trɔ yi homepage dzi fifia.

**CoinGate** meɖo ZEC ɖe ga siwo wòlɔ̃ ƒe page me o, alo eƒe public API me o. Womeɖe nyatakaka aɖeke ɖe eŋu be woɖe ga la ɖa o, ale be womanya nu si na woɖe ɖa kple ɣeyiɣi si wɔe o.

Ne woɖe Zcash gava ɖo, gbugbɔ ɖee ɖe afisia kple ɣeyiɣi yeyea si womekpɔe le.

## Mɔ si wozãna ɖo nyatakakadzraɖe sia le nyateƒe me

Privacy coinwo ƒe kpekpeɖeŋu trɔna, ale be nyatakakadzraɖe sia nɔa nyateƒe me va se ɖe esi womekpɔe mlɔetɔ. Ne èkpɔe:

1. Kpɔ ame si wɔe la ŋutɔ ƒe ga ƒe ŋkɔwo ƒe list alo API. Ame bubuwo ƒe listwo meɖo nyateƒe o na processor eve siwo wode ɖa xoxo.
2. Kpɔ gaɖoƒe ƒe dzesi ƒomevi siwo Zcash lɔ̃. "Lɔ̃ Zcash" gɔme nye zi geɖe be gaɖoƒe ƒe dzesi si le nuwo ƒe ʋuʋuɖi me ko.
3. Trɔ ɣeyiɣi si womekpɔe le table la me kple ame si wɔe la ƒe akpa me.
