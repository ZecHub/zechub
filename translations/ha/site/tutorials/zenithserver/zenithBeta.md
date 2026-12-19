# Zenith 0.10 Beta

Za ku buƙaci zebrad mai aiki tare da kunna RPCs

# Shigar da NIX

```bash
sh <(curl --proto '=https' --tlsv1.2 -L https://nixos.org/nix/install) --no-daemon
sudo chown -R <username> /nix'
. /home/<username>/.nix-profile/etc/profile.d/nix.sh
```


Ƙara waɗannan zuwa ~/.config/nix/nix.conf ko /etc/nix/nix.conf:

`experimental-features = nix-command flakes`


# Shigar da Zenith

```bash
nix profile install git+https://code.vergara.tech/Vergara_Tech/zenith?ref=master#gui --impure
nix profile install git+https://code.vergara.tech/Vergara_Tech/zenith?ref=master
```



# Gudanar da Zenith


`zenithgui`

ko

`zenithserver`
