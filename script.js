function calcular() {
  const cotacaoDolar = parseFloat(document.getElementById("cotacaoDolar").value);
  const cotacaoBitcoin = parseFloat(document.getElementById("cotacaoBitcoin").value);
  const quantidadeBTC = parseFloat(document.getElementById("quantidadeBTC").value);

  if (isNaN(cotacaoDolar) || isNaN(cotacaoBitcoin) || isNaN(quantidadeBTC)) {
    document.getElementById("resultado").innerText = "⚠️ Preencha todos os campos corretamente!";
    return;
  }

  const valorBitcoinBRL = cotacaoBitcoin * cotacaoDolar;
  const carteiraBRL = quantidadeBTC * valorBitcoinBRL;

  document.getElementById("resultado").innerText = 
    "💵 Sua carteira vale: R$ " + carteiraBRL.toLocaleString("pt-BR", {minimumFractionDigits: 2});
}
