"use strict";
function cadastro(nome, situacao = true, email) {
    console.log(`${nome} ${situacao} ${email}`);
    return true;
}
console.log(cadastro("José", false, "j@gmail.com"));
