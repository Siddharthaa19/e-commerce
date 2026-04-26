import { useEffect, useState } from "react";
import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import RegistrationPage from "./pages/RegistrationPage";
import LoginPage from "./pages/LoginPage";
import CataloguePage from "./pages/CataloguePage";
import KartPage from "./pages/KartPage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";

const products = [
  {
    id: "citrus-hoodie",
    title: "Citrus Hoodie",
    price: 42,
    tag: "New Drop",
    description: "Soft cotton layer with a clean fit for calm weekend wear.",
  },
  {
    id: "studio-sneakers",
    title: "Studio Sneakers",
    price: 68,
    tag: "Best Seller",
    description: "Lightweight pairs designed for long city walks and easy styling.",
  },
  {
    id: "amber-bottle",
    title: "Amber Bottle",
    price: 18,
    tag: "Daily Pick",
    description: "Minimal steel bottle finished in matte orange and warm white.",
  },
  {
    id: "canvas-tote",
    title: "Canvas Tote",
    price: 24,
    tag: "Limited",
    description: "Structured carry-all with roomy storage and a subtle bold edge.",
  },
];

const accountLinks = [
  { to: "/register", label: "Register" },
  { to: "/login", label: "Login" },
];

const shopLinks = [
  { to: "/catalogue", label: "Catalogue" },
  { to: "/kart", label: "Kart" },
  { to: "/contact", label: "Contact" },
  { to: "/about", label: "About" },
];

const usersKey = "orange-cart-users";
const activeUserKey = "orange-cart-current-user";
const cartsKey = "orange-cart-carts";

function readStorage(key, fallback) {
  const value = localStorage.getItem(key);

  if (!value) {
    return fallback;
  }

  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function ProtectedRoute({ isAllowed, children }) {
  if (!isAllowed) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  const [users, setUsers] = useState(() => readStorage(usersKey, []));
  const [currentUser, setCurrentUser] = useState(() =>
    readStorage(activeUserKey, null)
  );
  const [carts, setCarts] = useState(() => readStorage(cartsKey, {}));

  useEffect(() => {
    localStorage.setItem(usersKey, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(activeUserKey, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(cartsKey, JSON.stringify(carts));
  }, [carts]);

  const cartItems = currentUser ? carts[currentUser.email] ?? [] : [];
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const registerUser = (formData) => {
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim().toLowerCase();
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone || !formData.password) {
      return { ok: false, message: "Please fill in all registration fields." };
    }

    const existingUser = users.find((user) => user.email === trimmedEmail);

    if (existingUser) {
      return { ok: false, message: "An account with this email already exists." };
    }

    const nextUser = {
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      password: formData.password,
    };

    setUsers((prevUsers) => [...prevUsers, nextUser]);
    setCurrentUser({
      name: nextUser.name,
      email: nextUser.email,
    });
    setCarts((prevCarts) => ({
      ...prevCarts,
      [trimmedEmail]: prevCarts[trimmedEmail] ?? [],
    }));

    return { ok: true, message: "Account created successfully." };
  };

  const loginUser = (formData) => {
    const trimmedEmail = formData.email.trim().toLowerCase();

    if (!trimmedEmail || !formData.password) {
      return { ok: false, message: "Please enter your email and password." };
    }

    const matchedUser = users.find(
      (user) =>
        user.email === trimmedEmail && user.password === formData.password
    );

    if (!matchedUser) {
      return { ok: false, message: "Invalid email or password." };
    }

    setCurrentUser({
      name: matchedUser.name,
      email: matchedUser.email,
    });
    setCarts((prevCarts) => ({
      ...prevCarts,
      [matchedUser.email]: prevCarts[matchedUser.email] ?? [],
    }));

    return { ok: true, message: "Logged in successfully." };
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  const addToCart = (product) => {
    if (!currentUser) {
      return;
    }

    setCarts((prevCarts) => {
      const currentCart = prevCarts[currentUser.email] ?? [];
      const existingItem = currentCart.find((item) => item.id === product.id);

      if (existingItem) {
        return {
          ...prevCarts,
          [currentUser.email]: currentCart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }

      return {
        ...prevCarts,
        [currentUser.email]: [...currentCart, { ...product, quantity: 1 }],
      };
    });
  };

  const changeQuantity = (productId, direction) => {
    if (!currentUser) {
      return;
    }

    setCarts((prevCarts) => {
      const currentCart = prevCarts[currentUser.email] ?? [];

      return {
        ...prevCarts,
        [currentUser.email]: currentCart
          .map((item) =>
            item.id === productId
              ? { ...item, quantity: item.quantity + direction }
              : item
          )
          .filter((item) => item.quantity > 0),
      };
    });
  };

  const removeFromCart = (productId) => {
    if (!currentUser) {
      return;
    }

    setCarts((prevCarts) => {
      const currentCart = prevCarts[currentUser.email] ?? [];

      return {
        ...prevCarts,
        [currentUser.email]: currentCart.filter((item) => item.id !== productId),
      };
    });
  };

  const checkout = () => {
    if (!currentUser || cartItems.length === 0) {
      return { ok: false, message: "Your kart is empty." };
    }

    setCarts((prevCarts) => ({
      ...prevCarts,
      [currentUser.email]: [],
    }));

    return { ok: true, message: "Order placed successfully." };
  };

  const navLinks = currentUser ? shopLinks : accountLinks;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-block">
          <span className="brand-mark">OC</span>
          <div>
            <p className="brand-name">Orange Cart</p>
            <p className="brand-copy">Minimal everyday shopping</p>
          </div>
        </div>
        <nav className="nav-links">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link-active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
          {currentUser ? (
            <>
              <span className="user-pill">
                {currentUser.name} | {cartCount}
              </span>
              <button
                className="nav-link button-ghost"
                type="button"
                onClick={logoutUser}
              >
                Logout
              </button>
            </>
          ) : null}
        </nav>
      </header>

      <main className="content-shell">
        <Routes>
          <Route
            path="/"
            element={
              <Navigate to={currentUser ? "/catalogue" : "/login"} replace />
            }
          />
          <Route
            path="/register"
            element={
              currentUser ? (
                <Navigate to="/catalogue" replace />
              ) : (
                <RegistrationPage onRegister={registerUser} />
              )
            }
          />
          <Route
            path="/login"
            element={
              currentUser ? (
                <Navigate to="/catalogue" replace />
              ) : (
                <LoginPage onLogin={loginUser} />
              )
            }
          />
          <Route
            path="/catalogue"
            element={
              <ProtectedRoute isAllowed={Boolean(currentUser)}>
                <CataloguePage
                  products={products}
                  cartItems={cartItems}
                  onAddToCart={addToCart}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/kart"
            element={
              <ProtectedRoute isAllowed={Boolean(currentUser)}>
                <KartPage
                  cartItems={cartItems}
                  onIncrease={(productId) => changeQuantity(productId, 1)}
                  onDecrease={(productId) => changeQuantity(productId, -1)}
                  onRemove={removeFromCart}
                  onCheckout={checkout}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/contact"
            element={
              <ProtectedRoute isAllowed={Boolean(currentUser)}>
                <ContactPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/about"
            element={
              <ProtectedRoute isAllowed={Boolean(currentUser)}>
                <AboutPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={
              <Navigate to={currentUser ? "/catalogue" : "/login"} replace />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
