"use server";

import { generateResponse } from "@/ai/services/generateResponse";
import { buildQuotationPrompt } from "@/ai/prompts/quotation";
import { ChatMessage } from "@/types/chat";

type GenerateQuotationInput = {
  model: string;
  customerName: string;
  companyName: string;
  productService: string;
  price: string;
  validity: string;
  additionalNotes: string;
  language: string;
};

export async function generateQuotation({
  model,
  customerName,
  companyName,
  productService,
  price,
  validity,
  additionalNotes,
  language,
}: GenerateQuotationInput) {
  const prompt = buildQuotationPrompt({
    customerName,
    companyName,
    productService,
    price,
    validity,
    additionalNotes,
    language,
  });

  const messages: ChatMessage[] = [
    {
      role: "user",
      content: prompt,
    },
  ];

  const quotation = await generateResponse({
    model,
    systemPrompt:
      "You are an expert business quotation writer. Generate professional quotations with proper formatting. Return only the quotation without explanations.",
    messages,
    temperature: 0.7,
  });

  return quotation;
}