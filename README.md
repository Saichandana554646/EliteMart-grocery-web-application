# 🛒 **EliteMart – Online Grocery Web Application**

A modern, responsive React storefront and store-management suite built for everyday grocery and household shopping. It combines a customer shopping portal with an administrative dashboard for catalog, inventory, billing, and sales operations.

**Deployed live on Vercel**

---

## **Project Links**

* **Live Demo:** [EliteMart](https://elite-mart-grocery-web-application.vercel.app/) 
* **GitHub Repository:** [Saichandana554646/EliteMart-grocery-web-application](https://github.com/Saichandana554646/EliteMart-grocery-web-application) 
* **Hosting:** Vercel

<img width="1532" height="439" alt="do" src="https://github.com/user-attachments/assets/3499f7f7-e176-445e-811d-b6c3c9792960" />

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

* **App Name:** EliteMart 
* **Type:** Single Page Application (SPA) 
* **Core Stack:** React 18, Vite 5, Bootstrap 5 
* **Catalog Size:** 128 seeded items across 20 categories 

The storefront organizes everyday essentials into 8 main groups, including produce, bakery and dairy, pantry staples, snacks, personal care, home supplies, pet care, and wellness items.

### **User Portals**

1. **Customer Portal:** Shoppers can browse categories, search items, manage carts and wishlists, save delivery addresses, apply coupons, place demo orders, and track order history.
2. **Admin Portal:** Store managers can update stock, manage products and categories, process orders, oversee customer accounts, configure coupons and suppliers, run walk-in POS billing, and export sales reports.

<img width="1220" height="640" alt="d" src="https://github.com/user-attachments/assets/7acb62c5-d7d2-47ed-a2bf-55d5a810af1c" />

---

## **Objectives**

* Build a responsive grocery shopping interface with fast search and category filters.
* Support cart, wishlist, registration, login, and address book workflows.
* Demonstrate promo coupons, reward points, and GST billing calculations.
* Provide a route-protected admin dashboard for daily store operations.
* Persist data locally in browser storage and deploy live via Vercel.

---

## **Key Features**

### **Customer Experience**

* Promotional home banners, curated collections, and 20 browseable categories.
* Keyword search, category filters, and detailed pricing/stock views.
* Cart quantity controls, saved wishlists, and store location selection.
* Account registration, login, profile updates, and delivery address management.
* Checkout with promo codes, reward points, and simulated UPI, card, or Cash on Delivery options.
* Order confirmation, simulated tracking progress, order history, cancellations, and reordering.

### **Admin Dashboard**

* Dedicated admin login with protected routes and revenue/order metrics.
* Full create, edit, and delete controls for products (with local image uploads) and categories.
* Stock tracking with low-stock and out-of-stock alerts.
* Order status updates, customer block/unblock toggles, coupon setup, and supplier records.
* Walk-in Point-of-Sale (POS) billing with GST calculations and printable receipts.
* Date-filtered sales reports with CSV export.

### **Technical Highlights**

* Modular React components with client-side routing via `react-router-dom`.
* Shared global state using Context API synced with browser `LocalStorage`.
* Responsive Bootstrap 5 layout with fallback product images and toast alerts.

---

## **Tech Stack**

* **Frontend:** HTML5, CSS3, JavaScript (ES6+), React 18
* **Routing & UI:** React Router DOM, Bootstrap 5, Bootstrap Icons
* **Build & State:** Vite 5, Context API, Browser `LocalStorage`
* **Tools & Hosting:** Git, GitHub, Visual Studio Code, Vercel

> **Note:** This is a frontend-only prototype without a backend server, remote database, or live payment gateway.

---

## **Application Modules**

### **Customer Pages**

Covers 12 core views: **Home**, **Categories**, **Products**, **Product Details**, **Cart**, **Wishlist**, **Login**, **Checkout**, **Order Confirmation**, **Orders**, **Order Tracking**, and **Account**.

### **Admin Pages (`src/pages/admin/`)**

Covers 10 management views: **Dashboard**, **Products**, **Categories**, **Inventory**, **Orders**, **Customers**, **Coupons**, **Suppliers**, **POS**, and **Reports**.

### **Core Directories**

* `src/context/` – Global state providers for auth, catalog, cart, wishlist, orders, location, store settings, and notifications.
* `src/hooks/` – Reusable custom hooks including `LocalStorage` sync [0.1.7].
* `src/utils/` – Helpers for pricing, coupons, GST, simulated payments, rewards, delivery checks, CSV exports, and image lookup.
* `src/data/` – Seeded products, categories, demo users, banners, and image mappings.

---

### 📁**Folder Structure**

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
```


### **Local Setup**
Prerequisites
- Node.js (version 18 or later)
- npm
- Git
- A code editor such as VS Code
- A modern web browser
  
### **Installation Steps**

1. Clone the repository

Clone the EliteMart repository using Git.

2. Enter the project folder

Navigate to the downloaded EliteMart project directory.

3. Install dependencies

Run npm install to install all required project packages.

4. Start the development server

Run npm run dev to launch the application locally.

5. Open the application

Visit http://localhost:5173/ in your browser.

### **Available Commands**
- npm install – Installs the required project dependencies.
- npm run dev – Starts the local Vite development server.
- npm run build – Creates the production build in the dist folder.
- npm run preview – Runs the production build locally for preview.
  
### **🔐 Demo Account**

### **Customer Account**
- Login Page: /login
- Email: demo@elitemart.com
- Password: Demo@123
The demo account includes sample profile information, a Hyderabad delivery address, and reward points.

Security Note: Authentication is handled on the client side using demo credentials stored in LocalStorage. Avoid using real passwords or sensitive personal information.


### **💾 Data Storage**
EliteMart uses browser LocalStorage to store customer accounts, product information, cart items, wishlists, delivery addresses, orders, and other application data.
- Data is stored locally in the browser and does not synchronize across different devices.
- Clearing browser site data will remove the saved application data.
- Changes made in the application remain available in the same browser profile.
Disclaimers
Simulated Checkout: UPI, debit card, credit card, and Cash on Delivery options are demonstrations only. No real payment is processed. Do not enter actual banking or card details.

Sample Invoices: GST calculations and receipts use sample business information for demonstration purposes. They are not valid tax invoices.

### **🖼️ Product Assets**

EliteMart includes 128 locally bundled product images stored in the public/images/products/ folder and SVG background images stored in the public/images/backdrops/ folder.

The application uses image fallback helpers to handle missing product images.

Note: Product images and background assets are bundled locally within the project, so they are available when the application is running.


### **🚀 Deployment**
EliteMart is deployed using Vercel. The project can be configured to deploy automatically whenever updated changes are pushed to the main branch of the GitHub repository.

### **Deployment Configuration**

- Framework Preset: Vite
- Root Directory: ./
- Install Command: npm install
- Build Command: npm run build
- Output Directory: dist
- Production Branch: main
  
### **Limitations**

- EliteMart is a frontend-only application without a backend API or remote database.
- Authentication and application data are managed on the client side.
- LocalStorage data does not synchronize across devices.
- Checkout and payment options are simulations, not real transactions.
- Sample GST invoices are not valid tax documents.
- 
### **Future Enhancements**

- Develop a Java and Spring Boot backend integrated with a MySQL database.
- Implement secure server-side authentication.
- Introduce cloud-based product image storage.
- Integrate real payment gateways and delivery tracking.
- Add SMS and email notifications.
- Develop automated testing and improve application reliability.
- Introduce personalized product recommendations.
  
### **👩‍💻 Author**

Sai Chandana Atiketi

B.Tech in Computer Science and Engineering
Malla Reddy Engineering College for Women, Hyderabad
- GitHub: [Saichandana554646](https://github.com/Saichandana554646)
- LinkedIn: [Sai Chandana Atiketi](https://www.linkedin.com/in/sai-chandana-atiketi-687735294/)

Built with React.js to make everyday grocery shopping simpler and smarter.
---
