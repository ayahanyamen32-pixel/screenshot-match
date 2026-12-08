import { createContext, useContext } from "react";
export type Language = "en" | "ar";
export const LanguageContext = createContext<Language>("en");
export function useText() {
  const lang = useContext(LanguageContext);
  return (en: string, ar: string) => (lang === "ar" ? ar : en);
}
export const number = (value: number) => new Intl.NumberFormat("en-US").format(value);
export function scrollTo(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
}
