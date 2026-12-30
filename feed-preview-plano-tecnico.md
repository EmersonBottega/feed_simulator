# Feed Preview --- Plano Técnico: Carregamento de Perfil e Simulação do Feed

> **Status:** Business Discovery validado manualmente para um perfil;
> integração do produto e acesso de produção ainda pendentes\
> **Escopo:** Consulta de perfil, carregamento das publicações e
> simulação local do feed\
> **Prioridade:** Alta --- principal risco técnico do MVP\
> **Última atualização:** Dezembro de 2026

## 1. Objetivo

Permitir que o usuário informe a URL de um perfil público do Instagram,
carregue até nove publicações recentes por meio de uma fonte de dados
permitida e simule novas publicações localmente no navegador.

A solução deverá:

-   Não utilizar scraping ou automação de navegação/login no Instagram.
-   Não depender de `<iframe>` para representar o perfil.
-   Não solicitar credenciais do Instagram ao usuário.
-   Separar a integração externa da lógica do produto.
-   Exibir as publicações em uma grade própria, responsiva e com três
    colunas.
-   Permitir adicionar e remover imagens locais sem enviá-las ao
    backend.
-   Não persistir as imagens de simulação em banco de dados ou serviços
    de armazenamento.

**Regra fundamental:** a compatibilidade com qualquer perfil público não
pode ser prometida até que exista uma fonte de dados permitida que
efetivamente ofereça essa cobertura.

------------------------------------------------------------------------

## 2. Decisões arquiteturais fundamentais

### 2.1. Representação própria do feed --- sem iframe

A aplicação não deverá tentar incorporar o perfil inteiro do Instagram
por meio de um `<iframe>`.

A experiência será reproduzida no próprio frontend, utilizando os dados
recebidos pelo backend para montar:

-   Cabeçalho simplificado do perfil.
-   Nome de usuário.
-   Foto de perfil, quando disponível.
-   Grade de publicações com três colunas.
-   Imagens simuladas adicionadas pelo usuário.

A interface deverá possuir identidade visual própria e deixar claro que
é uma ferramenta independente de pré-visualização, sem sugerir
associação oficial com o Instagram ou a Meta.

### 2.2. Sem scraping

A obtenção das publicações deverá utilizar uma integração
oficial/documentada ou um fornecedor externo cuja origem dos dados,
permissões, condições de uso e direito de uso comercial tenham sido
avaliados.

Não considerar um fornecedor adequado apenas porque ele oferece uma API
ou afirma consultar dados públicos. Antes de adotá-lo, verificar
contratualmente e tecnicamente:

-   Como os dados são obtidos.
-   Se o método é compatível com os termos aplicáveis da plataforma.
-   Se há autorização ou base legítima para o uso oferecido.
-   Se o uso comercial é permitido.
-   Se a exibição das imagens no nosso produto é permitida.
-   Quais são os limites, custos e condições de retenção dos dados.

### 2.3. Limites claros de cobertura

A Instagram Graph API não deve ser tratada como um mecanismo universal
para consultar qualquer perfil público.

A estratégia oficial, incluindo Business Discovery, possui requisitos de
tipo de conta, permissões, configuração do aplicativo, acesso e revisão
da Meta.

A interface deverá informar claramente quando um perfil não for
compatível com a fonte disponível.

Não afirmar que um perfil é privado quando a integração apenas não
conseguiu consultá-lo. A ausência de acesso não comprova, por si só, que
a conta é privada.

### 2.4. Privacidade das simulações

As imagens adicionadas pelo usuário deverão ser processadas no
navegador:

-   Criar prévias com `URL.createObjectURL(file)`.
-   Não enviar os arquivos ao backend.
-   Não armazenar os arquivos em banco de dados, Cloudflare R2 ou outro
    storage.
-   Não persistir os arquivos em `localStorage` ou `IndexedDB`.
-   Revogar URLs temporárias quando uma imagem for removida.
-   Revogar todas as URLs ainda ativas quando o componente do simulador
    for desmontado.

O estado da simulação será mantido somente em memória. Recarregar ou
fechar a página encerrará o planejamento atual.

A promessa do produto é não manter cópias persistentes no servidor ou no
armazenamento da aplicação. Não prometer a eliminação física imediata de
todos os vestígios do arquivo no dispositivo, pois isso depende do
navegador e do sistema operacional.

------------------------------------------------------------------------

## 3. Fluxo completo --- da URL à simulação

``` text
Usuário cola a URL do Instagram
        |
        v
Frontend envia a URL ao backend Rails
        |
        v
Backend autentica o usuário
        |
        v
UrlNormalizer valida host, rota e extrai username
        |
        v
ProfileManagementService verifica duplicidade
e limite do plano
        |
        v
InstagramProvider consulta a fonte permitida
        |
        v
Provider normaliza dados, trata paginação,
datas, mídias e erros
        |
        v
Backend retorna perfil + até 9 publicações
em contrato JSON interno
        |
        v
React monta cabeçalho e grade 3x3
        |
        v
Usuário adiciona imagens locais (+)
        |
        v
React cria URLs temporárias e insere as imagens
no início da grade
        |
        v
Usuário remove imagens ou continua simulando
        |
        v
Ao remover/desmontar: revogar URLs temporárias
Ao recarregar/fechar: descartar estado em memória
```

------------------------------------------------------------------------

## 4. Arquitetura no backend --- Ruby on Rails

### 4.1. `UrlNormalizer` / `ProfileUrlParser`

Responsável por validar e normalizar a URL informada pelo usuário.

Requisitos:

-   Aceitar somente os hosts permitidos: `instagram.com` e
    `www.instagram.com`.
-   Rejeitar subdomínios inesperados.
-   Rejeitar portas não padrão.
-   Rejeitar URLs com usuário e senha embutidos.
-   Aceitar somente rotas que representem um perfil.
-   Rejeitar rotas de publicação, reels, stories, explore e outras que
    não sejam perfis.
-   Remover barras finais e parâmetros de query desnecessários.
-   Extrair e normalizar o username.
-   Aplicar validações de formato e tamanho do username.
-   Não realizar requisição HTTP diretamente para a URL fornecida pelo
    usuário.

**Prevenção de SSRF:** o backend deverá extrair o username e construir a
chamada somente para endpoints fixos e previamente configurados do
provedor. Nunca deverá buscar livremente o endereço informado pelo
usuário.

Exemplo de entrada:

`https://www.instagram.com/usuario/?igsh=exemplo`

Resultado normalizado:

``` json
{
  "username": "usuario",
  "canonical_url": "https://www.instagram.com/usuario/"
}
```

A validação de URL não substitui a validação de existência ou
compatibilidade do perfil pela fonte de dados.

### 4.2. `ProfileManagementService`

Responsável pelas regras de gerenciamento dos perfis associados à conta.

Responsabilidades:

-   Verificar o usuário autenticado.
-   Verificar o limite do plano no backend.
-   Aplicar o limite gratuito de um perfil.
-   Permitir múltiplos perfis conforme o plano contratado.
-   Impedir duplicidade de username na mesma conta.
-   Normalizar o username antes de comparar registros.
-   Gerenciar a associação entre conta e perfil.
-   Acionar a consulta ao provider.
-   Tratar concorrência para impedir que duas requisições simultâneas
    ultrapassem o limite do plano.

A validação de limite não poderá existir somente no React. O backend
será a autoridade para permitir ou negar o cadastro.

### 4.3. `InstagramProvider` --- camada abstrata / Adapter

Esta camada será responsável por consultar a fonte externa e traduzir os
dados para o formato interno da aplicação.

Contrato conceitual:

``` ruby
InstagramProvider.fetch_recent_posts(
  username: "usuario",
  limit: 9
)
```

O restante do sistema não deverá conhecer detalhes específicos da Graph
API ou de um fornecedor externo.

Responsabilidades:

-   Consultar a fonte configurada.
-   Aplicar timeout.
-   Tratar erros e limites de requisição.
-   Percorrer páginas de resultados quando necessário.
-   Normalizar os campos recebidos.
-   Interpretar o tipo de mídia.
-   Obter a imagem principal ou thumbnail quando permitido e disponível.
-   Preservar o timestamp e o permalink, quando retornados.
-   Ordenar os resultados por data quando o timestamp estiver disponível
    e a ordenação não for garantida pela fonte.
-   Selecionar no máximo nove publicações elegíveis.
-   Retornar resultados parciais quando apropriado, sem esconder falhas
    relevantes.

**Importante sobre ordenação:** não assumir que os primeiros nove itens
recebidos são necessariamente os nove mais recentes. O comportamento de
ordenação deve ser confirmado na documentação e na versão do endpoint
escolhido. Quando a fonte disponibilizar timestamp, normalizar as datas,
paginar o necessário e ordenar localmente antes de selecionar os nove
itens.

Não consultar páginas adicionais indefinidamente. Definir um limite
máximo de páginas/itens e uma política de timeout para evitar custo e
latência excessivos.

### 4.4. Estratégia para diferentes tipos de mídia

O simulador é uma grade visual de imagens. O provider deverá definir
como cada publicação será representada.

  -----------------------------------------------------------------------
  Tipo                                Tratamento proposto
  ----------------------------------- -----------------------------------
  Imagem                              Utilizar a imagem principal, se
                                      disponível.

  Carrossel                           Utilizar a capa como uma célula do
                                      feed e manter os itens filhos para
                                      visualizar o carrossel completo.

  Vídeo/Reel                          Utilizar thumbnail/capa, se
                                      disponível e permitido.

  Mídia sem imagem utilizável         Retornar item indisponível para
                                      exibição de placeholder.
  -----------------------------------------------------------------------

Não assumir que toda publicação terá `media_url` utilizável. Alguns
tipos de conteúdo ou condições da fonte podem não disponibilizar a URL
esperada.

A aplicação não deverá tentar contornar restrições de acesso ou extrair
mídias por métodos não permitidos.

### 4.5. Resiliência: cache, timeout e rate limiting

Implementar:

-   Timeout nas chamadas externas.
-   Tratamento de falhas de conexão.
-   Limite de requisições por usuário e, quando adequado, por IP.
-   Cache curto por username para reduzir consultas repetidas.
-   Limite de páginas consultadas.
-   Tratamento específico para rate limit do fornecedor.
-   Logs estruturados sem tokens ou dados sensíveis.
-   Métricas de sucesso, falha, latência e origem dos dados.

O tempo de cache deverá ser configurável e respeitar os termos do
fornecedor. Não armazenar respostas ou mídias por prazo superior ao
permitido pela fonte.

O cache deverá ter chave baseada na fonte e no username normalizado,
evitando misturar resultados de fornecedores diferentes.

------------------------------------------------------------------------

## 5. Integração com o Instagram --- alternativas e validação

Esta é a principal dependência técnica e deverá ser validada antes de
investir no desenvolvimento completo do produto.

### 5.1. Alternativa A --- Instagram Graph API / Business Discovery

É a primeira alternativa a investigar por ser uma integração oficial da
Meta.

A prova de conceito deverá verificar:

-   Requisitos atuais de conta profissional e conta autenticada.
-   Configuração do aplicativo na Meta.
-   Permissões exigidas.
-   Tipo de acesso necessário para usuários externos.
-   Necessidade e processo de App Review.
-   Possibilidade de descobrir o perfil consultado.
-   Campos efetivamente disponíveis para as publicações.
-   Acesso a `timestamp`, `media_type`, `media_url`, `thumbnail_url`,
    `permalink` e dados de carrossel, conforme suportados.
-   Limites de requisição e condições de uso.
-   Possibilidade de exibir as imagens no nosso produto.

A disponibilidade de Business Discovery não significa que contas
pessoais comuns possam ser consultadas. Não prometer cobertura
universal.

Documentação oficial para iniciar a validação:

-   https://developers.facebook.com/docs/instagram-platform/
-   https://developers.facebook.com/docs/graph-api/

Os endpoints, campos, permissões e requisitos devem ser confirmados na
documentação correspondente à versão efetivamente utilizada. Não
codificar com base em exemplos antigos sem validar a versão atual.

### 5.2. Alternativa B --- Instagram oEmbed

O oEmbed é voltado à incorporação de uma publicação específica.

Ele não resolve a descoberta automática das nove publicações mais
recentes a partir da URL de um perfil.

Poderá ser útil em uma funcionalidade futura, mas não é suficiente como
fonte principal do simulador.

Documentação:

-   https://developers.facebook.com/docs/graph-api/reference/instagram-oembed/

### 5.3. Alternativa C --- fornecedor externo

Um fornecedor externo só deverá ser considerado após avaliação técnica,
contratual e de conformidade.

Checklist de avaliação:

-   [ ] Consulta por username ou URL de perfil.
-   [ ] Suporte aos tipos de conta que desejamos atender.
-   [ ] Retorno das publicações recentes.
-   [ ] Retorno de timestamp confiável.
-   [ ] Retorno de imagens ou thumbnails exibíveis.
-   [ ] Suporte a carrosséis e vídeos.
-   [ ] Paginação.
-   [ ] Limites e disponibilidade documentados.
-   [ ] Política de retenção e cache.
-   [ ] Uso comercial permitido.
-   [ ] Origem e método de obtenção dos dados esclarecidos.
-   [ ] Compatibilidade com os termos aplicáveis da Meta.
-   [ ] Preço sustentável para o plano gratuito e pago.

Não considerar scraping como aceitável apenas porque está encapsulado em
uma API de terceiro. A camada `InstagramProvider` permite trocar
fornecedores, mas não torna automaticamente legítimo o método de coleta
utilizado por eles.

### 5.4. Critério de decisão

A integração escolhida deverá ser aprovada somente se:

1.  Permitir o uso pretendido de maneira documentada e sustentável.
2.  Permitir consultar os tipos de perfil que serão anunciados como
    compatíveis.
3.  Retornar dados suficientes para montar a grade.
4.  Permitir exibir as imagens ou thumbnails no contexto do produto.
5.  Ter custo e limites compatíveis com o modelo de negócio.

Se a fonte oficial atender apenas contas profissionais compatíveis, o
MVP deverá comunicar essa limitação. A possibilidade de aceitar qualquer
perfil público continuará como objetivo futuro, condicionado a uma
solução permitida.

------------------------------------------------------------------------

## 6. Contrato JSON normalizado --- backend para frontend

O frontend deverá depender do contrato interno, e não do formato bruto
retornado pela Meta ou por outro fornecedor.

Exemplo:

``` json
{
  "profile": {
    "username": "usuario",
    "display_name": "Nome do Perfil",
    "avatar_url": null
  },
  "posts": [
    {
      "id": "external_post_1",
      "media_type": "IMAGE",
      "image_url": "https://example.com/image.jpg",
      "permalink": "https://www.instagram.com/p/abc123/",
      "timestamp": "2026-12-28T10:00:00Z",
      "availability": "available"
    },
    {
      "id": "external_post_2",
      "media_type": "VIDEO",
      "image_url": null,
      "permalink": "https://www.instagram.com/p/def456/",
      "timestamp": "2026-12-27T10:00:00Z",
      "availability": "unavailable"
    }
  ],
  "source": "instagram_graph_api",
  "source_status": "loaded"
}
```

### 6.1. Regras do contrato

-   `profile.username`: obrigatório.
-   `display_name`: opcional.
-   `avatar_url`: opcional e pode ser nulo.
-   `posts`: até nove itens elegíveis, conforme a política de seleção.
-   `id`: identificador externo normalizado; não deve ser usado como
    segredo.
-   `media_type`: tipo normalizado da mídia.
-   `image_url`: pode ser nulo.
-   `permalink`: opcional, se a fonte não retornar.
-   `timestamp`: data normalizada em ISO 8601, quando disponível.
-   `availability`: indica se existe uma imagem utilizável.
-   `source`: identificador interno do provider utilizado.
-   `source_status`: resultado geral da consulta.

Se `display_name` ou `avatar_url` não estiverem disponíveis, o frontend
deverá utilizar um fallback neutro, mantendo o username como
identificação principal.

Se uma publicação não tiver imagem utilizável, o frontend deverá
renderizar um placeholder no espaço correspondente. A aplicação não
deverá quebrar a grade nem tentar obter a imagem por meios não
permitidos.

### 6.2. Seleção dos nove itens

O provider deverá documentar a política de seleção:

1.  Obter os itens disponibilizados pela fonte.
2.  Percorrer páginas adicionais somente até atingir o limite necessário
    ou o limite operacional definido.
3.  Normalizar datas e tipos de mídia.
4.  Ordenar por timestamp decrescente quando disponível e necessário.
5.  Aplicar a regra de elegibilidade para representação visual.
6.  Retornar no máximo nove itens.

Se a fonte não disponibilizar timestamp ou não permitir confirmar a
ordem, o sistema deverá preservar a ordem documentada pela fonte e não
declarar uma precisão cronológica que não consegue garantir.

------------------------------------------------------------------------

## 7. Erros tipados e respostas da aplicação

O provider deverá traduzir erros externos para códigos internos
estáveis.

  -----------------------------------------------------------------------
  Código                  Significado             Mensagem sugerida
  ----------------------- ----------------------- -----------------------
  `invalid_profile_url`   URL não corresponde a   Confira a URL
                          um perfil válido        informada.

  `unsupported_profile`   Tipo de perfil não      Este tipo de perfil
                          suportado pela fonte    ainda não é compatível.

  `profile_unavailable`   Não foi possível        Não foi possível
                          localizar ou acessar o  acessar este perfil no
                          perfil                  momento.

  `not_found`             Fonte confirmou que o   Não encontramos esse
                          perfil não existe       perfil.

  `rate_limited`          Limite de consultas     Muitas consultas foram
                          atingido                realizadas. Tente
                                                  novamente mais tarde.

  `temporary_error`       Falha temporária ou     Ocorreu um erro
                          timeout                 temporário. Tente
                                                  novamente.

  `provider_error`        Erro não classificado   Não foi possível
                          retornado pelo          carregar as
                          fornecedor              publicações.

  `empty_posts`           Perfil acessível sem    Não encontramos
                          publicações elegíveis   publicações para
                                                  exibir.

  `plan_limit_reached`    Limite de perfis da     Seu plano atingiu o
                          conta atingido          limite de perfis.
  -----------------------------------------------------------------------

### 7.1. Cuidado com a classificação de perfil privado

Não utilizar `private_profile` como conclusão automática sempre que a
consulta falhar.

Somente apresentar a mensagem "perfil privado" quando a fonte fornecer
evidência explícita e confiável dessa condição. Nos demais casos,
utilizar `profile_unavailable` ou `unsupported_profile`, conforme a
resposta efetivamente recebida.

O frontend deverá tratar códigos conhecidos e possuir fallback para
erros desconhecidos.

------------------------------------------------------------------------

## 8. Arquitetura da simulação no frontend --- React

Separar o estado da interface em três camadas.

### 8.1. Base do perfil --- `profile` e `baselinePosts`

Contém os dados recebidos do backend.

Regras:

-   Até nove publicações originais.
-   Não podem ser removidas individualmente nesta versão.
-   Não devem ser modificadas pelas ações de simulação.
-   Cada imagem deverá possuir tratamento de falha de carregamento.
-   Itens sem imagem utilizável deverão exibir placeholder.
-   Atualização somente mediante ação explícita do usuário.
-   Se houver imagens simuladas, solicitar confirmação antes de
    substituir a base e reiniciar o planejamento.

### 8.2. Publicações simuladas --- `simulatedPosts`

Contém os arquivos adicionados localmente.

Cada item poderá manter em memória:

-   Identificador local.
-   Arquivo selecionado (`File`).
-   URL temporária de prévia.
-   Metadados necessários para a interface.

Regras:

-   Aceitar JPG, JPEG, PNG e WebP.
-   Validar MIME type e tamanho máximo.
-   Criar prévia com `URL.createObjectURL(file)`.
-   Inserir a imagem no início da grade.
-   Permitir adicionar várias imagens.
-   Permitir remover cada imagem individualmente.
-   Ao remover, chamar `URL.revokeObjectURL(previewUrl)`.
-   Não enviar arquivos ao backend.
-   Não persistir em armazenamento local.

### 8.3. Controles visuais locais

Ajustes de apresentação deverão permanecer em memória:

-   Grade de três colunas.
-   Proporção quadrada.
-   Espaçamento mínimo.
-   Estado de carregamento.
-   Mensagens de erro.
-   Confirmação de atualização.
-   Indicação de prévia não oficial.

### 8.4. Composição da grade

A ordem visual deverá ser:

``` text
[Simulada mais recente] [Simulada] [Simulada]
[Original mais recente] [Original] [Original]
[Original]              [Original] [Original]
```

Conceitualmente:

``` javascript
const displayedPosts = [
  ...simulatedPosts,
  ...baselinePosts
];
```

A grade deverá ser responsiva, sem rolagem horizontal, e manter três
colunas com células quadradas.

### 8.5. Ciclo de vida das URLs temporárias

A implementação deverá garantir a liberação dos recursos:

-   Na remoção individual de uma imagem.
-   Na substituição completa do estado da simulação.
-   No desmontar do componente responsável pelo simulador.

Ao desmontar, revogar todas as URLs temporárias ainda ativas. Evitar
revogar uma URL enquanto a imagem ainda estiver sendo utilizada pela
interface.

Não depender exclusivamente de eventos como `beforeunload` para limpeza.
O fechamento da página encerra o contexto da aplicação; a limpeza
explícita no ciclo de vida do componente é a garantia principal dentro
do código React.

### 8.6. Limites de upload local

Definir limites configuráveis para:

-   Tamanho máximo por arquivo.
-   Quantidade máxima de imagens simuladas.
-   Formatos aceitos.

Os valores definitivos deverão ser escolhidos após testes em
dispositivos móveis com memória limitada.

A validação deverá ocorrer antes de criar a URL temporária. O atributo
`accept` do input ajuda na experiência, mas não substitui validação do
arquivo no código.

------------------------------------------------------------------------

## 9. Segurança e privacidade

-   Não solicitar senha do Instagram.
-   Não armazenar tokens da Meta no frontend.
-   Guardar credenciais de integração em variáveis/segredos do ambiente
    do backend.
-   Validar autenticação antes de consultar perfis associados à conta.
-   Validar limites de plano no backend.
-   Prevenir SSRF por meio de parser estrito e destinos externos fixos.
-   Aplicar rate limiting nas rotas de consulta.
-   Não registrar access tokens em logs.
-   Não enviar imagens simuladas ao Rails.
-   Não armazenar imagens simuladas em banco, storage, `localStorage` ou
    `IndexedDB`.
-   Respeitar limites de cache e retenção definidos pela fonte externa.
-   Documentar tratamento de dados e política de privacidade.
-   Avaliar LGPD, termos aplicáveis da plataforma e direitos sobre as
    imagens exibidas.

A aplicação deverá evitar que parâmetros fornecidos pelo usuário sejam
utilizados para montar URLs externas arbitrárias.

------------------------------------------------------------------------

## 10. Cache e atualização dos perfis

A consulta de um perfil poderá utilizar cache curto para reduzir
latência e consumo da API.

Regras:

-   Cache por fonte + username normalizado.
-   TTL configurável.
-   Respeitar políticas e limites da fonte.
-   Não armazenar mídias permanentemente.
-   Não assumir que uma URL de imagem continuará válida indefinidamente.
-   Tratar falha de imagem no frontend.
-   Permitir atualização explícita pelo usuário.

Ao atualizar:

1.  Verificar se há imagens simuladas.
2.  Se houver, mostrar aviso de que a base original será atualizada e a
    simulação poderá ser reiniciada.
3.  Após confirmação, consultar novamente o provider.
4.  Substituir `baselinePosts`.
5.  Limpar `simulatedPosts` somente após confirmação explícita.
6.  Revogar URLs temporárias das imagens simuladas removidas.

A atualização não deverá apagar silenciosamente o planejamento atual.

------------------------------------------------------------------------

## 11. Prova de conceito --- Spike Técnico obrigatório

Antes de implementar o gerenciamento completo de perfis, realizar uma
prova de conceito isolada para validar a principal dependência do
produto.

### 11.1. Objetivo

Comprovar se uma fonte permitida consegue recuperar dados e imagens
suficientes para montar uma grade útil a partir de uma URL de perfil.

### 11.2. Escopo

-   Começar com uma consulta manual no Graph API Explorer.
-   Consultar um perfil público compatível com Business Discovery.
-   Registrar os campos e tipos de mídia retornados, sem salvar tokens
    ou URLs de mídia possivelmente temporárias.
-   Depois da validação manual, testar thumbnails, carrosséis, paginação
    e exibição em uma página de teste.
-   Implementar um script/backend somente após confirmar os requisitos
    de acesso e de uso.

### 11.3. Casos de teste

  -----------------------------------------------------------------------
  Caso                                Resultado esperado
  ----------------------------------- -----------------------------------
  Perfil profissional compatível      Consultar e retornar publicações
                                      permitidas.

  Perfil pessoal comum                Identificar e documentar a
                                      limitação da fonte.

  Perfil privado                      Não tentar contornar a restrição;
                                      classificar conforme evidência
                                      disponível.

  Perfil inexistente                  Retornar erro de não encontrado
                                      quando confirmado pela fonte.

  Perfil sem publicações elegíveis    Retornar `empty_posts`.

  Publicação sem URL de imagem        Retornar item indisponível para
                                      placeholder.

  Carrossel                           Verificar qual imagem pode ser
                                      utilizada como capa.

  Vídeo/Reel                          Verificar disponibilidade de
                                      thumbnail.

  URL inválida                        Rejeitar antes de chamar o
                                      provider.

  Rate limit                          Retornar `rate_limited` e não
                                      insistir em chamadas repetidas.

  Timeout                             Retornar `temporary_error`.
  -----------------------------------------------------------------------

### 11.4. Critérios de aprovação

A prova de conceito será considerada aprovada quando:

1.  A consulta funcionar com uma fonte permitida.
2.  Os requisitos de acesso e permissões estiverem documentados.
3.  For possível recuperar até nove publicações elegíveis.
4.  A ordenação estiver confirmada ou houver estratégia segura baseada
    em timestamp.
5.  As imagens/miniaturas puderem ser exibidas legitimamente no produto.
6.  Os limites e custos forem compatíveis com a proposta.
7.  As limitações de cobertura estiverem documentadas.

Se a API oficial não atender aos tipos de perfil desejados, avaliar
fornecedor externo conforme a seção 5.3. Não iniciar o desenvolvimento
completo com base na suposição de que a cobertura será universal.

### 11.5. Resultado do spike manual --- Graph API Explorer (2026-12-29)

Foi criado no Meta for Developers um aplicativo chamado **Feed Preview**,
configurado para gerenciar mensagens e conteúdo no Instagram com
**Facebook Login**. A conta profissional do projeto foi conectada a uma
Página do Facebook. O teste utilizou um token de usuário com as
permissões:

-   `instagram_basic`
-   `instagram_manage_insights`
-   `pages_show_list`
-   `pages_read_engagement`

IDs, tokens, respostas brutas e URLs de mídia não são registrados neste
plano.

#### Identificação da conta de origem

A consulta `GET /{FACEBOOK_PAGE_ID}?fields=id,name,instagram_business_account`
retornou o objeto `instagram_business_account`. Isso confirmou que a
conta profissional conectada pode ser identificada para servir de
origem às consultas Business Discovery. O ID real não é copiado para
este documento.

#### Consulta do perfil profissional

No Graph API Explorer, versão `v27.0`, foi testado o perfil
`deborapfgoncalvess`. A consulta abaixo retornou dados do perfil e nove
publicações:

```text
GET /{INSTAGRAM_BUSINESS_ACCOUNT_ID}
?fields=business_discovery.username({USERNAME}){username,name,biography,followers_count,media_count,media.limit(9){id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{id,media_type,media_url}}}
```

Foram retornados campos de perfil e de mídia como username, nome,
biografia, contagens, identificador, legenda, tipo de mídia, permalink
e timestamp. O ID real da conta de origem não é copiado para este
documento.

Na amostra detalhada anteriormente, os nove itens eram cinco
`CAROUSEL_ALBUM`, três `VIDEO` e uma `IMAGE`. `media_url` estava presente
em oito dos nove itens; um vídeo não o retornou, e alguns `media_url` de
vídeo apontavam para arquivos de vídeo, não imagens. Os timestamps
observados estavam em ordem decrescente, sem comprovar que a API garante
essa ordenação em todas as consultas.

#### Expansão de itens de carrossel

A consulta direta
`/{CAROUSEL_MEDIA_ID}/children?fields=id,media_type,media_url` retornou
erro `100`, subcódigo `33`, naquele contexto. Ao solicitar
`children{id,media_type,media_url}` como expansão dentro de
`business_discovery.username(...).media`, a consulta funcionou e
retornou oito itens filhos para um carrossel testado, incluindo imagens
e vídeos.

Conclusão: o backend pode obter os itens filhos por meio da expansão
Business Discovery testada; não deve depender da consulta direta ao ID
do carrossel que falhou.

#### O que foi e não foi comprovado

**Comprovado nesta configuração e para este perfil:**

-   A Página conectada expõe o ID da conta profissional do projeto.
-   Business Discovery retornou dados de um perfil profissional de
    terceiros e nove publicações.
-   A consulta expandida retornou os itens filhos de um carrossel.

**Ainda pendente:**

-   Disponibilidade de `thumbnail_url` suficiente para vídeos/Reels e
    exibição confiável de cada URL retornada.
-   Paginação e garantia da seleção dos nove itens mais recentes; a
    ordem observada não substitui a validação por timestamp.
-   Expiração/renovação dos tokens, limites de chamadas e acesso
    avançado/revisão necessários para usuários externos.
-   Permissão e condições para exibir e reter essas mídias no produto.
-   Comportamento para perfis pessoais, privados ou outros perfis não
    compatíveis.

A prova de conceito está **aprovada para a consulta manual deste perfil
profissional**, mas a integração de produção continua pendente. Não
versionar tokens, cursores, respostas pessoais completas nem URLs de
mídia possivelmente temporárias.

### 11.6. Segunda etapa de validacao da Meta (2026-12-29)

A pesquisa da documentacao oficial e a separacao entre resultados
experimentais e pendencias estao registradas no
[relatorio tecnico da segunda etapa](./feed-preview-validacao-meta-etapa-2.md).

Pontos relevantes para a decisao tecnica:

-   O teste anterior nao comprova acesso para usuarios sem papel no app;
    avaliar Advanced Access, App Review e Business Verification.
-   No fluxo Facebook Login, o usuario do Feed Preview precisa autorizar
    sua propria conta profissional Business/Creator vinculada a uma
    Pagina. O perfil consultado continua precisando ser elegivel para
    Business Discovery.
-   A Meta documenta `thumbnail_url` para objetos `VIDEO`, mas ainda nao
    ha evidencia experimental da sua presenca nos posts e filhos de
    carrossel testados.
-   A cota efetiva para Business Discovery nao e um numero fixo
    publicado por usuario; a API aplica Platform Rate Limits ao token
    de usuario.
-   A documentacao atual informa que a ordenacao nao e suportada. A
    resposta anterior em ordem decrescente nao prova que
    `media.limit(9)` sempre traga os nove posts mais recentes.
-   Decisao preservada: cada post, inclusive `CAROUSEL_ALBUM`, ocupa uma
    celula. Os filhos do carrossel sao exibidos somente na visualizacao
    interna.

------------------------------------------------------------------------

## 12. Roteiro de implementação

### Fase 1 --- Spike da API oficial da Meta

-   [ ] Confirmar requisitos e permissões atuais da API oficial.
-   [x] Executar uma consulta manual de Business Discovery no Graph API
    Explorer para o perfil de teste; a resposta trouxe nove itens.
-   [x] Identificar a conta profissional conectada por meio da Página
    vinculada.
-   [x] Obter `children` por expansão dentro de Business Discovery após
    a consulta direta a `/{MEDIA_ID}/children` falhar.
-   [ ] Validar a disponibilidade de `thumbnail_url` para vídeos e a
    representação visual de carrosséis.
-   [ ] Definir apresentação dos filhos do carrossel sem transformar
    cada mídia filha em uma publicação independente do perfil.
-   [ ] Testar a exibição das imagens enquanto as URLs ainda forem
    válidas, sem persistir URLs temporárias.
-   [ ] Validar paginação e a seleção dos nove mais recentes usando
    timestamps; não confiar na ordem da resposta.
-   [ ] Documentar formatos, limites, custos, políticas e perfis
    compatíveis.
-   [ ] Confirmar permissões e nível de acesso necessários para usuários
    que não tenham papel no aplicativo.
-   [ ] Não adotar scraping nem fonte que viole os termos aplicáveis.

### Fase 2 --- Protótipo React independente

-   [ ] Criar grade responsiva de três colunas com nove imagens fictícias.
-   [ ] Implementar botão `+`.
-   [ ] Testar seleção e validação básica de imagens em desktop e mobile.
-   [ ] Criar prévias com `URL.createObjectURL()`.
-   [ ] Implementar remoção e `URL.revokeObjectURL()`.
-   [ ] Permitir reorganizar imagens sem adicionar dependência de backend.
-   [ ] Implementar limpeza no desmontar do componente.
-   [ ] Confirmar que arquivos não são enviados nem persistidos.

### Fase 3 --- Integração da fonte aprovada

-   [ ] Definir o contrato normalizado que o simulador consumirá.
-   [ ] Adaptar o frontend para consumir esse contrato com dados de teste.
-   [ ] Definir placeholders para itens sem imagem e thumbnails para
    vídeos.
-   [ ] Confirmar previamente os perfis anunciados como compatíveis.

Nesta fase, o frontend continua usando dados de teste. Chamadas reais à
Meta e tokens de acesso não devem ser colocados no React ou no navegador.

### Fase 4 --- Backend local e integração real

-   [ ] Criar a API Rails local e banco PostgreSQL, sem exigir hospedagem
    paga.
-   [ ] Implementar o adapter do provider para chamar a Graph API no
    backend.
-   [ ] Guardar tokens em configuração segura do backend, fora do Git e
    do frontend.
-   [ ] Integrar React à API Rails e mapear os dados para o contrato
    normalizado.
-   [ ] Implementar parser seguro de URL e regras de perfil.
-   [ ] Implementar normalização, paginação, timeout, cache e rate limit.
-   [ ] Criar testes unitários e de integração com respostas simuladas.

### Fase 5 --- Conta e operação

-   [ ] Implementar cadastro, autenticação e gerenciamento de perfis.
-   [ ] Aplicar o limite de um perfil gratuito no backend.
-   [ ] Avaliar planos pagos somente após validar o produto e os custos.
-   [ ] Definir hospedagem e preparar a publicação após a validação.

### Testes de borda nas fases correspondentes

-   [ ] Testar desktop e mobile.
-   [ ] Testar múltiplas imagens.
-   [ ] Testar remoção individual e desmontagem.
-   [ ] Confirmar que imagens locais não chegam ao backend.
-   [ ] Confirmar que não há persistência em
    storage/localStorage/IndexedDB.
-   [ ] Testar URL malformada e tentativas de SSRF.
-   [ ] Testar duplicidade e concorrência no limite de perfis.
-   [ ] Testar falhas, timeout e rate limit do provider.
-   [ ] Validar conformidade e política de retenção dos dados externos.

Stripe, infraestrutura paga e funcionalidades de assinatura não fazem
parte das fases iniciais de validação.

------------------------------------------------------------------------

## 13. Critérios técnicos de aceite

A funcionalidade será considerada pronta quando:

1.  Uma URL de perfil válida e compatível puder ser enviada ao backend.
2.  O backend validar a URL sem fazer requisição para endereços
    arbitrários.
3.  O provider retornar até nove publicações elegíveis em contrato
    normalizado.
4.  A ordenação estiver de acordo com o comportamento documentado da
    fonte.
5.  Dados ausentes ou imagens indisponíveis não quebrarem a interface.
6.  O React exibir a grade de três colunas.
7.  O usuário puder adicionar várias imagens locais.
8.  As imagens simuladas aparecerem antes das publicações originais.
9.  O usuário puder remover imagens simuladas individualmente.
10. URLs temporárias forem revogadas na remoção e no desmontar do
    componente.
11. Recarregar ou fechar a página descartar o estado da simulação.
12. Nenhum arquivo de simulação for enviado ou persistido no servidor.
13. Erros externos forem convertidos em códigos internos previsíveis.
14. O limite de perfis for aplicado no backend.
15. A cobertura anunciada corresponder aos tipos de perfil efetivamente
    suportados pela fonte.

------------------------------------------------------------------------

## 14. Decisões pendentes

-   [ ] Confirmar se Business Discovery pode ser usado no produto e por
    usuários externos, incluindo acesso avançado/revisão da Meta.
-   [ ] Confirmar a cobertura anunciável: Business/Creator compatíveis;
    perfis pessoais e privados não são presumidos como suportados.
-   [ ] Definir como a prévia mostrará os itens filhos dos carrosséis:
    capa como uma célula do feed e itens em uma visualização interna.
-   [ ] Definir o tratamento de vídeos sem `thumbnail_url` e carrosséis
    sem imagem de capa utilizável.
-   [ ] Definir política de exibição e retenção de dados externos.
-   [ ] Definir TTL de cache conforme os termos da fonte.
-   [ ] Definir limite de tamanho por imagem local.
-   [ ] Definir quantidade máxima de imagens simuladas.
-   [ ] Definir se publicações sem imagem utilizável ocuparão posição
    com placeholder ou serão excluídas da grade.
-   [ ] Definir o comportamento de atualização quando houver simulação
    ativa.

## 15. Referências oficiais para validação

As referências abaixo são pontos de partida. Antes da implementação,
conferir os requisitos, campos, permissões e versão da API efetivamente
utilizada.

-   [Instagram Platform --- Meta for
    Developers](https://developers.facebook.com/docs/instagram-platform/)
-   [Graph API --- Meta for
    Developers](https://developers.facebook.com/docs/graph-api/)
-   [Instagram oEmbed --- Meta for
    Developers](https://developers.facebook.com/docs/graph-api/reference/instagram-oembed/)

------------------------------------------------------------------------

## Resumo técnico

A aplicação será responsável por reproduzir a experiência visual do
feed, e não por incorporar ou modificar a interface oficial do
Instagram.

O backend Rails validará a URL, aplicará as regras da conta e consultará
uma fonte de dados por meio do `InstagramProvider`. O provider
normalizará as publicações e retornará até nove itens elegíveis. O React
exibirá esses itens em uma grade própria e permitirá adicionar imagens
locais temporárias, sem upload ou persistência.

**A primeira entrega técnica não é o simulador completo: é comprovar que
conseguimos alimentar o simulador com publicações e imagens por uma
fonte permitida, sustentável e compatível com o público que desejamos
atender.**
