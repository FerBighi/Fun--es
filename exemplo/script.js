let nomeSujo = "   mariafernanda bighi   ";

const formatarNomeParaExibicao = (nomeSujo) => {
    const nomeLimpo = nomeSujo.trim().toLowerCase();
    console.log(`Nome limpo: ${nomeLimpo}`);

    const partes = nomeLimpo.split(" ");

    // Pega o primeiro e o último nome com elegância
    const primeiroNome = partes[0];
    const ultimoNome = partes[partes.length - 1];
    console.log(`Primeiro nome: ${primeiroNome}, Último nome: ${ultimoNome}`);

    return `${primeiroNome} ${ultimoNome}`.toUpperCase();

};

console.log(`Nome formatado para exibição: ${formatarNomeParaExibicao(nomeSujo)}`);

const agora = new Date(); // Data e hora exata do sistema
console.log(agora.getFullYear()); // 2024
console.log(agora.getMonth()); // 2 (Se for Março, retorna 2!)
console.log(agora.getDate()); // 15 (Dia do mês)
console.log(agora.getDay()); // 5 (Dia da semana: 0=Dom, 1=Seg...)

const dataEvento = new Date("2024-12-25T10:00:00");
// Formato Brasileiro: 25/12/2024
console.log(dataEvento.toLocaleDateString('pt-BR'));
// Formato Completo: sexta-feira, 25 de dezembro de 2024
console.log(dataEvento.toLocaleDateString('pt-BR', { dateStyle: "full" }));

const dataHoje = new Date();
const dataVencimento = new Date("2024-03-25");
// A diferença em milissegundos
const diferencaEmMS = dataVencimento - dataHoje;
// Converter milissegundos para dias: (1000ms * 60s * 60m * 24h)
const diferencaEmDias = Math.ceil(diferencaEmMS / (1000 * 60 * 60 * 24));
if (diferencaEmDias < 0) {
    console.log(`Boleto vencido há ${Math.abs(diferencaEmDias)} dias!`);
} else {
    console.log(`Faltam ${diferencaEmDias} dias para o vencimento.`);
}