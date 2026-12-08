import { useState } from "react";
import { ArrowRight, ArrowUpRight, RotateCcw, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { recommendedStyle } from "@/lib/planning";
import { useText } from "./language";
export const styles = [
  {
    en: "Warm Japandi",
    ar: "جاباندي دافئ",
    note: "Natural textures, soft daylight, and thoughtfully uncluttered spaces.",
    arabic: "خامات طبيعية وإضاءة ناعمة ومساحات هادئة بلا ازدحام.",
  },
  {
    en: "Modern Neo-Classic",
    ar: "نيو كلاسيك عصري",
    note: "Sculptural marble, brushed gold, and a timeless sense of occasion.",
    arabic: "رخام أنيق وذهب مطفي وتفاصيل تمنح المكان فخامة خالدة.",
  },
  {
    en: "Contemporary Minimalist",
    ar: "بساطة معاصرة",
    note: "Clean lines, matte finishes, and purposeful spaces for modern life.",
    arabic: "خطوط واضحة وتشطيبات مطفية ومساحات عملية للحياة العصرية.",
  },
] as const;
const questions = [
  {
    en: "What atmosphere feels like home?",
    ar: "أي أجواء تشعرك بالراحة؟",
    options: [
      ["Sunlit & airy", "مشرقة ومليئة بالضوء"],
      ["Moody & dramatic", "هادئة ودرامية"],
      ["Warm & earthy", "دافئة وطبيعية"],
    ],
  },
  {
    en: "Which materials speak to you?",
    ar: "ما الخامات التي تحبها؟",
    options: [
      ["Natural oak & linen", "بلوط طبيعي وكتان"],
      ["Marble & brushed gold", "رخام وذهب مطفي"],
      ["Raw concrete & matte black", "خرسانة خام وأسود مطفي"],
    ],
  },
  {
    en: "How do you enjoy your home most?",
    ar: "كيف تقضي وقتك في المنزل؟",
    options: [
      ["Hosting family", "استضافة العائلة"],
      ["A calm retreat", "ملاذ هادئ"],
      ["Work-from-home studio", "استوديو للعمل من المنزل"],
    ],
  },
];
export function Quiz({ onApply }: { onApply: (style: number) => void }) {
  const t = useText();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const result = styles[recommendedStyle(answers)] ?? styles[0];
  const q = questions[step];
  return (
    <section id="quiz" className="section">
      <div className="container quiz-layout">
        <div>
          <div className="eyebrow">{t("A SPACE THAT FEELS LIKE YOU", "مساحة تشبهك")}</div>
          <h2>
            {t("Your home.", "منزلك.")}
            <br />
            <em>{t("Your kind of beautiful.", "جمالك الخاص.")}</em>
          </h2>
          <p className="mt-6 max-w-sm text-xs text-muted-foreground">
            {t(
              "Follow your instincts. Three small choices to find the interior style that feels most like you.",
              "اتبع إحساسك. ثلاثة اختيارات بسيطة لاكتشاف أسلوب التصميم الأقرب لشخصيتك.",
            )}
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-[10px] text-primary">
            <Sparkles className="size-4" />
            {t("A little inspiration, tailored to you.", "إلهام صغير، مصمم خصيصاً لك.")}
          </span>
        </div>
        <div className="border-s border-border ps-0 md:ps-10">
          {step < 3 && q ? (
            <>
              <div className="mb-6 flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">
                  {t("QUESTION", "السؤال")} 0{step + 1} / 03
                </span>
                <div className="flex gap-2">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className={`h-1 w-9 ${i <= step ? "bg-primary" : "bg-border"}`} />
                  ))}
                </div>
              </div>
              <h3 className="mb-6 text-3xl">{t(q.en, q.ar)}</h3>
              <div className="space-y-3">
                {q.options.map((option, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    className="quiz-option"
                    data-active={picked === i}
                    aria-pressed={picked === i}
                    onClick={() => setPicked(i)}
                  >
                    <span>{t(option[0] ?? "", option[1] ?? "")}</span>
                    {picked === i ? <Check /> : <span className="size-4 rounded-full border" />}
                  </Button>
                ))}
              </div>
              <div className="mt-6 flex justify-between">
                <Button
                  variant="ghost"
                  disabled={step === 0}
                  onClick={() => {
                    setStep(step - 1);
                    setPicked(answers[step - 1] ?? null);
                  }}
                >
                  {t("Back", "السابق")}
                </Button>
                <Button
                  disabled={picked === null}
                  onClick={() => {
                    if (picked === null) return;
                    setAnswers([...answers.slice(0, step), picked]);
                    setPicked(null);
                    setStep(step + 1);
                  }}
                >
                  {step === 2
                    ? t("Reveal my style", "اكتشف أسلوبي")
                    : t("Next question", "السؤال التالي")}
                  <ArrowRight />
                </Button>
              </div>
            </>
          ) : (
            <div>
              <div className="eyebrow">{t("YOUR STYLE MATCH", "أسلوبك المفضل")}</div>
              <h3 className="text-4xl">{t(result.en, result.ar)}</h3>
              <div className={`swatches style-${recommendedStyle(answers)} my-6`}>
                <span />
                <span />
                <span />
                <span />
              </div>
              <p className="text-xs text-muted-foreground">{t(result.note, result.arabic)}</p>
              <Button className="mt-6 w-full" onClick={() => onApply(recommendedStyle(answers))}>
                {t("Apply style to consultation", "إضافة الأسلوب للاستشارة")}
                <ArrowUpRight />
              </Button>
              <Button
                variant="ghost"
                className="mt-2 w-full text-xs"
                onClick={() => {
                  setStep(0);
                  setPicked(null);
                  setAnswers([]);
                }}
              >
                <RotateCcw />
                {t("Retake quiz", "إعادة الاختبار")}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
