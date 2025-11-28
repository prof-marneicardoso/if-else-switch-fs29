// Switch Case

// Calculadora (simples)

/*
// Usuário informa os valores
const valor1 = Number(prompt("Informe o primeiro valor"));
const valor2 = Number(prompt("Informe o segundo valor"));
const operacao = prompt("Informe a Operação (+ - * /)");

switch (operacao) {
    case "+":
        console.log("Adição: " + (valor1 + valor2));
        break;
    case "-":
        console.log("Subtração: " + (valor1 - valor2));
        break;
    case "/":
        console.log("Divisão: " + (valor1 / valor2));
        break;
    case "*":
        console.log("Multiplicação: " + (valor1 * valor2));
        break;
    default: // Default é equivalente ao Else
        console.log("Informe uma Operação válida");
        break;
}
*/

// Escreva um algoritmo, utilizando Switch Case, onde o
// usuário informa um número e mostra uma das Regiões do Brasil.

/*
1. Sul
2. Sudeste
3. Centro-Oeste
4. Nordeste
5. Norte
*/

let regiao = Number(prompt(
    "1. Sul\n2. Sudeste\n3. Centro-Oeste\n4. Nordeste\n5. Norte\n\nInforme a sua Região"));

switch (regiao) {
    case 1:
        regiao = "Sul";
        break;
    case 2:
        regiao = "Sudeste";
        break;
    case 3:
        regiao = "Centro-Oeste";
        break;
    case 4:
        regiao = "Nordeste";
        break;
    case 5:
        regiao = "Norte";
        break;
    default:
        regiao = "Informe uma das Regiões";
        break;
}

console.log(regiao);
