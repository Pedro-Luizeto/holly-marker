# Holy Marker

Plataforma de estudo bíblico em português. Esta entrega contém uma aplicação local navegável, com biblioteca bíblica, roteiro de estudo e registros no navegador.

## Executar

Para abrir diretamente no navegador, dê dois cliques em **Holy Marker.html**. Essa edição inclui estilos, ilustração, aplicação e texto bíblico no próprio arquivo.

Requer Node.js 20 ou superior. A versão atual utiliza módulos nativos e dispensa instalação de pacotes.

```sh
node server.mjs
```

Abra http://localhost:3000. A variável opcional `PORT` altera a porta.

```sh
node --test
node --check public/app.js
node scripts/build.mjs
```

O build copia a aplicação estática para `dist/`. A configuração da Vercel aponta para esse diretório.
O comando de build também atualiza `Holy Marker.html`. Abra esse arquivo independente para uso sem servidor.

## Arquitetura desta entrega

- `server.mjs` serve os arquivos locais para desenvolvimento.
- `public/index.html`, `style.css` e `app.js` contêm a interface responsiva e a navegação.
- `public/books.js` mantém o catálogo e a sequência pedagógica.
- `public/text/` contém um arquivo JSON por livro, organizado por capítulos e versículos.
- `public/quiz.js` contém questões revisadas e cálculo de resultados.
- `public/glossary.js` e `legal.js` mantêm o glossário e os documentos preliminares.
- `tests/` reúne testes automatizados de catálogo, conteúdo e pontuação.

A tentativa inicial de instalar Next.js e React encontrou uma restrição de criação de links simbólicos no ambiente. A fundação foi implementada com módulos JavaScript nativos para permitir execução e validação sem instalar dependências. A migração para Next.js e TypeScript continua prevista.

## Funcionalidades disponíveis

- Navegação lateral e menu móvel, tema claro, escuro e do dispositivo.
- Catálogo de 66 livros, seleção de capítulos e leitura numerada.
- Pesquisa textual sob demanda e pesquisa por referência.
- Favoritos de capítulos e versículos, reflexões e cópia de referências.
- Cronograma recomendado, escolha de livro, meta opcional, dias e pausa.
- Questionários de Marcos 1–2, Gênesis 1–2 e João 1–2, com cinco perguntas e explicações por capítulo.
- Confirmação de leitura por capítulo, resumo do livro e acesso à próxima leitura.
- Exportação e importação manual de registros pelo perfil para transferência entre dispositivos.
- Histórico e progresso por livro para estudos concluídos.

Os registros ficam no armazenamento local do navegador. Eles podem ser perdidos ao limpar os dados do navegador e não são compartilhados entre dispositivos. Evite inserir informações sensíveis em dispositivos compartilhados.

## Escopo pendente

Esta versão ainda não oferece cadastro, login, recuperação de senha, exclusão de conta ou sincronização. Supabase e PostgreSQL estão previstos para uma etapa futura. O arquivo `.env.example` reserva nomes de configuração para a integração futura e não é utilizado pela aplicação atual.

Os demais questionários precisam ser elaborados e conferidos com seus capítulos. A transferência manual preserva registros locais existentes em caso de conflito. A sincronização automática por conta permanece pendente. Lembretes, contextualização histórica completa, revisão jurídica e testes de integração com contas também permanecem pendentes. A aplicação não simula sessões ou resultados.

## Texto bíblico

Os arquivos foram obtidos da versão identificada como Almeida 1911 em [smart-bible-versions](https://github.com/barretogustavo/smart-bible-versions). A ortografia histórica foi preservada. O [Project Gutenberg](https://www.gutenberg.org/ebooks/62383) identifica sua edição histórica como domínio público nos Estados Unidos. A equivalência exata das edições e os direitos dos arquivos para distribuição no Brasil precisam ser confirmados antes da publicação.

## Documentos jurídicos

As páginas são minutas para revisão. A operação pública requer identificação do responsável, canal institucional e definição dos fornecedores e prazos efetivos de retenção. Não foram publicados os contatos pessoais fornecidos.

Referências consultadas

- [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- [Marco Civil da Internet](https://planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm)
- [Decreto 8.771/2016](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/decreto/d8771.htm)
- [Direitos autorais](https://www.planalto.gov.br/ccivil_03/leis/l9610.htm)
- [ECA](https://www.planalto.gov.br/ccivil_03/leis/l8069.htm)
- [CDC](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm)
- [Guia de cookies da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais)
- [Enunciado da ANPD sobre crianças e adolescentes](https://bibliotecadigital.mj.gov.br/handle/1/10215)

Não há pagamentos ou ferramentas de análise e marketing nesta versão. Os documentos não constituem uma declaração de conformidade jurídica.

## Publicação

O arquivo `vercel.json` configura a publicação estática. Antes de publicar, conclua a revisão dos direitos da tradução, dos documentos e das funcionalidades pendentes. A publicação atual disponibilizaria apenas a versão local descrita acima.
