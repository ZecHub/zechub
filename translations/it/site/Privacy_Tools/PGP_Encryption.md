<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) è un pacchetto software crittografico che consente comunicazioni sicure su canali non sicuri. PGP usa una combinazione di crittografia e firme digitali per garantire che solo il destinatario previsto possa leggere un messaggio e che il mittente sia chi dice di essere.

> **Conosci i limiti.** PGP cifra il corpo di un messaggio e gli eventuali allegati. Non nasconde chi scrive a chi, né l’oggetto del messaggio, e non offre la segretezza in avanti: chiunque entri in possesso della tua chiave privata in seguito può leggere i vecchi messaggi salvati su disco. Per le chat in tempo reale, vedi [App di messaggistica sicure](/privacy-tools/secure-messengers).

## Strumenti

| Strumento | Piattaforma | Note |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | L’implementazione di riferimento gratuita e open source. Su Windows include [Gpg4win](https://www.gpg4win.org/), su macOS [GPG Suite](https://gpgtools.org/). |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | Il supporto OpenPGP è integrato dalla versione 78, quindi non serve altro software. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Estensione per browser gratuita e open source che aggiunge PGP ai servizi di webmail come Gmail. |

Altre opzioni sono elencate in [openpgp.org/software](https://www.openpgp.org/software/).

![Strumenti PGP](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## Genera le tue chiavi

PGP usa una coppia di chiavi: una **chiave pubblica** da condividere e una **chiave privata** da tenere segreta.

<PointList>

<PointItem n="1" title="Open your PGP software">

Usa uno degli strumenti qui sopra.

</PointItem>

<PointItem n="2" title="Create a new key">

Fai clic su **Genera chiave** e inserisci il tuo nome e indirizzo email.

</PointItem>

<PointItem n="3" title="Choose the key type">

Accetta l’impostazione predefinita moderna (Curve25519), se il tuo software la offre. Se scegli RSA, usa almeno 3072 bit; 4096 è una scelta comune. Una chiave più lunga è più robusta, ma solo fino a un certo punto.

</PointItem>

<PointItem n="4" title="Protect it with a passphrase">

Fai clic su **Genera**. La passphrase che imposti cifra la tua chiave privata su disco, quindi scegline una lunga e univoca.

</PointItem>

</PointList>

![Genera chiavi](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## Usa PGP per le email

Per scrivere a qualcuno, ti serve la sua **chiave pubblica**. Il tuo strumento PGP la usa per cifrare il messaggio, che diventa illeggibile a chiunque non abbia la **chiave privata** del destinatario. Il destinatario lo decifra con la propria chiave privata.

![Email PGP](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### Cifrare un’email

1. Apri il software PGP e l’email che vuoi cifrare.
2. Seleziona la chiave pubblica del destinatario.
3. Fai clic su **Cifra**.

![Crittografa l'e-mail](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Flusso di crittografia](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### Decifrare un’email

1. Apri il software PGP e l’email cifrata.
2. Fai clic su **Decifra**.
3. Inserisci la tua passphrase. La tua chiave privata resta nel tuo portachiavi; non devi incollarla da nessuna parte.

![Decripta l'email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## Buone pratiche

- **Custodisci la tua chiave privata con cura.** È la parte più importante della coppia. Chiunque ne entri in possesso può leggere ogni messaggio cifrato con la tua chiave pubblica.
- **Proteggila con una passphrase robusta.** La passphrase impedisce a chi copia il file della tua chiave di usarlo.
- **Condividi la tua chiave pubblica con persone di cui ti fidi**, direttamente o tramite un server di chiavi PGP, e verifica la sua impronta digitale con il proprietario attraverso un altro canale prima di farvi affidamento.
- **Crea un certificato di revoca** quando generi la chiave e conservalo offline, così potrai ritirare la chiave in caso di smarrimento o furto.
- **Mantieni aggiornato il software.** Gli aggiornamenti correggono bug e problemi di sicurezza.

![Migliori pratiche 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Migliori pratiche 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Dove si usa PGP in Zcash

PGP viene usato anche per firmare alcune release software di Zcash. [guida alla verifica](/guides/verifying-zcash-releases) spiega come verificare una firma di GPG prima di eseguire un download.