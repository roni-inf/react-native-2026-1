interface Aluno {
  nome: string;
  idade: number;
  time?: string;
  endereco: string;
}

const aluno: Aluno = {
  nome: "Fulano",
  idade: 25,
  endereco: "Rua Bingen, 33",
};
console.log(aluno);

function exibirDados({ nome, idade, endereco }: Aluno): void {
  console.log(`nome`);
}

exibirDados({ nome: "Adriano", idade: 50, endereco: "Rua Bingen 34" });
