import { useState } from "react";
import { ArrowUpRight, CheckCircle2, MapPin, Clock3, Paperclip, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { validateConsultation } from "@/lib/planning";
import { estimateSummary, type EstimateAttachment } from "./estimator";
import { styles } from "./quiz";
import { useText } from "./language";
const blank = { name: "", email: "", phone: "", city: "", notes: "", service: "" };
export function Consultation({
  attachment,
  style,
  onClear,
}: {
  attachment: EstimateAttachment | null;
  style: number | null;
  onClear: () => void;
}) {
  const t = useText();
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const chosen = style === null ? undefined : styles[style];
  const attached = [
    attachment ? estimateSummary(attachment, t) : "",
    chosen ? `${t("Interior style", "أسلوب التصميم")}: ${t(chosen.en, chosen.ar)}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
  const fields = [
    { key: "name", en: "Full name", ar: "الاسم الكامل", type: "text", auto: "name" },
    { key: "email", en: "Email address", ar: "البريد الإلكتروني", type: "email", auto: "email" },
    {
      key: "phone",
      en: "Egyptian phone number",
      ar: "رقم الهاتف المصري",
      type: "tel",
      auto: "tel",
    },
    {
      key: "city",
      en: "City / area",
      ar: "المدينة / المنطقة",
      type: "text",
      auto: "address-level2",
    },
  ];
  return (
    <section id="consultation" className="section consultation">
      <div className="container grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
        <div>
          <div className="eyebrow">
            {t("LET’S MAKE ROOM FOR YOUR VISION", "لنفسح المجال لرؤيتك")}
          </div>
          <h2>
            {t("Every beautiful home", "كل منزل جميل")}
            <br />
            <em>{t("begins with a conversation.", "يبدأ بحوار.")}</em>
          </h2>
          <p className="mt-6 max-w-sm text-xs opacity-70">
            {t(
              "Tell us about your space, your plans, and the life you want to build around them.",
              "حدثنا عن مساحتك وخططك والحياة التي تريد أن تبنيها بين جدرانها.",
            )}
          </p>
          <div className="mt-10 space-y-4 text-xs">
            <p className="flex items-center gap-3">
              <MapPin className="size-4 text-primary" />
              {t("New Cairo · Sheikh Zayed · Delta", "القاهرة الجديدة · الشيخ زايد · الدلتا")}
            </p>
            <p className="flex items-center gap-3">
              <Clock3 className="size-4 text-primary" />
              {t("Saturday – Thursday, 10 AM – 6 PM", "السبت – الخميس، ١٠ صباحاً – ٦ مساءً")}
            </p>
          </div>
          <p className="mt-9 max-w-sm text-[10px] opacity-50">
            {t(
              "Standalone prototype: your form is validated locally in your browser. Nothing is transmitted to a server or booked with a real studio.",
              "نموذج تجريبي مستقل: يتم التحقق من البيانات محلياً في متصفحك. لا يتم إرسال أي بيانات أو حجز مع استوديو حقيقي.",
            )}
          </p>
        </div>
        <div>
          {done ? (
            <div className="confirmation" role="status">
              <CheckCircle2 className="mb-5 size-9 text-primary" />
              <h3 className="text-3xl">
                {t("Your vision, beautifully captured.", "رؤيتك محفوظة بكل تفاصيلها.")}
              </h3>
              <p className="my-4 text-xs opacity-70">
                {t(
                  "Local consultation summary — not sent or booked.",
                  "ملخص استشارة محلي — لم يتم إرساله أو حجزه.",
                )}
              </p>
              <dl className="space-y-3 text-xs">
                {fields.map((f) => (
                  <div key={f.key} className="flex flex-wrap justify-between gap-3">
                    <dt className="opacity-60">{t(f.en, f.ar)}</dt>
                    <dd>{form[f.key as keyof typeof form]}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 whitespace-pre-wrap text-xs">{form.service}</p>
              {attached && (
                <pre className="mt-5 whitespace-pre-wrap border-t border-primary/30 pt-4 font-sans text-[10px] leading-6">
                  {attached}
                </pre>
              )}
              {form.notes && <p className="mt-4 text-xs">{form.notes}</p>}
              <Button
                className="mt-6"
                onClick={() => {
                  setDone(false);
                  setForm(blank);
                  setErrors({});
                  onClear();
                }}
              >
                <RotateCcw />
                {t("Reset form", "إعادة تعيين النموذج")}
              </Button>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                const next = validateConsultation(form);
                setErrors(next);
                if (Object.keys(next).length === 0) setDone(true);
                else document.getElementById(`form-${Object.keys(next)[0]}`)?.focus();
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {fields.map((f) => (
                  <div key={f.key}>
                    <label htmlFor={`form-${f.key}`} className="field-label">
                      {t(f.en, f.ar)} *
                    </label>
                    <input
                      id={`form-${f.key}`}
                      className="field"
                      type={f.type}
                      autoComplete={f.auto}
                      required
                      value={form[f.key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      aria-invalid={Boolean(errors[f.key])}
                      aria-describedby={errors[f.key] ? `error-${f.key}` : undefined}
                      placeholder={f.key === "phone" ? "010XXXXXXXX" : t(f.en, f.ar)}
                    />
                    {errors[f.key] && (
                      <p id={`error-${f.key}`} className="error">
                        {errors[f.key] === "email"
                          ? t("Enter a valid email address.", "أدخل بريداً إلكترونياً صحيحاً.")
                          : errors[f.key] === "phone"
                            ? t(
                                "Enter a valid Egyptian mobile number.",
                                "أدخل رقم هاتف محمول مصري صحيحاً.",
                              )
                            : t("This field is required.", "هذا الحقل مطلوب.")}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-5">
                <label htmlFor="form-service" className="field-label">
                  {t("Selected service", "الخدمة المختارة")}
                </label>
                <input
                  id="form-service"
                  className="field"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  placeholder={t("e.g. Full apartment finishing", "مثال: تشطيب شقة بالكامل")}
                />
              </div>
              {attached && (
                <div className="mt-5 border border-primary/40 p-4">
                  <div className="flex justify-between">
                    <span className="flex items-center gap-2 text-xs text-primary">
                      <Paperclip className="size-4" />
                      {t("Attached project details", "تفاصيل المشروع المرفقة")}
                    </span>
                    <Button variant="link" className="h-auto p-0 text-[10px]" onClick={onClear}>
                      {t("Remove", "إزالة")}
                    </Button>
                  </div>
                  <pre className="mt-3 whitespace-pre-wrap font-sans text-[10px] leading-6 opacity-80">
                    {attached}
                  </pre>
                </div>
              )}
              <div className="mt-5">
                <label htmlFor="form-notes" className="field-label">
                  {t("A little about your project", "نبذة عن مشروعك")}
                </label>
                <textarea
                  id="form-notes"
                  className="field min-h-28 resize-y"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder={t(
                    "Your ideas, timeline, or anything we should know…",
                    "أفكارك، الموعد المتوقع، أو أي تفاصيل أخرى…",
                  )}
                />
              </div>
              <Button type="submit" className="mt-6 h-12 w-full justify-between px-5">
                {t("Create consultation summary", "إنشاء ملخص الاستشارة")}
                <ArrowUpRight />
              </Button>
              <p className="mt-3 text-[9px] opacity-50">
                {t(
                  "Your details stay in this browser session only.",
                  "تفاصيلك تبقى في جلسة المتصفح فقط.",
                )}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
