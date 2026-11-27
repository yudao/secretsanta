import { PRIORITY_LABEL } from "@/data/gifts";
import type { Gift } from "@/types/gift";

export const LIST_TITLE = "Ma liste de cadeaux";

const money = (price: number, currency: string) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);

/** The loot as plain text, ready for a message or a mail. */
export function listText(gifts: readonly Gift[]): string {
  const lines = gifts.map((g) => {
    const price =
      g.price !== undefined ? ` : ${money(g.price, g.currency)}` : "";
    const link = g.productUrl ? `\n  ${g.productUrl}` : "";
    return `• ${g.name}${price} (${PRIORITY_LABEL[g.priority]})${link}`;
  });
  const total = gifts.reduce((sum, g) => sum + (g.price ?? 0), 0);
  const budget =
    total > 0
      ? `\n\nBudget indicatif : ${money(total, gifts[0]?.currency ?? "EUR")}`
      : "";
  return `${LIST_TITLE} (Opération Secret Santa)\n\n${lines.join("\n")}${budget}`;
}

export const mailtoHref = (text: string): string =>
  `mailto:?subject=${encodeURIComponent(LIST_TITLE)}&body=${encodeURIComponent(text)}`;
export const whatsappHref = (text: string): string =>
  `https://wa.me/?text=${encodeURIComponent(text)}`;

/**
 * Copies text. The modern clipboard API only exists on https (and localhost): on a phone that opens the
 * dev server over the local network it is undefined, so fall back to a hidden field and `execCommand`.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // permission refused: try the old way below
  }
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px"; // 16px: iOS does not zoom
  document.body.appendChild(field);
  field.select();
  field.setSelectionRange(0, text.length);
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
  }
}
