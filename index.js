// Função simples para calcular o nível do jogador
function calcularNivel(vitorias, derrotas) {

    // Calcula o saldo de vitórias
    let saldoVitorias = vitorias - derrotas;

    // Variável para guardar o nível
    let nivel = "";

    // Verifica o nível com base nas vitórias
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }

    // Mostra o resultado
    console.log(
        "O Herói tem de saldo de " + saldoVitorias + " está no nível de " + nivel
    );
}

// Valores de exemplo
let vitorias = 56;
let derrotas = 5;

// Chamada da função
calcularNivel(vitorias, derrotas);