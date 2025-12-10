//Estrura de Repetição - parte 3

//for of - Permite iterar sobre elementos iteráveis (arrays, strings,maps,sets,etc.)

const listaDeEmails = [
    "marcio@email.com",
    "coutinho@gmail.com",
    "senac@al.senac.br",
]

for (let email of listaDeEmails) {
    console.log(`Enviando email para ${email}`)
}

const nome = "Marcio Coutinho"
for (let char of nome) {
    console.log(char) 
}

