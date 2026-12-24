import { lazy, Suspense } from "react"; // Default import for React
import { createRoot } from "react-dom/client";
import Header from "./src/components/Header";
import Body from "./src/components/Body";
import Contact from "./src/components/Contact";
import Cart from "./src/components/Cart";
import RestaurantMenu from "./src/components/RestaurantMenu";
import Error from "./src/components/Error";
import { CartProvider } from "./src/utils/CartContext";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";


const Grocery = lazy(() => import("./src/components/Grocery")); // Lazy loading the Grocery component
const About = lazy(() => import("./src/components/About")); // Lazy loading the About component
const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Outlet />
    </div>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/grocery",
        element: <Suspense fallback="Loading...">
          <Grocery />
        </Suspense>,
      },
      {
        path: "/about",
        element: <Suspense fallback="Loading...">
          <About />
        </Suspense>, // Initially the bundled file should not contain the code for About component. It should be lazy loaded when user navigates to /about route.
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/restaurants/:resId", // resId is a dynamic parameter in the URL
        element: <RestaurantMenu />,
      }
    ],
    errorElement: <Error />,
  },
]);

const root = createRoot(document.getElementById("root"));
root.render(
  <CartProvider>
    <RouterProvider router={appRouter} />
  </CartProvider>
);
