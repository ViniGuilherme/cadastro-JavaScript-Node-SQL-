document.getElementById('formCliente').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nome = e.target.nome.value;
  const idade = e.target.idade.value;

  await fetch('/clientes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, idade })
  });

  e.target.reset();
  carregarClientes();
});

async function carregarClientes() {
  const res = await fetch('/clientes');
  const clientes = await res.json();
  const lista = document.getElementById('listaClientes');
  lista.innerHTML = '';
  clientes.forEach(c => {
    const li = document.createElement('li');
    li.textContent = `${c.nome} - ${c.idade} anos`;
    lista.appendChild(li);
  });
}

carregarClientes();
