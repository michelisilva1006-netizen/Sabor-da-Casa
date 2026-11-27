let pedidos = [];

function adicionarPedido(nome, preco) {

    pedidos.push({
        nome: nome,
        preco: preco
    });

    mostrarPedidos();
}

function mostrarPedidos() {

    let lista = document.getElementById("lista-pedidos");

    let total = 0;

    lista.innerHTML = "";

    if (pedidos.length == 0) {

        lista.innerHTML = "<p>Nenhum pedido adicionado.</p>";

    } else {

        for (let i = 0; i < pedidos.length; i++) {

            lista.innerHTML += `
                <p>
                    ${pedidos[i].nome} -
                    R$ ${pedidos[i].preco.toFixed(2).replace(".", ",")}
                    <button onclick="removerPedido(${i})">
                        Remover
                    </button>
                </p>
            `;

            total = total + pedidos[i].preco;
        }
    }

    document.getElementById("total").innerHTML =
        "Total: R$ " + total.toFixed(2).replace(".", ",");
}

function removerPedido(indice) {

    pedidos.splice(indice, 1);

    mostrarPedidos();
}

function finalizarPedido() {

    if (pedidos.length == 0) {

        alert("Adicione algum prato antes de finalizar!");

    } else {

        alert("Pedido realizado com sucesso! Obrigado pela preferência.");

        pedidos = [];

        mostrarPedidos();
    }
}
