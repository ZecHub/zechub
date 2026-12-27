<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) è un pacchetto software crittografico che consente comunicazioni sicure attraverso canali non sicuri. PGP usa una combinazione di crittografia e firme digitali per garantire che solo il destinatario previsto possa leggere un messaggio e che il mittente sia davvero chi dice di essere.

> **Conosci i limiti.** PGP crittografa il corpo di un messaggio e gli eventuali allegati. Non nasconde chi scrive a chi né l'oggetto del messaggio, e non garantisce la forward secrecy: chiunque ottenga in seguito la tua chiave privata può leggere i vecchi messaggi salvati sul disco. Per le chat in tempo reale, consulta [i sistemi di messaggistica sicura](/privacy-tools/secure-messengers).

## Strumenti

| Strumento | Piattaforma | Note |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | L'implementazione di riferimento gratuita e open source. Su Windows è incluso in [Gpg4win](https://www.gpg4win.org/), mentre su macOS è incluso in [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | Il supporto per OpenPGP è integrato dalla versione 78, quindi non serve alcun software aggiuntivo. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Estensione per browser gratuita e open source che aggiunge PGP ai servizi di webmail come Gmail. |

Altre opzioni sono elencate su [openpgp.org/software](https://www.openpgp.org/software/).

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Genera le tue chiavi

PGP usa una coppia di chiavi: una **chiave pubblica** da condividere e una **chiave privata** da tenere segreta.

<PointList>

<PointItem n="1" title="Apri il tuo software PGP">

Usa uno degli strumenti qui sopra.

</PointItem>

<PointItem n="2" title="Crea una nuova chiave">

Fai clic su **Generate Key** e inserisci il tuo nome e indirizzo email.

</PointItem>

<PointItem n="3" title="Scegli il tipo di chiave">

Accetta l'impostazione predefinita moderna (Curve25519), se il tuo software la offre. Se scegli RSA, usa almeno 3072 bit; 4096 è una lunghezza comune. Una chiave più lunga è più robusta, ma solo fino a un certo punto.

</PointItem>

<PointItem n="4" title="Proteggila con una passphrase">

Fai clic su **Generate**. La passphrase che imposti crittografa la tua chiave privata sul disco, quindi scegline una lunga e univoca.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Usa PGP per le email

Per scrivere a qualcuno, ti serve la sua **chiave pubblica**. Il tuo strumento PGP la usa per crittografare il messaggio, che diventa illeggibile per chiunque non abbia la **chiave privata** del destinatario. Il destinatario lo decrittografa con la propria chiave privata.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Crittografa un'email

1. Apri il tuo software PGP e l'email che vuoi crittografare.
2. Seleziona la chiave pubblica del destinatario.
3. Fai clic su **Encrypt**.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Decrittografa un'email

1. Apri il tuo software PGP e l'email crittografata.
2. Fai clic su **Decrypt**.
3. Inserisci la tua passphrase. La tua chiave privata rimane nel tuo portachiavi; non incollarla da nessuna parte.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Buone pratiche

- **Tieni al sicuro la tua chiave privata.** È la parte più importante della coppia. Chiunque la ottenga può leggere tutti i messaggi crittografati con la tua chiave pubblica.
- **Proteggila con una passphrase robusta.** La passphrase impedisce a chi copia il file della tua chiave di usarla.
- **Condividi la tua chiave pubblica con persone di cui ti fidi**, direttamente o tramite un keyserver PGP, e verifica la sua impronta con il proprietario usando un altro canale prima di farci affidamento.
- **Crea un certificato di revoca** quando generi la chiave e conservalo offline, così potrai ritirare la chiave se viene smarrita o rubata.
- **Mantieni aggiornato il software.** Gli aggiornamenti correggono bug e problemi di sicurezza.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Dove si usa PGP in Zcash

PGP è anche il sistema usato per firmare alcune release software di Zcash. La [guida alla verifica](/guides/verifying-zcash-releases) spiega come controllare una firma di GPG prima di eseguire un download.
