🛒 EliteMart – A Modern Online Grocery Web Application
✨ A smarter, faster, and more convenient way to shop for everyday essentials!

EliteMart is a modern React-based grocery and household essentials shopping web application designed to provide a convenient, responsive, and organized online shopping experience.

The application demonstrates essential e-commerce functionalities, including product browsing, category-based navigation, search, shopping cart management, wishlist, checkout, order tracking, inventory management, customer management, and sales reporting.

🚀 EliteMart is successfully deployed on Vercel and available online!
🌐 Project Links
🚀 Live Demo:
https://elite-mart-grocery-web-application.vercel.app/

💻 GitHub Repository:
https://github.com/Saichandana554646/EliteMart-grocery-web-application

☁️ Deployment Platform: Vercel
📌 Table of Contents
1. Overview
2. Project Objectives
3. Key Features
4. Technology Stack
5. Application Modules
6. Project Structure
7. Installation and Execution
8. Available Commands
9. Demo Accounts
10. Data Storage and Persistence
11. Checkout and Payment Disclaimer
12. Product Images and Assets
13. Deployment
14. Known Limitations
15. Future Enhancements
16. Author
🎯 Overview
Project Name: EliteMart
Project Type: Grocery E-commerce Web Application
Frontend Framework: React.js
Build Tool: Vite
Deployment Platform: Vercel
Application Architecture: Single Page Application (SPA)

EliteMart provides an online shopping experience for everyday grocery and household products, including:
- 🍎 Fruits and Vegetables
- 🥛 Dairy and Bakery Products
- 🌾 Food Grains and Staples
- 🍿 Snacks and Beverages
- 🧴 Personal Care Products
- 🏠 Household Essentials
- 🐾 Pet Care Products
- 💊 Health and Wellness Products
Application Portals
1. Customer Portal

Allows customers to explore products, manage shopping carts and wishlists, place demo orders, manage delivery addresses, and view their order history.

2. Admin Portal

Provides administrators with tools to manage products, categories, inventory, orders, customers, coupons, suppliers, point-of-sale billing, and sales reports.

The project includes a seed catalogue of 128 products organized into 20 categories.
🎯 Project Objectives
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
✨ Key Features
🛍️ Customer Portal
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
⚙️ Admin Portal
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
🚀 Additional Features
- Reusable React components.
- Shared application state through Context API.
- Client-side routing using React Router DOM.
- LocalStorage-based data persistence.
- Responsive layouts for different screen sizes.
- Product image fallback handling.
- Toast notifications and user feedback.
- Separate customer and administrator workflows.
💻 Technology Stack
Technology	Purpose
HTML5	Application structure
CSS3	Styling and responsive layouts
JavaScript ES6+	Application logic
React.js 18	Frontend development
React Router DOM	Client-side navigation
Bootstrap 5	UI styling and layout utilities
Bootstrap Icons	Interface icons
Vite 5	Development server and build tool
Context API	Shared application state
LocalStorage	Browser-based data persistence
Git	Version control
GitHub	Source code hosting
Visual Studio Code	Development environment
Vercel	Application deployment
Note: The current application is frontend-only. It does not use a production backend API, remote database, or live payment gateway.
🧩 Application Modules
Customer Application
- Home: Displays banners, categories, offers, and product collections.
- Categories: Displays available grocery categories.
- Products: Supports product browsing and discovery.
- Product Details: Displays individual product information.
- Cart: Manages selected products and quantities.
- Wishlist: Saves preferred products.
- Login: Provides customer authentication demonstration.
- Checkout: Handles address selection, coupons, and payment simulation.
- Order Confirmation: Displays successful demo order confirmation.
- Orders: Displays customer order history.
- Order Tracking: Shows simulated order progress.
- Account: Manages customer profile and account information.
Admin Application
The admin application is organized under the admin pages directory.
- Dashboard: Displays store statistics and summaries.
- Products: Manages product information.
- Categories: Manages product categories.
- Inventory: Manages product stock and inventory status.
- Orders: Reviews and updates customer orders.
- Customers: Displays and manages customer accounts.
- Coupons: Manages promotional coupons.
- Suppliers: Maintains supplier information.
- POS: Supports demonstration billing for walk-in customers.
- Reports: Displays sales reports and CSV export options.
Shared State and Utilities
- Context: Contains shared application contexts for authentication, products, cart, wishlist, orders, location, store data, and notifications.
- Hooks: Contains reusable hooks, including LocalStorage-related functionality.
- Utilities: Contains helper functions for calculations, coupons, GST, payments, rewards, order status, delivery checks, CSV exports, and image handling.
- Data: Contains seed products, categories, demo users, banners, and image-related data.
📁 Project Structure
The project follows a modular React application structure.

Public Folder

- Images
- Products
- Backdrops
Source Folder
- Components
- Context
- Data
- Hooks
- Layouts
- Pages
  - Admin
- Styles
- Utilities
- App.jsx
- index.css
- main.jsx
Root-Level Files
- .gitignore
- README.md
- execution part.txt
- index.html
- package.json
- package-lock.json
- vite.config.js
⚡ Installation and Execution
Follow these steps to download and run EliteMart on your local machine.
Prerequisites
- Node.js (version 18 or later recommended)
- npm
- Git
- Visual Studio Code or another code editor
- A modern web browser
Step 1: Clone the Repository
Open a terminal and clone the project using the GitHub repository link provided above.
Step 2: Navigate to the Project Folder
Open the downloaded EliteMart project folder in your terminal.
Step 3: Install Dependencies
Run the npm install command to install all required project dependencies.
Step 4: Start the Development Server
Run the npm run dev command to start the local development server.
Step 5: Open the Application
After the development server starts, open the URL displayed in your terminal.

Default Local Development URL:
http://localhost:5173/
Step 6: Create a Production Build
Run npm run build to generate an optimized production build.

The generated production files will be available in the dist directory.
Step 7: Preview the Production Build
Run npm run preview to preview the production build locally.
📜 Available Commands
Command	Description
npm install	Installs project dependencies.
npm run dev	Starts the local development server.
npm run build	Generates the production build.
npm run preview	Previews the production build locally.
These are the main commands required to install, run, and build the application.
🔐 Demo Accounts
The application includes demonstration accounts for testing customer and administrator workflows.

Customer Account
- Login Route: /login
- Email: demo@elitemart.com
- Password: Demo@123
Admin Account
- Login Route: /admin-login
- Email: admin@elitemart.com
- Password: Admin@123
The customer demo account includes sample customer information, a Hyderabad delivery address, and reward points.

The administrator can access the admin portal after signing in through the admin login page.

Important Security Note: These credentials are provided only for demonstration. Authentication is client-side, and demo passwords are stored in browser LocalStorage. Do not use real passwords or sensitive personal information.
💾 Data Storage and Persistence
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
Storage Limitations
- Data is stored locally in the browser.
- Information is not automatically synchronized between different devices or browsers.
- Clearing browser site data may remove saved application information.
- Admin-uploaded product images remain browser-local.
- LocalStorage is not suitable for secure production data storage.
💳 Checkout and Payment Disclaimer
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
🖼️ Product Images and Assets
The project includes local product and visual assets.

The image resources are organized into two main folders:
- Products: Contains product images used throughout the application.
- Backdrops: Contains SVG banner and backdrop assets.
The project image data includes:
- 128 product image mappings in the image manifest.
- Product images stored locally.
- SVG banner and backdrop assets.
- Image lookup and fallback handling through application utilities.
Product images are resolved through the project's image-handling utilities.

Keeping images locally available reduces dependence on third-party image URLs when the application is running.

To review the product images, start the application and visit:

http://localhost:5173/image-review
☁️ Deployment
EliteMart is deployed using Vercel and connected to its GitHub repository.
Deployment Configuration
Setting	Value
Hosting Platform	Vercel
Framework Preset	Vite
Root Directory	Project Root
Install Command	npm install
Build Command	npm run build
Output Directory	dist
Production Branch	main
Deployment Workflow
1. Push the project source code to the GitHub repository.
2. Import the GitHub repository into Vercel.
3. Configure the Vite build settings.
4. Deploy the application.
5. Vercel generates the live application URL.
6. Future commits pushed to the connected production branch can trigger automatic redeployment.
⚠️ Known Limitations
- The application is frontend-only and does not include a backend API or remote database.
- Authentication and role-based route protection are client-side demonstrations.
- Demo passwords are stored in browser LocalStorage.
- Payments and order fulfilment are simulated.
- Delivery tracking does not connect to a real delivery service.
- Admin-uploaded images are browser-local and are not automatically added to the GitHub repository.
- Store data is not synchronized across multiple devices.
- GST invoice information contains sample business details and is not valid for real tax transactions.
- A production application would require secure backend services and database integration.
🔮 Future Enhancements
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
👩‍💻 Author
Sai Chandana Atiketi

Computer Science and Engineering Graduate

Project: EliteMart – A Modern Online Grocery Web Application

GitHub:
https://github.com/Saichandana554646

LinkedIn:
https://www.linkedin.com/in/sai-chandana-atiketi-687735294/
