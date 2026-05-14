import { useState } from "react";
import { MapPin, Calendar, Users } from "lucide-react";
import { toast } from "sonner";
import { formatActivityDate, getActivityCategory, joinActivity, leaveActivity, type Activity } from "@/services/activitiesApi";

export function EventCard({ e, joined = false, onMembershipChange }: { e: Activity; joined?: boolean; onMembershipChange?: () => void }) {
  const [isJoined, setIsJoined] = useState(joined);
  const [loading, setLoading] = useState(false);
  const category = getActivityCategory(e);

  const toggle = async () => {
    setLoading(true);
    try {
      if (isJoined) {
        await leaveActivity(e.id);
        setIsJoined(false);
        toast.success("Désinscrit de l'activité");
      } else {
        await joinActivity(e.id);
        setIsJoined(true);
        toast.success("Inscription confirmée !");
      }
      onMembershipChange?.();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Impossible de mettre à jour l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-card transition-all hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex h-32 items-center justify-center bg-linear-to-br from-primary via-primary-soft to-background text-5xl">
        {category === "Sportif" ? "⚽" : category === "Académique" ? "📚" : category === "Culturel" ? "🎨" : "🎉"}
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-semibold">{e.title}</h3>
          <span className="shrink-0 rounded-full bg-primary-soft/20 px-2 py-0.5 text-xs font-semibold text-primary">
            {category}
          </span>
        </div>
        <div className="space-y-1 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{formatActivityDate(e.startDate)}</div>
          <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{e.location || "Lieu à confirmer"}</div>
          <div className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" />{e.currentParticipants || 0} participants</div>
        </div>
        <button
          onClick={toggle}
          disabled={loading}
          className={`mt-4 w-full rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            isJoined
              ? "bg-success text-success-foreground"
              : "bg-primary text-primary-foreground hover:opacity-90"
          }`}
        >
          {loading ? "Mise à jour..." : isJoined ? "Inscrit ✓" : "S'inscrire"}
        </button>
      </div>
    </div>
  );
}
