<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# VPN e dVPN

Una VPN nasconde il tuo traffico al tuo provider Internet e alla tua rete inviandolo attraverso un server gestito da qualcun altro. Una VPN decentralizzata (dVPN) distribuisce questo compito tra molti nodi indipendenti. Questa pagina spiega la differenza, cosa considerare quando se ne sceglie una e quali servizi puoi pagare con Zcash.

> **Verifica prima di pagare.** Diversi servizi che in passato erano elencati qui come accettanti Zcash non lo accettano più. Le opzioni di pagamento cambiano, quindi verifica nella pagina di pagamento del provider prima di inviare fondi.

## VPN o dVPN?

| | VPN tradizionale | VPN decentralizzata (dVPN) |
| --- | --- | --- |
| Come funziona | Un tunnel crittografato dal tuo dispositivo a un server gestito dal provider | Il traffico viene instradato attraverso una rete di nodi indipendenti, spesso con incentivi basati su blockchain |
| Cosa nasconde | La tua attività agli hacker, al tuo ISP e alle reti locali | Lo stesso, e per un singolo soggetto è più difficile osservare l'intero percorso |
| Principale rischio di fiducia | Devi fidarti che il provider non registri né condivida il tuo traffico | La fiducia è distribuita, ma la qualità dei nodi e gli incentivi variano |
| Censura | I server possono essere bloccati o obbligati a collaborare | Maggiore resistenza, poiché nessuna autorità centrale controlla la rete |
| Usi comuni | Navigazione privata, contenuti soggetti a restrizioni geografiche, protezione sulle reti Wi-Fi pubbliche | Gli stessi, oltre alla resistenza alla censura |

![immagine223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Cosa cercare in una VPN

1. **Crittografia forte.** Usa protocolli moderni come WireGuard o OpenVPN.
2. **Una politica di non conservazione dei log,** preferibilmente sottoposta a verifica indipendente.
3. **Giurisdizione.** Verifica dove ha sede il provider e quali leggi sulla conservazione dei dati si applicano.
4. **Un kill switch,** che interrompe la connessione se la VPN si disconnette, evitando così eventuali fughe di dati.
5. **Protezione dalle fughe** di DNS e WebRTC.
6. **Posizioni dei server,** per accedere a contenuti di altre regioni e ridurre la latenza.
7. **Prezzo e funzionalità,** così che il piano sia adatto al tuo utilizzo.

## Pagare con Zcash

### NymVPN

[NymVPN](https://nym.com/) è una VPN decentralizzata che può instradare il traffico attraverso una mixnet. Non richiede informazioni personali e accetta ZEC schermato al momento del pagamento tramite BTCPay ([come pagare](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Invia da un **indirizzo schermato.** L'invio da un indirizzo trasparente può comunque funzionare, ma in tal caso l'indirizzo e l'importo sono pubblici sulla blockchain. Al momento della guida di Nym, gli indirizzi unificati non erano supportati.
- Invia l'importo esatto indicato, poi attendi una conferma, di solito pochi minuti. L'abbonamento verrà accreditato e potrai creare il tuo codice di accesso.
- Chiunque può gestire un nodo e ottenere ricompense, mantenendo così la rete decentralizzata.

Per instradare il traffico di un wallet Zcash attraverso Nym, consulta [Instrada il traffico del wallet Zcash attraverso la mixnet Nym](/guides/nym-mixnet-wallet-setup). Per la configurazione, consulta [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) ha annunciato il supporto ai pagamenti schermati in Zcash nel 2018 ([annuncio](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Non abbiamo potuto verificare se siano ancora disponibili, quindi controlla la pagina di pagamento.

## VPN per la privacy che non accettano ZEC

Questi servizi sono spesso consigliati per la privacy, ma nelle loro pagine di pagamento non è elencato Zcash.

| Servizio | Cosa accetta |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning e contanti. Gli account sono identificati da un numero casuale, senza dati personali. |
| [NordVPN](https://nordvpn.com/) | Criptovalute tramite CoinGate: Bitcoin, Ethereum, Litecoin, stablecoin e Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin tramite BitPay. |

Se usi uno di questi servizi, puoi prima acquistare la moneta che accetta con ZEC tramite un servizio di swap. Consulta [Scambi centralizzati](/using-zcash/centralized-swaps) e tieni presente che questo può collegare il pagamento a te.