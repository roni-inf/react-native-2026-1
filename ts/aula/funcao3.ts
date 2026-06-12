function mostrarNomes(...nomes: string[]) {
  nomes.map((nome) => {
    console.log(nome);
  });
}

mostrarNomes("Marcos", "Lucas", "Matheus");

//spread
const array1 = [1, 2, 3, 4];
const array2 = [...array1, 5, 6, 7];

console.log(array2);

//rest
const [primeiro, segundo, terceiro, ...resto] = [1, 2, 3, 4, 5, 6];
console.log(primeiro);

console.log(resto);


