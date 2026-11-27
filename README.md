# 🍔 FoodPrep – Full-Stack Food Ordering Platform

A full-stack food ordering and management application built with **React.js, Node.js, Express.js, and MongoDB**. FoodPrep provides separate interfaces for customers and administrators, supporting food discovery, cart management, order processing, and menu administration.

## 🌐 Live Applications

| Application | Link |
|---|---|
| Customer Website | [FoodPrep User App](https://project1-production-db837e7c.up.railway.app/) |
| Admin Dashboard | [FoodPrep Admin Panel](https://project1-vert-mu-83.vercel.app/) |
| Backend API | [Railway API](https://project1-production-256b4985.up.railway.app/) |
| Source Code | [GitHub Repository](https://github.com/Muzammil4464/project1) |

## ✨ Features

### 👤 Customer Application
- User registration and login with JWT authentication.
- Browse food items by category.
- Search and sort food products.
- View food details and pricing.
- Add, remove, and update cart items.
- Place orders with delivery information.
- View order history and track order status.
- Manage customer profile information.

### 🛠️ Admin Dashboard
- Dedicated administrator login.
- View dashboard statistics and order information.
- Add new food items with images.
- Update food details and availability.
- Remove food items from the menu.
- View customer orders.
- Update order fulfillment status.

### ⚙️ Backend
- RESTful API architecture using Express.js.
- MongoDB integration using Mongoose.
- JWT-based authentication and authorization.
- Role-based access control for administrators.
- Password hashing using bcrypt.
- Server-side order price calculation.
- Image upload handling using Multer.

## 🧰 Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | REST APIs |
| Image Uploads | Multer |
| Frontend Build Tool | Vite |
| Deployment | Railway, Vercel |
| Version Control | Git, GitHub |

## 🏗️ Project Architecture

FoodPrep consists of three independent applications connected through a centralized backend API.

```text
                 FOODPREP
                    |
          +---------+---------+
          |                   |
     Customer App         Admin App
       (React)              (React)
          |                   |
          +---------+---------+
                    |
               REST APIs
                    |
             Node.js + Express
                    |
               Mongoose
                    |
              MongoDB Atlas
```

### Repository Structure

```text
project1/
│
├── FoodPrep/                 # Customer Frontend
│   └── src/
│       ├── components/
│       ├── screens/
│       ├── context/
│       └── assets/
│
├── adminfrontend/            # Admin Frontend
│   └── src/
│       ├── components/
│       ├── screens/
│       └── context/
│
├── backend/                  # Backend API
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   └── server.js
│
└── README.md
```

## 🔄 Application Workflow

1. Customers register or log in to the application.
2. The frontend requests food items from the backend API.
3. Customers browse the menu and manage their shopping cart.
4. During checkout, the backend validates food information and calculates order totals.
5. Order details are stored in MongoDB.
6. Administrators access the dashboard to manage food items and customer orders.
7. Order status updates are reflected in the customer application.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 20 or later
- npm
- MongoDB Atlas account or local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Muzammil4464/project1.git

cd project1
```

### 2. Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=4000
NODE_ENV=development

DB_URI=your_mongodb_connection_string

JWT_TOKEN_SECRET=your_secure_jwt_secret

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_secure_admin_password

CLIENT_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174
```

### 3. Customer Frontend Setup

Open a new terminal:

```bash
cd FoodPrep

npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:4000
```

### 4. Admin Frontend Setup

Open another terminal:

```bash
cd adminfrontend

npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:4000
```

### 5. Run the Applications

Start each application in a separate terminal.

**Backend:**

```bash
cd backend
npm start
```

**Customer Frontend:**

```bash
cd FoodPrep
npm run dev
```

**Admin Frontend:**

```bash
cd adminfrontend
npm run dev
```

Open the local applications using the URLs printed by Vite in your terminals. The customer frontend typically runs on port `5173`, and the admin frontend typically runs on port `5174` if configured that way.

## 🔐 Environment Variables

| Variable | Application | Description |
|---|---|---|
| `PORT` | Backend | Server port |
| `DB_URI` | Backend | MongoDB connection string |
| `JWT_TOKEN_SECRET` | Backend | Secret used for JWT signing |
| `ADMIN_EMAIL` | Backend | Initial administrator email |
| `ADMIN_PASSWORD` | Backend | Initial administrator password |
| `CLIENT_URL` | Backend | Customer frontend origin |
| `ADMIN_URL` | Backend | Admin frontend origin |
| `VITE_API_URL` | Both frontends | Backend API base URL |

**Important:** Never commit `.env` files, database credentials, JWT secrets, or administrator passwords to GitHub.

## 📡 API Overview

All backend API routes are prefixed with `/api`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/user/register` | Register a customer |
| POST | `/api/user/login` | Customer login |
| POST | `/api/user/admin-login` | Administrator login |
| GET | `/api/food/list` | Retrieve food items |
| POST | `/api/food/add` | Add a food item |
| POST | `/api/food/update` | Update food information |
| DELETE | `/api/food/remove` | Remove a food item |
| POST | `/api/cart/add` | Add an item to cart |
| POST | `/api/cart/remove` | Remove an item from cart |
| GET | `/api/cart/get` | Retrieve customer cart |
| POST | `/api/order/place` | Place an order |
| GET | `/api/order/userorders` | Retrieve customer orders |
| GET | `/api/order/list` | Retrieve all orders (admin) |
| POST | `/api/order/status` | Update order status (admin) |

Authenticated endpoints require a valid authentication token.

## ☁️ Deployment

FoodPrep is deployed using the following services:

| Component | Hosting Platform |
|---|---|
| Customer Frontend | Railway |
| Admin Frontend | Vercel |
| Backend API | Railway |
| Database | MongoDB Atlas |

The customer and admin applications communicate with the backend through the deployed REST API.

## 🔮 Future Improvements

- Online payment gateway integration.
- Automated unit and integration testing.
- Real-time order status notifications.
- Customer reviews and ratings.
- Delivery tracking.
- Improved image storage and management.

## 👨‍💻 Developer

**Muzammil Shaik**

- GitHub: [@Muzammil4464](https://github.com/Muzammil4464)
- LinkedIn: [Shaik Muzammil](https://www.linkedin.com/in/shaik-muzammil-737723291/)
- Email: muzammilshaik1525p@gmail.com

---

⭐ If you find this project interesting, consider giving the repository a star!

Built with React.js, Node.js, Express.js, and MongoDB.
