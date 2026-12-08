# Portfolio BTS SIO

Site portfolio pour étudiant·e BTS SIO (Services Informatiques aux Organisations, option SLAM) — vitrine professionnelle publique et support de présentation pour les épreuves E5/E6.

**Dépôt GitHub :** [github.com/jejixx/PortfolioTheTrueOne](https://github.com/jejixx/PortfolioTheTrueOne)

## Stack

- **Next.js 16** (App Router, Server Components, Server Actions)
- **TypeScript** (strict)
- **Tailwind CSS v4** (design tokens CSS)
- **Framer Motion** (animations, `prefers-reduced-motion`)
- **lucide-react** (icônes)
- **Resend** + **Zod** (formulaire de contact validé côté serveur)
- **Données du portfolio** : fichiers locaux typés (`src/data/*.ts`) et comptes rendus Markdown (`docs/*.md`)
- **PostgreSQL (Neon)** + **jose** : stockage des sessions administrateur (`auth_sessions`) et du journal des connexions (`login_attempts`)

## Prérequis

- **Node.js 20+** (recommandé : 22 LTS)
- **npm** 10+
- **Git**

---

## Démarrage en local (développement)

```bash
git clone https://github.com/jejixx/PortfolioTheTrueOne.git
cd PortfolioTheTrueOne
npm install
cp .env.example .env.local
```

Éditez `.env.local` (voir [Variables d'environnement](#variables-denvironnement)), puis :

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

---

## Variables d'environnement

Copiez `.env.example` vers `.env.local` (ne jamais committer `.env.local` ni `.env`).

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (SEO, sitemap, Open Graph, ex. `https://www.jejixx.fr`) |
| `DATABASE_URL` | Chaîne de connexion Postgres / Neon (`POSTGRES_URL` et `POSTGRES_URL_NON_POOLING` sont aussi reconnues) |
| `AUTH_USERNAME` | Identifiant de connexion à l'espace d'administration (`/admin/*`) |
| `AUTH_PASSWORD` | Mot de passe de connexion à l'espace d'administration |
| `AUTH_SECRET` | Clé secrète longue et aléatoire utilisée pour signer le JWT de session |
| `RESEND_API_KEY` | Clé API [Resend](https://resend.com) pour le formulaire de contact |
| `CONTACT_EMAIL` | Adresse qui reçoit les messages du formulaire |
| `RESEND_FROM` | Expéditeur (par défaut `Portfolio <onboarding@resend.dev>`) |

**Mode test Resend :** avec `onboarding@resend.dev`, les e-mails ne peuvent être envoyés **qu’à l’adresse du compte Resend** (souvent la même que `CONTACT_EMAIL`). Pour envoyer vers d’autres adresses, vérifiez un domaine sur [resend.com/domains](https://resend.com/domains).

### Contrôle d'accès & espace d'administration

- **Portfolio public :** l'ensemble du portfolio (`/`, `/a-propos`, `/stages`, `/projets`, `/competences`, `/veille`, `/contact`, `/rapports/*`, `robots.txt`, `sitemap.xml`) est accessible publiquement aux recruteurs et au jury.
- **Espace protégé (`/admin/*`) :** `src/proxy.ts` protège `/admin/:path*` et redirige vers `/login?from=...` si la session est absente, expirée ou révoquée.
- **Journal & révocation des sessions (Postgres / Neon) :**

```sql
CREATE TABLE login_attempts (
  id UUID PRIMARY KEY,
  username TEXT NOT NULL,
  ip TEXT NOT NULL,
  user_agent TEXT NOT NULL,
  success BOOLEAN NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE auth_sessions (
  id UUID PRIMARY KEY,
  username TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_activity_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  revoked_at TIMESTAMPTZ
);

CREATE INDEX auth_sessions_active_idx
  ON auth_sessions (id)
  WHERE revoked_at IS NULL;
```

Les sessions sont automatiquement invalidées après 10 minutes sans activité, et les tentatives de connexion échouées sont limitées à 5 essais par tranche de 15 minutes par adresse IP.

---

## Déploiement sur serveur Ubuntu (SSH)

Procédure pour héberger le site sur une machine Linux (VM, Raspberry Pi, VPS local, etc.).

### 1. Connexion SSH

```bash
ssh utilisateur@IP_DU_SERVEUR
# Exemple : ssh matthias@192.168.1.38
```

### 2. Installer les outils (une seule fois)

```bash
sudo apt update
sudo apt install -y git curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
node -v
npm -v
```

### 3. Cloner le projet

```bash
cd ~
git clone https://github.com/jejixx/PortfolioTheTrueOne.git
cd PortfolioTheTrueOne
```

> Ne copiez **jamais** le dossier `node_modules` depuis Windows : faites toujours `npm install` sur Linux.

### 4. Configurer l'environnement

```bash
cp .env.example .env.local
nano .env.local
```

Exemple pour un serveur en `192.168.1.38` :

```env
NEXT_PUBLIC_SITE_URL=http://192.168.1.38:3000
DATABASE_URL=postgresql://user:password@host/db?sslmode=require
AUTH_USERNAME=admin
AUTH_PASSWORD=mot_de_passe_robuste
AUTH_SECRET=cle_secrete_aleatoire_longue
RESEND_API_KEY=re_votre_cle
CONTACT_EMAIL=contactcolinmatthias9@gmail.com
RESEND_FROM=Portfolio <onboarding@resend.dev>
```

### 5. Installer les dépendances et builder

**Toujours** dans le dossier qui contient `package.json` :

```bash
cd ~/PortfolioTheTrueOne
npm install
npm run build
```

### 6. Lancer en production avec PM2

```bash
pm2 delete portfolio 2>/dev/null
pm2 start npm --name portfolio --cwd ~/PortfolioTheTrueOne -- start
pm2 save
pm2 startup
```

---

## Déploiement public (Vercel)

Pour un site accessible **depuis n’importe où** (HTTPS, URL stable) :

1. Poussez le dépôt sur GitHub.
2. Importez le projet sur [vercel.com](https://vercel.com) (compte GitHub).
3. Framework : **Next.js** (détection automatique).
4. Dans **Settings → Functions**, privilégiez la région **`cdg1` (Paris)** pour réduire la latence en France.
5. Variables d’environnement (**Settings → Environment Variables**) :
   - `NEXT_PUBLIC_SITE_URL` = `https://www.jejixx.fr`
   - `DATABASE_URL` (connectée à votre base Neon / Vercel Postgres)
   - `AUTH_USERNAME`
   - `AUTH_PASSWORD`
   - `AUTH_SECRET`
   - `RESEND_API_KEY`
   - `CONTACT_EMAIL`
   - `RESEND_FROM`
6. Déployez — chaque `git push` redéploie automatiquement.

---

## Personnalisation du contenu

### Configuration globale

Éditez **`src/config/site.ts`** : nom, option (`SLAM` ou `SISR`), e-mail affiché, liens sociaux, chemin du CV.

### Projets

1. Ouvrez **`src/data/projects.ts`**
2. Dupliquez un objet existant dans le tableau `projects`
3. Ajoutez une image dans `public/images/projects/`
4. Le slug définit l’URL : `/projets/[slug]`

### Stages & rapports

- **`src/data/stages.ts`** — URL : `/stages/[slug]`
- **`docs/*.md`** — fiches hebdomadaires rendues sur `/rapports/[slug]`

### Compétences, référentiel & veille

- **`src/data/skills.ts`** — barres de compétences par catégorie
- **`src/data/competences.ts`** — blocs BTS SIO RNCP35340 (1, 2, 3)
- **`src/data/veille.ts`** — thématique, méthodologie et synthèses de veille BTS SIO

### À propos & CV

- **`src/data/about.ts`** — bio, formation, expériences professionnelles, langues, centres d'intérêt
- **`public/cv.pdf`** — CV téléchargeable

---

## Scripts npm

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement (Turbopack) |
| `npm run build` | Build de production (obligatoire avant `start`) |
| `npm run start` | Serveur production (port 3000) |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |

---

## Structure des dossiers

```text
src/
├── app/              # Pages App Router (/login, /admin/connexions, /veille, /rapports/[slug], etc.)
├── components/       # UI, layout, cartes, features
├── config/site.ts    # Configuration unique
├── data/             # Contenu éditable (projects, stages, skills, competences, about, veille)
├── lib/              # Utilitaires, DB, auth, SEO, e-mail, thème
└── types/            # Types TypeScript
docs/                 # Rapports hebdomadaires Markdown
public/
├── cv.pdf
└── images/
```
