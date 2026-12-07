# Valar Group

**Valar Group** é um grupo independente de engenharia que trabalha na escalabilidade de Zcash e na governança privada para detentores de ZEC. Seus principais projetos são Shielded Vote, um sistema privado de votação de detentores de moedas, e [Zakura](/zcash-tech/zakura-node), um nó completo de Zcash que desenvolve em conjunto com Project Tachyon.

<OrgLinks items='[{"label": "Website", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## Visão geral

| | |
|---|---|
| **Liderado por** | Dev Ojha, cofundador de Osmosis |
| **Foco** | Governança privada de detentores de moedas, software de nó completo, sincronização de carteiras e escalabilidade da rede |
| **Principais projetos** | Shielded Vote, Zakura, Recuperação Privada de Informação (PIR) |
| **Trabalha com** | Project Tachyon, ZODL, o Zcash Foundation e Shielded Labs |

Valar Group atua como colaborador independente e não é proprietário do protocolo. As mudanças no Protocolo ainda passam por ZIPs, implementação, revisão e sinalização da comunidade. Seu papel é projetar, desenvolver e publicar os sistemas que tornam esses processos viáveis.

## Shielded Vote

Zcash não tem governança automática on-chain. As consultas aos detentores de moedas são sinais consultivos que alimentam um processo mais amplo de consenso aproximado. Valar Group criou o **Shielded Vote** para que os detentores possam votar usando saldos protegidos sem revelar quem são nem quanto possuem.

Como funciona, em resumo:

- **Um ZEC, um voto.** Cada Ironwood ZEC mantido em uma altura de snapshot conta como um voto. Os eleitores provam que possuem um saldo não gasto naquela altura e criam uma nota de votação controlada por uma chave de governança separada.
- **Valores criptografados.** Cada voto é dividido em 16 partes criptografadas e enviado a servidores de submissão em horários aleatórios, para que não seja possível vincular um voto às notas que o originaram. Os valores são somados usando criptografia homomórfica.
- **Provas privadas.** A Recuperação Privada de Informação é usada para provar que uma nota não foi gasta sem revelar seu nullifier. A publicação no fórum afirma que o componente PIR foi auditado pela Zellic.
- **Controle compartilhado.** No projeto proposto, uma multisig de coordenação com 2 de 5 representantes de Project Tachyon, o Zcash Foundation, ZODL, Shielded Labs e Valar Group cria as rodadas de votação e admite validadores. Pelo menos 10 validadores executam a cadeia e mantêm partes da chave de descriptografia; é necessário um quórum de dois terços deles para descriptografar a contagem final, de modo que nenhuma parte isolada possa ler os votos individuais.

### A consulta NU7

O sistema de Valar Group foi usado na consulta aos detentores de moedas NU7 em 2026. Apenas ZEC gastáveis em Ironwood no snapshot de 24 de agosto podiam votar, e a votação ocorreu de 25 de agosto a 14 de setembro. Quase 2,4 milhões dos cerca de 3,6 milhões de ZEC elegíveis participaram, superando o limite de participação de 1 milhão de ZEC. Consulte [Votação de detentores de moedas protegidas](/zcash-tech/shielded-coinholder-voting) para saber o que a consulta decidiu e como participar.

## Zakura

**Zakura** é um nó completo de Zcash criado com base na base de código de Zebra e compatível com suas regras de consenso. Valar Group e Project Tachyon lideram o projeto em conjunto. A versão 1.0.0 foi lançada em 15 de julho de 2026, antes do fim da vida útil de zcashd, em 18 de julho. Ela oferece suporte a Ironwood, inclui um modo de compatibilidade que segue a interface de zcashd e pode iniciar a partir de um snapshot. Consulte [Nó Zakura](/zcash-tech/zakura-node) para conhecer os recursos e a configuração, e [Nós completos](/zcash-tech/full-nodes) para ver como se compara a Zebra.

## Recuperação Privada de Informação

As carteiras protegidas precisam examinar muitos dados da cadeia. Valar Group desenvolve serviços e bibliotecas PIR para que uma carteira possa obter as provas necessárias sem baixar conjuntos inteiros de nullifiers e sem revelar em quais notas está interessada. A PIR é uma parte essencial do Shielded Vote e também tem como objetivo acelerar a sincronização privada de carteiras de forma mais ampla.

## Ironwood

Após a vulnerabilidade Orchard, Project Tachyon, Valar Group e ZODL ajudaram a definir a arquitetura de [Ironwood](/zcash-tech/ironwood), redigiram suas regras de consenso e realizaram o trabalho de verificação formal. Shielded Labs e o Zcash Foundation também participaram, e a Foundation implementou Ironwood em Zebra.

## Páginas relacionadas

- [Nó Zakura](/zcash-tech/zakura-node): o nó completo que Valar Group lidera em conjunto
- [Votação de detentores de moedas protegidas](/zcash-tech/shielded-coinholder-voting): como as consultas funcionam e como votar
- [Projeto Tachyon](/zcash-tech/project-tachyon): o esforço de escalabilidade com o qual Valar Group trabalha
- [Shielded Labs](/zcash-organizations/shielded-labs): uma das cinco organizações na multisig do Shielded Vote
- [ZODL](/zcash-organizations/zodl): outra organização na multisig do Shielded Vote

## Fontes

- [A cadeia de votação dos detentores de moedas](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925), Zcash Community Forum, agosto de 2026
- [Relatório do 3º trimestre da Zcash: Zakura é lançada, oferta do Privacy Pool volta a 29%](https://www.techflowpost.com/en-US/article/34628), TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/), Shielded Labs