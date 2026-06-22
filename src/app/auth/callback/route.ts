import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { defaultLocale, isLocale } from "@/lib/i18n";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = decodeURIComponent(requestUrl.searchParams.get("next") ?? `/${defaultLocale}/dashboard`);
  const locale = next.split("/")[1];
  const safeNext = isLocale(locale) ? next : `/${defaultLocale}/dashboard`;

  if (code) {
    const supabase = await createClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  return NextResponse.redirect(new URL(safeNext, requestUrl.origin));
}
