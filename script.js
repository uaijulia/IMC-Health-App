function calcularIMC() {
  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);
  let resultado = document.getElementById("resultado");

  if (!peso || !altura || altura == 0) {
    resultado.classList.remove("resultado-normal", "resultado-alerta", "resultado-atencao");
    resultado.classList.add("resultado-atencao");

    resultado.innerText = "Preencha os campos corretamente";
    return;
  }

  let imc = peso / (altura * altura);
  let classificacao = "";
  let mensagemExtra = "";

  resultado.classList.remove("resultado-normal", "resultado-alerta", "resultado-atencao");

  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
    mensagemExtra = "Busque a orientação de um profissional de saúde.";
    resultado.classList.add("resultado-atencao");

  } else if (imc < 25) {
    classificacao = "Peso normal";
    mensagemExtra = "Parabéns! Você está dentro da faixa considerada saudável 👏";
    resultado.classList.add("resultado-normal");

  } else if (imc < 30) {
    classificacao = "Sobrepeso";
    mensagemExtra = "Fique atento(a)! Busque a orientação de um profisional de saúde.";
    resultado.classList.add("resultado-atencao");

  } else {
    classificacao = "Obesidade";
    mensagemExtra = "Busque acompanhamento médico ou nutricional.";
    resultado.classList.add("resultado-alerta");
  }

  resultado.innerHTML = `
    <span class="imc-valor">IMC: ${imc.toFixed(2)} (${classificacao})</span>
    <span class="imc-msg">${mensagemExtra}</span>
  `;
}