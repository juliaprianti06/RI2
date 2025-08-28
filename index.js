function Cliente(nome, telefoneCelular, email, endereco) {
    this.nome = nome
    this.telefoneCelular = telefoneCelular
    this.email = email
    this.endereco = endereco

    this.getNome = function() {
        return this.nome
    }
    this.getNomeM = function() {
        return this.nome.toUpperCase()
    }
    this.getNomeP = function() {
        return this.nome.toLowerCase()
    }
    this.getTelCel = function() {
        return this.telefoneCelular
    }
    this.getEmail = function() {
        return this.email
    }
    this.getEmailM = function() {
        return this.email.toUpperCase()
    }
    this.getEmailP = function() {
        return this.email.toLowerCase()
    }
    this.getEndereco = function() {
        return this.endereco
    }

    this.setNome = function(colocarNome) {
        this.nome = colocarNome
    }
    this.setTelCel = function(colocarTelCel) {
        this.telefoneCelular = colocarTelCel
    }
    this.setEmail = function(colocarEmail) {
        this.email = colocarEmail
    }
    this.setEndereco = function(colocarEndereco) {
        this.endereco = colocarEndereco
    }

this.imprime = function(){
    return (`
            ---------------
            Informações do Cliente:
            ${this.getNome()}
            ----------------
            Telefone:
            DDD: ${this.getTelCel().getDDD()}
            Número: ${this.getTelCel().getNumero()}
            ----------------
            Endereço: 
            Número: ${this.getEndereco().getNumeroCasa()}
            Rua: ${this.getEndereco().getRua()}
            Cidade: ${this.getEndereco().getCidade()}
            Estado: ${this.getEndereco().getEstado()}
            ----------------`)
    }
}

function TelCel(ddd, numero) {
    this.ddd = ddd
    this.numero = numero

    this.getDDD = function() {
        return this.ddd
    }
    this.getNumero = function() {
        return this.numero
    }
    this.setNumero = function(colocarNumero) {
        this.numero = colocarNumero
    }
    this.setDDD = function(colocarDDD) {
        this.ddd = colocarDDD
    }
}

function Endereco(numeroCasa, rua, cidade, estado) {
    this.numeroCasa = numeroCasa
    this.rua = rua
    this.cidade = cidade
    this.estado = estado

    this.getNumeroCasa = function() {
        return this.numeroCasa
    }
    this.getRua = function() {
        return this.rua
    }
    this.getCidade = function() {
        return this.cidade
    }
    this.getEstado = function() {
        return this.estado
    }
}

let telefone1 = new TelCel("12", "988810611")
let endereco1 = new Endereco("220", "Av. dos Narcisos", "São José dos Campos", "SP")
let cliente1 = new Cliente("Julia Roberta", telefone1, "julia@gmail.com", endereco1)

let telefone2 = new TelCel("12", "988771959")
let endereco2 = new Endereco("300", "Av. das Rosas", "São José dos Campos", "SP")
let cliente2 = new Cliente("Celia Maria", telefone2, "celia@gmail.com", endereco2)

let telefone3 = new TelCel("12", "9884399192")
let endereco3 = new Endereco("413", "Av. das Petúnias", "São José dos Campos", "SP")
let cliente3 = new Cliente("Sergio Luiz", telefone3, "sergio@gmail.com", endereco3)

let telefone4 = new TelCel("12", "988881211")
let endereco4 = new Endereco("123", "Av. dos Lirios ", "São José dos Campos", "SP")
let cliente4 = new Cliente("Luiz Fernando", telefone4, "luiz@gmail.com", endereco4)

let Clientes = [cliente1, cliente2, cliente3, cliente4]

function ordenarClientes(Clientes){
    return Clientes.slice().sort((a, b) => a.getNome().localeCompare(b.getNome()))
}
function imprimirLista(Clientes) {
    Clientes.forEach(cliente => console.log(cliente.imprime()))
}

console.log("=== Ordem Original ===")
imprimirLista(Clientes)


console.log("\n=== Ordem Alfabética ===")
let ordemAlfabetica = ordenarClientes(Clientes)
imprimirLista(ordemAlfabetica)
