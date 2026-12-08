[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Messaggistica sicura

Un servizio di messaggistica sicuro fa sì che il contenuto di una conversazione sia leggibile solo dalle persone che vi partecipano. Questa pagina spiega cosa ti offre la crittografia end-to-end (E2EE), quali sono i suoi limiti e quattro modi per scambiarti messaggi in privato, incluso l'invio di messaggi crittografati con Zcash.

## Cosa fa la crittografia end-to-end

Con la E2EE, i messaggi vengono crittografati sul dispositivo di chi li invia e decrittografati solo su quello di chi li riceve. Il fornitore dell'app e chiunque sorvegli la rete possono trasmettere il messaggio, ma non leggerlo.

- **Privacy.** Solo il destinatario previsto può leggere il contenuto, nemmeno l'azienda che gestisce il servizio.
- **Sicurezza.** I dati intercettati restano illeggibili durante il trasferimento e sui server del fornitore, a meno che qualcuno non abbia le chiavi.
- **Controllo.** Decidi tu chi conserva i tuoi messaggi, file e chiavi.

> **Conosci i limiti.** La E2EE protegge il contenuto, non tutto ciò che lo circonda. A seconda dell'app, il fornitore potrebbe comunque vedere chi parla con chi, quando e da dove. Inoltre, non protegge un telefono che è già stato compromesso né i messaggi salvati in un backup non protetto. Scegli un'app in base a ciò che nasconde, non solo perché si definisce "crittografata".

## Confronto tra le opzioni

| Opzione | Account necessario | Ideale per | Cose da sapere |
| --- | --- | --- | --- |
| Zcash memo crittografati | Un portafoglio Zcash | Brevi note private inviate insieme a un pagamento schermato | 512 byte per transazione, commissione ridotta, consegna in almeno un blocco |
| Signal | Numero di telefono per registrarti | Chat e chiamate private di tutti i giorni | Gratis; i nomi utente ti permettono di evitare di condividere il tuo numero con i contatti |
| Bison Relay | Nessuno | Messaggistica senza account e con metadati minimi | Ogni messaggio inviato e ricevuto è a pagamento sulla rete Lightning di Decred |
| Session | Nessuno (né telefono né email) | Chat con metadati minimi e onion routing | Problemi di finanziamento nel 2026; leggi la nota qui sotto |

## Memo crittografati di Zcash

I portafogli desktop e mobile di Zcash possono inviare un messaggio crittografato insieme a una transazione schermata. Il memo può contenere fino a 512 byte e la commissione è inferiore a un centesimo di dollaro. A causa del modo in cui vengono rilevate le transazioni schermate e della frequenza con cui vengono prodotti i blocchi, un messaggio può impiegare un minuto o più per arrivare.

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

Procurati un portafoglio su [z.cash/wallets](https://z.cash/wallets).

## Signal

Signal è un servizio di messaggistica gratuito e facile da usare, con crittografia end-to-end. Non serve alcuna esperienza precedente ed è una buona scelta predefinita per la maggior parte delle persone che vogliono chat e chiamate private.

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Scarica Signal](https://signal.org/download/)

## Bison Relay

Bison Relay è stato lanciato nel 2022 e non richiede account. Ogni messaggio inviato e ricevuto viene pagato singolarmente sulla rete Lightning di Decred. L'obiettivo è eliminare gli account, ridurre al minimo i metadati e rendere più difficile la censura.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Scarica Bison Relay](https://bisonrelay.org/download)

## Session

Session è un servizio di messaggistica con crittografia end-to-end, progettato per ridurre al minimo i metadati sensibili. Crei un account senza numero di telefono né indirizzo email e i messaggi viaggiano attraverso una rete con onion routing, così nessun server centrale vede il tuo indirizzo IP insieme ai tuoi messaggi.

![Session App](/content-images/logo-black-9e799f2b06.webp)

> **Stato.** Nell'aprile 2026, la Session Technology Foundation ha dichiarato che il personale retribuito aveva smesso di lavorare e che le donazioni coprivano solo i servizi essenziali fino all'8 luglio 2026, lasciando ai volontari il compito di mantenere l'app ([It's FOSS](https://itsfoss.com/news/session-call-for-donations/)). Nell'ottobre 2026 ha pubblicato le specifiche del Protocol v2, che aggiungono la forward secrecy e la crittografia post-quantistica, ma la versione 2 non era ancora stata distribuita completamente ([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). Verifica lo stato attuale del progetto prima di farci affidamento.

[Scarica Session](https://getsession.org)
