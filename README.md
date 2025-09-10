# Future Interns Task 2 - Mini E-Commerce App

A fully functional **frontend e-commerce app** built with **React.js**, **Bootstrap**, and **Context API**.  
This project demonstrates a modern shopping experience, including product listing, cart management, checkout simulation, and user login/order history.

---

## **Live Demo**

[Check it out on Netlify](https://pranavi-futureinternstask2.netlify.app/)  

---

## **Key Features**

- ✅ Responsive product listing with product details
- ✅ Shopping cart with add/remove/update quantity
- ✅ Checkout simulation with form validation
- ✅ User login/logout functionality
- ✅ Order history tracking for logged-in users
- ✅ Fully styled with **Bootstrap**

---

## **Screenshots**

### Home Page
![Home Page](screenshots/home.png)

### Product Detail
![Product Detail](screenshots/product-detail.png)

### Cart Page
![Cart Page](screenshots/cart.png)

### Checkout
![Checkout](screenshots/checkout.png)

### Login / Orders
![Login](screenshots/login.png)

---

## **Technologies Used**

- **Frontend:** React.js  
- **Styling:** Bootstrap 5  
- **State Management:** Context API (`CartContext` & `UserContext`)  
- **Routing:** React Router v6  
- **APIs:** [FakeStoreAPI](https://fakestoreapi.com/) for product data  

---

## **Project Structure**

```plaintext
src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   └── CartItem.jsx
├── context/
│   ├── CartContext.jsx
│   └── UserContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── ProductDetail.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── Login.jsx
│   └── Orders.jsx
├── App.js
├── index.js
└── index.css
```

---

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- npm or yarn

### Installation

```bash
git clone https://github.com/<your-username>/futureinterns-task2.git
cd futureinterns-task2
npm install
npm start
```

The app will run at [http://localhost:3000](http://localhost:3000)

---

## Build for Production

```bash
npm run build
```

This creates a `build` folder ready to deploy.

---

## Deployment

This project can be deployed on **Netlify**, **Vercel**, or **GitHub Pages**.
For Netlify:

1. Go to [Netlify](https://www.netlify.com/) → New site → Deploy from GitHub
2. Choose the repository.
3. Your portfolio will be live with a public URL

Netlify automatically rebuilds the site when you push changes to GitHub.

---

## 👩‍💻 Author
### Pranavi Kolipaka
Feel free to connect: 
- [LinkedIn] (https://www.linkedin.com/in/vns-sai-pranavi-kolipaka-489601208/) 
- [GitHub] (https://github.com/Pranavi2002)

---

## **License**

This project is for educational purposes.

