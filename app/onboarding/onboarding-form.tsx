"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function OnboardingForm() {
  const [name,setName]=useState(""); const [legalName,setLegalName]=useState("");
  const [email,setEmail]=useState(""); const [phone,setPhone]=useState("");
  const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const supabase=createClient();
    const {data,error:rpcError}=await supabase.rpc("create_organization_for_current_user",{
      p_name:name,p_legal_name:legalName||null,p_contact_email:email||null,p_contact_phone:phone||null
    });
    setBusy(false);
    if(rpcError){setError(rpcError.message);return;}
    if(!data){setError("Workspace creation did not return an organisation ID.");return;}
    window.location.assign("/");
  }
  const field="mb-4 w-full rounded-xl border border-[var(--line)] px-4 py-3 outline-none focus:border-[var(--green)]";
  return <form onSubmit={submit}>
    <label className="mb-2 block text-sm font-medium">Trading / organisation name *</label>
    <input required minLength={2} maxLength={120} value={name} onChange={e=>setName(e.target.value)} className={field} placeholder="e.g. Northside Fire Services"/>
    <label className="mb-2 block text-sm font-medium">Registered legal name</label>
    <input value={legalName} onChange={e=>setLegalName(e.target.value)} className={field} placeholder="Optional"/>
    <label className="mb-2 block text-sm font-medium">Business contact email</label>
    <input type="email" value={email} onChange={e=>setEmail(e.target.value)} className={field} placeholder="Optional"/>
    <label className="mb-2 block text-sm font-medium">Business phone</label>
    <input value={phone} onChange={e=>setPhone(e.target.value)} className={field} placeholder="Optional"/>
    <button disabled={busy} className="w-full rounded-xl bg-[var(--green)] px-4 py-3 font-semibold text-white disabled:opacity-60">{busy?"Creating workspace…":"Create workspace"}</button>
    {error&&<p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
    <p className="mt-5 text-xs leading-5 text-[var(--muted)]">Only authenticated accounts can create a workspace. The server-side database function assigns the owner role; this form cannot grant elevated access to another user.</p>
  </form>;
}
