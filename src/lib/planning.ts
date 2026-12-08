export const tiers = [
  { en: "Modern Essentials", ar: "الأساسيات العصرية", min: 4500, max: 5500, weeks: [8, 12] },
  { en: "Signature Luxury", ar: "الفخامة المميزة", min: 6500, max: 8000, weeks: [10, 14] },
  { en: "Ultra Turnkey & Smart", ar: "تشطيب ذكي فاخر", min: 9500, max: 11500, weeks: [14, 18] },
] as const;
export const addons = [
  { en: "Smart lighting & curtain automation", ar: "إضاءة وستائر ذكية", cost: 45000 },
  { en: "Concealed AC infrastructure", ar: "تأسيس تكييف مخفي", cost: 60000 },
  { en: "Custom woodwork & kitchen cabinets", ar: "نجارة وخزائن مطبخ مخصصة", cost: 95000 },
] as const;
export const breakdown = [
  { en: "Flooring & tiling", ar: "الأرضيات والبلاط", percent: 28 },
  { en: "Electrical & plumbing", ar: "الكهرباء والسباكة", percent: 24 },
  { en: "Gypsum, paint & walls", ar: "الجبس والدهانات والحوائط", percent: 22 },
  { en: "Doors, aluminum & woodwork", ar: "الأبواب والألومنيوم والنجارة", percent: 26 },
] as const;
export function estimate(area: number, tierIndex: number, selected: number[]) {
  const tier = tiers[tierIndex] ?? tiers[1];
  const extras = [...new Set(selected)].reduce(
    (total, index) => total + (addons[index]?.cost ?? 0),
    0,
  );
  const boundedArea = Math.max(60, Math.min(400, area));
  return {
    min: boundedArea * tier.min + extras,
    max: boundedArea * tier.max + extras,
    weeks: tier.weeks,
    extras,
  };
}
export function recommendedStyle(answers: number[]) {
  const counts = [0, 0, 0];
  answers.forEach((answer) => {
    if (answer >= 0 && answer < 3) counts[answer] = (counts[answer] ?? 0) + 1;
  });
  return counts.indexOf(Math.max(...counts));
}
export function validateConsultation(form: Record<string, string>) {
  const errors: Record<string, string> = {};
  if (!form["name"]?.trim()) errors["name"] = "required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form["email"] ?? "")) errors["email"] = "email";
  if (!/^(?:\+20|0020|0)1[0125]\d{8}$/.test((form["phone"] ?? "").replace(/[\s-]/g, "")))
    errors["phone"] = "phone";
  if (!form["city"]?.trim()) errors["city"] = "required";
  return errors;
}
