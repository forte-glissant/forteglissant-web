import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { SiteContent } from "@/content";
import { cachedContent, fetchContent } from "@/lib/wp";

const Ctx = createContext<SiteContent>(cachedContent());

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(cachedContent);
  useEffect(() => {
    const ac = new AbortController();
    fetchContent(ac.signal).then((c) => c && setContent(c));
    return () => ac.abort();
  }, []);
  return <Ctx.Provider value={content}>{children}</Ctx.Provider>;
}

export const useContent = () => useContext(Ctx);
