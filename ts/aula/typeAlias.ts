type Marca = {
  id: number;
  nome: string;
};

type Categoria = {
  descricao: string;
};

type MarcaCategoria = Marca & Categoria;

const marca: MarcaCategoria = {
  id: 1,
  nome: "Gol",
  descricao: "Hatch",
};

console.log(marca);
