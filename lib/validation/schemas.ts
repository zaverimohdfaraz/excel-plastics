import "server-only";
import { z } from "zod";
import { products } from "@/data/products";
import type { EnquiryKind } from "@/types";
import { LIMITS, PHONE_PATTERN, POLYMER_OPTIONS } from "./limits";

/** Rejects CR/LF and other control characters that could enable header injection. */
const NO_CONTROL = /^[^\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]*$/;
const SINGLE_LINE = /^[^\r\n\u0000-\u001F\u007F]*$/;

const line = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Must be ${max} characters or fewer`)
    .regex(SINGLE_LINE, "Contains invalid characters");

const optionalLine = (max: number) => line(max).optional().default("");

const productSlugs = products.map((p) => p.slug) as [string, ...string[]];

const base = {
  name: line(LIMITS.name).min(2, "Please enter your name"),
  company: optionalLine(LIMITS.company),
  phone: z
    .string()
    .trim()
    .regex(new RegExp(PHONE_PATTERN), "Please enter a valid phone number"),
  email: z
    .union([z.literal(""), z.email("Please enter a valid email address").max(LIMITS.email)])
    .optional()
    .default(""),
  product: z.union([z.literal(""), z.literal("not-sure"), z.enum(productSlugs)]).optional().default(""),
  polymer: z.union([z.literal(""), z.enum(POLYMER_OPTIONS)]).optional().default(""),
  colour: optionalLine(LIMITS.colour),
  mfi: optionalLine(LIMITS.mfi),
  application: optionalLine(LIMITS.application),
  quantity: optionalLine(LIMITS.quantity),
  location: optionalLine(LIMITS.location),
  delivery: optionalLine(LIMITS.delivery),
  message: z
    .string()
    .trim()
    .max(LIMITS.message, `Message must be ${LIMITS.message} characters or fewer`)
    .regex(NO_CONTROL, "Message contains invalid characters")
    .optional()
    .default(""),
  consent: z.literal(true, { error: "Please agree to be contacted about your enquiry" }),
  // Anti-spam fields (not shown to people).
  website: z.string().max(200).optional().default(""),
  startedAt: z.number().int().positive(),
  turnstileToken: z.string().max(4096).optional().default(""),
};

/** Strict: unexpected fields are rejected outright. */
const enquirySchema = z.strictObject({ ...base, kind: z.literal("enquiry") }).superRefine((v, ctx) => {
  if (v.message.length < 10) ctx.addIssue({ code: "custom", path: ["message"], message: "Please describe your requirement (at least 10 characters)" });
});

const sampleSchema = z.strictObject({ ...base, kind: z.literal("sample") }).superRefine((v, ctx) => {
  if (!v.product) ctx.addIssue({ code: "custom", path: ["product"], message: "Please choose a product" });
  if (v.application.length < 3) ctx.addIssue({ code: "custom", path: ["application"], message: "Please tell us the intended application" });
  if (v.location.length < 2) ctx.addIssue({ code: "custom", path: ["location"], message: "Please enter the delivery location" });
});

const quoteSchema = z.strictObject({ ...base, kind: z.literal("quote") }).superRefine((v, ctx) => {
  if (!v.product) ctx.addIssue({ code: "custom", path: ["product"], message: "Please choose a product" });
  if (v.quantity.length < 1) ctx.addIssue({ code: "custom", path: ["quantity"], message: "Please enter the required quantity" });
  if (v.location.length < 2) ctx.addIssue({ code: "custom", path: ["location"], message: "Please enter your location" });
});

export const schemas = { enquiry: enquirySchema, sample: sampleSchema, quote: quoteSchema } satisfies Record<EnquiryKind, z.ZodType>;

export type EnquiryInput = z.infer<typeof enquirySchema> | z.infer<typeof sampleSchema> | z.infer<typeof quoteSchema>;
