[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# Messageries sécurisées

## En bref

* Le chiffrement de bout en bout (E2EE) signifie que seuls l’expéditeur et le destinataire peuvent lire un message. Le fournisseur de l’application ne peut pas le lire.
* Le chiffrement de bout en bout protège la confidentialité, sécurise les données en transit et au repos, et permet aux utilisateurs de garder le contrôle de leurs informations.
* Cette page présente les mémos chiffrés de Zcash, Signal, BisonRelay et Session. Chacun dissimule une quantité différente de métadonnées.
* Signal et iMessage ont ajouté un échange de clés post-quantique pour se défendre contre les attaques de type « récolter maintenant, déchiffrer plus tard ».
* Un mémo Zcash est transmis dans un paiement protégé : jusqu’à 512 octets par sortie protégée, et livré une fois la transaction confirmée et le portefeuille du destinataire synchronisé.

## Explication principale

### Chiffrement de bout en bout

Dans les messageries sécurisées, le chiffrement de bout en bout est une méthode de sécurité qui protège les conversations. Lorsque les messages voyagent d’un appareil à un autre, personne, y compris l’application de communication utilisée pour envoyer le message et les tiers, ne peut lire les messages concernés. En outre, de nombreux fournisseurs de services de messagerie novateurs et réputés, comme Facebook, WhatsApp et Zoom, utilisent déjà le chiffrement de bout en bout.

### Pourquoi le chiffrement de bout en bout est-il nécessaire ?

Le chiffrement de bout en bout apporte des avantages considérables dans les situations où la sécurité des données est nécessaire, notamment dans les secteurs de la finance, de la communication et de la santé. Il permet aux organisations de respecter facilement les réglementations et les lois en matière de confidentialité et de sécurité des données.

**Confidentialité des données** : Avec le chiffrement de bout en bout, seul le destinataire prévu d’un message ou de données peut y accéder et les déchiffrer. Cela signifie que même le fournisseur du service de messagerie, comme Facebook et WhatsApp, ne peut pas lire le contenu. Ce niveau élevé de confidentialité des données est important pour les utilisateurs et les organisations qui ne veulent pas divulguer d’informations sensibles, qu’il s’agisse de transactions financières, de communications professionnelles ou de conversations privées dont l’accès doit être limité.

**Sécurité des données** : Cette technologie robuste permet de protéger les données contre d’éventuelles violations, aussi bien lorsqu’elles sont en transit qu’au repos.
Lorsqu’elles transitent par des serveurs ou sur Internet, les données sont exposées à de nombreux facteurs qui les rendent vulnérables à l’interception par des utilisateurs non autorisés, comme les pirates informatiques. Avec le chiffrement de bout en bout, les données transmises peuvent être interceptées, mais restent illisibles tant que l’expéditeur ou le destinataire ne détient pas la clé de chiffrement. Cela pourrait réduire le nombre de violations de données tout en garantissant la sécurité des communications individuelles et organisationnelles.

**Confiance et contrôle des utilisateurs** : Grâce au chiffrement de bout en bout, les particuliers et les organisations peuvent communiquer librement, car ils savent que leurs messages, leurs fichiers et leurs autres informations sensibles sont protégés contre tout accès non autorisé. Cette technologie contribue également à protéger les particuliers et les organisations contre les interventions des gouvernements et la surveillance.

### Protection post-quantique

Un ordinateur quantique suffisamment puissant pourrait casser l’échange de clés utilisé aujourd’hui par la plupart des messageries. Les attaquants peuvent enregistrer des messages chiffrés dès maintenant et attendre ce jour. Ce risque est appelé « récolter maintenant, déchiffrer plus tard ».

Les équipes qui développent des messageries ont commencé à ajouter la cryptographie post-quantique aux méthodes classiques. Signal a intégré la négociation [PQXDH](https://signal.org/blog/pqxdh/) dans 2023. En octobre 2025, l’application a ajouté [Sparse Post Quantum Ratchet (SPQR)](https://signal.org/blog/spqr/), qui fonctionne en parallèle du Double Ratchet existant. Ensemble, ils forment le Triple Ratchet, de sorte qu’un message reste protégé même si l’une des deux couches est cassée. Apple a ajouté [PQ3](https://security.apple.com/blog/imessage-pq3/) à iMessage dans iOS 17.4.

Les mémos Zcash sont confrontés au même problème. Les textes chiffrés des notes protégées sont publics sur la chaîne. Une personne qui connaît également l’adresse de réception pourrait les enregistrer dès maintenant et tenter de les déchiffrer plus tard. [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum) explique ce qui est protégé aujourd’hui et ce qui est en cours.

### Quelques messageries sécurisées populaires

**Mémos chiffrés de Zcash**

Les portefeuilles Zcash qui prennent en charge les mémos protégés permettent aux utilisateurs de joindre des messages chiffrés à des paiements protégés. Chaque sortie protégée dispose de son propre champ de mémo de 512 octets ; il ne s’agit pas d’une limite unique de 512 octets pour toute la transaction. Consultez [Memos](/using-zcash/memos) pour connaître le format du texte et les portefeuilles compatibles. Les frais de transaction sont payés en ZEC, et [ZIP 317](https://zips.z.cash/zip-0317) définit des frais conventionnels qui dépendent de la complexité de la transaction. Le coût en dollars américains varie également selon le taux de change du ZEC ; des frais inférieurs à 1 centime américain ne sont donc pas garantis. Vérifiez le montant des frais indiqué par le portefeuille avant l’envoi. La livraison du message dépend de la propagation de la transaction, de la politique de confirmation et de la synchronisation du portefeuille du destinataire ; ce n’est pas une messagerie instantanée.

Essayez : https://z.cash/wallets

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

**Application Signal**

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

Signal est une messagerie privée sécurisée qui offre une confidentialité des données maximale. L’application Signal est gratuite et facile à utiliser ; les utilisateurs n’ont besoin d’aucune expérience préalable. Signal utilise le chiffrement de bout en bout pour garantir la confidentialité totale de vos communications. Toute personne souhaitant envoyer des messages privés de manière sécurisée devrait envisager d’utiliser Signal, car cette application réduira considérablement les risques de cybersécurité et l’empreinte numérique.

Essayez : [https://signal.org/download/](https://signal.org/download/)

**BisonRelay**

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

L’application Bison Relay a fait ses débuts en 2022. Bison Relay ne dépend pas de comptes utilisateurs : c’est incroyable ! Ici, chaque message envoyé et reçu est payé individuellement sur le réseau Lightning de Decred. Cette application a pour unique objectif de supprimer entièrement le besoin de comptes tout en réduisant au minimum les métadonnées. Par ailleurs, Bison Relay a mis fin aux méthodes habituelles de censure.

Essayez : [https://bisonrelay.org/download](https://bisonrelay.org/download)

**Application Session**

![Session App](/content-images/logo-black-9e799f2b06.webp)

Si vous ne savez pas encore ce qu’est l’application Session, pas de souci ! En voici un aperçu : Session est l’une des messageries chiffrées de bout en bout en plein essor. L’application a été conçue pour réduire les métadonnées sensibles. Elle s’adresse aux personnes qui veulent une confidentialité absolue et être à l’abri de toute forme de surveillance. Avec Session, les utilisateurs peuvent créer un compte sans numéro de téléphone ni adresse e-mail, ce qui garantit un anonymat complet. Les utilisateurs peuvent envoyer des messages en toute sécurité sur leur réseau sans laisser de trace : rien ne risque donc de fuiter.

Essayez : [https://getsession.org](https://getsession.org)

### Résumé

Le chiffrement de bout en bout est important, car il renforce la protection de la confidentialité et la sécurité des données, et permet aux utilisateurs de garder le contrôle total de leurs informations lorsqu’elles transitent sur les réseaux et entre les appareils, répondant ainsi à des préoccupations majeures de l’ère numérique.

## Illustration / analogie

Une messagerie ordinaire fonctionne comme une carte postale. Chaque bureau de poste sur le trajet peut la lire. Une messagerie chiffrée de bout en bout fonctionne comme une boîte verrouillée dont seul le destinataire détient la clé. Le bureau de poste transporte la boîte, mais ne peut pas l’ouvrir.

La protection post-quantique ajoute un second verrou d’un nouveau type. Pour ouvrir la boîte, un voleur doit forcer les deux verrous.

Un mémo Zcash est une note placée dans la boîte verrouillée d’un paiement protégé.

## Erreurs fréquentes

- **Assimiler le chiffrement de bout en bout à l’anonymat complet.** Le chiffrement de bout en bout dissimule le contenu d’un message. Selon l’application, des métadonnées comme l’identité des personnes qui communiquent et le moment de leurs échanges peuvent rester visibles. Session et BisonRelay sont conçus pour les réduire.
- **Utiliser les mémos Zcash comme une messagerie instantanée.** Un mémo arrive après la propagation et la confirmation de la transaction, ainsi que la synchronisation du portefeuille du destinataire.
- **Compter un seul mémo par transaction.** Chaque sortie protégée dispose de son propre champ de mémo de 512 octets.
- **S’attendre à trouver un mémo dans un paiement transparent.** Les mémos sont associés aux sorties protégées. Envoyez les fonds à une adresse protégée ou unifiée.
- **Comprendre « post-quantique » comme « terminé ».** Les couches post-quantiques de Signal protègent les clés des messages. Les textes chiffrés Zcash protégés sur la chaîne ne sont pas encore résistants aux attaques quantiques. Consultez [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum).

## Pages associées

- [Memos](/using-zcash/memos) : format du texte et prise en charge des mémos Zcash par les portefeuilles.
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum) : ce contre quoi Zcash se protège aujourd’hui face aux attaques quantiques.
- [Post-Quantum Security](/zcash-tech/post-quantum-security) : fonctionnement des risques quantiques et préparation de Zcash à ces risques.
- [PGP Encryption](/privacy-tools/pgp-encryption) : e-mails chiffrés avec vos propres clés.
- [Tor et I2P](/privacy-tools/tor-and-i2p) : dissimuler votre adresse IP et les métadonnées du réseau.
- [Web Browsers](/privacy-tools/web-browsers) : navigateurs axés sur la confidentialité et HTTPS post-quantique.
