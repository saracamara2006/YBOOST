import { createFileRoute, Link } from "@tanstack/react-router";
import { students, mentors } from "@/lib/mockData";
import { getUser } from "@/lib/auth";
import { MessageCircle, UserPlus, GraduationCap } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/profile/$id")({
  component: PublicProfile,
});

function PublicProfile() {
  const { id } = Route.useParams();
  const s = [...students, ...mentors].find((x) => x.id === id) || students[0];
  const me = getUser();
  const sharedInterests = (me.interests || []).filter((i) => s.interests.includes(i));
  const sharedLangs = (me.languages || [me.language]).filter((l): l is string => !!l && s.languages.includes(l));
  const initials = s.name.split(" ").map((n) => n[0]).join("").slice(0, 2);
  const scoreColor = s.compatibility >= 85 ? "text-success border-success" : s.compatibility >= 70 ? "text-primary border-primary" : "text-warning border-warning";

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border bg-card p-6 shadow-card">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary-soft text-3xl font-bold text-primary">
            {initials}
          </div>
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <h1 className="text-2xl font-bold">{s.name}</h1>
              {s.isMentor && (
                <span className="inline-flex items-center gap-1 rounded-full bg-warning/15 px-3 py-1 text-xs font-semibold text-warning">
                  <GraduationCap className="h-3.5 w-3.5" /> Mentor
                </span>
              )}
            </div>
            <p className="text-sm text-muted-foreground">{s.flag} {s.nationality} · {s.university}</p>
            <p className="mt-1 text-sm font-medium">{s.field}</p>
          </div>
          <div className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full border-4 bg-card ${scoreColor}`}>
            <span className="text-2xl font-bold">{s.compatibility}%</span>
            <span className="text-[10px] uppercase tracking-wide">Match</span>
          </div>
        </div>

        <div className="mt-6 border-t pt-6">
          <h2 className="text-sm font-semibold text-muted-foreground">Biographie</h2>
          <p className="mt-2 text-sm">{s.bio}</p>
        </div>

        <div className="mt-6 rounded-xl bg-primary-soft p-4">
          <h2 className="text-sm font-semibold text-primary">Points communs avec vous</h2>
          <div className="mt-3 space-y-2">
            <div>
              <p className="text-xs uppercase text-muted-foreground">Intérêts partagés</p>
              <div className="mt-1 flex flex-wrap gap-1">
                {sharedInterests.length > 0 ? sharedInterests.map((i) => (
                  <span key={i} className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">{i}</span>
                )) : <span className="text-xs text-muted-foreground">Aucun en commun</span>}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase text-muted-foreground">Langues partagées</p>
              <div className="mt-1 flex flex-wrap gap-1">
                {sharedLangs.length > 0 ? sharedLangs.map((l) => (
                  <span key={l} className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">{l}</span>
                )) : <span className="text-xs text-muted-foreground">Aucune en commun</span>}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link to="/messages/$id" params={{ id: s.id }} className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
            <MessageCircle className="h-4 w-4" /> Envoyer un message
          </Link>
          <button onClick={() => toast.success("Demande d'ami envoyée !")} className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border-2 border-primary px-4 py-2.5 text-sm font-medium text-primary hover:bg-primary-soft">
            <UserPlus className="h-4 w-4" /> Ajouter en ami
          </button>
          {s.isMentor && (
            <button onClick={() => toast.success("Demande de mentorat envoyée !")} className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-warning px-4 py-2.5 text-sm font-medium text-warning-foreground hover:opacity-90">
              <GraduationCap className="h-4 w-4" /> Demander comme mentor
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
