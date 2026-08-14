// Pega o elemento do visor (input) uma vez, pra não ter que buscar toda hora
const visor = document.getElementById('visor');

// Adiciona um número (ou ponto) no visor
function adicionarNumero(numero) {
  visor.value += numero;
}

// Adiciona um operador (+, -, *, /, %) no visor
function adicionarOperador(operador) {
  // Evita colocar dois operadores seguidos (ex: "5++")
  const ultimoCaractere = visor.value.slice(-1);
  const operadores = ['+', '-', '*', '/', '%'];

  if (operadores.includes(ultimoCaractere)) {
    return; // não faz nada se já tem operador no final
  }

  if (visor.value === '') {
    return; // não deixa começar com operador
  }

  visor.value += operador;
}

// Limpa tudo (botão "C")
function limpar() {
  visor.value = '';
}

// Apaga o último caractere (botão "⌫")
function apagar() {
  visor.value = visor.value.slice(0, -1);
}

// Calcula o resultado (botão "=")
function calcular() {
  try {
    // eval() calcula a expressão como se fosse matemática
    // Aviso: eval() não é recomendado em projetos grandes/produção,
    // mas serve bem para praticar e entender a lógica agora.
    let resultado = eval(visor.value);

    // Arredonda casas decimais muito longas (ex: 0.1 + 0.2)
    if (!Number.isInteger(resultado)) {
      resultado = parseFloat(resultado.toFixed(4));
    }

    visor.value = resultado;
  } catch (erro) {
    visor.value = 'Erro';
  }
}

// BÔNUS: permite usar o teclado do computador também
document.addEventListener('keydown', (evento) => {
  const tecla = evento.key;

  if (!isNaN(tecla) || tecla === '.') {
    adicionarNumero(tecla);
  } else if (['+', '-', '*', '/'].includes(tecla)) {
    adicionarOperador(tecla);
  } else if (tecla === 'Enter') {
    calcular();
  } else if (tecla === 'Backspace') {
    apagar();
  } else if (tecla === 'Escape') {
    limpar();
  }
});