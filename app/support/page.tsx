import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_CONTACT_EMAIL } from "@/components/legal-content";
import { SupportContent } from "./SupportContent";

export interface FAQItem {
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

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Support — FUEL",
    description:
      "Get help with the FUEL app. Contact the FUEL team at info@fuel-us.com or find answers to common questions about the app.",
    openGraph: {
      title: "Support — FUEL",
      description:
        "Contact the FUEL team at info@fuel-us.com. Find answers to common questions about the FUEL app.",
      type: "website",
      url: "https://fuel-us.com/support",
    },
  };
}

export default function SupportPage() {
  return (
    <main id="support" className="flex-1 bg-background text-foreground">
      <article className="max-w-2xl mx-auto px-6 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-24">
        <header className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-2">
            Support — FUEL
          </h1>
          <p className="text-sm text-muted-foreground">Get help with the FUEL app.</p>
        </header>

        <SupportContent faqs={FAQS} />

        <div className="mt-14 p-8 rounded-lg border border-fuel-beige-border bg-fuel-beige-background">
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
        </div>

        <nav className="mt-14">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground hover:underline transition-colors"
          >
            ← Return to homepage
          </Link>
        </nav>
      </article>
    </main>
  );
}
