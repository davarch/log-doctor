import { ChatOpenAI } from "@langchain/openai";

export const openAI = new ChatOpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    model: "gpt-4o",
    temperature: 0,
});
