<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Επεξεργασία σελίδας"/>
</a>

# MetaMask Zcash Snap Οδηγός ενσωμάτωσης

> Κράτησε και στείλε θωρακισμένα ZEC από την επέκταση προγράμματος περιήγησης MetaMask, χρησιμοποιώντας το Zcash Snap του ChainSafe και το διαδικτυακό πορτοφόλι WebZjs.

## Με λίγα λόγια

* Το ChainSafe Zcash Snap προσθέτει θωρακισμένες ZEC στο MetaMask για υπολογιστές (Chrome, Edge, Firefox). Δεν χρειάζεται ξεχωριστό λογισμικό Zcash.
* Τα κλειδιά Zcash προκύπτουν από τη φράση ανάκτησης MetaMask. Αυτή η φράση προστατεύει πλέον τόσο τα ETH όσο και τα ZEC σου.
* Διαχειρίζεσαι τα ZEC μέσω του πορτοφολιού WebZjs στη διεύθυνση webzjs.red.dev, όχι στη δική του λίστα περιουσιακών στοιχείων του MetaMask.
* Ο λογαριασμός σου αποκτά μια ενοποιημένη διεύθυνση, ώστε όσοι σου στέλνουν χρήματα να σε πληρώνουν μέσω του πιο ιδιωτικού pool που υποστηρίζουν.
* Βάλε χρήματα στον λογαριασμό κάνοντας swap (για παράδειγμα, από ETH σε ZEC) ή κάνοντας ανάληψη ZEC από ένα ανταλλακτήριο προς τη θωρακισμένη διεύθυνσή σου.
* Ανάκτηση: εγκατάστησε ξανά το MetaMask και το Snap, έπειτα εισήγαγε την υπάρχουσα φράση ανάκτησής σου.

## Βασική εξήγηση

Ένα MetaMask Snap είναι ένα μικρό πρόσθετο σε απομονωμένο περιβάλλον, που προσθέτει ένα νέο blockchain στο MetaMask. Το Zcash Snap, που δημιουργήθηκε από το ChainSafe και ελέγχθηκε από τη Hacken, επιτρέπει στο MetaMask να παράγει κλειδιά Zcash από την υπάρχουσα φράση ανάκτησής σου και να υπογράφει συναλλαγές Zcash.

Το MetaMask από μόνο του δεν εμφανίζει υπόλοιπο ZEC. Αντί γι' αυτό, το διαδικτυακό πορτοφόλι WebZjs συνδέεται με το Snap, συγχρονίζεται με το δίκτυο Zcash μέσω ενός διακομιστή lightwalletd και εμφανίζει τις διευθύνσεις και το υπόλοιπό σου. Οι θωρακισμένες αποδείξεις υπολογίζονται στο πρόγραμμα περιήγησής σου με το WebAssembly, γι' αυτό η αποστολή μπορεί να διαρκέσει λίγο.

Τα παρακάτω βήματα καλύπτουν την εγκατάσταση του Snap, τη σύνδεση του WebZjs, τη χρηματοδότηση του πορτοφολιού, την αποστολή και τη λήψη, καθώς και τον έλεγχο των μερών της ενοποιημένης διεύθυνσής σου.

## Πλήρης οδηγός

Για μια πλήρη παρουσίαση των βημάτων και οπτική επεξήγηση, παρακολούθησε αυτόν τον [**οδηγό YouTube**](https://www.youtube.com/watch?v=UJh9Ilkohdw): 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="Πώς να χρησιμοποιήσεις το ZEC στο MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

Το MetaMask υποστηρίζει πλέον **θωρακισμένα Zcash (ZEC)** μέσω του **ChainSafe Zcash Snap**, που σου επιτρέπει να στέλνεις, να λαμβάνεις και να διαχειρίζεσαι ιδιωτικά ZEC απευθείας στο πορτοφόλι του προγράμματος περιήγησής σου. Έχει ελεγχθεί από τη **Hacken** και περιλαμβάνεται στον **επίσημο κατάλογο Snaps του MetaMask**. Δεν απαιτεί **ξεχωριστό λογισμικό Zcash** — χρειάζεσαι μόνο το MetaMask και το Snap.

---

## **Προαπαιτούμενα**


> [**Επέκταση MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (μόνο για υπολογιστές) — Chrome, Edge ή Firefox.
> Λογαριασμός MetaMask — Ασφάλισε τη φράση ανάκτησης· το Snap παράγει από αυτήν κλειδιά Zcash.  
> Σταθερή σύνδεση στο διαδίκτυο — Για συγχρονισμό με το δίκτυο Zcash.  
> Κεφάλαια — ETH για swap με ZEC ή ZEC από ανταλλακτήριο.

> **Συμβουλή:** Προστάτευσε τη φράση ανάκτησης MetaMask — ελέγχει τόσο τα ETH όσο και τα ZEC.

---

## **1. Εγκατάσταση του Zcash Snap**

1. Μετάβασε στον [**Κατάλογο Snaps του MetaMask**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. Αναζήτησε το [**«Zcash WebZjs Wallet»**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) ή το [**«WebZjs Zcash Snap»**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. Πάτησε **Εγκατάσταση/Προσθήκη στο MetaMask**.
4. Έγκρινε δικαιώματα όπως:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. Δεν χρειάζεται να προσθέσεις δίκτυο**

Δεν χρειάζεται να προσθέσεις δίκτυο Zcash στο MetaMask. Η φόρμα **Add Network** του MetaMask δέχεται μόνο τελικά σημεία RPC τύπου Ethereum (EVM) και ελέγχει το καθένα για chain ID. Το Zcash δεν διαθέτει κανένα από τα δύο, οπότε απορρίπτεται ένας διακομιστής Zcash με το μήνυμα «Could not fetch chain ID. Is your RPC URL correct?». Το Snap και το πορτοφόλι WebZjs συνδέονται από μόνα τους στο Zcash.

Το πορτοφόλι WebZjs συνδέεται με το Zcash μέσω του `https://zjs.zec.rocks/mainnet`, ενός διακομιστή lightwalletd συμβατού με WebZjs (gRPC-web), τον οποίο διαχειρίζεται το [zec.rocks](https://zec.rocks) (@emersonian). Για το testnet, χρησιμοποίησε το `https://zjs.zec.rocks/testnet`. Αν εκτελείς εσύ το διαδικτυακό πορτοφόλι WebZjs, όρισε αυτήν την τιμή ως `LIGHTWALLETD_PROXY`.

---

## **3. Σύνδεση στο πορτοφόλι WebZjs**

1. Επισκέψου το [webzjs.red.dev](https://webzjs.red.dev), τον ιστότοπο πορτοφολιού που αναφέρεται για αυτό το Snap στον κατάλογο Snaps του MetaMask. Ο παλαιότερος ιστότοπος webzjs.chainsafe.dev ζητά διαφορετικό Snap, το οποίο το MetaMask αρνείται να εγκαταστήσει («The snap is not on the allowlist»).  
2. Πάτησε **Σύνδεση με το MetaMask Snap**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Έγκρινε τη σύνδεση.  
4. Δες τη σύνοψη του λογαριασμού σου Zcash, η οποία περιλαμβάνει:
   - Ενοποιημένες διευθύνσεις και διαφανή διεύθυνση

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Περίμενε να ολοκληρωθεί ο συγχρονισμός.




---

## **4. Χρηματοδότηση του πορτοφολιού σου**

> **Swap ETH -> ZEC** — Χρησιμοποίησε υπηρεσίες όπως το **LeoDex** και στείλε τα χρήματα στη θωρακισμένη διεύθυνσή σου.  
> **Ανάληψη από ανταλλακτήριο** — Κάνε ανάληψη των ZEC που αγόρασες προς τη θωρακισμένη διεύθυνση WebZjs σου.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => Χρησιμοποίησε θωρακισμένες διευθύνσεις (z) για **πλήρη ιδιωτικότητα**.

---

## **5. Αποστολή / λήψη ZEC**

1. Στο **WebZjs**, πήγαινε στο **Transfer Balance**.  
2. Συμπλήρωσε:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. Επιβεβαίωσε τη συναλλαγή στο MetaMask (υπόγραψε τη συναλλαγή).  
5. Τα χρήματα που έλαβες θα εμφανιστούν στο WebZjs μετά την επιβεβαίωση.

---

## **6. Επαλήθευση / αντιμετώπιση προβλημάτων**

> Έλεγξε το **WebZjs** για ενημερωμένα υπόλοιπα **(το MetaMask δεν έχει καταχωρίσει απευθείας το ZEC)**.  
> Αν προκύψουν προβλήματα:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Συμβουλή ασφαλείας:** Εγκατάστησε μόνο το **ελεγμένο πορτοφόλι Zcash WebZjs Snap** από τον κατάλογο Snaps του MetaMask· έλεγξε τα δικαιώματα πριν τα εγκρίνεις.

---

## **7. Έλεγχος των στοιχείων της διεύθυνσης**

1. Πήγαινε στην ενότητα **Receive** — η ενοποιημένη διεύθυνσή σου εμφανίζεται από προεπιλογή.  
2. Αντέγραψε την ενοποιημένη διεύθυνση και επισκέψου τον εξερευνητή μπλοκ [Zcash](https://mainnet.zcashexplorer.app/).  
3. Επικόλλησε την ενοποιημένη διεύθυνσή σου στη γραμμή αναζήτησης.  
4. Τώρα θα δεις όλα τα στοιχεία της ενοποιημένης διεύθυνσης, μεταξύ των οποίων:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Πρόσθετες σημειώσεις**

> Χρησιμοποίησε την [**τελευταία έκδοση του MetaMask**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) — η δημόσια έκδοση υποστηρίζει Snaps.  
> Οι θωρακισμένες αποδείξεις μπορεί να χρειαστούν χρόνο· το WebAssembly κάνει τους υπολογισμούς στο πρόγραμμα περιήγησης.  
> Η ανάκτηση είναι απλή: εγκατάστησε το MetaMask και το Snap, έπειτα εισήγαγε την υπάρχουσα φράση ανάκτησής σου.  
> Το Snap χρησιμοποιεί από προεπιλογή **θωρακισμένα ZEC**· οι διαφανείς διευθύνσεις **δεν αποτελούν προτεραιότητα**.  
> Χρησιμοποίησε το [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) για επιβεβαιώσεις συναλλαγών.
