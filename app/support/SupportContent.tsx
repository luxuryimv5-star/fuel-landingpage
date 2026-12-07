"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type FAQItem } from "./page";

interface SupportContentProps {
  readonly faqs: readonly FAQItem[];
}

export function SupportContent({ faqs }: SupportContentProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="faq" className="mb-10">
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 20 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.6,
          ease: "easeOut",
        }}
        className="space-y-6"
      >
        <h2
          id="faq-heading"
          className="text-xl font-semibold text-foreground mb-4"
        >
          Frequently asked questions
        </h2>
        {faqs.map((faq) => (
          <div
            key={faq.id}
            className="border-b border-border pb-4 last:border-b-0 last:pb-0"
          >
            <h3 className="text-base font-medium text-foreground mb-1">
              {faq.question}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {faq.answer}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
