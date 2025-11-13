import { GoogleGenAI, Type } from "@google/genai";
import { Transaction } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const transactionSchema = {
    type: Type.OBJECT,
    properties: {
        type: {
            type: Type.STRING,
            description: "O tipo de transação. Deve ser 'income' (receita) ou 'expense' (despesa).",
            enum: ['income', 'expense'],
        },
        amount: {
            type: Type.NUMBER,
            description: "O valor numérico da transação.",
        },
        category: {
            type: Type.STRING,
            description: "Uma categoria relevante para a transação, ex: 'Alimentação', 'Salário', 'Transporte', 'Contas'.",
        },
        description: {
            type: Type.STRING,
            description: "Uma breve descrição da transação.",
        },
    },
    required: ["type", "amount", "category", "description"],
};

export const parseTransactionFromText = async (text: string): Promise<Partial<Transaction> | { error: string }> => {
    if (!process.env.API_KEY) {
        return { error: "A chave da API não está configurada." };
    }
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Analise o texto a seguir e extraia os detalhes da transação. A data de hoje é ${new Date().toLocaleDateString('pt-BR')}:\n\n"${text}"`,
            config: {
                 systemInstruction: "Você é um assistente para um aplicativo de finanças. Sempre responda em português do Brasil. O usuário fornecerá texto para registrar uma transação. Extraia os detalhes e formate-os de acordo com o schema JSON fornecido.",
                responseMimeType: "application/json",
                responseSchema: transactionSchema,
            },
        });

        const jsonString = response.text.trim();
        const parsedData = JSON.parse(jsonString);
        
        return {
            ...parsedData,
            date: new Date().toISOString().split('T')[0], // Add current date
        };
    } catch (error) {
        console.error("Error parsing transaction with Gemini:", error);
        return { error: "Não consegui entender isso. Você poderia tentar reformular? Por exemplo: 'Gastei 25 com café' ou 'Recebi 1000 por um projeto freelancer'." };
    }
};