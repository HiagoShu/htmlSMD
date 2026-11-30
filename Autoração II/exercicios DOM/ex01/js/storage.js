const KEY = 'listaTarefas';

export function obterTarefas(){
    return JSON.parse(localStorage.getItem(KEY)) || [];
}

export function salvarTarefas(lista){
    localStorage.setItem(KEY,JSON.stringify(lista));
}