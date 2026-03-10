const TAXA_MULTA = 0.10;
const TOKEN_MIN = 1000;
const TOKEN_MAX = 9999;



function formatarNomeCliente(nomeCompleto) {
  const partesNome = nomeCompleto.trim().toLowerCase().split(" ");

  const primeiroNome = capitalizar(partesNome[0]);
  const ultimoNome = capitalizar(partesNome[partesNome.length - 1]);

  return `${primeiroNome} ${ultimoNome}`;
}


function capitalizar(palavra) {
  return palavra.charAt(0).toUpperCase() + palavra.slice(1);
}


function converterValorTransacao(valorString) {
  const valorFormatado = valorString.replace(",", ".");
  return parseFloat(valorFormatado);
}


function gerarTokenSeguranca() {
  const numeroAleatorio =
    Math.floor(Math.random() * (TOKEN_MAX - TOKEN_MIN + 1)) + TOKEN_MIN;

  const anoAtual = new Date().getFullYear().toString().slice(-2);

  return `ID-${numeroAleatorio}-${anoAtual}`;
}


function estaVencido(dataVencimento) {
  const hoje = new Date();
  const vencimento = new Date(dataVencimento);

  return hoje > vencimento;
}


function calcularValorComMulta(valor) {
  const valorComMulta = valor * (1 + TAXA_MULTA);
  return Math.ceil(valorComMulta);
}



function processarTransacao(cliente, valorTransacao, dataVencimento) {

  const clienteFormatado = formatarNomeCliente(cliente);

  const valorConvertido = converterValorTransacao(valorTransacao);

  const valorFinal = estaVencido(dataVencimento)
    ? calcularValorComMulta(valorConvertido)
    : valorConvertido;

  const tokenSeguranca = gerarTokenSeguranca();

  return {
    cliente: clienteFormatado,
    valor: valorFinal,
    token: tokenSeguranca
  };
}


const cliente = " josé ramiro da silva ";
const valorTransacao = "1550,45";
const dataVencimento = "2026-05-10";

const resultado = processarTransacao(cliente, valorTransacao, dataVencimento);

console.log(resultado);