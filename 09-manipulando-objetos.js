let pessoa = {
    nome: "Vinicius Barbosa",
    idade:30,
    profissao: "Desenvolvedor",
    empregado: true,
    saudacao: function () {
        console.log("Olá, meu nome é " + this.nome)
    }
}


pessoa.idade = 35 
pessoa.profissao = "Dev Sênior"

console.log(pessoa)

pessoa.cidade = "Penedo"

console.log(pessoa)

delete pessoa.cidade
delete pessoa.saudacao

console.log(pessoa)