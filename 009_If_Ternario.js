const
 aprovado = true;
let mensagem = ""
//modo no if tradicional

if (aprovado = true) {
    mensagem = "Aprovado"
} else{
    mensagem = "Reprovado"
}

//Modo Ternario
mensagem = (aprovado == true) ? "Aprovado" : "Reprovado";