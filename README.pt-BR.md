<!-- gp:readme -->
# GitHub Plus

[English](README.md) · [Русский](README.ru.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · **Português (Brasil)** · [中文（简体）](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md)

**Site:** [nemoking1210.github.io/github-plus](https://nemoking1210.github.io/github-plus/) — capturas, documentação e registro de alterações nos dez idiomas.

[![CI](https://github.com/NemoKing1210/github-plus/actions/workflows/ci.yml/badge.svg)](https://github.com/NemoKing1210/github-plus/actions/workflows/ci.yml)
[![Website](https://img.shields.io/badge/Website-github--plus-0d1117?style=for-the-badge)](https://nemoking1210.github.io/github-plus/)
[![Install userscript](https://img.shields.io/badge/Install-userscript-1f6feb?style=for-the-badge&labelColor=0d1117)](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/github-plus.user.js)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](https://github.com/NemoKing1210/github-plus/blob/main/LICENSE)
[![Version](https://img.shields.io/badge/version-0.36.0-green?style=for-the-badge)](https://github.com/NemoKing1210/github-plus/blob/main/CHANGELOG.md)

Um userscript que melhora o GitHub com um painel de configurações completo, uma
paleta de comandos com `Ctrl/⌘+K`, uma galeria de imagens para markdown
renderizado, ícones de arquivo coloridos onde o GitHub lista arquivos, idades
coloridas no estilo blame para esses arquivos, pastas expansíveis na listagem do
repositório, tamanhos de arquivo com downloads em um clique, um menu de contexto para ações de arquivo e pasta, uma pré-visualização
rápida de qualquer arquivo, emblemas de Conventional Commits, tradução do
conteúdo da página, um painel de repositórios semelhantes na barra lateral e
avatares dos autores nas listas de issues e pull requests.

> **Status:** inicial (`0.36.0`). Painel de configurações com busca instantânea
> (Geral · Galeria · Arquivos · Issues · Commits · Tradução · Paleta · Descoberta · Backup · Sobre),
> uma paleta de comandos com `Ctrl/⌘+K`, a galeria de imagens de markdown, ícones
> de arquivo coloridos, idades coloridas no estilo blame, pastas expansíveis,
> tamanhos de arquivo com botões de download, um menu de contexto de arquivos e pastas, uma pré-visualização
> rápida de arquivos, emblemas de commit, tradução da página e avatares dos autores nas listas de issues e
> pull requests. Mais melhorias no
> GitHub estão planejadas.

> As diretivas `@updateURL` / `@downloadURL` do script apontam para `main` no
> GitHub — a URL de instalação abaixo sempre leva à compilação mais recente.

<!-- /gp:readme -->

## Capturas de tela

O userscript real em uma página real do GitHub.

![Painel de configurações com a página «Arquivos» aberta](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/settings-panel.png)

**Painel de configurações** — dez páginas de configurações, salvamento em rascunho e busca instantânea em todos os rótulos.

| | |
|---|---|
| ![Lista de arquivos do repositório com ícones, cores de idade, tamanhos e pastas expandidas](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/file-browser.png)<br>**Arquivos** — ícones coloridos, cores de idade no estilo blame, tamanhos com download em um clique, expansão de pastas na lista e um botão de pré-visualização em cada linha | ![Visualizador de imagens em tela cheia sobre um README](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/image-gallery.png)<br>**Galeria de imagens** — qualquer imagem markdown abre em tela cheia com todo o conjunto, miniaturas, zoom, deslocamento e rotação |
| ![Paleta de comandos com o escopo do repositório](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/command-palette.png)<br>**Paleta de comandos** — `Ctrl/⌘+K` abre uma paleta com o escopo do repositório: páginas, arquivos, issues, comandos, favoritos e recentes | ![Pré-visualização rápida de um arquivo com o código realçado](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/quick-preview.png)<br>**Pré-visualização rápida** — qualquer arquivo abre sem sair da página: markdown renderizado, código realçado, imagens, mídia e PDFs |
| ![Menu de contexto de arquivo em uma linha do repositório](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/context-menu.png)<br>**Menu de contexto** — clique com o botão direito em um arquivo ou pasta para abri-lo, baixá-lo, copiar o conteúdo, o link, o caminho ou o nome, e expandir ou recolher uma pasta | ![Distintivos de Conventional Commits na lista de commits](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/commit-badges.png)<br>**Distintivos de commit** — os tipos e escopos de Conventional Commits viram um selo colorido na lista de commits, na página do commit e no bloco do último commit |
| ![Avatares dos autores na lista de issues](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/issue-avatars.png)<br>**Avatares dos autores** — o avatar do autor volta a cada linha das listas de issues e pull requests | ![README traduzido para alemão no lugar](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/translation.png)<br>**Tradução** — traduza um README, comentários, commits ou títulos no próprio lugar, com links, código e imagens mantendo sua marcação |

![Painel de repositórios semelhantes na barra lateral](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/similar-repositories.png)

**Repositórios semelhantes** — um painel lateral recomenda repositórios públicos parecidos com o que você está lendo, classificados por tópicos, linguagem e estrelas em comum.

## Instalação rápida

1. Instale um gerenciador de userscripts ([Tampermonkey](https://www.tampermonkey.net/),
   [Violentmonkey](https://violentmonkey.github.io/) ou
   [ScriptCat](https://scriptcat.org/) recomendado).
2. Instale o script pelo GitHub (URL bruta abaixo).

**URL de instalação (GitHub — a mais recente):**

```
https://raw.githubusercontent.com/NemoKing1210/github-plus/main/github-plus.user.js
```

[![Install](https://img.shields.io/badge/Install-GitHub_raw-1f6feb?style=for-the-badge&labelColor=0d1117)](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/github-plus.user.js)

### Instalação por URL (painel)

| Gerenciador | Caminho |
|---------|------|
| Tampermonkey | Painel → **Utilities** → **Install from URL** |
| Violentmonkey | Painel → **+** → **Install from URL** |
| Greasemonkey | Menu da extensão → **New User Script** → cole a URL bruta |
| ScriptCat | Instale a [extensão](https://scriptcat.org/), depois **Install from URL** com a URL bruta do GitHub |

### Instalação manual

1. Abra o arquivo [`github-plus.user.js`](https://github.com/NemoKing1210/github-plus/blob/main/github-plus.user.js) compilado neste repositório (ou execute `npm run build` após clonar).
2. Copie todo o conteúdo do arquivo.
3. No seu gerenciador de userscripts, crie um script novo e cole o código.
4. Salve e ative o script.

## Atualizações

O script inclui as diretivas `@updateURL` e `@downloadURL` apontando para o
arquivo bruto no GitHub, então gerenciadores compatíveis o atualizam
automaticamente.

Passos de release para mantenedores: veja
[docs/DEVELOPMENT.md § Releasing](docs/DEVELOPMENT.md#releasing).

## Recursos

Cada recurso abaixo tem seu próprio interruptor no painel de ajustes: ative o que precisa e deixe o resto como está.

### Galeria de imagens para markdown

Cada contêiner de markdown renderizado no GitHub é um conjunto da galeria:

- **Clique em qualquer imagem** — no README de um repositório, na visualização
  de um arquivo `.md`, numa página de wiki, numa issue, pull request, comentário
  de revisão (onde quer que o GitHub renderize `.markdown-body`) ou no markdown
  renderizado da pré-visualização rápida — e ela abre em tela cheia no
  visualizador integrado.
- **Navegue pelo conjunto inteiro** — `←`/`→` (ou as setas) vão para as outras
  imagens do mesmo contêiner, a faixa de miniaturas centralizada salta para
  qualquer uma e o contador mostra a posição atual.
- **Zoom e arraste** — roda do mouse, `+`/`−`, clique duplo e pinça ampliam até
  o limite configurado; arraste para mover a imagem em qualquer zoom; `0`
  redefine, `r` gira; as imagens vizinhas são pré-carregadas para a navegação
  ser instantânea.
- **Tamanho real sob demanda** — quando uma imagem aponta para um arquivo maior
  (um arquivo do repositório atrás de uma página `/blob/`, um anexo enviado,
  qualquer URL de imagem), esse arquivo é testado e substituído, então você
  recebe a resolução original sem uma imagem quebrada se ele não estiver
  disponível.
- **Baixe o que você vê** — passe o mouse sobre uma imagem Markdown para ver um
  botão de download, e o visualizador tem o seu; o arquivo é salvo com o próprio
  nome (um endereço de proxy é desembrulhado até o nome original), e uma
  configuração oculta os dois botões.
- **Discreto por padrão** — badges, trechos de status, emojis e ícones minúsculos
  nunca ocupam uma vaga na galeria; as imagens mantêm a aparência do próprio
  GitHub (só o cursor indica que abrem a galeria), e cliques com modificadores
  (Ctrl/Cmd/Shift/Alt) e com o botão do meio ficam para o GitHub, então abrir um
  arquivo em nova aba continua igual.
- **Adaptado ao tema** — a galeria e o painel de configurações usam as variáveis
  de cor do GitHub, então ambos seguem o tema escolhido (claro, escuro,
  esmaecido).

### Ícones de arquivo

O GitHub desenha cada arquivo e pasta com o mesmo glifo cinza, então `.ts` e
`.css` parecem iguais até você ler o nome. O GitHub Plus colore:

- **Tipo por extensão** — linguagens, formatos de configuração e dados, imagens,
  mídia, arquivos compactados e documentos ganham seu próprio ícone; extensões
  compostas como `.d.ts` e `.spec.ts` são verificadas antes da extensão base.
- **Nomes conhecidos** — `Dockerfile`, `package.json`, `README`, `.gitignore`,
  `tsconfig.json` e semelhantes ganham um ícone dedicado.
- **Papel das pastas** — `src`, `dist`, `node_modules`, `docs`, `.github`,
  `components`, `utils` e outras pastas comuns também são marcadas.
- **Onde o GitHub lista arquivos** — a árvore do repositório e subpastas, a
  barra lateral da árvore de arquivos nas páginas de código, o cabeçalho de
  arquivo das páginas blob, tree e blame, os cabeçalhos de arquivos em pull
  requests e a árvore do diff, listas de arquivos de commits, busca de código,
  gists e assets de release.
- **Discreto** — o glifo nativo do GitHub é ocultado e substituído no lugar; sem
  mudanças de layout, sem bordas extras, e desativar o recurso devolve o GitHub
  ao estado original.

Os ícones são um subconjunto curado do
[Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme)
(MIT); a atribuição está em [third-party license notes](THIRD_PARTY_LICENSES).

### Idade dos arquivos

O GitHub já mostra há quanto tempo cada arquivo mudou, mas todas as datas
parecem iguais à primeira vista. O GitHub Plus pega a legenda do blame e colore
o próprio texto da data:

- **Um olhar, uma idade** — as datas mais recentes são quentes (`#ffd78d` no
  tema escuro, o dourado de atenção no claro) e as antigas desbotam para o cinza
  atenuado do tema, então um arquivo de quatro meses já parece antigo. A escala é
  propositalmente concentrada no presente: dias, semanas e meses continuam
  distinguíveis e tudo acima de um ano é cinza. Temas claros e escuros têm sua
  própria escala, então a cor continua forte e legível nos dois.
- **Nada se move** — a data mantém o texto, a redação relativa e a dica do
  GitHub; só a cor muda, então nenhuma linha é redimensionada e o rótulo
  acessível é exatamente o que o GitHub renderizou.
- **Arquivos e pastas** — as linhas de pastas também recebem cor (a data indica
  sua última alteração) e uma configuração limita o recurso aos arquivos.
- **Discreto** — desativar o recurso restaura a cor de data do GitHub e não
  deixa vestígio.

### Pastas expansíveis

Uma listagem de repositório mostra apenas um nível por vez, então seguir um
caminho custa um carregamento de página por pasta. O GitHub Plus transforma a
listagem em árvore:

- **Um clique para olhar dentro** — cada linha de pasta começa com um chevron; o
  conteúdo da pasta aparece logo abaixo como linhas comuns, recuadas um passo por
  nível, e o mesmo chevron as recolhe. Pastas aninhadas expandem do mesmo jeito,
  em qualquer profundidade.
- **O nome da pasta continua navegando** — só o chevron expande, então um clique
  normal no nome abre a pasta como antes; o chevron é um botão de verdade
  (`aria-expanded`, um rótulo por pasta) e funciona pelo teclado.
- **Todo o resto continua funcionando** — as linhas aninhadas seguem o formato
  das linhas do GitHub, então os ícones de arquivo, as idades no estilo blame, os
  tamanhos, os botões de download, a pré-visualização rápida (com
  anterior/próximo dentro da pasta) e o menu de contexto funcionam sem nada
  extra.
- **Datas e mensagens incluídas** — cada linha aninhada mostra a mensagem do
  último commit e a cor de idade, lidas da mesma sessão da página, então
  repositórios privados funcionam e nenhum token de API é gasto.
- **Limites honestos** — uma pasta vazia avisa, uma pasta com mais de 1000
  entradas mostra as primeiras 1000 com uma nota, e uma requisição falha deixa a
  pasta recolhida com um aviso em vez de uma árvore pela metade.
- **Discreto** — desligar o recurso remove todos os chevrons e linhas aninhadas e
  deixa o GitHub como estava; após navegar, todas as pastas voltam recolhidas.

### Tamanhos e downloads de arquivos

A listagem de diretórios do GitHub mostra quando um arquivo mudou, mas não o seu
tamanho, e para salvá-lo é preciso abri-lo antes. O GitHub Plus adiciona os dois
diretamente às linhas de arquivo:

- **Tamanho num relance** — cada arquivo de uma listagem do repositório ganha um
  tamanho discreto em uma coluna própria. Os tamanhos são buscados apenas para as
  linhas próximas da área visível, guardados em cache para a sessão, e um arquivo
  cujo tamanho não pode ser lido simplesmente não mostra nenhum.
- **Download ali mesmo** — cada linha de arquivo mostra o tamanho na borda
  esquerda da coluna e, na borda direita, um botão de download no estilo dos
  botões de ícone do GitHub. O arquivo é salvo com o próprio nome; a rota raw de
  mesma origem mantém os repositórios privados funcionando, e uma busca bloqueada
  abre o arquivo em uma nova aba. A visualização blob do GitHub já mostra o
  tamanho e um botão próprio, então ela não é alterada.
- **Sem cota de API** — os tamanhos vêm de uma requisição HEAD no endereço raw
  do próprio arquivo, não da API do GitHub, então o limite anônimo de 60
  requisições por hora nunca é usado.
- **Discreto** — pastas mantêm uma célula vazia, e desativar o recurso remove
  cada tamanho, botão e célula, devolvendo o GitHub original.

### Menu de contexto de arquivos e pastas

Clicar com o botão direito em um arquivo ou pasta é o caminho mais rápido para o
que você quer fazer com ele — e o menu do próprio GitHub não oferece nada disso.
O GitHub Plus o substitui para arquivos e pastas:

- **Ações rápidas** — clique com o botão direito em um arquivo de uma listagem
  do repositório, da barra lateral da árvore de arquivos ou em um link para um
  arquivo em markdown renderizado para **Abrir**,
  **Abrir em nova aba**, **Baixar**, **Copiar conteúdo**, **Copiar link**,
  **Copiar caminho** e **Copiar nome**. Na página de um arquivo ou de blame
  aparece o mesmo menu (sem **Abrir**, pois você já está lá).
- **Pastas também** — uma pasta da listagem, da árvore lateral ou um link para
  uma pasta em markdown renderizado tem seu próprio menu curto: **Abrir**,
  **Abrir em nova aba**, **Copiar link**, **Copiar caminho** e **Copiar nome**.
  Não há nada para baixar nem ler em uma pasta, então essas ações não aparecem.
- **Expandir pelo menu** — em uma pasta da listagem do repositório o menu oferece
  **Expandir** ou **Recolher**: o mesmo controle do chevron da linha, sem
  precisar acertá-lo.
- **Copiar o conteúdo** — o conteúdo de um arquivo de texto vai direto para a
  área de transferência sem abrir a página; arquivos binários e qualquer coisa
  acima de 1 MiB são recusados com um aviso claro, em vez de colar lixo ou
  travar a aba.
- **Copiar o caminho** — o caminho relativo ao repositório (`src/main.js`),
  pronto para colar em um terminal, um import ou um link.
- **Copiar o nome** — só o nome do item (`src`, `README.md`), para um import, uma
  mensagem de commit ou uma busca.
- **Só onde ajuda** — o menu nativo permanece intacto para submódulos, imagens,
  mídia e links comuns (inclusive links de markdown que não apontam para nenhum
  arquivo do repositório); um clique direito que não aponta para um arquivo ou
  pasta se comporta como antes.
- **Também pelo teclado** — a tecla de menu de contexto abre o mesmo menu no
  link do arquivo, com navegação pelas setas e foco restaurado ao fechar;
  desativar o recurso devolve o menu do navegador em todos os lugares.

### Pré-visualização rápida de arquivos

Abra qualquer arquivo sem sair da página — pelo botão de olho em uma lista de
arquivos, por um link para um arquivo em markdown renderizado ou por
**Pré-visualização** no menu de contexto do arquivo:

- **Renderizado, não bruto** — o markdown é renderizado e sanitizado, arquivos
  de código ganham realce de sintaxe e números de linha, imagens, vídeo e áudio
  são reproduzidos no local, e PDFs abrem no visualizador do próprio navegador
  quando a política da página do GitHub permite o quadro. Qualquer outra coisa —
  inclusive um PDF que a página bloqueie — mostra um cartão honesto com **Abrir
  no GitHub** e **Baixar** em vez de um quadro quebrado.
- **Navegue pela pasta** — os arquivos do mesmo diretório formam um conjunto: os
  botões anterior/próximo e as setas do teclado alternam entre eles, com a
  posição atual no rodapé.
- **Segure para pré-visualizar** — segure o botão esquerdo do mouse sobre o nome
  de um arquivo em uma lista ou sobre um link para um arquivo em markdown
  renderizado (inclusive dentro da própria pré-visualização) para abrir sua
  pré-visualização; o tempo de pressionamento (450 ms por padrão) e o círculo de
  progresso junto ao ponteiro são configuráveis; um clique rápido ainda abre o
  arquivo, e arrastar ou selecionar texto cancela o gesto.
- **Ações no cabeçalho** — abra o arquivo no GitHub, copie seu conteúdo bruto,
  link ou caminho, ou baixe-o com o próprio nome.
- **Markdown: pré-visualização ou fonte** — um controle segmentado alterna entre
  o markdown renderizado e seu texto original, realçado como markdown.
- **Seguro com repositórios privados** — imagens e links relativos passam pela
  rota raw da mesma origem, então um README privado mantém suas imagens; o
  markdown é sanitizado e imagens externas carregam sem referrer.
- **Limites honestos** — texto e markdown até 2 MiB, PDFs até 25 MiB, e o realce
  tem um teto para que um arquivo enorme não congele a aba; acima do limite, o
  cartão aponta para o GitHub e o arquivo bruto.

### Emblemas de commit

Os títulos de Conventional Commits mostram o prefixo `type(scope):` como uma
única etiqueta na página:

- **Uma etiqueta de dois tons** — o tipo em um segmento colorido e o escopo em
  um atenuado dentro de um mesmo contorno arredondado, com os dois-pontos
  atenuados depois, então `fix(parser): handle empty input` é lido de relance
  sem mudar um caractere do título.
- **Cor por tipo, honestidade com o resto** — `feat`, `fix`, `docs`, `style`,
  `refactor`, `perf`, `test`, `build`, `ci`, `chore` e `revert` ganham cada um
  sua cor; os demais tipos em minúsculas recebem uma neutra (e podem ficar sem
  estilo), e um prefixo com `!` mostra um marcador vermelho de mudança
  incompatível.
- **Onde o GitHub mostra um título** — o histórico de commits, a aba
  **Commits** de um pull request, a página de um commit avulso, o bloco do
  último commit na página inicial do repositório e as visões clássicas de
  commits. O texto não muda, então copiar, buscar e traduzir funcionam como
  antes, e desativar o recurso restaura a aparência do próprio GitHub.

### Avatares dos autores

O autor de cada linha das listas de issues e pull requests recupera seu avatar:

- **Um rosto ao lado do login** — cada linha mostra o avatar redondo de 16 px
  logo antes do nome, na própria linha de metadados do GitHub, então a lista lê
  como o cabeçalho de um comentário em vez de uma coluna de logins.
- **Duas listas, uma regra** — as páginas de Issues e Pull requests do repositório
  e os painéis da conta compartilham a visualização de lista do GitHub, então o
  avatar aparece em todas; clicar no nome continua filtrando a lista como antes.
- **Desliga na página Issues** — um interruptor restaura a marcação do GitHub;
  uma conta de bot ou aplicativo sem rota de avatar apenas mantém o login.

### Tradução

Traduza o texto de uma página sem perder a marcação — um README, uma issue ou
discussão, um pull request, um comentário, mensagens de commit, um título ou o
arquivo markdown aberto na pré-visualização rápida:

- **Um botão onde o texto está** — no cabeçalho do README, na linha de ações de
  um comentário, em um commit, no título de uma issue, no cabeçalho de um
  release ou de um
  cartão do feed. Onde o GitHub não oferece cabeçalho, uma barra pequena aparece
  acima do texto.
- **A marcação sobrevive** — links, imagens, código embutido, caixas de tarefas
  e ênfases continuam funcionando: a tradução substitui blocos de texto, nunca a
  estrutura ao redor deles.
- **Com botão ou automática** — por padrão nada é enviado até você clicar; o
  modo automático traduz um bloco quando ele entra na tela e mantém seu botão
  **Mostrar original**.
- **No lugar ou abaixo** — substitua o texto original ou mostre a tradução
  abaixo; **Mostrar original** restaura o texto exato, e a exibição ao passar o
  mouse permite espiar enquanto o ponteiro ou o foco está dentro do bloco.
- **Arquivos de texto também** — arquivos de licença e avisos (LICENSE,
  COPYING) exibidos como código recebem o mesmo botão; a tradução aparece abaixo
  do arquivo e o código nunca é reescrito.
- **Seis provedores** — Google gratuito por padrão (sem chave, não oficial e com
  limite de requisições), ou DeepL, Microsoft, Yandex, um endpoint compatível com
  OpenAI ou sua instância do LibreTranslate. O texto traduzido é enviado ao
  provedor escolhido; as chaves de API ficam neste navegador, então um backup
  das configurações as contém.
- **Em cache** — uma tradução é reaproveitada por 24 horas por padrão
  (configurável; 0 desativa o cache) e pode ser limpa na página de
  configurações.

### Paleta de comandos

Pressione `Ctrl/⌘+K` em qualquer página do GitHub para abrir um único campo de
busca sobre tudo o que você faz ali:

- **Começa onde você está** — em uma página de repositório a paleta abre com
  esse repositório já no caminho, então a primeira lista são as páginas dele.
- **Aprofunde com `Tab`** — o campo é um caminho (`owner / repo / pasta /
  consulta`). Pressione `Tab` em uma linha de repositório para adicioná-lo, e
  `Tab` de novo em uma linha de pasta para entrar nela: a lista passa a ser os
  arquivos dessa pasta, com caminhos relativos ao lugar onde você está, e `Tab`
  continua descendo tanto quanto a árvore permitir. `→` e `←` fazem o mesmo
  com o campo vazio, então você percorre o caminho sem sair das setas.
  `Backspace` remove o último
  nível, `Ctrl/⌘+Backspace` limpa o caminho e a consulta, e clicar em um segmento
  do caminho descarta tudo abaixo dele.
- **Seus repositórios** — todos os que você possui, os seus primeiro, com
  estrelas, linguagem, último push e visibilidade na linha. Digite `@` para
  buscar apenas repositórios.
- **Repositórios com estrela** — os projetos aos quais você sempre volta; vêm
  depois dos seus e levam uma estrela.
- **Arquivos do repositório do caminho** — `/` mostra todos os caminhos dele ou
  uma consulta que corresponda; as linhas de pasta são marcadas e abrem como
  nível com `Tab`, e um arquivo abre no GitHub na revisão que você está vendo.
- **Issues e pull requests abertos** — `#` mostra os issues e pull requests
  abertos do repositório, com selo de issue ou pull request, autor e data de
  atualização; busque por título, número ou autor. Pressione `Tab` na linha
  Issues ou Pull requests do repositório para abrir essa lista como um nível
  próprio, sem digitar `#`.
- **Busca tolerante** — as consultas ignoram maiúsculas e acentos latinos
  (`cafe` encontra `Café`), preferem inícios e palavras inteiras e são divididas
  por espaços, com todas as partes obrigatórias.
- **Páginas como linhas** — as páginas do próprio repositório do caminho (Code,
  Issues, Pull requests, nova issue, comparar alterações, Actions, Projects,
  Discussions, Releases, Wiki, Security, Insights e Settings se for seu) ou, na
  raiz, as páginas da sua conta (perfil, repositórios, estrelas, novo
  repositório, notificações, gists, configurações do GitHub, painel), cada uma a
  uma linha; uma linha de repositório traz a dica `Ir para`, e uma linha de busca
  do GitHub fecha cada consulta: código dentro do caminho, issues para `#`,
  repositórios para `@` e para uma consulta livre fora de um caminho.
- **Ações do GitHub Plus** — abra o painel, ative ou desative seus recursos ou
  atualize o cache; `>` para comandos.
- **Favoritos e recentes** — fixe o que você usa o tempo todo (`Alt+P`); as
  linhas fixadas levam uma estrela e vêm primeiro, tanto na lista vazia quanto
  nos resultados de busca. As linhas abertas recentemente voltam ao topo na
  próxima abertura, separadamente para cada conta do GitHub.
- **Ações em qualquer linha** — clique com o botão direito em uma linha ou
  pressione `Shift+F10` para abri-la, abri-la em uma nova aba, copiar o link, o
  caminho, o endereço de clone ou o número da issue, e fixá-la ou desafixá-la.
- **Rápida e discreta** — a paleta mostra na hora a lista em cache, atualiza em
  segundo plano e mantém sua seleção. Os resultados são guardados com ETags
  durante a sessão e entre recarregamentos, então a paleta não gasta cota da
  API; sem token ela lê dados públicos e todos os comandos continuam
  funcionando.
- **Token do GitHub opcional** — adicione-o na página de configurações da paleta
  para ver repositórios privados e listas completas (5 000 requisições por hora
  em vez de 60). O token é verificado antes do uso, fica só neste navegador,
  nunca entra em um backup e vai apenas para `api.github.com`; o cache pertence
  a cada conta, então trocar de conta nunca mostra repositórios alheios.
- **Teclado primeiro** — `↑`/`↓` movem a seleção, `Enter` abre, `Ctrl/⌘+Enter`
  abre em uma nova aba, `Tab` entra em um repositório, pasta ou lista de issues, `←`/`→` percorrem o caminho,
  `Backspace` sai de um nível do caminho, `Alt+P` fixa, `Ctrl/⌘+C` copia a linha, `?` mostra
  todas as teclas e prefixos, e `Esc` fecha (a ajuda primeiro); a paleta não
  atrapalha enquanto você digita em um editor de comentário ou README e se fecha
  sozinha na navegação. O atalho é uma predefinição ou qualquer combinação
  gravada na página de configurações da paleta.

### Repositórios semelhantes

Cada página de repositório público ganha na barra lateral uma seção
**Repositórios semelhantes** com projetos próximos ao que você está lendo:

- **Duas fontes de dados à escolha** — **GitHub** (o padrão) busca pelos tópicos
  e pela linguagem principal do repositório em `api.github.com` e ordena os
  resultados por tópicos em comum, mesma linguagem e número de estrelas
  comparável. **SimRepo** mostra dados de similaridade prontos; é um terceiro,
  então o painel envia a ele o nome do repositório que você abriu e suas páginas
  seguintes exigem uma estrela no projeto SimRepo, o que o cartão de
  configurações diz claramente.
- **Uma linha que se avalia de relance** — dono/nome, a descrição, a linguagem
  principal com sua cor, estrelas, forks, um rótulo de arquivado e uma
  porcentagem de correspondência relativa; a melhor correspondência do conjunto
  aparece como 100%.
- **Paginação** — **Ver mais** acrescenta os próximos resultados quando a fonte
  tem.
- **Estados honestos** — carregando, nenhum resultado, um repositório fora do
  conjunto de dados, um limite de consultas atingido com seu horário de
  redefinição e uma solicitação falha têm cada um sua própria linha, então a
  barra lateral nunca mostra uma caixa vazia.
- **Somente públicos** — o painel só é buscado em um repositório que o GitHub
  marca como público; um repositório privado, interno ou de visibilidade
  desconhecida nunca envia uma solicitação, e o painel não aparece ali.
- **Suas configurações** — o interruptor principal, a fonte de dados, os
  resultados por página e a vida do cache ficam na página **Descoberta**.

### Painel de configurações

Abra-o pela linha **Configurações do GitHub Plus** no menu do avatar (logo
abaixo do **Settings** do GitHub), pelo comando de configurações da paleta ou
pelo comando de menu do gerenciador de userscripts. Abre como uma barra encaixada na borda direita, então a página continua
visível e utilizável ao lado; arraste a borda esquerda (ou use as setas nela)
para mudar a largura, e abaixo de 1100 px de largura de janela ele ocupa a tela
inteira. As alterações são um rascunho: nada é salvo até você clicar em
**Salvar**; **Cancelar**, o botão de fechar e `Escape` descartam o rascunho;
**Restaurar padrões** pede confirmação antes.

## Configurações

Armazenadas em `gp_settings_v1`.

| Chave | Padrão | Observações |
|-----|---------|------|
| `language` | `'auto'` | Idioma da interface do painel de configurações (`'auto'` segue o navegador) |
| `gallery.enabled` | `true` | Chave mestre da galeria de imagens de markdown |
| `gallery.sources.markdown` | `true` | Chave por fonte (uma entrada por fonte registrada) |
| `gallery.skipBadges` | `true` | Ignora serviços de badge (inclusive badges atrás do proxy camo do GitHub e badges de status do Actions), emojis, imagens com ≤ 40 px de altura e imagens menores que 80 px nos dois eixos |
| `gallery.upgradeFullSize` | `true` | Testa e carrega o original vinculado em tamanho real |
| `gallery.download` | `true` | Botão de download no visualizador e ao passar o mouse sobre imagens Markdown |
| `gallery.thumbnails` | `true` | Faixa de miniaturas no visualizador |
| `gallery.loop` | `true` | Passa da última imagem para a primeira |
| `gallery.maxZoom` | `8` | Limite de zoom (2× … 16×) |
| `toasts.enabled` | `true` | Notificações toast |
| `toasts.position` | `'bottom-right'` | `bottom-right`, `bottom-left`, `top-right`, `top-left` |
| `toasts.duration` | `5000` | Atraso de ocultação em ms (`0` mantém o toast até ser fechado) |
| `logging.enabled` | `false` | Diagnóstico no console com códigos GP, módulo, detalhes e pilha; desativado por padrão |
| `fileIcons.enabled` | `true` | Chave mestre dos ícones de arquivo e pasta |
| `fileIcons.folders` | `true` | Ícones específicos para nomes de pasta comuns |
| `fileIcons.specialNames` | `true` | Ícones dedicados para nomes de arquivo conhecidos |
| `fileAges.enabled` | `true` | Chave mestre; cores de idade no estilo blame para os arquivos listados |
| `fileAges.folders` | `true` | Colorir também as linhas de pastas |
| `fileMeta.enabled` | `true` | Chave mestra para tamanhos e botões de download |
| `fileMeta.sizes` | `true` | Mostrar o tamanho de cada arquivo nas listagens do repositório |
| `fileMeta.download` | `true` | Botão de download nas listagens do repositório |
| `fileMenu.enabled` | `true` | Chave mestra do menu de contexto de arquivos e pastas |
| `filePreview.enabled` | `true` | Chave mestra da pré-visualização rápida de arquivos |
| `filePreview.rowButton` | `true` | Botão de olho nas linhas da lista de arquivos (o menu de contexto sempre oferece **Pré-visualização**) |
| `filePreview.longPress` | `true` | Segurar o botão esquerdo sobre um nome de arquivo ou um link de markdown para abrir a pré-visualização |
| `filePreview.longPressMs` | `450` | Tempo de pressionamento em ms até a pré-visualização abrir (200–2000) |
| `filePreview.longPressRing` | `true` | Círculo de progresso junto ao ponteiro ao segurar |
| `folderTree.enabled` | `true` | Chave mestra das pastas expansíveis nas listagens de repositório |
| `commitBadges.enabled` | `true` | Chave principal dos emblemas de Conventional Commits |
| `commitBadges.unknownTypes` | `true` | Estilizar também tipos em minúsculas fora do conjunto convencional |
| `commitBadges.breaking` | `true` | Marcador vermelho para um prefixo `!` de mudança incompatível |
| `listAvatars.enabled` | `true` | Interruptor dos avatares dos autores nas listas de issues e pull requests |
| `translate.enabled` | `true` | Chave mestra da tradução na página |
| `translate.provider` | `'google'` | `google` (gratuito), `deepl`, `microsoft`, `yandex`, `openai`, `libretranslate` |
| `translate.providerConfig.<id>` | por provedor | Credenciais e endpoint por provedor (chave de API, região, pasta, modelo, URL) |
| `translate.targetLang` | `'auto'` | `'auto'` segue o idioma das configurações; senão, qualquer código oferecido |
| `translate.mode` | `'button'` | `button` traduz ao clicar; `auto` traduz blocos ao entrarem na tela |
| `translate.display` | `'replace'` | `replace` substitui o texto; `below` mostra a tradução abaixo do original |
| `translate.reveal` | `'button'` | Modo substituição: `button` mostra **Mostrar original**; `hover` mostra o original ao passar o mouse ou com foco |
| `translate.linkLabels` | `true` | Traduzir também o texto dos links |
| `translate.surfaces.<id>` | `true` | Chaves por local: `markdown`, `plaintext`, `commits`, `titles`, `preview` |
| `translate.cacheHours` | `24` | Validade do cache em horas (0 desativa o cache) |
| `commandPalette.enabled` | `true` | Interruptor principal da paleta de comandos `Ctrl/⌘+K` |
| `commandPalette.shortcut` | `'mod+k'` | `mod+k`, `mod+shift+k`, `mod+space`, `alt+k`, `off` ou uma combinação gravada na página de configurações |
| `commandPalette.token` | `''` | Token do GitHub opcional para repositórios privados e limites maiores (só para `api.github.com`, nunca exportado) |
| `commandPalette.sources.<id>` | `true` | Interruptores de fonte: `commands`, `repositories`, `starred`, `files`, `issues`, `recent` |
| `commandPalette.sources.issues` | `true` | Issues e pull requests abertos do repositório atual |
| `commandPalette.hideForks` | `false` | Ocultar forks de repositórios |
| `commandPalette.hideArchived` | `false` | Ocultar repositórios arquivados |
| `commandPalette.cacheHours` | `6` | Validade do cache de repositórios e árvores de arquivos em horas (0 desativa) |
| `commandPalette.maxResults` | `30` | Número máximo de linhas por conjunto de resultados (10–100) |
| `similarRepos.enabled` | `true` | Interruptor principal da barra lateral **Repositórios semelhantes** |
| `similarRepos.provider` | `'github'` | Fonte de dados: `github` (busca própria) ou `simrepo` (terceiro) |
| `similarRepos.results` | `5` | Resultados por página (3–20) |
| `similarRepos.cacheHours` | `24` | Vida do cache em horas (0 desativa) |

## Como a galeria é construída

A galeria é um pequeno framework mais uma fonte por lugar onde existem imagens,
então adicionar um lugar novo nunca mexe na galeria:

| Arquivo | Papel |
|------|------|
| `src/ui/viewer.js` | A lightbox: `openViewer({ images, index, loop, thumbnails, download, minZoom, maxZoom, resolveImage, labels, onClose })`, além de `closeViewer()` / `isViewerOpen()`. Autônoma — reutilizável por qualquer recurso. |
| `src/gallery/sources.js` | Registro de fontes: `registerSource`, `listSources`. |
| `src/gallery/collect.js` | Coleta: normalização, filtragem (badges/emojis/ícones pequenos), deduplicação e limite. |
| `src/gallery/index.js` | Ligação: um listener de cliques em fase de captura, a folha de estilos do cursor gerada, listeners de hover delegados para o botão de download e o listener de configurações. |
| `src/gallery/sources/markdown.js` | A fonte markdown: contêineres, busca de imagens e resolução do tamanho real. |

Como o indicador é CSS construído a partir do registro e o tratamento de cliques
é um único listener delegado que percorre o DOM vivo, a galeria continua
funcionando após a navegação do lado do cliente do GitHub e re-renderizações do
React, sem laço de varredura nem controle por imagem.

### Adicionar uma fonte

```js
import { registerSource } from '../sources.js';

registerSource({
  id: 'mySurface',            // also the settings switch key (gallery.sources.mySurface)
  labelKey: 'source.mySurface',
  hintKey: 'source.mySurfaceDesc',
  containerSelector: '.my-surface',   // one container = one gallery set
  cursorSelector: '.my-surface img',  // gets cursor: zoom-in while enabled
  collect(container) {
    // return [{ node, src, alt?, title?, href? }]
  },
  resolveFull(item) {
    // return the best full-size URL for item, or '' when unknown
  },
});
```

Depois adicione as chaves em quatro lugares ao mesmo tempo: o módulo da fonte e
seu import, `DEFAULT_GALLERY.sources.<id>` em `src/core/constants.js` e as chaves
`source.<id>` / `source.<id>Desc` nos **dez** arquivos
`src/i18n/locales/*.js`. O painel de configurações pega a nova fonte do registro
automaticamente.

## Desenvolvimento

Requer Node.js 22 (veja `.nvmrc`).

```bash
npm install
npm run dev                # vite-plugin-monkey dev server (dev: prefix)
npm run build              # vite build + copy dist/ → root artifacts
npm run verify:artifacts   # fail if dist/ and root artifacts differ
npm run ci                 # build + verify (CI gate)
npm run icons:build        # regenerate the embedded icon subset
npm test                   # Node test runner (unit tests)
```

Edite somente arquivos em `src/` — `github-plus.user.js` e
`github-plus.meta.js` são gerados. Veja [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)
para testes e depuração, [CONTRIBUTING.md](CONTRIBUTING.md) para as regras,
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) para o mapa de módulos e fluxos de
dados, e [DESIGN.md](DESIGN.md) antes de tocar em qualquer elemento visível.

## Licença

[MIT](LICENSE).

Os ícones de arquivo incluídos vêm do Material Icon Theme (MIT); veja
[third-party license notes](THIRD_PARTY_LICENSES).

Um projeto independente, sem afiliação com a GitHub, Inc.
