"use server";

import { saveContactMessage } from "../db/repo";
import type { FormState } from "../form";
import { clip, isPhone } from "../validators";

export async function contactAction(_state: FormState, formData: FormData): Promise<FormState> {
  if (String(formData.get("website") ?? "").trim()) {
    return { ok: "Thank you. We have your message and will call you back." };
  }
  const name = clip(formData.get("name"), 80);
  const phone = clip(formData.get("phone"), 20);
  const message = clip(formData.get("message"), 1000);
  if (name.length < 2) return { error: "Enter your name." };
  if (!isPhone(phone)) return { error: "Enter a phone number we can call." };
  if (message.length < 5) return { error: "Write a short message." };
  try {
    await saveContactMessage({ name, phone, message });
  } catch {
    return { error: "We could not send that message. Please call us." };
  }
  return { ok: "Thank you. We have your message and will call you back." };
}
