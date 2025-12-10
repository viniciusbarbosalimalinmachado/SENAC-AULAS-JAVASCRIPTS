// map()

const pessoas = [
    {nome:"Marcio", idade: 30},
    {nome: "Coutinho", idade: 19},
    {nome: "Adele", idade: 28},
    {nome: "Maria", idade: 17},
]
const nomes = pessoas.map((pessoa) => {
    return {
        nome: pessoa.nome
    }
})

console.log(nomes)