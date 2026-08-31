document.addEventListener('DOMContentLoaded', () => {
  // Inicializa los iconos de Lucide
  lucide.createIcons();

  // Elementos del DOM
  const analyzeBtn = document.getElementById('btnAnalyze');
  const inputTextArea = document.getElementById('inputText');
  const resultBox = document.getElementById('resultBox');
  const labelResult = document.getElementById('labelResult');
  const probBar = document.getElementById('probBar');

  const positiveTokens = [
    'bien', 'excelente', 'maravilla', 'bueno', 'genial',
    'rapido', 'rápido', 'superó', 'precisión', 'optimo', 'óptimo', 'eficiente'
  ];

  // Controlador de Inferencia / Análisis
  analyzeBtn.addEventListener('click', () => {
    const text = inputTextArea.value.trim().toLowerCase();

    if (!text) {
      alert('Por favor, ingresa un fragmento de texto para ejecutar la inferencia.');
      return;
    }

    // Evaluación del texto
    const isPositive = positiveTokens.some(token => text.includes(token));
    resultBox.classList.remove('is-hidden');

    if (isPositive) {
      labelResult.textContent = 'Positivo (97.4%)';
      labelResult.className = 'result-status status-positive';
      probBar.style.backgroundColor = 'var(--success)';
      probBar.style.width = '97.4%';
    } else {
      labelResult.textContent = 'Neutro / Indeterminado (62.1%)';
      labelResult.className = 'result-status status-neutral';
      probBar.style.backgroundColor = 'var(--warning)';
      probBar.style.width = '62.1%';
    }
  });
});