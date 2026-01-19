
# Rent Kenja 🏠🇳🇬

**Rent Kenja** is a private landlord-tenant rent management MVP designed specifically for the Nigerian market. It replaces spreadsheet chaos and verbal agreements with a streamlined, digital solution to track properties, tenants, payments, and maintenance requests.

## 🚀 Features

### 👤 For Landlords
*   **Dashboard Overview**: View total properties, occupancy rates, expected vs. collected rent, and outstanding balances.
*   **Property Management**: Add, edit, and list properties (Apartments, Shops, Houses) with status tracking (Vacant, Occupied, Maintenance).
*   **Tenant Management**: Register tenants, assign them to properties, and manage contact details.
*   **Rent Tracking**:
    *   Visual rent ledger.
    *   Track payments (Cash, Transfer, POS).
    *   Monitor overdue balances with visual alerts.
*   **Maintenance Hub**: Receive, track, and resolve maintenance requests submitted by tenants.

### 👥 For Tenants
*   **Personal Dashboard**: View lease details, outstanding balances, and next rent due dates.
*   **Payment History**: Access a complete log of past payments and download receipts (UI mock).
*   **Maintenance**: Submit requests with categories and priority levels.
*   **Settings**: Manage notification preferences and profile details.

### 🎨 UI/UX
*   **Responsive Design**: Fully functional on Desktop and Mobile.
*   **Dark Mode**: Built-in toggle for Light/Dark themes.
*   **Modern Styling**: Built with Tailwind CSS and Lucide Icons.
*   **Interactive Charts**: Revenue performance visualization using Recharts.

## 🛠️ Tech Stack

*   **Frontend**: React
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS
*   **Icons**: Lucide React, Material Symbols (Landing Page)
*   **Charts**: Recharts
*   **Fonts**: Inter (UI), Manrope (Display)

## 📂 Project Structure

```text
├── components/
│   ├── Dashboard.tsx       # Landlord overview
│   ├── LandingPage.tsx     # Public marketing page
│   ├── LoginPage.tsx       # Auth simulation
│   ├── Maintenance.tsx     # Shared maintenance view
│   ├── Properties.tsx      # Property management list
│   ├── RentTracking.tsx    # Payment ledger
│   ├── Settings.tsx        # Landlord profile settings
│   ├── TenantDashboard.tsx # Tenant portal home
│   ├── TenantSettings.tsx  # Tenant profile settings
│   └── Tenants.tsx         # Tenant management list
├── App.tsx                 # Main application logic & routing
├── constants.ts            # Mock data (Properties, Tenants, Payments)
├── types.ts                # TypeScript interfaces
├── index.html              # Entry point & Tailwind config
└── index.tsx               # React root mount
```

## 🇳🇬 Localization

*   **Currency**: Nigerian Naira (₦)
*   **Context**: Tailored for local rental frequencies (Yearly/Monthly) and payment methods (Transfer, POS, Cash).

## 🚀 Getting Started

1.  Clone the repository.
2.  Install dependencies: `npm install`
3.  Run the development server: `npm start`
