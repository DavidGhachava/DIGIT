"use client";

import { useState } from "react";
import { Mail, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { createClient } from "@/lib/supabase/client";
import { GoogleLoginButton } from "@/components/auth/google-login-button";
import { getDictionary, isLocale } from "@/lib/i18n";

type Mode = "login" | "signup";

export function AccountForm({ locale, nextPath }: { locale: string; nextPath: string }) {
  const text = getDictionary(isLocale(locale) ? locale : "en").auth;
  const [mode, setMode] = useState<Mode>("signup");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function onSubmit(formData: FormData) {
    setError(null);
    setMessage(null);
    setIsLoading(true);

    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const fullName = String(formData.get("full_name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const supabase = createClient();

    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
          emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
        },
      });

      if (error) {
        setError(error.message);
        setIsLoading(false);
        return;
      }

      if (data.user) {
        await supabase
          .from("profiles")
          .update({ full_name: fullName || email, phone: phone || null })
          .eq("id", data.user.id);
      }

      if (data.session) {
        window.location.href = nextPath;
        return;
      }

      setMessage(text.created);
      setMode("login");
      setIsLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError(error.message);
      setIsLoading(false);
      return;
    }

    window.location.href = nextPath;
  }

  return (
    <div>
      <div className="grid grid-cols-2 rounded-full border border-[#deded7] bg-[#f7f7f2] p-1">
        {(["signup", "login"] as Mode[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setMode(item);
              setError(null);
              setMessage(null);
            }}
            className={`h-9 rounded-full text-sm font-semibold transition ${
              mode === item ? "bg-[#111111] text-white" : "text-[#5f5f5f] hover:bg-white"
            }`}
          >
            {item === "signup" ? text.signup : text.login}
          </button>
        ))}
      </div>

      <form action={onSubmit} className="mt-5 grid gap-4">
        {mode === "signup" ? (
          <>
            <div>
              <Label htmlFor="full_name">{text.name}</Label>
              <Input id="full_name" name="full_name" autoComplete="name" placeholder={text.namePlaceholder} required />
            </div>
            <div>
              <Label htmlFor="phone">{text.phone}</Label>
              <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder={text.phonePlaceholder} />
            </div>
          </>
        ) : null}

        <div>
          <Label htmlFor="email">{text.email}</Label>
          <Input id="email" name="email" type="email" autoComplete="email" placeholder={text.emailPlaceholder} required />
        </div>
        <div>
          <Label htmlFor="password">{text.password}</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            minLength={6}
            placeholder={text.passwordPlaceholder}
            required
          />
        </div>

        {error ? <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
        {message ? <p className="rounded-lg bg-[#e9f7e7] p-3 text-sm text-[#106a08]">{message}</p> : null}

        <Button type="submit" className="w-full rounded-full" disabled={isLoading}>
          {mode === "signup" ? <UserRound size={17} /> : <Mail size={17} />}
          {isLoading ? text.pleaseWait : mode === "signup" ? text.signup : text.login}
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-[#7a7a73]">
        <span className="h-px flex-1 bg-[#deded7]" />
        {text.or}
        <span className="h-px flex-1 bg-[#deded7]" />
      </div>

      <GoogleLoginButton locale={locale} nextPath={nextPath} />
    </div>
  );
}
