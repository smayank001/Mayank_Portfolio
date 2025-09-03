# AI Development Rules

This document outlines the rules and conventions for AI-driven development on this project. Adhering to these guidelines ensures consistency, maintainability, and quality.

## Tech Stack Overview

This project is built with a modern, type-safe, and efficient technology stack:

-   **Framework**: [React](https://react.dev/) with [Vite](https://vitejs.dev/) for a fast development experience.
-   **Language**: [TypeScript](https://www.typescriptlang.org/) for static typing and improved code quality.
-   **UI Components**: [shadcn/ui](https://ui.shadcn.com/) for a collection of beautifully designed, accessible, and composable components built on Radix UI and Tailwind CSS.
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/) for a utility-first CSS framework that enables rapid UI development.
-   **Routing**: [React Router](https://reactrouter.com/) for declarative, client-side routing.
-   **Data Fetching & Server State**: [Tanstack Query](https://tanstack.com/query/latest) for fetching, caching, and synchronizing server state.
-   **Forms**: [React Hook Form](https://react-hook-form.com/) for performant and flexible form state management, paired with [Zod](https://zod.dev/) for schema validation.
-   **Icons**: [Lucide React](https://lucide.dev/) for a comprehensive and consistent set of icons.

## Library Usage Rules

To maintain consistency, please follow these strict rules for library usage:

### 1. UI and Components

-   **Primary UI Library**: **ALWAYS** use components from `shadcn/ui` (`@/components/ui`). These are the building blocks of our application.
-   **Custom Components**: If a required component does not exist in `shadcn/ui`, create a new, reusable component in `src/components/`. Style it using Tailwind CSS.
-   **Prohibited UI Libraries**: **DO NOT** install or use other UI libraries like Material UI, Ant Design, Chakra UI, or Bootstrap.

### 2. Styling

-   **Styling Method**: **ONLY** use Tailwind CSS utility classes for styling.
-   **Custom CSS**: Avoid writing custom CSS in `.css` files. All styling should be achievable with Tailwind's utility classes and `tailwind.config.ts` theme extensions.
-   **Class Merging**: Use the `cn` utility function from `@/lib/utils.ts` to conditionally apply or merge Tailwind classes.

### 3. Icons

-   **Icon Library**: **EXCLUSIVELY** use icons from the `lucide-react` package.
-   **Prohibited Icon Sets**: Do not add other icon libraries like Font Awesome or Heroicons.

### 4. Routing

-   **Router**: Use `react-router-dom` for all routing needs.
-   **Route Definitions**: All application routes **MUST** be defined in `src/App.tsx`.

### 5. State Management

-   **Server State**: For any data fetched from an API, **ALWAYS** use `@tanstack/react-query`. This handles caching, refetching, and loading/error states.
-   **Client State**: For local component state, use React's built-in hooks (`useState`, `useReducer`). For state shared across a few components, use `useContext`.
-   **Prohibited State Libraries**: **DO NOT** add global state management libraries like Redux, Zustand, or MobX.

### 6. Forms

-   **Form Logic**: Use `react-hook-form` for managing form state, validation, and submissions.
-   **Validation**: Use `zod` to define validation schemas for all forms.
-   **Form Components**: Integrate `react-hook-form` with the `shadcn/ui` `Form` components (`@/components/ui/form`).

### 7. Notifications

-   **Toast Notifications**: Use the `sonner` library for displaying toast notifications. The `<Toaster />` from `sonner` is already configured in `src/App.tsx`.