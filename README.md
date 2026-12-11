# EliteMart – Modern Grocery E-commerce Web Application

EliteMart is a modern React-based grocery and household essentials shopping web application designed to provide a convenient and organized online shopping experience. It includes a customer-facing storefront and a dedicated admin portal for managing store operations.

The application demonstrates essential e-commerce functionalities such as product browsing, category-based navigation, search, cart management, wishlist, checkout, order tracking, inventory management, customer management, and sales reporting.

**EliteMart is deployed on Vercel and is available online.**

## Project Links

| Resource            | Link                                                                                                                                             |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Live Demo           | [https://elite-mart-grocery-web-application.vercel.app/](https://elite-mart-grocery-web-application.vercel.app/)                                 |
| GitHub Repository   | [https://github.com/Saichandana554646/EliteMart-grocery-web-application](https://github.com/Saichandana554646/EliteMart-grocery-web-application) |
| Deployment Platform | Vercel                                                                                                                                           |

## Table of Contents

- [Overview](#overview)
- [Project Objectives](#project-objectives)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Application Modules](#application-modules)
- [Project Structure](#project-structure)
- [Installation and Execution](#installation-and-execution)
- [Available Commands](#available-commands)
- [Demo Accounts](#demo-accounts)
- [Data Storage and Persistence](#data-storage-and-persistence)
- [Checkout and Payment Disclaimer](#checkout-and-payment-disclaimer)
- [Product Images and Assets](#product-images-and-assets)
- [Testing Checklist](#testing-checklist)
- [Deployment](#deployment)
- [Known Limitations](#known-limitations)
- [Future Enhancements](#future-enhancements)
- [Author](#author)

---

## Overview

**Project Name:** EliteMart
**Project Type:** Grocery E-commerce Web Application
**Frontend Framework:** React.js
**Build Tool:** Vite
**Deployment Platform:** Vercel
**Application Architecture:** Single Page Application (SPA)

EliteMart provides an online shopping experience for everyday grocery and household products, including:

- Fruits and vegetables
- Dairy and bakery products
- Food grains and staples
- Snacks and beverages
- Personal care products
- Household essentials
- Pet care products
- Health and wellness products

The application consists of two main portals:

**1. Customer Portal**

Allows customers to explore products, manage shopping carts and wishlists, place demo orders, manage delivery addresses, and view order history.

**2. Admin Portal**

Allows administrators to manage products, categories, inventory, orders, customers, coupons, suppliers, point-of-sale billing, and sales reports.

The project includes a seed catalogue of 128 products organized into 20 categories.

## Project Objectives

- Develop a modern and responsive grocery shopping application.
- Create an organized product catalogue with category-based navigation.
- Implement product search and shopping functionalities.
- Provide cart and wishlist management.
- Demonstrate customer registration and login workflows.
- Develop a separate admin dashboard for store management.
- Implement product, category, inventory, and order management.
- Demonstrate coupon discounts, reward points, and GST calculations.
- Maintain application data using browser LocalStorage.
- Deploy the application online using Vercel.

## Key Features

### Customer Portal

- Responsive homepage with promotional banners and product collections.
- Browse products across 20 categories.
- Product search and category-based filtering.
- Product details with pricing and stock information.
- Shopping cart with quantity management.
- Wishlist functionality.
- Customer registration and login.
- Delivery address management.
- Checkout with coupon application.
- Reward points and discount calculations.
- Simulated UPI, card, and Cash on Delivery options.
- Order confirmation page.
- Order history and order tracking.
- Eligible order cancellation and reorder functionality.
- Customer profile and account management.
- Store location selection.
- Elite Rewards information.

### Admin Portal

- Separate administrator login.
- Protected admin dashboard routes.
- Dashboard with order and revenue summaries.
- Product creation, editing, and deletion.
- Product image upload.
- Category management.
- Inventory and stock management.
- Low-stock and out-of-stock monitoring.
- Order management and status updates.
- Customer listing and block/unblock controls.
- Coupon creation and management.
- Supplier management.
- Point-of-Sale (POS) billing.
- GST calculation and printable invoice view.
- Sales reports with date filters.
- CSV report export.

### Additional Application Features

- Reusable React components.
- Shared application state through Context API.
- Client-side routing using React Router DOM.
- LocalStorage-based data persistence.
- Responsive layouts for different screen sizes.
- Product image fallback handling.
- Toast notifications and user feedback.
- Separate customer and administrator workflows.

## Technology Stack

| Technology         | Purpose                           |
| ------------------ | --------------------------------- |
| HTML5              | Application structure             |
| CSS3               | Styling and responsive layouts    |
| JavaScript ES6+    | Application logic                 |
| React.js 18        | Frontend development              |
| React Router DOM   | Client-side navigation            |
| Bootstrap 5        | UI styling and layout utilities   |
| Bootstrap Icons    | Interface icons                   |
| Vite 5             | Development server and build tool |
| Context API        | Shared application state          |
| LocalStorage       | Browser-based data persistence    |
| Git                | Version control                   |
| GitHub             | Source code hosting               |
| Visual Studio Code | Development environment           |
| Vercel             | Application deployment            |

**Note:** The current application is frontend-only. It does not use a production backend API, remote database, or live payment gateway.

## Application Modules

### Customer Application

| Module             | Description                                                    |
| ------------------ | -------------------------------------------------------------- |
| Home               | Displays banners, categories, offers, and product collections. |
| Categories         | Displays available grocery categories.                         |
| Products           | Supports product browsing and discovery.                       |
| Product Details    | Displays individual product information.                       |
| Cart               | Manages selected products and quantities.                      |
| Wishlist           | Saves preferred products.                                      |
| Login              | Provides customer authentication demonstration.                |
| Checkout           | Handles address selection, coupons, and payment simulation.    |
| Order Confirmation | Displays successful demo order confirmation.                   |
| Orders             | Displays customer order history.                               |
| Order Tracking     | Shows simulated order progress.                                |
| Account            | Manages customer profile and account information.              |

### Admin Application

The admin application is organized under `src/pages/admin/`.

| Module     | Description                                           |
| ---------- | ----------------------------------------------------- |
| Dashboard  | Displays store statistics and summaries.              |
| Products   | Manages product information.                          |
| Categories | Manages product categories.                           |
| Inventory  | Manages product stock and inventory status.           |
| Orders     | Reviews and updates customer orders.                  |
| Customers  | Displays and manages customer accounts.               |
| Coupons    | Manages promotional coupons.                          |
| Suppliers  | Maintains supplier information.                       |
| POS        | Supports demonstration billing for walk-in customers. |
| Reports    | Displays sales reports and CSV export options.        |

### Shared State and Utilities

- `src/context/` – Contains shared application contexts for authentication, products, cart, wishlist, orders, location, store data, and notifications.
- `src/hooks/` – Contains reusable hooks, including LocalStorage-related functionality.
- `src/utils/` – Contains helper functions for calculations, coupons, GST, payments, rewards, order status, delivery checks, CSV exports, and image handling.
- `src/data/` – Contains seed products, categories, demo users, banners, and image-related data.

## Project Structure

The repository is organized with the following main folders and files:

```text
EliteMart-grocery-web-application/
│
├── public/
│   └── images/
│       ├── products/
│       └── backdrops/
│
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
│
├── .gitignore
├── README.md
├── execution part.txt
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Installation and Execution

Follow these steps to download and run EliteMart on your local machine.

### Prerequisites

- Node.js (version 18 or later recommended)
- npm
- Git
- Visual Studio Code or another code editor
- A modern web browser

### Step 1: Clone the Repository

Open a terminal and execute:

```bash
git clone https://github.com/Saichandana554646/EliteMart-grocery-web-application.git
```

### Step 2: Navigate to the Project Folder

```bash
cd EliteMart-grocery-web-application
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open the Application

After the development server starts, open the URL displayed in your terminal.

Default local development URL:

```text
http://localhost:5173/
```

### Step 6: Create a Production Build

To generate an optimized production build, execute:

```bash
npm run build
```

The generated production files will be available in the `dist/` directory.

### Step 7: Preview the Production Build

```bash
npm run preview
```

## Available Commands

The following commands are used for normal project execution:

| Command           | Description                            |
| ----------------- | -------------------------------------- |
| `npm install`     | Installs project dependencies.         |
| `npm run dev`     | Starts the local development server.   |
| `npm run build`   | Generates the production build.        |
| `npm run preview` | Previews the production build locally. |

These are the main commands required to install, run, and build the application.

## Demo Accounts

The application includes demonstration accounts for testing the customer and administrator workflows.

| Role     | Login Route    | Email                 | Password    |
| -------- | -------------- | --------------------- | ----------- |
| Customer | `/login`       | `demo@elitemart.com`  | `Demo@123`  |
| Admin    | `/admin-login` | `admin@elitemart.com` | `Admin@123` |

**Customer Account**

The customer demo account includes sample customer information, a Hyderabad delivery address, and reward points.

**Administrator Account**

The administrator can access the admin portal after signing in through `/admin-login`.

**Important Security Note:** These credentials are provided only for demonstration. Authentication is client-side, and demo passwords are stored in browser LocalStorage. Do not use real passwords or sensitive personal information.

## Data Storage and Persistence

EliteMart uses browser LocalStorage to maintain application data.

The application stores demonstration information such as:

- User accounts and session information.
- Product catalogue and stock details.
- Shopping cart items.
- Wishlist items.
- Customer addresses.
- Orders and order status.
- Categories and coupons.
- Supplier information.
- Customer profile information.
- Inventory changes and application settings.

The customer portal and admin portal use shared browser-based application state.

For example, product, stock, category, and coupon changes made through the admin portal can be reflected in the customer storefront within the same browser profile.

**Storage limitations:**

- Data is stored locally in the browser.
- Information is not automatically synchronized between different devices or browsers.
- Clearing browser site data may remove saved application information.
- Admin-uploaded product images remain browser-local.
- LocalStorage is not suitable for secure production data storage.

## Checkout and Payment Disclaimer

The checkout process is implemented for demonstration purposes only.

The application provides simulated payment options, including:

- UPI
- Debit Card
- Credit Card
- Cash on Delivery

The payment process does not connect to an actual bank, UPI provider, or payment gateway.

- No real payment is processed.
- No real money is transferred.
- Order confirmation represents a demo transaction.
- Order tracking and delivery progress are simulated.
- Do not enter real banking credentials, card details, or sensitive payment information.

GST calculations and invoice generation are also demonstration features. The configured sample GSTIN is not a verified business registration and must not be treated as a valid tax invoice.

## Product Images and Assets

The project includes local product and visual assets.

The image resources are organized under:

```text
public/
└── images/
    ├── products/
    └── backdrops/
```

The project image data includes:

- 128 product image mappings in the image manifest.
- Product images stored locally under `public/images/products/`.
- SVG banner and backdrop assets under `public/images/backdrops/`.
- Image lookup and fallback handling through application utilities.

Product images are resolved through the project's image-handling utilities.

Keeping images locally available reduces dependence on third-party image URLs when the application is running.

To review the product images, start the application and visit:

```text
http://localhost:5173/image-review
```

## Testing Checklist

The following checklist can be used to verify the main application workflows.

### Customer Workflow

- [ ] Home page loads correctly.
- [ ] Navigation links work.
- [ ] Product categories are displayed.
- [ ] Product search works.
- [ ] Product details pages open correctly.
- [ ] Products can be added to the cart.
- [ ] Cart quantities can be updated.
- [ ] Wishlist items can be added and removed.
- [ ] Customer demo login works.
- [ ] Delivery address selection works.
- [ ] Coupon application and order calculations work.
- [ ] Simulated payment options can be tested.
- [ ] Order confirmation is displayed.
- [ ] Orders appear in order history.
- [ ] Order tracking displays the available status.
- [ ] Eligible cancellation and reorder actions work.

### Admin Workflow

- [ ] Admin demo login works.
- [ ] Admin dashboard loads correctly.
- [ ] Products can be added, edited, and deleted.
- [ ] Product stock can be updated.
- [ ] Inventory information is displayed.
- [ ] Categories can be managed.
- [ ] Orders can be reviewed and updated.
- [ ] Customer management controls work.
- [ ] Coupons can be managed.
- [ ] Supplier information can be managed.
- [ ] POS billing can be tested.
- [ ] Invoice view and print options work.
- [ ] Sales reports can be filtered.
- [ ] CSV export can be tested.

### Project Verification

- [ ] Dependencies install successfully using `npm install`.
- [ ] Development server starts using `npm run dev`.
- [ ] Production build completes using `npm run build`.
- [ ] Production preview works.
- [ ] Images load correctly or show fallback content.
- [ ] Main pages work on desktop and mobile screen sizes.
- [ ] No critical console errors remain.

Only mark a checklist item as complete after testing it in the application.

## Deployment

EliteMart is deployed using **Vercel** and connected to its GitHub repository.

**Live Application:**

[https://elite-mart-grocery-web-application.vercel.app/](https://elite-mart-grocery-web-application.vercel.app/)

**GitHub Repository:**

[https://github.com/Saichandana554646/EliteMart-grocery-web-application](https://github.com/Saichandana554646/EliteMart-grocery-web-application)

### Deployment Configuration

| Setting           | Value           |
| ----------------- | --------------- |
| Hosting Platform  | Vercel          |
| Framework Preset  | Vite            |
| Root Directory    | `./`            |
| Install Command   | `npm install`   |
| Build Command     | `npm run build` |
| Output Directory  | `dist`          |
| Production Branch | `main`          |

### Deployment Workflow

1. Push the project source code to the GitHub repository.
2. Import the GitHub repository into Vercel.
3. Configure the Vite build settings.
4. Deploy the application.
5. Vercel generates the live application URL.
6. Future commits pushed to the connected production branch can trigger automatic redeployment.

## Known Limitations

- The application is frontend-only and does not include a backend API or remote database.
- Authentication and role-based route protection are client-side demonstrations.
- Demo passwords are stored in browser LocalStorage.
- Payments and order fulfilment are simulated.
- Delivery tracking does not connect to a real delivery service.
- Admin-uploaded images are browser-local and are not automatically added to the GitHub repository.
- Store data is not synchronized across multiple devices.
- GST invoice information contains sample business details and is not valid for real tax transactions.
- A production application would require secure backend services and database integration.

## Future Enhancements

- Develop a backend using Java and Spring Boot.
- Integrate MySQL for persistent data storage.
- Implement secure authentication and authorization.
- Integrate a real payment gateway.
- Add live delivery partner integration and order tracking.
- Store product images using cloud-based storage.
- Implement email and SMS notifications.
- Add automated unit, integration, and end-to-end testing.
- Improve production monitoring, security, and error handling.
- Add personalized product recommendations and advanced analytics.

## Author

**Project:** EliteMart – Modern Grocery E-commerce Web Application

**GitHub:** [https://github.com/Saichandana554646](https://github.com/Saichandana554646)

**Project Repository:** [https://github.com/Saichandana554646/EliteMart-grocery-web-application](https://github.com/Saichandana554646/EliteMart-grocery-web-application)

**Live Application:** [https://elite-mart-grocery-web-application.vercel.app/](https://elite-mart-grocery-web-application.vercel.app/)

---

*EliteMart is project developed to demonstrate modern frontend development, React application architecture, e-commerce workflows, and deployment using GitHub and Vercel.*
