import { useState } from "react";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import living from "@/assets/living.asset.json";
import kitchen from "@/assets/kitchen.asset.json";
import bedroom from "@/assets/bedroom.asset.json";
import office from "@/assets/office.asset.json";
import livingBefore from "@/assets/living-before.asset.json";
import kitchenBefore from "@/assets/kitchen-before.asset.json";
import { useText } from "./language";
const projects = [
  {
    en: "The Sunlit Residence",
    ar: "منزل يغمره الضوء",
    cat: 1,
    area: 160,
    city: "New Cairo",
    arabic: "القاهرة الجديدة",
    image: living.url,
  },
  {
    en: "Oak & Stone Kitchen",
    ar: "مطبخ البلوط والحجر",
    cat: 2,
    area: 24,
    city: "Sheikh Zayed",
    arabic: "الشيخ زايد",
    image: kitchen.url,
  },
  {
    en: "A Quiet Sanctuary",
    ar: "ملاذ هادئ",
    cat: 3,
    area: 32,
    city: "New Cairo",
    arabic: "القاهرة الجديدة",
    image: bedroom.url,
  },
  {
    en: "The Creative Workspace",
    ar: "مساحة العمل الإبداعية",
    cat: 4,
    area: 85,
    city: "El Sadat City",
    arabic: "مدينة السادات",
    image: office.url,
  },
  {
    en: "The Garden Living Room",
    ar: "غرفة معيشة الحديقة",
    cat: 1,
    area: 210,
    city: "Sheikh Zayed",
    arabic: "الشيخ زايد",
    image: living.url,
  },
  {
    en: "The Natural Suite",
    ar: "جناح الطبيعة",
    cat: 3,
    area: 42,
    city: "El Sadat City",
    arabic: "مدينة السادات",
    image: bedroom.url,
  },
];
export function Transformations() {
  const t = useText();
  const [tab, setTab] = useState(0);
  const [position, setPosition] = useState(46);
  return (
    <section id="transformations" className="section">
      <div className="container">
        <div className="eyebrow">{t("THE ART OF TRANSFORMATION", "فن التحوّل")}</div>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2>
              {t("From possibility", "من الإمكانات")}
              <br />
              <em>{t("to a place called home.", "إلى مكان نسميه بيتاً.")}</em>
            </h2>
          </div>
          <p className="max-w-xs text-xs text-muted-foreground">
            {t(
              "The same space. An entirely new feeling. See how considered design brings a bare shell to life.",
              "نفس المساحة. إحساس مختلف تماماً. شاهد كيف يمنح التصميم المدروس الحياة لمكان غير مكتمل.",
            )}
          </p>
        </div>
        <div className="mb-5 flex flex-wrap gap-3">
          <Button
            variant="ghost"
            className="tab px-0 me-5"
            data-active={tab === 0}
            aria-pressed={tab === 0}
            onClick={() => {
              setTab(0);
              setPosition(46);
            }}
          >
            {t("Modern living room", "غرفة معيشة عصرية")}
            <span className="text-muted-foreground">160 {t("m²", "م²")}</span>
          </Button>
          <Button
            variant="ghost"
            className="tab px-0"
            data-active={tab === 1}
            aria-pressed={tab === 1}
            onClick={() => {
              setTab(1);
              setPosition(46);
            }}
          >
            {t("Minimalist open kitchen", "مطبخ مفتوح بسيط")}
          </Button>
        </div>
        <div className="compare">
          <img
            src={tab === 0 ? living.url : kitchen.url}
            alt={t("After: finished interior", "بعد: تصميم مكتمل")}
          />
          <img
            src={tab === 0 ? livingBefore.url : kitchenBefore.url}
            alt={t("Before: core and shell", "قبل: طوب أحمر")}
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          />
          <span className="compare-label left-5">
            {t("BEFORE · CORE & SHELL", "قبل · طوب أحمر")}
          </span>
          <span className="compare-label right-5">
            {t("AFTER · TURNKEY FINISH", "بعد · تشطيب متكامل")}
          </span>
          <div className="compare-line" style={{ left: `${position}%` }} />
          <div className="compare-handle" style={{ left: `${position}%` }}>
            <MoveHorizontal className="size-5" />
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={position}
            aria-label={t("Before and after comparison", "مقارنة قبل وبعد")}
            onChange={(e) => setPosition(Number(e.target.value))}
          />
        </div>
        <div className="mt-4 flex justify-between text-[9px] text-muted-foreground">
          <span>{t("NEW CAIRO / CONCEPT TRANSFORMATION", "القاهرة الجديدة / تصور للتحوّل")}</span>
          <span>{t("ILLUSTRATIVE STUDIO CONCEPT", "تصور توضيحي للاستوديو")}</span>
        </div>
      </div>
    </section>
  );
}
export function Portfolio() {
  const t = useText();
  const [filter, setFilter] = useState(0);
  const [opened, setOpened] = useState<number | null>(null);
  const selected = opened === null ? undefined : projects[opened];
  const categories = [
    ["All projects", "كل المشاريع"],
    ["Living rooms", "غرف المعيشة"],
    ["Kitchens", "المطابخ"],
    ["Bedrooms", "غرف النوم"],
    ["Offices", "المكاتب"],
  ];
  return (
    <section id="projects" className="section section-soft">
      <div className="container">
        <div className="eyebrow">{t("CONSIDERED IN EVERY DETAIL", "عناية بكل التفاصيل")}</div>
        <div className="flex flex-wrap justify-between gap-5">
          <h2>{t("Spaces with a story.", "مساحات تحكي قصة.")}</h2>
          <p className="max-w-sm text-xs text-muted-foreground">
            {t(
              "A curated collection of architectural concepts. Different lives, one thoughtful approach.",
              "مجموعة مختارة من التصورات المعمارية. أنماط حياة مختلفة، ونهج واحد مدروس.",
            )}
          </p>
        </div>
        <div className="my-7 flex flex-wrap gap-2">
          {categories.map((cat, i) => (
            <Button
              key={i}
              variant="ghost"
              className="tab px-3"
              data-active={filter === i}
              aria-pressed={filter === i}
              onClick={() => setFilter(i)}
            >
              {t(cat[0] ?? "", cat[1] ?? "")}
            </Button>
          ))}
        </div>
        <div className="grid gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(
            (p, i) =>
              (filter === 0 || filter === p.cat) && (
                <Button key={p.en} variant="ghost" className="project" onClick={() => setOpened(i)}>
                  <img src={p.image} alt={t(p.en, p.ar)} loading="lazy" />
                  <div className="pt-5">
                    <span className="text-[9px] text-primary">
                      {t(categories[p.cat]?.[0] ?? "", categories[p.cat]?.[1] ?? "")}
                    </span>
                    <div className="flex items-center justify-between">
                      <h3 className="project-title">{t(p.en, p.ar)}</h3>
                      <ArrowUpRight className="size-4" />
                    </div>
                    <p className="text-[10px] text-muted-foreground">
                      {t(p.city, p.arabic)}
                      <span className="mx-2">·</span>
                      {p.area} {t("m²", "م²")}
                    </p>
                  </div>
                </Button>
              ),
          )}
        </div>
        <p className="mt-8 text-[9px] text-muted-foreground">
          {t(
            "All projects are fictional design concepts. Images are generated architectural visualizations.",
            "كل المشاريع تصورات تصميمية خيالية. الصور تصورات معمارية مولدة.",
          )}
        </p>
      </div>
      <Dialog
        open={opened !== null}
        onOpenChange={(value) => {
          if (!value) setOpened(null);
        }}
      >
        <DialogContent className="max-w-3xl" dir={t("ltr", "rtl")} closeLabel={t("Close", "إغلاق")}>
          {selected && (
            <>
              <img
                src={selected.image}
                alt={t(selected.en, selected.ar)}
                className="mt-4 w-full rounded"
              />
              <DialogTitle className="font-display text-3xl">
                {t(selected.en, selected.ar)}
              </DialogTitle>
              <DialogDescription>
                {t(selected.city, selected.arabic)} · {selected.area} {t("m²", "م²")}
                <br />
                {t(
                  "A fictional Mimar Living concept exploring natural materials, light, and thoughtful spatial planning.",
                  "تصور خيالي من معمار ليفينج يستكشف الخامات الطبيعية والضوء والتخطيط المدروس للمساحة.",
                )}
              </DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
