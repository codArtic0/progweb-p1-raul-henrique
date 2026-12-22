// Mensagem flutuante: resultado das ações (criar, editar, remover).
// Sucesso some sozinho; erro fica até a próxima ação, para dar tempo de ler.
const caixa = document.querySelector('#aviso');
let temporizador = null;

function mostrar(tipo, texto) {
  clearTimeout(temporizador);
  caixa.className = `alert alert-${tipo} aviso-flutuante`;
  caixa.setAttribute('role', tipo === 'danger' ? 'alert' : 'status');
  caixa.textContent = texto; // textContent: nunca interpreta HTML
  if (tipo === 'success') temporizador = setTimeout(limpar, 4000);
}

function limpar() {
  clearTimeout(temporizador);
  caixa.className = 'alert d-none aviso-flutuante';
  caixa.textContent = '';
}

// Aviso com um botão de ação (ex.: "Desfazer"). Dura mais, para dar tempo de usar.
// O foco vai para o botão; se o aviso sumir com o foco nele, onExpirar devolve o foco a um lugar coerente.
function comAcao(texto, rotulo, aoClicar, onExpirar) {
  clearTimeout(temporizador);
  caixa.className = 'alert alert-success aviso-flutuante';
  caixa.setAttribute('role', 'status');
  caixa.textContent = `${texto} `;
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'btn btn-sm btn-outline-secondary ms-2';
  botao.textContent = rotulo;
  botao.addEventListener('click', () => { limpar(); aoClicar(); });
  caixa.append(botao);
  botao.focus();
  temporizador = setTimeout(() => {
    const tinhaFoco = document.activeElement === botao;
    limpar();
    if (tinhaFoco) onExpirar?.();
  }, 8000);
}

export const aviso = {
  comAcao,
  sucesso: (texto) => mostrar('success', texto),
  erro: (texto) => mostrar('danger', texto),
  limpar,
};
