import { GeminiService } from "./services/geminiService.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  try {
    const { prompt } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ error: "Prompt inválido" });
    }

    const gemini = new GeminiService(process.env.GEMINI_API_KEY);
    const response = await gemini.generate(prompt);

    return res.status(200).json({ response });
  } catch (error) {
    console.error("ERRO:", error);
    return res.status(500).json({ error: "Erro ao gerar resposta" });
  }
}
