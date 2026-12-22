import { api } from './api-fake.js';

const $ = (id) => document.getElementById(id);
const esc = (texto) => String(texto).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const formatarCpf = (cpf) => cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');

let clientes = [];
let editando = null;

// Uma única região de status: o leitor de tela anuncia toda troca de texto.
// O prefixo em texto garante que o erro não dependa só da cor.
function avisar(tipo, texto) {
  const classe = { info: 'alert-info', sucesso: 'alert-success', erro: 'alert-danger' };
  const prefixo = { info: '', sucesso: 'Pronto: ', erro: 'Erro: ' };
  $('status').className = `alert ${classe[tipo]}`;
  $('status').textContent = prefixo[tipo] + texto;
}

async function carregar() {
  clientes = await api.listar();
  $('lista').innerHTML = clientes.length === 0
    ? '<tr><td colspan="4">Nenhum cliente cadastrado ainda. Use o formulário ao lado.</td></tr>'
    : clientes.map((c) => `
    <tr>
      <td>${esc(c.nome)}</td><td>${formatarCpf(c.cpf)}</td><td>${esc(c.email)}</td>
      <td>
        <button type="button" class="btn btn-sm btn-outline-primary"
                data-editar="${c.id}" aria-label="Editar ${esc(c.nome)}">Editar</button>
        <button type="button" class="btn btn-sm btn-outline-danger"
                data-remover="${c.id}" aria-label="Remover ${esc(c.nome)}">Remover</button>
      </td>
    </tr>`).join('');
}

function sairDaEdicao() {
  editando = null;
  $('form-cliente').reset();
  $('titulo-form').textContent = 'Novo cliente';
  $('salvar').textContent = 'Salvar cliente';
  $('cancelar').classList.add('d-none');
}

$('form-cliente').addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const dados = { nome: $('nome').value, cpf: $('cpf').value, email: $('email').value };

  $('salvar').disabled = true;
  avisar('info', 'Salvando…');
  try {
    if (editando) await api.atualizar(editando, dados);
    else await api.criar(dados);
    sairDaEdicao();
    await carregar();
    avisar('sucesso', `cliente ${dados.nome} salvo.`);
  } catch (e) {
    avisar('erro', e.erro ?? 'Não foi possível salvar. Tente de novo.');
  } finally {
    $('salvar').disabled = false;
    $('nome').focus();
  }
});

$('cancelar').addEventListener('click', () => {
  sairDaEdicao();
  avisar('info', 'Edição cancelada.');
  $('nome').focus();
});

$('lista').addEventListener('click', async (evento) => {
  const { editar, remover } = evento.target.dataset;

  if (editar) {
    const c = clientes.find((item) => item.id === Number(editar));
    editando = c.id;
    $('nome').value = c.nome;
    $('cpf').value = c.cpf;
    $('email').value = c.email;
    $('titulo-form').textContent = `Editando: ${c.nome}`;
    $('salvar').textContent = 'Salvar alterações';
    $('cancelar').classList.remove('d-none');
    $('nome').focus();
  }

  if (remover) {
    const c = clientes.find((item) => item.id === Number(remover));
    if (!confirm(`Remover ${c.nome}? Esta ação não pode ser desfeita.`)) return;

    avisar('info', `Removendo ${c.nome}…`);
    try {
      await api.remover(c.id);
      if (editando === c.id) sairDaEdicao();
      await carregar();
      avisar('sucesso', `cliente ${c.nome} removido.`);
      $('titulo-lista').focus();   // a linha sumiu: o foco vai para um lugar coerente
    } catch (e) {
      avisar('erro', e.erro ?? 'Não foi possível remover. Tente de novo.');
    }
  }
});

async function iniciar() {
  avisar('info', 'Carregando clientes…');
  await carregar();
  avisar('info', `${clientes.length} cliente(s) na lista.`);
}

iniciar();
