"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { deleteContactMessage, saveContactMessage } from "../db/repo";
import { readEnv } from "../env";
import type { FormState } from "../form";
import { getSession } from "../session";
import { clip, isPhone } from "../validators";

const messageId = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function requireAdmin(): Promise<void> {
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/login");
}

export async function deleteContactMessageAction(_state: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = clip(formData.get("id"), 80);
  if (!messageId.test(id)) return { error: "That message could not be deleted." };
  try {
    const removed = await deleteContactMessage(id);
    revalidatePath("/admin/messages");
    return removed ? { ok: "Message deleted." } : { error: "That message is already gone." };
  } catch {
    return { error: "That message could not be deleted." };
  }
}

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
