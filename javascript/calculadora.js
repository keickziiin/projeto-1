document.addEventListener('DOMContentLoaded',() =>{
calculadora.addEventListener('submit', function(event){
    event.preventDefault(); 

// capturar os valores a serem calculados
const valor1S = document.querySelector('#numeroUm').value;
const valor2S = document.querySelector('#numeroDois').value;
const operacao = document.querySelector('#operacao').value;


// 1S 2S: o S representa string
// problrma encontrado: esses valores estao em string

const valor1N = parseInt(valor1S);
const valor2N = parseInt(valor2S);
//const valor2N = parseInt(valor2S)
// transformando as stings em numero inteiro

let resultado;
// declaraçao de variavel 

switch (operacao) {
    case 'somar':
        resultado = valor1N + valor2N;
        break;

    case 'subtrair':
        resultado = valor1N - valor2N;
        break;

    case 'multipli':
        resultado = valor1N * valor2N;
        break;

    case 'dividir':
        resultado = valor1N / valor2N;
        break;
    default:
        resultado = 'operaçao invalida'

}

document.querySelector('#resultado').textContent = resultado;








 });
});


// erro cometido: transformei a constante em numero, porem ate as letras estao em number 