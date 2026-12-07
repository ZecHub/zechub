[![Modifica pagina](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Messaggistica sicura

Un servizio di messaggistica sicuro mantiene il contenuto di una conversazione leggibile solo dalle persone che vi partecipano. Questa pagina spiega cosa offre la crittografia end-to-end (E2EE), quali sono i suoi limiti e quattro modi per scambiarsi messaggi in privato, incluso l'invio di messaggi cifrati con Zcash stesso.

## Cosa fa la crittografia end-to-end

Con la E2EE, i messaggi vengono cifrati sul dispositivo del mittente e decifrati solo su quello del destinatario. Il fornitore dell'app e chiunque sorvegli la rete possono trasportare il messaggio, ma non leggerlo.

- **Privacy.** Solo il destinatario previsto può leggere il contenuto, nemmeno l'azienda che gestisce il servizio.
- **Sicurezza.** I dati intercettati restano illeggibili durante il transito e sui server del fornitore, a meno che qualcuno non abbia le chiavi.
- **Controllo.** Decidi tu chi custodisce i tuoi messaggi, file e chiavi.

> **Conosci i limiti.** La E2EE protegge il contenuto, non tutto ciò che lo circonda. A seconda dell'app, il fornitore potrebbe comunque vedere chi parla con chi, quando e da dove. Inoltre non protegge un telefono già compromesso né i messaggi salvati in un backup non protetto. Scegli un'app in base a ciò che nasconde, non solo alla parola «cifrato».

## Confronto tra le opzioni

| Opzione | Account necessario | A cosa serve | Da sapere |
| --- | --- | --- | --- |
| Memo cifrati di Zcash | Un wallet Zcash | Brevi note private inviate con un pagamento schermato | 512 byte per transazione, piccola commissione, consegna in almeno un blocco |
| Signal | Numero di telefono per registrarsi | Chat e chiamate private di tutti i giorni | Gratuito; i nomi utente permettono di non condividere il proprio numero con i contatti |
| Bison Relay | Nessuno | Messaggistica senza account e con metadati minimi | Ogni messaggio viene pagato singolarmente tramite la rete Lightning di Decred |
| Session | Nessuno (né telefono né email) | Chat con metadati minimi e instradamento onion | Problemi di finanziamento nel 2026; vedi la nota qui sotto |

## Memo cifrati di Zcash

I wallet desktop e mobile di Zcash possono inviare un messaggio cifrato insieme a una transazione schermata. Il memo può essere lungo fino a 512 byte e la commissione è inferiore a un centesimo di dollaro USA. A causa del modo in cui vengono rilevate le transazioni schermate e della frequenza con cui vengono prodotti i blocchi, un messaggio può impiegare un minuto o più per arrivare.

![Memo cifrati di Zcash](/content-images/Zcash-1177103374-7bca37eb4d.webp)

Ottieni un wallet su [z.cash/portafogli](https://z.cash/wallets).

## Signal

Signal è un servizio di messaggistica gratuito e facile da usare, con crittografia end-to-end. Non richiede alcuna esperienza pregressa ed è una buona scelta predefinita per la maggior parte delle persone che desiderano chat e chiamate private.

![App Signal](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Scarica Signal](https://signal.org/download/)

## Bison Relay

Bison Relay è stato lanciato nel 2022 e non richiede account. Ogni messaggio inviato e ricevuto viene pagato singolarmente tramite la rete Lightning di Decred. L'obiettivo è eliminare gli account, ridurre al minimo i metadati e rendere più difficile la censura.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Scarica Bison Relay](https://bisonrelay.org/download)

## Session

Session è un servizio di messaggistica con crittografia end-to-end progettato per ridurre al minimo i metadati sensibili. Si crea un account senza numero di telefono né indirizzo email e i messaggi viaggiano attraverso una rete con instradamento onion, così nessun server centrale vede il tuo indirizzo IP insieme ai tuoi messaggi.

![App Session](/content-images/logo-black-9e799f2b06.webp)

> **Stato.** Nell'aprile 2026 la Session Technology Foundation ha dichiarato che il personale retribuito aveva smesso di lavorare e che le donazioni avrebbero coperto solo i servizi critici fino all'8 luglio 2026, lasciando ai volontari la manutenzione dell'app ([It's FOSS](https://itsfoss.com/news/session-call-for-donations/)). Nell'ottobre 2026 ha pubblicato la specifica del Protocollo v2, che introduce la forward secrecy e la crittografia post-quantistica, ma la v2 non era ancora stata distribuita completamente ([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). Verifica lo stato attuale del progetto prima di farvi affidamento.

[Ottieni sessione](https://getsession.org)