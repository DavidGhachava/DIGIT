"use client";

import { useState } from "react";
import { LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getDictionary, isLocale } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";

export function GoogleLoginButton({ locale, nextPath }: { locale: string; nextPath?: string }) {
  const text = getDictionary(isLocale(locale) ? locale : "en").auth;
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function signIn() {
    setError(null);
    setIsLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath ?? `/${locale}/dashboard`)}`,
      },
    });

    if (error) {
      setError(error.message);
      setIsLoading(false);
      return;
    }

    if (data.url) {
      window.location.href = data.url;
    }
  }

  return (
    <div>
      <Button className="w-full" onClick={signIn} disabled={isLoading}>
        <LogIn size={17} />
        {isLoading ? text.openingGoogle : text.google}
      </Button>
      {error ? <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
    </div>
  );
}
