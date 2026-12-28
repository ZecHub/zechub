<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/GrapheneOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# GrapheneOS

GrapheneOS é um sistema operacional móvel de código aberto e sem fins lucrativos, com foco em privacidade e segurança. Ele executa aplicativos Android do dia a dia, mas reforça as partes visadas por invasores: o isolamento de aplicativos, as mitigações contra explorações e o modelo de permissões, sem tornar o telefone mais difícil de usar. Para um usuário Zcash, é uma base sólida para a autocustódia móvel: combine-o com uma carteira protegida mantida e bons hábitos operacionais.

> **Dispositivos compatíveis.** GrapheneOS só pode ser instalado em telefones Pixel Google compatíveis. A Motorola anunciou uma parceria com a Fundação GrapheneOS na MWC 2026 ([Android Authority](https://www.androidauthority.com/grapheneos-motorola-partnership-announced-3645710)), mas nenhum telefone foi anunciado até agora. Consulte [página oficial de instalação](https://grapheneos.org/install/web) para ver a lista atualizada antes de comprar um dispositivo.

## O que você recebe

- **Isolamento reforçado de aplicativos.** Os aplicativos ficam mais estritamente isolados uns dos outros do que no Android padrão, o que limita o acesso de um aplicativo comprometido.
- **Mitigações contra explorações.** O reforço da segurança da memória e as proteções baseadas em compilador reduzem classes comuns de vulnerabilidades.
- **Inicialização verificada.** Chaves protegidas por hardware permitem que o telefone verifique se o sistema operacional não foi adulterado.
- **Permissões granulares.** Você controla o que cada aplicativo pode acessar, incluindo as permissões de Rede e Sensores por aplicativo, e um painel de privacidade mostra o que os aplicativos acessaram.
- **Proteção da porta USB.** A porta USB fica restrita enquanto o telefone está bloqueado, impedindo uma via comum de ataques forenses e por cabo.
- **Criptografia ativada por padrão.** O armazenamento do dispositivo vem criptografado de fábrica.
- **Atualizações de segurança rápidas.** Os patches são lançados regularmente, mantendo você próximo das proteções mais recentes.
- **Navegador reforçado e poucos aplicativos pré-instalados.** O navegador padrão, Vanadium, foi desenvolvido para oferecer segurança e proteção contra rastreamento, e o sistema vem com o mínimo de software para manter pequena a superfície de ataque.

## Instalar GrapheneOS

Use apenas os guias oficiais de instalação. Há dois métodos compatíveis:

| Método | Indicado para | Guia |
| --- | --- | --- |
| Instalador WebUSB | A maioria das pessoas; funciona em um navegador compatível | [Guia de instalação via web](https://grapheneos.org/install/web) |
| Linha de comando | Usuários técnicos que querem controle total | [Guia de instalação da CLI](https://grapheneos.org/install/cli) |

Ambos exigem um Pixel compatível, um cabo USB (A ou C) e espaço livre suficiente no computador. A lista de sistemas operacionais e navegadores compatíveis muda a cada lançamento; por isso, consulte os pré-requisitos na página oficial ([web](https://grapheneos.org/install/web#prerequisites), [Interface de Linha de Comando](https://grapheneos.org/install/cli#prerequisites)), em vez de confiar em uma cópia disponível aqui. O método pela linha de comando não é recomendado, a menos que você tenha familiaridade com ele.

## Bons hábitos

**O dispositivo**

- Mantenha o sistema operacional atualizado e defina um PIN ou uma senha forte e exclusiva.
- Use uma tela de bloqueio segura, em vez de deixar o telefone desbloqueado.
- Faça backups regularmente para o caso de o telefone ser perdido ou danificado.
- Não faça root no telefone nem desbloqueie o bootloader além do necessário para o instalador; isso enfraquece as proteções descritas acima.

**Aplicativos e contas**

- Conceda a cada aplicativo apenas as permissões necessárias e revise-as de tempos em tempos.
- Instale aplicativos de fontes que você possa verificar e desinstale os que não usa mais ou em que não confia.
- Ative a autenticação de dois fatores nas suas contas online; [chave de segurança de hardware](/privacy-tools/2fa-hardware-devices) é a opção mais segura.
- Revise as configurações padrão e ajuste-as de acordo com suas preferências de privacidade.

**Rede e localização**

- Tenha cuidado ao usar Wi-Fi público e use uma VPN quando necessário.
- Limite o acesso à localização por aplicativo.
- Trate links e anexos não solicitados como possíveis tentativas de phishing.

**Comunidade**

- A equipe e o fórum do GrapheneOS são os melhores lugares para obter atualizações e conselhos de segurança: [entre em contato com a equipe](https://grapheneos.org/contact).

## Páginas relacionadas

- [Mensageiros seguros](/privacy-tools/secure-messengers): comunicação privada em um dispositivo reforçado
- [Criptografia PGP](/privacy-tools/pgp-encryption): troca de arquivos e e-mails criptografados
- [VPN e DVPN](/privacy-tools/vpn-and-dvpn): privacidade na camada de rede em dispositivos móveis
- [Navegadores da Web](/privacy-tools/web-browsers): escolha e reforço da segurança de um navegador móvel