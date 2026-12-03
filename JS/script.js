const modal = document.getElementById('modal-gasto');
const btnAbrir = document.getElementById('btn-abrir-modal');
const btnFechar = document.getElementById('btn-fechar-modal');
const formGasto = document.getElementById('form-gasto');
const listaTransacoes = document.getElementById('lista-transacoes');
const totalReceitasEl = document.getElementById('total-receitas');
const totalDespesasEl = document.getElementById('total-despesas');

// Valores iniciais idênticos ao protótipo do Figma
let totalReceitas = 12450.00;
let totalDespesas = 4320.00;

// Abrir o popup ao clicar no "+"
btnAbrir.addEventListener('click', () => {
  modal.classList.remove('hidden');
  modal.classList.add('flex');
});

// Fechar o popup e limpar formulário
function fecharModal() {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  formGasto.reset();
}

btnFechar.addEventListener('click', fecharModal);

// Fechar ao clicar fora do popup
modal.addEventListener('click', (evento) => {
  if (evento.target === modal) {
    fecharModal();
  }
});

// Cadastrar novo valor
formGasto.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const tipo = document.getElementById('tipo').value;
  const nome = document.getElementById('nome').value.trim();
  const valor = parseFloat(document.getElementById('valor').value);
  const data = document.getElementById('data').value.trim();
  const recorrente = document.getElementById('recorrente').checked;

  const valorFormatado = valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });

  const textoRecorrente = recorrente ? ' • Recorrente' : '';
  const ehReceita = tipo === 'Receita';

  // Define cor e sinal de acordo com o tipo escolhido
  const corTexto = ehReceita ? 'text-emerald-400' : 'text-rose-400';
  const sinal = ehReceita ? '+' : '-';

  // Cria o novo item na lista de Últimas transações
  const novoItem = document.createElement('li');
  novoItem.className = 'py-3.5 flex justify-between items-center';
  novoItem.innerHTML = `
    <div>
      <p class="font-medium text-slate-100">${nome}</p>
      <p class="text-xs text-slate-400 mt-0.5">${tipo} • ${data}${textoRecorrente}</p>
    </div>
    <span class="font-semibold ${corTexto}">${sinal} ${valorFormatado}</span>
  `;

  listaTransacoes.prepend(novoItem);

  // Atualiza o cartão correspondente
  if (ehReceita) {
    totalReceitas += valor;
    totalReceitasEl.textContent = '+ ' + totalReceitas.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  } else {
    totalDespesas += valor;
    totalDespesasEl.textContent = totalDespesas.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  fecharModal();
});