// const aula = "teste"
// console.log(aula);

class Pessoa {
  nome: string;
  email: string;

  constructor(nome: string, email: string) {
    this.nome = nome;
    this.email = email;
  }
}

const pessoa1 = new Pessoa("José", "j@gmail.com");
console.log(pessoa1);

