function verificarAposentadoria() {
    const idade = parseInt(document.getElementById('idade').value);
    const contribuicao = parseInt(document.getElementById('contribuicao').value);
    const resultado = document.getElementById('resultado');
  
    if (isNaN(idade) || isNaN(contribuicao)) {
      resultado.textContent = "Por favor, preencha todos os campos.";
      resultado.style.color = 'red';
      return;
    }
  
    if (idade >= 65 || contribuicao >= 30) {
      resultado.textContent = "Você pode se aposentar.";
      resultado.style.color = 'green';
    } else {
      resultado.textContent = "Você ainda não pode se aposentar.";
      resultado.style.color = 'orange';
    }
  }
  