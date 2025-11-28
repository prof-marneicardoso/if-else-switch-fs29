
// 8. Escreva um algoritmo que receba 4 notas.
// Calcule a média das notas e mostre na tela.
// Se a média for maior ou igual a 6, escreva
// "Aprovado", senão escreva "Reprovado".
/*
// 1. Criação das Variáveis
let nota1, nota2, nota3, nota4, media;

// 2. Atribuição de valores (ENTRADA)
nota1 = Number(prompt("Informe a Nota 1"));
nota2 = Number(prompt("Informe a Nota 2"));
nota3 = Number(prompt("Informe a Nota 3"));
nota4 = Number(prompt("Informe a Nota 4"));

// 3. Cálculos e validações (PROCESSAMENTO)
media = (nota1 + nota2 + nota3 + nota4) / 4;

// 4. Mostrar o resultado (SAÍDA)
console.log("A média das notas é: ", media.toFixed(1));

// Parte 2
if (media >= 6) {
    console.log("Aprovado");
    
} else {
    console.log("Reprovado");
}
*/

// Escreva um algoritmo onde a pessoa informa sua
// idade e mostra a sua categoria.
// - Entre 0 e 11 anos == Criança
// - Entre 12 e 17 anos == Adolescente
// - Entre 18 e 59 anos == Adulto
// - Acima de 60 anos == Idoso

// 1. Criação das Variáveis e Atribuição de valores (ENTRADA)
const idade = prompt("Informe a sua idade");

/*
// 3. Cálculos e validações (PROCESSAMENTO)
if (idade <= 11) {
    // 4. Mostrar o resultado (SAÍDA)
    console.log("Criança");
    
} else if (idade <= 17) {
    console.log("Adolescente");
    
} else if (idade <= 59) {
    console.log("Adulto");
    
} else {
    console.log("Idoso");
}
*/

// Versão 2 (com validações)
if (isNaN(idade)) {
    console.log("Informe apenas números");
    
} else if (idade == "" || idade == null) {
    console.log("informe uma idade");
    
} else if (idade < 0 || idade > 120) {
    console.log("Não minta!");

} else if (idade <= 11) {
    console.log("Criança");
    
} else if (idade <= 17) {
    console.log("Adolescente");
    
} else if (idade <= 59) {
    console.log("Adulto");
    
} else {
    console.log("Idoso");
}
