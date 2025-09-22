document.addEventListener('DOMContentLoaded', () => { // garante que o HTML carregou
  const formUm = document.querySelector('#formUm');
  const formDois = document.querySelector('#formDois');

  formUm.addEventListener('submit', function(event) {
    event.preventDefault(); // impede a pagina de recarregar ao clicar em submit

    // Captura os dados do Form 1
    const nome = document.querySelector('#nome').value;
    const email = document.querySelector('#email').value;
    const radio = document.querySelector('input[name="salvaEmail"]:checked');
    const salvarEmail = radio ? radio.value : 'user nao ecolheu'; // se a checkbox nao tiverr cm valor definido (sim ou nao) definir o valor para o txt 

    // Preenche o FormDois com os dados como texto
    document.querySelector('#nome2').textContent = nome;
    document.querySelector('#email2').textContent = email;
    document.querySelector('#salvarEmail2').textContent = salvarEmail;

    // Mostra o FormDois
    formDois.classList.add('mostrar');
  });
});
