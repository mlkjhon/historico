const prompt = require('prompt-sync')();

let Usuario = prompt('Usuario ');
let senha = prompt('Senha ');

if(Usuario == 'Douglas' && senha == 123){
    console.log('Usuario Logado');
    
} else{
    console.log('Usuario Invalido');
    
}
