# QuickNotes

QuickNotes is a premium, modern note-taking application designed for speed, security, and a delightful user experience. Built with **Next.js 15**, **TypeScript**, and **Tailwind CSS 4**, it features a sophisticated UI with smooth animations, glassmorphism, and a robust authentication system.

## ✨ Features

### 🔐 Authentication & Security
- **Secure JWT Auth**: Full Login and Signup flows using JSON Web Tokens.
- **Form Validation**: Type-safe form handling with **Zod** and **React Hook Form**.

### 📝 Dashboard & CRUD
- **Note Management**: Create, view, edit, and delete notes instantly.
- **Dynamic Search**: Real-time filtering of notes by title or content.

### 👤 User Profile
- **Account Manage**: Dedicated profile screen to update display name and password.


## 🚀 Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **API Client**: [Axios](https://axios-http.com/)
- **Forms**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)


### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/gritik418/quicknotes-frontend.git
   cd quicknotes-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open the app**:
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📈 Scalability & Production Note

This implementation is designed with scalability in mind. For a full-scale production environment, the following architectural upgrades would be recommended:

1. **Caching & Data Fetching**:
   - Replace standard `useEffect` fetching with **TanStack Query (React Query)** to handle automatic caching, background revalidation, and optimistic UI updates.

2. **Global State**:
   - For more complex note structures (folders, tags, shared notes), transition from Context API to **Zustand** or **Redux Toolkit** for more granular performance control.

3. **Performance**:
   - Implement **Server Components** for initial data fetching where possible to reduce bundle size and improve LCP (Largest Contentful Paint).
   - Use **Next.js Image Optimization** for any user-uploaded assets.

4. **Microservices Integration**:
   - The centralized `lib/api.ts` Axios instance allows for easy configuration of API Gateways or multiple microservice base URLs in the future.

5. **Security**:
   - Implement **CSRF Protection** and refine **CORS** policies.

---

Built with ❤️
