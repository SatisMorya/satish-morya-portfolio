import { createClient } from "@supabase/supabase-js";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL,
  key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const db = url && key ? createClient(url, key) : null;
export type Entry = {
  kind: string;
  slug: string;
  body: Record<string, string | number>;
  published: boolean;
  ordinal: number;
};
export function safe(value: string) {
  return /^https:\/\//i.test(value) ? value : "";
}
