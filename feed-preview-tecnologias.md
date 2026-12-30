# Feed Preview --- Tecnologias e Infraestrutura

> **Status:** Proposta inicial para o MVP\
> **Objetivo:** Definir uma stack simples, econômica e adequada para
> desenvolvimento por uma IA de programação e manutenção pelo
> proprietário do projeto.\
> **Prioridade:** Ferramentas gratuitas ou com camada gratuita; pagar
> somente quando houver necessidade comprovada.

## 1. Princípios técnicos

1.  Priorizar ferramentas gratuitas, open source ou com camada gratuita
    utilizável no MVP.
2.  Evitar serviços pagos antes de existir uso real que justifique o
    custo.
3.  Manter a arquitetura simples: uma aplicação Rails como backend/API e
    uma aplicação React como frontend.
4.  Não introduzir serviços distribuídos, filas ou infraestrutura
    adicional sem necessidade.
5.  Manter configuração, documentação e deploy reproduzíveis.
6.  Não depender de um plano gratuito que possa suspender ou limitar o
    produto de maneira incompatível com a experiência esperada sem antes
    documentar esse risco.
7.  Separar credenciais e configurações por ambiente (`development`,
    `test`, `production`).

## 2. Stack principal

  -----------------------------------------------------------------------
  Camada                  Tecnologia              Uso
  ----------------------- ----------------------- -----------------------
  Sistema de              Windows 10              Ambiente local do
  desenvolvimento                                 desenvolvedor

  Editor                  Visual Studio Code      Edição, terminal e
                                                  integração Git

  Controle de versão      Git + GitHub            Código, histórico,
                                                  issues e colaboração
                                                  com IA

  Backend                 Ruby on Rails           API, autenticação,
                                                  regras de negócio e
                                                  integrações

  Linguagem do frontend   JavaScript ou           Interface React
                          TypeScript              

  Frontend                React                   Simulador e painel

  Bundler/dev server      Vite                    Desenvolvimento e build
                                                  do frontend

  Estilos                 SCSS                    Estilização responsiva

  Banco de dados          PostgreSQL              Usuários, perfis e
                                                  assinaturas/metadados

  Pagamentos              Stripe                  Assinaturas e
                                                  contribuições, sujeito
                                                  a disponibilidade e
                                                  taxas no Brasil

  Hospedagem              A definir               Escolher após validar
                                                  compatibilidade, custo
                                                  e operação
  -----------------------------------------------------------------------

A versão exata de Ruby, Rails, Node.js, React, Vite e PostgreSQL deverá
ser definida no início da implementação, priorizando versões estáveis e
compatíveis entre si. Registrar as versões no repositório e não
atualizar dependências principais sem testes.

## 3. Ambiente local --- Windows 10 e VS Code

### 3.1. Ambiente recomendado

Desenvolver no Windows 10 usando VS Code. Para reduzir problemas de
compatibilidade com dependências nativas do Ruby e ferramentas Unix,
avaliar o uso de **WSL2 com Ubuntu** como ambiente de execução do
backend e das ferramentas de linha de comando, mantendo o VS Code no
Windows com a extensão Remote - WSL.

Se o computador não puder utilizar WSL2, é possível trabalhar com
RubyInstaller/DevKit e PostgreSQL nativos, mas esse caminho pode exigir
ajustes adicionais de dependências.

### 3.2. Ferramentas locais

-   Git para Windows.
-   Visual Studio Code.
-   Extensão Ruby/LSP ou extensão Ruby mantida e compatível com a versão
    instalada.
-   Extensão ESLint.
-   Extensão Prettier, se adotado no projeto.
-   Extensão EditorConfig.
-   Extensão para PostgreSQL, opcional.
-   Node.js em versão LTS compatível com Vite.
-   Ruby em versão compatível com Rails.
-   PostgreSQL local, ou ambiente de desenvolvimento em container.

Não instalar extensões ou ferramentas sem necessidade. Registrar no
README as extensões recomendadas, não obrigatórias.

### 3.3. Containers

Docker Desktop/WSL2 pode ser utilizado para padronizar PostgreSQL e
outros serviços locais, mas não precisa ser uma dependência obrigatória
do MVP.

Se o projeto usar Docker Compose, mantê-lo simples, inicialmente com
PostgreSQL e, se necessário, backend. Não adicionar Kubernetes.

## 4. Repositório e organização

Utilizar GitHub como repositório principal.

### 4.1. Organização recomendada

Para o MVP, recomenda-se um monorepo simples:

``` text
feed-preview/
├── backend/                 # Ruby on Rails API
├── frontend/                # React + Vite + SCSS
├── docs/                    # Documentação do produto e técnica
├── .gitignore
├── README.md
└── .editorconfig
```

Vantagens:

-   Um único repositório para acompanhar o produto.
-   Alterações de API e frontend podem ser revisadas juntas.
-   Instruções e contexto ficam centralizados para a IA de
    desenvolvimento.
-   Menos configuração inicial de CI/CD.

O Rails poderá ser criado em `backend/` e o Vite em `frontend/`. Não
misturar os arquivos de build do frontend com o código Rails sem uma
decisão arquitetural explícita.

### 4.2. Boas práticas GitHub

-   Utilizar branches curtas por funcionalidade.
-   Fazer commits pequenos e descritivos.
-   Não versionar `.env`, credenciais, tokens ou arquivos locais.
-   Criar `.env.example` com nomes das variáveis e valores fictícios.
-   Criar issues para tarefas e bugs.
-   Usar Pull Requests mesmo em projeto individual quando isso ajudar a
    revisar mudanças feitas pela IA.
-   Manter `README.md` atualizado.
-   Proteger a branch principal quando o fluxo de trabalho justificar.

### 4.3. GitHub Actions

Utilizar GitHub Actions para automação de qualidade, se a franquia
gratuita disponível for suficiente.

Pipeline inicial:

-   Backend: instalar dependências e executar testes Rails.
-   Frontend: instalar dependências, executar lint e build.
-   Verificar formatação, se houver ferramenta configurada.

Não executar deploy automático para produção antes de configurar
segredos, ambientes e revisão do processo.

## 5. Backend --- Ruby on Rails

### 5.1. Responsabilidades

Rails será responsável por:

-   API consumida pelo React.
-   Cadastro, login e sessão/autenticação.
-   Gestão dos perfis associados a cada usuário.
-   Aplicação dos limites de plano no backend.
-   Integração com a fonte de dados do Instagram por meio do
    `InstagramProvider`.
-   Cache e rate limiting, conforme necessidade.
-   Gestão do estado de assinatura e eventos de pagamento.
-   Endpoints de saúde e observabilidade básica.

### 5.2. Modo API

Criar a aplicação Rails em modo API, salvo se houver motivo concreto
para utilizar views Rails.

Manter controllers enxutos e concentrar regras de negócio em
serviços/objetos com responsabilidades claras. Evitar abstrações
genéricas em excesso.

### 5.3. Autenticação

Escolher uma solução compatível com a arquitetura React + Rails e
documentar:

-   Como são emitidos e renovados tokens ou sessões.
-   Como ocorre logout.
-   Como funciona recuperação de senha.
-   Como proteger endpoints.
-   Como armazenar credenciais no navegador com segurança.

Não armazenar tokens de longa duração em `localStorage` por
conveniência. Preferir uma estratégia de sessão segura com cookies
`HttpOnly`, `Secure` e `SameSite` quando a arquitetura de domínios
permitir, ou justificar tecnicamente outra estratégia.

A implementação deverá considerar CORS, CSRF e proteção contra abuso.
Não implementar autenticação própria de criptografia ou gerenciamento de
senhas; utilizar mecanismos e bibliotecas consolidados.

### 5.4. Processamento assíncrono

Não adicionar Sidekiq/Redis no início sem uma necessidade concreta.

A primeira versão pode realizar consultas externas síncronas com
timeouts curtos, limites e cache simples, se o tempo de resposta
permitir. Caso a integração exija processamento em background, escolher
uma solução compatível com a hospedagem e documentar o custo
operacional.

## 6. Frontend --- React, Vite e SCSS

### 6.1. Responsabilidades

React será responsável por:

-   Landing page e telas autenticadas.
-   Painel de perfis.
-   Campo de URL.
-   Estados de carregamento e erro.
-   Grade do feed.
-   Seleção e pré-visualização de imagens locais.
-   Controles de adicionar/remover imagens.
-   Exibição dos limites e estado do plano.

### 6.2. Vite

Utilizar Vite para:

-   Servidor de desenvolvimento.
-   Build otimizado de produção.
-   Variáveis públicas de configuração.
-   Integração com React.

Variáveis disponibilizadas ao frontend não podem conter segredos. Chaves
privadas da Meta, Stripe ou banco de dados devem existir somente no
backend.

### 6.3. SCSS

Utilizar SCSS com organização simples e consistente.

Estrutura sugerida:

``` text
frontend/src/
├── app/
├── components/
├── features/
│   ├── authentication/
│   ├── profiles/
│   └── feed-simulator/
├── styles/
│   ├── abstracts/
│   ├── base/
│   ├── components/
│   └── layout/
└── main.jsx
```

A estrutura pode ser adaptada conforme o tamanho real do frontend.
Evitar criar arquivos e camadas vazias apenas para seguir uma convenção.

### 6.4. Responsividade

Adotar mobile first:

-   Testar larguras pequenas desde o início.
-   Garantir grade sem rolagem horizontal.
-   Manter controles acessíveis por toque.
-   Testar seleção de imagens em navegadores móveis.
-   Evitar carregar imagens em resolução maior que a necessária para a
    prévia.

## 7. Banco de dados --- PostgreSQL

PostgreSQL será o banco relacional principal.

Dados que poderão ser persistidos:

-   Usuários e credenciais gerenciadas pelo mecanismo de autenticação.
-   Perfis cadastrados e associação com usuários.
-   Plano e estado da assinatura.
-   Identificadores de clientes/assinaturas do Stripe, quando aplicável.
-   Eventos de pagamento processados, com retenção mínima necessária.
-   Metadados operacionais estritamente necessários.

Não persistir:

-   Arquivos de imagem adicionados pelo usuário para simulação.
-   URLs temporárias `blob:`.
-   Conteúdo binário das imagens simuladas.
-   Estado temporário da grade, salvo decisão futura documentada.

A persistência de dados obtidos do Instagram deverá respeitar as
condições e limites da fonte. Não criar uma cópia permanente das
publicações sem verificar se isso é permitido.

## 8. Pagamentos --- Stripe

O Stripe poderá ser utilizado para assinaturas e contribuições caso:

-   A conta possa ser aberta e operada pela entidade responsável no
    Brasil.
-   Os produtos e o modelo de cobrança sejam aceitos.
-   As taxas sejam compatíveis com o preço de R\$ 50.
-   A modalidade de pagamento desejada esteja disponível.

**Importante:** Stripe não deve ser tratado como gratuito. Em geral, não
há mensalidade obrigatória para a conta padrão, mas há tarifas por
transação e condições específicas por meio de pagamento. Confirmar os
preços brasileiros e as condições vigentes antes de definir o preço
final.

A integração deverá ser feita no backend. O frontend nunca deverá
decidir sozinho se o usuário tem acesso pago.

Requisitos técnicos:

-   Criar checkout/assinatura no backend.
-   Associar customer e subscription IDs ao usuário.
-   Validar assinatura de webhooks.
-   Processar eventos de forma idempotente.
-   Tratar pagamento aprovado, falha, cancelamento, renovação e período
    de inadimplência.
-   Não confiar somente no redirecionamento de sucesso do checkout.
-   Não armazenar dados de cartão.

A especificação comercial e as regras de cobrança estarão no documento
de monetização.

## 9. Hospedagem --- decisão em aberto

A hospedagem ainda não está definida. Não escolher apenas pelo preço de
entrada: verificar suporte a Rails, PostgreSQL, processos persistentes,
HTTPS, backups, logs, deploy e custo após o período promocional.

### 9.1. Opção A --- Hostinger

Avaliar a Hostinger caso o plano disponível ofereça suporte real a
aplicações Ruby on Rails e processos necessários.

Antes de contratar, confirmar:

-   Suporte à versão de Ruby/Rails necessária.
-   Possibilidade de executar processos persistentes da aplicação.
-   Suporte e versão de PostgreSQL, ou possibilidade de banco gerenciado
    externo.
-   Acesso SSH e ferramentas de deploy.
-   Variáveis de ambiente e gestão de segredos.
-   Jobs agendados e workers, se necessários.
-   Backups e restauração.
-   Limites de CPU, RAM, armazenamento e tráfego.
-   Preço de renovação, não somente preço promocional.

Não presumir que hospedagem compartilhada tradicional seja adequada para
Rails. Se o plano não permitir executar Rails de forma suportada, não
utilizá-lo para o backend.

O domínio já existente na Hostinger poderá continuar
registrado/gerenciado ali mesmo que a aplicação seja hospedada em outro
fornecedor. DNS não obriga a hospedar o backend no mesmo lugar.

### 9.2. Opção B --- Cloudflare

Cloudflare é interessante para DNS, proteção, CDN e hospedagem de
frontend estático.

Possíveis usos:

-   DNS do domínio.
-   Cloudflare Pages ou Workers para frontend, conforme a arquitetura
    escolhida.
-   CDN e cache de assets estáticos.
-   Proteção e regras de tráfego.

**Limitação importante:** Cloudflare Workers não é um ambiente
convencional para executar uma aplicação Ruby on Rails. Não planejar
hospedar o backend Rails diretamente em Workers como se fosse um
servidor Ruby persistente.

Uma arquitetura possível é:

-   Frontend React/Vite como site estático na Cloudflare.
-   Backend Rails em um serviço que suporte Ruby e processos web
    persistentes.
-   PostgreSQL em serviço compatível.
-   Domínio e DNS gerenciados pela Cloudflare ou Hostinger.

Cloudflare Pages/Workers e seus limites gratuitos devem ser conferidos
na documentação e no painel antes do deploy. O uso de serviços
adicionais pode gerar cobrança.

### 9.3. Opção C --- outro provedor compatível com Rails

Também avaliar provedores de aplicação que ofereçam suporte explícito a
Ruby/Rails e PostgreSQL.

Comparar custo mensal real, limites do plano, suspensão por inatividade,
backups, região, logs e facilidade de deploy. Não assumir que um plano
gratuito será permanente ou adequado para produção.

### 9.4. Critérios de escolha

A decisão deverá considerar:

1.  Custo total mensal do backend e banco.
2.  Suporte oficial a Ruby on Rails.
3.  Disponibilidade de PostgreSQL.
4.  Suspensão por inatividade e cold start.
5.  Limites de CPU, RAM e tráfego.
6.  HTTPS e domínio próprio.
7.  Backups e recuperação.
8.  Logs e monitoramento.
9.  Facilidade de deploy pelo GitHub.
10. Preço após promoções e possibilidade de crescimento.

**Recomendação inicial:** manter a decisão em aberto até o spike do
Instagram e a primeira estimativa de tráfego. Não contratar
infraestrutura paga antecipadamente.

## 10. Serviços complementares

Priorizar o que já está incluído na stack.

  -----------------------------------------------------------------------
  Necessidade             Primeira opção          Observação
  ----------------------- ----------------------- -----------------------
  Repositório             GitHub                  Plano gratuito pode
                                                  atender o projeto
                                                  individual.

  CI                      GitHub Actions          Observar franquias e
                                                  limites do plano.

  DNS                     Cloudflare ou Hostinger Manter domínio onde já
                                                  está registrado, se
                                                  conveniente.

  Frontend estático       Cloudflare Pages ou     Confirmar limites
                          hospedagem equivalente  atuais.

  Backend                 Hospedagem compatível   Provavelmente será o
                          com Rails               principal custo fixo.

  Banco                   PostgreSQL              Preferir serviço com
                                                  backups.

  Monitoramento           Logs do provedor +      Não instalar stack
                          ferramenta gratuita, se complexa no MVP.
                          necessária              

  E-mail transacional     Avaliar fornecedor com  Necessário para
                          camada gratuita         recuperação de senha e
                                                  avisos; validar limites
                                                  e entregabilidade.
  -----------------------------------------------------------------------

Não adicionar ferramentas externas antes de identificar uma necessidade
concreta.

## 11. Segurança e gestão de segredos

-   Manter segredos fora do Git.
-   Usar variáveis de ambiente ou secret manager do provedor.
-   Criar `.env.example` sem credenciais reais.
-   Utilizar HTTPS em produção.
-   Configurar CORS para os domínios efetivamente utilizados.
-   Configurar cookies e CSRF conforme o modelo de autenticação.
-   Validar webhooks do Stripe.
-   Aplicar rate limiting nos endpoints sensíveis.
-   Manter dependências atualizadas com revisão e testes.
-   Não registrar tokens, senhas ou dados de cartão nos logs.
-   Restringir permissões de banco e credenciais por ambiente.

## 12. Testes e qualidade

### Backend

-   Testes de modelos e validações.
-   Testes de serviços e regras de plano.
-   Testes de autenticação e autorização.
-   Testes de URL parser e prevenção de SSRF.
-   Testes do provider com respostas mockadas.
-   Testes de webhooks e idempotência, quando pagamentos forem
    implementados.

### Frontend

-   Testes dos componentes principais.
-   Testes de adição e remoção de imagens.
-   Testes de limpeza de object URLs.
-   Testes de estados de carregamento e erro.
-   Testes responsivos em tamanhos móveis e desktop.
-   Testes de build de produção.

### Integração

-   Testar frontend com backend local.
-   Testar CORS, cookies e sessão.
-   Testar fluxo completo de cadastro e carregamento de perfil.
-   Testar limites de plano no backend.

Não adicionar uma ferramenta de testes pesada sem necessidade. Utilizar
os recursos padrão do Rails e uma ferramenta de testes compatível com
React/Vite.

## 13. Estratégia de deploy

1.  Desenvolver localmente.
2.  Executar testes e build.
3.  Fazer push para GitHub.
4.  Revisar alterações.
5.  Configurar variáveis e segredos no ambiente de hospedagem.
6.  Fazer deploy de staging, se disponível.
7.  Validar migrações e conexão com PostgreSQL.
8.  Validar autenticação, integração externa e CORS.
9.  Promover para produção.
10. Monitorar logs e erros após o deploy.

Não executar migrações destrutivas automaticamente sem backup e plano de
reversão.

## 14. Ordem de implementação recomendada

1.  Validar a API oficial da Meta em um spike curto, sem implementar o
    backend do produto.
2.  Finalizar e testar o protótipo React/Vite/SCSS com dados fictícios e
    imagens somente em memória no navegador.
3.  Integrar ao simulador uma fonte aprovada.
4.  Desenvolver o backend Rails e o banco PostgreSQL.
5.  Implementar cadastro, autenticação e gerenciamento de perfis.
6.  Definir planos gratuitos e pagos após validar interesse e custos.
7.  Escolher hospedagem e preparar a publicação.

Não contratar infraestrutura paga nem implementar Stripe durante o
spike e a validação do protótipo.

## 15. Decisões ainda pendentes

-   [ ] WSL2 ou Ruby nativo no Windows 10.
-   [ ] Versões estáveis exatas de Ruby, Rails, Node e PostgreSQL.
-   [ ] Estratégia de autenticação React/Rails.
-   [ ] Hospedagem do backend Rails.
-   [ ] Hospedagem do PostgreSQL e política de backup.
-   [ ] Hospedagem do frontend.
-   [ ] Fornecedor de e-mail transacional.
-   [ ] Fonte de dados do Instagram após a prova de conceito.
-   [ ] Provedor de pagamentos e tarifas efetivas no Brasil.

------------------------------------------------------------------------

## Resumo

Stack preferencial do projeto:

-   Windows 10 + VS Code para desenvolvimento.
-   Git + GitHub para versionamento.
-   Ruby on Rails em modo API.
-   React + Vite para frontend.
-   SCSS para estilos.
-   PostgreSQL para dados persistentes.
-   Stripe como opção de pagamentos, sujeito a tarifas e
    disponibilidade.
-   Cloudflare para DNS/CDN e possivelmente frontend estático.
-   Hospedagem Rails ainda em aberto, escolhida somente após verificar
    suporte e custo real.

A prioridade é manter o MVP simples e barato sem escolher uma hospedagem
inadequada apenas por oferecer um plano gratuito.
