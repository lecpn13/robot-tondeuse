"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  reponse: string;
}

interface FAQProps {
  items: FAQItem[];
}

export default function FAQ({ items }: FAQProps) {
  const [ouvert, setOuvert] = useState<number | null>(null);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.reponse,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="space-y-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-200 bg-white"
          >
            <button
              onClick={() => setOuvert(ouvert === index ? null : index)}
              className="flex w-full items-center justify-between px-6 py-4 text-left"
            >
              <span className="pr-4 font-semibold text-gray-800">
                {item.question}
              </span>
              <svg
                className={`h-5 w-5 shrink-0 text-orange transition-transform ${
                  ouvert === index ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {ouvert === index && (
              <div className="border-t border-gray-200 px-6 py-4 text-gray-600 leading-relaxed">
                {item.reponse}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
