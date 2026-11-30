import { obterTarefas, salvarTarefas } from './storage.js';
import { exibirTarefas } from './dom.js';

const input = document.getElementById('novaTarefa');
const btnAdicionar = document.getElementById('btnAdicionar');

btnAdicionar.addEventListener('click', adicionarTarefa);

function adicionarTarefa() {
    const texto = input.value.trim();

    if (texto === '') {
        alert('Digite uma tarefa válida.');
        return;
    }

    const tarefas = obterTarefas();
    tarefas.push({ texto, concluida: false });

    salvarTarefas(tarefas);
    input.value = '';
    exibirTarefas();
}

// Inicialização
exibirTarefas();