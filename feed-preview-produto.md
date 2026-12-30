# Feed Preview --- Documento do Produto

> **Status:** Especificação inicial do produto (MVP)\
> **Tipo:** SaaS web\
> **Documento:** Produto e requisitos funcionais\
> **Última atualização:** Dezembro de 2026

## 1. Visão geral

O **Feed Preview** é uma aplicação web que permite ao usuário visualizar
como ficaria o feed de um perfil do Instagram antes de publicar novas
fotos.

Após criar uma conta e entrar no sistema, o usuário informa a URL de um
perfil público do Instagram. O sistema tenta carregar as nove
publicações mais recentes desse perfil e as apresenta em uma grade
semelhante à visualização de perfil do Instagram.

O usuário pode adicionar imagens do próprio computador ou celular por
meio de um botão de adicionar (`+`). Essas imagens aparecem na grade
como publicações simuladas, permitindo visualizar a composição do feed
sem publicar nada no Instagram.

As imagens adicionadas pelo usuário são temporárias: permanecem apenas
durante a sessão atual no navegador e deixam de estar disponíveis quando
a página é fechada ou recarregada. O produto não deve armazenar
permanentemente essas imagens.

### 1.1. Proposta de valor

Oferecer a maneira mais simples e rápida de planejar visualmente um feed
do Instagram, sem precisar publicar fotos de teste, utilizar aplicativos
complexos ou reorganizar manualmente imagens em ferramentas de edição.

### 1.2. Diferenciais

-   Simplicidade: inserir uma URL e visualizar o feed.
-   Gratuito para gerenciar um perfil.
-   Visualização familiar, inspirada na grade de três colunas do
    Instagram.
-   Adição de imagens diretamente do computador ou celular.
-   Imagens de planejamento temporárias, sem armazenamento permanente
    pelo produto.
-   Interface responsiva e mobile first.
-   Possibilidade de gerenciar mais de um perfil em um plano pago.

## 2. Público-alvo

O produto é destinado principalmente a:

-   Criadores de conteúdo.
-   Influenciadores digitais.
-   Pequenos empreendedores.
-   Lojas e marcas que utilizam o Instagram.
-   Fotógrafos e profissionais de comunicação.
-   Social media e agências que planejam publicações para clientes.
-   Pessoas que desejam manter uma identidade visual consistente no
    próprio perfil.

## 3. Objetivos do produto

### 3.1. Objetivo principal

Permitir que qualquer usuário compatível com as fontes de dados
disponíveis visualize e planeje a aparência de um feed do Instagram com
o mínimo de etapas possível.

### 3.2. Objetivos secundários

-   Reduzir o tempo necessário para planejar publicações.
-   Facilitar a comparação entre diferentes combinações de imagens.
-   Permitir que o usuário teste imagens sem publicá-las.
-   Oferecer uma experiência acessível tanto em dispositivos móveis
    quanto em computadores.
-   Criar uma base para futuras funcionalidades de planejamento e
    organização de conteúdo.

### 3.3. O que o produto não pretende fazer

Na primeira versão, o produto não será:

-   Um agendador de publicações.
-   Uma ferramenta para publicar diretamente no Instagram.
-   Um editor avançado de imagens.
-   Um sistema de análise de métricas ou engajamento.
-   Uma ferramenta para visualizar stories, reels ou destaques como
    conteúdo separado.
-   Uma rede social ou plataforma de compartilhamento de feeds.

## 4. Experiência do usuário

O fluxo abaixo descreve o produto integrado, após a validação da fonte de
dados. A primeira entrega será um protótipo sem login, backend ou
integração externa, usando dados fictícios.

### 4.1. Fluxo principal

1.  O usuário acessa o site.
2.  Cria uma conta ou realiza login.
3.  É direcionado ao painel principal.
4.  Informa a URL de um perfil público do Instagram.
5.  O sistema valida a URL e consulta a fonte de dados disponível.
6.  Caso o perfil seja compatível, o sistema carrega as nove publicações
    mais recentes.
7.  O usuário visualiza a grade do feed.
8.  Clica no botão `+` para adicionar uma imagem.
9.  Seleciona uma imagem do computador ou celular.
10. A imagem aparece na grade como uma publicação simulada.
11. O usuário pode adicionar outras imagens e avaliar o resultado.
12. Ao fechar ou recarregar a página, as imagens temporárias e o estado
    de planejamento são descartados.

### 4.2. Fluxo resumido

``` text
Acesso ao site
    |
    v
Login / Cadastro
    |
    v
Painel principal
    |
    v
Inserir URL do Instagram
    |
    v
Validar perfil e consultar publicações
    |
    v
Carregar as 9 publicações mais recentes
    |
    v
Visualizar grade do feed
    |
    +------> Adicionar imagem (+)
    |              |
    |              v
    |       Selecionar imagem
    |              |
    |              v
    |       Inserir na grade
    |              |
    |              v
    +------> Continuar planejando
                   |
                   v
          Fechar / recarregar página
                   |
                   v
          Descartar imagens temporárias
```

## 5. Funcionalidades

### 5.1. Autenticação e conta

O usuário deverá conseguir:

-   Criar uma conta com e-mail e senha.
-   Realizar login.
-   Encerrar a sessão.
-   Solicitar recuperação de senha.
-   Acessar seu painel de perfis.

A autenticação é necessária para associar os perfis gerenciados à conta
do usuário e controlar os limites do plano.

### 5.2. Cadastro e seleção de perfil

O painel principal deverá possuir um campo para inserir a URL de um
perfil do Instagram.

Exemplo:

`https://www.instagram.com/usuario/`

Requisitos:

-   Aceitar URLs válidas de perfis do Instagram.
-   Normalizar a URL antes de realizar a consulta.
-   Identificar o nome de usuário do perfil.
-   Impedir URLs que não correspondam a perfis suportados.
-   Exibir mensagens claras quando o perfil não puder ser localizado ou
    consultado.
-   Não solicitar senha ou credenciais do Instagram ao usuário.

Cada perfil cadastrado será uma unidade de gerenciamento para fins de
limite do plano.

**Plano gratuito:** permite gerenciar um perfil.

**Plano pago:** permite gerenciar mais de um perfil, conforme os limites
definidos comercialmente.

O usuário poderá selecionar um perfil já cadastrado para abrir seu
simulador.

### 5.3. Carregamento das publicações

Ao informar uma URL, o sistema deverá buscar as nove publicações mais
recentes do perfil, desde que a fonte de dados utilizada permita essa
consulta.

Requisitos:

-   Exibir somente as nove publicações mais recentes.
-   Priorizar imagens de publicações do feed.
-   Respeitar a ordem cronológica, da mais recente para a mais antiga.
-   Utilizar imagens em resolução adequada para a visualização.
-   Exibir um indicador de carregamento durante a consulta.
-   Exibir mensagens de erro específicas para perfis privados,
    inexistentes, incompatíveis ou temporariamente indisponíveis.
-   Não carregar publicações adicionais desnecessariamente.
-   Permitir atualizar os dados do perfil por meio de uma ação explícita
    de atualização.

A atualização deverá consultar novamente as publicações e substituir a
referência visual das nove publicações originais. As imagens adicionadas
pelo usuário durante a sessão não deverão desaparecer silenciosamente:
antes de uma atualização que possa alterar a grade, o sistema deverá
avisar que o planejamento atual poderá ser reiniciado.

**Importante:** a aplicação deverá obter as publicações por uma
integração permitida e documentada. Não deverá depender de automação de
login, coleta não autorizada ou armazenamento de credenciais do
Instagram.

### 5.4. Simulador do feed

A tela principal do produto será o simulador.

A grade deverá reproduzir visualmente a organização tradicional do feed
de perfil do Instagram:

-   Três colunas.
-   Imagens quadradas na grade.
-   Espaçamento mínimo entre as imagens.
-   Proporções consistentes.
-   Adaptação à largura disponível.
-   Ordenação das publicações da mais recente para a mais antiga.

O simulador deverá deixar claro que se trata de uma prévia e não de uma
representação oficial ou publicação real do Instagram.

### 5.5. Adicionar imagens

O usuário deverá encontrar um botão `+` para adicionar imagens à
simulação.

O botão deverá funcionar em desktop e dispositivos móveis.

Ao clicar:

-   Em computadores, abrir o seletor de arquivos do sistema.
-   Em celulares, permitir selecionar imagens disponíveis no
    dispositivo, respeitando os recursos do navegador.
-   Aceitar formatos de imagem comuns, como JPG, JPEG, PNG e WebP.
-   Validar o tipo e o tamanho do arquivo.
-   Exibir uma prévia antes ou imediatamente após a seleção.
-   Inserir a imagem na grade sem enviá-la para armazenamento
    permanente.

As imagens adicionadas deverão aparecer no início da grade,
representando novas publicações mais recentes e deslocando visualmente
as anteriores.

O usuário poderá adicionar várias imagens durante a mesma sessão.

### 5.6. Remover imagens simuladas

Cada imagem adicionada pelo usuário deverá possuir uma opção de remoção.

Ao remover uma imagem:

-   Ela deverá desaparecer da grade.
-   As demais imagens deverão ocupar os espaços correspondentes.
-   O arquivo temporário deverá ser liberado quando não for mais
    necessário.

As publicações originais carregadas do Instagram não poderão ser
removidas pelo usuário nesta versão.

### 5.7. Persistência temporária

A privacidade e a ausência de armazenamento de imagens são
características importantes do produto.

As imagens adicionadas pelo usuário deverão:

-   Ser processadas no próprio navegador sempre que possível.
-   Utilizar URLs temporárias criadas a partir dos arquivos locais, como
    `URL.createObjectURL()`.
-   Não ser enviadas ao backend.
-   Não ser armazenadas em banco de dados, Cloudflare R2 ou serviços de
    armazenamento.
-   Não ser salvas em `localStorage` ou `IndexedDB`.
-   Ter suas URLs temporárias liberadas com `URL.revokeObjectURL()`
    quando não forem mais necessárias.
-   Desaparecer quando a página for fechada ou recarregada.

O estado do simulador também será temporário na primeira versão. Ao
retornar posteriormente, o usuário deverá carregar novamente o perfil e
selecionar suas imagens.

A aplicação não deverá prometer que o navegador apaga imediatamente
todos os vestígios físicos de um arquivo do dispositivo. A garantia do
produto é que ele não mantém uma cópia persistente no servidor e não
persiste o arquivo no armazenamento da aplicação.

### 5.8. Estados e mensagens da interface

A aplicação deverá tratar os seguintes estados:

  -----------------------------------------------------------------------
  Estado                              Comportamento
  ----------------------------------- -----------------------------------
  Inicial                             Solicitar uma URL de perfil.

  Carregando                          Exibir indicador de carregamento.

  Sucesso                             Mostrar as nove publicações.

  Perfil privado                      Informar que não é possível
                                      carregar o perfil.

  Perfil incompatível                 Explicar que a fonte disponível não
                                      suporta aquele tipo de conta.

  Perfil inexistente                  Informar que não foi possível
                                      localizar o perfil.

  Erro temporário                     Oferecer a possibilidade de tentar
                                      novamente.

  Sem publicações disponíveis         Informar que não há imagens para
                                      exibir.

  Imagem inválida                     Informar o formato ou tamanho não
                                      aceito.

  Limite do plano                     Apresentar uma mensagem explicando
                                      o limite de perfis.
  -----------------------------------------------------------------------

## 6. Interface e experiência visual

### 6.1. Estratégia de design

A interface deverá ser minimalista, moderna e intuitiva.

O foco visual deverá estar no feed, evitando menus e elementos
desnecessários.

O produto deve ter identidade própria, sem tentar reproduzir
integralmente a interface do Instagram ou utilizar elementos de marca
que sugiram associação oficial com a Meta.

### 6.2. Mobile first

O desenvolvimento deverá priorizar celulares.

No mobile:

-   A grade deverá ocupar a maior parte da largura disponível.
-   O botão `+` deverá ser facilmente acessível.
-   O campo de URL deverá ser simples e compacto.
-   Os controles deverão ser adequados para interação por toque.
-   A interface deverá evitar rolagem horizontal.
-   O simulador deverá preservar a proporção quadrada das imagens.

No desktop:

-   O simulador poderá ser centralizado em uma área de largura limitada.
-   O campo de URL e os controles poderão ficar em uma barra superior ou
    lateral.
-   A grade deverá manter três colunas, sem distorcer as imagens.

### 6.3. Telas previstas

1.  **Landing page:** apresentação do produto, benefícios e botão para
    começar.
2.  **Cadastro:** criação da conta.
3.  **Login:** autenticação.
4.  **Painel:** gerenciamento dos perfis associados à conta.
5.  **Simulador:** visualização e planejamento do feed.
6.  **Configurações da conta:** dados básicos e gerenciamento da conta.
7.  **Planos:** apresentação das possibilidades de assinatura.
8.  **Apoiar:** página ou ação para contribuições voluntárias.

## 7. Regras de negócio

### 7.1. Perfis

-   Cada URL de perfil corresponde a um perfil distinto.
-   A URL deverá ser normalizada para evitar duplicidades.
-   O limite de perfis será controlado por conta.
-   O plano gratuito permite um perfil cadastrado.
-   O plano pago permite múltiplos perfis, de acordo com a modalidade
    contratada.
-   A troca ou inclusão de perfis deverá respeitar o limite da conta.
-   O mesmo perfil não deverá ser cadastrado duas vezes na mesma conta.

### 7.2. Imagens

-   As imagens originais são referências carregadas da fonte de dados.
-   As imagens adicionadas pelo usuário são arquivos locais temporários.
-   Imagens temporárias não são compartilhadas com outros usuários.
-   Imagens temporárias não são persistidas no servidor.
-   Imagens temporárias são descartadas ao encerrar ou recarregar a
    sessão da página.
-   O usuário poderá adicionar e remover imagens livremente durante a
    sessão.

### 7.3. Limites

O produto deverá controlar:

-   Quantidade de perfis por conta.
-   Quantidade de imagens adicionadas simultaneamente, caso necessário.
-   Tamanho máximo de cada imagem.
-   Tipos de arquivo aceitos.
-   Frequência de atualização dos dados dos perfis, para respeitar os
    limites da integração utilizada.

Os limites exatos de tamanho e quantidade de imagens poderão ser
definidos durante a implementação e os testes do MVP.

## 8. Privacidade, segurança e conformidade

O produto deverá adotar os seguintes princípios:

-   Não solicitar credenciais do Instagram.
-   Não armazenar arquivos enviados para simulação.
-   Não expor tokens de integração no frontend.
-   Validar e normalizar URLs no backend.
-   Proteger as rotas autenticadas.
-   Aplicar limites de requisição para evitar abuso.
-   Não permitir que URLs arbitrárias sejam utilizadas como destino de
    requisições internas do backend.
-   Evitar armazenar dados pessoais desnecessários.
-   Disponibilizar política de privacidade e termos de uso.
-   Observar a LGPD e os termos aplicáveis das plataformas integradas.

As imagens públicas obtidas do Instagram deverão ser exibidas
respeitando as condições da fonte e os direitos dos respectivos
titulares. O produto não deverá assumir que uma publicação pública está
livre de direitos autorais.

## 9. Integração com o Instagram --- principal desafio técnico

Esta é a parte mais importante e também a maior dependência externa do
produto.

O MVP não suportará perfis privados. A validação priorizará perfis
públicos profissionais (Business e Creator), caso a API oficial permita
consultá-los nas condições necessárias. Perfis pessoais públicos não
serão anunciados como compatíveis sem validação explícita.

### 9.1. O problema

O usuário informa somente a URL de um perfil, por exemplo:

`https://www.instagram.com/usuario/`

A aplicação precisa identificar o perfil e recuperar as nove publicações
mais recentes, incluindo referências de imagem que possam ser exibidas
na grade.

Entretanto, a API oficial do Instagram não disponibiliza uma consulta
irrestrita para qualquer perfil público.

### 9.2. Alternativa A --- Instagram Graph API

A API oficial é a alternativa preferencial quando o perfil consultado é
compatível com os recursos de descoberta disponíveis.

A API oferece recursos para contas profissionais (Business e Creator),
incluindo funcionalidades de descoberta de outros perfis profissionais
em condições específicas.

Limitações:

-   Não atende indistintamente contas pessoais/consumer.
-   Exige configuração de aplicação na Meta e permissões adequadas.
-   A descoberta depende dos requisitos e limites definidos pela Meta.
-   Não deve ser apresentada como solução universal para qualquer URL
    pública.

Documentação de referência:

-   https://developers.facebook.com/docs/instagram-platform/
-   https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api

### 9.3. Alternativa B --- Instagram oEmbed

A API oEmbed pode retornar uma incorporação HTML de uma publicação
pública específica.

Ela não resolve a descoberta das nove publicações mais recentes de um
perfil, pois exige a URL de uma publicação individual.

Portanto, poderá ser útil para funcionalidades futuras, mas não será a
fonte principal do simulador.

Documentação:

-   https://developers.facebook.com/docs/graph-api/reference/instagram-oembed/

### 9.4. Alternativa C --- Provedor externo autorizado

Podemos avaliar fornecedores que ofereçam acesso a dados públicos do
Instagram por meio de uma integração documentada e que possuam
autorização e condições de uso adequadas.

Antes de escolher um fornecedor, será necessário verificar:

-   Se permite consultar perfis públicos por URL ou username.
-   Se atende contas pessoais e profissionais.
-   Se retorna as nove publicações mais recentes.
-   Se disponibiliza URLs de imagem utilizáveis.
-   Se possui limites gratuitos ou preços compatíveis com o produto.
-   Se permite o uso comercial dos dados.
-   Se possui garantias razoáveis de disponibilidade e conformidade.

Não devemos presumir que um serviço que oferece scraping possui
autorização da Meta.

### 9.5. Decisão arquitetural

O backend deverá utilizar uma camada independente para obtenção de
publicações, denominada conceitualmente `InstagramProvider`.

Essa camada permitirá trocar a implementação da integração sem alterar o
funcionamento do simulador.

Exemplo conceitual:

``` ruby
InstagramProvider.fetch_recent_posts(
  username: "usuario",
  limit: 9
)
```

O retorno deverá ser normalizado para um formato interno:

``` json
{
  "username": "usuario",
  "posts": [
    {
      "id": "external_post_id",
      "media_type": "IMAGE",
      "image_url": "https://example.com/image.jpg",
      "permalink": "https://www.instagram.com/p/example/"
    }
  ]
}
```

O exemplo representa o contrato interno esperado, não uma resposta
literal garantida pela API da Meta.

A interface deverá depender somente desse formato normalizado, sem
conhecer detalhes específicos do fornecedor.

### 9.6. Estratégia para o MVP

Antes de desenvolver toda a aplicação, deverá ser realizado um pequeno
protótipo técnico para responder à pergunta:

**Conseguimos recuperar, de maneira permitida, as nove publicações mais
recentes dos tipos de perfil que queremos atender?**

Critérios para aprovação:

1.  Informar uma URL de perfil.
2.  Identificar o username.
3.  Consultar a fonte de dados.
4.  Recuperar até nove publicações.
5.  Obter referências de imagem válidas.
6.  Exibir as imagens em uma grade de três colunas.
7.  Confirmar as limitações para contas pessoais e profissionais.

Se a solução escolhida não suportar qualquer perfil público, a interface
deverá informar claramente quais perfis são compatíveis. Não devemos
anunciar compatibilidade universal antes de comprová-la.

## 10. Monetização --- visão funcional

A monetização será implementada em uma etapa posterior, mas o produto
deverá nascer preparado para diferenciar os planos.

### Plano gratuito

-   Uma conta de usuário.
-   Um perfil de Instagram cadastrado.
-   Simulador completo.
-   Adição de imagens temporárias.
-   Sem necessidade de cartão de crédito.

### Plano pago

-   Gerenciamento de múltiplos perfis.
-   Acesso às funcionalidades do simulador.
-   Limites de perfis definidos pelo plano contratado.

A proposta inicial de preço é de aproximadamente R\$ 40 a R\$ 50
mensais, sujeita à validação comercial.

### Apoiar o projeto

Deverá existir uma opção para apoiar financeiramente o desenvolvimento
do produto por meio de uma contribuição voluntária.

O apoio não deverá ser obrigatório para utilizar o plano gratuito.

A integração de pagamentos e a definição final dos planos serão
detalhadas em documento separado.

## 11. Escopo do MVP

O desenvolvimento será feito em etapas para validar a experiência antes
de assumir custos e complexidade de backend, autenticação e pagamentos.

### Etapa 1 --- Spike da fonte de dados

-   [ ] Validar permissões e requisitos atuais da API oficial da Meta.
-   [ ] Verificar se é possível consultar até nove publicações recentes.
-   [ ] Verificar URLs de imagem, formatos de mídia e permissões de
    exibição.
-   [ ] Documentar limites, custos, condições de uso e perfis
    compatíveis.
-   [ ] Não utilizar scraping ou métodos que violem os termos aplicáveis.

### Etapa 2 --- Protótipo independente do simulador

-   [ ] Exibir nove imagens fictícias em uma grade responsiva de três
    colunas.
-   [ ] Permitir selecionar imagens locais em computadores e celulares.
-   [ ] Permitir adicionar, remover e reorganizar imagens.
-   [ ] Manter arquivos somente na memória do navegador, sem upload ou
    persistência.
-   [ ] Implementar com React, Vite e SCSS, sem backend.

### Etapas posteriores

1. Integrar ao simulador uma fonte de dados aprovada.
2. Desenvolver o backend Rails e PostgreSQL.
3. Implementar cadastro, autenticação e gerenciamento de perfis.
4. Definir e implementar os planos gratuito e pago.
5. Escolher hospedagem e preparar a publicação.

### Fora da validação inicial

-   Agendamento de publicações.
-   Publicação automática no Instagram.
-   Edição avançada de imagens.
-   Filtros e efeitos.
-   Análise de engajamento.
-   Planejamento de calendário editorial.
-   Colaboração entre usuários.
-   Compartilhamento público de layouts.
-   Aplicativo nativo para Android ou iOS.
-   Backend, banco de dados, cadastro, autenticação e pagamentos.
-   Persistência de projetos e imagens entre sessões.

## 12. Critérios de aceitação do protótipo

1.  A grade mostra nove imagens fictícias em três colunas.
2.  O usuário pode selecionar imagens locais, visualizar a prévia e
    adicioná-las à grade.
3.  O usuário pode remover as imagens que adicionou.
4.  O usuário pode reorganizar as imagens.
5.  A interface funciona em larguras móveis e desktop, sem rolagem
    horizontal.
6.  Arquivos locais não são enviados ao servidor nem persistidos.
7.  Recarregar ou fechar a página descarta as imagens e a ordem
    temporária.
8.  Não é necessário backend, conta ou autenticação para testar o
    protótipo.

## 13. Métricas para validar o produto

Após o lançamento, acompanhar:

-   Quantidade de usuários cadastrados.
-   Quantidade de usuários que carregam um perfil com sucesso.
-   Taxa de sucesso na obtenção das nove publicações.
-   Quantidade média de imagens adicionadas por sessão.
-   Número de sessões de simulação por usuário.
-   Retorno de usuários em dias diferentes.
-   Conversão do plano gratuito para o plano pago.
-   Quantidade de usuários que apoiam o projeto.

A taxa de sucesso da integração com o Instagram deverá ser acompanhada
separadamente, pois representa uma dependência crítica do produto.

## 14. Direção futura

Após validar o MVP, poderão ser avaliadas funcionalidades adicionais:

-   Reordenar imagens por arrastar e soltar.
-   Visualizar diferentes combinações do feed.
-   Desfazer e refazer alterações.
-   Comparar a grade original com a simulada.
-   Salvar layouts sem armazenar os arquivos originais, quando
    tecnicamente possível.
-   Exportar uma imagem da prévia.
-   Gerenciar vários perfis em uma única conta.
-   Criar espaços de trabalho para social media e agências.
-   Oferecer temas e visualizações alternativas.

Essas funcionalidades não deverão atrasar o lançamento da primeira
versão.

## 15. Decisões pendentes antes do desenvolvimento

1.  **Compatibilidade da integração:** confirmar os perfis públicos
    profissionais e campos realmente disponíveis na API oficial.
2.  **Perfis pessoais públicos:** só considerar suporte após validação
    técnica e de uso.
3.  **Limite de arquivos locais:** definir tamanho máximo e quantidade
    adequada após testar em dispositivos móveis.
4.  **Limite do plano pago:** definir em etapa posterior, após validar o
    uso e os custos.

------------------------------------------------------------------------

## Resumo da proposta

O Feed Preview será um simulador de feed do Instagram com foco em
simplicidade, rapidez e privacidade.

O usuário informa a URL de um perfil compatível, visualiza as nove
publicações mais recentes e adiciona imagens locais para testar como
ficaria seu feed após novas publicações.

A versão gratuita permitirá um perfil, enquanto a versão paga permitirá
gerenciar múltiplos perfis. O produto não armazenará permanentemente as
imagens utilizadas na simulação.

**Prioridade técnica número um:** validar a obtenção das publicações de
perfis públicos por uma fonte permitida e sustentável. Essa decisão
precisa ser tomada antes de investir no desenvolvimento completo da
aplicação.
