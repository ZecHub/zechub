[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Protocole Namada

Namada est une blockchain de couche 1 à preuve d’enjeu conçue pour offrir une confidentialité inter-chaînes indépendante des actifs. Tout actif qui arrive sur Namada, fongible ou non, peut être transféré dans un pool protégé partagé qui utilise une version améliorée de la conception Sapling de Zcash.

> **Statut.** Le réseau principal de Namada a été lancé en décembre 2024. L’alliance avec Zcash décrite ci-dessous a commencé sous la forme d’une proposition en 2023. Le largage aérien protégé de ZEC–NAM était encore en cours de spécification dans les fils de discussion du Forum communautaire de Zcash en 2025 et 2026, et le pont entre Zcash et Namada n’a pas été confirmé comme étant opérationnel. Consultez le [forum](https://forum.zcashcommunity.com) et [namada.net](https://namada.net/blog) avant de vous fier à ces informations.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Wg_WtPdBig0"
    title="Zcash Explained: Namada-Zcash Strategic Alliance"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Fonctionnement de la confidentialité

Namada utilise le **pool protégé multi-actifs (MASP)**, une version améliorée du circuit Sapling de Zcash. Tous les actifs pris en charge, y compris les NFT reliés par pont depuis ETH, ATOM et NAM, partagent le même ensemble protégé : un transfert protégé a donc la même apparence, quel que soit l’actif transféré.

![Shielded Assets Transaction Diagram](/content-images/image-1-512c639d56.webp)

- **Un ensemble partagé.** La confidentialité n’est pas répartie entre les actifs. Un jeton peu échangé bénéficie de la même protection qu’un jeton très actif, et l’ensemble s’améliore pour tout le monde à mesure que le nombre d’utilisateurs augmente.
- **zk-SNARKs pour tous les jetons.** Namada transfère en toute confidentialité les jetons natifs et non natifs, fongibles et non fongibles, grâce à zk-SNARKs, comme Zcash le fait pour ZEC.
- **Récompenses de l’ensemble protégé.** Le circuit MASP mis à jour comprend un circuit de conversion qui récompense les personnes qui détiennent des actifs protégés. Namada considère l’ensemble protégé comme un bien public non exclusif et anti-rival, et les récompenses financent la confidentialité en tant que telle.

Pour en savoir plus, consultez l’[introduction au protocole](https://namada.net/blog/what-is-namada) de Namada.

## Connexion à d’autres chaînes

- **IBC.** Namada se connecte à toute chaîne à finalité rapide qui prend en charge le protocole Inter-Blockchain Communication.
- **Pont Ethereum.** Un pont bidirectionnel sans confiance fait partie intégrante du protocole, plutôt que d’être un système distinct. Les validateurs de Namada l’exécutent avec le logiciel de base et servent de relais pour les transferts vers Namada. Les transferts vers Ethereum utilisent des relais externes, qui ne sont pas chargés de valider ou de sécuriser le pont.
- **Sécurité.** Le pont impose des contrôles de flux sur chaque connexion, et les transferts Ethereum défectueux sont considérés comme une infraction pouvant entraîner une pénalisation.

![Ethereum Bridge Diagram](/content-images/image-0fd8f754ba.webp)

## Vitesse et frais

Namada associe une génération rapide de preuves à un consensus moderne tolérant aux fautes byzantines (BFT). Des preuves moins coûteuses permettent de vérifier rapidement les transferts protégés, et le consensus BFT assure la finalité : une fois confirmée, une transaction est irréversible, ce qui élimine le risque de double dépense ou d’annulation. Le projet affirme que cela permet de réduire les frais et d’accélérer les confirmations.

## Namada et Zcash

Dans sa [RFC pour une alliance stratégique](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash), l’équipe de Namada a proposé trois initiatives concernant les deux actifs, les deux chaînes et les deux communautés :

1. **Un pool de subventions** pour financer des projets bénéfiques à la fois à Zcash et à Namada.
2. **Un airdrop de NAM** aux détenteurs de ZEC.
3. **Un pont à confiance minimisée** entre Zcash et Namada. Les détenteurs de ZEC (Zolders) pourraient alors utiliser ZEC sur Namada et accéder, par son intermédiaire, aux écosystèmes plus vastes de Cosmos et d’Ethereum.

![Namada-Zcash Strategic Alliance Diagram](/content-images/image-2-68804c60f3.webp)

Les discussions se poursuivent sur le [ZcashForum communautaire](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372).

## Liens

- [Namadasite web](https://namada.net/)
- [Namadablog](https://namada.net/blog)
- [Namadadocumentation](https://docs.namada.net/)
- [Vidéo officielle : alliance stratégique Namada–Zcash](https://www.youtube.com/watch?v=Wg_WtPdBig0)
