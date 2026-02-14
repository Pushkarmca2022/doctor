# Project Structure & File Guide

This document explains the purpose of each folder and key file in the `admin-auth` project.

## 📂 Folders

### `src/` (Source Code)
The main folder where all your application code lives.
- **`src/components/`**: Contains all React components.
  - **`src/components/ui/`**: Reserved for **shadcn/ui** base components (Button, Input, Card, etc.). Do not modify these often.
  - **`src/components/*.tsx`**: Place for your **custom feature components** (e.g., `UserProfileCard.tsx`, `LoginForm.tsx`) that use the base UI components.
- **`src/pages/`**: Contains components that represent full pages (mapped to routes).
  - `Home.tsx`, `Login.tsx`, `Dashboard.tsx`.
- **`src/routes/`**: Routing configuration.
  - `AppRoutes.tsx`: Defines URL paths and which page to show.
  - `Protector.tsx`: A wrapper to protect private routes (redirects to login if not authenticated).
- **`src/store/`**: Global state management.
  - `authStore.ts`: Stores data accessible anywhere (like `user` info and `isAuthenticated` status) using **Zustand**.
- **`src/lib/`**: Utility functions.
  - `utils.ts`: Contains the `cn()` helper function provided by shadcn for merging Tailwind classes safely.

### `public/`
Static assets that are served as-is (like `favicon.ico`, `robots.txt`, or global images). These are not processed by Vite.

## 📄 Key Configuration Files

- **`vite.config.ts`**: Configuration for the build tool (Vite).
  - Sets up the `@` alias so you can import from `src` easily (e.g., `import X from "@/components/..."`).
  - Configures the dev server port (set to 3000).
- **`tailwind.config.cjs`**: Configuration for styling.
  - Defines your color palette (using CSS variables for themes).
  - Configures where Tailwind should look for class names (`content` array).
- **`postcss.config.cjs`**: Required by Tailwind CSS to process styles.
- **`components.json`**: Configuration file for **shadcn/ui**.
  - Tells the shadcn CLI where to put new components when you run `npx shadcn@latest add ...`.
- **`tsconfig.app.json` / `tsconfig.json`**: TypeScript configuration.
  - Defines how your TypeScript code is compiled and linted.
  - Includes settings for the `@/*` path alias.
- **`package.json`**: Project manifest.
  - Lists dependencies (libraries you use).
  - Defines scripts like `npm run dev` and `npm run build`.

## 🚀 How to Add New Things

1.  **New UI Element** (e.g., a Switch or Slider):
    - Run `npx shadcn@latest add switch`.
    - It appears in `src/components/ui/switch.tsx`.
2.  **New Feature Component** (e.g., a Navbar):
    - Create `src/components/Navbar.tsx`.
    - Import it in your pages.
3.  **New Page** (e.g., Settings):
    - Create `src/pages/Settings.tsx`.
    - Add a `<Route path="/settings" element={<Settings />} />` in `src/routes/AppRoutes.tsx`.
