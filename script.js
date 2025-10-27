const contas = [];

const listaContas = document.getElementById('listaContas');
const saldoTotal = document.getElementById('saldoTotal');
const formConta = document.getElementById('formConta');
const formTransfer = document.getElementById('formTransfer');
const contaOrigem = document.getElementById('contaOrigem');
const contaDestino = document.getElementById('contaDestino');
const mensagem = document.getElementById('mensagem');

// Criação de contas
formConta.onsubmit = function(e) {
  e.preventDefault();
  const banco = document.getElementById('nomeBanco').value.trim();
  const saldo = Number(document.getElementById('saldoInicial').value);

  if (!banco || saldo < 0) return;

  contas.push({ id: contas.length+1, banco, saldo });
  atualizar();
  formConta.reset();
};

// Atualiza lista de contas e saldo total
function atualizar() {
  listaContas.innerHTML = '';
  let total = 0;
  contas.forEach(conta => {
    total += conta.saldo;
    listaContas.innerHTML += `<li>${conta.banco} - Saldo: R$ ${conta.saldo.toFixed(2)}</li>`;
  });
  saldoTotal.textContent = `Saldo total: R$ ${total.toFixed(2)}`;
  atualizarSelects();
}

// Popular selects das contas
function atualizarSelects() {
  contaOrigem.innerHTML = '';
  contaDestino.innerHTML = '';
  contas.forEach(conta => {
    contaOrigem.innerHTML += `<option value="${conta.id}">${conta.banco}</option>`;
    contaDestino.innerHTML += `<option value="${conta.id}">${conta.banco}</option>`;
  });
}

// Transferência entre contas
formTransfer.onsubmit = function(e) {
  e.preventDefault();
  const origemId = Number(contaOrigem.value);
  const destinoId = Number(contaDestino.value);
  const valor = Number(document.getElementById('valor').value);

  if (origemId === destinoId) {
    mensagem.textContent = 'Origem e destino não podem ser iguais!';
    return;
  }
  const origem = contas.find(c => c.id === origemId);
  const destino = contas.find(c => c.id === destinoId);
  if (!origem || !destino) {
    mensagem.textContent = 'Conta inválida!';
    return;
  }
  if (valor <= 0 || origem.saldo < valor) {
    mensagem.textContent = 'Valor inválido ou saldo insuficiente!';
    return;
  }
  origem.saldo -= valor;
  destino.saldo += valor;
  mensagem.textContent = 'Transferência realizada!';
  atualizar();
  formTransfer.reset();
};

// Inicializa selects
atualizar();
