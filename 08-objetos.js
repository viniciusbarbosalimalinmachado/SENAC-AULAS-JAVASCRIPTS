let pessoa = {
    nome: "Vinicius Barbosa",
    idade:30,
    profissao: "Desenvolvedor",
    empregado: true,
    saudacao: function () {
        console.log("Olá, meu nome é " + this.nome)
    }
}