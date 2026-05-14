import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { getUser } from "@/lib/auth";
import { getMe, type UserProfile } from "@/services/usersApi";
import { getSuggestions, type StudentCardProfile } from "@/services/matchApi";
import { getConversations, type Conversation } from "@/services/messagesApi";
import { getActivityRecommendations, formatActivityDate, getActivityCategory, type Activity } from "@/services/activitiesApi";
import { Heart, MessageCircle, Calendar, TrendingUp, MapPin, Users } from "lucide-react";
import { StudentCard } from "@/components/StudentCard";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const cachedUser = getUser();
  const [user, setUser] = useState<UserProfile>({
    id: cachedUser.id || "",
    name: cachedUser.name,
    email: cachedUser.email,
    country: cachedUser.country || cachedUser.nationality,
    language: cachedUser.language,
    major: cachedUser.major || cachedUser.field,
    interests: cachedUser.interests,
    bio: cachedUser.bio,
  });
  const [suggestions, setSuggestions] = useState<StudentCardProfile[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getMe(),
      getSuggestions(),
      getConversations(),
      getActivityRecommendations(),
    ])
      .then(([profile, nextSuggestions, nextConversations, nextActivities]) => {
        setUser(profile);
        setSuggestions(nextSuggestions);
        setConversations(nextConversations);
        setActivities(nextActivities);
      })
      .catch((error) => toast.error(error instanceof Error ? error.message : "Impossible de charger le dashboard"))
      .finally(() => setLoading(false));
  }, []);

  const profileCompletion = useMemo(() => {
    const fields = [user.name, user.country, user.language, user.major, user.bio, user.interests?.length ? "interests" : ""];
    return Math.round((fields.filter(Boolean).length / fields.length) * 100);
  }, [user]);

  const stats = [
    { label: "Nouveaux matches", value: suggestions.length, icon: Heart, color: "text-primary", bg: "bg-primary/10" },
    { label: "Conversations", value: conversations.length, icon: MessageCircle, color: "text-secondary", bg: "bg-secondary/10" },
    { label: "Activités recommandées", value: activities.length, icon: Calendar, color: "text-accent", bg: "bg-accent/10" },
    { label: "Profil complété", value: `${profileCompletion}%`, icon: TrendingUp, color: "text-primary-soft", bg: "bg-primary-soft/10" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Bonjour {user.name} 👋</h1>
        <p className="mt-1 text-muted-foreground">{loading ? "Chargement de votre activité..." : "Voici votre activité du jour."}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-2xl border bg-card p-5 shadow-card">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${s.bg}`}>
                <Icon className={`h-5 w-5 ${s.color}`} />
              </div>
              <p className="mt-3 text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          );
        })}
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Suggestions du jour</h2>
          <Link to="/discover" className="text-sm font-medium text-primary hover:underline">Tout voir</Link>
        </div>
        {suggestions.length === 0 ? (
          <EmptyCard text={loading ? "Chargement des suggestions..." : "Aucune suggestion disponible pour le moment."} />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {suggestions.slice(0, 3).map((s) => <StudentCard key={s.id} s={s} />)}
          </div>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Messages récents</h2>
            <Link to="/messages" className="text-sm font-medium text-primary hover:underline">Tout voir</Link>
          </div>
          <div className="space-y-2 rounded-2xl border bg-card p-2 shadow-card">
            {conversations.length === 0 ? (
              <p className="p-4 text-sm text-muted-foreground">{loading ? "Chargement des conversations..." : "Aucune conversation récente."}</p>
            ) : conversations.slice(0, 3).map((c) => {
              const participant = Object.values(c.participantsInfo || {})[0];
              return (
                <Link
                  key={c.id}
                  to="/messages/$id"
                  params={{ id: c.id }}
                  className="flex items-center gap-3 rounded-lg p-3 hover:bg-accent"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-sm font-bold text-primary">
                    {(participant?.name || "M").slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{participant?.name || "Conversation"}</p>
                    <p className="truncate text-sm text-muted-foreground">{c.lastMessage || "Aucun message pour le moment"}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Activités recommandées</h2>
            <Link to="/events" className="text-sm font-medium text-primary hover:underline">Tout voir</Link>
          </div>
          {activities.length === 0 ? (
            <EmptyCard text={loading ? "Chargement des activités..." : "Aucune activité recommandée pour le moment."} />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {activities.slice(0, 2).map((activity) => (
                <div key={activity.id} className="rounded-2xl border bg-card p-5 shadow-card">
                  <span className="rounded-full bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary">
                    {getActivityCategory(activity)}
                  </span>
                  <h3 className="mt-3 font-semibold">{activity.title}</h3>
                  <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{formatActivityDate(activity.startDate)}</div>
                    <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{activity.location || "Lieu à confirmer"}</div>
                    <div className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" />{activity.currentParticipants || 0} participants</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function EmptyCard({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border bg-card p-6 text-sm text-muted-foreground shadow-card">
      {text}
    </div>
  );
}
