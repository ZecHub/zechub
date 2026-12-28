<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Designs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Projetos pós-quânticos

## Em resumo

- O site [Post-Quantum Zcash](https://zcash.github.io/pqzcash/) é um repositório público de pesquisa sobre projetos candidatos para tornar protocolos Zcash blindados seguros contra ataques quânticos.
- Ele documenta e compara sistemas de prova e esquemas de compromisso (incluindo trabalhos relacionados a Ragu e ao Projeto Tachyon).
- Entre os principais candidatos estão o **Kishu**, baseado em reticulados, e o **Hinoki** e o **Tanuki**, baseados em hash. O Hinoki tem um protótipo; os outros são atualmente modelos de desempenho.
- Nenhuma decisão de adoção foi tomada. Qualquer mudança exigiria consenso da comunidade, uma ZIP e uma atualização da rede.
- Este trabalho complementa etapas que já estão em andamento: notes recuperáveis após ataques quânticos em Ironwood (ZIP 2005) e assinaturas transparentes pós-quânticas via Bonsai (NU8).

## O que é

[Post-Quantum Zcash](https://zcash.github.io/pqzcash/) começou como documentação de uma proposta de Daira-Emma Hopwood e cresceu até se tornar um repositório de pesquisa de várias organizações. O documento principal é o livro publicado a partir do repositório. Modelos de apoio, dados e notas ficam disponíveis junto com ele.

O site deixa claro que se trata de pesquisa e análise. Nem todos os candidatos podem ser implementados na prática, e as compensações podem mudar à medida que avançar o conhecimento sobre vulnerabilidades do logaritmo discreto. A verificação formal das afirmações sobre os projetos está planejada para ser incluída no futuro.

Repositório de origem: [github.com/zcash/pqzcash](https://github.com/zcash/pqzcash)

## Principais candidatos

Três variantes de sistemas de prova estão em destaque no momento:

- **Kishu** — baseado em reticulados
- **Hinoki** — baseado em hash (há uma implementação de protótipo)
- **Tanuki** — baseado em hash (apenas modelos de desempenho)

O livro também examina esquemas de compromisso adequados para construções como Ragu (o esquema de dados com provas associado ao Projeto Tachyon), comparando opções baseadas em reticulados e em hash com a base atual anterior à computação quântica.

## Como se encaixa no roadmap

A transição pós-quântica do Zcash acontece em etapas:

1. **Já disponível** — Ironwood (NU6.3) introduziu notes recuperáveis após ataques quânticos (ZIP 2005). Elas oferecem a quem possui notes no pool Ironwood um caminho de recuperação caso as premissas sobre curvas elípticas deixem de ser seguras. Isso é recuperabilidade, não segurança pós-quântica completa.
2. **Em breve** — Bonsai oferece assinaturas pós-quânticas (baseadas em hash) para endereços transparentes, com lançamento previsto para NU8.
3. **A longo prazo** — Construções blindadas totalmente pós-quânticas (provas, assinaturas e compromissos resistentes a adversários quânticos). Os projetos documentados em Post-Quantum Zcash tratam dessa etapa.

Os esforços relacionados incluem o Projeto Tachyon (escalabilidade com privacidade pós-quântica como efeito colateral) e Epoch (pesquisa em criptografia pós-quântica de alta garantia em Shielded Labs).

## Páginas relacionadas

- [Segurança pós-quântica no Zcash](/zcash-tech/post-quantum-security)
- [O Zcash é pós-quântico?](/zcash-tech/is-zcash-post-quantum)
- [Bonsai](/zcash-tech/bonsai)
- [Projeto Tachyon](/zcash-tech/project-tachyon)
- [Ironwood](/zcash-tech/ironwood)
- [Halo](/zcash-tech/halo)

## Links externos

- [Livro Post-Quantum Zcash](https://zcash.github.io/pqzcash/)
- [Repositório pqzcash](https://github.com/zcash/pqzcash)
- [ZIP 2005](https://zips.z.cash/zip-2005) (recuperabilidade quântica)
- [Bonsai](https://bonsai.zakura.com/)
- [Projeto Tachyon](https://tachyon.z.cash/)
