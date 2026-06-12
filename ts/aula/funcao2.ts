function cadastro(nome: string, situacao = true, email?: string): boolean {
  console.log(`${nome} ${situacao} ${email}`);
  return true;
}
console.log(cadastro("José", false, "j@gmail.com"));
