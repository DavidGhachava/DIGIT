import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { defaultLocale, isLocale } from "@/lib/i18n";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = decodeURIComponent(requestUrl.searchParams.get("next") ?? `/${defaultLocale}/dashboard`);
  const locale = next.split("/")[1];
  const safeNext = isLocale(locale) ? next : `/${defaultLocale}/dashboard`;
  const safeLocale = isLocale(locale) ? locale : defaultLocale;

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      const loginUrl = new URL(`/${safeLocale}/login`, requestUrl.origin);
      loginUrl.searchParams.set("next", safeNext);
      loginUrl.searchParams.set("error", "auth_callback_failed");
      return NextResponse.redirect(loginUrl);
    }
  } else {
    const loginUrl = new URL(`/${safeLocale}/login`, requestUrl.origin);
    loginUrl.searchParams.set("next", safeNext);
    loginUrl.searchParams.set("error", "missing_auth_code");
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.redirect(new URL(safeNext, requestUrl.origin));
}
