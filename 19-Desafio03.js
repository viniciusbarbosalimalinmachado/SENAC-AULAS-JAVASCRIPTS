//Exercício 01-array
const frutas = ["maçã", "banana", "laranja", "uva", "pera"]
console.log(frutas.length)

//Exercício 01-for
for (let i = 0; i < frutas.length; i++){
    console.log(frutas[i])
}

let usuario = {
    nome: "Marcio",
    email: "marcio@gmail.com",
}
for (let chave in usuario) {
    console.log(chave + ":" + usuario[chave])
}

for (let fruta of frutas) {
    console.log(fruta)
}




//Desafio 1
function encontrarFrutas (fruta) {
for (let i = 0; i <fruta.length; i++) {
if (frutas[i] === fruta) {
   
    return "Fruta não encontrada"
}

}

}
console.log(encontrarFrutas("banana"))
console.log(encontrarFrutas("jaca"))