"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { getClientIp } from "@/lib/client-ip";
import { sendContactEmail } from "@/lib/email";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Le nom doit contenir au moins 2 caractères.")
    .max(100),
  email: z.string().trim().email("Adresse e-mail invalide."),
  message: z
    .string()
    .trim()
    .min(10, "Le message doit contenir au moins 10 caractères.")
    .max(5000),
});

const MAX_SUBMISSIONS = 3;
const WINDOW_MS = 15 * 60 * 1000;
const submissionTimestamps = new Map<string, number[]>();

function isContactRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (submissionTimestamps.get(ip) ?? []).filter(
    (ts) => now - ts < WINDOW_MS,
  );
  if (recent.length > 0) {
    submissionTimestamps.set(ip, recent);
  } else {
    submissionTimestamps.delete(ip);
  }
  return recent.length >= MAX_SUBMISSIONS;
}

function recordContactSubmission(ip: string) {
  const now = Date.now();
  const recent = (submissionTimestamps.get(ip) ?? []).filter(
    (ts) => now - ts < WINDOW_MS,
  );
  recent.push(now);
  submissionTimestamps.set(ip, recent);
}

export type ContactFormState = {
  success: boolean;
  message: string;
  fieldErrors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
};

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return {
      success: true,
      message: "Votre message a bien été envoyé. Je vous répondrai rapidement.",
    };
  }

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Veuillez corriger les erreurs du formulaire.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const requestHeaders = await headers();
  const ip = getClientIp(requestHeaders);

  if (isContactRateLimited(ip)) {
    return {
      success: false,
      message:
        "Vous avez envoyé trop de messages récemment. Veuillez réessayer dans 15 minutes.",
    };
  }

  recordContactSubmission(ip);

  const result = await sendContactEmail(parsed.data);

  if (!result.success) {
    return {
      success: false,
      message:
        result.error ??
        "Une erreur est survenue lors de l'envoi. Veuillez réessayer.",
    };
  }

  return {
    success: true,
    message: "Votre message a bien été envoyé. Je vous répondrai rapidement.",
  };
}
