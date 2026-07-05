"use client";

import { useState, useTransition } from "react";

import { generateQuotation } from "@/actions/skills/generateQuotation";

import AIField from "@/components/ai/AIField";
import AITextarea from "@/components/ai/AITextarea";
import AISubmitButton from "@/components/ai/AISubmitButton";
import AIResponse from "@/components/ai/AIResponse";

import LanguageSelector from "../email/LanguageSelector";

type Props = {
  model: string;
};

export default function QuotationForm({
  model,
}: Props) {
  const [customerName, setCustomerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [productService, setProductService] = useState("");
  const [price, setPrice] = useState("");
  const [validity, setValidity] = useState("30 Days");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [language, setLanguage] = useState("English");

  const [quotation, setQuotation] = useState("");

  const [isPending, startTransition] = useTransition();

  function handleGenerate() {
    if (
      !customerName ||
      !companyName ||
      !productService ||
      !price
    ) {
      alert("Please fill all required fields.");
      return;
    }

    startTransition(async () => {
      try {
        const result = await generateQuotation({
          model,
          customerName,
          companyName,
          productService,
          price,
          validity,
          additionalNotes,
          language,
        });

        setQuotation(result);
      } catch (error) {
        console.error(error);
        alert("Failed to generate quotation.");
      }
    });
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border bg-white p-8 shadow-sm space-y-6">

        <AIField
          label="Customer Name"
          placeholder="John Smith"
          value={customerName}
          onChange={setCustomerName}
        />

        <AIField
          label="Company Name"
          placeholder="ABC Technologies"
          value={companyName}
          onChange={setCompanyName}
        />

        <AIField
          label="Product / Service"
          placeholder="AI Automation Platform"
          value={productService}
          onChange={setProductService}
        />

        <AIField
          label="Price"
          placeholder="₹45,000"
          value={price}
          onChange={setPrice}
        />

        <AIField
          label="Validity"
          placeholder="30 Days"
          value={validity}
          onChange={setValidity}
        />

        <AITextarea
          label="Additional Notes"
          placeholder="Installation included, Training included..."
          value={additionalNotes}
          onChange={setAdditionalNotes}
          rows={4}
        />

        <LanguageSelector
          value={language}
          onChange={setLanguage}
        />

        <AISubmitButton
          loading={isPending}
          onClick={handleGenerate}
        >
          Generate Quotation
        </AISubmitButton>

      </div>

      <AIResponse
        title="Generated Quotation"
        content={quotation}
      />
    </div>
  );
}