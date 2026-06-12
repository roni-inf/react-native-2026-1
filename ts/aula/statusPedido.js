"use strict";
var statusPedido;
(function (statusPedido) {
    statusPedido[statusPedido["ENVIADO"] = 1] = "ENVIADO";
    statusPedido[statusPedido["PROCESSANDO"] = 2] = "PROCESSANDO";
    statusPedido[statusPedido["ENTREGUE"] = 3] = "ENTREGUE";
})(statusPedido || (statusPedido = {}));
console.log(statusPedido.ENTREGUE);
