import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Ruler,
  Layers3,
  Compass,
  MoveDown,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import living from "@/assets/living.asset.json";
import { LanguageContext, type Language, scrollTo } from "@/components/mimar/language";
import { Estimator, type EstimateAttachment } from "@/components/mimar/estimator";
import { Quiz } from "@/components/mimar/quiz";
import { Transformations, Portfolio } from "@/components/mimar/portfolio";
import { Consultation } from "@/components/mimar/consultation";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mimar Living | Interior Design & Turnkey Finishing in Egypt" },
      {
        name: "description",
        content:
          "Discover Mimar Living’s architectural interiors, compare before and after transformations, estimate finishing costs in EGP, and find your interior style.",
      },
      { property: "og:title", content: "Mimar Living | Spaces designed around your life" },
      {
        property: "og:description",
        content:
          "Thoughtful Egyptian interior concepts, an interactive finishing estimator, and a personalized style quiz.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  const [lang, setLang] = useState<Language>("en");
  const [menu, setMenu] = useState(false);
  const [attachment, setAttachment] = useState<EstimateAttachment | null>(null);
  const [style, setStyle] = useState<number | null>(null);
  const t = (en: string, ar: string) => (lang === "ar" ? ar : en);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const nav = [
    { id: "transformations", en: "Transformations", ar: "التحوّلات" },
    { id: "estimator", en: "Cost Estimator", ar: "تقدير التكلفة" },
    { id: "quiz", en: "Style Quiz", ar: "اختبار الأسلوب" },
    { id: "projects", en: "Projects", ar: "المشاريع" },
  ];
  const go = (id: string) => {
    setMenu(false);
    scrollTo(id);
  };
  return (
    <LanguageContext value={lang}>
      <div dir={lang === "ar" ? "rtl" : "ltr"}>
        <header className="header">
          <div className="container flex h-full items-center justify-between gap-5">
            <a
              href="#"
              className="wordmark"
              aria-label={t("Mimar Living home", "معمار ليفينج الرئيسية")}
            >
              {t("MIMAR LIVING", "معمار ليفينج")}
              <small>{t("INTERIORS · ARCHITECTURE · LIVING", "تصميم داخلي · عمارة · حياة")}</small>
            </a>
            <nav
              className="hidden items-center gap-7 lg:flex"
              aria-label={t("Main navigation", "القائمة الرئيسية")}
            >
              {nav.map((n) => (
                <a
                  className="nav-link"
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(n.id);
                  }}
                >
                  {t(n.en, n.ar)}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                className="h-8 px-1 text-[10px]"
                onClick={() => setLang(lang === "en" ? "ar" : "en")}
                aria-label={t("Switch to Arabic", "التبديل إلى الإنجليزية")}
              >
                <span className={lang === "en" ? "text-primary" : "text-muted-foreground"}>EN</span>
                <span className="text-border">/</span>
                <span className={lang === "ar" ? "text-primary" : "text-muted-foreground"}>
                  العربية
                </span>
              </Button>
              <Button
                className="hidden h-10 px-5 text-[10px] md:inline-flex"
                onClick={() => go("consultation")}
              >
                {t("Book consultation", "احجز استشارة")}
                <ArrowUpRight />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="lg:hidden"
                onClick={() => setMenu(!menu)}
                aria-label={t(
                  menu ? "Close menu" : "Open menu",
                  menu ? "إغلاق القائمة" : "فتح القائمة",
                )}
                aria-expanded={menu}
              >
                {menu ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </header>
        {menu && (
          <nav className="mobile-nav lg:hidden" aria-label={t("Mobile navigation", "قائمة الهاتف")}>
            {nav.map((n) => (
              <a
                key={n.id}
                className="block border-b py-4 text-sm"
                href={`#${n.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(n.id);
                }}
              >
                {t(n.en, n.ar)}
              </a>
            ))}
            <Button className="mt-5 w-full" onClick={() => go("consultation")}>
              {t("Book consultation", "احجز استشارة")}
              <ArrowUpRight />
            </Button>
          </nav>
        )}
        <main>
          <section className="hero">
            <img
              src={living.url}
              alt={t(
                "Sunlit Mimar Living interior with linen seating, travertine and natural oak",
                "تصميم معمار ليفينج مضاء بالشمس مع أثاث كتان وترافرتين وبلوط طبيعي",
              )}
              fetchPriority="high"
            />
            <div className="container hero-content">
              <div className="eyebrow">
                {t("CONSIDERED DESIGN. BEAUTIFULLY LIVED.", "تصميم مدروس. حياة أجمل.")}
              </div>
              <h1>
                {t("Spaces Designed", "مساحات مُصممة")}
                <br />
                {t("Around", "على مقاس")}{" "}
                <em>
                  {t("How", "أسلوب")}
                  <br />
                  {t("You Live.", "حياتك.")}
                </em>
              </h1>
              <p>
                {t(
                  "Thoughtful interiors. Seamless turnkey finishing. From the first idea to the moment you feel at home.",
                  "تصميم داخلي مدروس. تشطيب متكامل بلا تعقيد. من أول فكرة حتى اللحظة التي تشعر فيها أنك في بيتك.",
                )}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button className="h-12 px-5 text-[11px]" onClick={() => go("estimator")}>
                  {t("Calculate finishing cost", "احسب تكلفة التشطيب")}
                  <ArrowUpRight />
                </Button>
                <Button
                  variant="outline"
                  className="hero-outline h-12 px-5 text-[11px]"
                  onClick={() => go("projects")}
                >
                  {t("Explore projects", "اكتشف المشاريع")}
                  <ArrowRight />
                </Button>
              </div>
            </div>
            <div className="hero-bottom">
              <span>
                {t("NEW CAIRO · SHEIKH ZAYED · DELTA", "القاهرة الجديدة · الشيخ زايد · الدلتا")}
              </span>
              <a
                href="#transformations"
                className="flex items-center gap-2"
                onClick={(e) => {
                  e.preventDefault();
                  go("transformations");
                }}
              >
                {t("A NEW PERSPECTIVE", "منظور جديد")}
                <MoveDown className="size-3" />
              </a>
            </div>
          </section>
          <div className="intro-strip">
            <div className="container grid grid-cols-3 gap-4">
              <div className="intro-item">
                <Compass />
                <span>{t("Architecture with intention", "عمارة مدروسة")}</span>
              </div>
              <div className="intro-item justify-center">
                <Ruler />
                <span>{t("Transparent project planning", "تخطيط واضح للمشروع")}</span>
              </div>
              <div className="intro-item justify-end">
                <Layers3 />
                <span>{t("From core & shell to home", "من الطوب الأحمر إلى بيتك")}</span>
              </div>
            </div>
          </div>
          <Transformations />
          <Estimator
            onAttach={(data) => {
              setAttachment(data);
              go("consultation");
            }}
          />
          <Quiz
            onApply={(value) => {
              setStyle(value);
              go("consultation");
            }}
          />
          <Portfolio />
          <Consultation
            attachment={attachment}
            style={style}
            onClear={() => {
              setStyle(null);
              setAttachment(null);
            }}
          />
        </main>
        <footer>
          <div className="container">
            <div className="grid gap-8 md:grid-cols-[1.3fr_1fr_1fr]">
              <div>
                <a href="#" className="wordmark">
                  {t("MIMAR LIVING", "معمار ليفينج")}
                </a>
                <p className="mt-4 max-w-xs text-[11px] text-muted-foreground">
                  {t("Thoughtfully designed. Beautifully lived.", "تصميم مدروس. حياة أجمل.")}
                </p>
              </div>
              <div className="text-[10px]">
                <span className="mb-4 block text-primary">
                  {t("THE STUDIO / SAMPLE DETAILS", "الاستوديو / بيانات توضيحية")}
                </span>
                <p>
                  {t(
                    "12 South 90th Street, New Cairo, Egypt",
                    "١٢ شارع التسعين الجنوبي، القاهرة الجديدة، مصر",
                  )}
                </p>
                <p className="text-muted-foreground">
                  {t("Sat – Thu · 10 AM – 6 PM", "السبت – الخميس · ١٠ صباحاً – ٦ مساءً")}
                </p>
              </div>
              <div>
                <span className="mb-4 block text-[10px] text-primary">{t("EXPLORE", "اكتشف")}</span>
                <div className="flex flex-wrap gap-x-5 gap-y-3">
                  {nav.map((n) => (
                    <a className="nav-link" href={`#${n.id}`} key={n.id}>
                      {t(n.en, n.ar)}
                    </a>
                  ))}
                </div>
                <Button asChild variant="link" className="mt-2 px-0 text-[10px] text-secondary">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(t("Hello Mimar Living, I would like to discuss my interior project.", "مرحباً معمار ليفينج، أود مناقشة مشروع التصميم الداخلي الخاص بي."))}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle />
                    {t("Continue on WhatsApp", "متابعة عبر واتساب")}
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap justify-between gap-3 border-t pt-5 text-[9px] text-muted-foreground">
              <span>
                © 2026 {t("Mimar Living. A fictional studio.", "معمار ليفينج. استوديو خيالي.")}
              </span>
              <span>
                {t(
                  "Sample projects & contact details. WhatsApp opens a share message; no studio number is configured.",
                  "مشاريع وبيانات تواصل توضيحية. واتساب يفتح رسالة للمشاركة؛ لا يوجد رقم استوديو محدد.",
                )}
              </span>
            </div>
          </div>
        </footer>
      </div>
    </LanguageContext>
  );
}
