import { createFileRoute, Link } from "@tanstack/react-router";
import { getUser } from "@/lib/auth";
import { getMe, type UserProfile } from "@/services/usersApi";
import { Pencil, GraduationCap } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/profile/me")({
  component: MyProfile,
});

function MyProfile() {
  const [u, setUser] = useState<UserProfile>(() => {
    const cached = getUser();
    return {
      id: cached.id || "",
      name: cached.name,
      email: cached.email,
      country: cached.country || cached.nationality,
      language: cached.language,
      major: cached.major || cached.field,
      interests: cached.interests,
      bio: cached.bio,
      role: cached.isMentor ? "mentor" : undefined,
    };
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMe()
      .then(setUser)
      .catch((error) => toast.error(error instanceof Error ? error.message : "Impossible de charger le profil"))
      .finally(() => setLoading(false));
  }, []);

  const initials = u.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  const interests = u.interests || [];
  const langs = u.language ? [u.language] : [];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border bg-card p-6 shadow-card">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <div className="relative">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary-soft text-3xl font-bold text-primary">
              {initials}
            </div>
            <Link to="/profile/edit" className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft hover:opacity-90">
              <Pencil className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-bold">{u.name}</h1>
            <p className="text-sm text-muted-foreground">{u.country || "—"} · {loading ? "Chargement..." : "Profil étudiant"}</p>
            <p className="mt-1 text-sm font-medium">{u.major || "Étudiant"}</p>
            {u.role === "mentor" && (
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-warning/15 px-3 py-1 text-xs font-semibold text-warning">
                <GraduationCap className="h-3.5 w-3.5" /> Mentor
              </span>
            )}
          </div>
          <Link to="/profile/edit" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
            Modifier mon profil
          </Link>
        </div>

        <div className="mt-6 border-t pt-6">
          <h2 className="text-sm font-semibold text-muted-foreground">Biographie</h2>
          <p className="mt-2 text-sm">{u.bio || "Ajoutez une biographie pour vous présenter à la communauté."}</p>
        </div>

        <div className="mt-6">
          <h2 className="text-sm font-semibold text-muted-foreground">Centres d'intérêt</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {interests.length > 0 ? interests.map((i) => (
              <span key={i} className="rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary">{i}</span>
            )) : <span className="text-sm text-muted-foreground">Aucun centre d'intérêt renseigné.</span>}
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-sm font-semibold text-muted-foreground">Langues parlées</h2>
          <div className="mt-2 space-y-2">
            {langs.length > 0 ? langs.map((l, i) => (
              <div key={l} className="flex items-center justify-between rounded-lg bg-muted px-3 py-2 text-sm">
                <span className="font-medium">{l}</span>
                <span className="text-xs text-muted-foreground">{i === 0 ? "Natif" : "Courant"}</span>
              </div>
            )) : <span className="text-sm text-muted-foreground">Aucune langue renseignée.</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
