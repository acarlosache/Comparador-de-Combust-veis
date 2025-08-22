function calcular() {
      const etanol = parseFloat(document.getElementById('etanol').value);
      const gasolina = parseFloat(document.getElementById('gasolina').value);
      const resultadoEl = document.getElementById('resultado');

      if (isNaN(etanol) || isNaN(gasolina) || etanol <= 0 || gasolina <= 0) {
        resultadoEl.textContent = 'Por favor, insira valores válidos para os preços.';
        resultadoEl.style.color = '#dc3545'; // vermelho
        return;
      }

      const proporcao = etanol / gasolina;

      if (proporcao <= 0.7) {
        resultadoEl.textContent = `Etanol é mais vantajoso! (${(proporcao * 100).toFixed(1)}% do preço da gasolina).`;
        resultadoEl.style.color = '#28a745'; // verde
      } else {
        resultadoEl.textContent = `Gasolina é mais vantajosa! (${(proporcao * 100).toFixed(1)}% do preço da gasolina).`;
        resultadoEl.style.color = '#007bff'; // azul
      }
    }