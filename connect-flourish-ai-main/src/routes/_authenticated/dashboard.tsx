import { createFileRoute, Link } from "@tanstack/react-router";
import { getUser } from "@/lib/auth";
import { students, conversations, events } from "@/lib/mockData";
import { Heart, MessageCircle, Calendar, TrendingUp } from "lucide-react";
import { StudentCard } from "@/components/StudentCard";
import { EventCard } from "@/components/EventCard";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const user = getUser();
  const stats = [
    { label: "Nouveaux matches", value: 12, icon: Heart, color: "text-primary", bg: "bg-primary/10" },
    { label: "Messages non lus", value: 3, icon: MessageCircle, color: "text-secondary", bg: "bg-secondary/10" },
    { label: "Événements à venir", value: 5, icon: Calendar, color: "text-accent", bg: "bg-accent/10" },
    { label: "Profil complété", value: "75%", icon: TrendingUp, color: "text-primary-soft", bg: "bg-primary-soft/10" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Bonjour {user.name} 👋</h1>
        <p className="mt-1 text-muted-foreground">Voici votre activité du jour.</p>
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
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {students.slice(0, 3).map((s) => <StudentCard key={s.id} s={s} />)}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Messages récents</h2>
            <Link to="/messages" className="text-sm font-medium text-primary hover:underline">Tout voir</Link>
          </div>
          <div className="space-y-2 rounded-2xl border bg-card p-2 shadow-card">
            {conversations.slice(0, 3).map((c) => (
              <Link
                key={c.id}
                to="/messages/$id"
                params={{ id: c.id }}
                className="flex items-center gap-3 rounded-lg p-3 hover:bg-accent"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-lg">
                  {c.flag}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="truncate font-semibold">{c.name}</p>
                    <span className="text-xs text-muted-foreground">{c.time}</span>
                  </div>
                  <p className="truncate text-sm text-muted-foreground">{c.lastMessage}</p>
                </div>
                {c.unread > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {c.unread}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Événements à venir</h2>
            <Link to="/events" className="text-sm font-medium text-primary hover:underline">Tout voir</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {events.slice(0, 2).map((e) => <EventCard key={e.id} e={e} />)}
          </div>
        </section>
      </div>
    </div>
  );
}
