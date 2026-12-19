# Arti : le client Tor dans Rust

Arti est la réécriture par le projet Tor du client Tor dans Rust. Il est conçu pour être modulaire, intégrable et prêt pour la production, avec les mêmes protocoles d’anonymat que l’implémentation en C et la sécurité mémoire du langage.

> **Statut.** La dernière version est Arti 2.6.0 (1 septembre 2026), selon l’annonce du projet [Tor](https://blog.torproject.org/arti_2_6_0_released/). Le contrôle de congestion et le chiffrement Counter Galois Onion sont désormais toujours activés. L’exécution de Arti en tant que **relais** est encore en développement : pour le moment, il s’agit uniquement d’un client. Il n’existe **aucun binaire précompilé officiel** : vous devez le compiler à partir du code source, comme indiqué ci-dessous.

## Installer et exécuter Arti comme proxy SOCKS

<PointList>

<PointItem n="1" title="Installer Rust">

Installez une chaîne d’outils Rust fonctionnelle depuis le site Web [Rust](https://www.rust-lang.org/) (sous Windows, utilisez [rustup](https://rustup.rs/) et les outils de génération de Visual Studio), puis vérifiez son installation :

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Cloner le dépôt Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Compiler le binaire">

```sh
cargo build -p arti --release
```

Le binaire est créé à l’emplacement `target/release/arti`.

</PointItem>

<PointItem n="4" title="Démarrer le proxy SOCKS">

```sh
./target/release/arti proxy -p 9150
```

Cette commande démarre Arti comme proxy SOCKS5 sur le port 9150, le même port qu’utilise le navigateur Tor.

</PointItem>

<PointItem n="5" title="Configurer vos applications pour l’utiliser">

Dans les paramètres de proxy de votre navigateur ou d’une autre application, configurez le proxy SOCKS5 sur `localhost:9150`. Le trafic de cette application passe alors par le réseau Tor.

</PointItem>

</PointList>

## Fonctionnement d’ensemble

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

L’application communique avec Arti via SOCKS5, et Arti communique avec le réseau Tor. Votre trafic est ainsi anonymisé lors de sa sortie.

## Contribuer

Le code se trouve dans le dépôt [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Le code évolue encore ; attendez-vous donc à des remaniements au fur et à mesure de l’ajout de fonctionnalités.

1. Créez un fork du dépôt sur GitLab (vous devez disposer d’un compte).
2. Ajoutez votre fork comme dépôt distant, en remplaçant `_name_` par votre nom d’utilisateur GitLab :

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Ouvrez une demande de fusion depuis votre fork à l’adresse `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Pendant la revue, ajoutez de nouveaux commits plutôt que de rebaser et de fusionner les commits ; utilisez des commits `fixup!` ou `squash!` si nécessaire afin qu’ils puissent être fusionnés automatiquement par la suite.
