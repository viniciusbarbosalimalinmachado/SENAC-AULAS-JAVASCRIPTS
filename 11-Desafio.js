//Desafio 01
let nome = "Marcio Coutinho"
let km = 10

console.log("Eu sou " + nome + " e corro " +
km + "km")

//Desafio 02
let mensagem = "Oi, eu sou um texto lol."
mensagem = 7
console.log(mensagem)

//Desafio 03
let pessoa = {
    nome: " Marcio Coutinho",
    idade: 19,
    profissao: "Educator",
}
console.log(
    "Meu nome é" +
    pessoa.nome + 
    ", tenho " +
    pessoa.idade +
    "anos e trabalho como " +
    pessoa.profissao +
    "."
)
console.log(pessoa)

//Desafio 04
pessoa.hobby = "corrida"
console.log(pessoa)


//Desafio 05
let media = 4.2

if(media >= 6) {
    console.log("parabéns você está Aprovado")
} else if (media < 6 && media >= 4) {
    console.log("Poxa, você está de Recuperação")
}else{
console.log("Não foi dessa vez, REPROVADO - BURRÃO")
}