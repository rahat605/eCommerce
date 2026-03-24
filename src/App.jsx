import styles from "./App.module.css";
import Navbar from "./components/Navbar/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Category from "./pages/Category.jsx";
import Home from "./pages/Home.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import Login from "./pages/Login.jsx"
import Popular from "./components/Popular/Popular.jsx";

function App() {
  return (
    <div className={styles.App}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/men" element={<Category category="men" />} />
          <Route path="/women" element={<Category category="women" />} />
          <Route path="/kids" element={<Category category="kids" />} />
          <Route path="/sales" element={<Category category="sales" />} />
          <Route path="/voucher" element={<Category category="vaucher" />} />
          <Route path="/product" element={<Product />} />
          <Route path="/productId" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
        </Routes>
        <Popular/>
      </BrowserRouter>
    </div>
  );
}

export default App;
