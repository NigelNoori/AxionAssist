"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { AiAgentDrawer } from "@/components/marketing/AiAgentDrawer";
import { ProjectQuoteModal } from "@/components/marketing/InteractiveModals";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CookieConsent } from "./CookieConsent";
import { CurrencyProvider } from "./Currency";

type MarketingActions = {
  openQuote: (service?: string) => void;
  openAi: (prompt?: string) => void;
};

const MarketingContext = createContext<MarketingActions>({ openQuote: () => {}, openAi: () => {} });
export const useMarketing = () => useContext(MarketingContext);

const DEFAULT_SERVICE = "Flagship Platform + AI Agent";

export function MarketingShell({ children }: { children: React.ReactNode }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState(DEFAULT_SERVICE);
  const [aiOpen, setAiOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);

  const openQuote = useCallback((service = DEFAULT_SERVICE) => {
    setQuoteService(service);
    setQuoteOpen(true);
  }, []);
  const openAi = useCallback((prompt?: string) => {
    if (prompt) setQueuedPrompt(prompt);
    setAiOpen(true);
  }, []);

  return (
    <MarketingContext.Provider value={{ openQuote, openAi }}>
      <CurrencyProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#00E5D1] focus:text-[#070709]"
      >
        Skip to content
      </a>
      <div className="min-h-screen relative">
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </div>
      <AiAgentDrawer
        isOpen={aiOpen}
        onOpen={() => setAiOpen(true)}
        onClose={() => setAiOpen(false)}
        queuedPrompt={queuedPrompt}
        onConsumeQueuedPrompt={() => setQueuedPrompt(null)}
        onBookCall={() => openQuote()}
      />
      <CookieConsent />
      <ProjectQuoteModal isOpen={quoteOpen} initialService={quoteService} onClose={() => setQuoteOpen(false)} />
          </CurrencyProvider>
    </MarketingContext.Provider>
  );
}
