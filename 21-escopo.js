//Escopo 

//2 tipo de escopo: Globo e Local

let escopoGlobal = "Global" // variável global

function escopolocal() {
    let escopoLocalInterno = "Local" //variável local 
    console.log(escopoLocalInterno) // acessível aqui 
}

escopolocal()
console.log(escopoGlobal) // acessível aqui 
//console.log(escopoLocalInterno) // Erro! Não acessível aqui  