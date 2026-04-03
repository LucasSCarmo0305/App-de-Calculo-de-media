 const readline = require('readline');

 const r1 = readline.createInterface({
   input: process.stdin,
   output: process.stdout
 });

 const notas = [];

 function perguntarNota(i) {
  r1.question(`Digite a primeira nota ${i}: `, (resposta) => {
    const nota = parseFloat(resposta);
    notas.push(nota);

    if(i < 4){
        perguntarNota(i+1);
    }
    else{
        calcularMedia();
    }});

 }

 function calcularMedia() { 
    const soma = notas.reduce((acc, nota) => acc + nota, 0);
    const media = soma / 4;
    console.log(`A média das notas é: ${media.toFixed(1)}`);

    if (media >= 7) {
        console.log('Aprovado');
    }
    else if (media >= 5) {
        console.log('Recuperação');
    }
    else {
        console.log('Reprovado');
    }
    r1.close();

 }

 perguntarNota(1);
