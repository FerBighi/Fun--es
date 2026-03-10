const cliente = " josé ramiro da silva ";
const valorTransacao = "1550,45";
const dataVencimento = "2026-05-10";

function formatarNomeCliente(nome) {
    const nomeLimpo = nome.trim().toLowerCase();
    const partes = nomeLimpo.split(" ");

    const primeiroNome = partes[0];
    const ultimoNome = partes[partes.length - 1];

    function capitalizar(palavra) {
        return palavra.charAt(0).toUpperCase() + palavra.slice(1);
    }

    return `${capitalizar(primeiroNome)} ${capitalizar(ultimoNome)}`;
}


function converterValor(valorString) {
    const valorComPonto = valorString.replace(",", ".");
    return parseFloat(valorComPonto);
}

function gerarTokenSeguranca() {
    const numeroAleatorio = Math.floor(Math.random() * 9000) + 1000;
    const anoAtual = new Date().getFullYear().toString().slice(-2);

    return `ID-${numeroAleatorio}-${anoAtual}`;
}

function aplicarMulta(valor, dataVencimento) {
    const hoje = new Date();
    const vencimento = new Date(dataVencimento);

    if (hoje > vencimento) {
        const valorComMulta = valor * 1.10;
        return Math.ceil(valorComMulta);
    }

    return valor;
}


function processarTransacao(cliente, valor, dataVencimento) {
    const nomeFormatado = formatarNomeCliente(cliente);
    const valorConvertido = converterValor(valor);
    const valorFinal = aplicarMulta(valorConvertido, dataVencimento);
    const token = gerarTokenSeguranca();

    return {
        cliente: nomeFormatado,
        valorFinal: valorFinal,
        tokenSeguranca: token
    };
}

const resultado = processarTransacao(cliente, valorTransacao, dataVencimento);

console.log(resultado);