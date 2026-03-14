/* leia o nome e nota e o sexo de n alunos informe ao final a média de todos os alunos e a quantidade de pessoas de sexo masculino
defina uma saída para o programa (condição while) */

let nome, sexo;
let nota, soma = 0, total = 0,masc = 0, media;
nome = prompt('Informe o nome');
while (nome != 'sair'){
    nota = parseFloat(prompt('Imforme a nota'));
    total ++;
    soma += nota;
    sexo = prompt('Informe o sexo <f/m>');
    if (sexo == 'm') { masc ++; }
    nome = prompt('Informe o nome');
}
media = soma / total;
document.write('A média das notas é: '+ media + '<br>');
document.write('A quantidade de homens é: '+ masc);