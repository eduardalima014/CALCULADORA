function adicionarValor(valor) {
    document.getElementById("display").value += valor;
}

function calcular() {
    let expressao = document.getElementById("display").value;
    try {
        let resultado = eval(expressao);  
        document.getElementById("display").value = resultado;
    } catch (error) {
        document.getElementById("display").value = "Erro";
    }
}

function limpar() {
    document.getElementById("display").value = "";
}
