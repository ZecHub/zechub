<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# VPN et dVPN

Un VPN masque votre trafic à votre fournisseur d’accès à Internet et à votre réseau en le faisant passer par un serveur géré par un tiers. Un VPN décentralisé (dVPN) répartit cette tâche entre de nombreux nœuds indépendants. Cette page explique la différence, les critères à prendre en compte pour en choisir un et les services que vous pouvez payer avec Zcash.

> **Vérifiez avant de payer.** Plusieurs services qui figuraient autrefois ici comme acceptant Zcash ne l’acceptent plus aujourd’hui. Les options de paiement changent : vérifiez donc la page de paiement du fournisseur avant d’envoyer des fonds.

## VPN ou dVPN ?

| | VPN traditionnel | VPN décentralisé (dVPN) |
| --- | --- | --- |
| Fonctionnement | Un tunnel chiffré relie votre appareil à un serveur géré par le fournisseur | Le trafic passe par un réseau de nœuds indépendants, souvent avec des incitations fondées sur la blockchain |
| Ce qu’il masque | Votre activité aux pirates informatiques, à votre fournisseur d’accès à Internet et aux réseaux locaux | La même chose, et il est plus difficile pour une seule entité de surveiller l’ensemble du parcours |
| Principal risque lié à la confiance | Vous devez faire confiance au fournisseur pour qu’il n’enregistre pas votre trafic et ne le partage pas | La confiance est répartie, mais la qualité des nœuds et les incitations varient |
| Censure | Les serveurs peuvent être bloqués ou contraints de se conformer à des exigences | Le réseau est plus résistant, car aucune autorité centrale ne le contrôle |
| Usages courants | Navigation privée, contenu soumis à des restrictions géographiques, protection sur les réseaux Wi-Fi publics | Les mêmes usages, avec en plus la résistance à la censure |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Critères à prendre en compte pour choisir un VPN

1. **Un chiffrement robuste.** Utilisez des protocoles modernes comme WireGuard ou OpenVPN.
2. **Une politique sans journalisation,** idéalement vérifiée par un audit indépendant.
3. **La juridiction.** Vérifiez où le fournisseur est établi et quelles lois sur la conservation des données s’appliquent.
4. **Un coupe-circuit,** qui interrompt votre connexion si le VPN se déconnecte, afin d’éviter toute fuite.
5. **Une protection contre les fuites** DNS et WebRTC.
6. **L’emplacement des serveurs,** pour accéder à du contenu dans d’autres régions et réduire la latence.
7. **Le prix et les fonctionnalités,** afin de choisir une offre adaptée à votre utilisation.

## Payer avec Zcash

### NymVPN

[NymVPN](https://nym.com/) est un VPN décentralisé qui peut acheminer le trafic par un réseau mixte. Il ne demande aucune information personnelle et accepte les paiements en ZEC protégés au moment du paiement via BTCPay ([comment payer](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Envoyez les fonds depuis une **adresse protégée.** L’envoi depuis une adresse transparente peut aussi fonctionner, mais l’adresse et le montant sont alors publics sur la blockchain. Au moment de la publication du guide de Nym, les adresses unifiées n’étaient pas prises en charge.
- Envoyez le montant exact indiqué, puis attendez une confirmation, ce qui prend généralement quelques minutes. Votre abonnement est alors crédité et vous pouvez créer votre code d’accès.
- Tout le monde peut faire fonctionner un nœud et gagner des récompenses, ce qui contribue à la décentralisation du réseau.

Pour acheminer le trafic d’un portefeuille Zcash via Nym, consultez [Acheminer le trafic du portefeuille Zcash via le réseau mixte Nym](/guides/nym-mixnet-wallet-setup). Pour la configuration, consultez [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) a annoncé la prise en charge des paiements protégés en Zcash en 2018 ([annonce](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Nous n’avons pas pu confirmer que cette option est toujours disponible : vérifiez donc la page de paiement du service.

## VPN axés sur la confidentialité qui n’acceptent pas ZEC

Ces services sont souvent recommandés pour leur confidentialité, mais leurs pages de paiement ne mentionnent pas Zcash.

| Service | Moyens de paiement acceptés |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning et espèces. Les comptes sont identifiés par un numéro aléatoire et ne contiennent aucune information personnelle. |
| [NordVPN](https://nordvpn.com/) | Cryptomonnaies via CoinGate : Bitcoin, Ethereum, Litecoin, stablecoins et Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin via BitPay. |

Si vous utilisez l’un de ces services, vous pouvez d’abord acheter la cryptomonnaie qu’il accepte avec ZEC via un service d’échange. Consultez [Échanges centralisés](/using-zcash/centralized-swaps), et gardez à l’esprit que cela peut permettre d’associer le paiement à votre identité.
