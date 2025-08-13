import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../Components/Home.jsx";
import Cart from "../Components/Cart.jsx";
import AboutPage from "../Pages/AboutPage.jsx";
import OurMenu from "../Pages/OurMenu.jsx";
import ContactUs from "../Pages/ContactUs.jsx";
import Checkout from "../Pages/Checkout.jsx";
import PlaceOrder from "../Pages/PlaceOrder.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: "true", element: <Home /> },
      { path: "/Home", element: <Home /> },
      { path: "/cart", element: <Cart /> },
      { path: "/aboutPage", element: <AboutPage /> },
      { path: "/Menu", element: <OurMenu /> },
      { path: "/Contact", element: <ContactUs /> },
      { path: "/Checkout", element: <Checkout /> },
      { path: "/order", element: <PlaceOrder /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
