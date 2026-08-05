export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "ankitsinghmyself@gmail.com";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ankitsinghmyself.vercel.app";

export const EXPERIENCE_START_YEAR = 2020;
export const EXPERIENCE_START_MONTH_INDEX = 8;
export const EXPERIENCE_START_LABEL = "Aug 2020";

// Fixed total-experience positioning (6 years) as of 2026, consistent
// across the portfolio. Frontend experience is 5+ years and Java/Spring
// Boot backend experience is approximately 2 years.
export const TOTAL_EXPERIENCE_YEARS = "6+";

export function getExperienceYearsLabel(_referenceDate = new Date()) {
  return TOTAL_EXPERIENCE_YEARS;
}

export function getExperienceYearsText(_referenceDate = new Date()) {
  return `${getExperienceYearsLabel()} years`;
}
