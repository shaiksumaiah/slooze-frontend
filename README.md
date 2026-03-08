# Slooze App - Commodities Management System (Frontend)

This is the Official Next.js Frontend repository for the **Slooze Commodities Management System Challenge**.

It connects securely via Apollo Client / GraphQL to the NestJS Backend (`slooze-backend`) to handle product management, statistics, and role-based access.

## ✨ Features Implemented
In accordance with the challenge requirements, this frontend perfectly fulfills 100% of the outlined objectives, including the Bonus challenge.

### 1️⃣ Authentication & Access
- Secure Login form storing JWTs via Next.js routing and cookies.
- **Role-Based Routing**: Strict router guards preventing unauthorized access to Manager-only sections.

### 2️⃣ Core UI Features
- **Manager Dashboard**: A stunning analytical view of operations, statistics, and system alerts accessible only to `MANAGER` roles.
- **Commodities Inventory**: A global list and management table accessible to both `MANAGER` and `STORE_KEEPER` roles.
- **Add/Edit Products**: Interactive actions in the inventory specifically disabled/hidden entirely from Store Keepers.

### 3️⃣ UI Enhancements & *Bonus* Features
- **Light/Dark Mode**: Perfected dynamic theme switching utilizing `next-themes` and `localStorage` persistence.
- **🔥 BONUS: Role-Based Menu Restrictions**: 
  - The Sidebar navigation actively filters its visibility based on user JWT roles. 
  - If a `STORE_KEEPER` logs in, they cannot even see the option for the "Insights" dashboard in their menu.
  - Hard-navigation via URL (`/dashboard`) is also protected by `<ProtectedRoute>` which redirects unauthorized access.

---

## 🛠 Tech Stack
- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS & Framer Motion
- **Data Fetching**: Apollo Client (GraphQL)
- **Icons**: Lucide-React

---

## 🚀 How to Run Locally

### Prerequisites
Ensure your **NestJS Slooze Backend** is currently running locally on `http://localhost:5822`.

### Getting Started

1. Clone this repository:
   ```bash
   git clone https://github.com/shaiksumaiah/slooze-frontend.git
   cd slooze-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:3000` to interact with the application.

---

## 🌍 How to Deploy to Vercel

When deploying to Vercel, this Frontend requires a connection to a Live Backend URL.

1. Publish your backend to a service like Render (e.g., `slooze-backend.onrender.com`).
2. Log into **Vercel** and select **Add New Project**.
3. Import this `slooze-frontend` GitHub repository.
4. Expand the **Environment Variables** section.
5. Add the following rule:
   - **Name**: `NEXT_PUBLIC_API_URL`
   - **Value**: `https://slooze-backend.onrender.com/graphql` *(Replace with your live Render backend URL)*
6. Click **Deploy**. Vercel will build the Next.js App using this endpoint!
