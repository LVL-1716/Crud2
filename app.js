import { listarClientes, cadastrarCliente, excluirCliente } from './classes.js';
import { renderizarTabela, limparFormulario } from './utils.js';

async function carregarClientes() {
    try {
        const data = await listarClientes();
        renderizarTabela(data);
    } catch (e) {
        console.error('Erro ao listar clientes:', e);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('clienteForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        try {
            await cadastrarCliente(nome, email);
            await carregarClientes();
            limparFormulario(form);
        } catch (err) {
            console.error('Erro ao cadastrar:', err);
        }
    });

    // Carregar ao iniciar
    carregarClientes();
});

// Excluir por evento delegado
document.addEventListener('excluir-cliente', async (e) => {
    try {
        await excluirCliente(e.detail);
        await carregarClientes();
    } catch (err) {
        console.error('Erro ao excluir:', err);
    }
});