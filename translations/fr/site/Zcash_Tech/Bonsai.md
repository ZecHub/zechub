<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Bonsai, expliqué simplement

## En bref

- **Bonsai** est un nouveau schéma de signature proposé pour les adresses **transparentes** de Zcash, la partie publique de Zcash qui fonctionne comme Bitcoin.
- Il repose uniquement sur des fonctions de hachage SHA-2. Les chercheurs ne connaissent aucune méthode quantique capable de casser rapidement une bonne fonction de hachage.
- Sur un Ledger Nano S Plus, la signature prend environ 24 secondes et chaque signature occupe 7,812 octets.
- L’équipe Zakura l’a publié le 3 décembre 2026, avec l’objectif de le déployer en quelques semaines. Aucune date d’activation n’a encore été fixée.
- ZEC protégé suit son propre plan : le pool Ironwood crée des notes qui pourront être transférées vers un futur protocole post-quantique.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## À qui s’adresse cette page

- Aux novices qui ont vu « Zcash résistante aux ordinateurs quantiques » dans l’actualité et veulent en savoir l’essentiel
- À toute personne qui conserve des ZEC sur des adresses transparentes ou dans un portefeuille matériel
- Aux rédacteurs et modérateurs qui ont besoin d’une page à partager

<br/>

## Une serrure avec un trou de serrure visible

Chaque paiement en cryptomonnaie comporte une signature numérique. Elle prouve que le propriétaire des pièces a approuvé le paiement.

Une adresse Zcash transparente stocke une empreinte de votre clé publique. La clé publique elle-même reste cachée jusqu’à ce que vous dépensiez des fonds depuis cette adresse. À ce moment-là, elle est inscrite sur la blockchain et visible de tous.

Aujourd’hui, les signatures transparentes reposent sur les mathématiques des courbes elliptiques. Un ordinateur classique mettrait un temps impossible à imaginer pour retrouver la clé privée à partir d’une clé publique. Un grand ordinateur quantique pourrait y parvenir beaucoup plus vite grâce à une méthode appelée algorithme de Shor. Une telle machine n’existe pas aujourd’hui. Si elle apparaît un jour, les adresses dont la clé publique a déjà été révélée seront les premières ciblées.

<br/>

## Un mixeur à sens unique

Bonsai utilise une fonction de hachage comme unique élément de base. Une fonction de hachage agit comme un mixeur. Vous y mettez des fruits et obtenez un smoothie en une seconde. Personne ne peut retrouver les mêmes fruits à partir du smoothie.

Les signatures fondées sur le hachage sont une idée étudiée depuis longtemps. En août 2024, le NIST, l’organisme américain de normalisation, en a approuvé une appelée SLH-DSA (FIPS 205). Elle appartient à une famille de conceptions appelée SPHINCS, dont Bonsai fait également partie. En interne, une signature Bonsai est un ensemble de petits arbres constitués de fonctions de hachage, ce qui explique son nom.

<br/>

## Petit arbre, racines solides

Sur un portefeuille matériel, les paramètres standard de SLH-DSA sont soit lents, soit lourds. Zakura a ajusté les paramètres pour la blockchain : un niveau de sécurité de 160 bits qui reste sûr pendant des décennies, des signatures de petite taille, une signature que peut gérer un portefeuille matériel et une vérification peu coûteuse pour chaque nœud.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| Taille de la signature | 7,812 octets | 16,224 octets |
| Signature sur un Ledger Nano S Plus (9 essais sur 10) | environ 24 secondes | près de 11 minutes |
| Travail de vérification pour les nœuds | 4 fois moins | référence |

### Deux profils, un seul format

- Le profil standard est destiné aux téléphones et aux portefeuilles matériels. Une clé permet de produire environ 2.9 millions de signatures.
- Le profil à haut volume est destiné aux exchanges, aux pools de minage et aux autres serveurs très sollicités. Une clé permet de produire environ 462 millions de signatures, et un serveur signe en environ 0.14 secondes.

Les deux profils produisent des signatures de 7,812 octets. Chaque clé est assortie d’un nombre maximal de signatures, et chacune des signatures produites dans cette limite conserve le niveau de sécurité complet de 160 bits. Pour une personne, 2.9 millions de signatures représentent plus que toute une vie de paiements.

<br/>

## Qu’en est-il de ZEC protégé ?

Bonsai ne concerne que les adresses transparentes. ZEC protégé suit une voie distincte.

La mise à niveau [Ironwood](/zcash-tech/ironwood) a été activée le 28 juillet 2026. Les nouveaux fonds dans le pool Ironwood sont créés sous forme de notes récupérables par un ordinateur quantique. Si le protocole actuel fondé sur les courbes elliptiques doit un jour être désactivé, ces notes pourront être transférées vers un futur protocole post-quantique.

<br/>

## Pourquoi maintenant

Bonsai a été publié un jour après que l’Agence de sécurité nationale des États-Unis a appelé à accélérer la transition vers la cryptographie post-quantique. Zakura prévoit de le déployer en quelques semaines, afin que les utilisateurs d’adresses transparentes disposent d’une option résistante aux ordinateurs quantiques bien avant l’existence d’un grand ordinateur quantique.

<br/>

## Erreurs fréquentes

- **« Bonsai rend tout Zcash post-quantique. »** Il concerne les adresses transparentes. ZEC protégé a son propre plan avec Ironwood.
- **« Les ordinateurs quantiques peuvent voler ZEC dès aujourd’hui. »** Aucune machine capable de le faire n’existe encore. Bonsai est une mesure de préparation.
- **« Bonsai est déjà actif. »** Il a été proposé le 3 décembre 2026. Surveillez l’annonce d’une date d’activation et la prise en charge par les portefeuilles.
- **« C’est l’article Bonsai de Commonware. »** Un article de recherche 2026 intitulé « Bonsai: Scalable Private Payments » porte le même nom et décrit un système différent.
- **« Un nombre maximal de signatures signifie que les clés sont faibles. »** Cette limite fait partie de la conception. Chaque signature produite dans cette limite conserve une sécurité de 160 bits.

<br/>

## Mise en pratique

1. Gardez votre épargne à long terme sous forme [protégée](/using-zcash/shielded-pools). Les nouveaux fonds dans le pool Ironwood utilisent déjà le format récupérable par un ordinateur quantique.
2. Si vous utilisez des adresses transparentes, choisissez un portefeuille qui envoie votre monnaie à une nouvelle adresse après chaque dépense. Tant qu’une adresse n’a jamais servi à dépenser, sa clé publique reste cachée.
3. Lorsque Bonsai sera activé, mettez à jour votre portefeuille et le micrologiciel de votre portefeuille matériel, puis suivez les étapes de mise à niveau indiquées par le portefeuille.

<br/>

## Ressources

- [Zakura : Bonsai, une signature post-quantique pour Zcash](https://bonsai.zakura.com/) transparentes
- [CoinDesk : Zcash, les développeurs préparent une mise à niveau de Bonsai résistante aux ordinateurs quantiques (déc. 2026)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing : Zcash, les développeurs dévoilent Bonsai (déc. 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- [Ironwood livre : Quantum Recoverability](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [NIST FIPS 205 : Norme de signature numérique sans état fondée sur le hachage (août 2024)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## Pages connexes

- [Sécurité post-quantique dans Zcash](/zcash-tech/post-quantum-security)
- [Zcash est-il post-quantique ?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura nœud](/zcash-tech/zakura-node)
- [Projet Tachyon](/zcash-tech/project-tachyon)
- [Pools protégés](/using-zcash/shielded-pools)
