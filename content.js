// Remove modal existente (evita duplicar)
function removeExistingModal() {
  const el = document.getElementById("ai-helper-modal");
  if (el) el.remove();
}

// Formata a resposta da IA em blocos legíveis
function formatAnswer(text) {
  if (!text || text.trim() === "") {
    return `<div class="ai-answer-section"><div class="ai-answer-value">Nenhuma resposta recebida.</div></div>`;
  }

  // Se a IA retornar a frase de incerteza padrão
  if (text.includes("Não é possível responder com segurança")) {
    return `<div class="ai-answer-section"><div class="ai-answer-value">${text}</div></div>`;
  }

  // Captura Resposta e Explicação baseando-se no novo prompt
  const respostaMatch = text.match(
    /Resposta:\s*([\s\S]*?)(?=\n\s*Explicação:|$)/i
  );
  const explicacaoMatch = text.match(/Explicação:\s*([\s\S]*)$/i);

  const resposta = respostaMatch ? respostaMatch[1].trim() : text.trim();
  const explicacao = explicacaoMatch ? explicacaoMatch[1].trim() : null;

  // Se não conseguiu dar match no formato "Resposta:", apenas mostra o texto bruto
  if (!respostaMatch && !explicacaoMatch) {
    return `<div class="ai-answer-section"><div class="ai-answer-value">${text}</div></div>`;
  }

  const copyIcon = `
    <svg class="ai-copy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
  `;

  return `
    <div class="ai-answer-section">
      <div class="ai-answer-header">
        <div class="ai-answer-title">✅ Resposta</div>
        <button class="ai-copy-btn" data-copy="${encodeURIComponent(
          resposta
        )}" title="Copiar resposta">
          ${copyIcon}
        </button>
      </div>
      <div class="ai-answer-value">${resposta}</div>

      ${
        explicacao
          ? `
        <div class="ai-answer-header">
          <div class="ai-answer-title">📘 Explicação</div>
          <button class="ai-copy-btn" data-copy="${encodeURIComponent(
            explicacao
          )}" title="Copiar explicação">
            ${copyIcon}
          </button>
        </div>
        <div class="ai-answer-explanation">${explicacao}</div>
      `
          : ""
      }
    </div>
  `;
}

// Listener principal
chrome.runtime.onMessage.addListener((request) => {
  if (request.type !== "SHOW_MODAL") return;

  removeExistingModal();

  const modal = document.createElement("div");
  modal.id = "ai-helper-modal";

  modal.innerHTML = `
    <div id="ai-helper-card">
      <div id="ai-helper-header">
        <span>🤖 Resolver com IA</span>
        <button id="ai-helper-close">✕</button>
      </div>

      <div id="ai-helper-body">
        ${formatAnswer(request.answer)}
      </div>

      <div id="ai-helper-footer">
        <span>Desenvolvido por</span>
        <a href="https://www.linkedin.com/in/staeledson/" target="_blank" class="ai-footer-link">
          <svg class="ai-footer-icon" xmlns="http://www.w3.org/2000/svg" viewBox="3 3 18 18" fill="currentColor">
            <path d="M4.00098 3H20.001C20.5533 3 21.001 3.44772 21.001 4V20C21.001 20.5523 20.5533 21 20.001 21H4.00098C3.44869 21 3.00098 20.5523 3.00098 20V4C3.00098 3.44772 3.44869 3 4.00098 3ZM5.00098 5V19H19.001V5H5.00098ZM7.50098 9C6.67255 9 6.00098 8.32843 6.00098 7.5C6.00098 6.67157 6.67255 6 7.50098 6C8.3294 6 9.00098 6.67157 9.00098 7.5C9.00098 8.32843 8.3294 9 7.50098 9ZM6.50098 10H8.50098V17.5H6.50098V10ZM12.001 10.4295C12.5854 9.86534 13.2665 9.5 14.001 9.5C16.072 9.5 17.501 11.1789 17.501 13.25V17.5H15.501V13.25C15.501 12.2835 14.7175 11.5 13.751 11.5C12.7845 11.5 12.001 12.2835 12.001 13.25V17.5H10.001V10H12.001V10.4295Z"></path>
          </svg>
          <span>Stael Edson</span>
        </a>
      </div>
  `;

  document.body.appendChild(modal);

  document.getElementById("ai-helper-close").onclick = () => {
    modal.remove();
  };

  // Lógica de copiar
  modal.querySelectorAll(".ai-copy-btn").forEach((btn) => {
    btn.onclick = () => {
      const text = decodeURIComponent(btn.getAttribute("data-copy"));
      navigator.clipboard.writeText(text).then(() => {
        const originalHtml = btn.innerHTML;
        btn.innerHTML = `
          <svg class="ai-copy-icon success" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        `;
        setTimeout(() => {
          btn.innerHTML = originalHtml;
        }, 2000);
      });
    };
  });
});
