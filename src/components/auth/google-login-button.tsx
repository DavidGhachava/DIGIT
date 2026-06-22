"use client";

import { LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export function GoogleLoginButton({ locale, nextPath }: { locale: string; nextPath?: string }) {
  async function signIn() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath ?? `/${locale}/dashboard`)}`,
      },
    });
  }

  return (
    <Button className="w-full" onClick={signIn}>
      <LogIn size={17} />
      Continue with Google
    </Button>
  );
}
