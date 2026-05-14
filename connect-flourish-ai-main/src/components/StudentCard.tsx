import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import type { StudentCardProfile } from "@/services/matchApi";
import { getOrCreateConversation } from "@/services/messagesApi";
import { MessageCircle, User } from "lucide-react";
import { toast } from "sonner";

export function StudentCard({ s }: { s: StudentCardProfile }) {
  const navigate = useNavigate();
  const [contacting, setContacting] = useState(false);
  const initials = s.name.split(" ").map((n) => n[0]).join("").slice(0, 2);
  const scoreColor =
    s.compatibility >= 85 ? "bg-success" : s.compatibility >= 70 ? "bg-primary" : "bg-warning";

  const contact = async () => {
    setContacting(true);
    try {
      const conversation = await getOrCreateConversation(s.id);
      navigate({ to: "/messages/$id", params: { id: conversation.id } });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Impossible de créer la conversation");
    } finally {
      setContacting(false);
    }
  };

  return (
    <div className="group rounded-2xl border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-lg font-bold text-primary">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold">{s.name}</h3>
          <p className="text-sm text-muted-foreground">
            {s.flag ? `${s.flag} ` : ""}{s.nationality}
          </p>
        </div>
        {s.isMentor && (
          <span className="rounded-full bg-warning/15 px-2 py-0.5 text-xs font-semibold text-warning">
            Mentor
          </span>
        )}
      </div>
      <p className="mt-3 text-sm font-medium">{s.field}</p>
      <div className="mt-2 flex flex-wrap gap-1">
        {s.languages.slice(0, 3).map((l) => (
          <span key={l} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
            {l}
          </span>
        ))}
        {s.languages.length === 0 && <span className="text-xs text-muted-foreground">Langue non renseignée</span>}
      </div>
      <div className="mt-3 flex flex-wrap gap-1">
        {s.interests.slice(0, 3).map((i) => (
          <span key={i} className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary">
            {i}
          </span>
        ))}
        {s.interests.length === 0 && <span className="text-xs text-muted-foreground">Aucun intérêt renseigné</span>}
      </div>
      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs">
          <span className="text-muted-foreground">Compatibilité</span>
          <span className="font-semibold">{s.compatibility}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div className={`h-full ${scoreColor}`} style={{ width: `${s.compatibility}%` }} />
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <Link
          to="/profile/$id"
          params={{ id: s.id }}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:bg-accent"
        >
          <User className="h-4 w-4" /> Profil
        </Link>
        <button
          type="button"
          onClick={contact}
          disabled={contacting}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
        >
          <MessageCircle className="h-4 w-4" /> {contacting ? "Ouverture..." : "Contacter"}
        </button>
      </div>
    </div>
  );
}
