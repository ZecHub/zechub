# Administre uma tesouraria comunitária privada com Zcash

<span>Intermediário - 7 min</span>

Guarde e gaste fundos compartilhados sem divulgar seu saldo, seu histórico de gastos ou quem faz parte da equipe. Este guia é para DAOs, programas de subsídios, equipes de código aberto e outros grupos que administram dinheiro em conjunto.

## Por que uma tesouraria pública é um risco

Em uma blockchain transparente, qualquer pessoa pode consultar o saldo de uma tesouraria, cada pagamento que ela faz e, muitas vezes, as pessoas por trás dela. Isso atrai ataques aos fundos, pressiona decisões que deveriam ser tomadas internamente e revela sua estratégia a qualquer pessoa que esteja observando.

Uma tesouraria protegida mantém o saldo, os pagamentos e as contrapartes privados, enquanto os membros ainda podem cobrar responsabilidade do grupo por meio de registros que vocês escolhem compartilhar.

## O que você precisa

- Uma carteira compatível com Zcash protegido, de preferência com assinatura por limiar ou multisig, para que nenhuma pessoa controle os fundos sozinha. Consulte [diretório de carteiras](/wallets).
- Regras internas claras sobre quem pode solicitar, aprovar e enviar pagamentos.
- Um local compartilhado para os registros da tesouraria, como uma planilha mantida pelo grupo.

## Como configurar

### Etapa 1: Decida quem controla os fundos

Uma única pessoa com a única chave é um ponto único de falha, tanto em caso de perda quanto de pressão. Para fundos compartilhados, prefira uma carteira que permita que várias pessoas aprovem um pagamento, como carteiras com suporte a multisig FROST. Se começar com uma única pessoa como tesoureira, registre isso e planeje passar para o controle compartilhado.

### Etapa 2: Crie o endereço da tesouraria

Crie uma carteira dedicada e gere um endereço unificado com um receptor protegido. Armazene a frase de recuperação offline e certifique-se de que pelo menos 2 membros de confiança saibam onde ela está.

### Etapa 3: Defina as funções

Separe as responsabilidades:

- **Tesoureiro:** controla os fundos e envia os pagamentos aprovados
- **Contribuidores:** solicitam gastos
- **Revisores:** aprovam solicitações dentro do grupo

Associe essas funções a pseudônimos ou nomes internos, não a identidades públicas.

### Etapa 4: Receba fundos de forma privada

Publique o endereço protegido e peça aos contribuidores que enviem fundos de carteiras protegidas. Um contribuidor que envia de um endereço transparente expõe o próprio lado do pagamento.

### Etapa 5: Registre internamente cada movimentação

Use memorandos e um registro fora da cadeia em conjunto. Um memorando como Subsídio #12 - Pagamento de desenvolvedor vincula cada pagamento a uma decisão. Concilie a carteira com seu registro todo mês.

### Etapa 6: Pague de forma privada

Após a aprovação de um pagamento, envie-o do saldo protegido para o endereço protegido do destinatário. Não anuncie valores nem destinatários em canais públicos.

### Etapa 7: Preste contas aos membros sem expor a tesouraria

Compartilhe resumos periódicos de receitas e despesas. Se os membros ou auditores precisarem verificar os valores, forneça a eles um [chave de visualização](/zcash-tech/viewing-keys), que mostra a atividade, mas não pode gastar fundos.

## Erros comuns a evitar

- **Usar um endereço transparente para a tesouraria.** O saldo e o histórico se tornam públicos.
- **Publicar o saldo ou o endereço junto ao nome de um membro da equipe.** Isso vincula a tesouraria a pessoas específicas.
- **Dar a única chave a uma pessoa.** Uma perda, pressão ou disputa pode bloquear os fundos.
- **Não manter um registro interno.** Privado não significa sem registro.

## Relacionado

- [Quem pode ver seu pagamento em Zcash](/start-here/who-can-see-your-zcash-payment)
- [Envie dinheiro sem vincular sua identidade](/zcash-use-cases/send-money-without-linking-identity)
- [Mantendo registros com ZEC protegido](/zcash-use-cases/keeping-records-with-shielded-zec)

## Progresso

**Etapa 5 de 8**

Você entende como administrar fundos compartilhados de forma privada.

## Próxima etapa

- [Aceite doações privadas como uma organização sem fins lucrativos dos EUA](/zcash-use-cases/accept-private-donations-as-a-us-nonprofit)