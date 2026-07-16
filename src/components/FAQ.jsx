import { useState } from "react";

export default function FAQ() {
  const faqs = [
    {
      q: "How long does delivery take?",
      a: "Usually 3–7 working days depending on your location.",
    },
    {
      q: "Do you make custom designs?",
      a: "Yes. We can create acrylic neon posters from your own artwork or ideas.",
    },
    {
      q: "What material is used?",
      a: "Premium acrylic with high-quality LED neon lighting.",
    },
    {
      q: "Do you deliver all over Pakistan?",
      a: "Yes, nationwide delivery is available.",
    },
  ];

  const [open, setOpen] = useState(null);

  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Frequently Asked Questions
        </h2>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="mb-4 border border-zinc-800 rounded-xl overflow-hidden"
          >
            <button
              onClick={() => setOpen(open === index ? null : index)}
              className="w-full text-left p-5 bg-zinc-900 hover:bg-zinc-800 flex justify-between"
            >
              <span>{faq.q}</span>
              <span>{open === index ? "−" : "+"}</span>
            </button>

            {open === index && (
              <div className="p-5 bg-zinc-950 text-zinc-400">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}