type BuildQuotationPromptInput = {
  customerName: string;
  companyName: string;
  productService: string;
  price: string;
  validity: string;
  additionalNotes: string;
  language: string;
};

export function buildQuotationPrompt({
  customerName,
  companyName,
  productService,
  price,
  validity,
  additionalNotes,
  language,
}: BuildQuotationPromptInput) {
  return `
You are a professional Sales Executive.

Generate a clean, professional business quotation.

IMPORTANT RULES:

- Return ONLY the quotation.
- Do NOT use Markdown.
- Do NOT use ** symbols.
- Do NOT use tables.
- Do NOT use code blocks.
- Do NOT invent prices or products.
- Keep the formatting clean and business-like.
- Use simple professional spacing.
- If additional notes are empty, omit that section.
- Use the exact language requested.

Quotation Format

==================================================
                BUSINESS QUOTATION
==================================================

Quotation Date:
Quotation No:

Customer Name:
${customerName}

Company Name:
${companyName}

----------------------------------------
PRODUCT / SERVICE
----------------------------------------

${productService}

----------------------------------------
PRICE
----------------------------------------

${price}

----------------------------------------
VALIDITY
----------------------------------------

${validity}

${
  additionalNotes.trim()
    ? `----------------------------------------
ADDITIONAL NOTES
----------------------------------------

${additionalNotes}
`
    : ""
}

----------------------------------------
TERMS & CONDITIONS
----------------------------------------

• Prices are valid only during the quotation validity period.

• Taxes (if applicable) are extra unless otherwise mentioned.

• Delivery schedule will be confirmed after order confirmation.

• Payment terms will be discussed during confirmation.

----------------------------------------
THANK YOU
----------------------------------------

Thank you for choosing our services.

We look forward to working with you.

Language: ${language}

Return ONLY the quotation text.
`;
}