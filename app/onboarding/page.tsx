import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import OnboardingForm from "./onboarding-form";

export default async function OnboardingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: membership } = await supabase.from("organization_members").select("id").limit(1).maybeSingle();
  if (membership) redirect("/");
  return <main className="flex min-h-screen items-center justify-center p-5"><section className="w-full max-w-xl rounded-3xl border border-[var(--line)] bg-white p-8 shadow-sm"><p className="mb-2 text-sm font-semibold text-[var(--green)]">FIREOPS SETUP</p><h1 className="mb-2 text-2xl font-bold">Create your workspace</h1><p className="mb-7 text-sm leading-6 text-[var(--muted)]">Set up your contractor organisation. Your account will become its first owner.</p><OnboardingForm /></section></main>;
}
