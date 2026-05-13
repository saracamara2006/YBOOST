import type { EventItem } from "@/lib/mockData";
import { MapPin, Calendar, Users } from "lucide-react";
import { toast } from "sonner";
import { useJoined, toggleJoined } from "@/lib/eventsStore";

const categoryStyles: Record<EventItem["category"], string> = {
  Culturel: "bg-primary-soft/20 text-primary",
  Sportif: "bg-secondary/20 text-secondary",
  Académique: "bg-primary/15 text-primary",
  Social: "bg-accent/20 text-accent-foreground",
};

const categoryGradients: Record<EventItem["category"], string> = {
  Culturel: "from-primary via-primary-soft to-background",
  Sportif: "from-secondary via-primary to-background",
  Académique: "from-primary via-primary-soft to-secondary",
  Social: "from-accent via-primary to-background",
};

export function EventCard({ e }: { e: EventItem; defaultJoined?: boolean }) {
  const joinedList = useJoined();
  const joined = joinedList.includes(e.id);
  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-card transition-all hover:-translate-y-0.5 hover:shadow-soft">
      <div className={`flex h-32 items-center justify-center bg-linear-to-br text-5xl ${categoryGradients[e.category]}`}>
        {e.emoji}
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-semibold">{e.title}</h3>
          <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${categoryStyles[e.category]}`}>
            {e.category}
          </span>
        </div>
        <div className="space-y-1 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{e.date}</div>
          <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{e.location}</div>
          <div className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" />{e.participants} participants</div>
        </div>
        <button
          onClick={() => {
            const now = toggleJoined(e.id);
            toast.success(now ? "Inscription confirmée !" : "Désinscrit de l'événement");
          }}
          className={`mt-4 w-full rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            joined
              ? "bg-success text-success-foreground"
              : "bg-primary text-primary-foreground hover:opacity-90"
          }`}
        >
          {joined ? "Inscrit ✓" : "S'inscrire"}
        </button>
      </div>
    </div>
  );
}
