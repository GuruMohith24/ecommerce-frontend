<a name="top"></a>
# 🛍️ ShopHub — E-Commerce Frontend

<div align="center">

![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Responsive%20UI-1572B6?style=for-the-badge&logo=css3&logoColor=white)

A modern, responsive React storefront for the **ShopHub Full-Stack E-Commerce Platform**.  
Built with React 19, Vite, and custom CSS3, integrated with a Spring Boot REST API backend.

[Features](#-features) • [Full-Stack Architecture](#-full-stack-architecture) • [Tech Stack](#%EF%B8%8F-tech-stack) • [Quick Start](#-quick-start) • [Project Structure](#-project-structure)

> **Backend Repository**: [GuruMohith24/e-commerce-backend](https://github.com/GuruMohith24/e-commerce-backend) (Spring Boot 3.4, Java 21, PostgreSQL, JWT Security)

</div>

---

## ✨ Features

- **Responsive Product Catalog**: Adaptive CSS Grid layout (`auto-fill`, `minmax(280px, 1fr)`) displaying products fetched from the Spring Boot backend with loading and empty-state handling.
- **Interactive Shopping Cart**: Slide-over cart drawer with backdrop overlay, real-time item count badge, quantity increment/decrement controls, item removal, and automatic subtotal calculation.
- **End-to-End Checkout Flow**: Submits order payloads directly to the backend `/api/orders` endpoint and resets cart state upon confirmation.
- **Real-Time User Feedback**: Non-blocking toast notifications for cart actions, order confirmations, and API error states.
- **Modular API Service Layer**: Clean Fetch API wrappers (`productApi`, `orderApi`, `userApi`) for decoupled frontend-backend communication.
- **Dark-Mode UI Design**: Custom CSS3 theme built with `:root` design tokens, Flexbox, gradients, and smooth hover transitions.

---

## 🏗️ Full-Stack Architecture

This repository houses the **React frontend** of a decoupled full-stack e-commerce application:

```
┌──────────────────────────────────────┐       HTTP / JSON       ┌──────────────────────────────────────┐
│       ShopHub Frontend (React)       │ ──────────────────────▶ │   E-Commerce Backend (Spring Boot)   │
│  • Product Grid & Cart Drawer UI     │  http://localhost:8080  │  • REST Controllers & Service Layer  │
│  • State Management & Fetch API      │ ◀────────────────────── │  • Spring Security (JWT) & JPA       │
│  • Vite Dev Server (port 5173)       │                         │  • PostgreSQL Database               │
└──────────────────────────────────────┘                         └──────────────────────────────────────┘
```

- **Frontend Repo**: [ecommerce-frontend](https://github.com/GuruMohith24/ecommerce-frontend) (this repository)
- **Backend Repo**: [e-commerce-backend](https://github.com/GuruMohith24/e-commerce-backend)

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **UI Library** | React 19.2 | Component-based UI and state management (`useState`, `useEffect`) |
| **Build Tool** | Vite 7.2 | Fast HMR development server and optimized production bundling |
| **Styling** | CSS3 (Custom Properties, Grid, Flexbox) | Responsive dark-mode design without external CSS framework bloat |
| **Markup** | HTML5 | Semantic document structure and accessible viewport setup |
| **Networking** | Fetch API (`async/await`) | Asynchronous REST communication with the Spring Boot backend |
| **Linting** | ESLint 9 | Code quality and React Hooks/Refresh rules |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and **npm**
- **ShopHub Backend** running locally on `http://localhost:8080` ([setup instructions](https://github.com/GuruMohith24/e-commerce-backend))

### Installation & Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/GuruMohith24/ecommerce-frontend.git
cd ecommerce-frontend

# 2. Install dependencies
npm install

# 3. Start the Vite development server (http://localhost:5173)
npm run dev
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts the Vite development server with Hot Module Replacement |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across the codebase |

---

## 📁 Project Structure

```
ecommerce-frontend/
├── index.html                  # HTML5 entry document
├── package.json                # Dependencies & npm scripts
├── vite.config.js              # Vite configuration
└── src/
    ├── main.jsx                # React DOM root mount
    ├── App.jsx                 # Core state (products, cart, checkout, toast)
    ├── api.js                  # Fetch API client (productApi, orderApi, userApi)
    ├── index.css               # Global dark-mode theme & responsive styles
    └── components/
        ├── Header.jsx          # Sticky navbar with ShopHub branding & cart badge
        ├── ProductCard.jsx     # Product card with price formatting & Add to Cart
        └── Cart.jsx            # Slide-over cart drawer with quantity & checkout
```

---

<div align="center">

**[⬆ Back to Top](#top)**

</div>
