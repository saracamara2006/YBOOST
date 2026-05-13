export type Student = {
  id: string;
  name: string;
  nationality: string;
  flag: string;
  field: string;
  university: string;
  languages: string[];
  interests: string[];
  bio: string;
  compatibility: number;
  isMentor?: boolean;
  expertise?: string;
  availability?: string;
};

export const students: Student[] = [
  { id: "1", name: "Amira Khalil", nationality: "Maroc", flag: "🇲🇦", field: "Informatique", university: "Sorbonne", languages: ["Français", "Arabe", "Anglais"], interests: ["Tech", "Musique", "Voyage"], bio: "Passionnée par l'IA et la culture web. J'adore rencontrer du monde.", compatibility: 92 },
  { id: "2", name: "Liu Wei", nationality: "Chine", flag: "🇨🇳", field: "Économie", university: "Dauphine", languages: ["Chinois", "Anglais", "Français"], interests: ["Cinéma", "Cuisine", "Photographie"], bio: "Étudiant en master, fan de photographie urbaine.", compatibility: 78 },
  { id: "3", name: "Carlos Mendoza", nationality: "Mexique", flag: "🇲🇽", field: "Architecture", university: "Beaux-Arts", languages: ["Espagnol", "Anglais", "Français"], interests: ["Art", "Voyage", "Sport"], bio: "Architecte en devenir, fou de design et de skate.", compatibility: 85 },
  { id: "4", name: "Sofia Rossi", nationality: "Italie", flag: "🇮🇹", field: "Littérature", university: "Sorbonne", languages: ["Italien", "Français", "Anglais"], interests: ["Littérature", "Cinéma", "Cuisine"], bio: "Lectrice compulsive et cuisinière du dimanche.", compatibility: 88 },
  { id: "5", name: "Kenji Tanaka", nationality: "Japon", flag: "🇯🇵", field: "Design", university: "ENSAD", languages: ["Japonais", "Anglais"], interests: ["Art", "Gaming", "Tech"], bio: "Designer UI passionné par le minimalisme.", compatibility: 73 },
  { id: "6", name: "Aïssatou Diop", nationality: "Sénégal", flag: "🇸🇳", field: "Médecine", university: "Paris-Cité", languages: ["Français", "Wolof", "Anglais"], interests: ["Sport", "Musique", "Voyage"], bio: "Future médecin, marathonienne le week-end.", compatibility: 81 },
];

export const mentors: Student[] = [
  { id: "m1", name: "Dr. Elena Petrova", nationality: "Russie", flag: "🇷🇺", field: "Recherche IA", university: "École Polytechnique", languages: ["Russe", "Anglais", "Français"], interests: ["Tech", "Recherche"], bio: "Chercheuse en IA, 8 ans d'expérience en mentorat.", compatibility: 95, isMentor: true, expertise: "Intelligence Artificielle", availability: "Disponible" },
  { id: "m2", name: "Ahmed Benali", nationality: "Tunisie", flag: "🇹🇳", field: "Finance", university: "HEC Paris", languages: ["Arabe", "Français", "Anglais"], interests: ["Finance", "Voyage"], bio: "Analyste financier senior, j'aide les étudiants étrangers.", compatibility: 89, isMentor: true, expertise: "Finance & Banque", availability: "Disponible" },
  { id: "m3", name: "Maria Silva", nationality: "Brésil", flag: "🇧🇷", field: "Médecine", university: "Paris-Cité", languages: ["Portugais", "Français"], interests: ["Médecine", "Sport"], bio: "Médecin résidente, accompagne les étudiants en santé.", compatibility: 84, isMentor: true, expertise: "Études médicales", availability: "Limitée" },
  { id: "m4", name: "James O'Connor", nationality: "Irlande", flag: "🇮🇪", field: "Droit", university: "Assas", languages: ["Anglais", "Français"], interests: ["Droit", "Littérature"], bio: "Avocat, spécialiste droit des étrangers.", compatibility: 79, isMentor: true, expertise: "Droit & Démarches", availability: "Disponible" },
];

export type EventItem = {
  id: string;
  title: string;
  date: string;
  location: string;
  category: "Culturel" | "Sportif" | "Académique" | "Social";
  participants: number;
  emoji: string;
};

export const events: EventItem[] = [
  { id: "e1", title: "Soirée internationale", date: "12 mai 2026", location: "Campus Sorbonne", category: "Social", participants: 142, emoji: "🎉" },
  { id: "e2", title: "Tournoi de foot inter-fac", date: "15 mai 2026", location: "Stade Charléty", category: "Sportif", participants: 86, emoji: "⚽" },
  { id: "e3", title: "Conférence IA & Futur", date: "18 mai 2026", location: "Amphi Richelieu", category: "Académique", participants: 320, emoji: "🤖" },
  { id: "e4", title: "Visite Musée d'Orsay", date: "20 mai 2026", location: "Musée d'Orsay", category: "Culturel", participants: 35, emoji: "🎨" },
  { id: "e5", title: "Atelier cuisine du monde", date: "22 mai 2026", location: "Maison des étudiants", category: "Social", participants: 28, emoji: "🍜" },
  { id: "e6", title: "Hackathon étudiant", date: "25 mai 2026", location: "Station F", category: "Académique", participants: 210, emoji: "💻" },
];

export type Group = {
  id: string;
  name: string;
  description: string;
  emoji: string;
  language: string;
  members: number;
};

export const groups: Group[] = [
  { id: "g1", name: "Francophones du monde", description: "Échanger en français entre étudiants internationaux", emoji: "🌍", language: "Français", members: 1240 },
  { id: "g2", name: "Tech & Code Paris", description: "Pour les passionnés de programmation", emoji: "💻", language: "Anglais", members: 890 },
  { id: "g3", name: "Cuisine du monde", description: "Partage de recettes et soirées dégustation", emoji: "🍳", language: "Français", members: 432 },
  { id: "g4", name: "Sport & Fitness", description: "Séances en groupe, running, foot, basket", emoji: "🏃", language: "Anglais", members: 678 },
  { id: "g5", name: "Cinéphiles internationaux", description: "VO, festivals, débats sur le cinéma", emoji: "🎬", language: "Français", members: 312 },
  { id: "g6", name: "Photo Paris", description: "Balades photo et expositions", emoji: "📷", language: "Anglais", members: 245 },
];

export type Conversation = {
  id: string;
  name: string;
  flag: string;
  lastMessage: string;
  time: string;
  unread: number;
  online?: boolean;
};

export const conversations: Conversation[] = [
  { id: "1", name: "Amira Khalil", flag: "🇲🇦", lastMessage: "On se voit demain à la BU ?", time: "10:32", unread: 2, online: true },
  { id: "2", name: "Liu Wei", flag: "🇨🇳", lastMessage: "Merci pour les notes du cours !", time: "Hier", unread: 0, online: false },
  { id: "3", name: "Sofia Rossi", flag: "🇮🇹", lastMessage: "Tu viens à la soirée internationale ?", time: "Hier", unread: 1, online: true },
  { id: "4", name: "Carlos Mendoza", flag: "🇲🇽", lastMessage: "Parfait, à vendredi.", time: "Lun", unread: 0, online: false },
];

export type ChatMessage = { id: string; from: "me" | "them"; text: string; time: string };

export const chatMessages: Record<string, ChatMessage[]> = {
  "1": [
    { id: "1", from: "them", text: "Salut ! Comment ça va ?", time: "10:20" },
    { id: "2", from: "me", text: "Très bien merci, et toi ?", time: "10:22" },
    { id: "3", from: "them", text: "Super ! Tu travailles sur le projet d'algo ?", time: "10:25" },
    { id: "4", from: "me", text: "Oui je galère un peu sur le tri rapide", time: "10:27" },
    { id: "5", from: "them", text: "Je peux t'aider si tu veux", time: "10:30" },
    { id: "6", from: "them", text: "On se voit demain à la BU ?", time: "10:32" },
  ],
};

export const countries = ["France", "Maroc", "Tunisie", "Algérie", "Sénégal", "Côte d'Ivoire", "Chine", "Japon", "Corée du Sud", "Vietnam", "Inde", "Brésil", "Mexique", "Argentine", "Italie", "Espagne", "Portugal", "Allemagne", "Royaume-Uni", "Irlande", "États-Unis", "Canada", "Russie"];
export const languages = ["Français", "Anglais", "Espagnol", "Arabe", "Chinois", "Japonais", "Italien", "Allemand", "Portugais", "Russe", "Wolof"];
export const interestsList = ["Sport", "Musique", "Tech", "Art", "Voyage", "Gaming", "Cuisine", "Cinéma", "Photographie", "Littérature"];
export const fields = ["Informatique", "Économie", "Médecine", "Droit", "Architecture", "Design", "Littérature", "Ingénierie", "Sciences politiques", "Arts"];
