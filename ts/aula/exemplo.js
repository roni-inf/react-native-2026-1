"use strict";
// const aula = "teste"
// console.log(aula);
class Pessoa {
    nome;
    email;
    constructor(nome, email) {
        this.nome = nome;
        this.email = email;
    }
}
const pessoa1 = new Pessoa("José", "j@gmail.com");
console.log(pessoa1);
