export function renderizarTabela(clientes) {
    const tbody = document.querySelector('#tabelaClientes tbody');
    tbody.innerHTML = '';
    clientes.forEach(cliente => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${cliente.nome}</td>
            <td>${cliente.email}</td>
            <td><button data-id="${cliente._id}">Excluir</button></td>
        `;
        tr.querySelector('button').addEventListener('click', () => {
            const evento = new CustomEvent('excluir-cliente', { detail: cliente._id });
            document.dispatchEvent(evento);
        });
        tbody.appendChild(tr);
    });
}

export function limparFormulario(form) {
    form.reset();
}