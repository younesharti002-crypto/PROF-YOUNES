"use client";

import { FormEvent, useState } from "react";

export default function InitialSetupPage({ params }: { params: Promise<{ lang: string }> }) {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [locale, setLocale] = useState<"ar" | "fr">("ar");

  // Resolve the route locale without reading browser globals during render.
  useState(() => {
    void params.then(({ lang }) => setLocale(lang === "fr" ? "fr" : "ar"));
  });

  const ar = locale === "ar";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (password.length < 12) {
      setError(ar ? "كلمة المرور خاصها تكون 12 حرف على الأقل." : "Le mot de passe doit contenir au moins 12 caractères.");
      return;
    }
    if (password !== confirmation) {
      setError(ar ? "كلمتا المرور غير متطابقتين." : "Les mots de passe ne correspondent pas.");
      return;
    }
    const token = window.location.hash.slice(1);
    if (!token) {
      setError(ar ? "رابط التفعيل غير صالح. اطلب رابطاً جديداً." : "Lien invalide. Demandez un nouveau lien.");
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/v1/setup/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error?.message || (ar ? "وقع خطأ." : "Une erreur est survenue."));
        return;
      }
      window.history.replaceState(null, "", window.location.pathname);
      setDone(true);
      window.location.assign("/ar/admin/academic");
    } catch {
      setError(ar ? "تعذر الاتصال. حاول مرة أخرى." : "Connexion impossible. Réessayez.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main dir={ar ? "rtl" : "ltr"} className="grid min-h-screen place-items-center bg-[#050b13] px-4 py-10 text-white">
      <section className="w-full max-w-lg rounded-[2rem] border border-amber-300/20 bg-[#0b1724] p-7 shadow-2xl sm:p-10">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-amber-300">PROF YOUNES ACADEMY</p>
        <h1 className="mt-4 text-3xl font-black">{ar ? "تفعيل حساب الأستاذ" : "Activation du compte professeur"}</h1>
        <p className="mt-3 text-sm leading-7 text-white/65">{ar ? "أنشئ كلمة مرور خاصة بك. هذا الرابط صالح لإنشاء الحساب مرة واحدة فقط." : "Créez votre mot de passe. Ce lien ne peut être utilisé qu’une seule fois."}</p>
        {done ? <p className="mt-6 rounded-2xl bg-emerald-400/10 p-4 text-emerald-200">{ar ? "تم إنشاء الحساب. جاري فتح لوحة الإدارة..." : "Compte créé. Ouverture de l’administration..."}</p> : (
          <form onSubmit={submit} className="mt-7 space-y-4">
            <label className="block text-sm font-semibold">{ar ? "كلمة المرور الجديدة" : "Nouveau mot de passe"}
              <input type="password" autoComplete="new-password" required minLength={12} value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-white/15 bg-[#050b13] px-4 py-3 outline-none focus:border-amber-300" />
            </label>
            <label className="block text-sm font-semibold">{ar ? "تأكيد كلمة المرور" : "Confirmer le mot de passe"}
              <input type="password" autoComplete="new-password" required minLength={12} value={confirmation} onChange={e => setConfirmation(e.target.value)} className="mt-2 w-full rounded-xl border border-white/15 bg-[#050b13] px-4 py-3 outline-none focus:border-amber-300" />
            </label>
            {error ? <p role="alert" className="rounded-xl border border-red-300/20 bg-red-400/10 p-3 text-sm text-red-200">{error}</p> : null}
            <button disabled={busy} className="w-full rounded-full bg-amber-300 px-5 py-3 font-black text-[#07111c] disabled:opacity-60">{busy ? (ar ? "جاري التفعيل..." : "Activation...") : (ar ? "إنشاء الحساب والدخول" : "Créer le compte et se connecter")}</button>
          </form>
        )}
      </section>
    </main>
  );
}
