# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# Smalls' Steps Shoe Store

A full-stack shoe store web application built using React and Supabase.

## 🚀 Features

- User authentication (login & register)
- Product browsing (data fetched from database)
- Shopping cart system
- Checkout functionality with dynamic totals
- Stock updates after purchase
- Admin dashboard for managing products (CRUD operations)

## 🧠 Tech Stack

- Frontend: React (Vite)
- Backend / Database: Supabase
- Language: JavaScript
- Routing: React Router

## 🔄 Async Flow (React + Supabase)

The application uses asynchronous functions to communicate with Supabase.

- React uses `useEffect` to fetch data when components load
- `async/await` is used to handle database requests
- Data is stored in state using `useState`
- When state updates, React re-renders the UI

Example:
- Products are fetched from Supabase and displayed dynamically
- During checkout, product stock is updated in the database using async calls

## 🔐 Authentication

- Managed by Supabase Auth
- Session is tracked using `onAuthStateChange`
- Protected routes (Checkout & Admin)

## 🛠️ Admin Dashboard

Admins can:
- Add products
- Edit product details
- Delete products
- View updated stock after checkout

## 📊 Lighthouse Score

- Performance: 57
- Accessibility: 96
- Best Practices: 100
- SEO: 82

## 📸 Demo

Video demonstration included in submission.

## 📁 Installation

1. Clone the repo:
```bash
git clone https://github.com/yourusername/smalls-steps-shoe-store.git


Install dependencies: 
npm install

Run the app:
npm run dev
