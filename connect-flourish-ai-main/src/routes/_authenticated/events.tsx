import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { EventCard } from "@/components/EventCard";
import { getActivities, getActivityCategory, type Activity } from "@/services/activitiesApi";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/events")({
  component: Events,
});

const cats = ["Tous", "Culturel", "Sportif", "Académique", "Social", "event", "club", "activity"] as const;

function Events() {
  const [cat, setCat] = useState<(typeof cats)[number]>("Tous");
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  const loadActivities = () => {
    setLoading(true);
    getActivities()
      .then(setActivities)
      .catch((error) => toast.error(error instanceof Error ? error.message : "Impossible de charger les activités"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadActivities();
  }, []);

  const list = useMemo(() => {
    return cat === "Tous" ? activities : activities.filter((activity) => {
      const category = getActivityCategory(activity);
      return category === cat || activity.type === cat || activity.tags?.includes(cat);
    });
  }, [activities, cat]);

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Événements recommandés</h1>
          <p className="mt-1 text-muted-foreground">Rencontres, sport, culture — il y en a pour tous.</p>
        </div>
        <button
          onClick={() => toast.info("La création d'activité sera connectée quand POST /api/activities sera ajouté au backend.")}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          <Plus className="h-4 w-4" /> Créer un événement
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              cat === c ? "bg-primary text-primary-foreground" : "bg-card border text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center rounded-2xl border bg-card py-16 text-center">
          <Search className="mb-3 h-10 w-10 text-muted-foreground" />
          <p className="font-semibold">Chargement des activités...</p>
        </div>
      ) : list.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border bg-card py-16 text-center">
          <Search className="mb-3 h-10 w-10 text-muted-foreground" />
          <p className="font-semibold">Aucune activité trouvée</p>
          <p className="text-sm text-muted-foreground">Essayez un autre filtre ou ajoutez des activités dans Firestore.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((e) => <EventCard key={e.id} e={e} onMembershipChange={loadActivities} />)}
        </div>
      )}
    </div>
  );
}
