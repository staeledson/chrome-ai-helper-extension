# AI Exercise Helper 🤖

Uma extensão para Google Chrome desenvolvida para auxiliar na resolução de exercícios objetivos e questões de múltipla escolha utilizando Inteligência Artificial via OpenRouter.

## 🚀 Funcionalidades

- **Resolução de Questões**: Identifica alternativas corretas em questões de múltipla escolha.
- **Explicações Detalhadas**: Fornece uma breve justificativa para a resposta escolhida.
- **Interface Moderna**: Modal elegante com suporte a Dark Mode e animações suaves.
- **Cópia Rápida**: Botões dedicados para copiar a resposta ou a explicação com um clique.
- **Segurança**: Opção de utilizar diversos modelos (padrão: `gpt-4o-mini`) com tratamento de erros robusto.

## 🛠️ Tecnologias

- JavaScript (Manifest V3)
- CSS Vanilla
- [OpenRouter API](https://openrouter.ai/)

## 📦 Instalação

Como a extensão ainda não está na Chrome Web Store, você deve instalá-la manualmente:

1. Faça o download ou clone este repositório.
2. Abra o Chrome e acesse `chrome://extensions/`.
3. Ative o **Modo do desenvolvedor** (canto superior direito).
4. Clique em **Carregar sem compactação** e selecione a pasta deste projeto.

## ⚙️ Configuração (Obrigatório)

Para que a extensão funcione, você precisa configurar sua chave da API do OpenRouter:

1. Na raiz do projeto, você encontrará um arquivo chamado `config.example.js`.
2. Renomeie este arquivo para `config.js`.
3. Abra o `config.js` e substitua `"YOUR_API_KEY_HERE"` pela sua chave gerada no [OpenRouter](https://openrouter.ai/keys).

```javascript
// config.js
export const OPENROUTER_API_KEY = "sua_chave_aqui";
```

> [!IMPORTANT]
> O arquivo `config.js` está no `.gitignore` e não deve ser enviado para repositórios públicos para manter sua chave segura.

## 📝 Como Usar

1. Navegue até qualquer página que contenha um exercício ou questão.
2. Selecione o texto da questão (incluindo as alternativas).
3. Clique com o botão direito sobre a seleção.
4. Selecione a opção **🤖 Resolver com IA**.
5. Aguarde o modal aparecer com a resposta e explicação.

## 👤 Autor

Desenvolvido por **Stael Edson**.

- [LinkedIn](https://www.linkedin.com/in/staeledson/)

---

Se este projeto foi útil para você, considere deixar uma ⭐ no repositório!
