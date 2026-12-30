# Feed Preview --- Monetização e Modelo Comercial

> **Status:** Proposta inicial de monetização\
> **Modelo:** Freemium + assinatura mensal + apoio voluntário\
> **Moeda:** Real brasileiro (BRL)\
> **Preço inicial proposto:** R\$ 50,00/mês para até 10 perfis

## 1. Objetivo da monetização

O Feed Preview deverá ser gratuito para quem deseja planejar o feed de
apenas um perfil do Instagram.

A monetização será baseada principalmente na quantidade de perfis que o
usuário precisa gerenciar. Pessoas que trabalham com múltiplas contas
--- como social medias, criadores de conteúdo e pequenas agências ---
poderão contratar um plano pago.

O modelo deve ser simples de entender, previsível e proporcional à
quantidade de perfis gerenciados.

Além da assinatura, haverá uma opção independente para apoiar
voluntariamente o projeto.

## 2. Modelo de planos

### 2.1. Plano gratuito

**Preço: R\$ 0,00/mês**

Inclui:

-   Uma conta de usuário.
-   Gerenciamento de um perfil do Instagram.
-   Acesso ao simulador.
-   Carregamento das publicações compatíveis com a fonte de dados
    utilizada.
-   Adição e remoção de imagens temporárias.
-   Imagens processadas localmente no navegador.
-   Sem necessidade de cartão de crédito.

O plano gratuito deverá oferecer a funcionalidade principal do produto,
sem limitar artificialmente a simulação de um único perfil.

A disponibilidade de carregamento do perfil continuará sujeita às
limitações da integração com o Instagram e não deverá ser apresentada
como universal.

### 2.2. Plano pago --- múltiplos perfis

**Preço inicial: R\$ 50,00/mês para até 10 perfis.**

O plano pago permite que o usuário gerencie até dez perfis diferentes na
mesma conta.

Inclui:

-   Todas as funcionalidades do plano gratuito.
-   Gerenciamento de até dez perfis.
-   Alternância entre perfis cadastrados.
-   Acesso ao simulador para cada perfil.
-   Mesma experiência de simulação local e temporária.

### 2.3. Perfis adicionais

Após os dez primeiros perfis, acrescentar R\$ 10,00 mensais por perfil
adicional.

Fórmula:

``` text
Mensalidade = R$ 50,00 + (perfis acima de 10 × R$ 10,00)
```

O valor mínimo pago será R\$ 50,00 por mês, correspondente a até dez
perfis.

Tabela de referência:

    Quantidade de perfis   Mensalidade
  ---------------------- -------------
                       1      Gratuito
                  2 a 10     R\$ 50,00
                      11     R\$ 60,00
                      12     R\$ 70,00
                      13     R\$ 80,00
                      14     R\$ 90,00
                      15    R\$ 100,00
                      16    R\$ 110,00
                      17    R\$ 120,00
                      18    R\$ 130,00
                      19    R\$ 140,00
                      20    R\$ 150,00

**Regra comercial:** o plano gratuito permite um perfil. A partir do
segundo perfil, o usuário precisa contratar o plano pago de R\$ 50,00,
que inclui até dez perfis.

## 3. Como contar os perfis

Para evitar ambiguidades, definir:

-   Um perfil corresponde a um username único do Instagram associado à
    conta do usuário.
-   A URL deve ser normalizada antes de verificar duplicidade.
-   O mesmo username não poderá ocupar duas vagas na mesma conta.
-   O limite é aplicado por conta, não por dispositivo ou sessão.
-   O usuário poderá remover um perfil e adicionar outro, respeitando o
    limite do plano.
-   A cobrança considera a quantidade máxima de perfis
    contratada/permitida no ciclo, conforme a regra de assinatura
    definida.

### 3.1. Regra recomendada para cobrança

A implementação inicial deverá utilizar faixas de capacidade:

-   Gratuito: 1 perfil.
-   R\$ 50/mês: até 10 perfis.
-   R\$ 60/mês: até 11 perfis.
-   R\$ 70/mês: até 12 perfis.
-   E assim sucessivamente.

O usuário não deverá pagar valores diferentes a cada vez que abrir o
simulador. A cobrança será recorrente e baseada no limite de perfis
contratado.

A aplicação deverá deixar claro quantos perfis estão incluídos no plano
e qual será a nova mensalidade antes de confirmar um upgrade.

## 4. Alteração de plano

### 4.1. Upgrade

Quando o usuário precisar de mais perfis:

1.  Acessa a área de plano/assinatura.
2.  Visualiza a quantidade atual e o limite contratado.
3.  Escolhe a nova capacidade.
4.  Visualiza o novo valor mensal.
5.  Confirma a alteração.
6.  O backend atualiza a assinatura após confirmação do provedor de
    pagamento.

A nova capacidade só deverá ser liberada após confirmação confiável do
pagamento ou do estado da assinatura.

### 4.2. Downgrade

Se o usuário reduzir a quantidade de perfis:

-   A aplicação deverá verificar quantos perfis estão cadastrados.
-   Não excluir perfis automaticamente.
-   Solicitar que o usuário escolha quais perfis manter, se necessário.
-   Explicar quando a redução de capacidade entrará em vigor.
-   Aplicar a regra de cobrança de acordo com o ciclo e as condições do
    provedor.

### 4.3. Cancelamento

Ao cancelar:

-   Informar a data de término do acesso pago.
-   Manter o acesso conforme o período já pago, quando aplicável.
-   Após o fim do período, retornar ao plano gratuito.
-   Se houver mais de um perfil cadastrado, permitir que o usuário
    escolha um para manter ativo.
-   Não apagar os demais perfis sem aviso e confirmação.
-   Bloquear a abertura de perfis acima do limite gratuito até que o
    usuário reduza a quantidade ou reative a assinatura.

Os dados e regras exatas de cancelamento, reembolso e cobrança deverão
seguir os termos apresentados ao cliente e as obrigações legais
aplicáveis.

## 5. Apoiar o projeto --- contribuição voluntária

Além dos planos, disponibilizar um botão **"Apoiar o projeto"**.

Objetivo:

Permitir que usuários satisfeitos contribuam voluntariamente para ajudar
a manter o Feed Preview e financiar melhorias.

Características:

-   Contribuição independente da assinatura.
-   Não obrigatória.
-   Não concede automaticamente funcionalidades extras.
-   Valores sugeridos poderão ser apresentados na página de apoio.
-   O usuário deverá saber que se trata de uma contribuição voluntária,
    não de uma assinatura.

Valores sugeridos para testar:

-   R\$ 5,00.
-   R\$ 10,00.
-   R\$ 20,00.
-   Outro valor, se o meio de pagamento permitir.

Não oferecer benefícios que criem obrigações operacionais antes de
validar a demanda. A página poderá agradecer publicamente apenas se o
usuário optar explicitamente por isso.

## 6. Stripe e meios de pagamento

O Stripe é uma opção a avaliar para implementar:

-   Checkout de assinatura.
-   Cobrança recorrente mensal.
-   Atualização de assinatura.
-   Cancelamento.
-   Registro de pagamentos.
-   Contribuições avulsas.

**Stripe não é gratuito por transação.** A ausência de uma mensalidade
fixa em determinada modalidade não significa ausência de custos.
Tarifas, meios de pagamento aceitos, condições para empresas
brasileiras, impostos e prazos de repasse deverão ser confirmados
diretamente na tabela brasileira vigente antes do lançamento.

A integração deverá ser feita no backend Rails.

Requisitos:

-   Criar checkout no backend.
-   Associar cliente e assinatura ao usuário.
-   Receber e validar webhooks.
-   Processar eventos de forma idempotente.
-   Atualizar o limite de perfis a partir do estado confirmado da
    assinatura.
-   Tratar pagamentos recusados, cancelamentos e inadimplência.
-   Não liberar acesso pago somente porque o navegador retornou à página
    de sucesso.
-   Não armazenar dados de cartão.

A implementação poderá usar Stripe Billing para recorrência, se
disponível e economicamente adequado. A contribuição voluntária poderá
utilizar pagamento avulso.

Se o Stripe não for adequado em custo, disponibilidade ou meios de
pagamento para o público brasileiro, comparar alternativas locais antes
de decidir. Não implementar múltiplos gateways no MVP sem necessidade.

## 7. Custos que a receita precisa cobrir

A assinatura não deve ser definida apenas pela margem desejada. É
necessário acompanhar os custos reais por usuário.

Custos potenciais:

-   Hospedagem do backend Rails.
-   Banco PostgreSQL.
-   Hospedagem/CDN do frontend, se houver custo.
-   Provedor de dados do Instagram, caso seja necessário.
-   E-mail transacional.
-   Tarifas do gateway de pagamento.
-   Domínio.
-   Monitoramento e serviços complementares.
-   Tributos e custos administrativos.

A principal incerteza financeira poderá ser o custo de obtenção de dados
do Instagram. Se cada consulta tiver custo por perfil, o plano gratuito
e o plano de R\$ 50 deverão considerar frequência de atualização, cache
e limites de uso.

Não prometer uso ilimitado antes de conhecer os custos e limites do
fornecedor de dados.

## 8. Regras para evitar abuso e custos inesperados

-   Aplicar rate limiting por usuário.
-   Aplicar limites razoáveis de atualização de perfis.
-   Utilizar cache dentro dos termos permitidos pelo fornecedor.
-   Impedir que usuários gratuitos cadastrem múltiplos perfis por
    chamadas diretas à API.
-   Validar o plano no backend em todas as operações relevantes.
-   Não confiar no estado de plano enviado pelo frontend.
-   Monitorar volume de consultas externas.
-   Alertar administradores quando o consumo se aproximar dos limites do
    fornecedor.
-   Não cobrar valores adicionais sem informar previamente o cliente.

O produto não deverá usar limites escondidos que contradigam a oferta
comercial.

## 9. Experiência de monetização na interface

### 9.1. Painel

Exibir:

-   Plano atual.
-   Quantidade de perfis utilizados.
-   Limite de perfis.
-   Valor mensal atual, se pago.
-   Ação para gerenciar assinatura.
-   Ação para adicionar perfis, respeitando o plano.

### 9.2. Quando o usuário gratuito tentar adicionar um segundo perfil

Exibir uma explicação simples:

> Seu plano gratuito permite gerenciar 1 perfil. Com o plano múltiplos
> perfis, você pode gerenciar até 10 perfis por R\$ 50/mês.

Mostrar o preço antes de iniciar o checkout.

### 9.3. Quando o usuário pago atingir o limite

Exibir:

-   Quantidade atual de perfis.
-   Novo limite desejado.
-   Valor mensal após o upgrade.
-   Botão para confirmar a alteração.

Exemplo:

> Você já utiliza 10 perfis. Para adicionar mais um, seu plano passará
> para 11 perfis por R\$ 60/mês.

## 10. Métricas comerciais

Acompanhar:

-   Usuários cadastrados.
-   Usuários ativos.
-   Percentual de usuários gratuitos.
-   Conversão de gratuito para pago.
-   Número médio de perfis por assinante.
-   Receita recorrente mensal (MRR).
-   Cancelamentos.
-   Falhas de pagamento.
-   Receita líquida após taxas.
-   Contribuições voluntárias.
-   Custo de infraestrutura por usuário.
-   Custo de consultas externas por perfil.

A métrica mais importante para validar o modelo será a conversão de
usuários que precisam gerenciar mais de um perfil.

## 11. Estratégia de lançamento

### Etapa 1 --- MVP gratuito

-   Lançar com um perfil gratuito.
-   Validar a experiência principal.
-   Medir uso e retorno.
-   Conhecer o custo real de infraestrutura e consultas.

### Etapa 2 --- Monetização inicial

-   Implementar plano de até dez perfis por R\$ 50/mês.
-   Implementar cobrança recorrente.
-   Implementar limite de perfis no backend.
-   Disponibilizar apoio voluntário.

### Etapa 3 --- Ajustes comerciais

-   Avaliar conversão e cancelamentos.
-   Avaliar custos de dados e infraestrutura.
-   Verificar se o preço de R\$ 50 é sustentável.
-   Ajustar limites ou preço somente com base em dados de uso e custos
    reais.

Não implementar cobrança antes de validar que a funcionalidade principal
funciona de maneira consistente e que os custos de fornecimento dos
dados são conhecidos.

## 12. Decisões pendentes

-   [ ] Confirmar gateway de pagamento após comparar custos e
    disponibilidade no Brasil.
-   [ ] Confirmar se o plano de R\$ 50 inclui exatamente dez perfis ou
    se haverá outra regra comercial.
-   [ ] Definir política de upgrade e downgrade durante o ciclo de
    cobrança.
-   [ ] Definir política de inadimplência e período de tolerância.
-   [ ] Definir valores sugeridos para contribuição voluntária.
-   [ ] Estimar custo por consulta ao Instagram.
-   [ ] Definir limites de atualização para cada plano.
-   [ ] Validar preço após os primeiros dados de uso.

------------------------------------------------------------------------

## Resumo comercial

O Feed Preview adotará um modelo freemium:

-   **Gratuito:** um perfil.
-   **R\$ 50/mês:** até dez perfis.
-   **Acima de dez:** acréscimo de R\$ 10/mês por perfil adicional.
-   **Apoiar o projeto:** contribuição voluntária, independente da
    assinatura.

A cobrança será recorrente, transparente e baseada na capacidade
contratada. O backend será responsável por validar o plano e aplicar os
limites.

O preço deverá ser validado considerando especialmente as tarifas de
pagamento e o custo de obtenção das publicações do Instagram. O produto
não deverá prometer consultas ilimitadas enquanto esses custos não forem
conhecidos.
