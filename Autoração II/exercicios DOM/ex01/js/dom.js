import { obterTarefas, salvarTarefas } from './storage.js';

export function exibirTarefas() {
    const ul = document.getElementById('listaTarefas');
    ul.innerHTML = '';

    const tarefas = obterTarefas();

    tarefas.forEach((tarefa, index) => {
        const li = document.createElement('li');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = tarefa.concluida;

        checkbox.addEventListener('change', () => marcarConcluida(index));

        const span = document.createElement('span');
        span.textContent = tarefa.texto;

        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir';

        btnExcluir.addEventListener('click', () => excluirTarefa(index));

        if (tarefa.concluida) {
            li.style.textDecoration = 'line-through';
        }

        li.append(checkbox, span, btnExcluir);
        ul.appendChild(li);
    });
}

function marcarConcluida(index) {
    const tarefas = obterTarefas();

    tarefas[index].concluida = !tarefas[index].concluida;

    salvarTarefas(tarefas);
    exibirTarefas();
}

function excluirTarefa(index) {
    const tarefas = obterTarefas();

    tarefas.splice(index, 1);

    salvarTarefas(tarefas);
    exibirTarefas();
}