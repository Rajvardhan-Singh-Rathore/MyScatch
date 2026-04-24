# Scatch - Premium Shoe Store

A full-stack e-commerce web app built with Express, EJS, MongoDB, and Razorpay.

## Folder Structure

```
MyScatch/
├── config/
│   ├── mongoose-connection.js
│   └── multer-config.js
├── controllers/
│   └── authController.js
├── middlewares/
│   └── isLoggedIn.js
├── models/
│   ├── usermodel.js
│   ├── ownermodel.js
│   ├── productmodel.js
│   └── addressmodel.js
├── routes/
│   ├── index.js
│   ├── usersRouter.js
│   ├── ownersRouter.js
│   ├── productsRouter.js
│   ├── addressRouter.js
│   └── checkoutRouter.js
├── src/styles/
│   └── main.css
├── utils/
│   └── generateToken.js
├── views/
│   ├── layout.ejs
│   ├── index.ejs
│   ├── products.ejs
│   ├── cart.ejs
│   ├── address.ejs
│   ├── createProducts.ejs
│   └── show.ejs
├── public/
│   ├── images/
│   └── styles/
├── app.js
├── package.json
├── tailwind.config.js
└── .env
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file with:
   ```
   JWT_KEY=your_jwt_secret
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_secret
   MONGODB_URI=your_mongodb_connection_string
   PORT=10000
   NODE_ENV=development
   ```

3. Run the app:
   ```bash
   npm run dev    # development with nodemon
   npm start      # production
   ```

## Features

- User registration & login (JWT-based auth)
- Product listing with image upload
- Add/remove items from cart
- Address management
- Razorpay payment integration
- Owner admin panel to create products
- Flash messages for success/error feedback

## Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/` | GET | Home / Login / Register |
| `/users/register` | POST | Register user |
| `/users/login` | POST | Login user |
| `/users/logout` | GET | Logout |
| `/products` | GET | All products |
| `/products/create` | POST | Create product (admin) |
| `/addtocart/:id` | GET | Add to cart |
| `/cart` | GET | View cart |
| `/cart/add` | POST | Add item (AJAX) |
| `/cart/remove` | POST | Remove item (AJAX) |
| `/address` | GET | Address form |
| `/address/create` | POST | Save address |
| `/checkout/create-order` | POST | Create Razorpay order |
| `/checkout/verify-payment` | POST | Verify payment |
| `/owners/admin` | GET | Admin panel |
| `/owners/create` | POST | Create owner (dev only) |
