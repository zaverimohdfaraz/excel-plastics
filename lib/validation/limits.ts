/** Field limits shared by the HTML forms (maxLength) and the server schema. */
export const LIMITS = {
  name: 80,
  company: 120,
  phone: 20,
  email: 120,
  colour: 60,
  mfi: 40,
  application: 160,
  quantity: 80,
  location: 120,
  delivery: 200,
  message: 2000,
} as const;

export const PHONE_PATTERN = "^[+]?[0-9 ()\\-]{7,20}$";

/** Minimum time (ms) between rendering a form and submitting it — catches instant bot posts. */
export const MIN_FILL_MS = 3000;

export const POLYMER_OPTIONS = ["PP", "HDPE", "Not sure"] as const;
