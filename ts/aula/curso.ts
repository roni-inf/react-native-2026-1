interface Curso {
  nome: string;
  data: Date;
  preco: number;
  promocao: (preco: number) => void;
}

function mostrarPromocao(preco: number): void {
  console.log(`Promoção de Cursos no valor:${preco}`);
}

const novoCurso: Curso = {
  nome: "Java",
  data: new Date(2026, 7, 10),
  preco: 1500,
  promocao: mostrarPromocao,
};
