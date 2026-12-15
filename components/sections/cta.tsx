"use client";

import { cn } from "cn";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

interface CTAProps {
  readonly sectionId?: string;
}

export function CTA({ sectionId = "cta" }: CTAProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id={sectionId}
      className="py-20 px-6 sm:py-28 lg:py-32 scroll-mt-[80px]"
      aria-labelledby="cta-heading"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: "easeOut" }}
        className="max-w-3xl mx-auto text-center"
      >
        <motion.h2
          id="cta-heading"
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: 0.1, ease: "easeOut" }}
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-6"
        >
          Ready to save on every fill-up?
        </motion.h2>
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: 0.2, ease: "easeOut" }}
          className="flex justify-center"
        >
          <a
            href="https://apps.apple.com/app/fuel-us/id6838975977"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }))}
          >
            Download on App Store <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
