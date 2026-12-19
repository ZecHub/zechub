<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>



# VPN et dVPN

Un VPN masque votre trafic à votre fournisseur d’accès à Internet et à votre réseau en le faisant passer par un serveur géré par un tiers. Un VPN décentralisé (dVPN) répartit cette tâche entre de nombreux nœuds indépendants. Cette page explique la différence, les critères à prendre en compte pour en choisir un et les services que vous pouvez payer avec Zcash.

> **Vérifiez avant de payer.** Plusieurs services qui figuraient autrefois ici comme acceptant Zcash ne l’acceptent plus aujourd’hui. Les options de paiement changent : vérifiez donc sur la page de paiement du fournisseur avant d’envoyer des fonds.

## VPN ou dVPN ?

| | VPN traditionnel | VPN décentralisé (dVPN) |
| --- | --- | --- |
| Fonctionnement | Un tunnel chiffré relie votre appareil à un serveur géré par le fournisseur | Le trafic passe par un réseau de nœuds indépendants, souvent avec des incitations fondées sur la blockchain |
| Ce qu’il masque | Votre activité aux pirates informatiques, à votre FAI et aux réseaux locaux | La même chose, et il est plus difficile pour une entité unique de surveiller tout le trajet |
| Principal risque lié à la confiance | Vous devez faire confiance au fournisseur pour qu’il n’enregistre ni ne partage votre trafic | La confiance est répartie, mais la qualité des nœuds et les incitations varient |
| Censure | Les serveurs peuvent être bloqués ou contraints de se conformer | Plus résistant, car aucune autorité centrale ne contrôle le réseau |
| Usages courants | Navigation privée, contenus soumis à des restrictions géographiques, protection sur les réseaux Wi-Fi publics | Les mêmes usages, avec en plus la résistance à la censure |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Critères à prendre en compte pour choisir un VPN

1. **Un chiffrement robuste.** Utilisez des protocoles modernes tels que WireGuard ou OpenVPN.
2. **Une politique sans journaux,** idéalement vérifiée par un audit indépendant.
3. **La juridiction.** Vérifiez où le fournisseur est établi et quelles lois sur la conservation des données s’appliquent.
4. **Un coupe-circuit,** qui coupe votre connexion en cas de déconnexion du VPN afin d’éviter toute fuite.
5. **La protection contre les fuites** DNS et WebRTC.
6. **L’emplacement des serveurs,** pour accéder aux contenus d’autres régions et réduire la latence.
7. **Le prix et les fonctionnalités,** afin que l’offre corresponde à votre usage.

## Payer avec Zcash

### NymVPN

[NymVPN](https://nym.com/) est un VPN décentralisé qui peut acheminer le trafic par un mixnet. Il ne demande aucune information personnelle et accepte les paiements protégés en ZEC au moment du paiement via BTCPay ([comment payer](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Envoyez les fonds depuis une **adresse protégée.** Un envoi depuis une adresse transparente peut également fonctionner, mais l’adresse et le montant sont alors publics sur la blockchain. Au moment de la publication du guide de Nym, les adresses unifiées n’étaient pas prises en charge.
- Envoyez le montant exact indiqué, puis attendez une confirmation, généralement quelques minutes. Votre abonnement sera crédité et vous pourrez créer votre code d’accès.
- N’importe qui peut exploiter un nœud et gagner des récompenses, ce qui contribue à la décentralisation du réseau.

Pour acheminer le trafic d’un portefeuille Zcash via Nym, consultez [Acheminer le trafic du portefeuille Zcash via le mixnet Nym](/guides/nym-mixnet-wallet-setup). Pour la configuration, consultez [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) a annoncé la prise en charge des paiements protégés en Zcash en 2018 ([annonce](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Nous n’avons pas pu confirmer que cette option est toujours disponible : vérifiez donc la page de paiement.

## VPN axés sur la confidentialité qui n’acceptent pas ZEC

Ces services sont souvent recommandés pour leur confidentialité, mais leurs pages de paiement ne mentionnent pas Zcash.

| Service | Moyens de paiement acceptés |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning et espèces. Les comptes sont identifiés par un numéro aléatoire, sans renseignements personnels. |
| [NordVPN](https://nordvpn.com/) | Cryptomonnaies via CoinGate : Bitcoin, Ethereum, Litecoin, stablecoins et Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin via BitPay. |

Si vous utilisez l’un de ces services, vous pouvez d’abord acheter la cryptomonnaie acceptée avec ZEC via un service d’échange. Consultez [Échanges centralisés](/using-zcash/centralized-swaps) et gardez à l’esprit que cela peut relier le paiement à votre identité.
