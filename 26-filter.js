// Filter()
const pessoas = [
    {nome:"Marcio", idade: 30},
    {nome: "Coutinho", idade: 19},
    {nome: "Adele", idade: 28},
    {nome: "Maria", idade: 17},
]

const pessoaComMaisDe18Anos = pessoas.filter((pessoa) => pessoa.idade >= 18)

console.log(pessoaComMaisDE18Anos)
