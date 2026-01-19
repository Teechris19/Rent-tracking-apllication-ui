
# 00. Project Manifest: Rent Kenja

This document serves as the master blueprint for the Rent Kenja application, outlining the project scope, technical architecture, and design system in a sequential order.

## 01. Concept & Vision

**Rent Kenja** is a "Landlord-First" property management MVP tailored for the Nigerian real estate market. It addresses the specific pain points of managing rentals in Nigeria:
*   **Currency & Context**: Handling Naira (₦), annual/monthly rent cycles, and local payment methods (Transfer, POS).
*   **Trust & Transparency**: Eliminating "he said, she said" disputes regarding payments and maintenance.
*   **Automation**: Replacing manual text reminders with automated system notifications.

## 02. User Stories & Flows

### 02.1 Landlord (Admin)
*   **02.1.1 Dashboard**: As a landlord, I want to see how much rent I've collected vs. what is pending so I can track my cash flow.
*   **02.1.2 Property Management**: I want to add new apartments or shops and mark their status (Vacant/Occupied) to keep my portfolio updated.
*   **02.1.3 Tenant Onboarding**: I want to add tenant details (Phone, Email, Move-in Date) and assign them to a property.
*   **02.1.4 Payment Recording**: I want to manually log payments made via Bank Transfer or Cash to update the tenant's balance.
*   **02.1.5 Maintenance Oversight**: I want to see a list of complaints from tenants and mark them as "In Progress" or "Resolved".

### 02.2 Tenant (User)
*   **02.2.1 Portal Access**: As a tenant, I want to log in to see my specific property details and lease status.
*   **02.2.2 Balance Check**: I want to clearly see if I owe any rent and when the next payment is due.
*   **02.2.3 History**: I want to view a history of all my past payments for proof of payment.
*   **02.2.4 Reporting**: I want to submit maintenance requests (e.g., "Leaking Sink") and track their status.

## 03. Technical Architecture

*   **Framework**: React 18 (Client-Side Rendering)
*   **Language**: TypeScript (Strict typing for robust data handling)
*   **Build Tool**: Vite / ESM (inferred from environment)
*   **Styling**: Tailwind CSS (Utility-first framework)
*   **State Management**: React `useState` / `useContext` (Local state for MVP)
*   **Icons**: Lucide React (App UI), Material Symbols (Landing Page)
*   **Charts**: Recharts (Data visualization)

## 04. Data Models

The application relies on four core entities defined in `types.ts`:

### 04.1 Property
*   **ID**: Unique identifier.
*   **Type**: Apartment, House, Shop, Self-contain.
*   **Status**: Vacant, Occupied, Maintenance.
*   **Financials**: Rent Amount, Frequency (Yearly/Monthly).

### 04.2 Tenant
*   **Identity**: Name, Contact Info.
*   **Lease**: Move-in Date, Rent Due Date.
*   **Financials**: Current Balance (Positive = Debt, Negative = Credit).

### 04.3 Payment
*   **Transaction**: Amount, Date, Method (Cash/Transfer/POS).
*   **Linkage**: Linked to specific Tenant and Property.

### 04.4 Maintenance Request
*   **Details**: Description, Date Submitted, Status (Pending/In Progress/Resolved).
*   **Origin**: Linked to submitting Tenant.

## 05. Component Structure

The app is structured as a single-page application (SPA) with dynamic view switching in `App.tsx`.

```text
App.tsx (Main Controller & State Holder)
├── LandingPage (Public Marketing)
├── LoginPage (Auth Simulation)
└── Dashboard Layout (Protected)
    ├── Sidebar (Navigation)
    ├── Header (Search, Profile, Notifications)
    └── Dynamic Views:
        ├── 00_Dashboard (Stats & Overviews)
        ├── 01_Properties (CRUD Operations)
        ├── 02_Tenants (Management & Invites)
        ├── 03_RentTracking (Ledger & Payment Entry)
        ├── 04_Maintenance (Issue Tracking)
        └── 05_Settings (Profile Management)
```

## 06. Design System

### 06.1 Typography
*   **Primary Font**: `Inter` (Clean, legible sans-serif for UI elements).
*   **Display Font**: `Manrope` (Modern, geometric sans-serif for Headings on Landing Page).

### 06.2 Color Palette
*   **Primary Green**: `#16a34a` (Tailwind `green-600`) - Represents growth, money, and success.
*   **Backgrounds**: 
    *   Light: `#f6f7f8` (Soft gray/white)
    *   Dark: `#101922` (Deep blue-gray)
*   **Status Colors**:
    *   Success: Green
    *   Warning: Orange/Yellow
    *   Danger/Overdue: Red

### 06.3 UI Patterns
*   **Cards**: White/Dark-Gray containers with subtle borders and shadow.
*   **Tables**: Clean rows with hover states and clear action buttons.
*   **Modals**: Centered overlays for forms (Add Property, Add Tenant).
*   **Responsive**: Sidebar collapses to a hamburger menu on mobile; tables become scrollable.
