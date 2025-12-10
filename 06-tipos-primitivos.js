//tipos primitivos:
//String
//Number
//Boolean
//Undefined
//Null
//Symbol


// String: representa cadeias de caracteres como texto.
let nome = "Vinicius Barbosa"
let nome2 = "Adele Barbosa"
let nome3 = "Filha Barbosa"

//Number: representa valores numéricos, tanto inteiros quanto de ponto flutuante.
let idade = 30
let altura = 1.80

//Boolean: representa valores lógicos, que podem ser verdadeiros (true) ou falsos (false).
let isEstudante = true
let isTrabalhando = false

//Undefined: indica que uma variável foi declarada, mas ainda não foi atribuída o valor.
let endereco 
console.log(endereco) // undefined

//Null: representa a ausência intencional do valor ou objeto.
let telefone = null

//Symbol: representa um identificador único e imutável
let id = Symbol("id")
let outroId = Symbol("id")

console.log(nome)
console.log(nome2)
console.log(nome3)
console.log(idade)
console.log(altura)
console.log(isEstudante)
console.log(isTrabalhando)
console.log(telefone)
console.log(id === outroId) //false, pois cada Symbol é único.


