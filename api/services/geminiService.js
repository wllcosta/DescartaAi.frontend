import { GoogleGenerativeAI } from "@google/generative-ai";

export class GeminiService {
  constructor(apiKey) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
  }

  async generate(prompt) {
    const systemPrompt = `
      Você é o "DescartAI", um assistente especialista em reciclagem.
      Responda sempre em português, de forma curta e direta.
      Sempre informe a cor da lixeira correspondente entre parênteses.
      Pergunta do usuário: "${prompt}"
    `;

    const result = await this.model.generateContent(systemPrompt);
    return result.response.text();
  }
}
