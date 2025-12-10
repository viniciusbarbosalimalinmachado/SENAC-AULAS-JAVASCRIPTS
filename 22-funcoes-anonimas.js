//Funções anônimas 
// que não possuem um nome definido. Elas são frequentemente usadas como argumentos para outras 
// funções ou atibuídas a variáveis.

//Exemplo 1: função anônima atribuída a um variável
const saudacao = function (nome) {
    return `Olá, ${nome}`
}
console.log(saudacao ("Vinicius Barbosa"))

//Exemplo 2: Função anonimâ como argumento para outra função

setTimeout(function () {
    console.log("Essa mensagem é exibida apos 2 segundos")
}, 2000)



