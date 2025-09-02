function calcularValorCompra(valor, desconto) {

    const valorComDesconto = valor - (valor * (desconto / 100));
    return valorComDesconto;
}

function calcularValorDesconto(valor, desconto) {
    // apenas o valor do desconto
    const valorDesconto = valor * (desconto / 100);
    return valorDesconto;
}

module.exports = {

    calcularValorDesconto
};
