<div align="center">

# 📦 AI-Powered Restocking

### An intelligent, AI-driven inventory navigator that predicts demand, automates dealer reorders, and eliminates stockouts & waste in real-time.

[![Next.js 15](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![Google GenKit AI](https://img.shields.io/badge/Google%20GenKit-AI-4285F4?style=flat-square&logo=google)](https://firebase.google.com/docs/genkit)
[![Firebase](https://img.shields.io/badge/Firebase-11.9-FFCA28?style=flat-square&logo=firebase)](https://firebase.google.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38BDF8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](./LICENSE)
[![Contributor](https://img.shields.io/badge/Contributor-Akillesh-7c3aed?style=flat-square&logo=github)](https://github.com/Akillesh2006)

</div>

> ## 🚀 AI-Driven Retail & Inventory Intelligence
>
> - **🤖 Predictive Demand Forecasting** powered by Google GenKit & Gemini models
> - **⚡ Automated Dealer Reordering** when stock drops below safety thresholds
> - **⏳ Smart Expiry Tracker** with dynamic discount recommendations to minimize wastage
>
> [Explore Features ↓](#key-features) · [Quick Start →](#getting-started)

---

## 📌 The Problem

Retail store managers face constant inventory challenges:
1. **Stockouts & Revenue Loss**: Running out of popular items before discovering low stock.
2. **Expired Product Waste**: Products expiring on shelves due to lack of early visibility.
3. **Manual Order Friction**: Time-consuming manual calculations when placing purchase orders with distributors.

**AI-Powered Restocking** solves this by uniting real-time inventory tracking, AI demand forecasting, and automated dealer order dispatch into a single unified platform.

---

## ✨ What Makes It Different

| | Feature | Technical Impact |
|---|---|---|
| 🧠 | **GenKit AI Demand Forecast** | Analyzes historical sales velocity per product to predict upcoming monthly stock requirements. |
| ⚡ | **Autonomous Dealer Ordering** | Detects low-stock events and automatically places supplier purchase orders without manual intervention. |
| 🏷️ | **Dynamic Expiry Discounts** | Identifies near-expiry inventory and automatically calculates optimal clearance discounts to avoid total loss. |
| 📊 | **Real-Time Visual Analytics** | Interactive stock & sales trend charts for individual products built with Recharts & Tailwind CSS. |

---

## 🏗️ Architecture

```mermaid
flowchart TD
    User([👤 Store Manager])
    UI[React Next.js 15 Client<br/>Dashboard · Product Catalog · Expiry Tracker]

    User -->|Views & Interacts| UI
    UI -->|Triggers AI Analysis| AI_Engine

    subgraph AI_Engine ["🤖 GenKit AI Pipeline"]
        direction TB
        GenKit[Google GenKit Engine]
        Gemini[Gemini AI Model]
        ForecastFlow[Demand Forecast Flow]
        GenKit --> Gemini
        Gemini --> ForecastFlow
    end

    subgraph Data_Layer ["🔥 Firebase & Local Store"]
        direction LR
        InventoryStore[(Inventory Database)]
        SalesHistory[(Sales History)]
        OrderLogs[(Auto-Order Logs)]
    end

    UI <--> Data_Layer
    AI_Engine <--> Data_Layer
    ForecastFlow -->|Suggests Order Quantity| DealerDispatch

    subgraph DealerDispatch ["🚚 Autonomous Dispatch"]
        AutoOrder[Auto-Purchase Order Generator]
        DealerAPI[Dealer Fulfillment API]
        AutoOrder --> DealerAPI
    end

    DealerDispatch -->|Status Update| UI

    classDef ai fill:#4285F4,stroke:#1a73e8,color:#fff,stroke-width:2px
    classDef data fill:#FFCA28,stroke:#f57c00,color:#333
    classDef ui fill:#22c55e,stroke:#15803d,color:#fff
    classDef dispatch fill:#7c3aed,stroke:#5b21b6,color:#fff
    class AI_Engine,GenKit,Gemini,ForecastFlow ai
    class Data_Layer,InventoryStore,SalesHistory,OrderLogs data
    class UI,User ui
    class DealerDispatch,AutoOrder,DealerAPI dispatch
```

---

## 🔄 AI Restock Sequence

When stock levels drop or a restock analysis is requested, the system executes this automated sequence:

```mermaid
sequenceDiagram
    autonumber
    participant Manager as 👤 Store Manager
    participant App as 💻 Next.js Frontend
    participant AI as 🤖 Google GenKit AI
    participant DB as 🔥 Firebase Store
    participant Dealer as 🚚 Dealer Fulfillment

    Manager->>App: View Product / Restock Page
    App->>DB: Fetch Current Stock & Sales Trends
    DB-->>App: Return Product Telemetry
    App->>AI: Execute demandForecastFlow(productData)
    AI-->>App: Restock Suggestion (Predicted Quantity & Confidence)
    
    alt Stock <= Low Stock Threshold
        App->>Dealer: Dispatch Auto-Purchase Order
        Dealer-->>App: Order Confirmation & Status
        App->>DB: Log Auto-Order Record
    end

    App-->>Manager: Display AI Forecast & Live Order Status
```

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org) with React 18 & TypeScript
- **AI Infrastructure**: [Google GenKit AI (`@genkit-ai/googleai`)](https://firebase.google.com/docs/genkit)
- **Backend & DB**: [Firebase 11](https://firebase.google.com) (Authentication & Firestore/Realtime DB)
- **Styling & Components**: [Tailwind CSS](https://tailwindcss.com), Radix UI, Lucide Icons
- **Data Visualization**: [Recharts](https://recharts.org)
- **Form Handling & Validation**: React Hook Form, Zod

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Akillesh2006/AI-powered-restocking.git
   cd AI-powered-restocking
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory and add your Firebase & Gemini API credentials:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   GEMINI_API_KEY=your_gemini_api_key
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```

5. **Open Application:**
   Navigate to [http://localhost:9002](http://localhost:9002) in your browser.

---

## 📂 Project Structure

```text
AI-powered-restocking/
├── src/
│   ├── ai/                      # Google GenKit AI flows & setup
│   │   ├── flows/               # Demand forecasting AI flows
│   │   └── genkit.ts            # GenKit initialization
│   ├── app/                     # Next.js App Router pages
│   │   └── (authenticated)/     # Protected app routes
│   │       ├── dashboard/       # Sales & stock analytics dashboard
│   │       ├── ai-restock/      # AI restock suggestions & dealer order dispatch
│   │       ├── all-products/    # Inventory product catalog
│   │       └── products/        # Product detail & demand predictions
│   ├── components/              # UI components & Radix widgets
│   ├── hooks/                   # Custom React hooks
│   └── lib/                     # Firebase & utility helper functions
├── public/                      # Static assets
├── README.md                    # Project documentation
└── package.json                 # Dependencies & scripts
```

---

## 👤 Contributor

- **[Akillesh](https://github.com/Akillesh2006)** — *Lead Developer & Architect*

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.
