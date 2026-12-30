# Relatorio tecnico — Segunda etapa de validacao da Meta

**Projeto:** Feed Preview

**Data:** 29/12/2026

**Escopo:** acesso de usuarios externos, thumbnails de video, tokens e limites da API.

**Status:** pesquisa da documentacao oficial concluida; os testes experimentais adicionais ainda precisam ser executados no Graph API Explorer autenticado.

Este relatorio nao implementa funcionalidades. Ele separa o que a Meta documenta, o que o teste anterior comprovou e o que ainda precisa ser verificado. Nenhum token, segredo, ID real de conta ou URL assinada deve ser incluido no repositorio.

## Resumo executivo

- O teste anterior comprova uma consulta manual de Business Discovery feita com a conta profissional do projeto e um token autorizado. Nao comprova acesso de pessoas sem papel no aplicativo.
- Com a configuracao atual de Facebook Login, usuarios do Feed Preview precisariam autorizar uma conta profissional Business/Creator propria, vinculada a uma Pagina do Facebook, e ter as tarefas exigidas nessa Pagina.
- Para atender usuarios externos, a Meta exige Advanced Access nas permissoes/recursos aplicaveis, App Review e verificacao da empresa. A situacao atual do aplicativo nesses itens nao foi confirmada.
- A Meta documenta `thumbnail_url` para objetos `VIDEO`, mas o retorno anterior nao foi inspecionado para esse campo; a consulta de `children` testada tambem nao pediu `thumbnail_url`.
- Para Facebook Login, o fluxo documentado troca um codigo de autorizacao por token de curta duracao e depois por token de longa duracao. A documentacao geral informa cerca de 60 dias para o token longo; o fluxo exato de renovacao desta configuracao ainda deve ser testado.
- Business Discovery esta sujeito aos limites de volume da Graph API por usuario/app. A cota efetiva de um token de usuario nao e publicada como um numero fixo por usuario.
- Cada publicacao continua ocupando **uma celula** na grade. Um carrossel mostra sua capa nessa celula e seus itens em uma visualizacao interna.
- A documentacao atual diz que a ordenacao de resultados nao e suportada. Portanto, a aplicacao nao deve prometer que `media.limit(9)` garante, por si so, os nove posts mais recentes.

## 1. Acesso de usuarios externos

### O que a documentacao oficial estabelece

O Business Discovery permite consultar metadados basicos e publicacoes de outras contas **Instagram Business ou Creator**. A consulta e feita usando o ID profissional do usuario que esta fazendo a requisicao; o username identifica o perfil profissional consultado. O perfil de destino nao precisa conectar sua conta ao Feed Preview, mas precisa ser elegivel para Business Discovery. Perfis pessoais comuns nao sao suportados pela API com Facebook Login, e dados de contas profissionais com restricao etaria nao sao retornados.

Na configuracao de **Instagram API com Facebook Login**, o usuario do aplicativo precisa:

1. Autenticar-se com Facebook e conceder as permissoes solicitadas.
2. Ter uma conta Instagram profissional Business ou Creator.
3. Ter essa conta profissional vinculada a uma Pagina do Facebook.
4. Ter tarefas equivalentes a administrador na Pagina vinculada, conforme a visao geral da plataforma.

Para o endpoint de Business Discovery, a documentacao lista estas permissoes para o token de usuario:

- `instagram_basic`
- `instagram_manage_insights`
- `pages_read_engagement`

Se o papel do usuario na Pagina foi concedido por meio do Business Manager, a documentacao tambem exige uma das permissoes `ads_read` ou `ads_management`. `pages_show_list` nao aparece na lista minima do endpoint Business Discovery; pode ser necessaria para listar/selecionar Paginas no fluxo de conexao do produto. O conjunto minimo deve ser confirmado no App Dashboard para a configuracao escolhida.

**Standard Access** e destinado a desenvolvimento/teste e usuarios com papel no aplicativo. Para usuarios sem papel no app (ou sem papel no portfolio empresarial que reivindicou o app), a Meta exige **Advanced Access** nas permissoes/recursos correspondentes. A obtencao de Advanced Access exige **Business Verification** e **App Review**; a Meta pode revisar cada permissao individualmente. Aplicativos com Advanced Access tambem podem estar sujeitos ao Data Use Checkup periodico.

A documentacao atual recomenda considerar o **Instagram API with Unified Login** para novas integracoes. Business Discovery tambem e documentado para essa configuracao, mas ela altera login, permissoes e tipo de token. A configuracao existente do Feed Preview e Facebook Login; nao se deve misturar os requisitos dos dois fluxos.

### O que foi comprovado experimentalmente

- A conta profissional do projeto, conectada a uma Pagina do Facebook, foi identificada pela aresta `instagram_business_account`.
- Com o token e as permissoes concedidas a conta de teste, Business Discovery retornou dados de um perfil profissional de terceiros e nove publicacoes.
- Esse teste demonstra o funcionamento para aquela conta autorizada, naquele estado do aplicativo e para aquele perfil.

### O que ainda nao foi testado

- Se o aplicativo tem Advanced Access aprovado para cada permissao necessaria.
- Business Verification, envio e aprovacao de App Review, modo Live e eventuais requisitos adicionais do App Dashboard.
- Login de uma pessoa sem papel no aplicativo, com uma conta profissional propria e Pagina vinculada.
- O comportamento para usuarios sem Pagina vinculada, sem tarefas suficientes na Pagina, ou com permissao revogada.
- A compatibilidade e o processo de autorizacao alternativo com Unified Login.

### Impacto para o Feed Preview

O sucesso no Graph API Explorer nao significa que qualquer visitante podera usar o produto. Para a integracao atual, o Feed Preview precisara que cada usuario conecte uma conta profissional compativel. O aplicativo usa essa conta como origem autorizada para consultar outros perfis profissionais elegiveis.

Assim, existem dois perfis distintos:

- **Usuario do Feed Preview (origem da consulta):** precisa autorizar sua propria conta profissional conforme o login adotado.
- **Perfil alvo (perfil digitado/colado):** precisa ser um perfil Business ou Creator publico e elegivel para Business Discovery; nao precisa autorizar o Feed Preview.

O suporte a perfis pessoais, privados ou a todos os perfis publicos nao pode ser prometido. Se a experiencia de exigir conta profissional e Pagina for excessivamente onerosa, comparar Unified Login antes de investir na implementacao, sem presumir que ele elimina os limites de cobertura do perfil alvo.

### Proxima acao recomendada

1. No App Dashboard, registrar o tipo de login ativo, papeis de teste, nivel de acesso atual de cada permissao e estado de verificacao/revisao.
2. Criar uma conta profissional de teste externa, fora dos papeis do app, e testar o fluxo autorizado somente depois de confirmar os requisitos no painel.
3. Antes da implementacao, decidir entre manter Facebook Login (com Pagina vinculada) ou validar Unified Login (sem exigir Pagina no fluxo, mas com outro token e configuracao).
4. Preparar os materiais de App Review somente quando o fluxo e o produto estiverem demonstraveis; pedir apenas as permissoes realmente necessarias.

## 2. Thumbnails de videos

### O que a documentacao oficial estabelece

O objeto IG Media define `media_type`, `media_url`, `thumbnail_url` e `permalink`. A documentacao descreve `thumbnail_url` como a URL da miniatura e informa que esse campo esta disponivel **somente em objetos `VIDEO`**.

`media_url` deve ser tratado como opcional. Em Business Discovery, a Meta omite `media_url` de videos com audio protegido/licenciado ou com violacao de direitos autorais; tambem pode omiti-lo para Reels cujo proprietario desativou downloads. Isso pode afetar tanto videos no nivel superior quanto filhos de um carrossel. A documentacao recomenda recorrer a `permalink` ou `thumbnail_url` quando `media_url` estiver ausente.

Para os demais tipos:

- `IMAGE`: usar `media_url` quando disponivel.
- `VIDEO` no feed: priorizar `thumbnail_url` para a celula quadrada; usar `media_url` apenas em uma visualizacao que suporte video.
- Filho `VIDEO` em `CAROUSEL_ALBUM`: solicitar `thumbnail_url` explicitamente no objeto filho.
- Filho `IMAGE` em carrossel: usar `media_url`.
- Sem imagem utilizavel: manter o post como uma celula e mostrar placeholder/link para a publicacao original, em vez de remover ou achatar itens no feed.

Um carrossel continua sendo **uma unica publicacao e uma unica celula na grade**. A resposta `children` serve para a visualizacao interna dos slides; nao transforma os filhos em publicacoes independentes.

### O que foi comprovado experimentalmente

- Uma consulta anterior retornou nove publicacoes; na amostra registrada, oito tinham `media_url`, e um video nao tinha esse campo.
- Uma expansao de `children` retornou oito itens em um carrossel, incluindo imagens e videos.
- O teste de `children` registrado pediu `id`, `media_type` e `media_url`, mas nao pediu `thumbnail_url` para cada filho.

Portanto, a presenca e a utilizabilidade de `thumbnail_url` ainda nao foram comprovadas experimentalmente, nem para os videos de nivel superior nem para os videos filhos do carrossel.

### O que ainda nao foi testado

- Presenca de `thumbnail_url` em cada objeto `VIDEO` de nivel superior.
- Presenca de `thumbnail_url` em filhos `VIDEO` retornados pela aresta `children`.
- Carregamento efetivo das miniaturas em um navegador e comportamento quando a URL falha ou deixa de estar disponivel.
- Se a miniatura retornada representa a capa apropriada para a celula do feed e para a visualizacao interna do slide.

### Impacto para o Feed Preview

Se `media_url` estiver ausente em um video, nao se deve tratar o perfil inteiro como invalido. A celula do video pode usar a thumbnail; se ela tambem estiver ausente ou falhar, a celula deve continuar existindo com placeholder e link `permalink`. Para carrosseis, todos os slides devem continuar associados ao unico post pai.

### Proxima acao recomendada

No Graph API Explorer autenticado, usar a mesma conta profissional de origem e pedir os campos explicitamente, sem compartilhar tokens nem URLs assinadas:

```text
GET /{CALLER_IG_USER_ID}
?fields=business_discovery.username(deborapfgoncalvess){media.limit(9){id,media_type,media_url,thumbnail_url,permalink,children{id,media_type,media_url,thumbnail_url}}}
```

Registrar somente contagens por tipo (por exemplo, `VIDEO` com thumbnail presente/ausente e filho `VIDEO` com thumbnail presente/ausente), erros e se as imagens carregaram. Nao colar no repositorio o JSON bruto, captions ou URLs retornadas.

## 3. Tokens: tipo, validade e falhas

### O que a documentacao oficial estabelece

Para o fluxo atual de Facebook Login, o objeto usado pelo Business Discovery e um **Facebook User Access Token** do usuario que autorizou a aplicacao. O endpoint de Business Discovery lista esse token e as permissoes acima como requisitos. Um App Access Token, Client Token ou segredo do app nao substitui o token do usuario para ler os dados autorizados desse usuario.

O fluxo de login documentado segue esta ordem:

1. O usuario concede permissoes e a Meta devolve um codigo de autorizacao, com validade de uma hora.
2. O backend troca o codigo por um token de usuario de curta duracao; a visao geral atual da Instagram Platform informa validade de uma hora para esse token.
3. Antes do vencimento, o backend troca o token curto por um token longo. A documentacao de Facebook Login diz que tokens longos geralmente duram cerca de 60 dias. A duracao pode mudar ou o token pode expirar antes.
4. A visao geral da Instagram Platform diz que o token longo pode ser renovado antes de expirar. A chamada de troca usa credenciais do app e deve ocorrer no servidor.

O endpoint `graph.instagram.com/refresh_access_token` documentado para Instagram Login pertence a outro fluxo e nao deve ser usado automaticamente para o token de Facebook Login. A chamada de troca de token exige o segredo do app; esse segredo e os tokens devem permanecer exclusivamente no backend, fora do frontend, logs, URLs e Git.

Um token expirado nao pode ser trocado por um token longo; a documentacao de Facebook Login orienta que o usuario passe novamente pelo fluxo de login para obter um novo token curto. Tokens tambem podem deixar de funcionar antes do prazo nominal. O debugger/token tool da Meta deve ser usado para inspecionar validade, expiracao e permissoes durante os testes.

### O que foi comprovado experimentalmente

- O teste anterior foi realizado no Graph API Explorer com um token de usuario que tinha as permissoes relatadas.
- O token permitiu fazer as consultas descritas enquanto estava valido.

O teste nao registrou tipo exato/expiracao retornada pelo debugger, troca para token longo, renovacao, revogacao, perda de permissao ou resposta de token expirado.

### O que ainda nao foi testado

- Fluxo OAuth completo de um usuario externo.
- Troca de codigo por token curto e de token curto por token longo para este app.
- Renovacao antes da expiracao no fluxo exato de Facebook Login configurado.
- Expiracao, revogacao, permissao retirada e reconexao, sem expor o token.
- Comportamento do produto quando ha token invalido, expirado ou sem permissao.

### Impacto para o Feed Preview

O backend precisara associar o token ao usuario que autorizou, acompanhar sua expiracao e parar chamadas quando a Meta informar que ele nao e valido. O sistema nao deve tentar repetidamente uma requisicao com token expirado, nem usar um token de uma conta para aparentar que outro usuario autorizou.

### Proxima acao recomendada

Executar um ensaio controlado com uma conta de teste:

1. Inspecionar o token no Access Token Debugger e anotar apenas tipo, permissoes, validade/expiracao; nao copiar o valor do token.
2. Testar a troca para token longo no servidor de desenvolvimento, mantendo `APP_SECRET` e token em configuracao local segura, nao versionada.
3. Confirmar no material oficial da configuracao escolhida o endpoint de renovacao aplicavel a Facebook Login.
4. Simular revogacao/expiracao em conta descartavel; confirmar que as chamadas param e a interface solicita reconexao.

## 4. Limites de requisicoes

### O que a documentacao oficial estabelece

A documentacao de Business Discovery afirma explicitamente que Business Discovery e Hashtag Search estao sujeitos aos **Platform Rate Limits**. Para a consulta que exige um token de usuario, a Meta aplica limite no nivel do usuario; o valor efetivo nao e divulgado como um numero fixo. A cota do usuario pode ser compartilhada com outros aplicativos.

A formula `200 * Number of Users` exibida na documentacao e para chamadas Graph API feitas com **App Access Token**. Ela nao e uma cota garantida para a chamada de Business Discovery do Feed Preview, que exige o token de usuario.

A pagina de rate limits tambem descreve limites de Business Use Case (BUC) para endpoints aplicaveis, cabecalho `X-Business-Use-Case-Usage` e erro de Instagram BUC `80002`. Contudo, a propria documentacao diz que **Business Discovery usa Platform Rate Limits**; portanto, nao assumir que `80002` seja o codigo esperado para este endpoint. A consulta de Pagina usada na conexao pode ter regras/codigos de Page API.

Codigos gerais documentados para rate limit incluem:

- `4`: limite do app.
- `17`: limite do usuario.
- `32`: limite de chamadas da API de Paginas em determinados casos.
- `613`: limite personalizado.

Quando um limite e atingido, novas chamadas falham ate que haja capacidade novamente. A Meta orienta parar as chamadas apos o limite, espalhar requisicoes no tempo, reduzir dados sobrepostos e consultar os cabecalhos/painel de uso. Para BUC, `X-Business-Use-Case-Usage` pode informar percentuais e tempo estimado para recuperar acesso; outros cabecalhos de uso variam conforme endpoint e token.

A documentacao atual tambem informa que a ordenacao de resultados nao e suportada na Instagram API com Facebook Login. O teste anterior recebeu timestamps em ordem decrescente, mas isso nao garante que `media.limit(9)` sempre identifique os nove posts mais recentes.

### O que foi comprovado experimentalmente

- O Graph API Explorer conseguiu realizar a consulta do perfil e a expansao de carrossel no teste anterior.
- Nao foram registrados cabecalhos de uso, contagem de requisicoes, limite atingido ou resposta de rate limit.

### O que ainda nao foi testado

- Cota efetiva da conta de teste e cabecalhos devolvidos por Business Discovery.
- Resposta real a um limite (nao provocar carga artificial para tentar atingi-lo).
- Carga concorrente, chamadas repetidas e comportamento de recuperacao.
- Se uma resposta paginada do perfil fornece uma janela suficiente para selecionar os nove timestamps mais recentes.

### Impacto para o Feed Preview

Uma consulta por perfil pode agrupar `media` e `children` em uma unica chamada expandida, evitando uma chamada separada por slide. Ainda assim, a cota real e dinamica e desconhecida. O produto precisa limitar repeticoes, tratar indisponibilidade sem quebrar a grade e evitar prometer ordenacao dos nove itens ate validar a selecao com timestamps e paginacao.

### Proxima acao recomendada

- Em testes normais, registrar status HTTP, codigo/subcodigo Meta e cabecalhos de uso devolvidos, sem registrar tokens ou dados pessoais.
- Usar cache curto e deduplicacao de requisicoes por usuario autorizado + perfil consultado. Definir TTL somente depois de revisar os termos e a duracao real das URLs; nao persistir imagens nem URLs assinadas indefinidamente.
- Em rate limit, parar repeticoes imediatas, respeitar o tempo de recuperacao quando informado e permitir nova tentativa posterior.
- Validar a selecao/ordenacao em dados paginados; nao interpretar a ordem observada em uma resposta como garantia da API.

## Mensagem generica para falha ao carregar perfil

A mensagem proposta e apropriada para falhas em que nao seja possivel confirmar a causa:

> **Não foi possível carregar este perfil**
>
> Não conseguimos buscar automaticamente as publicações mais recentes deste perfil.
>
> Possíveis motivos:
>
> - A conta não é profissional (Business ou Creator).
> - O perfil é privado ou não está disponível.
> - O nome de usuário ou link está incorreto.
> - A conta não atende aos requisitos de acesso da API do Instagram.
>
> Você ainda pode continuar! Adicione suas próprias imagens manualmente para simular como ficará seu feed.

Essa mensagem deve ser usada como fallback generico, nao como diagnostico definitivo: o Business Discovery pode nao revelar se o motivo foi perfil nao elegivel, token, permissao, rate limit ou indisponibilidade temporaria. Quando a causa for conhecida e recuperavel (por exemplo, reconectar a conta ou tentar novamente mais tarde), a interface deve dar uma orientacao especifica em vez de atribuir a falha ao perfil alvo.

## Decisao de produto preservada

- Cada publicacao de topo ocupa uma celula da grade.
- Um `CAROUSEL_ALBUM` ocupa uma celula, como qualquer outro post.
- Os filhos do carrossel aparecem somente na visualizacao interna do post.
- Se nao houver thumbnail para um video, o post continua ocupando sua celula; usar placeholder e, quando possivel, um link `permalink`.
- Nao utilizar scraping nem contornar a indisponibilidade de campos da API.

## Fontes oficiais da Meta

Documentacao consultada em 29/12/2026. Requisitos, versoes e nomes de permissoes podem mudar; reconfirmar no App Dashboard antes de implementar.

- [Instagram Platform overview: configuracoes, acesso, login e autenticacao](https://developers.facebook.com/documentation/instagram-platform/overview)
- [Business Discovery: endpoint, permissoes, limites e paginacao](https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/business_discovery)
- [Business Discovery: guia e limitacoes](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login/business-discovery)
- [Instagram API with Facebook Login](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login)
- [IG Media: campos, `media_url`, `thumbnail_url` e `children`](https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media)
- [Access Tokens for Meta technologies](https://developers.facebook.com/documentation/facebook-login/guides/access-tokens)
- [Long-lived access tokens - Facebook Login](https://developers.facebook.com/documentation/facebook-login/guides/access-tokens/get-long-lived)
- [Debugging and error handling for access tokens](https://developers.facebook.com/documentation/facebook-login/guides/access-tokens/debugging-and-error-handling)
- [Access Token Debugger](https://developers.facebook.com/tools/accesstoken)
- [Access levels: Standard e Advanced](https://developers.facebook.com/documentation/development/graph-api/overview/access-levels)
- [App Review](https://developers.facebook.com/documentation/resp-plat-initiatives/individual-processes/app-review)
- [Graph API rate limits](https://developers.facebook.com/docs/graph-api/overview/rate-limiting/)
- [Instagram API with Instagram Login: autenticacao de negocio e token de longa duracao](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/business-login)
