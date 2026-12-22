import { api } from './api-fake.js';

const $ = (id) => document.getElementById(id);
const esc = (texto) => String(texto).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

let editando = null;

async function carregar() {
  const clientes = await api.listar();
  $('lista').innerHTML = clientes.map((c) => `
    <tr>
      <td>${c.id}</td><td>${esc(c.nome)}</td><td>${esc(c.cpf)}</td><td>${esc(c.email)}</td>
      <td>
        <a href="#" class="acao" data-editar="${c.id}">alt</a>
        <span class="acao x" data-remover="${c.id}">✕</span>
      </td>
    </tr>`).join('');
  $('req').textContent = api.requisicoes;
}

$('salvar').addEventListener('click', async () => {
  const dados = { nome: $('nome').value, cpf: $('cpf').value, email: $('email').value };
  try {
    if (editando) await api.atualizar(editando, dados);
    else await api.criar(dados);
    editando = null;
    $('nome').value = '';
    $('cpf').value = '';
    $('email').value = '';
    $('cpf').style.borderColor = '';
    carregar();
  } catch (e) {
    $('erro').textContent = `Erro ${e.status}`;
    $('cpf').style.borderColor = 'red';
    setTimeout(() => { $('erro').textContent = ''; }, 2000);
  }
});

$('lista').addEventListener('click', async (evento) => {
  const { editar, remover } = evento.target.dataset;

  if (editar) {
    evento.preventDefault();
    const clientes = await api.listar();
    const c = clientes.find((item) => item.id === Number(editar));
    editando = c.id;
    $('nome').value = c.nome;
    $('cpf').value = c.cpf;
    $('email').value = c.email;
  }

  if (remover) {
    await api.remover(Number(remover));
    carregar();
  }
});

carregar();
