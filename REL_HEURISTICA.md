# Relatório de Avaliação Heurística — Projeto 1

- Autor(a): Raul Henrique
- Projeto: TrackerFit, tracker pessoal de hábitos fitness (treino, água e sono)
- O que foi avaliado: frontend local (`http://localhost:5500`) com a API local (`http://localhost:3000`), nos temas escuro (padrão) e claro, em tela de computador e de celular
- Navegador: Microsoft Edge 159, com Lighthouse 13.9.1. Os testes de uso, de teclado e de foco foram repetidos por um script (puppeteer) no mesmo Edge; os prints são dele.

## Lighthouse (Acessibilidade, Desktop)

- Antes das correções: **100 / 100** ![Lighthouse antes](docs/s6/lighthouse-antes.png)
- Depois das correções: **100 / 100** ![Lighthouse depois](docs/s6/lighthouse-depois.png)

A nota não mudou, e já era 100 antes de eu começar. Os problemas que encontrei abaixo são justamente os que o Lighthouse não detecta (foco depois de uma ação, texto de confirmação, mensagens de erro, validação).

## Teste do teclado

- Consegui cadastrar um item só com o teclado? **Sim.** Com Tab e Enter cadastrei, editei e removi um hábito: Nome, Tipo (setas), Meta, Enter para enviar, depois os botões Editar e Remover da linha. O Tab passa por 62 elementos até o fim da página e todos mostram foco.
- O foco é visível? **Sim**, em todos os elementos.
- Depois de remover um item, o foco foi para: **lugar nenhum** (`<body>`), antes da correção (problema 3). Depois da correção, vai para o título da seção.

## Problema 1
- Onde: formulários de Hábitos e de Registros (mensagens de erro)
- O que observei: ao clicar em "Cadastrar hábito" com o nome vazio, aparece "Informe o nome do hábito." num quadro no canto inferior direito da janela, longe do formulário. O campo Nome não ganha nenhuma marca de erro, e o quadro cobre os botões de Editar e Remover da tabela que ficam atrás dele (veja o print do problema 5 no mesmo canto). Acontece igual com meta zero, nome repetido, registro repetido no dia e valor negativo.
- Heurística violada: 9 (reconhecer, diagnosticar e sair do erro); WCAG 3.3.1, identificação do erro (P)
- Gravidade: 3
- Correção proposta: mostrar o erro junto do campo (`.invalid-feedback`), com `aria-invalid` e `aria-describedby`, e mandar o foco para o primeiro campo com erro; deixar o quadro do canto só para erros que vêm da API.
- Evidência: ![Erro de nome vazio aparece no canto da tela, o campo não é marcado](docs/s6/p1-erro-no-canto.png)

## Problema 2
- Onde: confirmação ao remover, em Hábitos e em Registros
- O que observei: o diálogo pergunta "Remover o hábito #1?" e "Remover o registro #18?". A tela não mostra id em lugar nenhum (a tabela de registros tem só data, hábito e progresso), então o número não diz o que vai ser apagado.
- Heurística violada: 2 (correspondência com o mundo real) e 6 (reconhecer em vez de lembrar)
- Gravidade: 3
- Correção proposta: confirmar com o nome do hábito e, nos registros, com o hábito e a data.
- Evidência: ![Tabela de registros: nenhum id aparece na tela](docs/s6/p2-registros-sem-id.png) (o texto do diálogo é do navegador e não sai em print; li o texto no script de teste)

## Problema 3
- Onde: Hábitos e Registros, depois de remover um item pelo teclado
- O que observei: no print "antes", o botão Remover está com foco. Aperto Enter, confirmo, a linha some e aparece "Hábito removido." Nenhum elemento da tela fica com foco (`document.activeElement` é o `<body>`). Quem usa teclado precisa recomeçar a navegar sem saber onde está.
- Heurística violada: SPA (foco depois da ação); WCAG 2.4.3, ordem do foco (O)
- Gravidade: 3
- Correção proposta: dar `tabindex="-1"` ao título da seção e chamar `.focus()` nele depois de recarregar a lista.
- Evidência: ![Foco no botão Remover antes](docs/s6/p3a-foco-no-botao-remover.png) ![Depois de remover, nenhum elemento mostra foco](docs/s6/p3b-foco-sumiu-depois-de-remover.png)

## Problema 4
- Onde: placeholders dos campos (por exemplo "Ex.: Musculação")
- O que observei: o texto de exemplo aparece em cinza fraco no campo escuro. Medi o contraste no navegador: **3,5:1**, abaixo dos 4,5:1 pedidos para texto normal. O Lighthouse não reprova placeholder e deu 100.
- Heurística violada: acessibilidade, WCAG 1.4.3, contraste mínimo (P)
- Gravidade: 2
- Correção proposta: tirar a transparência do placeholder (`opacity`) e conferir a razão no DevTools. O rótulo do campo já existe, então o placeholder só complementa.
- Evidência: ![Placeholder em cinza fraco no campo Nome](docs/s6/p7-placeholder-fraco.png)

## Problema 5
- Onde: formulário de Registros, campo Data
- O que observei: registrei "Academia" com a data 01/01/2030 e a tela aceitou ("Registro cadastrado."). O registro apareceu no topo da lista, na frente dos de novembro e dezembro de 2026, como se já tivesse acontecido.
- Heurística violada: 5 (prevenção de erros)
- Gravidade: 2
- Correção proposta: limitar o campo a datas até hoje (`max` no input e checagem no serviço, igual à do backend).
- Evidência: ![Registro de 01/01/2030 aceito e no topo da lista](docs/s6/p5-data-futura-aceita.png)

## Problema 6
- Onde: topo da página (resumo) e painel "Hoje", enquanto a API demora ou está desligada
- O que observei: com a API respondendo em 3 segundos, o resumo mostra só traços (—) e a seção "Hoje" fica em branco, sem cartões e sem nenhum texto, só com o título e a faixa dos 14 dias vazia. Só as listas de Hábitos e Registros mostram "Carregando…". Com a API desligada, o resumo continua com traços e "Hoje" continua em branco; só as listas explicam o erro.
- Heurística violada: 1 (visibilidade do status do sistema); SPA (estado de carregamento)
- Gravidade: 2
- Correção proposta: mostrar "Carregando…" e, no erro, a mesma mensagem com "Tentar de novo" dentro do painel "Hoje" e do resumo.
- Evidência: ![Hoje em branco enquanto a API demora](docs/s6/p6-hoje-vazio-carregando.png) ![Com a API desligada, só as listas explicam](docs/s6/p8-backend-desligado.png)

## Problema 7
- Onde: mensagem de erro quando a API não responde
- O que observei: aparece "Não consegui falar com a API. Ela está rodando?", escrito para quem desenvolve. Quem só usa o app não sabe o que é a API nem como fazer "ela rodar".
- Heurística violada: 2 (correspondência com o mundo real) e 9 (diagnosticar e sair do erro)
- Gravidade: 2
- Correção proposta: "Não foi possível carregar seus dados agora. Verifique sua conexão e tente de novo.", deixando o detalhe técnico para o console.
- Evidência: veja o print do problema 6 (segundo print)

## Problema 8
- Onde: formulário de Registros (e o de Hábitos) durante a edição
- O que observei: ao clicar em Editar, o formulário se preenche, a linha fica destacada, o botão vira "Salvar alterações" e aparece "Cancelar". Mas o título do quadro continua "Registrar" (e "Novo hábito", em Hábitos), como se ainda fosse um cadastro novo.
- Heurística violada: 1 (status do sistema) e 6 (reconhecer em vez de lembrar)
- Gravidade: 1
- Correção proposta: trocar o título do quadro para "Editando: …" durante a edição.
- Evidência: ![Editando um registro: o título do quadro segue "Registrar"](docs/s6/p4-titulo-nao-muda-ao-editar.png)

## Correções feitas

| Problema | O que mudei | Commit |
|----------|-------------|--------|
| 2 | A confirmação de remover mostra o nome do hábito e, para registros, hábito e data | `634a880` |
| 3 | Título de cada seção com `tabindex="-1"` e foco nele depois de remover | `ecbbe1b` |
| Extra | O `confirm()` saiu: remover agora avisa "Hábito \"X\" removido." com um botão **Desfazer** (recria o hábito ou o registro). O foco vai para o botão Desfazer e, se ele sumir (8 s) ou for usado, volta para o título da seção | `7940b42` |

Depois das correções 2 e 3, refiz o teste: o diálogo passou a citar o nome ("Remover o hábito "Alongamento"?") e o foco foi para o título da seção. Em seguida fiz o extra do tutorial e troquei o diálogo por "Desfazer": ao remover, aparece "Hábito "Alongamento" removido. [Desfazer]" com o foco no botão; Enter restaura o hábito (foco no título) e, se ninguém clicar, o aviso some em 8 s e o foco vai para o título. O mesmo vale para os registros. Isso também resolve a dúvida do problema 2, porque o aviso cita o nome.

![Aviso de remoção com o botão Desfazer](docs/s6/extra-desfazer.png)

![Depois de remover, o foco está no título Hábitos](docs/s6/p3c-foco-no-titulo-depois-da-correcao.png)

## Resumo

- Total de problemas: 8
- De gravidade 3 ou 4: 3 (problemas 1, 2 e 3)
- De acessibilidade: 2 (problemas 1 e 4) · Específicos de SPA: 2 (problemas 3 e 6)
- Os 3 que vou resolver no Projeto 2 (protótipo da próxima semana):
  1. Problema 1: é o único de gravidade 3 que ficou aberto e afeta todos os cadastros; o erro tem que aparecer junto do campo.
  2. Problema 6: a tela principal do app (resumo e "Hoje") fica em branco sem explicação quando a API demora ou cai.
  3. Problema 5: aceitar data no futuro deixa registros que ainda não aconteceram na lista, então a validação precisa existir no formulário.
