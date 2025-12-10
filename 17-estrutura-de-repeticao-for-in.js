//Estrutura de Repetição - parte 2 

// for in - Percorre os índices ou chaves do objeto/ array
  
 const pessoa = {
    nome: "Marcio",
    idade: 30,
    profissao: "Desenvolvedor",
 }
 for (const atributo in pessoa) {
    console.log("O atributo " + atributo + " = " + pessoa[atributo])
 }
