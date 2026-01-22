import { Outlet } from "react-router-dom";
import "./mainlayout.css";
import Header from "../../components/sharedComponents/Header";
import Footer from "../../components/sharedComponents/Footer";
import { useDispatch } from "react-redux";
import { fetchCart } from "../../redux/cartSlice";
import { useContext, useEffect } from "react";
import { AuthContext } from "../../context/authContext";
import { fetchMissingBooksForCart } from "../../redux/bookSlice";

export default function Mainlayout() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useContext(AuthContext);

  useEffect(() => {
    if (isAuthenticated) {
      // fetch cart first
      dispatch(fetchCart()).then((res) => {
        const cartItems = res.payload?.items || [];
        if (cartItems.length) {
          // fetch only missing books for cart
          dispatch(fetchMissingBooksForCart(cartItems));
        }
      });
    }
  }, [isAuthenticated]);

  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}
