<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/GrapheneOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# GrapheneOS

GrapheneOS è un sistema operativo mobile open source e senza scopo di lucro, incentrato su privacy e sicurezza. Esegue le app Android di tutti i giorni, ma rafforza le aree prese di mira dagli aggressori: la sandbox delle app, le mitigazioni degli exploit e il modello delle autorizzazioni, senza rendere il telefono più difficile da usare. Per un utente Zcash, è un’ottima base per l’autocustodia mobile: abbinalo a un wallet schermato mantenuto attivamente e a buone pratiche operative.

> **Dispositivi supportati.** GrapheneOS si installa solo sui telefoni Pixel Google supportati. Motorola ha annunciato una partnership con la fondazione GrapheneOS all’MWC 2026 ([Android Authority](https://www.androidauthority.com/grapheneos-motorola-partnership-announced-3645710)), ma non è ancora stato indicato alcun telefono. Prima di acquistare un dispositivo, consulta [pagina ufficiale di installazione](https://grapheneos.org/install/web) per l’elenco aggiornato.

## Cosa offre

- **Sandbox delle app rafforzata.** Le app sono isolate le une dalle altre più rigorosamente che su Android di serie, limitando ciò a cui può accedere un’app compromessa.
- **Mitigazioni degli exploit.** Il rafforzamento della sicurezza della memoria e le protezioni basate sul compilatore riducono le classi più comuni di vulnerabilità.
- **Avvio verificato.** Le chiavi protette dall’hardware consentono al telefono di verificare che il sistema operativo non sia stato manomesso.
- **Autorizzazioni granulari.** Puoi controllare a cosa può accedere ogni app, incluse le autorizzazioni Rete e Sensori per singola app; una dashboard per la privacy mostra quali risorse sono state usate dalle app.
- **Protezione della porta USB.** La porta USB è limitata mentre il telefono è bloccato, bloccando una via comune per gli attacchi forensi e quelli basati sui cavi.
- **Crittografia predefinita.** La memoria del dispositivo è crittografata fin da subito.
- **Aggiornamenti di sicurezza rapidi.** Le patch vengono rilasciate regolarmente, così puoi beneficiare delle protezioni più recenti.
- **Browser rafforzato e poche app preinstallate.** Il browser predefinito, Vanadium, è progettato per la sicurezza e per contrastare il tracciamento; inoltre, il sistema include un numero minimo di software per ridurre la superficie di attacco.

## Installare GrapheneOS

Usa esclusivamente le guide ufficiali all’installazione. Sono disponibili due metodi supportati:

| Metodo | Ideale per | Guida |
| --- | --- | --- |
| Installer WebUSB | La maggior parte delle persone; funziona in un browser supportato | [Guida all’installazione web](https://grapheneos.org/install/web) |
| Riga di comando | Utenti esperti che vogliono il pieno controllo | [Guida all'installazione della CLI](https://grapheneos.org/install/cli) |

Entrambi richiedono un Pixel supportato, un cavo USB (A o C) e spazio libero sufficiente sul computer. L’elenco dei sistemi operativi e dei browser supportati cambia a ogni versione, quindi leggi i prerequisiti sulla pagina ufficiale ([web](https://grapheneos.org/install/web#prerequisites), [Interfaccia a riga di comando](https://grapheneos.org/install/cli#prerequisites)) invece di affidarti a una copia riportata qui. Il metodo da riga di comando è sconsigliato, a meno che tu non abbia familiarità con esso.

## Buone pratiche

**Il dispositivo**

- Mantieni aggiornato il sistema operativo e imposta un PIN o una password robusti e univoci.
- Usa una schermata di blocco sicura anziché lasciare il telefono sbloccato.
- Esegui backup regolari nel caso in cui il telefono venga smarrito o danneggiato.
- Non eseguire il root del telefono né sbloccare il bootloader oltre quanto richiesto dall’installer: ciò indebolisce le protezioni descritte sopra.

**App e account**

- Concedi a ogni app solo le autorizzazioni necessarie e controllale di tanto in tanto.
- Installa app da fonti verificabili e disinstalla quelle che non usi più o di cui non ti fidi.
- Attiva l’autenticazione a due fattori sui tuoi account online; un [chiave di sicurezza hardware](/privacy-tools/2fa-hardware-devices) è l’opzione più sicura.
- Rivedi le impostazioni predefinite e configúrale in base alle tue preferenze in materia di privacy.

**Rete e posizione**

- Fai attenzione quando usi il Wi-Fi pubblico e ricorri a una VPN quando necessario.
- Limita l’accesso alla posizione per ciascuna app.
- Considera possibili tentativi di phishing i link e gli allegati non richiesti.

**Comunità**

- Il team e il forum di GrapheneOS sono i luoghi migliori per trovare aggiornamenti e consigli sulla sicurezza: [contatta il team](https://grapheneos.org/contact).

## Pagine correlate

- [Messaggistica sicura](/privacy-tools/secure-messengers): comunicazioni private su un dispositivo rafforzato
- [Crittografia PGP](/privacy-tools/pgp-encryption): posta crittografata e scambio di file
- [VPN e DVPN](/privacy-tools/vpn-and-dvpn): privacy a livello di rete sui dispositivi mobili
- [Browser web](/privacy-tools/web-browsers): scegliere e rafforzare un browser mobile