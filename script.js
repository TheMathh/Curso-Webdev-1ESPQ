//Operadores de Comparação

// let a = 5, b = 10;

// console.log(a == b);   // false (igualdade)
// console.log(a === b);  // false (igualdade estrita)
// console.log(a != b);   // true (diferente)
// console.log(a !== b);  // true (diferente estrito)
// console.log(a < b);    // true (menor que)
// console.log(a > b);    // false (maior que)
// console.log(a <= b);   // true (menor ou igual)
// console.log(a >= b);   // false (maior ou igual)

// let idade = 25;
// let temCarteira = false;

// // AND (&&) - ambas condições devem ser verdadeiras
// if (idade >= 18 && temCarteira) {
//   console.log("Pode dirigir");
// }

// // OR (||) - pelo menos uma condição deve ser verdadeira
// if (idade < 18 || !temCarteira) {
//   console.log("Não pode dirigir");
// }

// // NOT (!) - inverte o valor booleano
// if (!temCarteira) {
//   console.log("Precisa de carteira");
// }

// let tarefaConcluida = true;

// if (tarefaConcluida) {
//   console.log("A tarefa está concluída!");
// }

// let prioridade = 4; // 1: baixa, 2: média, 3: alta

// if (prioridade === 3) {
//   console.log("Prioridade Alta");
// } 

// else if (prioridade === 4) {
//     console.log("Prioridade Altíssima")
// }

// else if (prioridade === 2) {
//     console.log("Prioridade Média")
// }

// else if (prioridade === 1) {
//     console.log("Prioridade Baixa")
// }

// else {
//   console.log("Prioridade desconhecida");
// }

//Esse encademento acima, independente de onde parar a condicional ele processará todas as condições. Então ocupa mais memória, entao em casos com muitos else if é mais correto utilizar um switch case.

// let diaSemana = new Date().getDay(); 

// switch (diaSemana) {
//   case 0:
//     console.log("Domingo");
//     break;
//   case 1:
//     console.log("Segunda-feira");
//     break;
//   case 1:
//     console.log("Segunda-feira");
//     break;
//   case 1:
//     console.log("Segunda-feira");
//     break;
//   case 1:
//     console.log("Segunda-feira");
//     break;
//   case 1:
//     console.log("Segunda-feira");
//     break;
//   case 1:
//     console.log("Segunda-feira");
//     break;
  
//   default:
//     console.log("Dia inválido");
//     break;
// }


//Se usa bastante o for por ser muito configurável, personalizável, mas nao se usa quando nao se sabe o fim do loop, o destino do loop.

// for(let i = 0; i <= 5; i++){
//     console.log("Contagem", i);
// }


//No while da pra se usar quando nao souber o fim do loop. Depende de uma variável externa e depende de um incremento pois senao ele nunca para.
// let i = 0

// while (i < 5){
//     console.log("Contagem", i);
//     i++
// }

// let numero = 0;
// do {
//   console.log("Número é:", numero);
//   numero++;
// } while (numero < 5);

//Exercício 1

// let nivelAcesso = 2;

// if (nivelAcesso === 3) {
//   console.log("Acesso Total");
// } else if (nivelAcesso === 2) {
//   console.log("Acesso Parcial");
// } else {
//   console.log("Acesso Negado");
// }

//Exercício 2

// let nota = 5;

// switch (nota) {
//   case 10:
//     console.log("Nota Máxima");
//     break;
//   case 9:
//   case 8:
//     console.log("Muito Bom");
//     break;
//   case 7:
//   case 6:
//     console.log("Bom");
//     break;
//   case 5:
//     console.log("Regular");
//     break;
//   default:
//     console.log("Nota insuficiente");
// }

//Exercício 3

for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log("Contagem", i);
  }
}