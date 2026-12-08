import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock3,
  MessageCircle,
  Paperclip,
  Eye,
  ChevronDown,
  Building2,
  House,
  BriefcaseBusiness,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { tiers, addons, breakdown, estimate } from "@/lib/planning";
import { number, useText } from "./language";
export type EstimateAttachment = {
  area: number;
  tier: number;
  selected: number[];
  property: number;
};
export function estimateSummary(data: EstimateAttachment, t: (en: string, ar: string) => string) {
  const result = estimate(data.area, data.tier, data.selected);
  const tier = tiers[data.tier] ?? tiers[1];
  return `${t("Mimar Living — Finishing estimate", "معمار ليفينج — تقدير التشطيب")}\n${t("Property", "العقار")}: ${t(["Apartment", "Villa", "Commercial office"][data.property] ?? "Apartment", ["شقة", "فيلا", "مكتب إداري"][data.property] ?? "شقة")}\n${t("Area", "المساحة")}: ${data.area} ${t("m²", "م²")}\n${t("Tier", "المستوى")}: ${t(tier.en, tier.ar)}\n${t("Add-ons", "الإضافات")}: ${
    data.selected
      .map((i) => {
        const a = addons[i];
        return a ? t(a.en, a.ar) : "";
      })
      .join("، ") || t("None", "بدون")
  }\n${t("Budget", "الميزانية")}: ${t("EGP", "ج.م")} ${number(result.min)} – ${number(result.max)}\n${t("Timeline", "المدة")}: ${result.weeks.join(" – ")} ${t("weeks", "أسبوع")}\n${t("Planning estimate only; site inspection required.", "تقدير مبدئي فقط؛ يلزم معاينة الموقع.")}`;
}
export function Estimator({ onAttach }: { onAttach: (data: EstimateAttachment) => void }) {
  const t = useText();
  const [area, setArea] = useState(150);
  const [tier, setTier] = useState(1);
  const [property, setProperty] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [preview, setPreview] = useState(false);
  const result = estimate(area, tier, selected);
  const data = { area, tier, property, selected };
  const summary = estimateSummary(data, t);
  return (
    <section id="estimator" className="section section-soft">
      <div className="container">
        <div className="eyebrow">{t("YOUR VISION. A CLEARER BUDGET.", "رؤيتك. ميزانية أوضح.")}</div>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2>{t("Great spaces start with a plan.", "المساحات الرائعة تبدأ بخطة.")}</h2>
          <p className="max-w-sm text-xs text-muted-foreground">
            {t(
              "A little clarity before the first conversation. Explore what your finishing project could look like.",
              "وضوح أكبر قبل أول لقاء. اكتشف الميزانية المبدئية لتشطيب مشروعك.",
            )}
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="space-y-8">
            <div>
              <label className="field-label">{t("01 / PROPERTY TYPE", "٠١ / نوع العقار")}</label>
              <div className="grid grid-cols-3 gap-2">
                {[Building2, House, BriefcaseBusiness].map((Icon, i) => (
                  <Button
                    key={i}
                    variant={property === i ? "default" : "outline"}
                    className="h-12 px-2 text-xs"
                    onClick={() => setProperty(i)}
                    aria-pressed={property === i}
                  >
                    <Icon />
                    {t(["Apartment", "Villa", "Office"][i] ?? "", ["شقة", "فيلا", "مكتب"][i] ?? "")}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="area" className="field-label">
                  {t("02 / TOTAL AREA", "٠٢ / المساحة الإجمالية")}
                </label>
                <span className="text-xl font-medium">
                  {area} <span className="text-xs text-muted-foreground">{t("m²", "م²")}</span>
                </span>
              </div>
              <input
                id="area"
                className="w-full"
                type="range"
                min="60"
                max="400"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
              />
              <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
                <span>60 {t("m²", "م²")}</span>
                <span>400 {t("m²", "م²")}</span>
              </div>
            </div>
            <div>
              <label className="field-label">
                {t("03 / FINISHING TIER", "٠٣ / مستوى التشطيب")}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {tiers.map((item, i) => (
                  <Button
                    variant="outline"
                    className="tier"
                    data-active={tier === i}
                    aria-pressed={tier === i}
                    key={item.en}
                    onClick={() => setTier(i)}
                  >
                    <span className="flex w-full justify-between gap-1">
                      <span className="text-[9px] text-primary">0{i + 1}</span>
                      {tier === i && <Check className="size-3" />}
                    </span>
                    <span className="text-xs font-semibold">{t(item.en, item.ar)}</span>
                    <span className="text-[9px] text-muted-foreground">
                      {number(item.min)} – {number(item.max)}
                      <br />
                      {t("EGP / m²", "ج.م / م²")}
                    </span>
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <label className="field-label">{t("04 / MAKE IT YOURS", "٠٤ / إضافات تناسبك")}</label>
              {addons.map((item, i) => (
                <Button
                  key={item.en}
                  variant="ghost"
                  className="flex h-auto w-full justify-between gap-3 rounded-none border-b px-0 py-4 text-start"
                  role="switch"
                  aria-checked={selected.includes(i)}
                  onClick={() =>
                    setSelected((prev) =>
                      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i],
                    )
                  }
                >
                  <span className="whitespace-normal text-xs font-normal">
                    {t(item.en, item.ar)}
                    <span className="mt-1 block text-[10px] text-muted-foreground">
                      + {number(item.cost)} {t("EGP", "ج.م")}
                    </span>
                  </span>
                  <span className="toggle" data-on={selected.includes(i)} />
                </Button>
              ))}
            </div>
          </div>
          <aside className="estimate-panel h-fit lg:sticky lg:top-28" aria-live="polite">
            <div className="mb-5 flex justify-between">
              <span className="text-[10px] font-semibold">
                {t("YOUR ESTIMATED INVESTMENT", "استثمارك المتوقع")}
              </span>
              <ArrowUpRight className="size-4 text-primary" />
            </div>
            <span className="text-xs text-muted-foreground">{t("EGP", "ج.م")}</span>
            <div className="budget mt-2" dir="ltr">
              {number(result.min)}
              <span className="mx-2 text-primary">–</span>
              <br className="sm:hidden" />
              {number(result.max)}
            </div>
            <div className="my-6 flex items-center gap-2 border-y py-4 text-xs">
              <Clock3 className="size-4 text-primary" />
              {t("Estimated execution", "مدة التنفيذ المتوقعة")}
              <span className="ms-auto font-semibold">
                {result.weeks.join(" – ")} {t("weeks", "أسبوع")}
              </span>
            </div>
            <div className="mb-6 space-y-5">
              {breakdown.map((item, i) => (
                <div key={item.en}>
                  <div className="flex justify-between gap-2 text-[10px]">
                    <span>
                      {t(item.en, item.ar)} · {item.percent}%
                    </span>
                    <span dir="ltr">
                      {number(Math.round((((result.min + result.max) / 2) * item.percent) / 100))}{" "}
                      {t("EGP", "ج.م")}
                    </span>
                  </div>
                  <div className="cost-track">
                    <div className={`cost-bar cost-bar-${i}`} />
                  </div>
                </div>
              ))}
            </div>
            <Button asChild className="h-11 w-full bg-secondary hover:bg-secondary/90">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(summary)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle />
                {t("Send estimate via WhatsApp", "إرسال التقدير عبر واتساب")}
                <ArrowUpRight />
              </a>
            </Button>
            <Button
              variant="outline"
              className="mt-3 h-11 w-full text-xs"
              onClick={() => onAttach(data)}
            >
              <Paperclip />
              {t("Attach to consultation", "إرفاق بطلب الاستشارة")}
            </Button>
            <Button
              variant="ghost"
              className="mt-2 w-full text-[10px]"
              onClick={() => setPreview(!preview)}
              aria-expanded={preview}
            >
              <Eye />
              {t("Preview WhatsApp message", "معاينة رسالة واتساب")}
              <ChevronDown />
            </Button>
            {preview && (
              <pre className="mt-3 whitespace-pre-wrap border-t pt-3 font-sans text-[10px] leading-6">
                {summary}
              </pre>
            )}
            <p className="mt-4 text-[9px] text-muted-foreground">
              {t(
                "Illustrative planning estimate only—final quotation is confirmed after an engineering site inspection. Breakdown uses the midpoint budget, including selected add-ons.",
                "تقدير مبدئي للتخطيط فقط — يتم تأكيد السعر النهائي بعد معاينة هندسية. التوزيع على أساس متوسط الميزانية شاملاً الإضافات.",
              )}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
