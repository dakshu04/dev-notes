# 📒 DevNotes – Collaborative Markdown Note-Taking App  

A full-stack **Next.js + TypeScript** application for writing, editing, and sharing markdown notes.  
Built with **Clerk authentication**, **Prisma + PostgreSQL**, and styled with **TailwindCSS + shadcn/ui**.  

---

## 🚀 Features  

- 🔐 User authentication (Clerk)  
- 📝 Create, edit, delete markdown notes  
- 🌍 Share public/private notes with a unique URL  
- 💾 Autosave using **Next.js Server Actions**  
- 🌓 Dark/Light mode toggle  
- ⚡ Optimized with SSR (public notes), CSR (editor), and ISR (caching)  
- 🛡️ Middleware for route protection  
- 🎨 Styled with TailwindCSS + shadcn/ui components  

---

## 🛠️ Tech Stack  

**Frontend**  
- Next.js (App Router) + TypeScript  
- TailwindCSS + shadcn/ui  
- react-markdown (Markdown rendering)  
- next-themes (dark/light mode)  

**Backend**  
- Next.js API Routes + Server Actions  
- Prisma ORM  

**Database**  
- PostgreSQL (via Supabase/Railway/Neon)  

**Authentication**  
- Clerk (email/password, Google, GitHub login)  

**Deployment**  
- Vercel (Next.js hosting)  
- Supabase/Railway for DB hosting  

---

## 📚 What You’ll Learn  

By building this project, you’ll gain hands-on experience with:  

### 🔹 Next.js  
- App Router (server + client components)  
- API Routes & Server Actions  
- SSR (server-side rendering), CSR (client-side rendering), ISR (incremental static regeneration)  
- Middleware for authentication  

### 🔹 React  
- State management with hooks (`useState`, `useEffect`)  
- Controlled forms (title/content for notes)  
- Component composition (NoteEditor, NoteCard, Navbar)  

### 🔹 TypeScript  
- Strong typing for props, API responses, and Prisma models  
- Defining reusable types for Notes and Users  
- Type-safe database queries with Prisma  

### 🔹 Backend (Prisma + PostgreSQL)  
- Designing relational schemas (User ↔ Notes)  
- CRUD operations with Prisma client  
- Database migrations and schema updates  

### 🔹 Authentication (Clerk)  
- Integrating Clerk with Next.js  
- Protecting routes with middleware  
- Accessing current user with `currentUser()`  

### 🔹 Styling & UI/UX  
- TailwindCSS utility-first styling  
- Dark/Light mode with `next-themes`  
- Using shadcn/ui for professional UI components  

---

## 📂 Project Structure  

