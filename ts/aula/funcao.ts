function logar(username: string): boolean {
  let message = `Bem vindo ${username}`;
  return true;
}

const retorno = logar("Roni");
console.log(retorno);

const logarArrow = (usuario: string): boolean => {
  let message = `Bem vindo ${usuario}`;
  return true;
};
