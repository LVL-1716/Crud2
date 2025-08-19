const API_URL = 'https://crudcrud.com/api/a32a16ea6ea14218a398e5a792f99850/crud2';

export async function listarClientes() {
    const res = await fetch(API_URL);
    return await res.json();
}

export async function cadastrarCliente(nome, email) {
    const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email })
    });
    return await res.json();
}

export async function excluirCliente(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
}