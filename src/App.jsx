import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Mainlayout from "./layouts/mainlayout/Mainlayout";
import Home from "./pages/home-page/Home";
import Authlayout from "./layouts/authlayout/Authlayout";
import Login from "./pages/auth-pages/Login";
import Notfound from "./pages/not-found-page/Notfound";
import { Slide, ToastContainer } from "react-toastify";
import Register from "./pages/auth-pages/Register";
import ForgetPass from "./pages/auth-pages/ForgetPass";
import ResetPass from "./pages/auth-pages/ResetPass";
import ChangePass from "./pages/auth-pages/ChangePass";
import AuthProvider from "./context/authContext";
import ProtectedRoutes from "./protectedRoutes/ProtectedRoutes";
import Cart from "./pages/cart-page/Cart";
import Products from "./pages/products-page/Products";

function App() {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<ProtectedRoutes />}>
              <Route path="/app" element={<Mainlayout />}>
                <Route index element={<Home />}></Route>
                <Route path="cart" element={<Cart />}></Route>
                <Route path="products" element={<Products />}></Route>
              </Route>
            </Route>

            <Route path="/" element={<Authlayout />}>
              <Route index element={<Login />}></Route>
              <Route path="login" element={<Login />}></Route>
              <Route path="register" element={<Register />}></Route>
              <Route path="forgetpass" element={<ForgetPass />}></Route>
              <Route path="resetpass" element={<ResetPass />}></Route>
              <Route path="changepass" element={<ChangePass />}></Route>
            </Route>

            <Route path="*" element={<Notfound />}></Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Slide}
      />
    </>
  );
}

export default App;
