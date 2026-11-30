document.getElementById('saveBtn').addEventListener('click',function(){
    let nome = document.getElementById('nome').value;

    let sobrenome = document.getElementById('sobrenome').value;

    if(nome && sobrenome){
        //Cria o objeto com as propriedades nome e sobrenome
        let usuario = {
            nome: nome,
            sobrenome: sobrenome
        };

        //Recupera a lista de usuários existente ou cria uma nova
        let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        usuarios.push(usuario); // Adiciona o novo usuario;

        //Armazena a lista atualizada no Local Storage
        localStorage.setItem('usuarios',JSON.stringify(usuarios));

        //Limpa os campos de entrada
        document.getElementById('nome').value ='';
        document.getElementById('sobrenome').value='';

        alert('Dados salvos com sucesso!');
    }
    else{
        alert('Por favor,insira o nome e o sobrenome.');  
    }
});

document.getElementById('displayBtn').addEventListener('click',function(){
    let usuariosJSON = localStorage.getItem('usuarios');

    if(usuariosJSON){
        let usuarios = JSON.parse(usuariosJSON);
        let output = document.getElementById('output');
        output.innerHTML =''; //Limpa a área de exibição antes de mostrar novos dados
        usuarios.forEach(function(usuario,index){
            let p = document.createElement('p');
            p.innerText = `Usuário ${index+1}: Nome - ${usuario.nome}, Sobrenome - ${usuario.sobrenome}`;
            output.appendChild(p)
        });
    }
    else{
        document.getElementById('output').innerText = 'Nenhum dado encontrado';
    }
});

document.getElementById('removeBtn').addEventListener('click',function(){
    localStorage.removeItem('usuarios'); //Remove todos os dados do localStorage relacionados a chave 'usuarios'
    document.getElementById('output').innerText ='Todos os dados foram removidos';
});