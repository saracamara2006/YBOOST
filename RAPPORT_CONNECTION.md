# Rapport connexion frontend-backend

Ce rapport explique en détail comment la connexion entre le frontend React/Vite/TanStack et le backend Node.js/Express a été mise en place dans le projet.

Le frontend se trouve dans :

```text
connect-flourish-ai-main/
```

Le backend se trouve dans :

```text
server/
```

L'objectif de la connexion était de remplacer l'ancienne logique locale/mock du frontend par de vrais appels HTTP vers l'API Express, avec authentification JWT et accès à Firebase Firestore côté backend.

## 1. Architecture générale

L'application fonctionne avec deux serveurs pendant le développement :

- **Frontend** : serveur Vite sur `http://localhost:3001`
- **Backend** : serveur Express sur `http://localhost:5000`

Le frontend ne parle jamais directement à Firebase. Il envoie des requêtes HTTP au backend. Le backend, lui, est connecté à Firebase Admin SDK et Firestore.

Flux général :

```text
Navigateur
   ↓
Frontend React/Vite
   ↓ requêtes HTTP fetch
Backend Express
   ↓
Firebase Admin SDK / Firestore
```

## 2. URL utilisée par le frontend pour appeler le backend

Fichier : **`connect-flourish-ai-main/src/lib/api.ts`**

```ts
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
```

Cette ligne définit l'URL de base de l'API backend.

Par défaut, le frontend appelle :

```text
http://localhost:5000/api
```

Donc quand le frontend appelle :

```ts
apiRequest("/auth/login")
```

la requête réelle envoyée est :

```text
http://localhost:5000/api/auth/login
```

Si un jour le backend est déployé ailleurs, il suffira de créer un fichier `.env` côté frontend avec :

```env
VITE_API_URL=https://mon-backend.com/api
```

## 3. Client API centralisé côté frontend

Un fichier a été créé pour centraliser tous les appels au backend :

```text
connect-flourish-ai-main/src/lib/api.ts
```

Extrait :

```ts
export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers = new Headers(options.headers);

  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error("Impossible de joindre le serveur backend");
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || data.error || "Request failed");
  }

  return data as T;
}
```

Ce fichier fait plusieurs choses importantes :

- construit l'URL complète du backend ;
- ajoute automatiquement `Content-Type: application/json` quand il y a un body ;
- ajoute automatiquement le token JWT dans le header `Authorization` ;
- transforme les réponses JSON ;
- affiche une erreur claire si le backend est inaccessible ;
- renvoie une erreur propre si le backend répond avec un statut HTTP d'erreur.

## 4. Stockage de la session utilisateur

Fichier : **`connect-flourish-ai-main/src/lib/auth.ts`**

Le frontend utilise `localStorage` pour stocker :

- le token JWT ;
- les informations utilisateur.

Clés utilisées :

```ts
const TOKEN_KEY = "sc_token";
const USER_KEY = "sc_user";
```

Fonction pour savoir si l'utilisateur est connecté :

```ts
export function isAuthed(): boolean {
  if (typeof window === "undefined") return false;
  return !!localStorage.getItem(TOKEN_KEY);
}
```

Fonction utilisée après un login/register réussi :

```ts
export function saveSession(token: string, user: User) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}
```

Le point important est que le frontend ne crée plus un faux token. Il sauvegarde maintenant le vrai token envoyé par le backend.

## 5. Connexion utilisateur : frontend vers backend

Fichier frontend : **`connect-flourish-ai-main/src/routes/login.tsx`**

Avant, la page login créait une fausse session locale. Maintenant, elle appelle le backend.

Extrait :

```tsx
const response = await apiRequest<{ token: string; user: User }>("/auth/login", {
  method: "POST",
  body: JSON.stringify(data),
});

saveSession(response.token, response.user);
toast.success("Connexion réussie !");
navigate({ to: "/dashboard" });
```

La route appelée côté backend est :

```text
POST /api/auth/login
```

Le body envoyé ressemble à :

```json
{
  "email": "test@example.com",
  "password": "Test1234"
}
```

Le backend répond avec :

```json
{
  "token": "jwt_token",
  "user": {
    "id": "id_firestore",
    "name": "Nom utilisateur",
    "email": "test@example.com"
  }
}
```

Le token est ensuite stocké dans `localStorage` sous la clé :

```text
sc_token
```

## 6. Inscription utilisateur : frontend vers backend

Fichier frontend : **`connect-flourish-ai-main/src/routes/register.tsx`**

L'inscription appelle maintenant le backend réel :

```tsx
const response = await apiRequest<{ token: string; user: User }>("/auth/register", {
  method: "POST",
  body: JSON.stringify({
    name: data.name,
    email: data.email,
    password: data.password,
    country: data.nationality,
    language: data.language,
    major: data.field,
  }),
});

saveSession(response.token, response.user);
toast.success("Compte créé avec succès !");
navigate({ to: "/dashboard" });
```

La route appelée côté backend est :

```text
POST /api/auth/register
```

Le frontend convertit certains champs pour correspondre au backend :

| Champ frontend | Champ backend |
|---|---|
| `nationality` | `country` |
| `field` | `major` |
| `language` | `language` |
| `name` | `name` |
| `email` | `email` |
| `password` | `password` |

## 7. Alignement de la validation mot de passe

Le backend impose une règle stricte pour les mots de passe :

- minimum 6 caractères ;
- au moins une majuscule ;
- au moins une minuscule ;
- au moins un chiffre.

Côté backend, cette règle est dans :

```text
server/middleware/validation.js
```

Extrait :

```js
if (!validator.matches(password, /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)) {
  return { valid: false, message: "Password must contain at least one uppercase letter, one lowercase letter, and one number" };
}
```

Pour éviter que le frontend accepte un mot de passe ensuite refusé par le backend, la même règle a été ajoutée côté frontend dans `register.tsx` :

```tsx
password: z
  .string()
  .min(6, "Min 6 caractères")
  .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Le mot de passe doit contenir une majuscule, une minuscule et un chiffre"),
```

Exemple de mot de passe valide :

```text
Test1234
```

## 8. Protection des routes frontend

Fichier : **`connect-flourish-ai-main/src/routes/_authenticated.tsx`**

Les pages privées du frontend vérifient la présence du token :

```tsx
beforeLoad: () => {
  if (typeof window !== "undefined" && !isAuthed()) {
    throw redirect({ to: "/login" });
  }
},
```

Si `sc_token` n'existe pas dans `localStorage`, l'utilisateur est renvoyé vers `/login`.

Cela protège les pages comme :

- `/dashboard`
- `/messages`
- `/profile/me`
- `/profile/edit`
- `/assistant`
- `/events`
- `/groups`

## 9. Protection des routes backend

Côté backend, les routes privées utilisent un middleware JWT.

Fichier : **`server/middleware/authMiddleware.js`**

```js
const header = req.headers.authorization;

if (!header) {
  return res.status(401).json({ message: "No token provided" });
}

const token = header.split(" ")[1];
```

Le backend attend un header comme :

```http
Authorization: Bearer <token>
```

Le token est vérifié avec :

```js
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = decoded;
next();
```

Après cela, les contrôleurs peuvent utiliser :

```js
req.user.id
```

pour identifier l'utilisateur connecté.

## 10. Exemple complet du flux login

Voici le flux complet quand l'utilisateur se connecte :

```text
1. L'utilisateur remplit email + mot de passe dans /login
2. Le frontend appelle apiRequest("/auth/login")
3. apiRequest envoie POST http://localhost:5000/api/auth/login
4. Le backend cherche l'utilisateur dans Firestore
5. Le backend compare le mot de passe avec bcrypt
6. Si tout est correct, le backend génère un JWT
7. Le backend renvoie { token, user }
8. Le frontend sauvegarde token + user dans localStorage
9. Le frontend redirige vers /dashboard
10. Les prochaines requêtes ajoutent automatiquement Authorization: Bearer <token>
```

## 11. Connexion de la messagerie HTTP

La messagerie côté frontend utilise maintenant le backend pour récupérer les vraies conversations Firestore.

### 11.1 Liste des conversations

Fichier : **`connect-flourish-ai-main/src/routes/_authenticated/messages.tsx`**

```tsx
apiRequest<{ conversations: Conversation[] }>("/messages/conversations")
  .then((data) => setConversations(data.conversations))
  .catch((error) => toast.error(error instanceof Error ? error.message : "Impossible de charger les conversations"));
```

Route backend appelée :

```text
GET /api/messages/conversations
```

Cette route est protégée par JWT. Le backend récupère uniquement les conversations où l'utilisateur connecté est dans `participants`.

Côté backend :

```js
const snapshot = await db
  .collection("conversations")
  .where("participants", "array-contains", myId)
  .orderBy("lastMessageAt", "desc")
  .get();
```

### 11.2 Lecture des messages d'une conversation

Fichier : **`connect-flourish-ai-main/src/routes/_authenticated/messages.$id.tsx`**

```tsx
apiRequest<{ messages: Message[] }>(`/messages/conversations/${id}`)
  .then((data) => setMsgs(data.messages))
  .catch((error) => toast.error(error instanceof Error ? error.message : "Impossible de charger les messages"));
```

Route backend appelée :

```text
GET /api/messages/conversations/:conversationId
```

Avant de renvoyer les messages, le backend vérifie que l'utilisateur connecté appartient bien à la conversation :

```js
const conv = convDoc.data();
if (!conv.participants.includes(myId)) {
  return res.status(403).json({ message: "Access denied" });
}
```

### 11.3 Envoi d'un message

Toujours dans `messages.$id.tsx` :

```tsx
const message = await apiRequest<Message>(`/messages/conversations/${id}`, {
  method: "POST",
  body: JSON.stringify({ text }),
});

setMsgs((current) => [...current, message]);
setText("");
```

Route backend appelée :

```text
POST /api/messages/conversations/:conversationId
```

Le backend :

- vérifie que le texte n'est pas vide ;
- vérifie que l'utilisateur est participant ;
- écrit le message dans Firestore ;
- met à jour `lastMessage`, `lastMessageAt` et `lastSenderId`.

## 12. Pourquoi certains boutons messages ont été corrigés

Certaines pages utilisaient encore des données mock avec des IDs comme :

```text
1
2
m1
```

Ces IDs ne correspondent pas forcément à de vraies conversations Firestore. Si on ouvrait directement :

```text
/messages/1
```

le backend pouvait répondre :

```text
Conversation not found
```

Pour éviter ces erreurs pendant les tests, les boutons issus des données mock affichent maintenant un message informatif :

```tsx
toast.info("Ouvrez une conversation existante depuis la page Messages.")
```

Les vraies conversations doivent être ouvertes depuis la page :

```text
/messages
```

car cette page charge les conversations réellement présentes dans Firestore.

## 13. CORS côté backend

Fichier : **`server/app.js`**

```js
app.use(cors({ origin: "*" }));
```

Cela permet au frontend lancé sur `http://localhost:3001` d'appeler le backend lancé sur `http://localhost:5000`.

Sans CORS, le navigateur bloquerait les appels API.

## 14. Variables nécessaires

### Backend

Le backend a besoin de :

```text
server/.env
```

avec au minimum :

```env
PORT=5000
JWT_SECRET=une_valeur_secrete
```

Il a aussi besoin de la clé Firebase :

```text
server/firebase/firebaseConfig.json
```

Ces fichiers ne doivent pas être publiés sur GitHub.

### Frontend

Le frontend peut fonctionner sans `.env` grâce à la valeur par défaut :

```ts
http://localhost:5000/api
```

Mais si besoin, on peut créer :

```text
connect-flourish-ai-main/.env
```

avec :

```env
VITE_API_URL=http://localhost:5000/api
```

## 15. Commandes pour lancer l'application

### Backend

Dans :

```text
server/
```

lancer :

```bash
npm run dev
```

Résultat attendu :

```text
Server running on port 5000
```

### Frontend

Dans :

```text
connect-flourish-ai-main/
```

lancer :

```bash
npm run dev
```

Résultat attendu :

```text
Local: http://localhost:3001/
```

## 16. Tests recommandés

1. Lancer le backend.
2. Lancer le frontend.
3. Ouvrir :

```text
http://localhost:3001
```

4. Nettoyer l'ancienne session si nécessaire :

```js
localStorage.clear()
```

5. Tester l'inscription avec un mot de passe valide :

```text
Test1234
```

6. Vérifier que l'utilisateur arrive sur `/dashboard`.
7. Se déconnecter si besoin, puis tester `/login`.
8. Aller sur `/messages`.
9. Si aucune conversation n'existe dans Firestore, la page peut afficher aucune conversation : c'est normal.

## 17. Sécurité de la connexion frontend-backend

La connexion est sécurisée par plusieurs mécanismes :

- le frontend ne stocke pas le mot de passe ;
- le backend hash les mots de passe avec bcrypt ;
- le backend génère un JWT après login/register ;
- le frontend envoie le JWT dans `Authorization: Bearer <token>` ;
- les routes privées backend vérifient le JWT ;
- les routes messages vérifient que l'utilisateur est bien participant ;
- les erreurs backend sont affichées proprement dans le frontend avec `toast.error`.

## 18. Résumé final

La connexion frontend-backend a été faite en ajoutant un client API centralisé côté frontend, en branchant les pages login/register sur les endpoints Express, en sauvegardant le vrai token JWT, puis en utilisant ce token automatiquement pour les routes protégées comme les messages.

Le backend reste responsable de la sécurité et de Firebase. Le frontend ne fait qu'appeler l'API et afficher les résultats.
