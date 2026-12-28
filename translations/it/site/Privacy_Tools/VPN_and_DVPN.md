<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>



# VPN e dVPN

Una VPN nasconde il tuo traffico al tuo provider Internet e alla tua rete instradandolo attraverso un server gestito da qualcun altro. Una VPN decentralizzata (dVPN) distribuisce questo compito tra molti nodi indipendenti. Questa pagina spiega la differenza, cosa valutare quando ne scegli una e quali servizi puoi pagare con Zcash.

> **Controlla prima di pagare.** Diversi servizi che un tempo erano elencati qui come accettanti Zcash oggi non lo accettano. Le opzioni di pagamento cambiano, quindi verifica la pagina di pagamento del provider prima di inviare fondi.

## VPN o dVPN?

| | VPN tradizionale | VPN decentralizzata (dVPN) |
| --- | --- | --- |
| Come funziona | Un tunnel crittografato dal tuo dispositivo a un server gestito dal provider | Il traffico viene instradato attraverso una rete di nodi indipendenti, spesso con incentivi basati sulla blockchain |
| Cosa nasconde | La tua attività agli hacker, al tuo ISP e alle reti locali | Lo stesso, ed è più difficile per una singola entità osservare l'intero percorso |
| Principale rischio di fiducia | Devi fidarti che il provider non registri né condivida il tuo traffico | La fiducia è distribuita, ma la qualità dei nodi e gli incentivi variano |
| Censura | I server possono essere bloccati o obbligati a conformarsi | Più resistente, poiché nessuna autorità centrale controlla la rete |
| Usi comuni | Navigazione privata, contenuti con restrizioni geografiche, protezione sulle reti Wi-Fi pubbliche | Gli stessi, con in più la resistenza alla censura |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Cosa valutare in una VPN

1. **Crittografia robusta.** Usa protocolli moderni come WireGuard o OpenVPN.
2. **Una politica di mancata registrazione dei log,** idealmente sottoposta a una verifica indipendente.
3. **Giurisdizione.** Controlla dove ha sede il provider e quali leggi sulla conservazione dei dati si applicano.
4. **Un kill switch,** che interrompe la connessione se la VPN si disconnette, evitando fughe di dati.
5. **Protezione dalle fughe di dati** DNS e WebRTC.
6. **Posizioni dei server,** per accedere a contenuti in altre regioni e ridurre la latenza.
7. **Prezzo e funzionalità,** così il piano è adatto al modo in cui lo userai.

## Pagare con Zcash

### NymVPN

[NymVPN](https://nym.com/) è una VPN decentralizzata che può instradare il traffico attraverso una mixnet. Non chiede informazioni personali e accetta ZEC schermati al pagamento tramite BTCPay ([come pagare](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Invia da un **indirizzo schermato.** Inviare da un indirizzo trasparente può comunque funzionare, ma in tal caso l'indirizzo e l'importo sono pubblici sulla blockchain. Al momento della guida di Nym, gli indirizzi unificati non erano supportati.
- Invia l'importo esatto indicato, poi attendi una conferma, che di solito richiede qualche minuto. Il tuo abbonamento viene accreditato e puoi creare il codice di accesso.
- Chiunque può gestire un nodo e guadagnare ricompense, mantenendo così decentralizzata la rete.

Per instradare il traffico del portafoglio Zcash attraverso Nym, consulta [Instradare il traffico del portafoglio Zcash attraverso la mixnet di Nym](/guides/nym-mixnet-wallet-setup). Per la configurazione, consulta [VPN Nym](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) ha annunciato il supporto ai pagamenti schermati in Zcash nel 2018 ([annuncio](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Non siamo riusciti a verificare se sia ancora disponibile, quindi controlla la sua pagina di pagamento.

## VPN per la privacy che non accettano ZEC

Questi servizi sono spesso consigliati per la privacy, ma le loro pagine di pagamento non elencano Zcash.

| Servizio | Cosa accetta |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning e contanti. Gli account sono identificati da un numero casuale, senza dati personali. |
| [NordVPN](https://nordvpn.com/) | Criptovalute tramite CoinGate: Bitcoin, Ethereum, Litecoin, stablecoin e Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin tramite BitPay. |

Se ne usi una, puoi prima acquistare la criptovaluta accettata con ZEC tramite un servizio di scambio. Consulta [Scambi centralizzati](/using-zcash/centralized-swaps) e tieni presente che così il pagamento potrebbe essere collegato a te.
