import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { mentors, languages, fields } from "@/lib/mockData";
import { GraduationCap, Check } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/mentors")({
  component: Mentors,
});

function Mentors() {
  const [requested, setRequested] = useState<string[]>([]);
  const [field, setField] = useState("");
  const [lang, setLang] = useState("");
  const [avail, setAvail] = useState("");

  const filtered = mentors.filter((m) => {
    if (field && m.field !== field) return false;
    if (lang && !m.languages.includes(lang)) return false;
    if (avail && m.availability !== avail) return false;
    return true;
  });

  const sel = "rounded-lg border bg-card px-3 py-2 text-sm outline-none focus:border-primary";

  const toggle = (id: string) => {
    if (requested.includes(id)) return;
    setRequested([...requested, id]);
    toast.success("Demande envoyée au mentor !");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Trouver un mentor</h1>
        <p className="mt-1 text-muted-foreground">Des étudiants expérimentés prêts à vous accompagner.</p>
      </div>

      <div className="rounded-2xl border-2 border-primary/30 bg-primary-soft p-5">
        <p className="text-xs font-semibold uppercase text-primary">Mon mentor actuel</p>
        <div className="mt-2 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <p className="font-semibold">Dr. Elena Petrova</p>
            <p className="text-sm text-muted-foreground">Intelligence Artificielle · École Polytechnique</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 rounded-2xl border bg-card p-4 shadow-card">
        <select value={field} onChange={(e) => setField(e.target.value)} className={sel}>
          <option value="">Toutes filières</option>
          {fields.map((f) => <option key={f}>{f}</option>)}
        </select>
        <select value={lang} onChange={(e) => setLang(e.target.value)} className={sel}>
          <option value="">Toutes langues</option>
          {languages.map((l) => <option key={l}>{l}</option>)}
        </select>
        <select value={avail} onChange={(e) => setAvail(e.target.value)} className={sel}>
          <option value="">Toute disponibilité</option>
          <option>Disponible</option>
          <option>Limitée</option>
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((m) => {
          const initials = m.name.split(" ").map((n) => n[0]).join("").slice(0, 2);
          const isReq = requested.includes(m.id);
          return (
            <div key={m.id} className="rounded-2xl border bg-card p-5 shadow-card">
              <div className="flex items-start gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-warning/15 text-lg font-bold text-warning">
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-semibold">{m.name}</h3>
                    <span className="rounded-full bg-warning/15 px-2 py-0.5 text-xs font-semibold text-warning">Mentor</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{m.flag} {m.nationality}</p>
                  <p className="mt-1 text-sm font-medium">{m.expertise}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{m.bio}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                {m.languages.map((l) => (
                  <span key={l} className="rounded bg-muted px-2 py-0.5 text-muted-foreground">{l}</span>
                ))}
                <span className={`ml-auto rounded-full px-2 py-0.5 font-semibold ${
                  m.availability === "Disponible" ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
                }`}>
                  {m.availability}
                </span>
              </div>
              <button
                onClick={() => toggle(m.id)}
                disabled={isReq}
                className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
                  isReq ? "bg-success text-success-foreground" : "bg-primary text-primary-foreground hover:opacity-90"
                }`}
              >
                {isReq ? <><Check className="h-4 w-4" /> Demande envoyée</> : "Demander comme mentor"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
