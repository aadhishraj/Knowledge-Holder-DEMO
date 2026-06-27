# Knowledge App — Next.js Full-Stack

> **Capture. Organize. Learn.**  
> A production-ready Next.js (App Router) landing page + app shell for the Knowledge App Chrome Extension.

---

## 🗂 Project Structure

```
knowledge-app-next/
├── app/
│   ├── api/
│   │   ├── items/
│   │   │   ├── route.ts          # GET (list) + POST (create) items
│   │   │   └── [id]/route.ts     # PATCH + DELETE single item
│   │   ├── waitlist/route.ts     # Waitlist join + count
│   │   └── stats/route.ts        # Dynamic stats
│   ├── docs/
│   │   ├── page.tsx              # /docs route (server component)
│   │   └── DocsClient.tsx        # Docs UI (sticky sidebar + scroll spy)
│   ├── globals.css               # Tailwind + custom tokens
│   ├── layout.tsx                # Root layout + ThemeProvider
│   └── page.tsx                  # Home (server component)
├── components/
│   ├── three/
│   │   └── HeroCanvas.tsx        # React Three Fiber — particles + sphere
│   ├── ui/
│   │   └── FadeIn.tsx            # IntersectionObserver scroll reveal
│   ├── Navbar.tsx
│   ├── Hero.tsx                  # Live stats from /api/stats
│   ├── Features.tsx
│   ├── HowItWorks.tsx
│   ├── PreviewSection.tsx        # Live data from /api/items
│   ├── Comparison.tsx
│   ├── CtaSection.tsx            # Waitlist form → /api/waitlist
│   ├── Footer.tsx
│   ├── DevModal.tsx              # Profile modal + typing animation
│   └── ThemeProvider.tsx         # Dark/light mode context
├── lib/
│   ├── mongodb.ts                # Singleton Mongoose connection
│   └── types.ts                  # Shared TypeScript interfaces
├── models/
│   ├── Item.ts                   # Mongoose Item model
│   └── Waitlist.ts               # Mongoose Waitlist model
├── public/
├── .env.local.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## ⚡ Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
MONGODB_URI=mongodb://localhost:27017/knowledge-app
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Start MongoDB

```bash
# Option A — local MongoDB
mongod

# Option B — MongoDB Atlas (cloud)
# Use the connection string from Atlas in MONGODB_URI
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🚀

---

## 🗄 Database

### Models

**Item** — `/models/Item.ts`
| Field      | Type     | Values                                          |
|------------|----------|-------------------------------------------------|
| title      | string   | required                                        |
| type       | string   | `article` `youtube` `product` `note`            |
| url        | string   | optional                                        |
| tags       | string[] | default `[]`                                    |
| status     | string   | `saved` `want_to_buy` `comparing` `purchased`   |
| note       | string   | optional                                        |
| collection | string   | default `All Items`                             |

**Waitlist** — `/models/Waitlist.ts`
| Field | Type   |
|-------|--------|
| email | string |
| source | string |

> **Seed data**: On first GET `/api/items`, if the collection is empty, 6 demo items are automatically inserted.

---

## 🔌 API Routes

| Method | Route              | Description             |
|--------|--------------------|-------------------------|
| GET    | `/api/items`       | List all items          |
| POST   | `/api/items`       | Create new item         |
| PATCH  | `/api/items/[id]`  | Update item             |
| DELETE | `/api/items/[id]`  | Delete item             |
| POST   | `/api/waitlist`    | Join waitlist           |
| GET    | `/api/waitlist`    | Get waitlist count      |
| GET    | `/api/stats`       | Get dynamic stats       |

### Example — Create Item

```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Art of Clean Code",
    "type": "article",
    "url": "https://example.com",
    "tags": ["#dev", "#clean-code"],
    "status": "saved",
    "collection": "Learning"
  }'
```

---

## 🎨 Tech Stack

| Layer     | Tech                              |
|-----------|-----------------------------------|
| Framework | Next.js 14 (App Router)           |
| Language  | TypeScript                        |
| Styling   | Tailwind CSS                      |
| Database  | MongoDB + Mongoose                |
| 3D        | React Three Fiber + Three.js      |
| Fonts     | Instrument Serif + DM Sans        |

---

## 🚀 Deploy to Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option B — GitHub Integration

1. Push to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Add environment variable:
   - `MONGODB_URI` → your MongoDB Atlas connection string
5. Click **Deploy**

> **MongoDB Atlas setup:**  
> 1. Create free cluster at [mongodb.com/atlas](https://cloud.mongodb.com)  
> 2. Create a database user  
> 3. Whitelist `0.0.0.0/0` in Network Access (for Vercel)  
> 4. Copy the connection string into Vercel env vars

---

## 🧩 Key Features

- ✅ **Dark / Light mode** — system preference + localStorage persistence
- ✅ **React Three Fiber** — floating particles + wireframe sphere (lazy loaded, SSR-disabled)
- ✅ **Live data** — PreviewSection fetches real items from MongoDB
- ✅ **Waitlist form** — persists emails to MongoDB
- ✅ **Scroll animations** — IntersectionObserver-based FadeIn component
- ✅ **Developer modal** — typing animation, social links, pause-on-hover
- ✅ **Docs page** — `/docs` with sticky sidebar + scroll spy
- ✅ **Server components** — layout, page, docs page all server-rendered
- ✅ **API routes** — full CRUD for items, waitlist, stats
- ✅ **TypeScript** — strict mode, shared types in `/lib/types.ts`

---

## 👤 Developer

Built by **Aadhish Raj**  
Click the footer credit on the landing page to open the developer profile modal.
