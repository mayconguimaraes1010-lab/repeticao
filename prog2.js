/* ler o nome de uma pessoa e a idade de n pessoas quando o nome for igual a fim, sair do programa e informar a soma das idades */

let idade, soma = 0;
let nome = prompt('Informe o nome');
while ( nome != 'fim'){
    idade = parseInt(prompt('Informe a idade'));
    soma += idade;
    nome = prompt('Informe o nome');
}
document.write('A soma das idades é: ' + soma);