"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { LEGAL_CONTACT_EMAIL } from "@/components/legal-content";

interface FAQItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const FAQS: readonly FAQItem[] = [
  {
    id: "faq-download",
    question: "How do I download FUEL?",
    answer:
      "FUEL is coming soon to the App Store. Visit /coming-soon to sign up, and we'll let you know the moment it's available for download.",
  },
  {
    id: "faq-contact",
    question: "How do I contact support?",
    answer:
      "Email us at info@fuel-us.com and we'll get back to you as soon as possible.",
  },
  {
    id: "faq-legal",
    question: "Where can I find the Terms and Privacy Policy?",
    answer:
      "They're linked in the footer of every page, or you can visit /terms and /privacy directly.",
  },
  {
    id: "faq-location",
    question: "Does FUEL use my location?",
    answer:
      "Yes — with your permission, FUEL uses your location only while you're using the app to find nearby gas stations. Your location is never shared with or sold to third parties.",
  },
];

export default function SupportPage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main id="support" className="flex-1 bg-background text-foreground">
      <article className="max-w-2xl mx-auto px-6 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-24">
        <header className="mb-12">
          <motion.h1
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
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-2"
          >
            Support — FUEL
          </motion.h1>
          <p className="text-sm text-muted-foreground">
            Get help with the FUEL app.
          </p>
        </header>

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
              duration: prefersReducedMotion ? 0 : 0.5,
              delay: 0.1,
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
            {FAQS.map((faq) => (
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

        <div className="mt-14 p-8 rounded-lg border border-fuel-beige-border bg-fuel-beige-background">
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.5,
              delay: 0.2,
              ease: "easeOut",
            }}
          >
            <p className="text-sm text-muted-foreground mb-3">
              Still need help? Contact us:
            </p>
            <p className="text-base font-medium text-foreground mb-0">
              <a
                href={`mailto:${LEGAL_CONTACT_EMAIL}`}
                className="text-fuel-coral-primary font-medium hover:underline transition-colors"
              >
                {LEGAL_CONTACT_EMAIL}
              </a>
            </p>
          </motion.div>
        </div>

        <nav className="mt-14">
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.4,
              delay: 0.3,
              ease: "easeOut",
            }}
          >
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground hover:underline transition-colors"
            >
              ← Return to homepage
            </Link>
          </motion.div>
        </nav>
      </article>
    </main>
  );
}
