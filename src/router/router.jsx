import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import ErrorPage from "../pages/shared/NotFound/ErrorPage";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Authentication/Login/Login";
import Register from "../pages/Authentication/Register/Register";
import PrivateRoute from "../routes/PrivateRoute";
import DashboardUserLayout from "../layouts/DashboardUserLayout";
import HomeUser from "../pages/UserDashboard/HomeUser";
import AddProduct from "../pages/UserDashboard/AddProduct";
import MyProducts from "../pages/UserDashboard/MyProducts";
import UpdateProduct from "../pages/UserDashboard/UpdateProduct";
import MyProfile from "../pages/UserDashboard/MyProfile";
import ProductDetails from "../component/Product/ProductDetails";
import Products from "../component/Product/Products";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
    ],
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/register",
        Component: Register,
      },
    ],
  },

  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardUserLayout></DashboardUserLayout>
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        Component: HomeUser,
      },
      {
        path: "add-product",
        Component: AddProduct,
      },
      { path: "my-products", Component: MyProducts },
      {
        path: "update-product/:id",
        Component: UpdateProduct,
      },
      { path: "profile", Component: MyProfile },
    ],
  },
  {
    path: "product/:id",
    Component: ProductDetails,
  },
  {
    path: "/products",
    Component:  Products
  },
  {
    path: "*",
    Component: ErrorPage,
  },
]);

export default router;
