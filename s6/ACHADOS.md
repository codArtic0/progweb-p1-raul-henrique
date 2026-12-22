# S6 · Parte A — Achados no painel de clientes

Avaliador(a): Raul Henrique

Antes de abrir o checklist, fiz as três tarefas do tutorial como um funcionário novo: cadastrar Davi Melo com CPF 111.222.333-44, trocar o nome do Bruno e remover a Carla. Depois percorri as 10 heurísticas.

| # | Onde | O que observei | Heurística | Gravidade (0–4) | Resolvido em |
|---|------|----------------|------------|-----------------|--------------|
| 1 | Botão de salvar | Está escrito "POST" | 2 (mundo real) | 3 | Conserto 3 |
| 2 | Campos do formulário | Os campos não têm rótulo; só aparecem os textos `nm_cliente`, `nr_doc` e `ds_email` dentro deles | 2 (mundo real) | 3 | Conserto 3 |
| 3 | Salvar com dado inválido | Clico em POST, nada acontece por quase 1 segundo e aparece só `Erro 422`, minúsculo, no canto de baixo da tela | 9 (diagnosticar o erro) | 4 | Conserto 3 |
| 4 | Mensagem de erro | O `Erro 422` some sozinho depois de 2 segundos, antes de eu conseguir entender | 9 (diagnosticar o erro) | 3 | Conserto 3 |
| 5 | Carregar e salvar | Ao abrir a página a tabela fica vazia por quase 1 segundo, sem nenhum aviso; depois de salvar, o formulário esvazia mas a tabela só atualiza cerca de 1 segundo depois | 1 (status do sistema) | 3 | Conserto 3 |
| 6 | Campo CPF | Digitei 111.222.333-44 e deu erro; nada na tela diz que o CPF tem de ser só números | 10 (ajuda) | 3 | Conserto 3 |
| 7 | Mesmo CPF de outro cliente | Digitei o CPF da Ana (11122233344) e apareceu só `Erro 409`, que não diz o que fazer | 9 (diagnosticar o erro) | 3 | Conserto 3 |
| 8 | Botão de salvar | É vermelho, a cor que se espera para apagar | 4 (consistência) | 2 | Conserto 3 |
| 9 | Botão `✕` | Cliquei e a Carla sumiu da lista, sem pedir confirmação; o botão é verde | 5 (prevenção de erros) | 4 | Conserto 3 |
| 10 | Edição | Clico em `alt` e o formulário se preenche, mas o título continua "Registro", o botão continua "POST" e não há como cancelar | 3 (controle do usuário) | 3 | Conserto 3 |
| 11 | Topo da página | Aparece "store v0.3 \| req: 1 \| env=dev \| build 2026-11", que não serve para quem usa a tela | 8 (minimalista) | 2 | Conserto 3 |
| 12 | Tabela | Mostra a coluna `id` e os cabeçalhos `nm` e `doc`; o CPF aparece sem pontos | 2 (mundo real) | 2 | Conserto 3 |
| 13 | Ações da linha | Os botões se chamam `alt` e `✕`; não dizem de quem são nem o que fazem | 2 (mundo real) | 2 | Conserto 3 |
| 14 | Título no topo da tela | O título é "SISBANK :: MÓDULO CAD_CLI v0.3" | 2 (mundo real) | 2 | Conserto 1 |
| 15 | Textos da tabela e títulos | Letras de 12 px, cinza-claro sobre fundo branco, difíceis de ler | Acessibilidade (contraste) | 3 | Conserto 2 |
| 16 | Teclado | Com o Tab, o foco chega nos campos e nos `alt`, mas nunca no `POST` nem no `✕`; Enter dentro de um campo não envia | 7 (eficiência) e acessibilidade (teclado) | 4 | Conserto 3 |
| 17 | Foco | Nos links `alt` não aparece nenhum sinal de onde o foco está | Acessibilidade (foco visível) | 3 | Conserto 2 |
| 18 | Aba do navegador | A aba não tem título | Acessibilidade (título e idioma) | 2 | Conserto 1 |

Heurísticas cobertas: 1, 2, 3, 4, 5, 7, 8, 9 e 10, além de problemas de acessibilidade.

## Lighthouse (Acessibilidade, Desktop)

Medi com o Lighthouse 13.9.1 no Microsoft Edge 159, uma vez para cada etapa.

- Antes dos consertos: **47** (reprovações: contraste, título, `lang`, `alt`, zoom bloqueado, ordem dos títulos, sem `<main>`, tabela sem cabeçalho)
- Depois do Passo A6: **93** (sobram contraste e tabela sem cabeçalho)
- Depois do Passo A7: **100** (sobra só a tabela sem cabeçalho, que o arredondamento esconde)
- Depois do Passo A8: **100** (nenhuma reprovação)

## Teste do teclado

- Antes: consegui cadastrar um cliente só com o teclado? **Não.** Com o Tab o foco passa por Nome, CPF, E-mail e pelos três `alt`, e depois volta ao início. Nunca chega no `POST` nem no `✕`, e o Enter dentro de um campo não envia. Nos campos há só um brilho leve; nos `alt` não vejo foco nenhum.
- Depois do Conserto 2 (nota 100): o foco ficou visível nos links, mas **continuei sem conseguir cadastrar ou remover** só com o teclado. O Tab ainda pulava o `POST` e o `✕`.
- Depois do Conserto 3: **Sim.** O Tab passa por Nome, CPF, E-mail, Salvar, Cancelar edição e por Editar e Remover de cada linha. O Enter envia o formulário. Com o nome preenchido e o CPF vazio, o Enter leva o foco ao CPF e nada é enviado. Com um CPF repetido aparece "Erro: Já existe um cliente com este CPF."; com um CPF novo, "Pronto: cliente Davi Melo salvo." e a lista passa a ter 4 linhas. Editar mostra "Editando: Bruno Souza", "Salvar alterações" e "Cancelar edição". Ao remover a Carla há a pergunta "Remover Carla Dias? Esta ação não pode ser desfeita." e, depois, o foco vai para o título "Clientes cadastrados".
- Aprendi que a nota 100 do Lighthouse veio antes de a tela ser usável pelo teclado: o teste manual é que mostra isso.
