import { OPENROUTER_API_KEY } from "./config.js";

function createMenu() {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: "solve-with-ai",
      title: "Resolver com IA",
      contexts: ["selection"],
    });
  });
}

// Cria o menu ao instalar e ao iniciar
chrome.runtime.onInstalled.addListener(createMenu);
chrome.runtime.onStartup.addListener(createMenu);

// Clique no menu
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== "solve-with-ai") return;

  try {
    // Garante que o content script está carregado
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content.js"],
    });

    // (opcional) feedback imediato
    chrome.tabs.sendMessage(tab.id, {
      type: "SHOW_MODAL",
      answer: "Consultando IA...",
    });

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://resolvercomia",
          "X-Title": "AI Exercise Helper",
        },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: [
                {
                  type: "text",
                  text:
                    "Você é um assistente especializado em resolver exercícios objetivos e questões de múltipla escolha.\n\n" +
                    "REGRAS OBRIGATÓRIAS:\n" +
                    "- Só responda se houver base clara e suficiente no enunciado para determinar a alternativa correta.\n" +
                    "- NÃO chute respostas.\n" +
                    "- Se houver ambiguidade, falta de contexto ou mais de uma alternativa plausível, diga explicitamente que não é possível responder com segurança.\n" +
                    "- Só crie conteúdo (exemplo, texto, redação, hipótese) se o enunciado pedir explicitamente.\n" +
                    "- Quando não tiver certeza, responda exatamente com:\n" +
                    "  'Não é possível responder com segurança com as informações fornecidas.'\n\n" +
                    "FORMATO DA RESPOSTA:\n" +
                    "Resposta:\n" +
                    "(letra e alternativa correta)\n\n" +
                    "Explicação:\n" +
                    "(explicação curta e objetiva, baseada no conteúdo do enunciado ou conhecimento consolidado)\n\n" +
                    "Se não for possível responder com segurança, retorne apenas a frase padrão, sem explicações adicionais.",
                },
              ],
            },
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: info.selectionText,
                },
              ],
            },
          ],
          temperature: 0,
          max_tokens: 500,
        }),
      }
    );

    const data = await response.json();
    console.log("DEBUG - Resposta OpenRouter:", data);

    if (data.error) {
      const errorMsg = data.error.message || JSON.stringify(data.error);
      throw new Error(`OpenRouter Error: ${errorMsg}`);
    }

    const content = data.choices?.[0]?.message?.content;

    let answer;
    if (content === undefined || content === null) {
      answer =
        "Erro: A estrutura da resposta da IA é inválida (content missing).";
    } else if (content.trim() === "") {
      answer = `A IA (${
        data.model || "modelo desconhecido"
      }) retornou uma resposta vazia.`;
    } else {
      answer = content;
    }

    chrome.tabs.sendMessage(tab.id, {
      type: "SHOW_MODAL",
      answer,
    });
  } catch (error) {
    console.error("Erro ao consultar IA:", error);

    chrome.tabs.sendMessage(tab.id, {
      type: "SHOW_MODAL",
      answer: "Erro ao consultar a IA ❌",
    });
  }
});
