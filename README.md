# 🛒 **EliteMart – Online Grocery Web Application**

A modern, responsive React storefront and store-management suite built for everyday grocery and household shopping [0.1.7]. It combines a customer shopping portal with an administrative dashboard for catalog, inventory, billing, and sales operations [0.1.7].

**Deployed live on Vercel [0.1.7].**

---

## **Project Links**

* **Live Demo:** [EliteMart](https://elite-mart-grocery-web-application.vercel.app/) [0.1.7]
* **GitHub Repository:** [Saichandana554646/EliteMart-grocery-web-application](https://github.com/Saichandana554646/EliteMart-grocery-web-application) [0.1.7]
* **Hosting:** Vercel [0.1.7]

---

## **Table of Contents**

* [Overview](#overview)
* [Objectives](#objectives)
* [Key Features](#key-features)
* [Tech Stack](#tech-stack)
* [Application Modules](#application-modules)
* [Folder Structure](#folder-structure)
* [Local Setup](#local-setup)
* [Demo Accounts](#demo-accounts)
* [Data Storage](#data-storage)
* [Disclaimers](#disclaimers)
* [Product Assets](#product-assets)
* [Deployment](#deployment)
* [Limitations](#limitations)
* [Future Enhancements](#future-enhancements)
* [Author](#author)

---

## **Overview**

* **App Name:** EliteMart [0.1.7]
* **Type:** Single Page Application (SPA) [0.1.7]
* **Core Stack:** React 18, Vite 5, Bootstrap 5 [0.1.7]
* **Catalog Size:** 128 seeded items across 20 categories [0.1.7]

The storefront organizes everyday essentials into 8 main groups, including produce, bakery and dairy, pantry staples, snacks, personal care, home supplies, pet care, and wellness items [0.1.7].

### **User Portals**

1. **Customer Portal:** Shoppers can browse categories, search items, manage carts and wishlists, save delivery addresses, apply coupons, place demo orders, and track order history [0.1.7].
2. **Admin Portal:** Store managers can update stock, manage products and categories, process orders, oversee customer accounts, configure coupons and suppliers, run walk-in POS billing, and export sales reports [0.1.7].

---

## **Objectives**

* Build a responsive grocery shopping interface with fast search and category filters [0.1.7].
* Support cart, wishlist, registration, login, and address book workflows [0.1.7].
* Demonstrate promo coupons, reward points, and GST billing calculations [0.1.7].
* Provide a route-protected admin dashboard for daily store operations [0.1.7].
* Persist data locally in browser storage and deploy live via Vercel [0.1.7].

---

## ✨ **Key Features**

### **Customer Experience**

* Promotional home banners, curated collections, and 20 browseable categories [0.1.7].
* Keyword search, category filters, and detailed pricing/stock views [0.1.7].
* Cart quantity controls, saved wishlists, and store location selection [0.1.7].
* Account registration, login, profile updates, and delivery address management [0.1.7].
* Checkout with promo codes, reward points, and simulated UPI, card, or Cash on Delivery options [0.1.7].
* Order confirmation, simulated tracking progress, order history, cancellations, and reordering [0.1.7].

### **Admin Dashboard**

* Dedicated admin login with protected routes and revenue/order metrics [0.1.7].
* Full create, edit, and delete controls for products (with local image uploads) and categories [0.1.7].
* Stock tracking with low-stock and out-of-stock alerts [0.1.7].
* Order status updates, customer block/unblock toggles, coupon setup, and supplier records [0.1.7].
* Walk-in Point-of-Sale (POS) billing with GST calculations and printable receipts [0.1.7].
* Date-filtered sales reports with CSV export [0.1.7].

### **Technical Highlights**

* Modular React components with client-side routing via `react-router-dom` [0.1.7].
* Shared global state using Context API synced with browser `LocalStorage` [0.1.7].
* Responsive Bootstrap 5 layout with fallback product images and toast alerts [0.1.7].

---

## **Tech Stack**

* **Frontend:** HTML5, CSS3, JavaScript (ES6+), React 18 [0.1.7]
* **Routing & UI:** React Router DOM, Bootstrap 5, Bootstrap Icons [0.1.7]
* **Build & State:** Vite 5, Context API, Browser `LocalStorage` [0.1.7]
* **Tools & Hosting:** Git, GitHub, Visual Studio Code, Vercel [0.1.7]

> **Note:** This is a frontend-only prototype without a backend server, remote database, or live payment gateway [0.1.7].

---

## **Application Modules**

### **Customer Pages**

Covers 12 core views: **Home**, **Categories**, **Products**, **Product Details**, **Cart**, **Wishlist**, **Login**, **Checkout**, **Order Confirmation**, **Orders**, **Order Tracking**, and **Account** [0.1.7].

### **Admin Pages (`src/pages/admin/`)**

Covers 10 management views: **Dashboard**, **Products**, **Categories**, **Inventory**, **Orders**, **Customers**, **Coupons**, **Suppliers**, **POS**, and **Reports** [0.1.7].

### **Core Directories**

* `src/context/` – Global state providers for auth, catalog, cart, wishlist, orders, location, store settings, and notifications [0.1.7].
* `src/hooks/` – Reusable custom hooks including `LocalStorage` sync [0.1.7].
* `src/utils/` – Helpers for pricing, coupons, GST, simulated payments, rewards, delivery checks, CSV exports, and image lookup [0.1.7].
* `src/data/` – Seeded products, categories, demo users, banners, and image mappings [0.1.7].

---

## **Folder Structure**

```text
EliteMart-grocery-web-application/
├── public/
│   └── images/
│       ├── products/
│       └── backdrops/
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   │   └── admin/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── README.md
├── execution part.txt
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
Use code with caution.

Local Setup


Prerequisites

• Node.js (v18 or later), npm, Git, a code editor, and a modern browser.

Steps

1. Clone the repositorybash
git clone https://github.com/Saichandana554646/EliteMart-grocery-web-application.git
Use code with caution.
2. Enter the project folderbash
cd EliteMart-grocery-web-application
Use code with caution.
3. Install dependenciesbash
npm install
Use code with caution.
4. Start the dev serverbash
npm run dev
Use code with caution.
5. Open in browser: Visit http://localhost:5173/

Commands

• npm install – Installs project packages.
• npm run dev – Runs the local Vite development server.
• npm run build – Creates a production build in dist/.
• npm run preview – Serves the production build locally.

🔐 Demo Accounts

• Customer Account (/login)
	• Email: demo@elitemart.com
	• Password: Demo@123
	• (Pre-loaded with profile data, a Hyderabad address, and reward points.)
• Admin Account (/admin-login)
	• Email: admin@elitemart.com
	• Password: Admin@123
Security Note: Authentication is client-side with demo credentials saved in LocalStorage. Do not use real passwords or sensitive personal information.

Data Storage

EliteMart saves user accounts, catalog edits, stock counts, cart items, wishlists, addresses, orders, coupons, and supplier records in browser LocalStorage. Updates made in the Admin Portal immediately appear in the Customer Portal within the same browser.
• Data stays local to one browser profile and does not sync across devices.
• Clearing browser site data erases saved changes and uploaded images.

Disclaimers

• Simulated Checkout: UPI, Debit Card, Credit Card, and Cash on Delivery options are UI simulations—no real money is transferred. Do not enter real card or banking details.
• Sample Invoices: GST calculations and receipts use placeholder business details and an unverified GSTIN for demonstration only.

Product Assets

All 128 product images (public/images/products/) and SVG backdrops (public/images/backdrops/) are bundled locally and resolved with fallback helpers. When running locally, inspect all mapped images at http://localhost:5173/image-review.

Deployment

EliteMart deploys automatically on Vercel whenever changes are pushed to the main branch on GitHub:
• Framework Preset: Vite
• Root Directory: ./
• Install Command: npm install
• Build Command: npm run build
• Output Directory: dist

Limitations

• Frontend-only prototype with no backend API, remote database, or real payment/delivery integrations.
• Client-side auth, LocalStorage data, and local admin image uploads do not sync across devices.
• Sample GST invoices are not valid tax documents.

Future Enhancements

• Develop a Java and Spring Boot backend paired with a MySQL database.
• Add server-side authentication, cloud image storage, and automated test suites.
• Integrate live payment gateways, delivery tracking, SMS/email alerts, and personalized recommendations.

👩‍💻 Author

Sai Chandana Atiketi
B.Tech in Computer Science and Engineering
Malla Reddy Engineering College for Women, Hyderabad
• GitHub: Saichandana554646
• LinkedIn: Sai Chandana Atiketi
Built with React.js to make everyday grocery shopping simpler and smarter.
