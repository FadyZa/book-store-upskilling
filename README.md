# Book Store - Practice Project

A full-featured React e-commerce application demonstrating modern frontend development practices and architectural patterns. This is a **learning/practice project** built to showcase technical skills and understanding of professional web development practices.

## 🎯 Project Overview

This project demonstrates proficiency in building scalable, maintainable React applications with proper state management, API integration, and user authentication. It showcases ability to structure complex applications and implement real-world features.

## ✨ Key Features Implemented

- **User Authentication System**: JWT-based login/registration with secure token management
- **Shopping Cart Management**: Full cart functionality with persistent state
- **Product Catalog**: Browse, filter, and search books with advanced filtering (price range, categories)
- **Responsive UI**: Mobile-first design approach
- **Protected Routes**: Role-based access control for authenticated users
- **Real-time State Sync**: Centralized state management across the app

## 🛠️ Tech Stack & Skills Demonstrated

### Frontend Architecture
- **React 18** - Component-based UI with hooks (useState, useContext, useReducer)
- **Vite** - Modern build tool with hot module replacement for optimal DX
- **Redux (@reduxjs/toolkit)** - Centralized state management with slices pattern
- **React Router v7** - Client-side routing with protected routes

### State Management & Data
- **Redux Slices** - Modular state management (books, cart, auth)
- **Custom Hooks** - Reusable logic (useApi, useBooks, useCategories)
- **React Context API** - Auth context for global authentication state
- **Axios** - HTTP client with centralized API configuration

### UI & UX
- **Material-UI (MUI)** - Professional component library
- **Swiper** - Touch-enabled carousel for hero and categories
- **React Hook Form** - Efficient form validation and submission
- **React Toastify** - User notifications and feedback
- **CSS Modules/Custom CSS** - Responsive styling

### Development & Code Quality
- **ESLint** - Code linting and consistency
- **Module Pattern** - Well-organized file structure
- **API Abstraction** - Centralized API client for maintainability

## 📁 Project Architecture

```
src/
├── apis/           # API client and endpoints (abstraction layer)
├── components/     # Reusable UI components
├── context/        # React Context for auth state
├── hooks/          # Custom React hooks for logic reuse
├── pages/          # Page-level components
├── redux/          # Redux store, slices, and selectors
├── sections/       # Page sections/containers
└── layouts/        # Layout wrappers (auth, main)
```

## 🚀 Quick Start

```bash
npm install
npm run dev
```

## 💡 What This Demonstrates

- ✅ Full-stack understanding of modern React patterns
- ✅ State management at scale (Redux with Toolkit)
- ✅ Clean code organization and separation of concerns
- ✅ API integration and data fetching patterns
- ✅ Authentication and authorization implementation
- ✅ Component reusability and composition
- ✅ Responsive design and UX considerations
- ✅ Professional development workflow

## 📌 Note

This is a practice/learning project created to deepen understanding of React ecosystem and professional development practices. It showcases the ability to build complex, maintainable applications following industry standards and best practices.

## License

MIT
