# 🛒 E-Commerce Web Application

A full-stack E-Commerce Web Application developed using **HTML, CSS, JavaScript, Node.js, Express.js, and SQLite**. This application provides a simple online shopping experience where users can register, log in, browse products, add items to a cart, and place orders.

---

## 📌 Features

- 👤 User Registration
- 🔐 User Login
- 📦 Product Catalog
- ➕ Add New Products
- 🛒 Add Products to Cart
- 💳 Checkout Functionality
- 📋 Order Management
- 🗄️ SQLite Database Integration
- 🌐 RESTful APIs using Express.js
- 📱 Responsive User Interface

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- SQLite

### Tools
- VS Code
- Git
- GitHub
- Thunder Client (API Testing)

---

## 📁 Project Structure

```
E-Commerce-App
│
├── backend
│   ├── server.js
│   ├── db.js
│   ├── ecommerce.db
│   ├── package.json
│   ├── package-lock.json
│   └── node_modules
│
├── frontend
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/nithyasri15032006/e-commerce-web-application.git
```

### 2. Navigate to the Project

```bash
cd e-commerce-web-application/backend
```

### 3. Install Dependencies

```bash
npm install
```

> If you are using PowerShell and encounter execution policy issues, use:

```bash
npm.cmd install
```

### 4. Start the Server

```bash
node server.js
```

The backend server will start at:

```
http://localhost:5000
```

### 5. Run the Frontend

Open the `frontend/index.html` file in your browser or use the **Live Server** extension in Visual Studio Code.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/register` | Register a new user |
| POST | `/login` | User login |
| GET | `/products` | View all products |
| POST | `/products` | Add a new product |
| POST | `/orders` | Place an order |
| GET | `/orders` | View all orders |

---

## 🧪 Sample Product

- **Product Name:** Laptop
- **Description:** Dell Inspiron 15
- **Price:** ₹55,000

---

## 📈 Future Enhancements

- JWT Authentication
- Password Encryption (bcrypt)
- Product Search and Filters
- Product Categories
- Shopping Cart Persistence
- Payment Gateway Integration
- Order History
- Admin Dashboard
- Product Images Upload
- Cloud Deployment (Render/Vercel)

---

## 👩‍💻 Author

**Nithyasri Murugan**

- GitHub: https://github.com/nithyasri15032006
- LinkedIn: https://www.linkedin.com/in/nithya-sri-murugan-33971341b

---

## 📄 License

This project was developed for educational and internship purposes.
