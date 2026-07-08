"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/animations/magnetic-button";
import { scrollToTarget } from "@/hooks/use-lenis";
import { NAV_LINKS, CTA, SITE } from "@/constants/site";

/**
 * Fixed navigation: wordmark, three anchors, one CTA, and a hairline
 * progress bar that traces the whole journey. 64px tall, one line.
 */
export function Navigation() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="glass border-x-0 border-t-0">
        <nav
          className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 md:px-12"
          aria-label="Main"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(0);
            }}
            className="text-sm font-bold uppercase tracking-[0.14em] text-frost"
          >
            {SITE.shortName}
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(link.href);
                }}
                className="text-sm text-frost-muted transition-colors duration-200 hover:text-frost"
              >
                {link.label}
              </a>
            ))}
          </div>

          <Magnetic strength={0.25}>
            <Button size="sm" onClick={() => scrollToTarget("#book")}>
              {CTA.testDrive}
            </Button>
          </Magnetic>
        </nav>
      </div>
      {/* Journey progress */}
      <motion.div
        aria-hidden
        className="h-px origin-left bg-accent-bright"
        style={{ scaleX: progress }}
      />
    </header>
  );
}
